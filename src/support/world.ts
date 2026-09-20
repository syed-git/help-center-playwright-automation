import { IWorldOptions, World, setWorldConstructor } from "@cucumber/cucumber";
import { Browser, BrowserContext, Page } from "playwright/test";

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  context1!: BrowserContext;
  page!: Page;
  page1!: Page;
  page2!: Page;
  environment!: string;
  language!: string;
  currentPage!: string;
  swiftLoggedInUser!: string;
  avengersHubLoggedInAgent!: string;
  temp!: number;

  constructor(options: IWorldOptions) {
    super(options);
  }

  async getAgentPage(agentIndex: number) {
    if (agentIndex === 1) return this.page1;
    if (agentIndex === 2) {
      if (!this.context1) {
        this.context1 = await this.browser.newContext({ 
          ignoreHTTPSErrors: true,
          viewport: { width: 1080, height: 720 }
        });
        await this.context1.clearCookies();
        this.page2 = await this.context1.newPage();
      }
      return this.page2;
    }
    throw new Error(`Unsupported agent number: ${agentIndex}, only 1 and 2 are supported.`);
  }
}

setWorldConstructor(CustomWorld);