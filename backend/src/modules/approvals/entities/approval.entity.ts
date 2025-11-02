import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';
import { ApprovalStatus, ApprovalType, ApprovalChainStep } from '@procurement-whatsapp/shared';

@Entity('approvals')
@Index(['status', 'createdAt'])
export class ApprovalEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: ApprovalType,
  })
  type: ApprovalType;

  @Column()
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column()
  requesterId: string;

  @Column({ nullable: true })
  requesterName?: string;

  @Column({
    type: 'enum',
    enum: ApprovalStatus,
    default: ApprovalStatus.PENDING,
  })
  status: ApprovalStatus;

  @Column({ default: 0 })
  currentStep: number;

  @Column({ type: 'jsonb' })
  chain: ApprovalChainStep[];

  @Column({ nullable: true })
  relatedEntityId?: string;

  @Column({ nullable: true })
  relatedEntityType?: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
  amount?: number;

  @Column({ nullable: true })
  currency?: string;

  @Column({ type: 'jsonb', nullable: true })
  metadata?: Record<string, any>;

  @Column({ type: 'simple-array', nullable: true })
  attachments?: string[];

  @Column({ type: 'timestamp', nullable: true })
  dueDate?: Date;

  @Column({ type: 'timestamp', nullable: true })
  completedAt?: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

