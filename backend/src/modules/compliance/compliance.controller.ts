import {
  Controller,
  Get,
  Post,
  Query,
  Body,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ComplianceService } from './compliance.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PermissionsGuard } from '../../common/guards/permissions.guard';
import { RequirePermissions } from '../../common/decorators/permissions.decorator';
import { Permission, AuditEventType } from '@procurement-whatsapp/shared';

@ApiTags('Compliance')
@Controller('compliance')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@ApiBearerAuth()
export class ComplianceController {
  constructor(private readonly complianceService: ComplianceService) {}

  @Get('audit-logs')
  @RequirePermissions(Permission.AUDIT_LOG_READ)
  @ApiOperation({ summary: 'Get audit logs' })
  async getAuditLogs(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 50,
    @Query('eventType') eventType?: AuditEventType,
    @Query('userId') userId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return this.complianceService.getAuditLogs(page, limit, {
      eventType,
      userId,
      startDate: startDate ? new Date(startDate) : undefined,
      endDate: endDate ? new Date(endDate) : undefined,
    });
  }

  @Post('audit-logs/export')
  @RequirePermissions(Permission.AUDIT_LOG_EXPORT)
  @ApiOperation({ summary: 'Export audit logs' })
  async exportAuditLogs(
    @Body()
    body: {
      startDate?: string;
      endDate?: string;
      eventTypes?: AuditEventType[];
    },
  ) {
    return this.complianceService.exportAuditLogs({
      startDate: body.startDate ? new Date(body.startDate) : undefined,
      endDate: body.endDate ? new Date(body.endDate) : undefined,
      eventTypes: body.eventTypes,
    });
  }
}

