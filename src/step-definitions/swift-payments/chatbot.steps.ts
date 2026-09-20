import { When, Given } from "@cucumber/cucumber";
import { Chatbot } from "../../pages/swift-payments/chatbot";
import { CustomWorld } from "../../support/world";


When('validates the {string} flow', async function (this: CustomWorld, flowName: string) {
  const chatbot = new Chatbot(this.page);
  await chatbot.validatetConversation(flowName, this.language);
});

When('user end the current session', async function (this: CustomWorld) {
  const chatbot = new Chatbot(this.page);
  await chatbot.endCurrentSession();
});

When('user verifies system message {string}', async function (this: CustomWorld, expectedMessage: string) {
  const chatbot = new Chatbot(this.page);

  // resolve any ${worldFieldName} placeholders in the Gherkin string against the world instance
  const resolved = expectedMessage.replace(/\$\{(\w+)\}/g, (_match, key: string) => {
    const value = (this as any)[key];
    if (value === undefined || value === null || value === '') {
      throw new Error(`System message placeholder \${${key}} is not set on the world.`);
    }
    return String(value);
  });
  await chatbot.verifySystemMessage(resolved);
});

When(/^user (sends|selects) ["']([^"']*)["'] message and expects to see (\d+) responses$/, async function (this: CustomWorld, verb: string, message: string, expectedResponseCount: number) {
  const chatbot = new Chatbot(this.page);
  this.temp = await chatbot.sendMessageAndExpectResponse(message, expectedResponseCount, verb);
});

When("user expects to see in response {int}:", async function (this: CustomWorld, responseIndex: number,  expecetdText: string) {
  const chatbot = new Chatbot(this.page);
  await chatbot.expectToSeeInResponse(expecetdText, responseIndex, this.temp);
});


When("user sends {string} message to agent", async function (this: CustomWorld, message: string) {
  const chatbot = new Chatbot(this.page);
  await chatbot.sendMessageToAgent(message);
});

When("user downloads the transcript", async function (this: CustomWorld) {
  const chatbot = new Chatbot(this.page);
  await chatbot.downloadTheTranscript();
});



