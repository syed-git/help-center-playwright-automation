import { Locator, Page } from "playwright/test";
import { BasePage } from "../base-page";
import { expect } from '../../support/hooks';
import fs from 'fs';
import path from "path";

export class AvengersHomePage extends BasePage {

  protected onlineOfflineButton = (action: string) => this.page.getByRole('button', { name: action});
  protected acceptButton = this.page.getByRole('button', { name: 'Accept' });
  protected declineButton = this.page.getByRole('button', { name: 'Decline' });
  protected requestDetails = this.page.getByTestId('offer-popup');
  protected icaseTab = this.page.getByTestId('tab-case');
  protected chatMenu = this.page.getByTestId('chat-menu');
  protected menuOptions = (option: string) => this.page.getByText(option);
  protected confirmEndConversation = this.page.getByRole('button', { name: 'End conversation' });
  protected conversationEndedText = this.page.locator('//div[text()="Conversation ended"]').first();
  protected agentNameToTransfer = (agentName: string) => this.page.getByText(agentName);
  protected transferButton = this.page.getByRole('button', { name: 'Transfer' }); 
  protected transferSuccessMessage = this.page.getByText('to accept the transfer. The chat stays with you until they do.');
  protected chatInput = this.page.getByTestId('agent-input');
  protected deliveredIndicator = this.page.getByTestId('msg-agent');
  protected downloadTranscript = this.page.getByTestId('download-transcript');
  constructor(page: Page) {
    super(page);
  }

  async action(action: string): Promise<void> {
    console.log(`Performing action '${action}'`);
    await this.onlineOfflineButton(action).click();
    await expect(this.onlineOfflineButton(action)).toBeHidden();
    console.log(`action '${action} performed successfully....`);
  }

  async acceptRequest(): Promise<void> {
    const start = performance.now();
    console.log(`waiting for incoming request....`);
    await expect(this.acceptButton).toBeVisible();
    const end = performance.now();
    console.log(`Request received by the agent in ${(end - start).toFixed(2)} ms`);
    console.log(`Request details:\n${await this.requestDetails.innerText()}`);
    console.log(`Accepting the request.....`);
    await this.acceptButton.click();
    console.log(`request accepted successfully....`);
    await expect(this.icaseTab, `Error in loading I-case`).toBeVisible();
    console.log(`I case: ${await this.icaseTab.innerText()} created successfully..`);
  }

  async declineRequest(): Promise<void> {
    const start = performance.now();
    console.log(`waiting for incoming request....`);
    await expect(this.declineButton).toBeVisible();
    const end = performance.now();
    console.log(`Request received by the agent in ${(end - start).toFixed(2)} ms`);
    console.log(`Request details:\n${await this.requestDetails.innerText()}`);
    console.log(`Declining the request.....`);
    await this.declineButton.click();
    console.log(`request declined successfully....`);
  }

  async performOperation(action: string): Promise<void> {
    console.log(`agent performing ${action}...`);
    await this.chatMenu.click();

    switch(action) {
      case 'End conversation':
        await this.endConversation(action);
        break;
      case 'Download transcript':
        // await this.downloadTranscript();
        break;
      default:
        throw new Error(`Uknown action: ${action}.`)
    }
  }

  async endConversation(action:string): Promise<void> {
    await this.menuOptions(action).click();
    await this.confirmEndConversation.click();
    await expect(this.conversationEndedText).toBeVisible();
    console.log(`Agent has ended the conversation.....`);
  }

  async transferConversation (agentName: string): Promise<void> {
    console.log(`Agent transfering the conversation to '${agentName}`);
    await this.chatMenu.click();
    await this.menuOptions('Transfer conversation').click();
    await expect(this.menuOptions('Transfer conversation').first()).toBeVisible();
    await this.agentNameToTransfer(agentName).click();
    await expect(this.transferButton).toBeEnabled();
    await this.transferButton.click();
    await expect(this.transferSuccessMessage).toBeVisible();
    console.log(`Convrestaion successfully transferred to '${agentName}`);
  }

  async sendMessageToUser(message: string): Promise<void> {
    console.log(`Sending message: '${message} to user....`);
    const count = await this.deliveredIndicator.count();
    await this.chatInput.fill(message);
    await this.page.keyboard.press('Enter');
    await expect(this.deliveredIndicator.nth(count), `Message could not be sent`).toBeVisible();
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
      const filePath = path.join(process.cwd(), 'downloads', 'agent_transcript.txt');
      // Save with custom name
      await download.saveAs(filePath);
  
      console.log(`File downloaded: ${filePath}`);
  
      // Read the file content
      const content = fs.readFileSync(filePath, 'utf-8');
  
      console.log('===================== FILE CONTENT =====================');
      console.log(content);
      console.log('========================================================');

      if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log(`Deleted file: ${filePath}`);
    }
    }
}