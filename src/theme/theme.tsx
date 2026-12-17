import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

export type Palette = {
  background: string;
  card: string;
  cardActive: string;
  text: string;
  muted: string;
  serialBackground: string;
  serialText: string;
  grip: string;
  done: string;
  open: string;
  border: string;
  danger: string;
};

const lightPalette: Palette = {
  background: '#F3F5F8',
  card: '#FFFFFF',
  cardActive: '#E8F0FE',
  text: '#121417',
  muted: '#5C6570',
  serialBackground: '#E7EEFB',
  serialText: '#1D4ED8',
  grip: '#7B8794',
  done: '#0F9F6E',
  open: '#C2410C',
  border: '#E3E7EE',
  danger: '#B42318',
};

const darkPalette: Palette = {
  background: '#0E1116',
  card: '#1A1F27',
  cardActive: '#243044',
  text: '#F4F6F8',
  muted: '#9AA3AF',
  serialBackground: '#1E2A44',
  serialText: '#93C5FD',
  grip: '#C5CDD6',
  done: '#34D399',
  open: '#FDBA74',
  border: '#2A3140',
  danger: '#FCA5A5',
};

type Theme = {
  isDark: boolean;
  colors: Palette;
};

const ThemeContext = createContext<Theme>({
  isDark: false,
  colors: lightPalette,
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const isDark = useColorScheme() === 'dark';
  const value = useMemo<Theme>(
    () => ({ isDark, colors: isDark ? darkPalette : lightPalette }),
    [isDark],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}