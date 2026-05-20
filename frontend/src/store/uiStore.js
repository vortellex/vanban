import { create } from 'zustand';
export const useUIStore = create((set) => {
    const savedSound = localStorage.getItem('soundEnabled');
    return {
        isPaletteOpen: false,
        openPalette: () => set({ isPaletteOpen: true }),
        closePalette: () => set({ isPaletteOpen: false }),
        isCheatsheetOpen: false,
        openCheatsheet: () => set({ isCheatsheetOpen: true }),
        closeCheatsheet: () => set({ isCheatsheetOpen: false }),
        notifications: [
            {
                id: 'welcome',
                title: 'Welcome to VanBan',
                description: 'Press Cmd+K to search your projects, tasks, and members.',
                time: 'Now',
                read: false,
                category: 'system',
            },
        ],
        isNotificationsOpen: false,
        toggleNotifications: () => set((state) => ({ isNotificationsOpen: !state.isNotificationsOpen })),
        closeNotifications: () => set({ isNotificationsOpen: false }),
        addNotification: (notification) => set((state) => ({
            notifications: [
                {
                    id: `${Date.now()}-${Math.random()}`,
                    read: false,
                    ...notification,
                },
                ...state.notifications,
            ],
        })),
        markAllRead: () => set((state) => ({ notifications: state.notifications.map((item) => ({ ...item, read: true })) })),
        soundEnabled: savedSound ? savedSound === 'true' : true,
        toggleSound: () => set((state) => {
            const next = !state.soundEnabled;
            localStorage.setItem('soundEnabled', String(next));
            return { soundEnabled: next };
        }),
    };
});
