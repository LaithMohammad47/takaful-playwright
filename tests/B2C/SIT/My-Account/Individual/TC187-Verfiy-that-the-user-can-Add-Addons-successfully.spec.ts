import { Page, test, Browser } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";
import { fetchOtpFlow } from "tests/otpHelper.js";

test.describe
  .serial("@TC187 @Regression  Verfiy that the user is able to add addons the policy successfully", () => {
  let page: Page;
  let pm: PageManager;
  let browser: Browser;
  const cardDetails = JsonReader.getData<
    Array<{
      CARDNUM: string;
      EXPIRYDATE: string;
      CVV: string;
      CardHolderName: string;
      Iban: string;
    }>
  >("test-data/cardPaymentData.json");
  const cardInfo = cardDetails[1];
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
  const user = users[1];

  test.beforeAll(async () => {
    await test.step("Launch the URL", async () => {
      const result = await openBrowser("edge", JsonReader.getEnv("uat2").baseUrl);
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
  test("Handling The Individual Login", async () => {
    await test.step("Click on My Account Button", async () => {
      await pm.InMyAccountPage().clickOnMyAccountButton();
    });
    await test.step("Click on Individual Button", async () => {
      await pm.InMyAccountPage().clickOnIndividualButton();
    });
    await test.step("Fill Individual Login Form", async () => {
      await pm
        .InMyAccountPage()
        .handlingTheLoginIndividualForm(user.nationalID_IqamaID, user.mobileNumber);
    });
    await test.step("Click on Proceed Button", async () => {
      await pm.InMyAccountPage().clickOnTheProceedButton();
    });
  });
  test("Fill OTP Code", async ({ request }) => {
    await test.step("Fill first OTP container", async () => {
      const otp = await fetchOtpFlow(request);
      await pm.InVerificationCodePage().fillTheOTPsAfterAnyLogin(otp);
    });
  });

  test("Handling My-Policies Page", async () => {
    await test.step("click on motor  button", async () => {
      await pm.InMyPoliciesPage().clickOnMotorType();
    });
    await test.step("click on policy details button", async () => {
      await pm.InMyPoliciesPage().clickOnTheFirstPolicyDetailsButton();
    });
    await test.step("click on add addons button", async () => {
      await pm.InMyPoliciesPage().clickingOnAddAddons();
    });
    await test.step("handling the add addons actions", async () => {
      await pm.InMyPoliciesPage().handlingTheAddaddonsAction();
      await pm.InMyPoliciesPage().handlinTheFirstPaymentAction();

      await pm.InMyPoliciesPage().waitForSeconds(0.5);
    });
    await test.step("handling the payment action", async () => {
      await pm
        .InPaymentConfirmationPage()
        .fillingThePaymentFields(cardInfo.CARDNUM, cardInfo.EXPIRYDATE, cardInfo.CVV);
      await pm.InMyPoliciesPage().waitForSeconds(0.5);
    });
  });
  test.afterAll(async () => {
    await browser.close();
  });
});
