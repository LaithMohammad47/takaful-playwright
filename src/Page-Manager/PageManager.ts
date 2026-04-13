import { Page } from "@playwright/test";
import { home_Page } from "../Pages/B2C/HomeARTPage/homePage.js";
import { MotorInsurancePage } from "../Pages/B2C/OurProducts/MotorInsurancePage.js";
import { VerificationCodePage } from "src/Pages/B2C/VerificationCodePage/VerificationCode-Page.js";
import { BusinessMotorInsurance } from "src/Pages/B2C/OurProducts/MotorInsurancePage-Business.js";
import { Premium_calculation } from "src/Pages/B2C/OurProducts/PremiumCalculation.js";
import { Payment_confirmation } from "src/Pages/B2C/OurProducts/PaymentConfirmationPage.js";
import { BusinessMotorInsuranceProceedFlow } from "src/Pages/B2C/OurProducts/MotorInsuranceFlow--Business.js";
import { MyAccounts } from "src/Pages/B2C/HomeARTPage/MyAccount.js";
import { MyPoliciesPageForIndividual } from "src/Pages/B2C/My-Policies-Page/all policies/Policies-Page-For-Individual.js";
import { MyPoliciesPageForSME } from "src/Pages/B2C/My-Policies-Page/SME-pages/Policies-Page-For-SME.js";
import { yourpolicies } from "src/Pages/B2C/Renew-Policies/Your-Policies.js";
import { visitviaflowpages } from "src/Pages/B2C/My-Policies-Page/all policies/visitvisaflow.js";
import { homePolicyCreationFlow } from "src/Pages/B2C/My-Policies-Page/all policies/HomePolicyFlowPages.js";
import { mmpFlow } from "src/Pages/B2C/My-Policies-Page/all policies/MMP-PolicyFlow.js";
import { cyberinsurance } from "src/Pages/B2C/My-Policies-Page/all policies/cybersecurityflow.js";
import { cntractorandmachineflow } from "src/Pages/B2C/My-Policies-Page/all policies/contractorPlantAndMachineFlow.js";
import { domesticHelperflow } from "src/Pages/B2C/My-Policies-Page/all policies/domesticHelperFlow.js";
import { healthflowpages } from "src/Pages/B2C/My-Policies-Page/SME-pages/healthpagesflow.js";
import { grouplifeinsurance } from "src/Pages/B2C/My-Policies-Page/all policies/grouplifeinsuranceflow.js";
import { workmeninsurancelflow } from "src/Pages/B2C/My-Policies-Page/all policies/workmeninsurance.js";
import { fidelityGuranteFlow } from "src/Pages/B2C/My-Policies-Page/all policies/fidelityGuaranteeflow.js";
import { contractorsallrisksFlow } from "src/Pages/B2C/My-Policies-Page/all policies/contractorsallrisk.js";
import { tradeCreditFlows } from "src/Pages/B2C/My-Policies-Page/all policies/tradeCreditFlow.js";
import { publicLiabilityflow } from "src/Pages/B2C/My-Policies-Page/all policies/publicliabilityFlow.js";
import { travelInsuranceFlows } from "src/Pages/B2C/My-Policies-Page/all policies/travelinsuranceflow.js";
import { mypolicyallriskflow } from "src/Pages/B2C/My-Policies-Page/all policies/propertyallriskflow.js";
import { loginEskapage } from "src/Pages/Eska/login-page.js";
import { homeEskapage } from "src/Pages/Eska/homePageEska.js";
import { medicalpoliciesflow } from "src/Pages/Eska/medicalProduction-policiesflows.js";

export class PageManager {
  public static instance: PageManager | null = null;
  public readonly page: Page;
  public readonly homePage: home_Page;
  public readonly medical_policiesFlow: medicalpoliciesflow;
  public readonly logineskapage: loginEskapage;
  public readonly homeeskapage: homeEskapage;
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
  public readonly visitVisaPolicyFlow: visitviaflowpages;
  public readonly homepolicycreateflow: homePolicyCreationFlow;
  public readonly mmpfLOW: mmpFlow;
  public readonly mycybersecurityflow: cyberinsurance;
  public readonly contractorPlantAndMachineflow: cntractorandmachineflow;
  public readonly domesticHelperfloww: domesticHelperflow;
  public readonly healthflow: healthflowpages;
  public readonly grouplifeflow: grouplifeinsurance;
  public readonly workMenInsuranceFlow: workmeninsurancelflow;
  public readonly fidelityGuranteflow: fidelityGuranteFlow;
  public readonly contractorAllRiskFlow: contractorsallrisksFlow;
  public readonly tradeCreditflow: tradeCreditFlows;
  public readonly publicliabilityFlow: publicLiabilityflow;
  public readonly travelinsuranceflow: travelInsuranceFlows;
  public readonly allriskpropertyflow: mypolicyallriskflow;

  constructor(page: Page) {
    this.page = page;
    this.homePage = new home_Page(this.page);
    this.medical_policiesFlow = new medicalpoliciesflow(this.page);
    this.logineskapage = new loginEskapage(this.page);
    this.homeeskapage = new homeEskapage(this.page);
    this.allriskpropertyflow = new mypolicyallriskflow(this.page);
    this.travelinsuranceflow = new travelInsuranceFlows(this.page);
    this.publicliabilityFlow = new publicLiabilityflow(this.page);
    this.tradeCreditflow = new tradeCreditFlows(this.page);
    this.contractorAllRiskFlow = new contractorsallrisksFlow(this.page);
    this.fidelityGuranteflow = new fidelityGuranteFlow(this.page);
    this.workMenInsuranceFlow = new workmeninsurancelflow(this.page);
    this.grouplifeflow = new grouplifeinsurance(this.page);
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
    this.visitVisaPolicyFlow = new visitviaflowpages(this.page);
    this.homepolicycreateflow = new homePolicyCreationFlow(this.page);
    this.mmpfLOW = new mmpFlow(this.page);
    this.mycybersecurityflow = new cyberinsurance(this.page);
    this.contractorPlantAndMachineflow = new cntractorandmachineflow(this.page);
    this.domesticHelperfloww = new domesticHelperflow(this.page);
    this.healthflow = new healthflowpages(this.page);
    this.contractorAllRiskFlow = new contractorsallrisksFlow(this.page);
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
  InMedicialPoliciesFlow() {
    return this.medical_policiesFlow;
  }
  InEskaLifeLoginPage() {
    return this.logineskapage;
  }
  InEskaHomePage() {
    return this.homeeskapage;
  }
  InMyAllriskPropertyFlow() {
    return this.allriskpropertyflow;
  }
  InTravelInsuranceFlow() {
    return this.travelinsuranceflow;
  }
  InPublicLiabilityFlow() {
    return this.publicliabilityFlow;
  }
  InTradCreditFlow() {
    return this.tradeCreditflow;
  }
  InFiediltyGuranteFlow() {
    return this.fidelityGuranteflow;
  }
  IncContractorAllRiskFlow() {
    return this.contractorAllRiskFlow;
  }
  InWorkMenInsuranceFlow() {
    return this.workMenInsuranceFlow;
  }
  InGroupLifeFlow() {
    return this.grouplifeflow;
  }
  InDomestciHelperFlow() {
    return this.domesticHelperfloww;
  }
  InHealthFlows() {
    return this.healthflow;
  }
  InContractorPlantANdMachineFlow() {
    return this.contractorPlantAndMachineflow;
  }
  Incybersecurityflow() {
    return this.mycybersecurityflow;
  }
  InMMP_Flow() {
    return this.mmpfLOW;
  }
  InHomePolicyCreationFlow() {
    return this.homepolicycreateflow;
  }
  InVisitVisaFlowPages() {
    return this.visitVisaPolicyFlow;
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
