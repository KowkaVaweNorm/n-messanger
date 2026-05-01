import styles from './page.module.scss';
import { ChatPreviewList } from '@/widgets/Chat';

// --- MOCK DATA ---

const CURRENT_USER = {
    name: 'Kowka',
    handle: '@kowka_dev',
    avatar: 'K',
    status: 'online',
    reputation: 98,
    stack: ['React', 'TS', 'Next.js', 'Unity'],
};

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
];

export default function Home() {
    return (
        <div className={styles.container}>
            <ChatPreviewList />
            {/* CENTER: ACTIVE CHAT */}
            <main className={styles.mainChat}>
                <header className={styles.chatHeader}>
                    <div className={styles.headerUser}>
                        <div className={styles.avatarSmall}>AK</div>
                        <div>
                            <h3 className={styles.headerName}>
                                Алексей К. <span className={styles.verifiedBadge}>✔</span>
                            </h3>
                            <span className={styles.statusOnline}>В сети • ID: #88392-A</span>
                        </div>
                    </div>
                    <div className={styles.securityBadge}>🔒 E2E</div>
                </header>

                <div className={styles.messagesArea}>
                    {MESSAGES.map(msg => (
                        <div
                            key={msg.id}
                            className={`${styles.message} ${msg.senderId === 1 ? styles.outgoing : styles.incoming} ${msg.isAgreement ? styles.agreement : ''}`}
                        >
                            {msg.isAgreement && <div className={styles.agreementLabel}>🔒 СОГЛАШЕНИЕ</div>}

                            <p>{msg.text}</p>

                            <div className={styles.messageMeta}>
                                <span>{msg.time}</span>
                                {msg.hasThread && (
                                    <span className={styles.threadLink}>💬 {msg.threadCount} ответа</span>
                                )}
                                {!msg.isAgreement && msg.senderId === 1 && (
                                    <span className={styles.readStatus}>✔✔</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.inputArea}>
                    <button className={styles.attachBtn}>📎</button>
                    <textarea
                        className={styles.messageInput}
                        placeholder="Напишите сообщение... (история неизменна)"
                        rows={1}
                    />
                    <button className={styles.sendBtn}>➤</button>
                </div>
            </main>

            {/* RIGHT SIDEBAR: PROFILE INFO */}
            <aside className={styles.infoPanel}>
                <div className={styles.profileCard}>
                    <div className={styles.avatarLarge}>AK</div>
                    <h3>Алексей К.</h3>
                    <p className={styles.role}>Senior Backend Dev</p>
                    <div className={styles.trustScore}>Репутация: {CURRENT_USER.reputation}/100</div>
                </div>

                <div className={styles.infoSection}>
                    <h4>Информация</h4>
                    <div className={styles.infoRow}>
                        <span>Email</span>
                        <span className={styles.val}>alex@dev.co</span>
                    </div>
                    <div className={styles.infoRow}>
                        <span>В сети с</span>
                        <span className={styles.val}>2024</span>
                    </div>
                </div>

                <div className={styles.infoSection}>
                    <h4>Безопасность</h4>
                    <div className={styles.infoRow}>
                        <span>Шифрование</span>
                        <span className={styles.valSuccess}>Активно</span>
                    </div>
                    <div className={styles.hashBlock}>
                        <small>Хеш последнего сообщения:</small>
                        <code>0x7f8a9b...c3d4e5</code>
                    </div>
                </div>
            </aside>
        </div>
    );
}
