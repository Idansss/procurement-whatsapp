"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntegrationStatus = exports.IntegrationProvider = exports.IntegrationType = void 0;
var IntegrationType;
(function (IntegrationType) {
    IntegrationType["ERP"] = "ERP";
    IntegrationType["E_SIGNATURE"] = "E_SIGNATURE";
    IntegrationType["IDENTITY_PROVIDER"] = "IDENTITY_PROVIDER";
    IntegrationType["SIEM"] = "SIEM";
    IntegrationType["ACCOUNTING"] = "ACCOUNTING";
    IntegrationType["STORAGE"] = "STORAGE";
})(IntegrationType || (exports.IntegrationType = IntegrationType = {}));
var IntegrationProvider;
(function (IntegrationProvider) {
    IntegrationProvider["SAP_BUSINESS_ONE"] = "SAP_BUSINESS_ONE";
    IntegrationProvider["NETSUITE"] = "NETSUITE";
    IntegrationProvider["QUICKBOOKS"] = "QUICKBOOKS";
    IntegrationProvider["SAGE"] = "SAGE";
    IntegrationProvider["DOCUSIGN"] = "DOCUSIGN";
    IntegrationProvider["ADOBE_SIGN"] = "ADOBE_SIGN";
    IntegrationProvider["HELLOSIGN"] = "HELLOSIGN";
    IntegrationProvider["AZURE_AD"] = "AZURE_AD";
    IntegrationProvider["OKTA"] = "OKTA";
    IntegrationProvider["GOOGLE_WORKSPACE"] = "GOOGLE_WORKSPACE";
    IntegrationProvider["SPLUNK"] = "SPLUNK";
    IntegrationProvider["ELASTIC_SIEM"] = "ELASTIC_SIEM";
    IntegrationProvider["XERO"] = "XERO";
    IntegrationProvider["AWS_S3"] = "AWS_S3";
    IntegrationProvider["GOOGLE_CLOUD_STORAGE"] = "GOOGLE_CLOUD_STORAGE";
    IntegrationProvider["AZURE_BLOB"] = "AZURE_BLOB";
})(IntegrationProvider || (exports.IntegrationProvider = IntegrationProvider = {}));
var IntegrationStatus;
(function (IntegrationStatus) {
    IntegrationStatus["ACTIVE"] = "ACTIVE";
    IntegrationStatus["INACTIVE"] = "INACTIVE";
    IntegrationStatus["ERROR"] = "ERROR";
    IntegrationStatus["CONFIGURING"] = "CONFIGURING";
})(IntegrationStatus || (exports.IntegrationStatus = IntegrationStatus = {}));
//# sourceMappingURL=integration.types.js.map