import { create } from 'zustand';
export const useThemeStore = create((set) => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialDark = savedTheme ? savedTheme === 'dark' : prefersDark;
    return {
        isDark: initialDark,
        toggleTheme: () => {
            set((state) => {
                const newTheme = !state.isDark;
                localStorage.setItem('theme', newTheme ? 'dark' : 'light');
                document.documentElement.classList.toggle('dark', newTheme);
                return { isDark: newTheme };
            });
        },
        setTheme: (isDark) => {
            set({ isDark });
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            document.documentElement.classList.toggle('dark', isDark);
        },
    };
});
