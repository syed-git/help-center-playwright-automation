import { When } from "@cucumber/cucumber";
import * as fs from "fs";
import * as path from "path";
import { AvengersLoginPage } from "../../pages/avengers-hub/avengers-login-page";
import { CustomWorld } from "../../support/world";
const environment = process.env.ENV || "uat1";
const envDetails = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, `../../config/${environment}.json`), "utf-8")
);

function resolveAgentNumber(agentNumberText?: string): number {
  return agentNumberText ? parseInt(agentNumberText, 10) : 1;
}

When(/^agent(?: (\d+))? logs in to Avengers Hub$/, async function (this: CustomWorld, agentNumberText?: string) {
  const agentNumber = resolveAgentNumber(agentNumberText);
  const agentPage = await this.getAgentPage(agentNumber);
  const loginPage = new AvengersLoginPage(agentPage);
  const baseUrl = envDetails.avengers_hub.baseUrl;
  const userName = envDetails.avengers_hub.users[agentNumber - 1].userName;
  const password = envDetails.avengers_hub.users[agentNumber - 1].password;
  this.avengersHubLoggedInAgent = await loginPage.loginToAvengersHub(userName, password, baseUrl);
});

When(/^agent(?: (\d+))? logs out from Avengers Hub$/, async function (this: CustomWorld, agentNumberText?: string) {
  const agentPage = await this.getAgentPage(resolveAgentNumber(agentNumberText));
  const loginPage = new AvengersLoginPage(agentPage);
  await loginPage.logout();
});

