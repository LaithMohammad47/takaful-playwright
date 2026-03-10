import { Page, test, Browser, expect } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";

test.describe.serial("@TC153 @Regression  Verify the Policy Renewal option", () => {
  let page: Page;
  let pm: PageManager;
  let browser: Browser;

  test.beforeAll(async () => {
    await test.step("Launch the URL", async () => {
      const result = await openBrowser("edge", JsonReader.getEnv("uat1").baseUrl);
      browser = result.browser;
      page = result.page;
      pm = PageManager.getInstance(page);
    });
  });

  test("Navigate to Motor Insurance Page", async () => {
    await test.step("Click Allow Button", async () => {
      await pm.ARTHomePage().clickOnAllowButtonForAccess();
    });
  });

  test("Access The Business types Of Insurance", async () => {
    await test.step("Click Business option from top menu", async () => {
      await pm.ARTHomePage().clickOnTheBusinessOptionFromTheTop();
    });

    await test.step("Select Motor option for Business", async () => {
      await pm.ARTHomePage().clickOnMotorOptionForTheBusiness();
    });

    await test.step("Check the policy renewal button appearence", async () => {
      await expect(pm.InMotorInsurancePage().policyRenewalButton).toBeVisible();
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });
});
