'use client';

import { useState } from 'react';
import cls from './ChatList.module.scss';

// Моковые данные для демонстрации (в реальном проекте придут через props или API)
const MOCK_CHATS: any[] = [
  {
    id: '1',
    user: { id: 'u1', name: 'Алексей К.', avatar: 'AK', isVerified: true },
    lastMessage: 'Отправил ТЗ на ревью. Проверь хеш.',
    timestamp: '10:42',
    unreadCount: 0,
  },
  {
    id: '2',
    user: { id: 'u2', name: 'DevStudio Team', avatar: 'DS', isVerified: false },
    lastMessage: 'Иван: Когда деплой на прод?',
    timestamp: 'Вчера',
    unreadCount: 3,
  },
  {
    id: '3',
    user: { id: 'u3', name: 'Марина HR', avatar: 'M', isVerified: true },
    lastMessage: 'Мы готовы обсудить условия...',
    timestamp: 'Пн',
    unreadCount: 0,
  },
];

interface ChatListProps {
  activeChatId: string | null;
  onSelectChat: (id: string) => void;
}

export const ChatList = ({ activeChatId, onSelectChat }: ChatListProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Фильтрация чатов по поиску
  const filteredChats = MOCK_CHATS.filter((chat) =>
    chat.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={cls.container}>
      {/* Header */}
      <div className={cls.header}>
        <h1 className={cls.logo}>НЕЛЬЗЯГРАМ</h1>
        <button className={cls.settingsBtn} aria-label="Настройки">
          ⚙️
        </button>
      </div>

      {/* Search */}
      <div className={cls.searchWrapper}>
        <input
          type="text"
          placeholder="Поиск..."
          className={cls.searchInput}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* List */}
      <div className={cls.list}>
        {filteredChats.length > 0 ? (
          filteredChats.map((chat) => (
            <div
              key={chat.id}
              className={`${cls.chatItem} ${activeChatId === chat.id ? cls.active : ''}`}
              onClick={() => onSelectChat(chat.id)}
            >
              <div className={cls.avatar}>{chat.user.avatar}</div>
              
              <div className={cls.content}>
                <div className={cls.topRow}>
                  <span className={cls.name}>
                    {chat.user.name}
                    {chat.user.isVerified && (
                      <span className={cls.verifiedBadge} title="Верифицирован">✔</span>
                    )}
                  </span>
                  <span className={cls.time}>{chat.timestamp}</span>
                </div>
                
                <div className={cls.bottomRow}>
                  <p className={cls.message}>{chat.lastMessage}</p>
                  {chat.unreadCount > 0 && (
                    <span className={cls.badge}>{chat.unreadCount}</span>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className={cls.emptyState}>Чаты не найдены</div>
        )}
      </div>
    </div>
  );
};