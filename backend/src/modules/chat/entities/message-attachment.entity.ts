import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { MessageEntity } from './message.entity';

@Entity('message_attachments')
export class MessageAttachmentEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  messageId: string;

  @ManyToOne(() => MessageEntity, (message) => message.attachments, {
    onDelete: 'CASCADE',
  })
  message: MessageEntity;

  @Column()
  fileName: string;

  @Column({ type: 'bigint' })
  fileSize: number;

  @Column()
  mimeType: string;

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

  @CreateDateColumn()
  createdAt: Date;
}

