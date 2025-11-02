"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditSeverity = exports.AuditEventType = void 0;
var AuditEventType;
(function (AuditEventType) {
    AuditEventType["USER_LOGIN"] = "USER_LOGIN";
    AuditEventType["USER_LOGOUT"] = "USER_LOGOUT";
    AuditEventType["USER_CREATED"] = "USER_CREATED";
    AuditEventType["USER_UPDATED"] = "USER_UPDATED";
    AuditEventType["USER_DELETED"] = "USER_DELETED";
    AuditEventType["VENDOR_CREATED"] = "VENDOR_CREATED";
    AuditEventType["VENDOR_UPDATED"] = "VENDOR_UPDATED";
    AuditEventType["VENDOR_APPROVED"] = "VENDOR_APPROVED";
    AuditEventType["MESSAGE_SENT"] = "MESSAGE_SENT";
    AuditEventType["MESSAGE_EDITED"] = "MESSAGE_EDITED";
    AuditEventType["MESSAGE_DELETED"] = "MESSAGE_DELETED";
    AuditEventType["FILE_UPLOADED"] = "FILE_UPLOADED";
    AuditEventType["FILE_DOWNLOADED"] = "FILE_DOWNLOADED";
    AuditEventType["FILE_DELETED"] = "FILE_DELETED";
    AuditEventType["APPROVAL_CREATED"] = "APPROVAL_CREATED";
    AuditEventType["APPROVAL_DECIDED"] = "APPROVAL_DECIDED";
    AuditEventType["POLICY_VIOLATION"] = "POLICY_VIOLATION";
    AuditEventType["DATA_EXPORT"] = "DATA_EXPORT";
    AuditEventType["SETTINGS_CHANGED"] = "SETTINGS_CHANGED";
})(AuditEventType || (exports.AuditEventType = AuditEventType = {}));
var AuditSeverity;
(function (AuditSeverity) {
    AuditSeverity["INFO"] = "INFO";
    AuditSeverity["WARNING"] = "WARNING";
    AuditSeverity["CRITICAL"] = "CRITICAL";
})(AuditSeverity || (exports.AuditSeverity = AuditSeverity = {}));
//# sourceMappingURL=compliance.types.js.map