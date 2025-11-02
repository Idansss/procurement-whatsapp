import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IntegrationsService } from './integrations.service';
import { IntegrationsController } from './integrations.controller';
import { IntegrationEntity } from './entities/integration.entity';
import { SyncEventEntity } from './entities/sync-event.entity';

@Module({
  imports: [TypeOrmModule.forFeature([IntegrationEntity, SyncEventEntity])],
  controllers: [IntegrationsController],
  providers: [IntegrationsService],
  exports: [IntegrationsService],
})
export class IntegrationsModule {}

