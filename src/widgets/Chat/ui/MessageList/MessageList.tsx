'use client';
import { MessageBubble } from '@/entities/Chat';
import cls from './MessageList.module.scss';
import { useElementWidth } from '../../model/hooks/useElementWidth';
import { useMemo } from 'react';
import { calculateBubbleWidth } from '@/entities/Chat';
import { useActiveChatStore } from '../../model/stores/useActiveChatStore';

const MESSAGES = [
    {
        id: 1,
        senderId: 2, // Алексей
        text: 'Привет. Я посмотрел твой код для модуля авторизации. Есть вопросы по безопасности токенов.',
        time: '10:30',
        isAgreement: false,
    },
    {
        id: 2,
        senderId: 1, // Me
        text: 'Привет, Алексей. Токены хранятся в HttpOnly куках, доступ из JS закрыт. Вот хеш коммита для проверки.',
        time: '10:35',
        isAgreement: false,
        status: 'read',
    },
    {
        id: 3,
        senderId: 2, // Алексей
        text: 'Договорились: Бэкенд фиксится до 18:00. Фронт интегрирует утром.',
        time: '10:40',
        isAgreement: true, // ФИШКА НЕЛЬЗЯГРАМА
        confirmedBy: 2,
    },
    {
        id: 4,
        senderId: 2, // Алексей
        text: 'Отправил ТЗ на ревью. Проверь хеш.',
        time: '10:42',
        isAgreement: false,
        hasThread: true,
        threadCount: 3,
    },
    {
        id: 5,
        senderId: 1, // Me
        text: 'Хеш принял.516516151616186816818651168761 Интеграцию начну сразу после деплоя бэкенда.',
        time: '10:45',
        isAgreement: false,
        status: 'read',
    },
    {
        id: 6,
        senderId: 2, // Алексей
        text: 'Договорились: Деплой в 18:30. Тестирование до 19:30.',
        time: '10:48',
        isAgreement: true,
        confirmedBy: 2,
    },
    {
        id: 7,
        senderId: 1, // Me
        text: 'Нашел баг в редиректе после логина. Скриншот в аттаче.',
        time: '11:15',
        isAgreement: false,
        hasThread: true,
        threadCount: 2,
    },
    {
        id: 8,
        senderId: 2, // Алексей
        text: 'Это не баг, а фича роутинга. Проверь конфиг Vite.',
        time: '11:20',
        isAgreement: false,
        status: 'read',
    },
    {
        id: 9,
        senderId: 1, // Me
        text: 'Точно, забыл про base path. Исправил локально.',
        time: '11:25',
        isAgreement: false,
        status: 'sent',
    },
    {
        id: 10,
        senderId: 2, // Алексей
        text: 'Договорились: Пуш в мастер после фикса. Релиз завтра в 10:00.',
        time: '11:30',
        isAgreement: true,
        confirmedBy: 1,
    },
    {
        id: 11,
        senderId: 2, // Алексей
        text: 'Коллеги из QA просят обновить Swagger документацию.',
        time: '14:00',
        isAgreement: false,
        hasThread: true,
        threadCount: 5,
    },
    {
        id: 12,
        senderId: 1, // Me
        text: 'Обновлю вместе с типами для фронтенда.',
        time: '14:10',
        isAgreement: false,
        status: 'read',
    },
];



export const MessageList = () => {
    const { ref: containerRef, width: containerWidth } = useElementWidth();
    const { activeChatId } = useActiveChatStore();

    // Вычисляем ширины всех пузырей здесь, один раз на рендер
    const bubblesData = useMemo(() => {
        if (containerWidth === 0) return [];

        return MESSAGES.map(msg => ({
            ...msg,
            calculatedWidth: calculateBubbleWidth(msg.text, containerWidth * 0.9),
        }));
    }, [containerWidth]);
    return (
        <div className={cls.messagesArea} ref={containerRef}>
            {bubblesData.map(msg => (
                <div
                    key={msg.id}
                    className={`${cls.message} ${msg.senderId === 1 ? cls.outgoing : cls.incoming} ${msg.isAgreement ? cls.agreement : ''}`}
                >
                    <MessageBubble
                        width={msg.calculatedWidth}
                        content={msg.text}
                        status="DELIVERED"
                        timestamp={msg.time}
                    />
                </div>
            ))}
        </div>
    );
};
