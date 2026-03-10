import { expect, Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class BusinessMotorInsuranceProceedFlow extends PageBase {
  public readonly motorDetailsOption: Locator;
  public readonly sequenceNumberOption: Locator;
  public readonly customerNumberOption: Locator;
  public readonly customNumberField: Locator;
  public readonly manufactureYear: Locator;
  public readonly sequenceNumberField: Locator;
  public readonly addToListButton: Locator;
  public readonly proceedButton: Locator;
  public readonly addVehicleButton: Locator;
  public readonly bulkUploadButton: Locator;
  public readonly downloadBulkUploadButton: Locator;
  public readonly thirdPartyInsuranceRadioButton: Locator;
  public readonly comprehensiveInsuranceRadioButton: Locator;

  public readonly roadSideAssistanceBasic: Locator;
  public readonly nationalID_IqamaIdDriverSection: Locator;
  public readonly dateOfBirthDriverSection: Locator;
  public readonly addDriverButton: Locator;
  public readonly downloadPDFButton: Locator;
  public readonly ownerShipTransferOption: Locator;
  public readonly sellerNationalIDIqamaNumber: Locator;
  public readonly policyHolderDetails: Locator;
  public readonly policyHolderFullName: Locator;
  public readonly policyHolderMobileNumber: Locator;
  public readonly policyHolderAddress: Locator;
  public readonly carManufactureYear: Locator;
  public readonly makerModelCar: Locator;
  public readonly carPlateNumber: Locator;
  public readonly carColor: Locator;
  public readonly carSequenceNumber: Locator;
  public readonly premiumAmount: Locator;
  public readonly coverageType: Locator;
  public readonly couponCode: Locator;
  public readonly steppersHeaders: Locator;
  public readonly premiumValue: Locator;
  public readonly roadSideAssistanceValue: Locator;
  public readonly vat: Locator;
  public readonly roadAddOnsValueInTheAddOnsPage: Locator;
  public readonly totalPremiumInTheAddOnsPage: Locator;
  public readonly refreshedTotalPremiumInTheAddOnsPage: Locator;
  public readonly totalPremiumValInThePaymentSection: Locator;
  public readonly ibanField: Locator;

  constructor(page: Page) {
    super(page);

    this.ibanField = this.page.locator(
      "(//label[contains(text(),' Please Enter IBAN number ')]//following::input[1])[1]",
    );
    this.totalPremiumValInThePaymentSection = this.page.locator(
      "(//h3[text()=' Total Premium ']//following::div)[1]",
    );
    this.refreshedTotalPremiumInTheAddOnsPage = this.page.locator(
      "//h6[text()=' Total  Premium ']//following::span[1]",
    );
    this.totalPremiumInTheAddOnsPage = this.page.locator(
      "//h6[text()=' Total  Premium ']//following::span[1]",
    );
    this.roadAddOnsValueInTheAddOnsPage = this.page.locator(
      "((//h2[text()=' Road Side Assistance Basic  '])[3]//following::h3)[1]",
    );
    this.premiumValue = this.page.locator("(//div[text()=' Premium ']//following::div[1])[1]");
    this.roadSideAssistanceValue = this.page.locator(
      "//div[text()='Road Side Assistance Basic ']//following::div[1]",
    );
    this.vat = this.page.locator("//div[contains(text(),'VAT')]//following::div[1]");
    this.motorDetailsOption = this.page.locator("//art-icon[@icon='fa-chevron-down']");
    this.sequenceNumberOption = this.page.locator("//div[text()=' Sequence Number ']");
    this.customerNumberOption = this.page.locator("//div[text()=' Custom Number ']");
    this.customNumberField = this.page.getByPlaceholder("xxxxxxxxx");
    this.manufactureYear = this.page.getByPlaceholder("Ex: 2025");
    this.sequenceNumberField = this.page.locator(
      "(//label[text()=' Sequence Number ']//following::input[1])[1]",
    );
    this.addToListButton = this.page.locator("//span[text()='Add to List']");
    this.proceedButton = this.page.locator("//span[text()='Proceed']");
    this.addVehicleButton = this.page.locator("//span[text()='Add vehicle manually']");
    this.bulkUploadButton = this.page.locator("//h3[text()='Bulk Upload']");
    this.downloadBulkUploadButton = this.page.locator("//a[text()=' Download from here ']");

    this.thirdPartyInsuranceRadioButton = this.page.locator("(//input[contains(@id,'radio')])[2]");
    this.comprehensiveInsuranceRadioButton = this.page.locator(
      "(//input[contains(@id,'radio')])[1]",
    );
    this.roadSideAssistanceBasic = this.page.locator(
      "(//h2[text()=' Road Side Assistance Basic  '])[3]",
    );
    this.nationalID_IqamaIdDriverSection = this.page.getByPlaceholder("National Id /Iqama ID");
    this.dateOfBirthDriverSection = this.page.locator("//input[@name='dateOfBirth']");
    this.addDriverButton = this.page.locator("//span[text()='Add Driver']");
    this.downloadPDFButton = this.page.locator("//span[text()='Download PDF']");
    this.ownerShipTransferOption = this.page.locator("//div[text()=' Ownership Transfer ']");
    this.sellerNationalIDIqamaNumber = this.page.locator(
      `(//label[text()=concat(" Seller", "'", "s National ID/Iqama Number ")]//following::input[1])[1]`,
    );
    this.policyHolderDetails = this.page.locator("//h3[text()='Policy Holder Details']");
    this.policyHolderFullName = this.page.locator(
      "(//p[text()=' Full Name ']//following::span)[1]",
    );
    this.policyHolderMobileNumber = this.page.locator(
      "(//p[text()=' Mobile Number ']//following::span)[1]",
    );
    this.policyHolderAddress = this.page.locator("(//p[text()=' Address ']//following::p)[1]");
    this.carManufactureYear = this.page.locator(
      "(//span[text()='Manufacture year ']//following::span)[1]",
    );
    this.makerModelCar = this.page.locator("(//span[text()=' Make/ Model ']//following::span)[1]");
    this.carPlateNumber = this.page.locator("(//span[text()='Plate No. ']//following::span)[1]");
    this.carColor = this.page.locator("(//span[text()='Color ']//following::span)[1]");
    this.carSequenceNumber = this.page.locator(
      "(//span[text()='Sequence /Custom ']//following::span)[1]",
    );
    this.premiumAmount = this.page.locator(
      "(//span[text()='Premium Amount ']//following::span)[1]",
    );
    this.coverageType = this.page.locator("(//span[text()='Coverage Type ']//following::span)[1]");
    this.couponCode = this.page.locator(
      "(//label[text()=' Coupon Code ']//following::input[1])[1]",
    );
    this.steppersHeaders = this.page.locator("//art-stepper-header-step");
  }
  async handlingTheCalculationsOnlyInTheAddOnsSection() {
    const roadSideText = await this.getText(this.roadAddOnsValueInTheAddOnsPage);
    const totalPremiumText = await this.getText(this.totalPremiumInTheAddOnsPage);

    const roadSideAmount = Number(roadSideText.replace(/,/g, "").replace(/[^0-9.]/g, ""));
    const totalPremiumAmount = Number(totalPremiumText.replace(/,/g, "").replace(/[^0-9.]/g, ""));

    const expectedAfterFirstClick = Number((totalPremiumAmount + roadSideAmount * 1.15).toFixed(2));

    await this.clickOnAddOns();
    await this.page.reload();
    const refreshedTotalText1 = await this.getText(this.totalPremiumInTheAddOnsPage);
    const refreshedTotalAmount1 = Number(
      refreshedTotalText1.replace(/,/g, "").replace(/[^0-9.]/g, ""),
    );

    console.log("expectedAfterFirstClick:", expectedAfterFirstClick);
    console.log("refreshedTotalAmountAfterFirstClick:", refreshedTotalAmount1);

    expect(refreshedTotalAmount1).toBe(expectedAfterFirstClick);

    await this.clickOnAddOns();
    await this.page.reload();

    const refreshedTotalText2 = await this.getText(this.totalPremiumInTheAddOnsPage);
    const refreshedTotalAmount2 = Number(
      refreshedTotalText2.replace(/,/g, "").replace(/[^0-9.]/g, ""),
    );

    console.log("expectedAfterSecondClick:", refreshedTotalAmount2);
    console.log("refreshedTotalAmountAfterSecondClick:", totalPremiumAmount);
    expect(refreshedTotalAmount2).toBe(totalPremiumAmount);
  }

  async handlingThePaymentSummarySection() {
    const premiumValue = await this.getText(this.premiumValue);
    const roadSideValue = await this.getText(this.roadSideAssistanceValue);
    const vatValue = await this.getText(this.vat);
    const totalPrem = await this.getText(this.totalPremiumValInThePaymentSection);

    const amount1 = Number(premiumValue.replace(/,/g, "").replace(/[^0-9.]/g, ""));
    const amount2 = Number(roadSideValue.replace(/,/g, "").replace(/[^0-9.]/g, ""));
    const amount3 = Number(vatValue.replace(/,/g, "").replace(/[^0-9.]/g, ""));
    const amount4 = Number(totalPrem.replace(/,/g, "").replace(/[^0-9.]/g, ""));

    const sum = Number((amount1 + amount2 + amount3).toFixed(2));

    console.log("premium:", amount1);
    console.log("roadside:", amount2);
    console.log("vat:", amount3);
    console.log("sum:", sum);
    console.log("TOTAL:", amount4);

    expect(sum).toBe(amount4);
  }

  async handlingTheStepperVisibilty() {
    const expectedCount = 7;
    const actualCount = await this.steppersHeaders.count();

    console.log(`Expected: ${expectedCount}`);
    console.log(`Found: ${actualCount}`);

    for (let i = 0; i < expectedCount; i++) {
      if (i < actualCount) {
        const stepper = this.steppersHeaders.nth(i);

        const isVisible = await stepper.isVisible();

        if (isVisible) {
          const txt = await this.getText(stepper);
          console.log(`Index ${i} is VISIBLE | Text: "${txt}"`);
        } else {
          console.warn(`Index ${i} exists but is NOT visible on the UI`);
        }
      } else {
        console.warn(`Element MISSING at index ${i}`);
      }
    }
    await expect(this.steppersHeaders).toHaveText([
      "1Add vehiclesAdd vehicles",
      "2Premium Details",
      "3Additional Details",
      "4Add Addons",
      "5Additional Driver",
      "6Quotation",
      "7Review & Payment",
    ]);
  }

  async handlingTheBulkUploadSection() {
    await this.waitUntilVisibilityOfElement(this.bulkUploadButton);
    await this.clickButton(this.bulkUploadButton);
    await this.waitUntilVisibilityOfElement(this.downloadBulkUploadButton);

    const [download] = await Promise.all([
      this.page.waitForEvent("download"),
      this.clickButton(this.downloadBulkUploadButton),
    ]);
    const filePath = await download.path();
    console.log("Downloaded file path:", filePath);
  }

  async verifyElementPresentsForPolicyHolderCarDetails() {
    const makerModel = await this.getText(this.makerModelCar);
    if (makerModel && makerModel.trim() !== "") {
      console.log(`Maker / Model: ${makerModel}`);
    }
    await expect(this.makerModelCar).toBeVisible();

    const year = await this.getText(this.carManufactureYear);
    if (year && year.trim() !== "") {
      console.log(`Manufacture Year: ${year}`);
    }
    await expect(this.carManufactureYear).toBeVisible();

    const plateNumber = await this.getText(this.carPlateNumber);
    if (plateNumber && plateNumber.trim() !== "") {
      console.log(`Car Plate Number: ${plateNumber}`);
    }
    await expect(this.carPlateNumber).toBeVisible();

    const color = await this.getText(this.carColor);
    if (color && color.trim() !== "") {
      console.log(`Car Color: ${color}`);
    }
    await expect(this.carColor).toBeVisible();

    const sequenceNumber = await this.getText(this.carSequenceNumber);
    if (sequenceNumber && sequenceNumber.trim() !== "") {
      console.log(`Car Sequence Number: ${sequenceNumber}`);
    }
    await expect(this.carSequenceNumber).toBeVisible();

    const premium = await this.getText(this.premiumAmount);
    if (premium && premium.trim() !== "") {
      console.log(`Premium Amount: ${premium}`);
    }
    await expect(this.premiumAmount).toBeVisible();

    const coverage = await this.getText(this.coverageType);
    if (coverage && coverage.trim() !== "") {
      console.log(`Coverage Type: ${coverage}`);
    }
    await expect(this.coverageType).toBeVisible();
  }

  async verifyElementPresentsForPolicyHolderDetails() {
    const fullName = await this.getText(this.policyHolderFullName);
    if (fullName && fullName.trim() !== "") {
      console.log(`Full Name: ${fullName}`);
    }
    await expect(this.policyHolderFullName).toBeVisible();

    const mobileNumber = await this.getText(this.policyHolderMobileNumber);
    if (mobileNumber && mobileNumber.trim() !== "") {
      console.log(`Mobile Number: ${mobileNumber}`);
    }
    await expect(this.policyHolderMobileNumber).toBeVisible();

    const address = await this.getText(this.policyHolderAddress);
    if (address && address.trim() !== "") {
      console.log(`Address: ${address}`);
    }
    await expect(this.policyHolderAddress).toBeVisible();

    await expect(this.policyHolderDetails).toBeVisible();
  }

  async verifyTheCouponCodeAndIBANField() {
    await expect(this.couponCode).toBeVisible();
    await expect(this.ibanField).toBeVisible();
  }

  async clickOnAddOns() {
    await this.clickButton(this.roadSideAssistanceBasic);
  }

  async selectSequenceNumberOptionFromTheMotorDetails(sequenceNumber: string) {
    await this.motorDetailsOption.waitFor({ state: "visible" });
    await this.motorDetailsOption.click();
    await this.sequenceNumberOption.waitFor({ state: "visible" });
    await this.sequenceNumberOption.click({ force: true });
    await this.setText(this.sequenceNumberField, sequenceNumber);
    await this.page.waitForTimeout(5000);
    await this.addToListButton.waitFor({ state: "visible" });
    await this.addToListButton.click();
  }
  async selectMultipleCarsVehicle() {
    const sequenceNumbers = [
      "1058427442",
      "1059344661",
      "1072491614",
      "1109162089",
      "1100598877",
      "2038232217", // 6th → should trigger error
    ];

    await this.motorDetailsOption.waitFor({ state: "visible" });
    await this.motorDetailsOption.click();

    for (let i = 0; i < sequenceNumbers.length; i++) {
      await this.sequenceNumberOption.click({ force: true });
      await this.setText(this.sequenceNumberField, sequenceNumbers[i]);
      await this.addToListButton.click();
      await this.page.waitForTimeout(5000);
    }
  }

  async selectCustomerNumberOptionFromTheMotorDetails(
    CustomNumber: string,
    manufactureYEAR: string,
  ) {
    await this.motorDetailsOption.waitFor({ state: "visible" });
    await this.motorDetailsOption.click();
    await this.customerNumberOption.waitFor({ state: "visible" });
    await this.customerNumberOption.click({ force: true });
    await this.setText(this.customNumberField, CustomNumber);
    await this.setText(this.manufactureYear, manufactureYEAR);
    await this.addToListButton.waitFor({ state: "visible" });
    await this.addToListButton.click();
  }

  async selectOwnerShipOptionFromTheMotorDetails(
    nationalID_IqamaID: string,
    sequenceNumber: string,
  ) {
    await this.motorDetailsOption.waitFor({ state: "visible" });
    await this.motorDetailsOption.click();
    await this.ownerShipTransferOption.waitFor({ state: "visible" });
    await this.ownerShipTransferOption.click({ force: true });
    await this.setText(this.sellerNationalIDIqamaNumber, nationalID_IqamaID);
    await this.setText(this.sequenceNumberField, sequenceNumber);
    await this.addToListButton.waitFor({ state: "visible" });
    await this.addToListButton.click();
  }

  async clickOnProceedButton() {
    await this.clickButton(this.proceedButton);
    await this.page.waitForTimeout(5000);
  }

  async clickOnThirdPartyInsuranceRadioButton() {
    await this.scrollToBottom();
    await this.page.waitForTimeout(2000);
    await this.clickButton(this.thirdPartyInsuranceRadioButton);
  }

  async clickOnAddVehicleManually() {
    await this.clickButton(this.addVehicleButton);
  }

  async fillDriverDetails(driverNationalID: string, driverDOB: string) {
    await this.scrollToBottom();
    await this.setText(this.nationalID_IqamaIdDriverSection, driverNationalID);
    await this.setText(this.dateOfBirthDriverSection, driverDOB);
  }
  async clickOnAddDriverButton() {
    await this.clickButton(this.addDriverButton);
  }
  async clickOnDownloadPDFButton() {
    await this.clickButton(this.downloadPDFButton);
  }
}
