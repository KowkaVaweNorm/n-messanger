'use client';

import { ChatPreview } from '@/entities/Chat';
import cls from './ChatList.module.scss';
import { useActiveChatStore } from '../../model/stores/useActiveChatStore';
import { TChat, TMessageStatus } from '@/entities/Chat/model/types/schema';


export const CHATS: TChat[] = [
    {
        id: 'chat_1' as any,
        user: {
            id: 'user_alex' as any,
            name: 'Алексей К.',
            avatarUrl: 'https://ui-avatars.com/api/?name=Alexey+K&background=random',
            type: 'private',
            isVerified: true,
        },
        lastMessage: {
            id: 'msg_1' as any,
            chatId: 'chat_1' as any,
            sender: 'user_alex' as any,
            content: {
                text: 'Отправил ТЗ на ревью. Проверь хеш.',
            },
            createdAt: '2026-05-09T14:30:00.000Z',
            status: 'READ' as TMessageStatus,
        },
    },
    {
        id: 'chat_2' as any,
        user: {
            id: 'chan_dev' as any,
            name: 'devStudio Team',
            avatarUrl: 'https://ui-avatars.com/api/?name=Dev+Studio',
            type: 'channel',
            isVerified: true,
        },
        lastMessage: {
            id: 'msg_2' as any,
            chatId: 'chat_2' as any,
            sender: 'user_ivan' as any,
            content: {
                text: 'Иван: Когда деплой на прод?',
            },
            createdAt: '2026-05-11T14:30:00.000Z',
            status: 'DELIVERED' as TMessageStatus,
        },
    },
    {
        id: 'chat_3' as any,
        user: {
            id: 'user_marina' as any,
            name: 'Марина HR',
            avatarUrl: 'https://ui-avatars.com/api/?name=Marina+HR',
            type: 'private',
            isVerified: false,
        },
        lastMessage: {
            id: 'msg_3' as any,
            chatId: 'chat_3' as any,
            sender: 'user_marina' as any,
            content: {
                text: 'Мы готовы обсудить условия...',
            },
            createdAt: '2026-05-12T14:25:00.000Z',
            status: 'CONFIRMED' as TMessageStatus,
        },
    },
];

export const ChatList = () => {
    const { activeChatId, setActiveChat } = useActiveChatStore();

    return (
        <aside className={cls.chat_list}>
            <div className={cls.header}>
                <div className={cls.logo}>НЕЛЬЗЯГРАМ</div>
                <button className={cls.iconBtn}>⚙️</button>
            </div>

            <div className={cls.searchBlock}>
                <input type="text" placeholder="Поиск по архиву..." className={cls.searchInput} />
            </div>

            <div className={cls.chatList}>
                {CHATS.map(chat => (
                    <ChatPreview
                        name={chat.user.name}
                        lastMessageStatus="READ"
                        isActive={chat.id === activeChatId}
                        isIndicate={chat.user.status === 'online'}
                        lastMessageDate={chat.lastMessage.createdAt}
                        lastMessage={chat.lastMessage.content.text}
                        key={chat.id}
                        isTyping={false}
                        onClick={() => {
                            setActiveChat(chat.id);
                        }}
                        img={chat.user.avatarUrl}
                    />
                ))}
            </div>
        </aside>
    );
};
