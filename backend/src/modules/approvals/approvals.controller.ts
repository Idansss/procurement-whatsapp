import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ApprovalsService } from './approvals.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import {
  CreateApprovalDto,
  ApprovalDecisionDto,
  ApprovalStatus,
} from '@procurement-whatsapp/shared';

@ApiTags('Approvals')
@Controller('approvals')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ApprovalsController {
  constructor(private readonly approvalsService: ApprovalsService) {}

  @Post()
  @ApiOperation({ summary: 'Create new approval request' })
  async create(
    @Body() createApprovalDto: CreateApprovalDto,
    @CurrentUser('id') userId: string,
    @CurrentUser() user: any,
  ) {
    const userName = `${user.firstName} ${user.lastName}`;
    return this.approvalsService.create(createApprovalDto, userId, userName);
  }

  @Get()
  @ApiOperation({ summary: 'Get approvals' })
  async findAll(
    @CurrentUser('id') userId: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20,
    @Query('status') status?: ApprovalStatus,
  ) {
    return this.approvalsService.findAll(userId, page, limit, status);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get approval statistics' })
  async getStats(@CurrentUser('id') userId: string) {
    return this.approvalsService.getStats(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get approval by ID' })
  async findOne(@Param('id') id: string) {
    return this.approvalsService.findById(id);
  }

  @Post('decide')
  @ApiOperation({ summary: 'Make approval decision' })
  async decide(
    @Body() approvalDecisionDto: ApprovalDecisionDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.approvalsService.makeDecision(approvalDecisionDto, userId);
  }

  @Post(':id/cancel')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Cancel approval request' })
  async cancel(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.approvalsService.cancel(id, userId);
  }
}

