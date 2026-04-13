import { FrameLocator, Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class Payment_confirmation extends PageBase {
  public readonly ibanField: Locator;
  public readonly saveButton: Locator;
  public readonly paymentMethodType: Locator;
  public readonly confirmAndPayButton: Locator;
  public readonly cardNumberField: Locator;
  public readonly dateInput: Locator;
  public readonly cvvInputField: Locator;
  public readonly AR_cvvInputField: Locator;

  public readonly iframeCardDetails: FrameLocator;
  public readonly iframeForTheCVV: FrameLocator;

  public readonly ACSiframeCardDetails: FrameLocator;
  public readonly proceedToPaymentButton: Locator;
  public readonly AR_proceedToPaymentButton: Locator;

  public readonly cardHolderName: Locator;
  //public readonly AR_cardHolderName: Locator;

  public readonly ACS_submitButton: Locator;
  public readonly editIconInTheIbanField: Locator;
  public readonly AR_dateInput: Locator;
  public readonly proceedToPayButton: Locator;

  constructor(page: Page) {
    super(page);
    this.editIconInTheIbanField = this.page.locator(
      "(//label[contains(text(),' Please Enter IBAN number ')]//following::button)[1]",
    );
    this.proceedToPayButton = this.page.locator("//span[text()='Proceed To Payment']");

    this.iframeCardDetails = this.page.frameLocator("//iframe[@name = 'card.number']");
    this.iframeForTheCVV = this.page.frameLocator("//iframe[@name='card.cvv']");

    this.ACSiframeCardDetails = this.page.frameLocator("//iframe[@class='wpwl-target']");
    this.ACS_submitButton = this.ACSiframeCardDetails.locator("//input[@value='Pay']");
    this.proceedToPaymentButton = this.page.locator("//button[text()='Pay now']");
    this.AR_proceedToPaymentButton = this.page.locator("//button[text()='إدفع الأن']");
    this.cardHolderName = this.page.locator("//input[@name='card.holder']");
    //this.AR_cardHolderName = this.page.locator("//input[@name='card.holder']");
    this.ibanField = this.page.getByPlaceholder("IBAN Number");
    this.saveButton = this.page.locator("//span[text()='Save']");
    this.cardNumberField = this.iframeCardDetails.locator("//input[@name = 'card.number']");
    this.dateInput = this.page.locator(
      "//div[text()='Expiry Date']//following::input[@type='tel']",
    );
    this.AR_dateInput = this.page.locator(
      "//div[text()='تاريخ الإنتهاء']//following::input[@type='tel']",
    );
    this.cvvInputField = this.iframeForTheCVV.locator("//input[@title='Security Code CVV']");
    this.AR_cvvInputField = this.iframeForTheCVV.locator("//input[@title='رمز الحماية CVV']");

    this.paymentMethodType = this.page.locator(
      "(//div[@class='card payment-method__card rounded-8 background-white p-2 w-30 ng-star-inserted'])[2]",
    );
    this.confirmAndPayButton = this.page.locator("//span[text()='Confirm & Pay']");
  }

  async fillTheIbanField(Iban: string) {
    await this.clickButton(this.editIconInTheIbanField);
    await this.setText(this.ibanField, Iban);
  }
  async fillTheIbanField_INArabic(Iban: string) {
    //await this.clickButton(this.editIconInTheIbanField);
    await this.page.locator("//input[@placeholder='رقم الآيبان']").fill(Iban);
  }
  async clickOnSaveButton() {
    await this.clickButton(this.saveButton);
  }
  async clickOnSaveButton_InArabic() {
    await this.page.locator("//span[text()='حفظ']").click();
  }
  async selectThePaymentMethod() {
    await this.page.waitForTimeout(1000);
    await this.paymentMethodType.click({ force: true });
  }
  async clickOnConfirmAndPayButton() {
    await this.scrollToBottom();
    await this.clickButton(this.confirmAndPayButton);
  }
  async enterCardDetails(CARDNUM: string, EXPIRYDATE: string, CVV: string) {
    await this.page.waitForTimeout(1000);
    // await this.cardNumberField.waitFor({ state: "visible", timeout: 1 });
    await this.cardNumberField.fill(CARDNUM);
    await this.dateInput.fill(EXPIRYDATE);
    await this.cvvInputField.fill(CVV);
  }
  async enterArabicCardDetails(CARDNUM: string, EXPIRYDATE: string, CVV: string) {
    await this.page.waitForTimeout(1000);
    // await this.cardNumberField.waitFor({ state: "visible", timeout: 1 });
    await this.cardNumberField.fill(CARDNUM);
    await this.AR_dateInput.fill(EXPIRYDATE);
    await this.AR_cvvInputField.fill(CVV);
  }
  async clickOnPayNowButton() {
    await this.clickButton(this.proceedToPaymentButton);
  }
  async clickOnProceedPayButton() {
    await this.clickButton(this.proceedToPayButton);
  }
  async clickOnArabicPayNowButton() {
    await this.clickButton(this.AR_proceedToPaymentButton);
  }
  async fillTheCardHolderName(cardHolderName: string) {
    await this.cardHolderName.fill(cardHolderName);
  }
  async ACS_clickOnSubmitButton() {
    await this.clickButton(this.ACS_submitButton);
    await this.page.waitForTimeout(8000);
  }

  async fillingThePaymentFields(cardNum: string, expiryDate: string, cvv: string) {
    const cardFrame = this.page.frameLocator("#tap-card-iframe");
    const cardInput = cardFrame.locator("#card_input_mini");
    const dateInput = cardFrame.locator("#date_input");
    const cvvInput = cardFrame.locator("#cvv_input");
    const cardHolderName = cardFrame.locator("#cardHolderName_input");

    const secondFrame = this.page.frameLocator("#challengeFrame");
    const submitButton = secondFrame.locator("#acssubmit");
    for (const digit of cardNum) {
      await cardInput.type(digit, { delay: 100 }); // delay makes it more human-like
    }
    await this.setText(dateInput, expiryDate);
    await this.setText(cvvInput, cvv);
    await this.setText(cardHolderName, "Automation");
    await this.clickButton(this.proceedToPayButton);
    await this.clickButton(submitButton);
  }
}
