import { Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class travelInsuranceFlows extends PageBase {
  public readonly closeAddButton: Locator;
  public readonly acceptAndProceedButton: Locator;
  public readonly worldWideRadioButton: Locator;
  public readonly emailAddress: Locator;
  public readonly dateOfTravel: Locator;
  public readonly tripTypeOption: Locator;
  public readonly proceed: Locator;
  public readonly skipAndInsureButton: Locator;
  public readonly passportNumber: Locator;
  public readonly editOnIbanButton: Locator;
  public readonly saveButton: Locator;
  public readonly confirmAndPayButton: Locator;
  public readonly visaOptionInPaymentMethod: Locator;
  public readonly PremiumCalculationProceedButton: Locator;
  public readonly nationalId_IqamaID: Locator;
  public readonly dateOfBirth: Locator;
  public readonly mobileNumber: Locator;

  constructor(page: Page) {
    super(page);
    this.nationalId_IqamaID = this.page.getByRole("textbox", { name: "National ID / Iqama ID" });
    this.dateOfBirth = this.page.getByRole("textbox", { name: "MM-YYYY" });
    this.mobileNumber = this.page.getByRole("textbox", { name: "5XXXXXXXX" });
    this.closeAddButton = this.page.locator("//section[@class='art-close-circle']");
    this.acceptAndProceedButton = this.page.locator("//span[text()='Accept and Proceed']");
    this.worldWideRadioButton = this.page.locator("#Worldwide");
    this.emailAddress = this.page.getByPlaceholder("Example@email.com");
    this.dateOfTravel = this.page.locator("//input[@name='startDateOfTravel']");
    this.tripTypeOption = this.page.locator("//label[@for='tripType1']");
    this.proceed = this.page.locator("//span[text()='Proceed']");
    this.PremiumCalculationProceedButton = this.page.locator("//span[text()='proceed']");
    this.skipAndInsureButton = this.page.locator("//span[text()='Skip and Insure']");
    this.passportNumber = this.page.locator(
      "//label[text()=' Passport Number ']//following::input[1]",
    );
    this.editOnIbanButton = this.page.locator(
      "//button[@class='IconButtonComponent rounded rounded-10 border-1px-main-light-blue']",
    );
    this.saveButton = this.page.locator("//span[text()='Save']");
    this.confirmAndPayButton = this.page.locator("//span[text()='Confirm & Pay']");
    this.visaOptionInPaymentMethod = this.page.locator(
      "(//p[text()=' Cards ']//following::art-custom-icon)[2]",
    );
  }

  async fillTheTravelGetYourPolicyForm(
    nationalID_IqamaID: string,
    customerDOB: string,
    mobileNumber: string,
  ) {
    await this.setText(this.nationalId_IqamaID, nationalID_IqamaID);
    await this.setText(this.dateOfBirth, customerDOB);
    await this.setText(this.mobileNumber, mobileNumber);
  }

  async clickOnCloseTheTravelAddsPopUps() {
    await this.clickButton(this.closeAddButton);
  }
  async clickOnAcceptAndProceedButton() {
    await this.clickButton(this.acceptAndProceedButton);
  }
  async clickOnWorldWideRadioButton() {
    await this.clickButton(this.worldWideRadioButton);
  }
  async clickOnTripTypeOtion() {
    await this.clickButton(this.tripTypeOption);
  }
  async travelDetails(emailAddress: string) {
    await this.setText(this.emailAddress, emailAddress);
    await this.clickButton(this.tripTypeOption);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const day = String(tomorrow.getDate()).padStart(2, "0");
    const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const year = tomorrow.getFullYear();

    const futureDate = `${day}-${month}-${year}`;
    await this.setText(this.dateOfTravel, futureDate);
  }
  async clickOnProceedButton() {
    await this.clickButton(this.proceed);
  }
  async clickOnProceedButtonInPremiumCalculationPage() {
    await this.clickButton(this.PremiumCalculationProceedButton);
  }
  async clickOnSkipAndInsureButton() {
    await this.clickButton(this.skipAndInsureButton);
  }
  async fillThePassportNumber() {
    const randomSixDigits =
      "1" +
      Math.floor(Math.random() * 100000)
        .toString()
        .padStart(5, "0");
    const passportNumber = `P${randomSixDigits}`;
    await this.setText(this.passportNumber, passportNumber);
    console.log(`Filled passport number: ${passportNumber}`);
  }
  async handlingThePayAction() {
    await this.waitForSeconds(0.5);
    await this.clickButton(this.editOnIbanButton);
    await this.clickButton(this.saveButton);
    await this.clickButton(this.visaOptionInPaymentMethod);
    await this.clickButton(this.confirmAndPayButton);
  }
}
