export declare enum NotificationType {
    MESSAGE = "MESSAGE",
    MENTION = "MENTION",
    APPROVAL_REQUEST = "APPROVAL_REQUEST",
    APPROVAL_DECISION = "APPROVAL_DECISION",
    VENDOR_UPDATE = "VENDOR_UPDATE",
    COMPLIANCE_ALERT = "COMPLIANCE_ALERT",
    SYSTEM = "SYSTEM"
}
export declare enum NotificationChannel {
    IN_APP = "IN_APP",
    EMAIL = "EMAIL",
    PUSH = "PUSH",
    SMS = "SMS"
}
export declare enum NotificationPriority {
    LOW = "LOW",
    NORMAL = "NORMAL",
    HIGH = "HIGH",
    URGENT = "URGENT"
}
export interface Notification {
    id: string;
    userId: string;
    type: NotificationType;
    priority: NotificationPriority;
    title: string;
    message: string;
    data?: Record<string, any>;
    channels: NotificationChannel[];
    readAt?: Date;
    actionUrl?: string;
    createdAt: Date;
}
export interface NotificationPreferences {
    userId: string;
    channels: {
        [key in NotificationType]?: NotificationChannel[];
    };
    doNotDisturb?: {
        enabled: boolean;
        startTime?: string;
        endTime?: string;
    };
    emailDigest?: {
        enabled: boolean;
        frequency: 'DAILY' | 'WEEKLY';
        time?: string;
    };
    complianceDigest?: {
        enabled: boolean;
        frequency: 'DAILY' | 'WEEKLY' | 'MONTHLY';
    };
}
export interface ComplianceDigest {
    userId: string;
    period: {
        start: Date;
        end: Date;
    };
    summary: {
        policyViolations: number;
        pendingApprovals: number;
        missingDocuments: number;
        expiringSoon: number;
    };
    items: Array<{
        type: string;
        severity: 'LOW' | 'MEDIUM' | 'HIGH';
        description: string;
        actionUrl?: string;
    }>;
    generatedAt: Date;
}
//# sourceMappingURL=notification.types.d.ts.map