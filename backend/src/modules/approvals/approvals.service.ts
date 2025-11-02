import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ApprovalEntity } from './entities/approval.entity';
import {
  CreateApprovalDto,
  ApprovalDecisionDto,
  ApprovalStatus,
  ApprovalDecision,
} from '@procurement-whatsapp/shared';

@Injectable()
export class ApprovalsService {
  constructor(
    @InjectRepository(ApprovalEntity)
    private approvalRepo: Repository<ApprovalEntity>,
  ) {}

  async create(createApprovalDto: CreateApprovalDto, userId: string, userName: string): Promise<ApprovalEntity> {
    const chainSteps = createApprovalDto.chain.map((step, index) => ({
      order: index,
      approverId: step.approverId,
      status: ApprovalStatus.PENDING,
      requiresAll: step.requiresAll || false,
    }));

    const approval = this.approvalRepo.create({
      ...createApprovalDto,
      requesterId: userId,
      requesterName: userName,
      chain: chainSteps,
      status: ApprovalStatus.PENDING,
      currentStep: 0,
    });

    return this.approvalRepo.save(approval);
  }

  async findAll(userId: string, page: number = 1, limit: number = 20, status?: ApprovalStatus) {
    const query = this.approvalRepo.createQueryBuilder('approval');

    // Show approvals created by user or where user is an approver
    query.where(
      `(approval.requesterId = :userId OR 
        EXISTS (
          SELECT 1 FROM jsonb_array_elements(approval.chain) AS step
          WHERE step->>'approverId' = :userId
        ))`,
      { userId },
    );

    if (status) {
      query.andWhere('approval.status = :status', { status });
    }

    const [approvals, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('approval.createdAt', 'DESC')
      .getManyAndCount();

    return {
      data: approvals,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findById(id: string): Promise<ApprovalEntity> {
    const approval = await this.approvalRepo.findOne({ where: { id } });
    if (!approval) {
      throw new NotFoundException('Approval not found');
    }
    return approval;
  }

  async makeDecision(
    approvalDecisionDto: ApprovalDecisionDto,
    userId: string,
  ): Promise<ApprovalEntity> {
    const approval = await this.findById(approvalDecisionDto.approvalId);

    if (approval.status !== ApprovalStatus.PENDING) {
      throw new BadRequestException('Approval is not in pending state');
    }

    const currentStepData = approval.chain[approval.currentStep];
    if (!currentStepData || currentStepData.approverId !== userId) {
      throw new ForbiddenException('You are not the current approver');
    }

    // Update current step
    currentStepData.status =
      approvalDecisionDto.decision === ApprovalDecision.APPROVE
        ? ApprovalStatus.APPROVED
        : ApprovalStatus.REJECTED;
    currentStepData.decision = approvalDecisionDto.decision;
    currentStepData.comment = approvalDecisionDto.comment;
    currentStepData.decidedAt = new Date();

    // If rejected, mark entire approval as rejected
    if (approvalDecisionDto.decision === ApprovalDecision.REJECT) {
      approval.status = ApprovalStatus.REJECTED;
      approval.completedAt = new Date();
    } else {
      // Move to next step or complete
      if (approval.currentStep + 1 < approval.chain.length) {
        approval.currentStep += 1;
      } else {
        approval.status = ApprovalStatus.APPROVED;
        approval.completedAt = new Date();
      }
    }

    return this.approvalRepo.save(approval);
  }

  async cancel(id: string, userId: string): Promise<ApprovalEntity> {
    const approval = await this.findById(id);

    if (approval.requesterId !== userId) {
      throw new ForbiddenException('Only the requester can cancel this approval');
    }

    if (approval.status !== ApprovalStatus.PENDING) {
      throw new BadRequestException('Can only cancel pending approvals');
    }

    approval.status = ApprovalStatus.CANCELLED;
    return this.approvalRepo.save(approval);
  }

  async getStats(userId: string) {
    const pending = await this.approvalRepo.count({
      where: { requesterId: userId, status: ApprovalStatus.PENDING },
    });

    const approved = await this.approvalRepo.count({
      where: { requesterId: userId, status: ApprovalStatus.APPROVED },
    });

    const rejected = await this.approvalRepo.count({
      where: { requesterId: userId, status: ApprovalStatus.REJECTED },
    });

    return {
      pending,
      approved,
      rejected,
      averageTimeHours: 0, // Calculate from completedAt - createdAt
    };
  }
}

