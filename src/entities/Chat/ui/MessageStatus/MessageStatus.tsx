import { memo } from 'react';
import { TMessageStatus } from '../../model/types/schema';

export const MessageStatus = memo(({ status }: { status?: TMessageStatus }) => {
    if (!status || status === 'PENDING') return null;

    const gray = 'var(--color-gray-500)';
    const accent = 'var(--color-success-400)';
    const red = '#EF4444';

    const DoubleCheck = ({ color }: { color: string }) => (
        <svg width="18" height="12" viewBox="0 0 24 16" fill="none">
            {/* Первая галочка */}
            <path d="M4 8L8 12L16 4" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            {/* Вторая галочка (сдвинута) */}
            <path d="M10 8L14 12L22 4" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );

    const SingleCheck = ({ color }: { color: string }) => (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17L4 12" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );

    switch (status) {
        case 'SENT':
            return <SingleCheck color={gray} />;

        case 'DELIVERED':
            return <DoubleCheck color={gray} />;

        case 'READ':
            return <DoubleCheck color={accent} />;

        case 'CONFIRMED':
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke={accent} strokeWidth="2" fill="none" />
                    <path
                        d="M9 12l2 2 4-4"
                        stroke={accent}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            );

        case 'FAILED':
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke={red} strokeWidth="2.5" />
                    <path d="M15 9L9 15M9 9L15 15" stroke={red} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
            );

        default:
            return null;
    }
});
