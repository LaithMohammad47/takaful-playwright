import { BaseAPI } from "./baseAPI.js";

export class API_SetIbanValidationMatch extends BaseAPI {
  async setIbanValidationMatch(nationalIdFromSetCitizinApi: string) {
    const baseId = "SA0489933304466615667731";
    const updatedIban = await this.randomizeLastThreeDigits(baseId);
    console.log("Generated new IBAN:", updatedIban);
    console.log("the national id from another api", nationalIdFromSetCitizinApi);

    const payload = {
      idValue: nationalIdFromSetCitizinApi,
      iban: updatedIban,
      data: {
        Errors: [],
        IsValid: true,
        Value: {
          data: {
            requestId: "0b9a9df3-b671-46ec-81ed-6dcd7e015774",
            result: "MATCH",
            bank: {
              englishName: "Al Rajhi Bank",
              arabicName: "xd9x85xd8xb5xd8xb1xd9x81 xd8xa7xd9x84xd8xb1xd8xa7xd8xacxd8xadxd9x8a",
            },
            idType: "NATIONAL_ID",
            beneficiaryName: "Q**** S******* O A*******xe2x80x8f",
            errorDescription: null,
          },
        },
      },
    };
    console.log("POST URL:", `${this.baseURL}/api/dcp/vault/v1/user/set-iban-validation`);
    console.log("Payload:", JSON.stringify(payload, null, 2));
    const response = await this.request.post(
      `${this.baseURL}/api/dcp/vault/v1/user/set-iban-validation`,
      {
        data: JSON.stringify(payload),
        headers: { "Content-Type": "application/json; charset=utf-8", Accept: "application/json" },
      },
    );
    const body = await response.json();
    console.log("Response status:", response.status());
    console.log("Response body:", body);
    console.log("Status:", response.status());
    console.log("OK:", response.ok());
    if (!response.ok()) {
      throw new Error(`API failed! Status: ${response.status()} Body: ${JSON.stringify(body)}`);
    }
    const returnedIban = payload.iban;

    return {
      response,
      body,
      returnedIban,
    };
  }
}
