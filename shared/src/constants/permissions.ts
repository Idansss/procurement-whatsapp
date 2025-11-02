export enum Permission {
  // User Management
  USER_CREATE = 'user:create',
  USER_READ = 'user:read',
  USER_UPDATE = 'user:update',
  USER_DELETE = 'user:delete',
  USER_MANAGE_ROLES = 'user:manage_roles',
  
  // Vendor Management
  VENDOR_CREATE = 'vendor:create',
  VENDOR_READ = 'vendor:read',
  VENDOR_UPDATE = 'vendor:update',
  VENDOR_DELETE = 'vendor:delete',
  VENDOR_APPROVE = 'vendor:approve',
  
  // Chat
  CHANNEL_CREATE = 'channel:create',
  CHANNEL_READ = 'channel:read',
  CHANNEL_UPDATE = 'channel:update',
  CHANNEL_DELETE = 'channel:delete',
  MESSAGE_SEND = 'message:send',
  MESSAGE_READ = 'message:read',
  MESSAGE_EDIT = 'message:edit',
  MESSAGE_DELETE = 'message:delete',
  
  // Approvals
  APPROVAL_CREATE = 'approval:create',
  APPROVAL_READ = 'approval:read',
  APPROVAL_DECIDE = 'approval:decide',
  APPROVAL_CANCEL = 'approval:cancel',
  
  // Files
  FILE_UPLOAD = 'file:upload',
  FILE_READ = 'file:read',
  FILE_DELETE = 'file:delete',
  
  // Compliance
  AUDIT_LOG_READ = 'audit:read',
  AUDIT_LOG_EXPORT = 'audit:export',
  COMPLIANCE_REPORT_GENERATE = 'compliance:report_generate',
  POLICY_MANAGE = 'policy:manage',
  RETENTION_MANAGE = 'retention:manage',
  LEGAL_HOLD_MANAGE = 'legal_hold:manage',
  
  // Integrations
  INTEGRATION_CREATE = 'integration:create',
  INTEGRATION_READ = 'integration:read',
  INTEGRATION_UPDATE = 'integration:update',
  INTEGRATION_DELETE = 'integration:delete',
  
  // Admin
  ORGANIZATION_SETTINGS = 'org:settings',
  ORGANIZATION_BILLING = 'org:billing',
  ORGANIZATION_ANALYTICS = 'org:analytics',
}

export const RolePermissions: Record<string, Permission[]> = {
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

