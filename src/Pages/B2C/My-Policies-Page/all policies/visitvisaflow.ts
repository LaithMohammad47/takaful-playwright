import { Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class visitviaflowpages extends PageBase {
  public readonly policyDetailsForTheFirstPolicyExist: Locator;
  public readonly iherebyDeclare_CheckBox: Locator;
  public readonly ideclareasEmp_CheckBox: Locator;
  public readonly submitButton: Locator;
  public readonly AR_submitButton: Locator;
  public readonly proceedButton: Locator;
  public readonly AR_proceedButton: Locator;
  public readonly paymentMethodVisa: Locator;
  public readonly AR_paymentMethodVisa: Locator;
  public readonly confirmAndPayment: Locator;
  public readonly AR_confirmAndPayment: Locator;
  constructor(page: Page) {
    super(page);
    this.policyDetailsForTheFirstPolicyExist = this.page.locator(
      "//span[text()='Accept and Proceed']",
    );
    this.iherebyDeclare_CheckBox = this.page.locator(
      "(//input[@class='CheckboxInputComponent__input'])[2]",
    );
    this.ideclareasEmp_CheckBox = this.page.locator(
      "(//input[@class='CheckboxInputComponent__input'])[3]",
    );
    this.submitButton = this.page.locator("//span[text()='Submit']");
    this.AR_submitButton = this.page.locator("//span[text()='إحسب القسط التأمينى']");
    this.proceedButton = this.page.locator("//span[text()='Proceed']");
    this.AR_proceedButton = this.page.locator("//span[text()='المتابعة']");
    this.paymentMethodVisa = this.page.locator("//p[text()=' Cards ']//following::art-icon[2]");
    this.AR_paymentMethodVisa = this.page.locator(
      "(//p[text()=' البطاقة ']//following::art-icon)[2]",
    );
    this.confirmAndPayment = this.page.locator("//span[text()='Confirm & Pay']");
    this.AR_confirmAndPayment = this.page.locator("//span[text()='تأكيد ودفع']");
  }

  async handlingTheCheckBoxes() {
    await this.clickButton(this.iherebyDeclare_CheckBox);
    await this.clickButton(this.ideclareasEmp_CheckBox);
    await this.clickButton(this.submitButton);
  }
  async handlingTheCheckBoxesInArabic() {
    await this.clickButton(this.iherebyDeclare_CheckBox);
    await this.clickButton(this.ideclareasEmp_CheckBox);
    await this.clickButton(this.AR_submitButton);
  }

  async clickOnProceedButton() {
    await this.clickButton(this.proceedButton);
  }
  async clickOnProceedButtonInArabic() {
    await this.clickButton(this.AR_proceedButton);
  }
  async clickOnPayementMethod() {
    await this.clickButton(this.paymentMethodVisa);
  }
  async clickOnPayementMethodIOnArabic() {
    await this.waitForSeconds(0.2);
    await this.clickButton(this.AR_paymentMethodVisa);
  }
  async clickOnConfirmAndPay() {
    await this.clickButton(this.confirmAndPayment);
  }
  async clickOnConfirmAndPayInArabic() {
    await this.clickButton(this.AR_confirmAndPayment);
  }
}
