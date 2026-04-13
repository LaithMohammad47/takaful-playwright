import { APIRequestContext } from "@playwright/test";

export class BaseAPI {
  protected request!: APIRequestContext;
  protected baseURL = "https://dcp-uat-oci.alrajhitakaful.com";

  setRequest(request: APIRequestContext) {
    this.request = request;
  }
  async getRandom5Digits(): Promise<string> {
    return Math.floor(10000 + Math.random() * 90000).toString();
  }
  protected getRandomFourDigits(): string {
    return Math.floor(Math.random() * 10000)
      .toString()
      .padStart(4, "0");
  }
  protected updateLastFourDigits(id: string): string {
    return id.replace(/(\d{4})(?=_)/, this.getRandomFourDigits());
  }
  async randomizeLastSix(input: string) {
    const randomSix = Math.floor(100000 + Math.random() * 900000).toString();
    return input.slice(0, input.length - 6) + randomSix;
  }
  async randomizeLastThreeDigits(baseId: string) {
    const str = String(baseId);
    if (str.length < 3) {
      throw new Error("ID must be at least 3 characters long");
    }
    const randomThree = String(Math.floor(Math.random() * 1000)).padStart(3, "0");
    return str.slice(0, -3) + randomThree;
  }
  async replaceFirstFiveDigits(input: string) {
    const randomFirstFive = Math.floor(10000 + Math.random() * 90000).toString();
    return randomFirstFive + input.slice(5);
  }
  async processId(input: string) {
    const updated = input.replace(/^\d{5}/, () =>
      Math.floor(10000 + Math.random() * 90000).toString(),
    );
    const [numbersPart, suffix] = updated.split("_");
    const first10 = numbersPart.slice(0, 10);
    const second10 = numbersPart.slice(10, 20);
    return {
      updatedFull: updated,
      first10,
      second10,
      suffix,
    };
  }
  async processCustomId(input: string) {
    const randomFive = Math.floor(10000 + Math.random() * 90000).toString();
    const updated = input.slice(0, 1) + randomFive + input.slice(6);
    const numericPart = updated.split("_")[0];
    const first10 = numericPart.slice(0, 10);
    return {
      updatedFull: updated,
      first10,
    };
  }
}
