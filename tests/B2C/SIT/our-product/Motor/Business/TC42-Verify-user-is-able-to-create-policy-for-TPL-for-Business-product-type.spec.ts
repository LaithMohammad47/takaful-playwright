import { Page, test, Browser, expect } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";

test.describe
  .serial("@TC42 @Regression   Verify user is able to create policy for TPL for Business product type", () => {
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

  test("Access The Business types Of Insurance", async () => {
    await test.step("Click Business option from top menu", async () => {
      await pm.ARTHomePage().clickOnTheBusinessOptionFromTheTop();
    });

    await test.step("Select Motor option for Business", async () => {
      await pm.ARTHomePage().clickOnMotorOptionForTheBusiness();
    });

    await test.step("Click Get Your Policy Now on Motor Insurance page", async () => {
      await pm.InMotorInsurancePage().clickOnGetYourPolicyNowAfterClickingOnMotorInsuranceOption();
    });

    await test.step("Fill Business Motor Insurance form", async () => {
      await pm
        .InBusinessMotorInsurancePage()
        .fillingMotorInsuranceFormForBusiness(
          user.CR,
          user.NationalIdIqamaNumber,
          user.mobileNumber,
          user.emailAddress,
          user.VAT,
        );
    });

    await test.step("Enter Policy Start Date dynamically", async () => {
      await pm.InBusinessMotorInsurancePage().handlingThePolicyHolderField();
    });

    await test.step("Accept terms and proceed", async () => {
      await pm.InBusinessMotorInsurancePage().clickOnAcceptAndProceedButton();
    });
  });

  test("Fill OTP Code", async () => {
    await test.step("Fill first OTP container", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
    });
  });

  test("Handling Adding Vehicles Sections", async () => {
    await test.step("Click on Proceed Button", async () => {
      await pm.InBusinessMotorInsuranceFlow().clickOnProceedButton();
    });

    await test.step("Click on Add Vehicle Manually", async () => {
      await pm.InBusinessMotorInsuranceFlow().clickOnAddVehicleManually();
    });

    await test.step("Select Owner Ship Number from Motor Details", async () => {
      await pm
        .InBusinessMotorInsuranceFlow()
        .selectOwnerShipOptionFromTheMotorDetails(user2.nationalID_IqamaID, user2.sequenceNumber);
    });

    await test.step("Select Third Party Insurance Option", async () => {
      await pm.InBusinessMotorInsuranceFlow().clickOnThirdPartyInsuranceRadioButton();
    });

    await test.step("Click on Proceed Button again", async () => {
      await pm.InBusinessMotorInsuranceFlow().clickOnProceedButton();
    });
  });
  test("Handling Add Addons Sections", async () => {
    await test.step("Navigate to Add-Ons Section", async () => {
      await pm.InBusinessMotorInsuranceFlow().clickOnAddOns();
    });

    await test.step("Click on Proceed Button", async () => {
      await pm.InBusinessMotorInsuranceFlow().clickOnProceedButton();
    });
  });

  test("Handling Add Additional Driver", async () => {
    await test.step("Fill Driver Details", async () => {
      await pm
        .InBusinessMotorInsuranceFlow()
        .fillDriverDetails(user.driverNationalID, user.driverDOB);
    });

    await test.step("Click on Add Driver Button", async () => {
      await pm.InBusinessMotorInsuranceFlow().clickOnAddDriverButton();
    });

    await test.step("Click on Proceed Button", async () => {
      await pm.InBusinessMotorInsuranceFlow().clickOnProceedButton();
    });
  });

  test("Handling Quotation Section", async () => {
    await test.step("Click on Download PDF Button", async () => {
      await pm.InBusinessMotorInsuranceFlow().clickOnDownloadPDFButton();
    });

    await test.step("Click on Proceed Button", async () => {
      await pm.InBusinessMotorInsuranceFlow().clickOnProceedButton();
    });
  });

  test("Fill OTP Code Again", async () => {
    await test.step("Fill first OTP container", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
    });
  });
  test("Select payment method and confirm payment", async ({}) => {
    await test.step("Fill the IBAN field", async () => {
      await pm.InPaymentConfirmationPage().waitForSeconds(0.6);
      await pm.InPaymentConfirmationPage().fillTheIbanField(cardInfo.Iban);
    });

    await test.step("Click on Save button", async () => {
      await expect(pm.InPaymentConfirmationPage().saveButton).toBeVisible();
      await pm.InPaymentConfirmationPage().clickOnSaveButton();
    });

    await test.step("Select the payment method", async () => {
      await pm.InPaymentConfirmationPage().selectThePaymentMethod();
    });

    await test.step("Click on Confirm and Pay button", async () => {
      await pm.InPaymentConfirmationPage().clickOnConfirmAndPayButton();
      await page.waitForTimeout(5000);
    });
  });
  test("Complete card payment process", async () => {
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
