import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bull';
import { FilesService } from './files.service';
import { FilesController } from './files.controller';
import { FileEntity } from './entities/file.entity';
import { FileScanProcessor } from './processors/file-scan.processor';

@Module({
  imports: [
    TypeOrmModule.forFeature([FileEntity]),
    BullModule.registerQueue({
      name: 'file-scan',
    }),
  ],
  controllers: [FilesController],
  providers: [FilesService, FileScanProcessor],
  exports: [FilesService],
})
export class FilesModule {}

