import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('notification_preferences')
export class NotificationPreferencesEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  userId: string;

  @Column({ type: 'jsonb', default: {} })
  channels: Record<string, string[]>;

  @Column({ type: 'jsonb', nullable: true })
  doNotDisturb?: {
    enabled: boolean;
    startTime?: string;
    endTime?: string;
  };

  @Column({ type: 'jsonb', nullable: true })
  emailDigest?: {
    enabled: boolean;
    frequency: 'DAILY' | 'WEEKLY';
    time?: string;
  };

  @Column({ type: 'jsonb', nullable: true })
  complianceDigest?: {
    enabled: boolean;
    frequency: 'DAILY' | 'WEEKLY' | 'MONTHLY';
  };

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

