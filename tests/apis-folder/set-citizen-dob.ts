import { BaseAPI } from "./baseAPI.js";

export class API_SetCitizenDateOfBirth extends BaseAPI {
  async setCitizenInfo() {
    const baseId = "1075757279_08-1978_ELM_NEW";
    const updatedId = this.updateLastFourDigits(baseId);
    console.log("Generated ID:", updatedId);
    const payload = {
      getUserInfoResponse: {
        lastUpdated: "2025-11-26T12:24:02.606+0000",
        dateOfBirthG: "15-08-1978",
        englishFirstName: "HATEM",
        englishLastName: "YAHIA",
        englishSecondName: "RAYAN",
        englishThirdName: "A",
        familyName: "ال عائض",
        fatherName: "عبدالرحمن",
        firstName: "نواف",
        gender: "M",
        grandFatherName: "عبدالله",
        idIssuePlace: "أحوال الرياض  4",
        logId: 0,
        socialStatusDesc: "غيرمتزوج",
        maritalStatusDescAr: "أعزب",
        subtribeName: "",
        maritalStatus: "unmarried",
      },
    };
    const response = await this.request.put(
      `${this.baseURL}/api/dcp/vault/v1/user/${updatedId}/setcitizeninfo`,
      {
        data: payload,
      },
    );
    const body = await response.json();
    const fullId = updatedId;
    const nationalId = updatedId.split("_")[0];

    const dob = body.data?.getUserInfoResponse?.dateOfBirthG;
    if (!response.ok()) {
      throw new Error(`API failed! Status: ${response.status()} Body: ${JSON.stringify(body)}`);
    }
    return {
      response,
      body,
      fullId,
      nationalId,
      dob,
    };
  }
}
