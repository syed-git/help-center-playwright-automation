import { Locator, Page } from "playwright/test";
import { BasePage } from "../base-page";
import { expect } from '../../support/hooks';
import fs from 'fs';
import path from "path";

export class Chatbot extends BasePage {

  protected chatInput: Locator = this.page.getByTestId('chat-input');
  protected option = (option: string) => this.page.getByRole('button', { name: option }).last();
  protected botMessage = this.page.getByTestId('bot-message');
  protected chatMenu = this.page.getByTestId('chat-menu');
  protected endConversation = this.page.getByTestId('chat-menu-end');
  protected downloadTranscript = this.page.getByTestId('download-transcript');
  protected systemMessage = this.page.locator('//div[@data-testid="system-message"]').last();
  protected deliverdIndicator = this.page.locator('div[class=cw-meta]');
  
  constructor(page: Page) {
    super(page);
  }

  async validatetConversation(flow: string, language: string): Promise<void> {

    // get the test data file based on flow and language
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const conversation = require(`../../test-date/${language}/${flow.toLowerCase()}_flow`).default;

    // get the inputs from test data file
    for (const chat of conversation) {
      const user = chat.user;
      const bot = chat.bot;
      const bot1 = chat.bot1;
      const inputType = chat.inputType;

      // get the count of bot responses
      const lastCount = await this.botMessage.count();

      console.log(`Sending message to bot:\n\t ${user}`);
      if (inputType !== undefined && inputType === 'type') {
        await this.chatInput.fill(user);
        await this.page.keyboard.press('Enter');
      } else {
        await this.option(user).click();
      }
      const start = performance.now();

      console.log(`waiting for bot response....`)
      if (!bot1 || bot1.length === '') {
        try {
          await expect(this.botMessage.nth(lastCount)).toBeVisible();
          const currentCount = await this.botMessage.count();
          if (currentCount !== lastCount + 1) {
            throw new Error(`Expected only 1 response for ${user} but found ${currentCount - lastCount}`)
          }
        } catch(error) {
          console.log(error)
        }
      } else {
        try {
          await expect(this.botMessage.nth(lastCount + 1)).toBeVisible();
          const currentCount = await this.botMessage.count();
          if (currentCount !== lastCount + 2) {
            throw new Error(`expected 2 response for message: ${user} but found ${currentCount - lastCount}`)
          }
        } catch {
          throw new Error(`bot did not respond within 90 seconds for message: ${user}`)
        }
      }
      const end  = performance.now();
      console.log(`bot response time for message: ${user}\n${(end - start).toFixed(2)} ms`);

      // verify the responses
      const firstBotMessage = this.botMessage.nth(lastCount);
      const firstBotMessageText = await firstBotMessage.innerText();
      console.log(`first bot message\n\t ${firstBotMessageText}`);

      if (bot && bot.length != 0) {
        for (let i = 0; i <bot.length; i++) {
          const expected = bot[i];
          expect(firstBotMessageText).toContain(expected);
        }
        console.log(`✅ Response #1 contains all expected values`);
      }
      
      if (bot1 && bot1.length !== 0) {
        const secondBotMessage = this.botMessage.nth(lastCount + 1);
        const secondBotMessageText = await secondBotMessage.innerText();
        console.log(`Second bot response:\n\t ${secondBotMessageText}`);

        for (let i = 0; i <bot1.length; i++) {
          const expected = bot1[i];
          expect(secondBotMessageText).toContain(expected);
        }
        console.log(`✅ Response #2 contains all expected values`);
      }
      
    }
    
  }

  async endCurrentSession(): Promise<void> {
    console.log(`ending the current chat session....`);
    await this.chatMenu.click();
    await this.endConversation.click();
    await expect(this.downloadTranscript, `Could not end the session`).toBeVisible();
    console.log(`current session has been ended successfully.....`);
  }

  async verifySystemMessage(expectedMessage: string): Promise<void> {
    console.log(`Verifying the sysytem message: '${expectedMessage}`);
    // const actualMessage = await this.systemMessage.innerText();
    await expect(this.systemMessage.last()).toContainText(expectedMessage);
    console.log(`✅ System message validated successfully....`);
  }

  async sendMessageAndExpectResponse(message: string, expectedResponseCount: number, verb:string): Promise<number> {
    console.log(`Sendind message: '${message} and expecting ${expectedResponseCount} response(s)`);

    const baseLine = await this.botMessage.count();
    const expectedCount = baseLine + expectedResponseCount;

    if (verb === 'sends') {
      await this.chatInput.fill(message);
      await this.page.keyboard.press('Enter');
    } else {
      await this.option(message).click();
    }

    await expect(this.botMessage.nth(expectedCount - 1)).toBeVisible();
    console.log(`bot last response: ${await this.botMessage.nth(expectedCount - 1).innerText()}`)

    await expect(this.botMessage).toHaveCount(expectedCount);

    console.log(`✅ Received expected number of bot response(s) (${expectedResponseCount}) for mrssage: ${message}`)

    return baseLine;

  }

  async expectToSeeInResponse (expectedText: string, responseIndex: number, baseline: number = 0) : Promise<void> {

    if (!responseIndex || responseIndex < 1) {
      throw new Error(`responseIndex must be 1-based (>=1). Received: ${responseIndex}`);
    }
    // convert 1-based absolute index -> 0based absolute locator index
    const absoluteIndex = baseline + (responseIndex - 1);
    const targetMessage = await this.botMessage.nth(absoluteIndex).innerText();

    console.log(`Checking response #${responseIndex} (absolute index ${absoluteIndex}, baseline ${baseline})`);

    expect(targetMessage, `Response #${responseIndex} (after baseline ${baseline} should contain  "${expectedText})`).toContain(expectedText);

    console.log(`✅ Respone #${responseIndex} contains expected text: "${expectedText}`);
  }

  async sendMessageToAgent(message: string): Promise<void> {
    console.log(`sending message: '${message} to agent...`);
    const count = await this.deliverdIndicator.count();
    await this.chatInput.fill(message);
    await this.page.keyboard.press('Enter');
    await expect(this.deliverdIndicator.nth(count), `Message could not be sent`).toBeVisible();
    console.log(`Message '${message} has been sent successfully....`);
  }

  async downloadTheTranscript(): Promise<void> {

    console.log(`downloading transcript from 'Swift Payments'...`);
    // Start waiting for the download
    const downloadPromise = this.page.waitForEvent('download');
   
    // Click the download button
    await this.downloadTranscript.click();

    // Get the downloaded file
    const download = await downloadPromise;
    const filePath = path.join(process.cwd(), 'downloads', 'user_transcript.txt');
    // Save with custom name
    await download.saveAs(filePath);

    console.log(`File downloaded: ${filePath}`);

    // Read the file content
    const content = fs.readFileSync(filePath, 'utf-8');

    console.log('==================== FILE CONTENT ===================');
    console.log(content);
    console.log('=====================================================');

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log(`Deleted file: ${filePath}`);
    }
  }
}