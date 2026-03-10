import { Page, test, Browser, expect } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";

test.describe.serial("@TC01 @Regression  Verify user can select Individual as product type", () => {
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

  test("Clicking On The Individual button from the top options", async () => {
    await test.step("Clicking on the top individual option", async () => {
      await expect(pm.ARTHomePage().individualOption).toBeVisible();
      await pm.ARTHomePage().clickOnTheBIndividualOptionFromTheTop();
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });
});
