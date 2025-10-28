import React, { createContext, useContext, useState, useEffect } from 'react';
import { themes, fonts, FontName } from '../index';

export type ThemeName = 'crimson-jet' | 'indigo-sand' | 'citrus-navy';

export interface Theme {
  heading: string;
  description: string;
  surface: string;
  overlay: { color: string; blend: string };
  primaryButton: { bg: string; text: string; hover: string };
  secondaryButton: { bg: string; text: string; border: string; hover: string };
  accent: string;
  gradient: { from: string; to: string };
  ring: string;
  shadow: string;
  badge: { text: string; background: string };
  trust: { text: string; dot1: string; dot2: string; dot3: string };
}

interface ThemeContextType {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  themeData: Theme;
  font: FontName;
  setFont: (font: FontName) => void;
  fontFamily: string;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
  initialTheme?: ThemeName;
  initialFont?: FontName;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialTheme = 'crimson-jet',
  initialFont = 'inter'
}) => {
  const [theme, setTheme] = useState<ThemeName>(initialTheme);
  const [font, setFont] = useState<FontName>(initialFont);
  const themeData = themes[theme];
  const fontFamily = fonts[font];

  useEffect(() => {
    // Load Google Fonts
    const fontLinks = [
      'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
      'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap',
      'https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap',
      'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap',
      'https://fonts.googleapis.com/css2?family=Lato:wght@400;700&display=swap',
      'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap'
    ];

    fontLinks.forEach(href => {
      if (!document.querySelector(`link[href="${href}"]`)) {
        const link = document.createElement('link');
        link.href = href;
        link.rel = 'stylesheet';
        document.head.appendChild(link);
      }
    });

    // Set CSS variables on root element for colors only (not font)
    const root = document.documentElement;
    root.style.setProperty('--color-heading', themeData.heading);
    root.style.setProperty('--color-description', themeData.description);
    root.style.setProperty('--color-surface', themeData.surface);
    root.style.setProperty('--color-overlay', themeData.overlay.color);
    root.style.setProperty('--color-primary-bg', themeData.primaryButton.bg);
    root.style.setProperty('--color-primary-text', themeData.primaryButton.text);
    root.style.setProperty('--color-primary-hover', themeData.primaryButton.hover);
    root.style.setProperty('--color-secondary-bg', themeData.secondaryButton.bg);
    root.style.setProperty('--color-secondary-text', themeData.secondaryButton.text);
    root.style.setProperty('--color-secondary-border', themeData.secondaryButton.border);
    root.style.setProperty('--color-secondary-hover', themeData.secondaryButton.hover);
    root.style.setProperty('--color-accent', themeData.accent);
    root.style.setProperty('--color-gradient-from', themeData.gradient.from);
    root.style.setProperty('--color-gradient-to', themeData.gradient.to);
    root.style.setProperty('--color-ring', themeData.ring);
    root.style.setProperty('--color-shadow', themeData.shadow);
    root.style.setProperty('--color-badge-text', themeData.badge.text);
    root.style.setProperty('--color-badge-bg', themeData.badge.background);
    root.style.setProperty('--color-trust-text', themeData.trust.text);
    root.style.setProperty('--color-trust-dot1', themeData.trust.dot1);
    root.style.setProperty('--color-trust-dot2', themeData.trust.dot2);
    root.style.setProperty('--color-trust-dot3', themeData.trust.dot3);
    root.style.setProperty('--font-family', fontFamily);
  }, [themeData, fontFamily]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themeData, font, setFont, fontFamily }}>
      {children}
    </ThemeContext.Provider>
  );
};
