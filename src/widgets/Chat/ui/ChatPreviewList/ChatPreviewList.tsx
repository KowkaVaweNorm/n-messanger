'use client';

import { ChatPreview } from '@/entities/Chat';
import cls from './ChatPreviewList.module.scss';
import { useActiveChatStore } from '../../model/stores/useActiveChatStore';

const CHATS = [
    {
        id: '1',
        name: 'Алексей К.',
        handle: '@alex_backend',
        avatar: 'AK',
        lastMessage: 'Отправил ТЗ на ревью. Проверь хеш.',
        time: '10:42',
        unread: 0,
        isActive: true,
        isTyping: false,
    },
    {
        id: '2',
        name: 'DevStudio Team',
        handle: '#general',
        avatar: 'DS',
        lastMessage: 'Иван: Когда деплой на прод?',
        time: 'Вчера',
        unread: 3,
        isActive: false,
        isTyping: true,
    },
    {
        id: '3',
        name: 'Марина HR',
        handle: '@marina_hr',
        avatar: 'M',
        lastMessage: 'Мы готовы обсудить условия...',
        time: 'Пн',
        unread: 0,
        isActive: false,
        isTyping: false,
    },
];

export const ChatPreviewList = () => {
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
                        name={chat.name}
                        lastMessageStatus="READ"
                        isActive={chat.id === activeChatId}
                        isIndicate={chat.isActive}
                        lastMessageDate={chat.time}
                        lastMessage={chat.lastMessage}
                        key={chat.id}
                        isTyping={chat.isTyping}
                        onClick={() => {
                            setActiveChat(chat.id);
                        }}
                    />
                ))}
            </div>
        </aside>
    );
};
