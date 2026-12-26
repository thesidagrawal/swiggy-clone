import { render, screen, fireEvent, within } from '@testing-library/react';
import { vi } from 'vitest';
import { ThemeProvider } from '../ThemeContext';
import { ThemeToggle, ThemedBox, Greeting } from '../ThemeWidgets';
import UserContext from '../../../utils/UserContext';

describe('ThemeContext', () => {
    it('toggles the theme for every consumer under the provider', () => {
        render(
            <ThemeProvider>
                <ThemeToggle />
                <ThemedBox />
                <ThemedBox />
            </ThemeProvider>
        );

        expect(screen.getAllByText('Current theme: light')).toHaveLength(2);
        fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
        expect(screen.getAllByText('Current theme: dark')).toHaveLength(2);
        fireEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));
        expect(screen.getAllByText('Current theme: light')).toHaveLength(2);
    });

    it('respects initialTheme', () => {
        render(
            <ThemeProvider initialTheme="dark">
                <ThemedBox />
            </ThemeProvider>
        );
        expect(screen.getByText('Current theme: dark')).toBeInTheDocument();
    });

    it('keeps sibling providers independent', () => {
        render(
            <>
                <section aria-label="left">
                    <ThemeProvider><ThemeToggle /><ThemedBox /></ThemeProvider>
                </section>
                <section aria-label="right">
                    <ThemeProvider><ThemeToggle /><ThemedBox /></ThemeProvider>
                </section>
            </>
        );
        const left = within(screen.getByRole('region', { name: 'left' }));
        const right = within(screen.getByRole('region', { name: 'right' }));

        fireEvent.click(left.getByRole('button'));
        expect(left.getByText('Current theme: dark')).toBeInTheDocument();
        expect(right.getByText('Current theme: light')).toBeInTheDocument();
    });

    it('useTheme throws a helpful error outside a provider', () => {
        // React logs the thrown error; keep the test output quiet
        const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
        expect(() => render(<ThemedBox />)).toThrow('useTheme must be used within a ThemeProvider');
        spy.mockRestore();
    });
});

describe('UserContext (default value vs provider)', () => {
    it('falls back to the createContext default when there is no provider', () => {
        render(<Greeting />);
        expect(screen.getByText('Hello, thesidagrawal')).toBeInTheDocument();
    });

    it('uses the nearest provider', () => {
        render(
            <UserContext.Provider value={{ loggedInUser: 'Outer' }}>
                <Greeting />
                <UserContext.Provider value={{ loggedInUser: 'Inner' }}>
                    <Greeting />
                </UserContext.Provider>
            </UserContext.Provider>
        );
        expect(screen.getByText('Hello, Outer')).toBeInTheDocument();
        expect(screen.getByText('Hello, Inner')).toBeInTheDocument();
    });
});
