import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { AuditLogEntity } from './entities/audit-log.entity';
import { AuditEventType, AuditSeverity } from '@procurement-whatsapp/shared';

@Injectable()
export class ComplianceService {
  constructor(
    @InjectRepository(AuditLogEntity)
    private auditLogRepo: Repository<AuditLogEntity>,
  ) {}

  async logEvent(data: {
    eventType: AuditEventType;
    severity?: AuditSeverity;
    userId?: string;
    userName?: string;
    ipAddress?: string;
    userAgent?: string;
    description: string;
    entityType?: string;
    entityId?: string;
    changes?: Record<string, any>;
    metadata?: Record<string, any>;
  }): Promise<AuditLogEntity> {
    const auditLog = this.auditLogRepo.create({
      ...data,
      severity: data.severity || AuditSeverity.INFO,
    });
    return this.auditLogRepo.save(auditLog);
  }

  async getAuditLogs(
    page: number = 1,
    limit: number = 50,
    filters?: {
      eventType?: AuditEventType;
      userId?: string;
      startDate?: Date;
      endDate?: Date;
    },
  ) {
    const query = this.auditLogRepo.createQueryBuilder('log');

    if (filters?.eventType) {
      query.andWhere('log.eventType = :eventType', { eventType: filters.eventType });
    }

    if (filters?.userId) {
      query.andWhere('log.userId = :userId', { userId: filters.userId });
    }

    if (filters?.startDate && filters?.endDate) {
      query.andWhere('log.timestamp BETWEEN :startDate AND :endDate', {
        startDate: filters.startDate,
        endDate: filters.endDate,
      });
    }

    const [logs, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('log.timestamp', 'DESC')
      .getManyAndCount();

    return {
      data: logs,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async exportAuditLogs(filters?: {
    startDate?: Date;
    endDate?: Date;
    eventTypes?: AuditEventType[];
  }) {
    const query = this.auditLogRepo.createQueryBuilder('log');

    if (filters?.startDate && filters?.endDate) {
      query.where('log.timestamp BETWEEN :startDate AND :endDate', {
        startDate: filters.startDate,
        endDate: filters.endDate,
      });
    }

    if (filters?.eventTypes && filters.eventTypes.length > 0) {
      query.andWhere('log.eventType IN (:...eventTypes)', { eventTypes: filters.eventTypes });
    }

    const logs = await query.orderBy('log.timestamp', 'ASC').getMany();

    return {
      format: 'JSON',
      data: logs,
      generatedAt: new Date(),
    };
  }
}

