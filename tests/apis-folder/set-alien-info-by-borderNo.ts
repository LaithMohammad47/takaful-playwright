import { BaseAPI } from "./baseAPI.js";

export class API_SetAlienInfoByBorderNo extends BaseAPI {
  async setAlienInfoByBorderNumber(nationalIdFromCitizenInfoAPI: string) {
    const baseId = "3578664595" + nationalIdFromCitizenInfoAPI + "_ELM_NEW";
    const { updatedFull, first10, second10 } = await this.processId(baseId);
    console.log("Generated ID For the API:", updatedFull);
    console.log("Generated The First 10:", first10);
    console.log("Generated The Second 10", second10);

    const payload = {
      AlienInfoByBorderNumberResponse: {
        birthDateG: "12-03-2000",
        familyName: "MOHAMED AHMED",
        firstName: "MARYAM",
        gender: "F",
        grandFatherName: "MOHAMMED",
        nationalityCode: 321,
        occupationCode: 911060,
        seconedName: "MOHSNEN",
        sponsorName: "",
        familyNameT: "TALIB AHMED",
        fatherNameT: "AHMADEEN",
        firstNameT: "MARYAM",
        grandFatherNameT: "MOHAMMED",
        logId: 0,
      },
    };
    const response = await this.request.put(
      `${this.baseURL}/api/dcp/vault/v1/user/${updatedFull}/set-non-saudi-by-border`,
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
      updatedFull,
      second10,
    };
  }
}
