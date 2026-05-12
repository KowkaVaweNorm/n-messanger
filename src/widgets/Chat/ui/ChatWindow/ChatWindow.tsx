'use client';

import { HStack, VStack } from '@/shared/ui/Stack';
import { MessageList } from '../MessageList/MessageList';
import cls from './ChatWindow.module.scss';

export const ChatWindow = () => {
    return (
        <VStack as="main" className={cls.mainChat} max>
            <header className={cls.chatHeader}>
                <div className={cls.headerUser}>
                    <div className={cls.avatarSmall}>AK</div>
                    <div>
                        <h3 className={cls.headerName}>
                            Алексей К. <span className={cls.verifiedBadge}>✔</span>
                        </h3>
                        <span className={cls.statusOnline}>В сети • ID: #88392-A</span>
                    </div>
                </div>
                <div className={cls.securityBadge}>🔒 E2E</div>
            </header>
            <MessageList />
            <HStack className={cls.inputArea} max>
                <button className={cls.attachBtn}>📎</button>
                <textarea
                    className={cls.messageInput}
                    placeholder="Напишите сообщение... (история неизменна)"
                    rows={1}
                />
                <button className={cls.sendBtn}>➤</button>
            </HStack>
        </VStack>
    );
};
