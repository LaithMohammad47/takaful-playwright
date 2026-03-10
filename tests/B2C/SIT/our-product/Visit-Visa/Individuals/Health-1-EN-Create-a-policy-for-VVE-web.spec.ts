import { Page, test, Browser } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";

test.describe
  .serial("@TC01 @Regression @Health The customer can go to create a policy with valid data", () => {
  let page: Page;
  let pm: PageManager;
  let browser: Browser;

  const users = JsonReader.getData<
    Array<{
      visitvisa: string;
      dob: string;
      mobileNumber: string;
      emailAddress: string;
    }>
  >("test-data/visitvidausers.json");
  const user = users[0];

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

  test("Handling the visit visa first form", async () => {
    await test.step("Click On Visit Visa", async () => {
      await pm.ARTHomePage().clickOnVisitVisaOption();
    });
    await test.step("Fill the first form", async () => {
      await pm.ARTHomePage().fillVisitVisaStartForm(user.visitvisa, user.dob, user.mobileNumber);
    });
    await test.step("Click On Get Your policy now button", async () => {
      await pm.ARTHomePage().clickOnGetYourPolicyButton();
    });
  });

  test("handling the visit visa form", async () => {
    await test.step("fill the visit visa form", async () => {
      await pm.InMyPoliciesPage().fillVisitVisaExtensionInsurance(user.emailAddress);
    });
    await test.step("click on accept and proceed button", async () => {
      await pm.InMyPoliciesPage().clickOnAcceptAndProceedButton();
    });
  });

  test("Handling The verification code", async () => {
    await test.step("filling the otps", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
      await page.waitForTimeout(5000);
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });
});
