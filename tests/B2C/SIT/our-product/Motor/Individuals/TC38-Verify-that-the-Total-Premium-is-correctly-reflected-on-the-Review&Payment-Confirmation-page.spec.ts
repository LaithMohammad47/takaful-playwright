import { Page, test, Browser, expect } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";

test.describe
  .serial("@TC38 @Regression  Verify that the Total Premium is correctly reflected on the Review & Payment Confirmation page", () => {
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
  const user = users[2];

  const users_2 = JsonReader.getData<
    Array<{
      nationalID_IqamaID: string;
      customerDOB: string;
      mobileNumber: string;
      emailAddress: string;
      sequenceNumber: string;
      AddDriverDOB: string;
    }>
  >("test-data/MotorData.json");
  const user2 = users_2[0];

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

  test("Fill Motor Insurance Form", async () => {
    await test.step("Fill policy holder details", async () => {
      await pm
        .InMotorInsurancePage()
        .fillingThePolicyHolderDetails(
          user.nationalID_IqamaID,
          user.mobileNumber,
          user.customerDOB,
          user.emailAddress,
        );
    });
    await test.step("Adding the new vehicle - Filling the Owner Ship", async () => {
      await pm
        .InMotorInsurancePage()
        .fillTheOwnerShipTransferSection(
          user2.nationalID_IqamaID,
          user2.sequenceNumber,
          user2.emailAddress,
        );
    });
  });

  test("Fill OTP Code", async () => {
    await test.step("Fill first OTP container", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
    });
  });

  test("Doing Actions in Premium Calculations Page", async () => {
    await test.step("Wait for URL to load", async () => {
      await pm.InPremiumCalculationPage().waitForLoad(/premium-calculation/);
      await page.locator(".loader, .spinner").waitFor({ state: "hidden" });
    });
    await test.step("Click on Smart insurance container", async () => {
      await pm.InPremiumCalculationPage().ClickOnSmartInsurance();
    });

    await test.step("Click on Add New Driver", async () => {
      await pm.InPremiumCalculationPage().seclectAndclickOnAddNewDriver();
    });

    await test.step("Fill Driver Info", async () => {
      await pm.InPremiumCalculationPage().fillDriverInfo("1023392317", "12-08-1961");
    });

    await test.step("Click on Add Driver Button", async () => {
      await pm.InPremiumCalculationPage().clickOnAddDriverButton();
      await page.waitForTimeout(2500);
    });

    await test.step("Add Add-Ons", async () => {
      await pm.InPremiumCalculationPage().Add_AddOns();
    });

    await test.step("Verify Premium + VAT = Total", async () => {
      await pm.InPremiumCalculationPage().handlingThePremiumValueForSmartInsurance();
    });
  });

  test("Verify The Actions in Review and Payment Confirmations", async () => {
    /*
    await test.step("Fill the IBAN field", async () => {
      await pm.InPaymentConfirmationPage().fillTheIbanField(cardInfo.Iban);
    });

    await test.step("Click on Save button", async () => {
      await expect(pm.InPaymentConfirmationPage().saveButton).toBeVisible();
      await pm.InPaymentConfirmationPage().clickOnSaveButton();
    });
*/
    await test.step("Select the payment method", async () => {
      await expect(pm.InPaymentConfirmationPage().paymentMethodType).toBeVisible();
      await pm.InPaymentConfirmationPage().selectThePaymentMethod();
    });
    await test.step("Click on Confirm and Pay button", async () => {
      await pm.InPaymentConfirmationPage().clickOnConfirmAndPayButton();
    });

    await test.step("Enter card details", async () => {
      await pm
        .InPaymentConfirmationPage()
        .enterCardDetails(cardInfo.CARDNUM, cardInfo.EXPIRYDATE, cardInfo.CVV);
    });

    await test.step("Fill the card holder name", async () => {
      await pm.InPaymentConfirmationPage().fillTheCardHolderName(cardInfo.CardHolderName);
    });

    await test.step("Click on Proceed To Payment button", async () => {
      await pm.InPaymentConfirmationPage().clickOnPayNowButton();
    });

    await test.step("Click on ACS Pay button", async () => {
      await pm.InPaymentConfirmationPage().ACS_clickOnSubmitButton();
    });
  });

  test.afterAll(async () => {
    await browser.close();
  });
});
