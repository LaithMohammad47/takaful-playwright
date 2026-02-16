import { Page } from "@playwright/test";
import { home_Page } from "../Pages/B2C/HomeARTPage/homePage.js";
import { MotorInsurancePage } from "../Pages/B2C/OurProducts/MotorInsurancePage.js";
import { VerificationCodePage } from "src/Pages/B2C/VerificationCodePage/VerificationCode-Page.js";
import { BusinessMotorInsurance } from "src/Pages/B2C/OurProducts/MotorInsurancePage-Business.js";
import { Premium_calculation } from "src/Pages/B2C/OurProducts/PremiumCalculation.js";
import { Payment_confirmation } from "src/Pages/B2C/OurProducts/PaymentConfirmationPage.js";
import { BusinessMotorInsuranceProceedFlow } from "src/Pages/B2C/OurProducts/MotorInsuranceFlow--Business.js";
import { MyAccounts } from "src/Pages/B2C/HomeARTPage/MyAccount.js";
import { MyPoliciesPageForIndividual } from "src/Pages/B2C/My-Policies-Page/Individual-pages/Policies-Page-For-Individual.js";
import { MyPoliciesPageForSME } from "src/Pages/B2C/My-Policies-Page/SME-pages/Policies-Page-For-SME.js";
import { yourpolicies } from "src/Pages/B2C/Renew-Policies/Your-Policies.js";

export class PageManager {
  public static instance: PageManager | null = null;
  public readonly page: Page;
  public readonly homePage: home_Page;
  public readonly motorInsurancePage: MotorInsurancePage;
  public readonly verification_CodePage: VerificationCodePage;
  public readonly motorinsuranceformforbusiness: BusinessMotorInsurance;
  public readonly premiumcalculationpage: Premium_calculation;
  public readonly paymentConfirmationPage: Payment_confirmation;
  public readonly businessMotorInsuranceproceedflow: BusinessMotorInsuranceProceedFlow;
  public readonly myAccountsPages: MyAccounts;
  public readonly myIndividualPoliciesPage: MyPoliciesPageForIndividual;
  public readonly mySMEPoliciesPage: MyPoliciesPageForSME;
  public readonly myYourPoliciesPage: yourpolicies;

  constructor(page: Page) {
    this.page = page;
    this.homePage = new home_Page(this.page);
    this.motorInsurancePage = new MotorInsurancePage(this.page);
    this.verification_CodePage = new VerificationCodePage(this.page);
    this.motorinsuranceformforbusiness = new BusinessMotorInsurance(this.page);
    this.premiumcalculationpage = new Premium_calculation(this.page);
    this.paymentConfirmationPage = new Payment_confirmation(this.page);
    this.businessMotorInsuranceproceedflow = new BusinessMotorInsuranceProceedFlow(this.page);
    this.myAccountsPages = new MyAccounts(this.page);
    this.myIndividualPoliciesPage = new MyPoliciesPageForIndividual(this.page);
    this.mySMEPoliciesPage = new MyPoliciesPageForSME(this.page);
    this.myYourPoliciesPage = new yourpolicies(this.page);
  }

  public static getInstance(page: Page): PageManager {
    if (!PageManager.instance) {
      PageManager.instance = new PageManager(page);
    }
    return PageManager.instance;
  }

  ARTHomePage() {
    return this.homePage;
  }

  InBusinessMotorInsuranceFlow() {
    return this.businessMotorInsuranceproceedflow;
  }

  InMotorInsurancePage() {
    return this.motorInsurancePage;
  }
  InVerificationCodePage() {
    return this.verification_CodePage;
  }
  InBusinessMotorInsurancePage() {
    return this.motorinsuranceformforbusiness;
  }
  InPremiumCalculationPage() {
    return this.premiumcalculationpage;
  }
  InPaymentConfirmationPage() {
    return this.paymentConfirmationPage;
  }
  InMyAccountPage() {
    return this.myAccountsPages;
  }
  InMyPoliciesPage() {
    return this.myIndividualPoliciesPage;
  }
  InMySMEPoliciesPage() {
    return this.mySMEPoliciesPage;
  }

  InMyYourPoliciesFLow() {
    return this.myYourPoliciesPage;
  }
}
