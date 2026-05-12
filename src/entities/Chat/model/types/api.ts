import { TChat } from './schema';

export namespace ChatsApi {
    export namespace getChats {
        export const url = '/chats';
        export type RequestBody = {};
        export type ResponsePayload = {
            chats: TChat[];
        };
    }
}

// Chats prevoew
/**
 {
  "data": [
    {
      "id": "chat_uuid_001",
      "type": "private", 
      "participant": {
        "id": "user_alex_id",
        "name": "Алексей К.",
        "avatarUrl": "https://s3.../alex.jpg",
        "isOnline": true,
        "isVerified": true
      },
      "lastMessage": {
        "id": "msg_last_001",
        "text": "Отправил ТЗ на ревью. Проверь хеш.",
        "timestamp": 1714650600000,
        "senderId": "user_alex_id",
        "status": "read", 
        "isAgreement": false
      },
      "unreadCount": 0,
      "updatedAt": 1714650600000
    },
    {
      "id": "chat_uuid_002",
      "type": "channel",
      "participant": {
        "id": "chan_crypto_id",
        "name": "Crypto News Daily",
        "avatarUrl": "https://s3.../crypto-logo.png",
        "isOnline": false,
        "isVerified": true
      },
      "lastMessage": {
        "id": "msg_last_002",
        "text": "Биткоин пробил уровень сопротивления! #BTC",
        "timestamp": 1714640000000,
        "senderId": "chan_crypto_id",
        "status": null, 
        "isAgreement": false
      },
      "unreadCount": 5,
      "updatedAt": 1714640000000
    },
    {
      "id": "chat_uuid_003",
      "type": "private",
      "participant": {
        "id": "user_marina_id",
        "name": "Марина HR",
        "avatarUrl": "https://s3.../marina.jpg",
        "isOnline": false,
        "isVerified": false
      },
      "lastMessage": {
        "id": "msg_last_003",
        "text": "Мы готовы обсудить условия...",
        "timestamp": 1714500000000,
        "senderId": "user_marina_id",
        "status": "delivered",
        "isAgreement": true 
      },
      "unreadCount": 0,
      "updatedAt": 1714500000000
    }
  ],
  "meta": {
    "total": 3,
    "hasMore": false
  }
}
 */

// Messages by chat id

/**
 * 
 * {
  "data": [
    {
      "id": "msg_103",
      "sender": {
        "id": "user_alex_id",
        "name": "Алексей К.",
        "avatarUrl": "...",
        "type": "user"
      },
      "content": {
        "text": "Отправил ТЗ на ревью. Проверь хеш."
      },
      "timestamp": 1714650600000,
      "status": "read", 
      "isAgreement": false
    },
    {
      "id": "msg_102",
      "sender": {
        "id": "me_user_id", 
        "name": "Kowka",
        "avatarUrl": "...",
        "type": "user"
      },
      "content": {
        "text": "Привет, Алексей. Токены хранятся в HttpOnly куках..."
      },
      "timestamp": 1714650500000,
      "status": "read",
      "isAgreement": false
    },
    {
      "id": "msg_101",
      "sender": {
        "id": "user_alex_id",
        "name": "Алексей К.",
        "avatarUrl": "...",
        "type": "user"
      },
      "content": {
        "text": "Привет. Я посмотрел твой код..."
      },
      "timestamp": 1714650400000,
      "status": null,
      "isAgreement": false
    }
  ],
  "meta": {
    "hasMore": true, 
    "nextCursor": "msg_101" 
  }
}
 */
