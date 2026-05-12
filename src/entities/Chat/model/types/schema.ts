import { TUserId, TUser } from '@/entities/User';
import { Brand } from '@/shared/types/utils';

declare const chatSym: unique symbol;
export type TChatId = Brand<string, typeof chatSym>;

export type TChat = {
    id: TChatId;
    user: TUser;
    lastMessage: TMessage;
};

export interface MessageContent {
    text?: string;
}
export type TMessageStatus = 'PENDING' | 'SENT' | 'DELIVERED' | 'READ' | 'FAILED' | 'CONFIRMED';

declare const messageSym: unique symbol;
export type TMessageId = Brand<string, typeof messageSym>;

export type TMessage = {
    id: TMessageId;
    chatId: string;
    sender: TUserId;
    content: MessageContent;
    createdAt: string;
    editedAt?: string;
    status: TMessageStatus;
};
