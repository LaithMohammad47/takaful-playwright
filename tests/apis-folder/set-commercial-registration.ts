import { BaseAPI } from "./baseAPI.js";

export class API_SetCommercialRegistration extends BaseAPI {
  async setCommercialRegistration() {
    const baseId = "7017871234";
    const updatedCRnumber = await this.randomizeLastSix(baseId);
    const random5 = Math.floor(10000 + Math.random() * 90000);
    console.log("Generated new CR:", updatedCRnumber);
    //console.log("the national id from another api", nationalIdFromSetCitizinApi);

    const payload = {
      crNumber: updatedCRnumber + "_Neutrinos",
      data: {
        crNationalNumber: updatedCRnumber,
        crNumber: "1011676817",
        versionNo: 2,
        name: "الشركة المحمدية المجدية السعودية ",
        nameLangId: 1,
        nameLangDesc: "اللغة العربية",
        crCapital: 1000000,
        isMain: false,
        issueDateGregorian: "2014-10-29",
        issueDateHijri: "05-01-1436",
        mainCrNationalNumber: updatedCRnumber,
        mainCrNumber: "1090182182",
        inLiquidationProcess: false,
        hasEcommerce: false,
        headquarterCityId: 3,
        headquarterCityName: "الرياض",
        isLicenseBased: false,
        licenseIssuerNationalNumber: null,
        licenseIssuerName: null,
        partnersNationalityId: 1,
        partnersNationalityName: "سعودية",
        entityType: {
          id: 1,
          name: "شركة",
          formId: 1,
          formName: "ذات مسؤولية محدودة",
          characters: [],
        },
        status: {
          id: "active",
          name: "نشط",
          confirmationDate: {
            gregorian: "2026-07-11",
            hijri: "26-01-1448",
          },
          reactivationDate: {},
          suspensionDate: {},
          deletionDate: {},
        },
        contactInfo: {
          phoneNo: "0114222134",
          mobileNo: "00966505215300",
          email: "9c@hotmail.ch",
          websiteUrl: null,
        },
        eCommerce: {},
        capital: {
          currencyId: 2,
          currencyName: "دولار امريكى",
          contributionCapital: {},
          stockCapital: {},
        },
        fiscalYear: {},
        parties: [
          {
            name: "محمد فهد ساعد الحارثي",
            typeId: 1,
            typeName: "فرد سعودي",
            identity: {
              id: `10017${random5}`,
              typeId: 1,
              typeName: "هوية وطنية",
              type: "nid",
            },
            partnership: [
              {
                id: 1,
                name: "شريك برأس المال",
              },
            ],
            partnerShare: {},
            nationality: {
              id: 113,
              name: "السعودية",
            },
            crNumber: null,
            licenseNo: null,
          },
          {
            name: "فهد محمد فهد الحارثي",
            typeId: 1,
            typeName: "فرد سعودي",
            identity: {
              id: "1001730129",
              typeId: 1,
              typeName: "هوية وطنية",
              type: "nid",
            },
            partnership: [
              {
                id: 1,
                name: "شريك برأس المال",
              },
            ],
            partnerShare: {},
            nationality: {
              id: 113,
              name: "السعودية",
            },
            crNumber: null,
            licenseNo: null,
          },
          {
            name: "محمد فهد ساعد الحارثي",
            typeId: 1,
            typeName: "فرد سعودي",
            isLicensed: false,
            identity: {
              id: "1001795953",
              typeId: 1,
              typeName: "هوية وطنية",
              type: "nid",
            },
            nationality: {
              id: 113,
              name: "السعودية",
            },
            positions: [],
          },
        ],
        management: {
          structureId: 6,
          structureName: "مدير فأكثر",
          managers: [
            {
              name: "محمد فهد ساعد الحارثي",
              typeId: 1,
              typeName: "فرد سعودي",
              isLicensed: false,
              identity: {
                id: "1001730127",
                typeId: 1,
                typeName: "هوية وطنية",
                type: "nid",
              },
              nationality: {
                id: 113,
                name: "السعودية",
              },
              positions: [],
            },
          ],
        },
        crName: "الشركة المتحدة المصرية السعودية",
        crEntityNumber: updatedCRnumber,
        activities: {
          description: null,
          isic: [
            {
              id: "433010",
              name: "تشطيب المباني",
            },
          ],
        },
        expiryDate: "1449/1/26",
      },
    };
    console.log("POST URL:", `${this.baseURL}/api/dcp/vault/v1/set-commercial-registration`);
    console.log("Payload:", JSON.stringify(payload, null, 2));
    const response = await this.request.post(
      `${this.baseURL}/api/dcp/vault/v1/set-commercial-registration`,
      {
        data: JSON.stringify(payload),
        headers: { "Content-Type": "application/json; charset=utf-8", Accept: "application/json" },
      },
    );
    const body = await response.json();
    const crNationalNO = body.data?.crNationalNumber;
    const id = body.data?.parties?.[0]?.identity?.id;
    console.log("The CR i want to use:", crNationalNO);
    console.log("The id i want to use:", id);

    console.log("Response status:", response.status());
    console.log("Response body:", body);
    console.log("Status:", response.status());
    console.log("OK:", response.ok());
    if (!response.ok()) {
      throw new Error(`API failed! Status: ${response.status()} Body: ${JSON.stringify(body)}`);
    }

    return {
      response,
      body,
      crNationalNO,
      id,
      updatedCRnumber,
    };
  }
}
