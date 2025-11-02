import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { IntegrationsService } from './integrations.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PermissionsGuard } from '../../common/guards/permissions.guard';
import { RequirePermissions } from '../../common/decorators/permissions.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Permission, CreateIntegrationDto } from '@procurement-whatsapp/shared';

@ApiTags('Integrations')
@Controller('integrations')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@ApiBearerAuth()
export class IntegrationsController {
  constructor(private readonly integrationsService: IntegrationsService) {}

  @Post()
  @RequirePermissions(Permission.INTEGRATION_CREATE)
  @ApiOperation({ summary: 'Create new integration' })
  async create(
    @Body() createIntegrationDto: CreateIntegrationDto,
    @CurrentUser('id') userId: string,
    @CurrentUser() user: any,
  ) {
    const organizationId = user.organization || 'default';
    return this.integrationsService.create(createIntegrationDto, userId, organizationId);
  }

  @Get()
  @RequirePermissions(Permission.INTEGRATION_READ)
  @ApiOperation({ summary: 'Get all integrations' })
  async findAll(@CurrentUser() user: any) {
    const organizationId = user.organization || 'default';
    return this.integrationsService.findAll(organizationId);
  }

  @Get(':id')
  @RequirePermissions(Permission.INTEGRATION_READ)
  @ApiOperation({ summary: 'Get integration by ID' })
  async findOne(@Param('id') id: string) {
    return this.integrationsService.findById(id);
  }

  @Delete(':id')
  @RequirePermissions(Permission.INTEGRATION_DELETE)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete integration' })
  async remove(@Param('id') id: string) {
    await this.integrationsService.delete(id);
  }
}

