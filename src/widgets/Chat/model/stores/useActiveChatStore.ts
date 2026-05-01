import { create } from 'zustand';

type TActiveChatStore = {
    activeChatId: string | null;
    clearActiveChat: () => void;
    setActiveChat: (chatId: string) => void;
};

export const useActiveChatStore = create<TActiveChatStore>(set => ({
    activeChatId: null,
    clearActiveChat: () => {
        set({
            activeChatId: null,
        });
    },
    setActiveChat: chatId => {
        set({
            activeChatId: chatId,
        })
    },
}));
