import { BaseAPI } from "./baseAPI.js";

export class API_SetIQAMADatOfBirth extends BaseAPI {
  async setIqamaInfo(nationalIdFromSetCitizinApi: string) {
    const baseId = "2194482455_04-1999_ELM_NEW";
    const updatedId = this.updateLastFourDigits(baseId);
    console.log("Generated ID:", updatedId);
    console.log("the national id from another api", nationalIdFromSetCitizinApi);

    const payload = {
      getUserInfoResponse: {
        lastUpdated: "2025-09-12T12:29:12.705+0000",
        dateOfBirthH: "01-04-1999",
        englishFirstName: "SAMIR",
        englishLastName: "HAIDARAH",
        englishSecondName: "KHAMIS",
        englishThirdName: "AQEEL",
        firstName: "عقيل",
        gender: "M",
        iqamaExpiryDateG: "19-07-2027",
        iqamaExpiryDateH: "15-02-1449",
        iqamaIssuePlaceDesc: "جوازات الرياض",
        lastName: "حيدره",
        logId: 0,
        nationalityCode: 111,
        occupationCode: 332201,
        secondName: "خميس",
        socialStatusCode: 1,
        sponsorMoiNumber: nationalIdFromSetCitizinApi,
        sponsorName: "",
        thirdName: "عقيل",
        maritalStatus: "unmarried",
      },
    };
    const response = await this.request.put(
      `${this.baseURL}/api/dcp/vault/v1/user/${updatedId}/setAlieninfoByIqamaandDob`,
      {
        data: payload,
      },
    );
    const body = await response.json();
    const fullId = updatedId;
    const Iqama_ID = updatedId.split("_")[0];
    console.log("DH is [" + Iqama_ID + " ]");
    const dob = body.data?.getUserInfoResponse?.dateOfBirthH;
    if (!response.ok()) {
      throw new Error(`API failed! Status: ${response.status()} Body: ${JSON.stringify(body)}`);
    }
    return {
      response,
      body,
      fullId,
      Iqama_ID,
      dob,
    };
  }
}
