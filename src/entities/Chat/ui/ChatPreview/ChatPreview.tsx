import { HStack, VStack } from '@/shared/ui/Stack';
import Image from 'next/image';
import mockImage from '@/shared/assets/mock_image.webp';
import cls from './ChatPreview.module.scss';
import { Text } from '@/shared/ui/Text/Text';
import clsx from 'clsx';
import { TMessageStatus } from '../../model/types/schema';
import { MessageStatus } from '../MessageStatus/MessageStatus';
import { formatTime } from '../../model/lib/formatTime';

type TProps = {
    name: string;
    isIndicate?: boolean;
    img?: string;
    lastMessageDate?: string;
    lastMessageStatus?: TMessageStatus;
    lastMessage?: string;
    onClick?: () => void;
    isActive?: boolean;
    isTyping?: boolean;
};
export const ChatPreview = (props: TProps) => {
    const {
        img,
        name,
        isActive,
        isTyping = false,
        onClick,
        lastMessageStatus,
        isIndicate = true,
        lastMessage,
        lastMessageDate = '"2000-00-00T00:00:00.000Z"',
    } = props;
    const formattedTime = formatTime(lastMessageDate);
    return (
        <HStack
            gap="space_0_5"
            className={clsx(cls.chat_preview, { [cls.active]: isActive })}
            max
            htmlProps={{
                onClick,
            }}
        >
            <div className={clsx(cls.wrapper_img, { [cls.has_indicator]: isIndicate })}>
                <Image fill className={clsx(cls.img)} src={img ?? mockImage.src} alt={'Channel image: ' + name} />
            </div>

            <VStack gap="space_0_25" max className={cls.right_block}>
                <HStack justify="between" gap="space_0_75" max>
                    <Text variant="heading_small" color="accent-900" ellipsis>
                        {name}
                    </Text>
                    <Text variant="body_small" color="accent-400">
                        {formattedTime}
                    </Text>
                </HStack>
                <HStack gap="space_0_25" max>
                    <Text variant="body_medium" color="accent-600" ellipsis>
                        {lastMessage}
                    </Text>
                    {isTyping ? (
                        <Text color="accent-400" variant="body_small">
                            Typing...
                        </Text>
                    ) : (
                        <MessageStatus status={lastMessageStatus} />
                    )}
                </HStack>
            </VStack>
        </HStack>
    );
};
