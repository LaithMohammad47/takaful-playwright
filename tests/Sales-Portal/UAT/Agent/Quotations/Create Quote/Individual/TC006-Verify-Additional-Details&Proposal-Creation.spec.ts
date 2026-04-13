import { Page, test, Browser, expect } from "@playwright/test";
import { PageManager2 } from "src/Page-Manager/PageManager2.js";
import { delay, openBrowser } from "tests/Keywords.js";
import { JsonReader } from "utils/JsonReader.js";

test.describe
  .serial("TC006 @Regression @P&S @DT-Life Verify Additional Details & Proposal Creation", () => {
  let page: Page;
  let pm: PageManager2;
  let browser: Browser;

  const users = JsonReader.getData<
    Array<{
      username: string;
      password: string;
    }>
  >("test-data/AgentUserUAT.json");
  const user = users[0];

  const customerInfo = JsonReader.getData<
    Array<{
      nationalID: string;
      emailID: string;
      mobileNumber: string;
      birthYear: string;
      birthMonth: string;
    }>
  >("test-data/salesPortalAgentData.json");
  const users_sales = customerInfo[0];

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
  const usermotor = userss[6];

  test.beforeAll(async () => {
    await test.step("Launch the URL", async () => {
      const result = await openBrowser("chromium", JsonReader.getEnv("uat").baseUrl);
      browser = result.browser;
      page = result.page;
      pm = new PageManager2(page);
    });
  });
  test("Login Actions", async () => {
    await test.step("Click on Agent Login button", async () => {
      await pm.inOnboardingPage().clickOnAgentLoginButton();
    });

    await test.step("Enter username", async () => {
      await pm.inOnboardingPage().fillUserNameField(user.username);
    });

    await test.step("Enter password", async () => {
      await pm.inOnboardingPage().fillPasswordField(user.password);
    });

    await test.step("Click on Sign In button", async () => {
      await pm.inOnboardingPage().clickOnSignInButton();
    });
  });
  test("Verify the visibility of the Create button", async () => {
    await test.step("Click on Quotations button", async () => {
      await pm.inHomePage().clickOnQuotationsTextButton();
    });

    await test.step("Verify Create button is visible", async () => {
      await expect(pm.inHomePage().createButton).toBeVisible({ timeout: 10000 });
    });

    await test.step("Click on Create button", async () => {
      await pm.inHomePage().clickOnCreatButton();
    });
  });
  test("Verify Selecting Individual", async () => {
    await test.step("Verify Individual option is visible", async () => {
      await expect(pm.inQuotationsPage().individualOption).toBeVisible({ timeout: 10000 });
    });

    await test.step("Click on Individual option", async () => {
      await pm.inQuotationsPage().clickOnIndividual();
    });

    await test.step("Click on Life button", async () => {
      await pm.inQuotationsPage().clickOnLifeButton();
    });
  });
  test("Handling the policy holder section", async () => {
    await test.step("Check visibility of Select ID Type", async () => {
      await expect(pm.inQuotationsPage().selectIDType).toBeVisible();
    });

    await test.step("Check visibility of National ID / Iqama Number field", async () => {
      await expect(pm.inQuotationsPage().nationalID_IqamaNumbe).toBeVisible();
    });

    await test.step("Check visibility of Email ID field", async () => {
      await expect(pm.inQuotationsPage().emailID).toBeVisible();
    });

    await test.step("Check visibility of Mobile field", async () => {
      await expect(pm.inQuotationsPage().mobile).toBeVisible();
    });

    await test.step("Check visibility of Gregorian Calendar option", async () => {
      await expect(pm.inQuotationsPage().calendarTypeGregorianOption).toBeVisible();
    });

    await test.step("Check visibility of Birth Year dropdown", async () => {
      await expect(pm.inQuotationsPage().birthYear).toBeVisible();
    });

    await test.step("Check visibility of Birth Month dropdown", async () => {
      await expect(pm.inQuotationsPage().birthMonth).toBeVisible();
    });
  });
  test("Filling the Customer Information", async () => {
    await test.step("fill the customer Info", async () => {
      await pm
        .inQuotationsPage()
        .fillTheCustomerInformationUpdateMethod(
          users_sales.nationalID,
          users_sales.emailID,
          users_sales.mobileNumber,
          users_sales.birthYear,
          users_sales.birthMonth,
        );
    });
  });
  test("clicking on the verify button", async () => {
    await test.step("click on the verify button", async () => {
      await pm.inQuotationsPage().clickOnVerifyButton();
    });
  });
  test("Handling the Personal Details Section", async () => {
    await test.step("Fill the personal details section", async () => {
      await pm.inQuotationsPage().fillThePersonalDetailsSection();
    });

    await test.step("Fill the other details", async () => {
      await pm.inQuotationsPage().fillTheOtherDetails();
    });
    await test.step("handling the Add Payer Details", async () => {
      await pm.inQuotationsPage().handlingTheAddPayerDetails(usermotor.nationalID_IqamaID);
    });
    await test.step("Click on the Next button", async () => {
      await pm.inQuotationsPage().clickOnNextButton();
    });
  });
  test("Handling the Policy Details Section", async () => {
    await test.step("Fill the policy details section", async () => {
      await pm.inQuotationsPage().fillThePolicyDetailsSection();
    });

    await test.step("Fill the bank details section", async () => {
      await pm.inQuotationsPage().fillTheBankDetails();
    });
  });
  test("Upload Excel file to uploader", async () => {
    await test.step("Upload any of the files", async () => {
      await pm.inQuotationsPage().handlingTheUploadDriectDebitMandateDocument();
    });
  });

  test("Clicking On generate Quotation", async () => {
    await test.step("Click On any generate button", async () => {
      await pm.inQuotationsPage().clickOnGenerateQuotation();
    });
  });
  test("Clicking On Share Quotation", async () => {
    await test.step("Click On share button", async () => {
      await pm.inQuotationsPage().clickOnShareQuoteToCustomerButton();
    });
  });
  test("Clicking On Draft Button", async () => {
    await test.step("Click on Draft button", async () => {
      await pm.inQuotationsPage().clickOnDraftButton();
    });

    await test.step("Click on Life button", async () => {
      await pm.inQuotationsPage().clickOn_LifeButton();
    });

    await test.step("Click on Draft button - To Refresh the Logs", async () => {
      await pm.inQuotationsPage().clickOnDraftButton();
    });

    await test.step("Handle Actions Section", async () => {
      await pm.inQuotationsPage().handlingTheActionsSection();
    });

    await test.step("Handle Accept Action", async () => {
      await pm.inQuotationsPage().handlingTheAcceptActions();
    });
    await test.step("Click on Draft button - To Refresh the Logs", async () => {
      await pm.inQuotationsPage().clickOnDraftButton();
    });
    await test.step("Handling the Outlook Section emails", async () => {
      await pm.inQuotationsPage().handlingTheEmailOutLook();
      await pm.InVerificationCodePage().fillTheFirstOTPContainer();
      await page.waitForTimeout(2000);
      await pm.inQuotationsPage().clickOnSubmitButton();
      await page.waitForTimeout(2000);
      await pm.inQuotationsPage().handlingTheNosOptions();
    });
  });

  test("Clicking on Continue to MQ", async () => {
    await test.step("Click On share button", async () => {
      await pm.inQuotationsPage().handlingTheContinueToMQ();
    });
  });

  test("Clicking On Next Button", async () => {
    await test.step("Click On Next button so i can navigate to the Medical Ques", async () => {
      await pm.inQuotationsPage().clickOnNextButton();
    });
  });
  test("Handling The Additional Details Page", async () => {
    await test.step("Handling the 100 Total Forms", async () => {
      await pm.inQuotationsPage().handlingTheAdditionalDetailsPage();
    });
    await test.step("Click on Generate Proposal Button", async () => {
      await pm.inQuotationsPage().clickOnGenerateProposalButton();
    });
  });

  test.afterAll(async () => {
    if (browser) {
      await browser.close(); // Safe automatic close
    }
    await delay(5000);
  });
});
