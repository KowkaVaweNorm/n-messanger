export const formatTime = (dateInput?: string | number) => {
    if (!dateInput) return '';

    const date = typeof dateInput === 'string' ? new Date(dateInput) : new Date(dateInput);

    if (isNaN(date.getTime())) return '';

    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();

    if (isToday) {
        return new Intl.DateTimeFormat('ru-RU', {
            hour: '2-digit',
            minute: '2-digit',
        }).format(date);
    } else {
        return new Intl.DateTimeFormat('ru-RU', {
            day: '2-digit',
            month: '2-digit',
        }).format(date);
    }
};
