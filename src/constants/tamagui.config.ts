import { createTamagui } from 'tamagui';
import { config as baseConfig } from '@tamagui/config/v3';
import { APP_COLORS } from './colors';

const config = createTamagui({
  ...baseConfig,
  tokens: {
    ...baseConfig.tokens,
    color: {
      ...baseConfig.tokens.color,
      primary:   APP_COLORS.primary,
      secondary: APP_COLORS.secondary,
      success:   APP_COLORS.success,
      error:     APP_COLORS.error,
      warning:   APP_COLORS.warning,
    },
  },
  themes: {
    ...baseConfig.themes,
    light: {
      ...baseConfig.themes.light,
      background: '#FFFFFF',
      backgroundHover: APP_COLORS.gray[50],
      backgroundPress: APP_COLORS.gray[100],
      color: APP_COLORS.gray[900],
      colorHover: APP_COLORS.gray[800],
      borderColor: APP_COLORS.gray[200],
      placeholderColor: APP_COLORS.gray[400],
      primary: APP_COLORS.primary,
    },
    dark: {
      ...baseConfig.themes.dark,
      background: APP_COLORS.gray[900],
      backgroundHover: APP_COLORS.gray[800],
      backgroundPress: APP_COLORS.gray[700],
      color: APP_COLORS.gray[50],
      colorHover: APP_COLORS.gray[100],
      borderColor: APP_COLORS.gray[700],
      placeholderColor: APP_COLORS.gray[500],
      primary: APP_COLORS.primary,
    },
  },
});

export type AppConfig = typeof config;
declare module 'tamagui' {
  interface TamaguiCustomConfig extends AppConfig {}
}

export default config;
