import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ChannelEntity } from './entities/channel.entity';
import { MessageEntity } from './entities/message.entity';
import { CreateChannelDto, CreateMessageDto } from '@procurement-whatsapp/shared';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(ChannelEntity)
    private channelRepo: Repository<ChannelEntity>,
    @InjectRepository(MessageEntity)
    private messageRepo: Repository<MessageEntity>,
  ) {}

  // Channels
  async createChannel(createChannelDto: CreateChannelDto, userId: string): Promise<ChannelEntity> {
    const channel = this.channelRepo.create({
      ...createChannelDto,
      members: [userId, ...(createChannelDto.members || [])],
      createdBy: userId,
    });
    return this.channelRepo.save(channel);
  }

  async findAllChannels(userId: string): Promise<ChannelEntity[]> {
    return this.channelRepo
      .createQueryBuilder('channel')
      .where(':userId = ANY(channel.members)', { userId })
      .orderBy('channel.lastMessageAt', 'DESC', 'NULLS LAST')
      .getMany();
  }

  async findChannelById(id: string, userId: string): Promise<ChannelEntity> {
    const channel = await this.channelRepo.findOne({ where: { id } });
    if (!channel) {
      throw new NotFoundException('Channel not found');
    }
    if (!channel.members.includes(userId)) {
      throw new ForbiddenException('You are not a member of this channel');
    }
    return channel;
  }

  async addMemberToChannel(channelId: string, memberId: string, userId: string): Promise<ChannelEntity> {
    const channel = await this.findChannelById(channelId, userId);
    if (!channel.members.includes(memberId)) {
      channel.members.push(memberId);
      await this.channelRepo.save(channel);
    }
    return channel;
  }

  async removeMemberFromChannel(channelId: string, memberId: string, userId: string): Promise<ChannelEntity> {
    const channel = await this.findChannelById(channelId, userId);
    channel.members = channel.members.filter((id) => id !== memberId);
    return this.channelRepo.save(channel);
  }

  // Messages
  async createMessage(createMessageDto: CreateMessageDto, userId: string): Promise<MessageEntity> {
    const channel = await this.findChannelById(createMessageDto.channelId, userId);

    const message = this.messageRepo.create({
      ...createMessageDto,
      senderId: userId,
      attachments: [], // Handle attachments separately via Files module
    });

    const savedMessage = await this.messageRepo.save(message);

    // Update channel's last message timestamp
    await this.channelRepo.update(channel.id, { lastMessageAt: new Date() });

    return savedMessage;
  }

  async findMessagesByChannel(
    channelId: string,
    userId: string,
    page: number = 1,
    limit: number = 50,
  ) {
    await this.findChannelById(channelId, userId);

    const [messages, total] = await this.messageRepo.findAndCount({
      where: { channelId, deletedAt: null },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      data: messages.reverse(), // Reverse to show oldest first
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async markMessageAsRead(messageId: string, userId: string): Promise<void> {
    const message = await this.messageRepo.findOne({ where: { id: messageId } });
    if (message && !message.readBy.includes(userId)) {
      message.readBy.push(userId);
      await this.messageRepo.save(message);
    }
  }

  async addReaction(messageId: string, emoji: string, userId: string): Promise<MessageEntity> {
    const message = await this.messageRepo.findOne({ where: { id: messageId } });
    if (!message) {
      throw new NotFoundException('Message not found');
    }

    const existingReaction = message.reactions.find(
      (r) => r.emoji === emoji && r.userId === userId,
    );

    if (!existingReaction) {
      message.reactions.push({
        emoji,
        userId,
        createdAt: new Date(),
      });
      await this.messageRepo.save(message);
    }

    return message;
  }

  async removeReaction(messageId: string, emoji: string, userId: string): Promise<MessageEntity> {
    const message = await this.messageRepo.findOne({ where: { id: messageId } });
    if (!message) {
      throw new NotFoundException('Message not found');
    }

    message.reactions = message.reactions.filter(
      (r) => !(r.emoji === emoji && r.userId === userId),
    );
    await this.messageRepo.save(message);

    return message;
  }

  async deleteMessage(messageId: string, userId: string): Promise<void> {
    const message = await this.messageRepo.findOne({ where: { id: messageId } });
    if (!message) {
      throw new NotFoundException('Message not found');
    }
    if (message.senderId !== userId) {
      throw new ForbiddenException('You can only delete your own messages');
    }

    message.deletedAt = new Date();
    await this.messageRepo.save(message);
  }
}

