import { expect, Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class MyPoliciesPageForIndividual extends PageBase {
  public readonly policyDetailsForTheFirstPolicyExist: Locator;
  public readonly policyDetailsLabel: Locator;
  public readonly policyNumber: Locator;
  public readonly policyPlan: Locator;
  public readonly startDate: Locator;
  public readonly expiryDate: Locator;
  public readonly visaExpiryDate: Locator;
  public readonly male_gender: Locator;
  public readonly single_martialStatus: Locator;
  public readonly email: Locator;
  public readonly acceptAndProceedButton: Locator;
  public readonly AR_acceptAndProceedButton: Locator;
  public readonly nationalID_iqamaID: Locator;
  public readonly dateOfBirth: Locator;
  public readonly mobileNo: Locator;
  public readonly HealthButton: Locator;
  public readonly buyAPolicyButton: Locator;
  public readonly getYourPolicyButton: Locator;
  public readonly artImg: Locator;
  public readonly policyNumTextField: Locator;
  public readonly descriptionTextField: Locator;
  public readonly cityField: Locator;
  public readonly allUploadsFile: Locator;
  public readonly motorType: Locator;
  public readonly cancelButton: Locator;
  public readonly downloadButton: Locator;
  public readonly maker_model: Locator;
  public readonly plateNumber: Locator;
  public readonly allDrivers: Locator;
  public readonly addADDONS: Locator;
  public readonly reasonOfCancellationArrowDDL: Locator;
  public readonly reasonOfCancellationArrowOptionDDL: Locator;
  public readonly ibanNumberField: Locator;
  public readonly roadSideAssistancePlus: Locator;
  public readonly proceedButton: Locator;
  public readonly visaOption: Locator;
  public readonly confirmAndPay: Locator;
  public readonly mypolicyHeaderPage: Locator;

  constructor(page: Page) {
    super(page);
    this.mypolicyHeaderPage = this.page.locator("//h1[text()='My Policies']");
    this.proceedButton = this.page.locator("//span[text()='Proceed To Pay']");
    this.visaOption = this.page.locator("//p[text()=' Cards ']//following::div[5]");
    this.confirmAndPay = this.page.locator("//span[text()='Confirm & Pay']");
    this.roadSideAssistancePlus = this.page.locator("//h2[text()=' Road Side Assistance Plus ']");
    this.reasonOfCancellationArrowDDL = this.page.locator(
      "(//label[text()=' Reason for Cancellation ']//following::div)[1]",
    );
    this.ibanNumberField = this.page.locator("//input[@placeholder='SAXXXXXXXXXXXXXXXXXXXXXXX']");
    this.reasonOfCancellationArrowOptionDDL = this.page.locator("//div[text()=' Sold my car ']");
    this.addADDONS = this.page.locator("//span[text()='Add Add-ons']");
    this.allDrivers = this.page.locator("//h2[text()=' All Drivers ']");
    this.plateNumber = this.page.locator("(//span[text()='Plate Number']//following::span[1])[1]");
    this.maker_model = this.page.locator("(//span[text()='Make/ Model']//following::span[1])[1]");
    this.downloadButton = this.page.locator("//span[text()='Download Policy']");
    this.cancelButton = this.page.locator("//span[text()='Cancel Policy']");
    this.motorType = this.page.locator("//div[text()=' Motor ']");
    this.allUploadsFile = this.page.locator("//input[@type='file']");
    this.cityField = this.page.locator("(//label[text()=' City ']//following::div[1])[1]");
    this.policyNumTextField = this.page.locator(
      "//label[text()=' Enter your Policy Number ']//following::input[1]",
    );
    this.descriptionTextField = this.page.locator(
      "//label[text()=' Description ']//following::textarea[1]",
    );
    this.artImg = this.page.locator("(//img[@alt='alRajhiTakaful'])[1]");
    this.getYourPolicyButton = this.page.getByRole("button", { name: "Get Your Policy Now" });
    this.buyAPolicyButton = this.page.getByRole("button", { name: "Buy a policy" });
    this.nationalID_iqamaID = this.page.getByPlaceholder("National ID / Iqama ID");
    this.dateOfBirth = this.page.getByPlaceholder("MM-YYYY");
    this.mobileNo = this.page.getByPlaceholder("5XXXXXXXX");
    this.acceptAndProceedButton = this.page.locator("//span[text()='Accept and Proceed']");
    this.AR_acceptAndProceedButton = this.page.locator("//span[text()='القبول والمتابعة']");
    this.visaExpiryDate = this.page.locator("//input[@name='visaExpiryDate']");
    this.male_gender = this.page.locator("//label[@for='gender0']");
    this.single_martialStatus = this.page.locator("//label[@for='maritalStatus0']");
    this.email = this.page.getByPlaceholder("Example@example.com");
    this.policyDetailsForTheFirstPolicyExist = this.page.locator(
      "(//span[@class='rounded-16 d-flex icon-padding background-tint-blue']//following::span[text()='Policy Details'])[1]",
    );
    this.policyDetailsLabel = this.page.locator("//h2[text()=' Policy Details ']");
    this.policyNumber = this.page.locator(
      "(//span[text()='Policy Number']//following::span[1])[1]",
    );
    this.policyPlan = this.page.locator("(//span[text()='Policy plan']//following::span[1])[1]");
    this.startDate = this.page.locator("(//span[text()='Start Date']//following::span[1])[1]");
    this.expiryDate = this.page.locator("(//span[text()='Expiry Date']//following::span[1])[1]");
    this.HealthButton = this.page.locator("//div[text()=' Health ']");
  }

  async handlingTheCancelAction() {
    await this.clickButton(this.reasonOfCancellationArrowDDL);
    await this.clickButton(this.reasonOfCancellationArrowOptionDDL);
    await this.waitForSeconds(0.5);
    await this.setText(this.ibanNumberField, "SA0230825947458020058123");
    await this.waitForSeconds(0.5);
  }
  async handlinTheFirstPaymentAction() {
    await this.clickButton(this.visaOption);
    await this.clickButton(this.confirmAndPay);
  }
  async handlingTheAddaddonsAction() {
    await this.waitForSeconds(0.5);
    await this.clickButton(this.roadSideAssistancePlus);
    await this.waitForSeconds(0.5);
    await this.clickButton(this.proceedButton);
    await this.waitForSeconds(0.5);
  }
  async clickOnMotorType() {
    await this.clickButton(this.motorType);
  }
  async clickOnBuyApolicyButton() {
    await this.clickButton(this.buyAPolicyButton);
  }
  async clickOnARTimg() {
    await this.clickButton(this.artImg);
  }
  async clickOnGetYourPolicyNowButton() {
    await this.clickButton(this.getYourPolicyButton);
  }
  async checkPolicyDetailsSection() {
    const policyNo = await this.getText(this.policyNumber);
    const expiryDateValue = await this.getText(this.expiryDate);
    await expect(policyNo).toBeTruthy();
    await expect(expiryDateValue).toBeTruthy();
  }
  async clickOnHealthButton() {
    await this.clickButton(this.HealthButton);
  }
  async fillVisitVisaExtensionInsurance(email: string) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const day = String(tomorrow.getDate()).padStart(2, "0");
    const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const year = tomorrow.getFullYear();
    const futureDate = `${day}-${month}-${year}`;

    await this.setText(this.visaExpiryDate, futureDate);
    await this.clickButton(this.male_gender);
    await this.clickButton(this.single_martialStatus);
    await this.setText(this.email, email);
  }
  async clickOnAcceptAndProceedButton() {
    await this.clickButton(this.acceptAndProceedButton);
  }
  async clickOnAcceptAndProceedButtonInArabic() {
    await this.clickButton(this.AR_acceptAndProceedButton);
  }
  async clickOnTheFirstPolicyDetailsButton() {
    await this.clickButton(this.policyDetailsForTheFirstPolicyExist);
  }
  async handlingThePolicyDetailsSectionVisibilty() {
    await expect(this.policyDetailsLabel).toBeVisible();
    await expect(this.policyNumber).toBeVisible();
    await expect(this.policyPlan).toBeVisible();
    await expect(this.startDate).toBeVisible();
    await expect(this.expiryDate).toBeVisible();
    await expect(this.maker_model).toBeVisible();
    await expect(this.plateNumber).toBeVisible();
    await expect(this.cancelButton).toBeVisible();
    await expect(this.downloadButton).toBeVisible();
    await expect(this.allDrivers).toBeVisible();
  }
  async clickingOnCancelButton() {
    await expect(this.cancelButton).toBeVisible();
    await this.clickButton(this.cancelButton);
  }
  async clickingOnAddAddons() {
    await expect(this.addADDONS).toBeVisible();
    await this.clickButton(this.addADDONS);
  }
  async fillingTheGetYourPolicyForHome(
    nationalID_IqamaID: string,
    customerDOB: string,
    mobileNumber: string,
  ) {
    await this.setText(this.nationalID_iqamaID, nationalID_IqamaID);
    await this.setText(this.dateOfBirth, customerDOB);
    await this.setText(this.mobileNo, mobileNumber);
  }
  async clickOnDownloadPolicyButton() {
    await this.waitForSeconds(0.5);
    await this.clickButton(this.downloadButton);
  }
  async checkIfMypolicyPageOpened() {
    await this.mypolicyHeaderPage.waitFor({ state: "visible" });
    await expect(this.mypolicyHeaderPage).toBeVisible({ timeout: 5000 });
  }
}
