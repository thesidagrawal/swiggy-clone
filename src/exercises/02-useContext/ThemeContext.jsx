import { createContext, useContext, useState } from 'react';

// TODO: create the context (default value: null)
export const ThemeContext = undefined;

// TODO: hold `theme` in state and provide { theme, toggleTheme }
export const ThemeProvider = ({ initialTheme = 'light', children }) => {
    return children;
};

// TODO: read ThemeContext. Throw if there is no provider above.
export const useTheme = () => {
    return { theme: undefined, toggleTheme: () => {} };
};
