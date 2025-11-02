import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VendorsService } from './vendors.service';
import { VendorsController } from './vendors.controller';
import { VendorEntity } from './entities/vendor.entity';
import { ComplianceDocumentEntity } from './entities/compliance-document.entity';
import { VendorScorecardEntity } from './entities/vendor-scorecard.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      VendorEntity,
      ComplianceDocumentEntity,
      VendorScorecardEntity,
    ]),
  ],
  controllers: [VendorsController],
  providers: [VendorsService],
  exports: [VendorsService],
})
export class VendorsModule {}

