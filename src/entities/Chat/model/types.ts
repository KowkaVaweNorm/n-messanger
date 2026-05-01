export type TChat = {
    name: string;
    /**Link to s3 */
    img: string;
};
export type TMessageStatus = 'PENDING' | 'SENT' | 'DELIVERED' | 'READ' | 'FAILED' | 'CONFIRMED';
