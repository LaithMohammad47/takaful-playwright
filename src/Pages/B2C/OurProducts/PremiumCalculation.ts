import { expect, Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class Premium_calculation extends PageBase {
  public readonly comprehensiveInsuranceContainer: Locator;
  public readonly addAddOnsSection: Locator;
  public readonly roadSideAssistancePlusContainer: Locator;
  public readonly addNewDriverSection: Locator;
  public readonly nationalId_IqamaIdField: Locator;
  public readonly dateOfBirth: Locator;
  public readonly addDriverButton: Locator;
  public readonly selectCarButton: Locator;
  public readonly proceedButton: Locator;
  public readonly smartInsuranceContainer: Locator;
  public readonly smartInsurancePremiumValue: Locator;
  public readonly VAT_value: Locator;
  public readonly TotalPremium: Locator;
  public readonly roadSideAssistancePlus: Locator;
  public readonly totalPremiumAfterAllTheCalculations: Locator;
  public readonly thirdPartyInsurance: Locator;
  constructor(page: Page) {
    super(page);
    this.thirdPartyInsurance = this.page.locator("(//h2[text()=' Third-Party Insurance '])[2]");
    this.totalPremiumAfterAllTheCalculations = this.page.locator(
      "(//h3[text()=' Total Premium ']//following::div[1])[1]",
    );
    this.roadSideAssistancePlus = this.page.locator(
      "(//div[text()='Road Side Assistance Plus']//following::div[1])[1]",
    );
    this.TotalPremium = this.page.locator(
      "(//h3[contains(text(),'Total Premium')]//following::div[1])[1]",
    );
    this.VAT_value = this.page.locator("(//div[contains(text(),'VAT')]//following::div[1])[1]");
    this.smartInsurancePremiumValue = this.page.locator(
      "((//section[@class='wafi-smart-icon'])[2]//following::h3)[1]",
    );
    this.smartInsuranceContainer = this.page.locator("(//h2[text()=' Smart Insurance '])[2]");
    this.comprehensiveInsuranceContainer = this.page.locator(
      "(//h2[text()=' Comprehensive Insurance '])[2]",
    );
    this.roadSideAssistancePlusContainer = this.page.locator(
      "//h2[text()=' Road Side Assistance Plus ' and @class='text-capitalize mt-2 color-main-dark-blue font-size-24 font-weight-700 ng-star-inserted']",
    );
    this.nationalId_IqamaIdField = this.page.getByPlaceholder("National ID / Iqama ID");
    this.dateOfBirth = this.page.locator("//input[@name='dateOfBirth']");
    this.addDriverButton = this.page.locator("//span[text()='Add Driver']");
    this.addAddOnsSection = this.page.locator("//p[text()=' Add Addons ']");
    this.addNewDriverSection = this.page.locator("//p[text()=' Add New Driver ']");

    this.selectCarButton = this.page.locator(
      "(//p[text()=' Select Vehicle ']//following::span)[1]",
    );
    this.proceedButton = this.page.locator("//span[text()='Proceed']");
  }

  async ClickOnComprehensiveInsurance() {
    await this.page.waitForURL("**/motor-individual-quotation-stepper/premium-calculation", {
      timeout: 30000,
    });
    await this.clickButton(this.comprehensiveInsuranceContainer);
  }

  async ClickOnSmartInsurance() {
    await this.clickButton(this.smartInsuranceContainer);
  }
  async Add_AddOns() {
    await this.addAddOnsSection.waitFor({ state: "visible" });
    await this.scrollToElement(this.addAddOnsSection);
    await this.addAddOnsSection.waitFor({ state: "visible" });
    await this.roadSideAssistancePlusContainer.waitFor({ state: "visible" });
    await this.clickButton(this.roadSideAssistancePlusContainer);
    await this.waitForSeconds(0.5);
  }
  async seclectAndclickOnAddNewDriver() {
    await this.addNewDriverSection.waitFor({ state: "visible" });
    await this.clickButton(this.addNewDriverSection);
    await this.selectCarButton.waitFor({ state: "visible" });
    await this.selectCarButton.click({ force: true });
  }

  async fillDriverInfo(nationalId_IqamaId: string, AddDriverDOB: string) {
    await this.scrollToTop();
    await this.setText(this.nationalId_IqamaIdField, nationalId_IqamaId);
    await this.setText(this.dateOfBirth, AddDriverDOB);
  }
  async clickOnAddDriverButton() {
    await this.clickButton(this.addDriverButton);
    await this.scrollToTop();
  }
  async handlingThePremiumValueForSmartInsurance() {
    const value = await this.getText(this.smartInsurancePremiumValue);
    console.log(value);
    this.clickOnProceedButton();

    const value1 = await this.getText(this.roadSideAssistancePlus);
    console.log(value1);

    const value2 = await this.getText(this.VAT_value);
    console.log(value2);

    const value3 = await this.getText(this.TotalPremium);
    console.log(value3);

    const value4 = await this.getText(this.totalPremiumAfterAllTheCalculations);
    console.log(value4);

    const amount0 = Number(value.replace(/,/g, "").replace(/[^0-9.]/g, ""));
    const amount1 = Number(value1.replace(/,/g, "").replace(/[^0-9.]/g, ""));
    const amount2 = Number(value2.replace(/,/g, "").replace(/[^0-9.]/g, ""));
    const amount3 = Number(value3.replace(/,/g, "").replace(/[^0-9.]/g, ""));
    const amount4 = Number(value4.replace(/,/g, "").replace(/[^0-9.]/g, ""));

    const sum = Number((amount0 + amount1 + amount2).toFixed(2));

    console.log("amount0:", amount0);
    console.log("amount1:", amount1);
    console.log("amount2:", amount2);
    console.log("amount3:", amount3);
    console.log("amount4:", amount4);
    console.log("sum:", sum);

    expect(sum).toBe(2352.07);
  }

  async clickOnProceedButton() {
    await this.clickButton(this.proceedButton);
  }
}
