import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UseGuards } from '@nestjs/common';
import { ChatService } from './chat.service';

@WebSocketGateway({
  cors: {
    origin: process.env.WS_CORS_ORIGINS?.split(',') || ['http://localhost:3001'],
    credentials: true,
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private userSockets: Map<string, string> = new Map(); // userId -> socketId

  constructor(private chatService: ChatService) {}

  handleConnection(client: Socket) {
    const userId = client.handshake.auth.userId;
    if (userId) {
      this.userSockets.set(userId, client.id);
      console.log(`User ${userId} connected with socket ${client.id}`);
    }
  }

  handleDisconnect(client: Socket) {
    const userId = Array.from(this.userSockets.entries()).find(
      ([, socketId]) => socketId === client.id,
    )?.[0];
    if (userId) {
      this.userSockets.delete(userId);
      console.log(`User ${userId} disconnected`);
    }
  }

  @SubscribeMessage('join-channel')
  async handleJoinChannel(
    @MessageBody() data: { channelId: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.join(`channel:${data.channelId}`);
    return { event: 'joined-channel', data: { channelId: data.channelId } };
  }

  @SubscribeMessage('leave-channel')
  async handleLeaveChannel(
    @MessageBody() data: { channelId: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.leave(`channel:${data.channelId}`);
    return { event: 'left-channel', data: { channelId: data.channelId } };
  }

  @SubscribeMessage('send-message')
  async handleMessage(
    @MessageBody() data: { channelId: string; content: string; userId: string },
    @ConnectedSocket() client: Socket,
  ) {
    try {
      const message = await this.chatService.createMessage(
        {
          channelId: data.channelId,
          content: data.content,
        },
        data.userId,
      );

      // Broadcast to all members in the channel
      this.server.to(`channel:${data.channelId}`).emit('new-message', message);

      return { event: 'message-sent', data: message };
    } catch (error) {
      return { event: 'error', data: { message: error.message } };
    }
  }

  @SubscribeMessage('typing')
  handleTyping(
    @MessageBody() data: { channelId: string; userId: string; userName: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.to(`channel:${data.channelId}`).emit('user-typing', {
      channelId: data.channelId,
      userId: data.userId,
      userName: data.userName,
    });
  }

  @SubscribeMessage('stop-typing')
  handleStopTyping(
    @MessageBody() data: { channelId: string; userId: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.to(`channel:${data.channelId}`).emit('user-stopped-typing', {
      channelId: data.channelId,
      userId: data.userId,
    });
  }

  // Server-side methods for notifications
  notifyNewMessage(channelId: string, message: any) {
    this.server.to(`channel:${channelId}`).emit('new-message', message);
  }

  notifyMemberAdded(channelId: string, memberId: string) {
    this.server.to(`channel:${channelId}`).emit('member-added', { channelId, memberId });
  }

  notifyMemberRemoved(channelId: string, memberId: string) {
    this.server.to(`channel:${channelId}`).emit('member-removed', { channelId, memberId });
  }
}

