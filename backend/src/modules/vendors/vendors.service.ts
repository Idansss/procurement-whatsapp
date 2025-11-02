import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VendorEntity } from './entities/vendor.entity';
import { CreateVendorDto, UpdateVendorDto, VendorStatus } from '@procurement-whatsapp/shared';

@Injectable()
export class VendorsService {
  constructor(
    @InjectRepository(VendorEntity)
    private vendorRepo: Repository<VendorEntity>,
  ) {}

  async create(createVendorDto: CreateVendorDto, userId: string): Promise<VendorEntity> {
    const vendor = this.vendorRepo.create({
      ...createVendorDto,
      createdBy: userId,
    });
    return this.vendorRepo.save(vendor);
  }

  async findAll(page: number = 1, limit: number = 20, status?: VendorStatus) {
    const query = this.vendorRepo.createQueryBuilder('vendor');

    if (status) {
      query.where('vendor.status = :status', { status });
    }

    const [vendors, total] = await query
      .leftJoinAndSelect('vendor.scorecard', 'scorecard')
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('vendor.createdAt', 'DESC')
      .getManyAndCount();

    return {
      data: vendors,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findById(id: string): Promise<VendorEntity> {
    const vendor = await this.vendorRepo.findOne({
      where: { id },
      relations: ['complianceDocuments', 'scorecard'],
    });
    if (!vendor) {
      throw new NotFoundException('Vendor not found');
    }
    return vendor;
  }

  async update(id: string, updateVendorDto: UpdateVendorDto): Promise<VendorEntity> {
    const vendor = await this.findById(id);
    Object.assign(vendor, updateVendorDto);
    return this.vendorRepo.save(vendor);
  }

  async approve(id: string, userId: string): Promise<VendorEntity> {
    const vendor = await this.findById(id);
    vendor.status = VendorStatus.ACTIVE;
    vendor.approvedBy = userId;
    vendor.approvedAt = new Date();
    return this.vendorRepo.save(vendor);
  }

  async delete(id: string): Promise<void> {
    const vendor = await this.findById(id);
    await this.vendorRepo.remove(vendor);
  }
}

