import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ChatService } from './chat.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { CreateChannelDto, CreateMessageDto } from '@procurement-whatsapp/shared';

@ApiTags('Chat')
@Controller('chat')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  // Channels
  @Post('channels')
  @ApiOperation({ summary: 'Create new channel' })
  async createChannel(
    @Body() createChannelDto: CreateChannelDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.chatService.createChannel(createChannelDto, userId);
  }

  @Get('channels')
  @ApiOperation({ summary: 'Get user channels' })
  async getChannels(@CurrentUser('id') userId: string) {
    return this.chatService.findAllChannels(userId);
  }

  @Get('channels/:id')
  @ApiOperation({ summary: 'Get channel by ID' })
  async getChannel(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.chatService.findChannelById(id, userId);
  }

  @Post('channels/:id/members')
  @ApiOperation({ summary: 'Add member to channel' })
  async addMember(
    @Param('id') channelId: string,
    @Body() body: { memberId: string },
    @CurrentUser('id') userId: string,
  ) {
    return this.chatService.addMemberToChannel(channelId, body.memberId, userId);
  }

  @Delete('channels/:id/members/:memberId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove member from channel' })
  async removeMember(
    @Param('id') channelId: string,
    @Param('memberId') memberId: string,
    @CurrentUser('id') userId: string,
  ) {
    await this.chatService.removeMemberFromChannel(channelId, memberId, userId);
  }

  // Messages
  @Post('messages')
  @ApiOperation({ summary: 'Send message (HTTP fallback)' })
  async sendMessage(
    @Body() createMessageDto: CreateMessageDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.chatService.createMessage(createMessageDto, userId);
  }

  @Get('channels/:id/messages')
  @ApiOperation({ summary: 'Get channel messages' })
  async getMessages(
    @Param('id') channelId: string,
    @CurrentUser('id') userId: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 50,
  ) {
    return this.chatService.findMessagesByChannel(channelId, userId, page, limit);
  }

  @Post('messages/:id/read')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Mark message as read' })
  async markAsRead(@Param('id') messageId: string, @CurrentUser('id') userId: string) {
    await this.chatService.markMessageAsRead(messageId, userId);
  }

  @Post('messages/:id/reactions')
  @ApiOperation({ summary: 'Add reaction to message' })
  async addReaction(
    @Param('id') messageId: string,
    @Body() body: { emoji: string },
    @CurrentUser('id') userId: string,
  ) {
    return this.chatService.addReaction(messageId, body.emoji, userId);
  }

  @Delete('messages/:id/reactions/:emoji')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove reaction from message' })
  async removeReaction(
    @Param('id') messageId: string,
    @Param('emoji') emoji: string,
    @CurrentUser('id') userId: string,
  ) {
    await this.chatService.removeReaction(messageId, emoji, userId);
  }

  @Delete('messages/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete message' })
  async deleteMessage(@Param('id') messageId: string, @CurrentUser('id') userId: string) {
    await this.chatService.deleteMessage(messageId, userId);
  }
}

