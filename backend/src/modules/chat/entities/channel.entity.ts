import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { ChannelType } from '@procurement-whatsapp/shared';
import { MessageEntity } from './message.entity';

@Entity('channels')
export class ChannelEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({
    type: 'enum',
    enum: ChannelType,
  })
  type: ChannelType;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ default: false })
  isPrivate: boolean;

  @Column({ nullable: true })
  vendorId?: string;

  @Column({ nullable: true })
  projectId?: string;

  @Column({ type: 'simple-array' })
  members: string[];

  @Column()
  createdBy: string;

  @OneToMany(() => MessageEntity, (message) => message.channel)
  messages: MessageEntity[];

  @Column({ type: 'timestamp', nullable: true })
  lastMessageAt?: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

