import { BaseAPI } from "./baseAPI.js";

export class API_SetAlienInfoByVISA extends BaseAPI {
  async setAlienInfoByVISA(boarderNumberValueFromAnotherAPI: string) {
    const baseId = "60738190871996-03_ELM_NEW";
    const { updatedFull, first10 } = await this.processCustomId(baseId);
    console.log("Generated ID For the API:", updatedFull);
    console.log("Generated The First 10:", first10);

    const payload = {
      getAlienInfoResponse: {
        lastUpdated: "2025-09-18T12:36:12.694+0000",
        firstName: "دينا",
        secondName: "عباس",
        thirdName: "محمد",
        lastName: "الشراقي",
        birthgDate: "01-03-1996",
        passportNo: "09131077",
        entryDateG: "01-01-0001",
        nationalityCode: 111,
        occupationCode: 0,
        borderNumber: boarderNumberValueFromAnotherAPI,
        logId: 0,
        visaExpiryDate: "10-02-2026",
        visaDurationInDays: 90,
      },
    };
    const response = await this.request.put(
      `${this.baseURL}/api/dcp/vault/v1/user/${updatedFull}/set-alien-info-by-visa`,
      {
        data: payload,
      },
    );
    const body = await response.json();

    const dob = body.data?.getUserInfoResponse?.dateOfBirthG;
    if (!response.ok()) {
      throw new Error(`API failed! Status: ${response.status()} Body: ${JSON.stringify(body)}`);
    }
    return {
      response,
      body,
      dob,
      first10,
    };
  }
}
