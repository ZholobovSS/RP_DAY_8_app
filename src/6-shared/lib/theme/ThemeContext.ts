import { createContext } from 'react';

export type Theme = 'light' | 'dark';

export interface ThemeContextValue {
    /** Текущая тема */
    theme: Theme;
    /** Переключить тему */
    toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);
