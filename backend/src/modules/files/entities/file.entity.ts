import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('files')
@Index(['uploadedBy', 'createdAt'])
export class FileEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  fileName: string;

  @Column()
  originalName: string;

  @Column({ type: 'bigint' })
  fileSize: number;

  @Column()
  mimeType: string;

  @Column()
  storageKey: string; // S3 key or storage path

  @Column()
  url: string;

  @Column({ nullable: true })
  thumbnailUrl?: string;

  @Column({
    type: 'enum',
    enum: ['PENDING', 'CLEAN', 'INFECTED', 'FAILED'],
    default: 'PENDING',
  })
  scanStatus: 'PENDING' | 'CLEAN' | 'INFECTED' | 'FAILED';

  @Column({ nullable: true })
  scanResult?: string;

  @Column()
  uploadedBy: string;

  @Column({ nullable: true })
  relatedEntity?: string; // 'message', 'vendor', 'approval', etc.

  @Column({ nullable: true })
  relatedEntityId?: string;

  @Column({ type: 'simple-array', nullable: true })
  tags?: string[];

  @Column({ type: 'jsonb', nullable: true })
  metadata?: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

