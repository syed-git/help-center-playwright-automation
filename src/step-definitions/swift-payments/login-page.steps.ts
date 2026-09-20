import { When } from "@cucumber/cucumber";
import * as fs from "fs";
import * as path from "path";
import { LoginPage } from "../../pages/swift-payments/login-page";
import { CustomWorld } from "../../support/world";
const environment = process.env.ENV || "uat1";
const envDetails = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, `../../config/${environment}.json`), "utf-8")
);

When("user logs in to Swift Payments", async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  const baseUrl = envDetails.swift_payments.baseUrl;
  const userName = envDetails.swift_payments.users[0].userName;
  const password = envDetails.swift_payments.users[0].password;
  this.swiftLoggedInUser = await loginPage.loginToSwiftPayments(userName, password, baseUrl);
});

When("user logs out from Swift Payments", async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.logout();
});

