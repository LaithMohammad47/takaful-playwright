import { Page, test, Browser } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { JsonReader } from "../../../../../../utils/JsonReader.js";
import { openBrowser } from "tests/Keywords.js";
import { API_SetCitizenDateOfBirth } from "tests/apis-folder/set-citizen-dob.js";
import { API_SetIQAMADatOfBirth } from "tests/apis-folder/set-IQAMA-dob.js";
import { API_SetIbanValidationMatch } from "tests/apis-folder/set-iban-validation-match.js";
test.describe
  .serial("@TC05 @Regression @Health Health || DH || Verify user can complete payment", () => {
  let page: Page;
  let pm: PageManager;
  let browser: Browser;
  const HitOnTHeSetCitizenDateOfBirthAPI = new API_SetCitizenDateOfBirth();
  const HitOnTheSetIqamaDateOfBirth = new API_SetIQAMADatOfBirth();
  const HitOnTheSetIbanValidationMatch = new API_SetIbanValidationMatch();
  let nationalId: string;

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
      mobileNumber: string;
      customerDOB: string;
      AddDriverDOB: string;
      emailAddress: string;
      sequenceNumber: string;
      domesticHelperId: string;
      dateOfBirthDomesticHelper: string;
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

  test("Navigate to Domestic Helper Insurance Page", async () => {
    await test.step("Click Allow Button", async () => {
      await pm.ARTHomePage().clickOnAllowButtonForAccess();
    });
    await test.step("Click On Individual Button", async () => {
      await pm.ARTHomePage().clickOnIndividualButtonInTheMiddleOfTHePage();
    });
    await test.step("Click On Domestic Helper", async () => {
      await pm.ARTHomePage().clickOnDomesticHelperInsuranceButton();
    });
  });

  test("Handling The Domestic Helper Policy Form", async ({ request }) => {
    await test.step("Click Allow Button", async () => {
      HitOnTHeSetCitizenDateOfBirthAPI.setRequest(request);
      const ValuesFromTheApi = await HitOnTHeSetCitizenDateOfBirthAPI.setCitizenInfo();
      nationalId = ValuesFromTheApi.nationalId;
      console.log("The First National Id i start with ==> " + nationalId);
      console.log(
        "The First Date Of Birth for the National Id i start with ==> " + ValuesFromTheApi.dob,
      );

      await pm
        .ARTHomePage()
        .fillDomesticHelperForm(nationalId, user.customerDOB, user.mobileNumber);
    });
    await test.step("click on get your policy now button", async () => {
      await pm.ARTHomePage().clickOnGetYourPolicyButton();
    });
    await test.step("Filling The Email Field", async () => {
      await pm.InDomestciHelperFlow().fillTheEmailAddress(user.emailAddress);
    });
    await test.step("clicking on accept and proceed", async () => {
      await pm.InDomestciHelperFlow().clickOnAcceptAndProceedButton();
    });
    await test.step("handling the otps", async () => {
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
    });
  });

  test("Handling The Domestic Helper Policy Flow", async ({ request }) => {
    await test.step("click on got it button", async () => {
      await pm.InDomestciHelperFlow().clickOnGotItButton();
    });

    await test.step("Filling the domestic Helper form", async () => {
      HitOnTheSetIqamaDateOfBirth.setRequest(request);
      const DH_fromTheAPI = await HitOnTheSetIqamaDateOfBirth.setIqamaInfo(nationalId);
      console.log("The DH I want to fill ===> " + DH_fromTheAPI.Iqama_ID);
      console.log("The Date of birth I want to fill ===> " + DH_fromTheAPI.dob);

      await pm
        .InDomestciHelperFlow()
        .handlingTheDomesticHelperForm(
          DH_fromTheAPI.Iqama_ID,
          DH_fromTheAPI.dob,
          user.mobileNumber,
        );
    });
    await test.step("click on add domistic helper button", async () => {
      await pm.InDomestciHelperFlow().clickOnAddDomesticHelperButton();
    });
    await test.step("click on proceed button", async () => {
      await pm.InDomestciHelperFlow().clickOnProceedButton();
    });
  });
  test("Handling The Medical Declaritcation", async () => {
    await test.step("click on proceed button", async () => {
      await pm.InDomestciHelperFlow().clickOnProceedButton();
    });
  });

  test("Handling the payment method", async ({ request }) => {
    await test.step("select the payment method", async () => {
      HitOnTheSetIbanValidationMatch.setRequest(request);
      const IbanFromTheApi =
        await HitOnTheSetIbanValidationMatch.setIbanValidationMatch(nationalId);
      console.log(
        "I want to copy the iban i will put it in the UI = [" + IbanFromTheApi.returnedIban + "] =",
      );
      await pm.InPaymentConfirmationPage().fillTheIbanField(IbanFromTheApi.returnedIban);
      await pm.InPaymentConfirmationPage().waitForSeconds(0.2);
      await pm.InPaymentConfirmationPage().clickOnSaveButton();
      await pm.InPaymentConfirmationPage().clickOnSaveButton();
    });
    await test.step("select the payment method", async () => {
      await pm.InPaymentConfirmationPage().selectThePaymentMethod();
    });

    await test.step("click on confirm and pay", async () => {
      await pm.InPaymentConfirmationPage().clickOnConfirmAndPayButton();
    });
    await test.step("wait action", async () => {
      await pm.InPaymentConfirmationPage().waitForSeconds(0.1);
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
