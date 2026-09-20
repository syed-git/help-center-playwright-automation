import { Locator, Page } from "playwright/test";
import { BasePage } from "../base-page";
import { expect } from '../../support/hooks';
import translation from "../../test-date/translation";

export class HomePage extends BasePage {

  protected laguageDropdown = this.page.getByTestId('chat-language');
  protected openChatButton = this.page.getByTestId('open-chat');
  protected botMessage = this.page.getByTestId('bot-message');

  constructor(page: Page) {
    super(page);
  }

  async launchChatbot(language: string, loggedInUser: string) {

    // open the chat
    console.log(`launching chatbot....`);
    await this.openChatButton.click();
    await expect(this.botMessage, 'Expected to have 2 onboarding messages').toHaveCount(2);
    await expect(this.botMessage.nth(0)).toBeVisible();
    await expect(this.botMessage.nth(1)).toBeVisible();

    // verify the greeting message
    const translationData = translation.find(ele => ele.language === language);
    const expectedGreetingMessage = translationData?.greetingMessage.replaceAll('@@firstName@@', loggedInUser.split(' ')[0]);
    const actualGreetingMessage = await this.botMessage.nth(0).innerText();
    console.log(`bot first message:\n\t ${actualGreetingMessage}`);
    expect(actualGreetingMessage, 'Greeting message does not macth the expected message').toContain(expectedGreetingMessage);

    // verify the onboarding messages and options
    const expectedOnboardingOptions = translationData?.onboardOptions;
    const actualOnboardingOptions = await this.botMessage.nth(1).innerText();
    console.log(`bot second message:\n\t ${actualOnboardingOptions}`);
    expect(actualOnboardingOptions, 'onboarding options does not macth the expected options').toContain(expectedOnboardingOptions);

    console.log(`✅ Welcome message and onboarding options validated successfully...`);
    console.log(`Chatbot is ready to receive the requests....`);
  }

  async setLanguage(language: string): Promise<void> {
    console.log(`setting the language to '${language}'....`);
    const languages: any = {
      'English': 'en',
      'Spanish': 'es',
      'French': 'fr',
      'Chinese': 'zh',
      'German': 'de'
    }

    await this.laguageDropdown.selectOption(languages[language]);
    await this.page.waitForTimeout(2000);
    console.log(`Langauge is currently set to '${language}'...`);
  }
}