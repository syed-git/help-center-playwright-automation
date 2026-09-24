import { When } from "@cucumber/cucumber";
import { AvengersHomePage } from "../../pages/avengers-hub/avengers-home-page";
import { CustomWorld } from "../../support/world";


function resolveAgentNumber(agentNumberText?: string): number {
  return agentNumberText ? parseInt(agentNumberText, 10) : 1;
}

When(/^agent(?: (\d+))? changes status to ["']([^"']+)["']$/, async function (this: CustomWorld, agentNumberText: string | undefined, action: string) {
  const agentNumber = resolveAgentNumber(agentNumberText);
  const agentPage = await this.getAgentPage(agentNumber);
  const homePage = new AvengersHomePage(agentPage);
  await homePage.action(action);
});

When(/^agent(?: (\d+))? (accepts|declines) the request$/, async function (this: CustomWorld, agentNumberText: string | undefined, verb: string) {
  const agentNumber = resolveAgentNumber(agentNumberText);
  const agentPage = await this.getAgentPage(agentNumber);
  const homePage = new AvengersHomePage(agentPage);
  if (verb === 'accepts') {
    await homePage.acceptRequest();
  } else if (verb === 'declines') {
    await homePage.declineRequest();
  }

});

When(/^agent(?: (\d+))? performs ["']([^"']+)["'] operation$/, async function (this: CustomWorld, agentNumberText: string | undefined, action: string) {
  const agentNumber = resolveAgentNumber(agentNumberText);
  const agentPage = await this.getAgentPage(agentNumber);
  const homePage = new AvengersHomePage(agentPage);
  await homePage.performOperation(action);
});

When(/^agent(?: (\d+))? closes the page$/, async function (this: CustomWorld, agentNumberText: string | undefined) {
  const agentPage = await this.getAgentPage(resolveAgentNumber(agentNumberText));
  await agentPage.close();
});

When("agent {int} transfers the conversation to agent {int}", async function (this: CustomWorld, senderIndex: number, receiverIndex: number) {
  const agentPage = await this.getAgentPage(senderIndex);
  const agentPage2 = await this.getAgentPage(receiverIndex);
  console.log(await agentPage2.title());
  const homePage = new AvengersHomePage(agentPage);
  await homePage.transferConversation(this.avengersHubLoggedInAgent);
});

When(/^agent(?: (\d+))? sends ["']([^"']+)["'] message to user$/, async function (this: CustomWorld, agentNumberText: string | undefined, message: string) {
  const agentPage = await this.getAgentPage(resolveAgentNumber(agentNumberText));
  const homePage = new AvengersHomePage(agentPage);
  await homePage.sendMessageToUser(message);
});

When(/^agent(?: (\d+))? downloads the transcript$/, async function (this: CustomWorld, agentNumberText: string | undefined) {
  const agentPage = await this.getAgentPage(resolveAgentNumber(agentNumberText));
  const homePage = new AvengersHomePage(agentPage);
  await homePage.downloadTheTranscript();
});




