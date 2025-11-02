"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApprovalDecision = exports.ApprovalType = exports.ApprovalStatus = void 0;
var ApprovalStatus;
(function (ApprovalStatus) {
    ApprovalStatus["PENDING"] = "PENDING";
    ApprovalStatus["APPROVED"] = "APPROVED";
    ApprovalStatus["REJECTED"] = "REJECTED";
    ApprovalStatus["CANCELLED"] = "CANCELLED";
    ApprovalStatus["EXPIRED"] = "EXPIRED";
})(ApprovalStatus || (exports.ApprovalStatus = ApprovalStatus = {}));
var ApprovalType;
(function (ApprovalType) {
    ApprovalType["PURCHASE_ORDER"] = "PURCHASE_ORDER";
    ApprovalType["VENDOR_ONBOARDING"] = "VENDOR_ONBOARDING";
    ApprovalType["CONTRACT"] = "CONTRACT";
    ApprovalType["PAYMENT"] = "PAYMENT";
    ApprovalType["BUDGET_ALLOCATION"] = "BUDGET_ALLOCATION";
    ApprovalType["POLICY_EXCEPTION"] = "POLICY_EXCEPTION";
    ApprovalType["CUSTOM"] = "CUSTOM";
})(ApprovalType || (exports.ApprovalType = ApprovalType = {}));
var ApprovalDecision;
(function (ApprovalDecision) {
    ApprovalDecision["APPROVE"] = "APPROVE";
    ApprovalDecision["REJECT"] = "REJECT";
})(ApprovalDecision || (exports.ApprovalDecision = ApprovalDecision = {}));
//# sourceMappingURL=approval.types.js.map