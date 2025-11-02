import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('policy_rules')
export class PolicyRuleEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({
    type: 'enum',
    enum: ['SPEND_THRESHOLD', 'VENDOR_APPROVAL', 'SEGREGATION_OF_DUTIES', 'DATA_CLASSIFICATION'],
  })
  ruleType: 'SPEND_THRESHOLD' | 'VENDOR_APPROVAL' | 'SEGREGATION_OF_DUTIES' | 'DATA_CLASSIFICATION';

  @Column({ type: 'jsonb' })
  conditions: Record<string, any>;

  @Column({ type: 'jsonb' })
  actions: Array<{
    type: 'REQUIRE_APPROVAL' | 'BLOCK' | 'NOTIFY' | 'LOG';
    parameters?: Record<string, any>;
  }>;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

