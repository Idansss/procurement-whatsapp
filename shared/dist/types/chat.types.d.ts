export declare enum ChannelType {
    TEAM = "TEAM",
    VENDOR = "VENDOR",
    PROJECT = "PROJECT",
    DIRECT = "DIRECT"
}
export declare enum MessageType {
    TEXT = "TEXT",
    FILE = "FILE",
    SYSTEM = "SYSTEM",
    APPROVAL_REQUEST = "APPROVAL_REQUEST",
    APPROVAL_RESPONSE = "APPROVAL_RESPONSE"
}
export declare enum MessagePriority {
    LOW = "LOW",
    NORMAL = "NORMAL",
    HIGH = "HIGH",
    URGENT = "URGENT"
}
export interface Channel {
    id: string;
    name: string;
    type: ChannelType;
    description?: string;
    isPrivate: boolean;
    vendorId?: string;
    projectId?: string;
    members: string[];
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
    lastMessageAt?: Date;
}
export interface Message {
    id: string;
    channelId: string;
    senderId: string;
    type: MessageType;
    content: string;
    priority: MessagePriority;
    metadata?: Record<string, any>;
    tags?: string[];
    threadId?: string;
    replyToId?: string;
    attachments?: MessageAttachment[];
    readBy: string[];
    reactions?: MessageReaction[];
    editedAt?: Date;
    deletedAt?: Date;
    createdAt: Date;
}
export interface MessageAttachment {
    id: string;
    fileName: string;
    fileSize: number;
    mimeType: string;
    url: string;
    thumbnailUrl?: string;
    scanStatus: 'PENDING' | 'CLEAN' | 'INFECTED' | 'FAILED';
    scanResult?: string;
}
export interface MessageReaction {
    emoji: string;
    userId: string;
    createdAt: Date;
}
export interface CreateChannelDto {
    name: string;
    type: ChannelType;
    description?: string;
    isPrivate: boolean;
    vendorId?: string;
    projectId?: string;
    members?: string[];
}
export interface CreateMessageDto {
    channelId: string;
    content: string;
    type?: MessageType;
    priority?: MessagePriority;
    tags?: string[];
    threadId?: string;
    replyToId?: string;
    attachments?: File[];
}
export interface TypingIndicator {
    channelId: string;
    userId: string;
    userName: string;
}
//# sourceMappingURL=chat.types.d.ts.map