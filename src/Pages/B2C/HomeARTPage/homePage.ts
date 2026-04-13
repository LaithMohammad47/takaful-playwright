import { Locator, Page } from "@playwright/test";
import { PageBase } from "../../../Base-Methods/PageBase.js";
export class home_Page extends PageBase {
  public readonly allowPermissionButton: Locator;
  public readonly AR_allowPermissionButton: Locator;
  public readonly ourProducts: Locator;
  public readonly businessLabel: Locator;
  public readonly individualLabel: Locator;
  public readonly individualOption: Locator;
  public readonly businessOptionOnTheTop: Locator;
  public readonly motorOptionForBusiness: Locator;
  public readonly motorInsurance: Locator;
  public readonly nextArrowButton: Locator;
  public readonly healtSection: Locator;
  public readonly visitVisaOption: Locator;
  public readonly AR_visitVisaOption: Locator;
  public readonly visitNumberField: Locator;
  public readonly InTHePolicyFormVisitNumberField: Locator;
  public readonly dateBirthField: Locator;
  public readonly InTHePolicyFormVVEdateBirthField: Locator;
  public readonly mobileNoField: Locator;
  public readonly InVVEPolicymobileNoField: Locator;
  public readonly AR_visitNumberField: Locator;
  public readonly AR_dateBirthField: Locator;
  public readonly AR_mobileNoField: Locator;
  public readonly getYourPolicyNowButton: Locator;
  public readonly AR_getYourPolicyNowButton: Locator;
  public readonly exploreAllProductsButton: Locator;
  public readonly homeAndContentInsuranceButton: Locator;
  public readonly medicalMalPracticeButton: Locator;
  public readonly nationalID_IqamaID: Locator;
  public readonly acceptAndProcceedButton: Locator;
  public readonly cyberSecurityInsurance: Locator;
  public readonly businessButton: Locator;
  public readonly contractorPlantAndMachinery: Locator;
  public readonly individualButton: Locator;
  public readonly domesticHelperInsuranceButton: Locator;
  public readonly crField: Locator;
  public readonly emailAddress: Locator;
  public readonly vatField: Locator;
  public readonly policyStartDate: Locator;
  public readonly grouplifebutton: Locator;
  public readonly workMenCompensation: Locator;
  public readonly fidelityGurantee: Locator;
  public readonly contractorAllRiskFlowsButton: Locator;
  public readonly tradeCreditFlow: Locator;
  public readonly publicliabilityFlow: Locator;
  public readonly travelInsuranceButton: Locator;
  public readonly propertyAllRisksInsurance: Locator;
  public readonly emailInPolicyFlow: Locator;
  public readonly myAccountButton: Locator;
  public readonly ourServices: Locator;
  public readonly raiseAClaims: Locator;
  public readonly domesticHelperClaimButton: Locator;
  public readonly claimsINHomePage: Locator;
  public readonly trackAClaimsOption: Locator;

  constructor(page: Page) {
    super(page);
    this.trackAClaimsOption = this.page.locator("//a[text()=' Track A Claim ']");
    this.claimsINHomePage = this.page.getByRole("button", { name: "Claims" });
    this.domesticHelperClaimButton = this.page.getByRole("heading", { name: " Domestic Helper " });
    this.raiseAClaims = this.page.locator("//a[text()=' Raise A Claim ']");
    this.ourServices = this.page.locator("//a[@id='mediumMenuButton' and text()=' Our Services ']");
    this.myAccountButton = this.page.locator(
      "//button[@class='d-flex gap-2 align-items-center text-capitalize sm primary w-100 font-weight-400 font-size-14 rounded-8 color-white background-main-light-blue']",
    );
    this.emailInPolicyFlow = this.page.getByPlaceholder("Example@email.com");
    this.propertyAllRisksInsurance = this.page.getByRole("heading", {
      name: " Property All Risks ",
    });
    this.travelInsuranceButton = this.page.getByRole("heading", { name: "Travel" });
    this.publicliabilityFlow = this.page.getByRole("heading", { name: "Public Liability" });
    this.fidelityGurantee = this.page.getByRole("heading", { name: "Fidelity Guarantee" });
    this.tradeCreditFlow = this.page.getByRole("heading", { name: "Trade Credit" });
    this.contractorAllRiskFlowsButton = this.page.getByRole("heading", {
      name: "Contractors all risk",
    });
    this.workMenCompensation = this.page.getByRole("heading", { name: "Workmen’s Compensation" });
    this.grouplifebutton = this.page.getByRole("heading", { name: "Group Life" });
    this.vatField = this.page.getByPlaceholder("3XXXXXXXXXXXXX3");
    this.policyStartDate = this.page.getByPlaceholder("DD - MM - YYYY");
    this.emailAddress = this.page.getByPlaceholder("Example@domain.com");
    this.crField = this.page.getByPlaceholder("Unified Number");
    this.contractorPlantAndMachinery = this.page.locator(
      "//h4[text()=' Contractor Plant and Machinery ']",
    );
    this.domesticHelperInsuranceButton = this.page.locator(
      "(//h4[text()=' Domestic Helper Insurance '])[1]",
    );
    this.businessButton = this.page.locator("//section[@class='business-icon-grey']");
    this.individualButton = this.page.locator("//section[@class='individul-icon-grey']");
    this.cyberSecurityInsurance = this.page.locator("//h4[text()=' Cyber Security insurance  ']");
    this.acceptAndProcceedButton = this.page.locator("//span[text()='Accept and Proceed']");
    this.nationalID_IqamaID = this.page.getByPlaceholder("National ID / Iqama ID");
    this.homeAndContentInsuranceButton = this.page.locator(
      "//h4[text()=' Home and contents Insurance ']",
    );
    this.medicalMalPracticeButton = this.page.locator("(//h4[text()=' Medical Malpractice '])[1]");
    this.exploreAllProductsButton = this.page.locator("//span[text()='Explore all products']");
    this.getYourPolicyNowButton = this.page.locator("//span[text()='Get Your Policy Now']");
    this.AR_getYourPolicyNowButton = this.page.locator("//span[text()='أمن الآن']");
    this.dateBirthField = this.page.locator("//input[@name='dateOfBirth']");
    this.InTHePolicyFormVVEdateBirthField = this.page.locator("//input[@name='dob']");

    this.visitNumberField = this.page.getByPlaceholder("Visa Number");
    this.InTHePolicyFormVisitNumberField = this.page.locator(
      "(//label[text()=' Visa Number ']//following::input[1])[1]",
    );
    this.mobileNoField = this.page.getByPlaceholder("5XXXXXXXX");
    this.InVVEPolicymobileNoField = this.page.locator(
      "(//label[text()=' Mobile Number ']//following::input[1])[1]",
    );

    this.AR_dateBirthField = this.page.locator("//input[@name='dateOfBirth']");
    this.AR_visitNumberField = this.page.getByPlaceholder("رقم التأشيرة");
    this.AR_mobileNoField = this.page.getByPlaceholder("5XXXXXXXX");
    this.visitVisaOption = this.page.locator("(//h4[text()=' Visit Visa Extension '])[1]");
    this.AR_visitVisaOption = this.page.locator("(//h4[text()=' تمديد تأشيرة الزيارة '])[1]");
    this.healtSection = this.page.locator("(//h4[text()=' Health '])[1]");
    this.nextArrowButton = this.page.locator("//button[@class='slick-next slick-arrow']");
    this.allowPermissionButton = this.page.getByText("Allow", { exact: true });
    this.AR_allowPermissionButton = this.page.getByText("سماح", { exact: true });
    this.ourProducts = this.page.locator("#megaMenuButton");
    this.motorInsurance = this.page.locator(
      "(//div[@class='product-business rounded-20 p-3 background-bg-white'])[1]",
    );
    this.businessLabel = this.page.locator("//p[text()=' Business ']");
    this.businessOptionOnTheTop = this.page.locator("(//a[text()='Business'])[1]");
    this.individualOption = this.page.locator("(//a[text()='Individual'])[1]");
    this.individualLabel = this.page.locator("//p[text()=' Individual ']");
    this.motorOptionForBusiness = this.page.locator(
      "(//section[@class='additional-driver-info-icon'])[1]",
    );
  }
  async clickOnTrackAClaimButton() {
    await this.clickButton(this.trackAClaimsOption);
  }
  async clickOnClaimsButton() {
    await this.clickButton(this.claimsINHomePage);
  }
  async clickOnDomesticHelperClaimsButton() {
    await this.clickButton(this.domesticHelperClaimButton);
  }
  async clickOnRaiseAClaim() {
    await this.clickButton(this.raiseAClaims);
  }
  async clickOnOurServices() {
    await this.moveToElement(this.ourServices);
  }
  async clickOnMyAccountButton() {
    await this.clickButton(this.myAccountButton);
  }
  async clickOnTravelButton() {
    await this.clickButton(this.travelInsuranceButton);
  }
  async clickOnPropertyAllRisks() {
    await this.clickButton(this.propertyAllRisksInsurance);
  }
  async clickOnPublicLiability() {
    await this.clickButton(this.publicliabilityFlow);
  }
  async clickOnTradeCreditFlow() {
    await this.clickButton(this.tradeCreditFlow);
  }
  async clickOnContracotrAllRiskButton() {
    await this.clickButton(this.contractorAllRiskFlowsButton);
  }
  async clickOnWorkMenInsurance() {
    await this.clickButton(this.workMenCompensation);
  }
  async clickFiedelityGuranteeButton() {
    await this.clickButton(this.fidelityGurantee);
  }
  async clickOnGroupLife() {
    await this.clickButton(this.grouplifebutton);
  }
  async clickOnHealthSection() {
    await this.healtSection.waitFor({ state: "visible" });
    await this.healtSection.click({ force: true });
  }
  async handlingTheRestOfTheForm(emailAddress: string, VAT: string) {
    await this.setText(this.emailAddress, emailAddress);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const day = String(tomorrow.getDate()).padStart(2, "0");
    const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const year = tomorrow.getFullYear();
    const futureDate = `${day}-${month}-${year}`;
    await this.setText(this.policyStartDate, futureDate);
    await this.setText(this.vatField, VAT);
    await this.clickButton(this.acceptAndProcceedButton);
  }
  async handlingGetYourPolicyNowForHealth(
    CR: string,
    nationalID_IqamaID: string,
    mobileNUM: string,
  ) {
    await this.setText(this.crField, CR);
    await this.setText(this.nationalID_IqamaID, nationalID_IqamaID);
    await this.setText(this.mobileNoField, mobileNUM);
  }
  async clickOnDomesticHelperInsuranceButton() {
    await this.clickButton(this.domesticHelperInsuranceButton);
  }
  async clickOnDomesticHelperInsuranceButton_InArabic() {
    await this.page.locator("(//h4[text()=' تأمين العمالة المنزلية '][1])[1]").click();
  }
  async clickOnIndividualButtonInTheMiddleOfTHePage() {
    await this.clickButton(this.individualButton);
  }
  async clickOnContractorPlantAndMachineryOption() {
    await this.clickButton(this.contractorPlantAndMachinery);
  }
  async clickOnBusinessButtonInTheMiddleOfThePage() {
    await this.waitForSeconds(0.2);
    await this.clickButton(this.businessButton);
  }
  async fillingTHeGetYourPolicyinformationForMMP(
    nationalID_IqamaID: string,
    customerDOB: string,
    mobileNumber: string,
  ) {
    await this.setText(this.nationalID_IqamaID, nationalID_IqamaID);
    await this.setText(this.dateBirthField, customerDOB);
    await this.setText(this.mobileNoField, mobileNumber);
    await this.clickButton(this.acceptAndProcceedButton);
  }
  async clickOnCyberSecurtiyInsurance() {
    await this.clickButton(this.cyberSecurityInsurance);
  }
  async clickOnMedicalMalPracticeButton() {
    await this.clickButton(this.medicalMalPracticeButton);
    await this.page.locator("//section[@class='art-close-circle']").click({ timeout: 10000 });
  }
  async clickOnAllProductsButtonFromTheHomePage() {
    await this.clickButton(this.exploreAllProductsButton);
  }
  async clickOnHomeAndContentsInsuranceContainer() {
    await this.clickButton(this.homeAndContentInsuranceButton);
  }
  async fillArabic_isitVisaStartForm(
    visitVisa: string,
    dob: string,
    mobileNumber: string,
  ): Promise<void> {
    if (!visitVisa?.trim()) {
      throw new Error("Visit visa number is required");
    }

    if (!dob?.trim()) {
      throw new Error("Date of birth is required");
    }

    if (!mobileNumber?.trim()) {
      throw new Error("Mobile number is required");
    }

    await Promise.all([
      this.AR_visitNumberField.waitFor({ state: "visible" }),
      this.AR_dateBirthField.waitFor({ state: "visible" }),
      this.AR_mobileNoField.waitFor({ state: "visible" }),
    ]);

    await this.setText(this.AR_visitNumberField, visitVisa.trim());
    await this.setText(this.AR_dateBirthField, dob.trim());
    await this.setText(this.AR_mobileNoField, mobileNumber.trim());
  }
  async openArtPage(url: string) {
    await this.clearAllCookies();
    await this.navigateToPage(url);
    //await this.waitUntilVisibilityOfElement(this.allowPermissionButton);
  }
  async fillDomesticHelperForm(
    nationalID_IqamaID: string,
    dob: string,
    mobileNumber: string,
  ): Promise<void> {
    if (!nationalID_IqamaID?.trim()) {
      throw new Error("National ID / IQAMA ID number is required");
    }

    if (!dob?.trim()) {
      throw new Error("Date of birth is required");
    }

    if (!mobileNumber?.trim()) {
      throw new Error("Mobile number is required");
    }

    await Promise.all([
      this.nationalID_IqamaID.waitFor({ state: "visible" }),
      this.dateBirthField.waitFor({ state: "visible" }),
      this.mobileNoField.waitFor({ state: "visible" }),
    ]);

    await this.setText(this.nationalID_IqamaID, nationalID_IqamaID.trim());
    await this.setText(this.dateBirthField, dob.trim());
    await this.setText(this.mobileNoField, mobileNumber.trim());
  }
  async fillDomesticHelperForm_InArabic(
    nationalID_IqamaID: string,
    dob: string,
    mobileNumber: string,
  ): Promise<void> {
    if (!nationalID_IqamaID?.trim()) {
      throw new Error("National ID / IQAMA ID number is required");
    }

    if (!dob?.trim()) {
      throw new Error("Date of birth is required");
    }

    if (!mobileNumber?.trim()) {
      throw new Error("Mobile number is required");
    }

    await Promise.all([
      this.page
        .locator("//input[@placeholder='الهوية الوطنية / الإقامة']")
        .waitFor({ state: "visible" }),
      this.dateBirthField.waitFor({ state: "visible" }),
      this.mobileNoField.waitFor({ state: "visible" }),
    ]);

    await this.setText(
      this.page.locator("//input[@placeholder='الهوية الوطنية / الإقامة']"),
      nationalID_IqamaID.trim(),
    );
    await this.setText(this.dateBirthField, dob.trim());
    await this.setText(this.mobileNoField, mobileNumber.trim());
  }
  async fillVisitVisaStartForm(
    visitVisa: string,
    dob: string,
    mobileNumber: string,
  ): Promise<void> {
    if (!visitVisa?.trim()) {
      throw new Error("Visit visa number is required");
    }

    if (!dob?.trim()) {
      throw new Error("Date of birth is required");
    }

    if (!mobileNumber?.trim()) {
      throw new Error("Mobile number is required");
    }

    await Promise.all([
      this.visitNumberField.waitFor({ state: "visible" }),
      this.dateBirthField.waitFor({ state: "visible" }),
      this.mobileNoField.waitFor({ state: "visible" }),
    ]);

    await this.setText(this.visitNumberField, visitVisa.trim());
    await this.setText(this.dateBirthField, dob.trim());
    await this.setText(this.mobileNoField, mobileNumber.trim());
  }
  async fillPolicyVisitVisaStartForm(
    visitVisa: string,
    dob: string,
    mobileNumber: string,
  ): Promise<void> {
    if (!visitVisa?.trim()) {
      throw new Error("Visit visa number is required");
    }

    if (!dob?.trim()) {
      throw new Error("Date of birth is required");
    }

    if (!mobileNumber?.trim()) {
      throw new Error("Mobile number is required");
    }

    await Promise.all([
      this.InTHePolicyFormVisitNumberField.waitFor({ state: "visible" }),
      this.InTHePolicyFormVVEdateBirthField.waitFor({ state: "visible" }),
      this.InVVEPolicymobileNoField.waitFor({ state: "visible" }),
    ]);

    await this.setText(this.InTHePolicyFormVisitNumberField, visitVisa.trim());
    await this.setText(this.InTHePolicyFormVVEdateBirthField, dob.trim());
    await this.setText(this.InVVEPolicymobileNoField, mobileNumber.trim());
  }
  async clickOnGetYourPolicyButton() {
    await this.clickButton(this.getYourPolicyNowButton);
  }
  async clickOnGetYourPolicyButton_InArabic() {
    await this.page.locator("//span[text()='أمن الآن']").click();
  }
  async clickOnGetYourPolicyButtonInArabic() {
    await this.clickButton(this.AR_getYourPolicyNowButton);
  }
  async clickOnAllowButtonForAccess() {
    await this.clearAllCookies();
    await this.resizeWindow(1400, 900);
    await this.clickButton(this.allowPermissionButton);
  }
  async clickOnِArabic_AllowButtonForAccess() {
    await this.clearAllCookies();
    await this.resizeWindow(1400, 900);
    await this.clickButton(this.AR_allowPermissionButton);
  }
  async moveTheCursorToOurProductsButton() {
    await this.moveToElement(this.ourProducts);
    await this.page.locator("body").hover();
  }
  async clickOnMotorInsuranceButtonFromTheProductList() {
    await this.clickButton(this.motorInsurance);
  }
  async clickOnTheBusinessOptionFromTheTop() {
    await this.scrollToElement(this.businessOptionOnTheTop);
    await this.clickButton(this.businessOptionOnTheTop);
  }
  async clickOnTheBIndividualOptionFromTheTop() {
    await this.individualOption.click({ force: true });
  }
  async clickOnMotorOptionForTheBusiness() {
    await this.clickButton(this.motorInsurance);
  }
  async clickOnTheNextArrowButtonFromTheHomePage() {
    await this.clickButton(this.nextArrowButton);
  }
  async clickOnVisitVisaOption() {
    if (this.visitVisaOption) {
      console.log("its exist");
      await this.clickButton(this.visitVisaOption);
    } else {
      console.log("its not exist");
    }
  }
  async clickOnArabic_VisitVisaOption() {
    if (this.visitVisaOption) {
      console.log("its exist");
      await this.clickButton(this.AR_visitVisaOption);
    } else {
      console.log("its not exist");
    }
  }
  async fillingPropPertyAllRisksFileds(
    unifiedNo: string,
    nationalID_IqamaID: string,
    mobileNumber: string,
  ) {
    await this.setText(this.crField, unifiedNo);
    await this.setText(this.nationalID_IqamaID, nationalID_IqamaID);
    await this.setText(this.mobileNoField, mobileNumber);
    await this.clickButton(this.getYourPolicyNowButton);
  }

  async fillTheEmailField(emailAddress: string) {
    await this.setText(this.emailInPolicyFlow, emailAddress);
  }
  async clickOnAcceptAndProceedButton() {
    await this.clickButton(this.acceptAndProcceedButton);
  }
}
