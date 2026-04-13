import { expect, Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";
import fs from "fs";

export class quotations extends PageBase {
  public readonly smeOption: Locator;
  public readonly individualOption: Locator;
  public readonly motorBusinessOption: Locator;
  public readonly nationalID_IqamaNumbe: Locator;
  public readonly selectIDType: Locator;
  public readonly calendarTypeGregorianOption: Locator;
  public readonly emailID: Locator;
  public readonly mobile: Locator;
  public readonly birthYear: Locator;
  public readonly birthMonth: Locator;
  public readonly verifyButton: Locator;
  public readonly policyStartDate: Locator;
  public readonly nextButton: Locator;
  public readonly addVehicleButton: Locator;
  public readonly sequenceNumber: Locator;
  public readonly addTheVehicleInformationButton: Locator;
  public readonly smartInsuranceCheckBox: Locator;
  public readonly continueButton: Locator;
  public readonly proceedButton: Locator;
  public readonly summaryCheckBox: Locator;
  public readonly generateQuoteButton: Locator;
  public readonly infoButton: Locator;
  public readonly smartInsuranceInfoPlanTitle: Locator;
  public readonly smartInsurancePricePlan: Locator;
  public readonly comprehensiveInsurancePlanTitle: Locator;
  public readonly comprehensivePricePlan: Locator;
  public readonly thirdPartInsurancePlanTitle: Locator;
  public readonly thirdPartyPricePlan: Locator;
  public readonly crField: Locator;
  public readonly vatField: Locator;
  public readonly lifeButton: Locator;
  public readonly Height_CM: Locator;
  public readonly weight_CM: Locator;
  public readonly birthCountry: Locator;
  public readonly birthPlace: Locator;
  public readonly numberOfFamilyMembers: Locator;
  public readonly OtherNationality: Locator;
  public readonly Occupation: Locator;
  public readonly paymentMethod: Locator;
  public readonly directDebitOption: Locator;
  public readonly additionalCoverage: Locator;
  public readonly durationInYears: Locator;
  public readonly selectAccountNumberFieldArrow: Locator;
  public readonly accountNumberOption: Locator;
  public readonly accountDetailsButton: Locator;
  public readonly fileInput: Locator;
  public readonly generateQuotations: Locator;
  public readonly shareQuoteToCustomerButton: Locator;
  public readonly yesButtonFromTheSendQuoteSummaryButton: Locator;
  public readonly closeButtonFromTheSendQuoteSummaryButton: Locator;
  public readonly draftButton: Locator;
  public readonly _lifeButton: Locator;
  public readonly actionsButton: Locator;
  public readonly editQuote: Locator;
  public readonly refrenceID: Locator;
  public readonly refrence_ID: Locator;
  public readonly submitButtonInTheOtpSection: Locator;
  public readonly acceptButton: Locator;
  public readonly continueToMQ: Locator;
  public readonly alrajhiMultiAssestBalancedFundField: Locator;
  public readonly openCalendarButton: Locator;
  public readonly generateProposalButton: Locator;
  public readonly healthButton: Locator;
  public readonly healthType: Locator;
  public readonly DH_option: Locator;
  public readonly nationalID_IqamaNumber_SponsorDetails: Locator;
  public readonly emailID_sponsorDetails: Locator;
  public readonly contactNumber_sponsorDetails: Locator;
  public readonly verifyButton_sponsorDetails: Locator;
  public readonly addHelperButton: Locator;

  constructor(page: Page) {
    super(page);
    this.addHelperButton = this.page.locator("//span[text()='Add Helper']");
    this.verifyButton_sponsorDetails = this.page.locator("//span[text()='VERIFY']");
    this.contactNumber_sponsorDetails = this.page.getByRole("textbox", {
      name: "Contact Number",
    });
    this.emailID_sponsorDetails = this.page.getByRole("textbox", {
      name: "Email ID",
    });
    this.nationalID_IqamaNumber_SponsorDetails = this.page.getByRole("textbox", {
      name: "National Id/Iqama Number ",
    });
    this.DH_option = this.page.locator("//div[text()=' Domestic Helper ']");
    this.healthButton = this.page.locator("//div[text()=' Health ']");
    this.healthType = this.page.locator("//label[text()=' Health']");
    this.generateProposalButton = this.page.locator("//span[text()='Generate Proposal']");
    this.openCalendarButton = this.page.locator('//button[@aria-label="Open calendar"]');
    this.alrajhiMultiAssestBalancedFundField = this.page.locator(
      "(//div[contains(text(),' Al Rajhi Multi Asset Balance Fund ')]//following::input[1])[1]",
    );

    this.continueToMQ = this.page.locator("//span[text()='Continue to MQ']");
    this.submitButtonInTheOtpSection = this.page.locator("//span[text()='Submit']");
    this.acceptButton = this.page.locator("//span[text()='Accept']");
    this.refrenceID = this.page.locator("(//div[text()='Reference ID']//following::span[3])[1]");
    this.refrence_ID = this.page.locator("(//tr[@role='row']//td//span)[4]");

    this.editQuote = this.page.locator("//span[text()=' Edit Quote ']");
    this.actionsButton = this.page.locator("(//div[text()='Action']//following::img[1])[1]");
    this.draftButton = this.page.locator("//label[text()=' Draft']");
    this._lifeButton = this.page.locator("//label[text()=' Life']");

    this.yesButtonFromTheSendQuoteSummaryButton = this.page.locator("//span[text()='Yes']");
    this.closeButtonFromTheSendQuoteSummaryButton = this.page.locator("//span[text()='Close']");

    this.shareQuoteToCustomerButton = this.page.locator("//span[text()='Share Quote To Customer']");
    this.generateQuotations = this.page.locator("//span[text()='Generate Quotation']");
    this.accountDetailsButton = this.page.locator("//span[text()='Get Account Details']");
    this.selectAccountNumberFieldArrow = this.page.locator(
      "(//mat-select[@role='combobox' and @required])[2]",
    );
    this.accountNumberOption = this.page.locator("(//mat-option[@tabindex='0'])[1]");

    this.durationInYears = this.page.locator("//input[@data-placeholder='Duration in Years']");
    this.additionalCoverage = this.page.locator("//span[text()='Additional Coverage']");
    this.directDebitOption = this.page.locator("//span[text()='Direct Debit']");
    this.paymentMethod = this.page.locator("//span[text()='Payment Method']");
    this.Height_CM = this.page.locator('//input[@data-placeholder="Height (CM)"]');
    this.weight_CM = this.page.locator('//input[@data-placeholder="Weight (KG)"]');
    this.birthCountry = this.page.getByRole("combobox", { name: "Birth Country" });
    this.OtherNationality = this.page.getByRole("combobox", { name: "Other Nationality" });
    this.Occupation = this.page.getByRole("combobox", { name: "Occupation" }).nth(0);

    this.birthPlace = this.page.locator('//input[@data-placeholder="Birth Place"]');
    this.numberOfFamilyMembers = this.page.locator(
      '//input[@data-placeholder="Number of family members"]',
    );

    this.lifeButton = this.page.locator("//div[text()=' Life ']");
    this.vatField = page.locator("//input[@minlength ='15' and @maxlength='15'] ");
    this.crField = page.locator("//input[@minlength ='10' and @maxlength='10'] ");
    this.selectIDType = this.page.locator(
      "(//div[text()=' Enter Customer Information ']//following::mat-select)[1]",
    );
    this.smartInsuranceInfoPlanTitle = page.locator("//div[text()=' Smart Insurance ']");
    this.smartInsurancePricePlan = page.locator(
      "(//div[@class='center-align ng-star-inserted'])[1]",
    );
    this.calendarTypeGregorianOption = this.page.locator(
      "//span[text()='Gregorian']//preceding::span[contains(@class,'mat-radio-outer-circle')]",
    );
    this.comprehensiveInsurancePlanTitle = page.locator(
      "//div[text()=' Comprehensive Insurance ']",
    );
    this.comprehensivePricePlan = page.locator(
      "(//div[@class='center-align ng-star-inserted'])[2]",
    );
    this.thirdPartInsurancePlanTitle = page.locator("//div[text()=' Third-Party Insurance ']");
    this.thirdPartyPricePlan = page.locator("(//div[@class='center-align ng-star-inserted'])[3]");

    this.infoButton = page.locator("//mat-icon[text()='info_outline']");
    this.generateQuoteButton = page.locator("//span[text()='Generate Quote']");
    this.summaryCheckBox = page.locator("//span[@class='mat-checkbox-background']");
    this.proceedButton = page.locator("//span[text()='Proceed']");
    this.continueButton = page.locator("//span[text()='Continue']");
    this.smartInsuranceCheckBox = page.locator("(//label[@class='mat-checkbox-layout'])[1]");

    this.smeOption = page.locator("//div[text()=' SME ']");
    this.motorBusinessOption = page.locator("//div[text()=' Motor ']");
    this.individualOption = page.locator("//div[text()=' Individual ']");

    this.nationalID_IqamaNumbe = page.locator("input[minlength='1'][maxlength='10']");
    this.emailID = page.locator("input[matinput][type='email']");
    this.mobile = page.locator("input[matinput][minlength='9'][maxlength='9']");
    this.birthYear = page.locator("input[matinput][role='combobox'][minlength='4'][maxlength='4']");
    this.birthMonth = page.locator(
      "(//input[@matinput and @role='combobox' and @aria-autocomplete='list'])[2]",
    );
    this.verifyButton = page.locator("//span[text()='Verify']");

    this.policyStartDate = page.locator("input[matinput][data-mat-calendar]");
    this.nextButton = page.locator("//span[text()='Next' and @class='mat-button-wrapper']");
    this.addVehicleButton = page.locator(
      "//span[text()=' Add Vehicle' and @class='mat-button-wrapper']",
    );
    this.sequenceNumber = page.locator(
      "//input[@maxlength='10' and @data-placeholder='Sequence Number']",
    );
    this.addTheVehicleInformationButton = page.locator("//span[text()='Add']");
    this.fileInput = this.page.locator('input[type="file"][name="myfile"]');
  }

  async fillHelperDetails(iqamaValue: string) {
    await this.setText(this.nationalID_IqamaNumbe, iqamaValue);
    await this.page.keyboard.press("Tab");
    await this.page.keyboard.type("01-04-1999");
    await this.setText(this.contactNumber_sponsorDetails, "500000000");
    await this.page.keyboard.press("Tab");
    await this.page.keyboard.press("ArrowDown");
    await this.clickButton(this.verifyButton);
  }
  async clickOnAddHelperButton() {
    await this.clickElement(this.addHelperButton);
  }
  async handlingTheSponsorDetailsSection(nationalIdVALUE: string) {
    await this.setText(this.nationalID_IqamaNumber_SponsorDetails, nationalIdVALUE);
    await this.setText(this.emailID, "Laith.M@alrajhitakaful.com");
    await this.setText(this.contactNumber_sponsorDetails, "500000000");
    await this.page.keyboard.press("Tab");
    await this.page.keyboard.press("Tab");
    await this.page.keyboard.type("1978", { delay: 100 });
    await this.page.keyboard.press("Tab");
    await this.page.keyboard.type("August", { delay: 100 });
    await this.clickButton(this.verifyButton_sponsorDetails);
  }
  async clickOnDH_Option() {
    await this.clickButton(this.DH_option);
  }
  async clickOnHelathOption() {
    await this.clickButton(this.healthButton);
  }
  async clickOnHelathTypeInQuotationsPage() {
    await this.clickButton(this.healthType);
  }
  async clickOnGenerateProposalButton() {
    await this.clickButton(this.generateProposalButton);
    //await this.clickButton(this.closeButtonFromTheSendQuoteSummaryButton);
  }
  async handlingTheContinueToMQ() {
    await this.navigateToPage("https://uat-sp.alrajhitakaful.com/life-web/home/quote-list");
    await this.clickButton(this.draftButton);
    await this.clickButton(this.actionsButton);
    await this.clickButton(this.editQuote);
    await this.clickButton(this.continueToMQ);
  }
  async handlingTheEmailOutLook() {
    const valueOfTheRefID = await this.getText(this.refrenceID);
    const acceptFlowURL = `https://uat-sp.alrajhitakaful.com/life-ca/home/otp/${valueOfTheRefID}?lang=en&flow=mdf`;
    await this.navigateToPage(acceptFlowURL);
  }
  async handlingTheHealthEmailOutLook() {
    const valueOfTheRefID = await this.getText(this.refrence_ID);
    const acceptFlowURL = `https://uat-sp.alrajhitakaful.com/health-ca-web/health/${valueOfTheRefID}?lang=en`;
    await this.waitForSeconds(0.5);
    await this.navigateToPage(acceptFlowURL);
  }
  async handlingTheNosOptions() {
    await this.waitForSeconds(0.9);
    const noButtons = this.page.locator("//span[text()=' No ']");
    const count = await noButtons.count();
    for (let i = 0; i < count; i++) {
      await noButtons.nth(i).click();
      if (i === 17) {
        await this.page.keyboard.press("Tab");
        await this.page.keyboard.press("Space");
      }
    }
    await this.clickButton(this.submitButtonInTheOtpSection);
  }
  async handlingTheAdditionalDetailsPage() {
    await this.setText(this.alrajhiMultiAssestBalancedFundField, "100");
    await this.clickButton(this.openCalendarButton);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowDay = tomorrow.getDate();

    const tomorrowXpath = `//div[text()=" ${tomorrowDay} "]`;
    await this.clickButton(this.page.locator(tomorrowXpath));
  }
  async clickOnSubmitButton() {
    await this.page.locator(".spin-loader").waitFor({ state: "hidden" });
    await this.clickButton(this.submitButtonInTheOtpSection);
  }
  async handlingTheAcceptActions() {
    await this.clickButton(this.acceptButton);
    await this.clickButton(this.yesButtonFromTheSendQuoteSummaryButton);
    await this.clickButton(this.closeButtonFromTheSendQuoteSummaryButton);
  }
  async handlingTheActionsSection() {
    await this.clickButton(this.actionsButton);
    await this.clickButton(this.editQuote);
  }
  async clickOnDraftButton() {
    await this.clickButton(this.draftButton);
  }
  async clickOn_LifeButton() {
    await this.clickButton(this._lifeButton);
  }
  async clickOnShareQuoteToCustomerButton() {
    await this.clickButton(this.shareQuoteToCustomerButton);
    await this.clickButton(this.yesButtonFromTheSendQuoteSummaryButton);
    await this.clickButton(this.closeButtonFromTheSendQuoteSummaryButton);
  }
  async clickOnGenerateQuotation() {
    await this.clickButton(this.generateQuotations);
  }
  async fillThePolicyDetailsSection() {
    await this.scrollToBottom();
    await this.clickButton(this.paymentMethod);
    await this.clickButton(this.directDebitOption);
    await this.setText(this.durationInYears, "7");
  }
  async fillTheBankDetails() {
    await this.clickButton(this.selectAccountNumberFieldArrow);
    await this.clickButton(this.accountNumberOption);
    await this.clickButton(this.accountDetailsButton);
  }
  async handlingTheUploadDriectDebitMandateDocument() {
    const filePath =
      "C:\\Users\\laith.mohammad\\OneDrive - Ejada Systems Company\\Desktop\\Screenshot 2026-03-01 113023.png";
    await this.fileInput.setInputFiles(filePath);
  }
  async fillThePersonalDetailsSection() {
    await this.setText(this.Height_CM, "120");
    await this.setText(this.weight_CM, "111");
    await this.clickButton(this.birthCountry);
    await this.birthCountry.pressSequentially("AFGANISTAN");
    await this.setText(this.birthPlace, "AFGANISTAN");
    await this.setText(this.numberOfFamilyMembers, "5");
  }
  async fillTheOtherDetails() {
    await this.clickButton(this.OtherNationality);
    await this.OtherNationality.pressSequentially("AFGANISTAN");

    await this.clickButton(this.Occupation);
    await this.Occupation.pressSequentially("Abattoir Inspector");

    await this.page.keyboard.press("Tab");
    await this.page.keyboard.press("ArrowDown");
  }
  private async clickElement(locator: Locator) {
    await this.clickButton(locator);
  }
  private async fillField(locator: Locator, value: string) {
    await this.setText(locator, value);
  }
  private async assertVisible(...locators: Locator[]) {
    for (const locator of locators) {
      await expect(locator).toBeVisible({ timeout: 10000 });
    }
  }
  async fillTheCRfield(CR: string) {
    await this.fillField(this.crField, CR);
  }
  async clickOnLifeButton() {
    await this.clickButton(this.lifeButton);
  }
  async checkThePlansCoverage() {
    await this.assertVisible(
      this.smartInsuranceInfoPlanTitle,
      this.comprehensiveInsurancePlanTitle,
      this.thirdPartInsurancePlanTitle,
    );

    const smartInsuranceCoverage = await this.getText(this.smartInsurancePricePlan);
    const comprehensiveCoverage = await this.getText(this.comprehensivePricePlan);
    const thirdPartyCoverage = await this.getText(this.thirdPartyPricePlan);

    console.log(comprehensiveCoverage, smartInsuranceCoverage, thirdPartyCoverage);

    expect(comprehensiveCoverage).toBeTruthy();
    expect(smartInsuranceCoverage).toBeTruthy();
    expect(thirdPartyCoverage).toBeTruthy();

    await this.page.locator("(//span[text()='Select'])[1]").click();
  }
  async fillTheCustomerInformationUpdateMethod(
    nationalID: string,
    emailID: string,
    mobileNumber: string,
    birthYear: string,
    birthMonth: string,
  ) {
    await this.setText(this.nationalID_IqamaNumbe, nationalID);
    await this.setText(this.emailID, emailID);
    await this.setText(this.mobile, mobileNumber);
    await this.clickButton(this.calendarTypeGregorianOption);
    await this.page.keyboard.press("Tab");
    await this.setText(this.birthYear, birthYear);
    await this.page.keyboard.press("Tab");

    await this.setText(this.birthMonth, birthMonth);
  }
  async clickOnSME() {
    await this.clickElement(this.smeOption);
  }
  async clickOnIndividual() {
    await this.clickElement(this.individualOption);
  }
  async clickOnProceedButton() {
    await this.clickElement(this.proceedButton);
  }
  async clickOnClassOfBusinessMotorType() {
    await this.clickElement(this.motorBusinessOption);
  }
  async fillCustomerInformation(
    nationalID_IqamaID: string,
    emailAddress: string,
    mobileNumber: string,
    birthYearValue?: string,
    birthMonthValue?: string,
  ) {
    await this.fillField(this.nationalID_IqamaNumbe, nationalID_IqamaID);
    await this.fillField(this.emailID, emailAddress);
    await this.mobile.focus();
    await this.fillField(this.mobile, mobileNumber);

    if (birthYearValue) {
      await this.fillField(this.birthYear, birthYearValue);
      await this.birthYear.press("Enter");
    }
    if (birthMonthValue) {
      await this.fillField(this.birthMonth, birthMonthValue);
      await this.birthMonth.press("Tab");
    }
    await this.clickElement(this.verifyButton);
  }
  async fillSMECustomerInformation(emailAddress: string, mobileNumber: string, vat: string) {
    await this.fillField(this.emailID, emailAddress);
    await this.mobile.focus();
    await this.fillField(this.mobile, mobileNumber);
    await this.fillField(this.vatField, vat);
    await this.clickElement(this.verifyButton);
  }
  async getTomorrowsDate(): Promise<string> {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }
  getTomorrowsAriaLabel(): string {
    const date = new Date();
    date.setDate(date.getDate() + 1);

    const day = date.getDate(); // no padStart → "9" not "09"
    const month = date.toLocaleString("en-US", { month: "long" }); // April
    const year = date.getFullYear();

    return `${day} ${month} ${year}`;
  }
  async fillPolicyStartDate() {
    await this.scrollToElement(this.policyStartDate);
    await this.policyStartDate.focus();
    await this.fillField(this.policyStartDate, await this.getTomorrowsDate());
    await this.policyStartDate.press("Escape");
  }
  async clickOnNextButton() {
    await this.clickElement(this.nextButton);
  }
  async clickOnGenerateQuoteButton() {
    await this.clickElement(this.generateQuoteButton);
  }
  async clickOnAddVehicleButton() {
    await this.clickElement(this.addVehicleButton);
  }
  async fillTheSequenceNumber(sequenceNumber: string) {
    await this.fillField(this.sequenceNumber, sequenceNumber);
  }
  async clickOnAddVehicleInformationButton() {
    await this.clickElement(this.addTheVehicleInformationButton);
  }
  async clickOnInfoPlans() {
    await this.clickElement(this.infoButton);
  }
  async clickOnSummaryCheckBox() {
    await this.summaryCheckBox.scrollIntoViewIfNeeded();
    const box = await this.summaryCheckBox.boundingBox();
    if (!box) throw new Error("Checkbox bounding box not found");
    await this.summaryCheckBox.click({
      position: { x: box.width / 2, y: box.height / 2 },
      force: true,
    });
  }
  async clickOnContinueButton() {
    await this.clickElement(this.continueButton);
  }
  async clickOnVerifyButton() {
    await this.clickButton(this.verifyButton);
  }

  async handlingTheAddPayerDetails(valueNationalID: string) {
    const page = this.page;

    // Open Add Payer section
    await page.locator("//span[text()='Is Payer different than Policy Holder?']").click();
    await page.locator("//span[text()=' Add Payer']").click();
    await this.waitForSeconds(0.2);

    // Fill National ID
    const nationalIdInput = page.locator("(//input[@data-placeholder='National Id'])[2]");
    await nationalIdInput.fill(valueNationalID);

    // Select Gregorian date and fill birthdate
    await page
      .locator("(//span[text()='Add Payer Details']//following::span[text()='Gregorian'])[1]")
      .click();
    await page.keyboard.press("Tab");
    await page.keyboard.type("1961");
    await page.keyboard.press("Tab");
    await page.keyboard.type("December");
    await this.waitForSeconds(0.2);

    // Verify
    await page.keyboard.press("Tab");
    await page.locator("(//span[text()='Verify'])[2]").click();
    await this.waitForSeconds(1);

    // Fill Birth Country
    const birthCountryInput = page.locator(
      "(//mat-label[text()='Birth Country']//preceding::input[1])[2]",
    );
    await birthCountryInput.click();
    await birthCountryInput.pressSequentially("AFGANISTAN");
    await this.waitForSeconds(0.2);

    // Fill contact info
    const fillByTab = async (text: string) => {
      await page.keyboard.press("Tab");
      await page.keyboard.type(text);
    };

    await fillByTab("555555555"); // Phone
    await fillByTab("Laith.M@alrajhitakaful.com"); // Email
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowDown");

    // Fill Birth Place and Occupation
    await page
      .locator("(//mat-label[text()='Birth Place']//preceding::input[1])[2]")
      .fill("JORDAN");
    const occupationInput = page.locator(
      "(//mat-label[text()='Occupation']//preceding::input[1])[2]",
    );
    await occupationInput.click();
    await occupationInput.fill("Abattoir Inspector");
    await page.keyboard.press("Tab");

    // Fill ID Expiry Date
    const idExpiryInput = page.locator(
      "(//mat-label[text()='ID Expiry Date']//preceding::input[1])[2]",
    );
    await idExpiryInput.click();
    const ariaLabel = this.getTomorrowsAriaLabel();
    await page.locator(`//button[@aria-label='${ariaLabel}']`).click();

    // Next
    await page.locator("(//span[text()='Next'])[2]").click();

    // Upload Relationship Document
    const filePath =
      "C:\\Users\\laith.mohammad\\OneDrive - Ejada Systems Company\\Desktop\\123.png";
    const dropZone = page.locator(
      "(//div[text()=' to Upload Relationship Document ']//preceding::div[3])[1]",
    );
    const buffer = fs.readFileSync(filePath);

    const dataTransfer = await page.evaluateHandle(
      (fileData) => {
        const dt = new DataTransfer();
        const file = new File([new Uint8Array(fileData.buffer)], fileData.name, {
          type: "image/png",
        });
        dt.items.add(file);
        return dt;
      },
      { buffer, name: "123.png" },
    );

    await dropZone.dispatchEvent("drop", { dataTransfer });

    // Save
    await page.locator("//span[text()='Save']").click();
  }
}
