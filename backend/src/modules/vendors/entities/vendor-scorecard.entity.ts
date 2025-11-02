import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  UpdateDateColumn,
} from 'typeorm';
import { VendorEntity } from './vendor.entity';

@Entity('vendor_scorecards')
export class VendorScorecardEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  vendorId: string;

  @OneToOne(() => VendorEntity, (vendor) => vendor.scorecard)
  vendor: VendorEntity;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 })
  qualityScore: number;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 })
  deliveryScore: number;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 })
  complianceScore: number;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 })
  communicationScore: number;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 })
  overallScore: number;

  @UpdateDateColumn()
  lastUpdated: Date;
}

