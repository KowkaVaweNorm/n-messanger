import { ChatsApi } from '../model/types/api';

export const ChatApiService = {
    getChats: (): Promise<ChatsApi.getChats.ResponsePayload> => {
        return fetch(ChatsApi.getChats.url)
            .then(res => {
                return res.json();
            })
            .catch(err => {
                return { chats: [] };
            });
    },
};
