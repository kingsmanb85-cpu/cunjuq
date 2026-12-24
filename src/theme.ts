import { TextStyle, ViewStyle } from 'react-native';

export const colors = {
  primary: '#1748A6',
  primaryDark: '#102F72',
  lightBlue: '#DDEBFF',
  background: '#F7F9FC',
  surface: '#FFFFFF',
  text: '#17233C',
  muted: '#657087',
  border: '#DDE3EC',
  success: '#198754',
  danger: '#C43D4B',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radii = {
  sm: 10,
  md: 16,
  lg: 24,
};

export const shadows = {
  card: {
    shadowColor: '#102F72',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 3,
  } as ViewStyle,
};

export const typography = {
  title: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '800',
    color: colors.text,
  } as TextStyle,
  heading: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '800',
    color: colors.text,
  } as TextStyle,
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
  } as TextStyle,
  muted: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.muted,
  } as TextStyle,
};
