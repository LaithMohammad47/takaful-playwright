import { Locator, Page } from "@playwright/test";
import { PageBase } from "../../../Base-Methods/PageBase.js";
export class home_Page extends PageBase {
  public readonly urlStageLink: string;
  public readonly allowPermissionButton: Locator;
  public readonly ourProducts: Locator;
  public readonly businessLabel: Locator;
  public readonly individualLabel: Locator;
  public readonly individualOption: Locator;
  public readonly businessOptionOnTheTop: Locator;
  public readonly motorOptionForBusiness: Locator;
  public readonly motorInsurance: Locator;

  constructor(page: Page) {
    super(page);
    this.urlStageLink = process.env.Stage!;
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
}
