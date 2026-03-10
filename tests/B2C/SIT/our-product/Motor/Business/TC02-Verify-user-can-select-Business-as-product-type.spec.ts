import { Page, test, Browser, expect } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";

test.describe.serial("@TC02 @Regression   Verify user can select Business as product type", () => {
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

  test("Clicking On The Business button from the top options", async () => {
    await test.step("Verify the Business option is exist", async () => {
      await expect(pm.ARTHomePage().businessOptionOnTheTop).toBeVisible();
    });
    await test.step("Clicking on the top Business option", async () => {
      await pm.ARTHomePage().clickOnTheBusinessOptionFromTheTop();
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });
});
