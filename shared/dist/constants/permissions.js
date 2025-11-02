"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RolePermissions = exports.Permission = void 0;
var Permission;
(function (Permission) {
    Permission["USER_CREATE"] = "user:create";
    Permission["USER_READ"] = "user:read";
    Permission["USER_UPDATE"] = "user:update";
    Permission["USER_DELETE"] = "user:delete";
    Permission["USER_MANAGE_ROLES"] = "user:manage_roles";
    Permission["VENDOR_CREATE"] = "vendor:create";
    Permission["VENDOR_READ"] = "vendor:read";
    Permission["VENDOR_UPDATE"] = "vendor:update";
    Permission["VENDOR_DELETE"] = "vendor:delete";
    Permission["VENDOR_APPROVE"] = "vendor:approve";
    Permission["CHANNEL_CREATE"] = "channel:create";
    Permission["CHANNEL_READ"] = "channel:read";
    Permission["CHANNEL_UPDATE"] = "channel:update";
    Permission["CHANNEL_DELETE"] = "channel:delete";
    Permission["MESSAGE_SEND"] = "message:send";
    Permission["MESSAGE_READ"] = "message:read";
    Permission["MESSAGE_EDIT"] = "message:edit";
    Permission["MESSAGE_DELETE"] = "message:delete";
    Permission["APPROVAL_CREATE"] = "approval:create";
    Permission["APPROVAL_READ"] = "approval:read";
    Permission["APPROVAL_DECIDE"] = "approval:decide";
    Permission["APPROVAL_CANCEL"] = "approval:cancel";
    Permission["FILE_UPLOAD"] = "file:upload";
    Permission["FILE_READ"] = "file:read";
    Permission["FILE_DELETE"] = "file:delete";
    Permission["AUDIT_LOG_READ"] = "audit:read";
    Permission["AUDIT_LOG_EXPORT"] = "audit:export";
    Permission["COMPLIANCE_REPORT_GENERATE"] = "compliance:report_generate";
    Permission["POLICY_MANAGE"] = "policy:manage";
    Permission["RETENTION_MANAGE"] = "retention:manage";
    Permission["LEGAL_HOLD_MANAGE"] = "legal_hold:manage";
    Permission["INTEGRATION_CREATE"] = "integration:create";
    Permission["INTEGRATION_READ"] = "integration:read";
    Permission["INTEGRATION_UPDATE"] = "integration:update";
    Permission["INTEGRATION_DELETE"] = "integration:delete";
    Permission["ORGANIZATION_SETTINGS"] = "org:settings";
    Permission["ORGANIZATION_BILLING"] = "org:billing";
    Permission["ORGANIZATION_ANALYTICS"] = "org:analytics";
})(Permission || (exports.Permission = Permission = {}));
exports.RolePermissions = {
    SUPER_ADMIN: Object.values(Permission),
    ADMIN: [
        Permission.USER_CREATE,
        Permission.USER_READ,
        Permission.USER_UPDATE,
        Permission.USER_MANAGE_ROLES,
        Permission.VENDOR_CREATE,
        Permission.VENDOR_READ,
        Permission.VENDOR_UPDATE,
        Permission.VENDOR_APPROVE,
        Permission.CHANNEL_CREATE,
        Permission.CHANNEL_READ,
        Permission.CHANNEL_UPDATE,
        Permission.MESSAGE_SEND,
        Permission.MESSAGE_READ,
        Permission.APPROVAL_CREATE,
        Permission.APPROVAL_READ,
        Permission.APPROVAL_DECIDE,
        Permission.FILE_UPLOAD,
        Permission.FILE_READ,
        Permission.AUDIT_LOG_READ,
        Permission.COMPLIANCE_REPORT_GENERATE,
        Permission.POLICY_MANAGE,
        Permission.INTEGRATION_READ,
        Permission.ORGANIZATION_SETTINGS,
        Permission.ORGANIZATION_ANALYTICS,
    ],
    BUYER: [
        Permission.USER_READ,
        Permission.VENDOR_CREATE,
        Permission.VENDOR_READ,
        Permission.VENDOR_UPDATE,
        Permission.CHANNEL_CREATE,
        Permission.CHANNEL_READ,
        Permission.MESSAGE_SEND,
        Permission.MESSAGE_READ,
        Permission.MESSAGE_EDIT,
        Permission.APPROVAL_CREATE,
        Permission.APPROVAL_READ,
        Permission.FILE_UPLOAD,
        Permission.FILE_READ,
    ],
    APPROVER: [
        Permission.USER_READ,
        Permission.VENDOR_READ,
        Permission.VENDOR_APPROVE,
        Permission.CHANNEL_READ,
        Permission.MESSAGE_READ,
        Permission.APPROVAL_READ,
        Permission.APPROVAL_DECIDE,
        Permission.FILE_READ,
    ],
    AUDITOR: [
        Permission.USER_READ,
        Permission.VENDOR_READ,
        Permission.CHANNEL_READ,
        Permission.MESSAGE_READ,
        Permission.APPROVAL_READ,
        Permission.FILE_READ,
        Permission.AUDIT_LOG_READ,
        Permission.AUDIT_LOG_EXPORT,
        Permission.COMPLIANCE_REPORT_GENERATE,
    ],
    VENDOR: [
        Permission.CHANNEL_READ,
        Permission.MESSAGE_SEND,
        Permission.MESSAGE_READ,
        Permission.FILE_UPLOAD,
        Permission.FILE_READ,
    ],
    GUEST: [
        Permission.CHANNEL_READ,
        Permission.MESSAGE_READ,
    ],
};
//# sourceMappingURL=permissions.js.map