import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import * as AWS from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';
import { FileEntity } from './entities/file.entity';

@Injectable()
export class FilesService {
  private s3: AWS.S3;

  constructor(
    @InjectRepository(FileEntity)
    private fileRepo: Repository<FileEntity>,
    private configService: ConfigService,
    @InjectQueue('file-scan') private fileScanQueue: Queue,
  ) {
    // Initialize S3 or MinIO
    this.s3 = new AWS.S3({
      endpoint: this.configService.get('STORAGE_ENDPOINT'),
      accessKeyId: this.configService.get('STORAGE_ACCESS_KEY'),
      secretAccessKey: this.configService.get('STORAGE_SECRET_KEY'),
      s3ForcePathStyle: true,
      signatureVersion: 'v4',
    });
  }

  async upload(
    file: Express.Multer.File,
    userId: string,
    options?: {
      relatedEntity?: string;
      relatedEntityId?: string;
      tags?: string[];
    },
  ): Promise<FileEntity> {
    const fileKey = `${uuidv4()}-${file.originalname}`;
    const bucket = this.configService.get('STORAGE_BUCKET') || 'procurement-files';

    // Upload to S3/MinIO
    await this.s3
      .upload({
        Bucket: bucket,
        Key: fileKey,
        Body: file.buffer,
        ContentType: file.mimetype,
        ACL: 'private',
      })
      .promise();

    const fileUrl = `${this.configService.get('STORAGE_ENDPOINT')}/${bucket}/${fileKey}`;

    // Save to database
    const fileEntity = this.fileRepo.create({
      fileName: fileKey,
      originalName: file.originalname,
      fileSize: file.size,
      mimeType: file.mimetype,
      storageKey: fileKey,
      url: fileUrl,
      uploadedBy: userId,
      relatedEntity: options?.relatedEntity,
      relatedEntityId: options?.relatedEntityId,
      tags: options?.tags,
      scanStatus: 'PENDING',
    });

    const savedFile = await this.fileRepo.save(fileEntity);

    // Queue for virus scanning
    await this.fileScanQueue.add('scan', {
      fileId: savedFile.id,
      storageKey: fileKey,
    });

    return savedFile;
  }

  async findAll(userId: string, page: number = 1, limit: number = 20) {
    const [files, total] = await this.fileRepo.findAndCount({
      where: { uploadedBy: userId },
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      data: files,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findById(id: string): Promise<FileEntity> {
    const file = await this.fileRepo.findOne({ where: { id } });
    if (!file) {
      throw new NotFoundException('File not found');
    }
    return file;
  }

  async getDownloadUrl(id: string): Promise<string> {
    const file = await this.findById(id);
    const bucket = this.configService.get('STORAGE_BUCKET') || 'procurement-files';

    // Generate presigned URL valid for 1 hour
    const url = this.s3.getSignedUrl('getObject', {
      Bucket: bucket,
      Key: file.storageKey,
      Expires: 3600,
    });

    return url;
  }

  async delete(id: string, userId: string): Promise<void> {
    const file = await this.findById(id);

    // Delete from S3/MinIO
    const bucket = this.configService.get('STORAGE_BUCKET') || 'procurement-files';
    await this.s3
      .deleteObject({
        Bucket: bucket,
        Key: file.storageKey,
      })
      .promise();

    // Delete from database
    await this.fileRepo.remove(file);
  }

  async updateScanStatus(
    fileId: string,
    status: 'CLEAN' | 'INFECTED' | 'FAILED',
    result?: string,
  ): Promise<void> {
    await this.fileRepo.update(fileId, {
      scanStatus: status,
      scanResult: result,
    });
  }
}

