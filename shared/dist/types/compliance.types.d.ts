export declare enum AuditEventType {
    USER_LOGIN = "USER_LOGIN",
    USER_LOGOUT = "USER_LOGOUT",
    USER_CREATED = "USER_CREATED",
    USER_UPDATED = "USER_UPDATED",
    USER_DELETED = "USER_DELETED",
    VENDOR_CREATED = "VENDOR_CREATED",
    VENDOR_UPDATED = "VENDOR_UPDATED",
    VENDOR_APPROVED = "VENDOR_APPROVED",
    MESSAGE_SENT = "MESSAGE_SENT",
    MESSAGE_EDITED = "MESSAGE_EDITED",
    MESSAGE_DELETED = "MESSAGE_DELETED",
    FILE_UPLOADED = "FILE_UPLOADED",
    FILE_DOWNLOADED = "FILE_DOWNLOADED",
    FILE_DELETED = "FILE_DELETED",
    APPROVAL_CREATED = "APPROVAL_CREATED",
    APPROVAL_DECIDED = "APPROVAL_DECIDED",
    POLICY_VIOLATION = "POLICY_VIOLATION",
    DATA_EXPORT = "DATA_EXPORT",
    SETTINGS_CHANGED = "SETTINGS_CHANGED"
}
export declare enum AuditSeverity {
    INFO = "INFO",
    WARNING = "WARNING",
    CRITICAL = "CRITICAL"
}
export interface AuditLog {
    id: string;
    eventType: AuditEventType;
    severity: AuditSeverity;
    userId?: string;
    userName?: string;
    ipAddress?: string;
    userAgent?: string;
    description: string;
    entityType?: string;
    entityId?: string;
    changes?: Record<string, any>;
    metadata?: Record<string, any>;
    timestamp: Date;
}
export interface RetentionPolicy {
    id: string;
    name: string;
    description: string;
    entityType: 'MESSAGE' | 'FILE' | 'AUDIT_LOG';
    retentionDays: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface LegalHold {
    id: string;
    name: string;
    description: string;
    startDate: Date;
    endDate?: Date;
    affectedUsers?: string[];
    affectedVendors?: string[];
    affectedChannels?: string[];
    isActive: boolean;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface ComplianceReport {
    id: string;
    type: 'AUDIT' | 'RETENTION' | 'ACTIVITY' | 'POLICY_VIOLATION';
    title: string;
    dateFrom: Date;
    dateTo: Date;
    filters?: Record<string, any>;
    generatedBy: string;
    fileUrl?: string;
    format: 'JSON' | 'CSV' | 'PDF';
    createdAt: Date;
}
export interface PolicyRule {
    id: string;
    name: string;
    description: string;
    ruleType: 'SPEND_THRESHOLD' | 'VENDOR_APPROVAL' | 'SEGREGATION_OF_DUTIES' | 'DATA_CLASSIFICATION';
    conditions: Record<string, any>;
    actions: Array<{
        type: 'REQUIRE_APPROVAL' | 'BLOCK' | 'NOTIFY' | 'LOG';
        parameters?: Record<string, any>;
    }>;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface DataResidencyConfig {
    organizationId: string;
    region: 'US' | 'EU' | 'APAC' | 'UK' | 'CUSTOM';
    customRegions?: string[];
    dataTypes: Array<'MESSAGES' | 'FILES' | 'USER_DATA' | 'AUDIT_LOGS'>;
    restrictCrossBorder: boolean;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=compliance.types.d.ts.map