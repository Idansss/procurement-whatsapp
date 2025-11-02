"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComplianceDocumentType = exports.VendorStatus = void 0;
var VendorStatus;
(function (VendorStatus) {
    VendorStatus["ACTIVE"] = "ACTIVE";
    VendorStatus["PENDING_APPROVAL"] = "PENDING_APPROVAL";
    VendorStatus["SUSPENDED"] = "SUSPENDED";
    VendorStatus["BLACKLISTED"] = "BLACKLISTED";
})(VendorStatus || (exports.VendorStatus = VendorStatus = {}));
var ComplianceDocumentType;
(function (ComplianceDocumentType) {
    ComplianceDocumentType["TAX_CERTIFICATE"] = "TAX_CERTIFICATE";
    ComplianceDocumentType["BUSINESS_LICENSE"] = "BUSINESS_LICENSE";
    ComplianceDocumentType["ISO_CERTIFICATE"] = "ISO_CERTIFICATE";
    ComplianceDocumentType["INSURANCE_POLICY"] = "INSURANCE_POLICY";
    ComplianceDocumentType["BANK_DETAILS"] = "BANK_DETAILS";
    ComplianceDocumentType["NDA"] = "NDA";
    ComplianceDocumentType["OTHER"] = "OTHER";
})(ComplianceDocumentType || (exports.ComplianceDocumentType = ComplianceDocumentType = {}));
//# sourceMappingURL=vendor.types.js.map