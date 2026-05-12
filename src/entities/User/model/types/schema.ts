import { Brand } from '@/shared/types/utils';

export type TUserType = 'private' | 'channel' | 'bot';
declare const userSym: unique symbol;
export type TUserId = Brand<string, typeof userSym>;

export type TUser = {
    id: TUserId;
    name: string;
    avatarUrl?: string;

    type: TUserType;

    isVerified?: boolean;

    username?: string;
    status?: 'online' | 'offline' | 'recently';
};
