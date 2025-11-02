import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { VendorStatus } from '@procurement-whatsapp/shared';
import { ComplianceDocumentEntity } from './compliance-document.entity';
import { VendorScorecardEntity } from './vendor-scorecard.entity';

@Entity('vendors')
export class VendorEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  legalName: string;

  @Column({
    type: 'enum',
    enum: VendorStatus,
    default: VendorStatus.PENDING_APPROVAL,
  })
  status: VendorStatus;

  @Column()
  email: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  website?: string;

  @Column({ type: 'jsonb', nullable: true })
  address?: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };

  @Column({ type: 'simple-array', nullable: true })
  category?: string[];

  @Column({ nullable: true })
  taxId?: string;

  @OneToMany(() => ComplianceDocumentEntity, (doc) => doc.vendor, { eager: true })
  complianceDocuments: ComplianceDocumentEntity[];

  @OneToOne(() => VendorScorecardEntity, (scorecard) => scorecard.vendor, { eager: true })
  @JoinColumn()
  scorecard?: VendorScorecardEntity;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @Column({ type: 'simple-array', nullable: true })
  tags?: string[];

  @Column()
  createdBy: string;

  @Column({ nullable: true })
  approvedBy?: string;

  @Column({ type: 'timestamp', nullable: true })
  approvedAt?: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

