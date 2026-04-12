import { type ComponentType, useState, useCallback, useMemo } from 'react';
import { ThemeContext, type Theme } from '@/6-shared/lib/theme';

export const withThemeContext = (WrappedComponent: ComponentType) => () => {
    const [theme, setTheme] = useState<Theme>('dark');

    const toggleTheme = useCallback(() => {
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    }, []);

    const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

    return (
        <ThemeContext.Provider value={value}>
            <WrappedComponent />
        </ThemeContext.Provider>
    );
};
