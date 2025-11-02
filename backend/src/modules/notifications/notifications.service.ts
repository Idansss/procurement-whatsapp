import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import { NotificationEntity } from './entities/notification.entity';
import {
  NotificationType,
  NotificationChannel,
  NotificationPriority,
} from '@procurement-whatsapp/shared';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectRepository(NotificationEntity)
    private notificationRepo: Repository<NotificationEntity>,
    @InjectQueue('email') private emailQueue: Queue,
  ) {}

  async create(data: {
    userId: string;
    type: NotificationType;
    priority?: NotificationPriority;
    title: string;
    message: string;
    data?: Record<string, any>;
    channels: NotificationChannel[];
    actionUrl?: string;
  }): Promise<NotificationEntity> {
    const notification = this.notificationRepo.create({
      ...data,
      priority: data.priority || NotificationPriority.NORMAL,
    });

    const savedNotification = await this.notificationRepo.save(notification);

    // Process notification channels
    if (data.channels.includes(NotificationChannel.EMAIL)) {
      await this.emailQueue.add('send', {
        to: data.userId,
        subject: data.title,
        body: data.message,
        actionUrl: data.actionUrl,
      });
    }

    // TODO: Handle PUSH and SMS channels

    return savedNotification;
  }

  async findAllForUser(userId: string, page: number = 1, limit: number = 50) {
    const [notifications, total] = await this.notificationRepo.findAndCount({
      where: { userId },
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      data: notifications,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        unreadCount: await this.getUnreadCount(userId),
      },
    };
  }

  async getUnreadCount(userId: string): Promise<number> {
    return this.notificationRepo.count({
      where: { userId, readAt: null },
    });
  }

  async markAsRead(id: string, userId: string): Promise<void> {
    await this.notificationRepo.update(
      { id, userId },
      { readAt: new Date() },
    );
  }

  async markAllAsRead(userId: string): Promise<void> {
    await this.notificationRepo.update(
      { userId, readAt: null },
      { readAt: new Date() },
    );
  }
}

