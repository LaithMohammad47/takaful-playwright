import { Page, test, Browser } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { openBrowser } from "tests/Keywords.js";
import { fetchOtpFlow } from "tests/otpHelper.js";
import { JsonReader } from "utils/JsonReader.js";

test.describe.serial("@TC019 @Regression @Health Track a DH claim-PARTIALLY-", () => {
  let page: Page;
  let pm: PageManager;
  let browser: Browser;

  const users = JsonReader.getData<
    Array<{
      nationalID_IqamaID: string;
      customerDOB: string;
      mobileNumber: string;
      emailAddress: string;
      sequenceNumber: string;
      AddDriverDOB: string;
    }>
  >("test-data/MotorData.json");
  const user = users[4];

  test.beforeAll(async () => {
    await test.step("Launch the URL", async () => {
      const result = await openBrowser("edge", JsonReader.getEnv("uat2").baseUrl);
      browser = result.browser;
      page = result.page;
      pm = new PageManager(page);
    });
  });

  test("Handling the Home Page", async () => {
    await test.step("Click Allow Button", async () => {
      await pm.ARTHomePage().clickOnAllowButtonForAccess();
    });
  });

  test("Handling The Individual Login", async () => {
    const accountPage = pm.InMyAccountPage();
    await test.step("Click on My Account Button", async () => {
      await accountPage.clickOnMyAccountButton();
    });
    await test.step("Click on Individual Button", async () => {
      await accountPage.clickOnIndividualButton();
    });
    await test.step("Fill Individual Login Form", async () => {
      await accountPage.handlingTheLoginIndividualForm(user.nationalID_IqamaID, user.mobileNumber);
    });
    await test.step("Click on Proceed Button", async () => {
      await accountPage.clickOnTheProceedButton();
      await accountPage.waitForSeconds(2);
    });
  });

  test("Fill OTP Code", async ({ request }) => {
    await test.step("Fill first OTP container", async () => {
      const otp = await fetchOtpFlow(request);
      await pm.InVerificationCodePage().fillTheOTPsAfterAnyLogin(otp);
    });
  });

  test("Handling My-Policies Page", async () => {
    const policiesPage = pm.InMyPoliciesPage();
    const homePage = pm.ARTHomePage();
    // const domesticHelp = pm.InDomestciHelperFlow();

    const checkPolicyDetails = async () => {
      // await domesticHelp.clickOnDomesticHelperButtonINMyPolicies();
      //1060021202
      await policiesPage.clickOnTheFirstPolicyDetailsButton();
      await policiesPage.waitForSeconds(2);
      await policiesPage.checkPolicyDetailsSection();
    };

    await test.step("check first policy details", async () => {
      await checkPolicyDetails();
    });

    await test.step("click on art image and my account", async () => {
      await policiesPage.clickOnARTimg();
    });

    await test.step("Access Track a claims", async () => {
      await homePage.clickOnClaimsButton();
      await homePage.clickOnTrackAClaimButton();
      await homePage.clickOnDomesticHelperClaimsButton();
    });
    await test.step("wait for seconds", async () => {
      await policiesPage.waitForSeconds(0.5);
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });
});
