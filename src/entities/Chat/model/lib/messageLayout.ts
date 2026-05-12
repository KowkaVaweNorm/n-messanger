import { prepareWithSegments, layout } from '@chenglou/pretext';

const FONT = '15px -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif';
const PADDING_X = 12;
const MAX_WIDTH_PERCENT = 0.8;

const prepareCache = new Map<string, any>();

function getPreparedText(text: string) {
    if (!prepareCache.has(text)) {
        prepareCache.set(text, prepareWithSegments(text, FONT));
    }
    return prepareCache.get(text);
}

export function calculateBubbleWidth(text: string, containerWidth: number): number {
    const prepared = getPreparedText(text);
    const maxContentWidth = containerWidth * MAX_WIDTH_PERCENT - PADDING_X * 2;

    const { lineCount: targetLineCount } = layout(prepared, maxContentWidth, 20);

    if (targetLineCount === 0) return PADDING_X * 2;

    let lo = 1;
    let hi = Math.ceil(maxContentWidth);

    while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        const { lineCount } = layout(prepared, mid, 20);

        if (lineCount <= targetLineCount) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }

    return lo + PADDING_X * 2;
}
