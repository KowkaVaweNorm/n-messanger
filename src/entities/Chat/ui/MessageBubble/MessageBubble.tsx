import { HStack, VStack } from '@/shared/ui/Stack';
import { Text } from '@/shared/ui/Text/Text';
import { TMessageStatus } from '../../model/types/schema';
import { MessageStatus } from '../MessageStatus/MessageStatus';

import cls from './MessageBubble.module.scss';
import { memo } from 'react';

type TProps = {
    content: string;
    timestamp: string;
    status: TMessageStatus;
    width: number; // Px
};

export const MessageBubble = memo((props: TProps) => {
    const { content, width, timestamp, status } = props;

    return (
        <VStack
            className={cls.msg}
            htmlProps={{
                style: {
                    width: `${width}px`,
                    
                },
            }}
        >
            {content}
            <HStack gap="space_0_25">
                <Text as="span" color="accent-400" variant="body_small">
                    {timestamp}
                </Text>
                <Text as="span" color="accent-400" variant="body_small">
                    <MessageStatus status={status} />
                </Text>
            </HStack>
        </VStack>
    );
});
