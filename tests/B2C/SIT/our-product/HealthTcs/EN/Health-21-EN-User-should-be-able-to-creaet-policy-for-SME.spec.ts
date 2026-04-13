import { Page, test, Browser, expect } from "@playwright/test";
import { PageManager } from "src/Page-Manager/PageManager.js";
import { PageManager2 } from "src/Page-Manager/PageManager2.js";
import { API_SetCitizenDateOfBirth } from "tests/apis-folder/set-citizen-dob.js";
import { API_SetCommercialRegistration } from "tests/apis-folder/set-commercial-registration.js";
import { delay, openBrowser } from "tests/Keywords.js";
import { JsonReader } from "utils/JsonReader.js";

test.describe
  .serial("TC021 @Regression @Health User should be able to creaet policy for SME", () => {
  let page: Page;
  let pm: PageManager2;
  let pm1: PageManager;
  let browser: Browser;

  const HitOnTheSetCommercialRegistrationAPI = new API_SetCommercialRegistration();
  const HitOnTHeSetCitizenDateOfBirthAPI = new API_SetCitizenDateOfBirth();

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

  const users = JsonReader.getData<Array<{ username: string; password: string }>>(
    "test-data/AgentUserUAT.json",
  );
  const user = users[1];

  test.beforeAll(async () => {
    await test.step("Launch the URL", async () => {
      const result = await openBrowser("chromium", JsonReader.getEnv("uat").baseUrl);
      browser = result.browser;
      page = result.page;
      pm = new PageManager2(page);
      pm1 = new PageManager(page);
    });
  });

  test("Login Actions", async () => {
    const onboarding = pm.inOnboardingPage();
    await test.step("Click on Agent Login button", async () => {
      await onboarding.clickOnAgentLoginButton();
    });
    await test.step("Enter username", async () => {
      await onboarding.fillUserNameField(user.username);
    });
    await test.step("Enter password", async () => {
      await onboarding.fillPasswordField(user.password);
    });
    await test.step("Click on Sign In button", async () => {
      await onboarding.clickOnSignInButton();
    });
  });

  test("Verify the visibility of the Create button", async () => {
    const home = pm.inHomePage();
    await test.step("Click on Quotations button", async () => {
      await home.clickOnQuotationsTextButton();
    });
    await test.step("Verify Create button is visible", async () => {
      await expect(home.createButton).toBeVisible({ timeout: 10000 });
    });
    await test.step("Click on Create button", async () => {
      await home.clickOnCreatButton();
    });
  });

  test("Verify Selecting sme", async () => {
    const quotations = pm.inQuotationsPage();
    await test.step("Verify sme option is visible", async () => {
      await expect(quotations.smeOption).toBeVisible({ timeout: 10000 });
    });
    await test.step("Click on sme option", async () => {
      await quotations.clickOnSME();
    });
    await test.step("Click on health button", async () => {
      await quotations.clickOnHelathOption();
    });
  });

  test("handling the sme health flow", async ({ request }) => {
    const flow = pm.InSMEhelathCreationFlow();

    await test.step("click on add company button", async () => {
      await flow.clickOnCompanyButton();
    });

    await test.step("cchecking the company API call", async () => {
      HitOnTheSetCommercialRegistrationAPI.setRequest(request);
      const crFromTheAPI = await HitOnTheSetCommercialRegistrationAPI.setCommercialRegistration();
      const randomPart = Math.floor(10000000 + Math.random() * 90000000).toString();

      await flow.fillTheNewCompanyDetails(
        crFromTheAPI.crNationalNO,
        `5${randomPart}`,
        "Laith.M@alrajhitakaful.com",
        "333333333333333",
      );
      await flow.clickOnSaveButton();
      await flow.waitForSeconds(0.2);
    });

    await flow.clickOnNextButton();
    await flow.clickOnLowestPriceButton();
    await flow.clickOnAddMembersManually();

    const addMember = async () => {
      HitOnTHeSetCitizenDateOfBirthAPI.setRequest(request);
      const ValuesFromTheApi = await HitOnTHeSetCitizenDateOfBirthAPI.setCitizenInfo();
      await flow.fillTheNewMembersDetails(ValuesFromTheApi.nationalId, "15/08/1978", "500000000");
      await flow.clickOnCompanyIDField();
      await flow.clickOnCompanyID_Option();
      await flow.clickOnVerifyButton();
      await flow.waitForSeconds(0.2);
      await flow.clickOnSaveButton();
    };

    await addMember();
    await flow.clickOnAddMembersManually();
    await addMember();
    await flow.clickOnAddMembersManually();
    await addMember();

    await flow.clickOnNextButton();
    await flow.clickOnMDFbutton();
    await flow.clickOnIqamaNationalIDField();
    await flow.clickOnNationalIqamaIdOptionbutton();
    await flow.clickOnCustomerRadioButton();
    await flow.clickOnSaveButton();
  });

  test("Handling the rest of the flow", async () => {
    const quotations = pm.inQuotationsPage();
    const flow = pm.InSMEhelathCreationFlow();
    const payment = pm1.InPaymentConfirmationPage();

    await quotations.clickOnHelathTypeInQuotationsPage();
    await quotations.handlingTheHealthEmailOutLook();
    await pm.InVerificationCodePage().fillTheFirstOTPContainer();
    await quotations.clickOnSubmitButton();

    await flow.clickOnNextButton();
    await flow.handlingThe2CheckBOxes();
    await flow.clickOnNextButton();
    await flow.clickOnConfirmButton();
    await flow.handlingThelastCheckBox();
    await flow.clickOnPayButton();
    await flow.handlingTheLastPaymentMethod();
    await flow.clickOnLastPayButton();
    await payment.waitForSeconds(0.1);

    await payment.enterCardDetails(cardInfo.CARDNUM, cardInfo.EXPIRYDATE, cardInfo.CVV);
    await payment.fillTheCardHolderName(cardInfo.CardHolderName);
    await payment.clickOnPayNowButton();
    await payment.ACS_clickOnSubmitButton();
  });

  test.afterAll(async () => {
    if (browser) await browser.close();
    await delay(5000);
  });
});
