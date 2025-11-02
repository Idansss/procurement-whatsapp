export declare enum IntegrationType {
    ERP = "ERP",
    E_SIGNATURE = "E_SIGNATURE",
    IDENTITY_PROVIDER = "IDENTITY_PROVIDER",
    SIEM = "SIEM",
    ACCOUNTING = "ACCOUNTING",
    STORAGE = "STORAGE"
}
export declare enum IntegrationProvider {
    SAP_BUSINESS_ONE = "SAP_BUSINESS_ONE",
    NETSUITE = "NETSUITE",
    QUICKBOOKS = "QUICKBOOKS",
    SAGE = "SAGE",
    DOCUSIGN = "DOCUSIGN",
    ADOBE_SIGN = "ADOBE_SIGN",
    HELLOSIGN = "HELLOSIGN",
    AZURE_AD = "AZURE_AD",
    OKTA = "OKTA",
    GOOGLE_WORKSPACE = "GOOGLE_WORKSPACE",
    SPLUNK = "SPLUNK",
    ELASTIC_SIEM = "ELASTIC_SIEM",
    XERO = "XERO",
    AWS_S3 = "AWS_S3",
    GOOGLE_CLOUD_STORAGE = "GOOGLE_CLOUD_STORAGE",
    AZURE_BLOB = "AZURE_BLOB"
}
export declare enum IntegrationStatus {
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE",
    ERROR = "ERROR",
    CONFIGURING = "CONFIGURING"
}
export interface Integration {
    id: string;
    organizationId: string;
    type: IntegrationType;
    provider: IntegrationProvider;
    name: string;
    status: IntegrationStatus;
    config: Record<string, any>;
    credentials?: Record<string, any>;
    lastSyncAt?: Date;
    errorMessage?: string;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface CreateIntegrationDto {
    type: IntegrationType;
    provider: IntegrationProvider;
    name: string;
    config: Record<string, any>;
    credentials?: Record<string, any>;
}
export interface SyncEvent {
    id: string;
    integrationId: string;
    direction: 'INBOUND' | 'OUTBOUND';
    entityType: string;
    entityId: string;
    status: 'SUCCESS' | 'FAILED' | 'PARTIAL';
    recordsProcessed: number;
    errorMessage?: string;
    startedAt: Date;
    completedAt?: Date;
}
//# sourceMappingURL=integration.types.d.ts.map