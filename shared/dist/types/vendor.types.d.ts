export declare enum VendorStatus {
    ACTIVE = "ACTIVE",
    PENDING_APPROVAL = "PENDING_APPROVAL",
    SUSPENDED = "SUSPENDED",
    BLACKLISTED = "BLACKLISTED"
}
export declare enum ComplianceDocumentType {
    TAX_CERTIFICATE = "TAX_CERTIFICATE",
    BUSINESS_LICENSE = "BUSINESS_LICENSE",
    ISO_CERTIFICATE = "ISO_CERTIFICATE",
    INSURANCE_POLICY = "INSURANCE_POLICY",
    BANK_DETAILS = "BANK_DETAILS",
    NDA = "NDA",
    OTHER = "OTHER"
}
export interface ComplianceDocument {
    id: string;
    vendorId: string;
    type: ComplianceDocumentType;
    documentName: string;
    fileUrl: string;
    expiryDate?: Date;
    verifiedAt?: Date;
    verifiedBy?: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface VendorScorecard {
    vendorId: string;
    qualityScore: number;
    deliveryScore: number;
    complianceScore: number;
    communicationScore: number;
    overallScore: number;
    lastUpdated: Date;
}
export interface Vendor {
    id: string;
    name: string;
    legalName: string;
    status: VendorStatus;
    email: string;
    phone?: string;
    website?: string;
    address?: {
        street: string;
        city: string;
        state: string;
        country: string;
        postalCode: string;
    };
    category?: string[];
    taxId?: string;
    complianceDocuments: ComplianceDocument[];
    scorecard?: VendorScorecard;
    notes?: string;
    tags?: string[];
    createdBy: string;
    approvedBy?: string;
    approvedAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}
export interface CreateVendorDto {
    name: string;
    legalName: string;
    email: string;
    phone?: string;
    website?: string;
    address?: {
        street: string;
        city: string;
        state: string;
        country: string;
        postalCode: string;
    };
    category?: string[];
    taxId?: string;
    notes?: string;
    tags?: string[];
}
export interface UpdateVendorDto extends Partial<CreateVendorDto> {
    status?: VendorStatus;
}
//# sourceMappingURL=vendor.types.d.ts.map