/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#FF6B35'; // Orange
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    // Penny Appeal specific colors
    primary: '#FF6B35', // Orange
    secondary: '#4A7C59', // Muted green
    cardBackground: '#FFFFFF',
    progressGreen: '#4A7C59',
    textDark: '#2C3E50',
    textLight: '#7F8C8D',
    white: '#FFFFFF',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    // Penny Appeal specific colors
    primary: '#FF6B35', // Orange
    secondary: '#4A7C59', // Muted green
    cardBackground: '#FFFFFF',
    progressGreen: '#4A7C59',
    textDark: '#2C3E50',
    textLight: '#7F8C8D',
    white: '#FFFFFF',
  },
};
