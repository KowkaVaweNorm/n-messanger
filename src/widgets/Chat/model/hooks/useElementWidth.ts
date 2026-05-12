import { useState, useEffect, useRef } from 'react';

export const useElementWidth = () => {
    const ref = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState(0);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new ResizeObserver(entries => {
            for (const entry of entries) {
                const newWidth = Math.round(entry.contentRect.width);
                setWidth(prev => (prev === newWidth ? prev : newWidth));
            }
        });

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return { ref, width };
};
