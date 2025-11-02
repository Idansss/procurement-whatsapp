import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { VendorsService } from './vendors.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PermissionsGuard } from '../../common/guards/permissions.guard';
import { RequirePermissions } from '../../common/decorators/permissions.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Permission, CreateVendorDto, UpdateVendorDto, VendorStatus } from '@procurement-whatsapp/shared';

@ApiTags('Vendors')
@Controller('vendors')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@ApiBearerAuth()
export class VendorsController {
  constructor(private readonly vendorsService: VendorsService) {}

  @Post()
  @RequirePermissions(Permission.VENDOR_CREATE)
  @ApiOperation({ summary: 'Create new vendor' })
  async create(@Body() createVendorDto: CreateVendorDto, @CurrentUser('id') userId: string) {
    return this.vendorsService.create(createVendorDto, userId);
  }

  @Get()
  @RequirePermissions(Permission.VENDOR_READ)
  @ApiOperation({ summary: 'Get all vendors' })
  async findAll(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20,
    @Query('status') status?: VendorStatus,
  ) {
    return this.vendorsService.findAll(page, limit, status);
  }

  @Get(':id')
  @RequirePermissions(Permission.VENDOR_READ)
  @ApiOperation({ summary: 'Get vendor by ID' })
  async findOne(@Param('id') id: string) {
    return this.vendorsService.findById(id);
  }

  @Put(':id')
  @RequirePermissions(Permission.VENDOR_UPDATE)
  @ApiOperation({ summary: 'Update vendor' })
  async update(@Param('id') id: string, @Body() updateVendorDto: UpdateVendorDto) {
    return this.vendorsService.update(id, updateVendorDto);
  }

  @Post(':id/approve')
  @RequirePermissions(Permission.VENDOR_APPROVE)
  @ApiOperation({ summary: 'Approve vendor' })
  async approve(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.vendorsService.approve(id, userId);
  }

  @Delete(':id')
  @RequirePermissions(Permission.VENDOR_DELETE)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete vendor' })
  async remove(@Param('id') id: string) {
    await this.vendorsService.delete(id);
  }
}

