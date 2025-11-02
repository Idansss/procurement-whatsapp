import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ComplianceService } from './compliance.service';
import { ComplianceController } from './compliance.controller';
import { AuditLogEntity } from './entities/audit-log.entity';
import { RetentionPolicyEntity } from './entities/retention-policy.entity';
import { LegalHoldEntity } from './entities/legal-hold.entity';
import { PolicyRuleEntity } from './entities/policy-rule.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AuditLogEntity,
      RetentionPolicyEntity,
      LegalHoldEntity,
      PolicyRuleEntity,
    ]),
  ],
  controllers: [ComplianceController],
  providers: [ComplianceService],
  exports: [ComplianceService],
})
export class ComplianceModule {}

