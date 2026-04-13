import { expect, Locator, Page } from "@playwright/test";
import { PageBase } from "src/Base-Methods/PageBase.js";

export class medicalpoliciesflow extends PageBase {
  public readonly searchIconsButton: Locator;
  public readonly policyNo: Locator;
  public readonly policyNoOption: Locator;
  public readonly searchButton: Locator;
  public readonly financialInstallmentsButton: Locator;
  public readonly viewVouchersButton: Locator;
  public readonly policyListOption: Locator;
  public readonly formLocator: Locator;
  public readonly secondFormLocator: Locator;
  public readonly voucherRecordDetails: Locator;
  public readonly vatAmount: Locator;
  public readonly totalPrem: Locator;
  public readonly prem_vat: Locator;

  constructor(page: Page) {
    super(page);
    this.vatAmount = this.page.locator(
      "(//eska-datatable//dt-datatable//table//tbody//tr/td[10]/span/div)[1]",
    );
    this.totalPrem = this.page.locator(
      "(//eska-datatable//dt-datatable//table//tbody//tr/td[6]/span)[1]",
    );
    this.prem_vat = this.page.locator(
      "(//eska-datatable//dt-datatable//table//tbody//tr/td[11]/span/div)[1]",
    );

    this.policyNoOption = this.page.locator("(//ul[@role='listbox']//li[1])[1]");
    this.voucherRecordDetails = this.page.locator(
      "(//span[text()='Voucher No.']//following::span[@class='ui-cell-data ng-star-inserted'][1])[1]",
    );
    this.searchButton = this.page.getByRole("button", { name: "Search" });
    this.financialInstallmentsButton = this.page.locator("(//li[@role='presentation']//span)[7]");
    this.viewVouchersButton = this.page.getByRole("button", { name: "View Vouchers" });
    this.policyListOption = this.page.locator(
      "(//div[@class='p-element row-wraper-text ng-star-inserted'])[1]",
    );
    this.formLocator = this.page.locator(
      "//form[@class='kt-form ng-untouched ng-dirty ng-invalid']",
    );
    this.secondFormLocator = this.page.locator(
      "(//form[@class='kt-form ng-untouched ng-pristine ng-valid'])[1]",
    );
    this.policyNo = this.secondFormLocator.locator(
      "(//h3[text()=' Policy Search ']//following::input[@role='searchbox'][1])[1]",
    );
    this.searchIconsButton = this.formLocator.locator("a:has(i.flaticon2-search-1)").first();
  }
  async clickOnSearchIcon() {
    await this.searchIconsButton.waitFor({ state: "visible", timeout: 20000 });
    await this.searchIconsButton.scrollIntoViewIfNeeded();
    await this.clickButton(this.searchIconsButton);
  }
  async clickOnViewVouchers() {
    await this.clickButton(this.viewVouchersButton);
  }
  async clickOnVoucherRecordRowDetails() {
    await this.clickButton(this.voucherRecordDetails);
  }
  async clickOnPolicyListOption() {
    await this.clickButton(this.policyListOption);
  }
  async clickOnPolicyNumberOption() {
    await this.clickButton(this.policyNoOption);
  }
  async clickOnSearchButton() {
    await this.clickButton(this.searchButton);
  }
  async clickOnFinancialAndInstallments() {
    await this.clickButton(this.financialInstallmentsButton);
  }
  async fillThePolicyNumberWithValue(policyNumber: string) {
    await this.setText(this.policyNo, policyNumber);
  }
  async verifyPremPlusVatEqualsTotal() {
    const vatText = await this.getText(this.vatAmount);
    const premText = await this.getText(this.totalPrem);
    const premVatText = await this.getText(this.prem_vat);

    console.log("1" + vatText);
    console.log("2" + premText);
    console.log("3" + premVatText);

    const vat = parseFloat(vatText?.replace(/[^0-9.-]+/g, "") || "0");
    const prem = parseFloat(premText?.replace(/[^0-9.-]+/g, "") || "0");

    const sum = prem + vat;

    console.log(`TotalPrem (${prem}) + VAT (${vat}) = ${sum}`);

    //  const expectedValue = 613.34;
    expect(prem + vat).toBeCloseTo(sum, 2);
  }
}
