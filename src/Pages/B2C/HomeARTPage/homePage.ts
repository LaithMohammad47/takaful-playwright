import { Locator, Page } from "@playwright/test";
import { PageBase } from "../../../Base-Methods/PageBase.js";
export class home_Page extends PageBase {
  public readonly allowPermissionButton: Locator;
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
  public readonly visitNumberField: Locator;
  public readonly dateBirthField: Locator;
  public readonly mobileNoField: Locator;
  public readonly getYourPolicyNowButton: Locator;

  constructor(page: Page) {
    super(page);
    this.getYourPolicyNowButton = this.page.locator("//span[text()='Get Your Policy Now']");
    this.dateBirthField = this.page.locator("//input[@name='dateOfBirth']");
    this.visitNumberField = this.page.getByPlaceholder("Visa Number");
    this.mobileNoField = this.page.getByPlaceholder("5XXXXXXXX");
    this.visitVisaOption = this.page.locator("(//h4[text()=' Visit Visa Extension '])[1]");
    this.healtSection = this.page.locator(
      "(//div[@title='Health' and @class='product-business rounded-20 p-2 me-3 background-bg-white'])[2]",
    );
    this.nextArrowButton = this.page.locator("//button[@class='slick-next slick-arrow']");
    this.allowPermissionButton = this.page.getByText("Allow", { exact: true });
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

  async openArtPage(url: string) {
    await this.clearAllCookies();
    await this.navigateToPage(url);
    //await this.waitUntilVisibilityOfElement(this.allowPermissionButton);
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

  async clickOnGetYourPolicyButton() {
    await this.clickButton(this.getYourPolicyNowButton);
  }
  async clickOnAllowButtonForAccess() {
    await this.clearAllCookies();
    await this.resizeWindow(1400, 900);
    await this.clickButton(this.allowPermissionButton);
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
}
