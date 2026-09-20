import { When, Given } from "@cucumber/cucumber";
import { HomePage } from "../../pages/swift-payments/home-page";
import { CustomWorld } from "../../support/world";


When('user launches chatbot and waits for onborading options', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  await homePage.launchChatbot(this.language, this.swiftLoggedInUser);
});

Given("user sets the language to {string}", async function (this: CustomWorld, currentLanguage: string) {
  const home = new HomePage(this.page);
  this.language = currentLanguage;
  await home.setLanguage(this.language);
});


