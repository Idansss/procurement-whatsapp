export enum ApprovalStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED',
}

export enum ApprovalType {
  PURCHASE_ORDER = 'PURCHASE_ORDER',
  VENDOR_ONBOARDING = 'VENDOR_ONBOARDING',
  CONTRACT = 'CONTRACT',
  PAYMENT = 'PAYMENT',
  BUDGET_ALLOCATION = 'BUDGET_ALLOCATION',
  POLICY_EXCEPTION = 'POLICY_EXCEPTION',
  CUSTOM = 'CUSTOM',
}

export enum ApprovalDecision {
  APPROVE = 'APPROVE',
  REJECT = 'REJECT',
}

export interface ApprovalChainStep {
  order: number;
  approverId: string;
  approverName?: string;
  status: ApprovalStatus;
  decision?: ApprovalDecision;
  comment?: string;
  decidedAt?: Date;
  requiresAll?: boolean; // For multi-approver steps
}

export interface Approval {
  id: string;
  type: ApprovalType;
  title: string;
  description: string;
  requesterId: string;
  requesterName?: string;
  status: ApprovalStatus;
  currentStep: number;
  chain: ApprovalChainStep[];
  relatedEntityId?: string; // PO ID, Vendor ID, etc.
  relatedEntityType?: string;
  amount?: number;
  currency?: string;
  metadata?: Record<string, any>;
  attachments?: string[];
  dueDate?: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateApprovalDto {
  type: ApprovalType;
  title: string;
  description: string;
  chain: Array<{
    approverId: string;
    requiresAll?: boolean;
  }>;
  relatedEntityId?: string;
  relatedEntityType?: string;
  amount?: number;
  currency?: string;
  metadata?: Record<string, any>;
  dueDate?: Date;
}

export interface ApprovalDecisionDto {
  approvalId: string;
  decision: ApprovalDecision;
  comment?: string;
}

export interface ApprovalStats {
  pending: number;
  approved: number;
  rejected: number;
  averageTimeHours: number;
}

