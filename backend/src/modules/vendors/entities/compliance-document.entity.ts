import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ComplianceDocumentType } from '@procurement-whatsapp/shared';
import { VendorEntity } from './vendor.entity';

@Entity('compliance_documents')
export class ComplianceDocumentEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  vendorId: string;

  @ManyToOne(() => VendorEntity, (vendor) => vendor.complianceDocuments, {
    onDelete: 'CASCADE',
  })
  vendor: VendorEntity;

  @Column({
    type: 'enum',
    enum: ComplianceDocumentType,
  })
  type: ComplianceDocumentType;

  @Column()
  documentName: string;

  @Column()
  fileUrl: string;

  @Column({ type: 'timestamp', nullable: true })
  expiryDate?: Date;

  @Column({ type: 'timestamp', nullable: true })
  verifiedAt?: Date;

  @Column({ nullable: true })
  verifiedBy?: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

