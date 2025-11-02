import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';
import { MessageType, MessagePriority } from '@procurement-whatsapp/shared';
import { ChannelEntity } from './channel.entity';
import { MessageAttachmentEntity } from './message-attachment.entity';

@Entity('messages')
@Index(['channelId', 'createdAt'])
export class MessageEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  channelId: string;

  @ManyToOne(() => ChannelEntity, (channel) => channel.messages, {
    onDelete: 'CASCADE',
  })
  channel: ChannelEntity;

  @Column()
  senderId: string;

  @Column({
    type: 'enum',
    enum: MessageType,
    default: MessageType.TEXT,
  })
  type: MessageType;

  @Column({ type: 'text' })
  content: string;

  @Column({
    type: 'enum',
    enum: MessagePriority,
    default: MessagePriority.NORMAL,
  })
  priority: MessagePriority;

  @Column({ type: 'jsonb', nullable: true })
  metadata?: Record<string, any>;

  @Column({ type: 'simple-array', nullable: true })
  tags?: string[];

  @Column({ nullable: true })
  threadId?: string;

  @Column({ nullable: true })
  replyToId?: string;

  @OneToMany(() => MessageAttachmentEntity, (attachment) => attachment.message, {
    eager: true,
  })
  attachments: MessageAttachmentEntity[];

  @Column({ type: 'simple-array', default: [] })
  readBy: string[];

  @Column({ type: 'jsonb', default: [] })
  reactions: Array<{
    emoji: string;
    userId: string;
    createdAt: Date;
  }>;

  @Column({ type: 'timestamp', nullable: true })
  editedAt?: Date;

  @Column({ type: 'timestamp', nullable: true })
  deletedAt?: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

