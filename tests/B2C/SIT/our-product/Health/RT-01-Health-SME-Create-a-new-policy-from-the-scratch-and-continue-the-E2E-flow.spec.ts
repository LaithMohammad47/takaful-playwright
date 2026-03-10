import { Page, test, Browser } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { openBrowser } from "tests/Keywords.js";
import { JsonReader } from "utils/JsonReader.js";

test.describe
  .serial("@TS_01 @Regression @Health RT_01_Health SME - Create a new policy from the scratch and continue the E2E flow.", () => {
  let page: Page;
  let pm: PageManager;
  let browser: Browser;

  const users = JsonReader.getData<
    Array<{
      CR: string;
      NationalIdIqamaNumber: string;
      emailAddress: string;
      mobileNumber: string;
      sequenceNumber: string;
      VAT: string;
      driverNationalID: string;
      driverDOB: string;
      manufactureYEAR: string;
    }>
  >("test-data/SmeData.json");
  const user = users[1];
  /*
  const cardDetails = JsonReader.getData<
    Array<{
      CARDNUM: string;
      EXPIRYDATE: string;
      CVV: string;
      CardHolderName: string;
      Iban: string;
    }>
  >("test-data/cardPaymentData.json");
  const cardInfo = cardDetails[0];
  */
  const userss = JsonReader.getData<
    Array<{
      nationalID_IqamaID: string;
      customerDOB: string;
      mobileNumber: string;
      emailAddress: string;
      sequenceNumber: string;
      AddDriverDOB: string;
    }>
  >("test-data/MotorData.json");
  const user2 = userss[2];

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

  test("Click On the Next arrow button in the Home page", async () => {
    await test.step("check the health section exists", async () => {
      await pm.ARTHomePage().clickOnTheNextArrowButtonFromTheHomePage();
    });
    await test.step("click on health section", async () => {
      await pm.ARTHomePage().clickOnHealthSection();
    });
  });
  test("Handling the Health Form", async () => {
    await test.step("Fill the 'Get Your Policy No' Form", async () => {
      await pm.InMotorInsurancePage().fillingTheHealhPolicyForm(
        user.CR,
        //  user.VAT,
        user2.nationalID_IqamaID,
        user2.mobileNumber,
        //  user2.customerDOB,
        // user2.emailAddress,
      );
    });

    await test.step("Handle the Policy Holder Field for Health", async () => {
      await pm.InBusinessMotorInsurancePage().handlingThePolicyHolderFieldForHealth();
    });

    await test.step("Click On Accept And Proceed Button", async () => {
      await pm.InBusinessMotorInsurancePage().clickOnAcceptAndProceedButton();
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });
});
