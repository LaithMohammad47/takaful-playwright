import { Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class BusinessMotorInsurance extends PageBase {
  public readonly crNumber: Locator;
  public readonly nationalID_Iqama: Locator;
  public readonly mobileNumber: Locator;
  public readonly emailAddress: Locator;
  public readonly agentCode_Optional: Locator;
  public readonly policyStartDateCalendarIcon: Locator;
  public readonly policyStartDateCalendarDayField: Locator;
  public readonly policyStartDateCalendarDayFieldForHealth: Locator;

  public readonly yesButton: Locator;
  public readonly noButton: Locator;
  public readonly zatchaVatNumber: Locator;
  public readonly uploadZatchaExceptionLetter: Locator;
  public readonly acceptAndProceedButton: Locator;

  constructor(page: Page) {
    super(page);
    this.crNumber = this.page.getByPlaceholder("7xxxxxxxxxx");
    this.nationalID_Iqama = this.page.locator(
      "(//label[text()=' National ID / Iqama Number ']//following::input[1])[1]",
    );
    this.mobileNumber = this.page.locator(
      "(//label[text()=' Mobile Number ']//following::input[1])[1]",
    );
    this.emailAddress = this.page.locator(
      "(//label[text()=' Email Address ']//following::input[1])[1]",
    );
    this.agentCode_Optional = this.page.locator(
      "(//label[text()=' Agent Code (Optional) ']//following::input[1])[1]",
    );
    this.policyStartDateCalendarIcon = this.page.locator(
      "//span[@class='mat-mdc-button-touch-target']",
    );
    this.policyStartDateCalendarDayField = this.page.getByPlaceholder("DD-MM-YYYY");
    this.policyStartDateCalendarDayFieldForHealth = this.page.getByPlaceholder("DD - MM - YYYY");

    this.yesButton = this.page.locator("//label[text()=' Yes ']");
    this.noButton = this.page.locator("//label[text()=' No ']");
    this.zatchaVatNumber = this.page.locator("//input[@placeholder='xxxxxxxxxxxxxxx']");
    this.uploadZatchaExceptionLetter = this.page.locator("//input[@id='customFile']");
    this.acceptAndProceedButton = this.page.locator("//button[@type='submit']");
  }

  async fillingMotorInsuranceFormForBusiness(
    CR: string,
    NationalIdIqamaNumber: string,
    mobileNumber: string,
    emailAddress: string,
    VAT: string,
  ) {
    await this.setText(this.crNumber, CR);
    await this.setText(this.nationalID_Iqama, NationalIdIqamaNumber);
    await this.setText(this.mobileNumber, mobileNumber);
    await this.setText(this.emailAddress, emailAddress);
    await this.setText(this.zatchaVatNumber, VAT);
  }
  async handlingThePolicyHolderField() {
    const date = new Date();
    date.setDate(date.getDate() + 1); // <-- always tomorrow

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // month is 0-based
    const year = date.getFullYear();

    const formattedDate = `${day}-${month}-${year}`;

    await this.setText(this.policyStartDateCalendarDayField, formattedDate);
  }
  async handlingThePolicyHolderFieldForHealth() {
    const date = new Date();
    date.setDate(date.getDate() + 1); // <-- always tomorrow

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // month is 0-based
    const year = date.getFullYear();

    const formattedDate = `${day}-${month}-${year}`;

    await this.setText(this.policyStartDateCalendarDayFieldForHealth, formattedDate);
  }

  async clickOnAcceptAndProceedButton() {
    await this.clickButton(this.acceptAndProceedButton);
  }
}
