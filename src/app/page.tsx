import styles from './page.module.scss';
import { ChatList, ChatWindow } from '@/widgets/Chat';

export default function Home() {
    return (
        <div className={styles.container}>
            <ChatList />
            <ChatWindow />
        </div>
    );
}
