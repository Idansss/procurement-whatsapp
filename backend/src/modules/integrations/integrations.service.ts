import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IntegrationEntity } from './entities/integration.entity';
import { CreateIntegrationDto, IntegrationStatus } from '@procurement-whatsapp/shared';

@Injectable()
export class IntegrationsService {
  constructor(
    @InjectRepository(IntegrationEntity)
    private integrationRepo: Repository<IntegrationEntity>,
  ) {}

  async create(
    createIntegrationDto: CreateIntegrationDto,
    userId: string,
    organizationId: string,
  ): Promise<IntegrationEntity> {
    const integration = this.integrationRepo.create({
      ...createIntegrationDto,
      organizationId,
      createdBy: userId,
      status: IntegrationStatus.CONFIGURING,
    });

    return this.integrationRepo.save(integration);
  }

  async findAll(organizationId: string) {
    return this.integrationRepo.find({
      where: { organizationId },
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<IntegrationEntity> {
    const integration = await this.integrationRepo.findOne({ where: { id } });
    if (!integration) {
      throw new NotFoundException('Integration not found');
    }
    return integration;
  }

  async updateStatus(id: string, status: IntegrationStatus): Promise<IntegrationEntity> {
    const integration = await this.findById(id);
    integration.status = status;
    return this.integrationRepo.save(integration);
  }

  async delete(id: string): Promise<void> {
    const integration = await this.findById(id);
    await this.integrationRepo.remove(integration);
  }
}

