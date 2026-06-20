import { DarkColors, LightColors } from './colors';

export const LightTheme = {
  colors: LightColors,
};

export const DarkTheme = {
  colors: DarkColors,
};

export type AppTheme = typeof LightTheme;