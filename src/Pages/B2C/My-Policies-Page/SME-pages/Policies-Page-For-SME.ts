import { expect, Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class MyPoliciesPageForSME extends PageBase {
  public readonly myPoliciesOptionFromTheSideMenu: Locator;
  public readonly firstPolicyDetailsButton: Locator;
  public readonly cancelPolicyButton: Locator;
  public readonly reasonOfCancellationDropDownList: Locator;
  public readonly ibanNumberField: Locator;
  public readonly checkBox: Locator;
  public readonly proceedButton: Locator;
  public readonly yes_CancelPolicyButton: Locator;
  public readonly thankYouMessage: Locator;
  public readonly addAddOnsButton: Locator;
  public readonly anyOptionFromTheAddOns: Locator;
  public readonly addDriverButton: Locator;
  public readonly downloadButton: Locator;
  public readonly policyNumberValue: Locator;
  public readonly healthButton: Locator;
  public readonly startdate: Locator;
  public readonly expirydate: Locator;
  public readonly noOfMembers: Locator;
  public readonly firstCheckBox: Locator;
  constructor(page: Page) {
    super(page);
    this.firstCheckBox = this.page.locator("(//input[@id='vehicle'])[2]");
    this.noOfMembers = this.page.locator("//span[text()='No. of Members']/following::span[1]");
    this.expirydate = this.page.locator("//span[text()='Expiry Date']/following::span[1]");
    this.startdate = this.page.locator("//span[text()='Start Date']/following::span[1]");
    this.healthButton = this.page.locator("//div[text()=' Health ']");
    this.myPoliciesOptionFromTheSideMenu = this.page.locator("//span[text()='My Policies']");
    this.firstPolicyDetailsButton = this.page.locator(
      "(//span[@class='rounded-16 d-flex icon-padding background-tint-blue']//following::button[1])[1]",
    );
    this.cancelPolicyButton = this.page.locator("//span[text()='Cancel Policy']");
    this.reasonOfCancellationDropDownList = this.page.locator(
      "//div[@class='d-flex custom-dropdown w-100 position-absolute justify-content-end pe-3 h-100 align-items-center']",
    );
    this.ibanNumberField = this.page.locator(
      "//input[@placeholder='SAXXXXXXXXXXXXXXXXXXXXXXX' and contains(@class,'BasicInputComponent__input')]",
    );
    this.checkBox = this.page.locator("//input[contains(@class,'CheckboxInputComponent')]");
    this.proceedButton = this.page.locator("//span[text()='Proceed']");
    this.yes_CancelPolicyButton = this.page.locator("//span[text()='Yes, Cancel policy']");
    this.thankYouMessage = this.page.locator(
      "//h6[text()=' Thank you! Your request has been successfully submitted. ']",
    );
    this.addAddOnsButton = this.page.locator("//span[text()='Add Add-ons']");
    this.anyOptionFromTheAddOns = this.page.locator(
      "(//h2[text()=' Road Side Assistance Basic  '])[1]",
    );
    this.addDriverButton = this.page.locator("//span[text()='Add Driver']");
    this.downloadButton = this.page.locator("//span[text()='Download']");

    this.policyNumberValue = this.page.locator(
      "(//span[text()='Policy Number']//following::span[1])[1]",
    );
  }
  async clickOnHealthButton() {
    await this.clickButton(this.healthButton);
  }
  async clickOnMyPoliciesOptionFromTheSideMenu() {
    await this.waitUntilVisibilityOfElement(this.myPoliciesOptionFromTheSideMenu);
    await this.clickButton(this.myPoliciesOptionFromTheSideMenu);
  }
  async clickOnPolicyDetailsButton() {
    await this.clickButton(this.firstPolicyDetailsButton);
  }
  async clickOnCancelPolicyButton() {
    await this.clickButton(this.cancelPolicyButton);
  }
  async clickOnReasonOfCancellationList() {
    await this.clickButton(this.reasonOfCancellationDropDownList);
  }
  async clickOnRandomReasonOfCancellationOption() {
    const reasons = [
      "Bought another insurance with another insurance company",
      "Sold my car",
      "Exported my vehicle (OR) Car became Total LOSS",
      "Did not complete purchase of vehicle and did not transfer ownership",
    ];
    const randomReason = reasons[Math.floor(Math.random() * reasons.length)];
    const xpath = `//div[text()=' ${randomReason} ']`;
    await this.page.locator(xpath).click();
  }
  async handlingTheRefundDetails(Iban: string) {
    await this.setText(this.ibanNumberField, `SA${Iban}`);

    const checkBoxCount = await this.checkBox.count();
    if (checkBoxCount >= 2) {
      await this.checkBox.nth(0).waitFor({ state: "visible" });
      await this.checkBox.nth(0).click();

      await this.checkBox.nth(1).waitFor({ state: "visible" });
      await this.checkBox.nth(1).click();
    } else {
      throw new Error(`Expected at least 2 checkboxes, but found ${checkBoxCount}`);
    }

    await this.clickButton(this.proceedButton);
  }
  async clickOnYesCancelThePolicyButton() {
    await this.clickButton(this.yes_CancelPolicyButton);
  }
  async verifyTheThankMessageAppeard() {
    await this.waitUntilVisibilityOfElement(this.thankYouMessage);
  }
  async clickOnAddAddOnsButton() {
    await this.waitUntilElementToBeClickable(this.addAddOnsButton);
    await this.clickButton(this.addAddOnsButton);
  }
  async clickAddOns() {
    await this.anyOptionFromTheAddOns.click();
  }
  async clickOnAddDriverButton() {
    await this.waitUntilElementToBeClickable(this.addDriverButton);
    await this.clickButton(this.addDriverButton);
  }
  async clickOnDownloadButton() {
    await this.waitUntilElementToBeClickable(this.downloadButton);
    await this.clickButton(this.downloadButton);
  }
  async checkThePolicyNumberValue() {
    const UIpolicyNumberValue = await this.getText(this.policyNumberValue);
    console.log("the policy number is " + UIpolicyNumberValue);
    expect(UIpolicyNumberValue).toBeTruthy();
  }
  async checkingThePolicyDetails() {
    const fields = [
      { name: "Policy Number", locator: this.policyNumberValue },
      { name: "Start Date", locator: this.startdate },
      { name: "Expiry Date", locator: this.expirydate },
      { name: "Number of Members", locator: this.noOfMembers },
    ];

    for (const field of fields) {
      const value = await this.getText(field.locator);
      console.log(`The ${field.name} is: ${value}`);
      expect(value).toBeTruthy();
    }
  }
  async clickOnProceedButton() {
    await this.clickButton(this.proceedButton);
  }
  async clickOnCheckBox() {
    await this.clickButton(this.firstCheckBox);
  }
}
