import { createTheme } from '@shopify/restyle';

// Tokens extraídos do Figma, página "Login" (specs/001-login/research.md R1).
const palette = {
  black: '#000000',
  white: '#FFFFFF',
  turquoise: '#29F4D5',
  gray777: '#777777',
  gray525: '#525252',
};

const fonts = {
  regular: 'Montserrat-Regular',
  medium: 'Montserrat-Medium',
};

const theme = createTheme({
  colors: {
    background: palette.black,
    primary: palette.turquoise,
    textPrimary: palette.white,
    textOnPrimary: palette.black,
    textDisabled: palette.gray777,
    lineInactive: palette.gray525,
  },
  spacing: {
    none: 0,
    m: 32,
    l: 40,
    xl: 48,
    logoToField: 80,
    logoTop: 100,
  },
  sizes: {
    fieldHeight: 96,
    buttonHeight: 60,
    logoWidth: 306,
    logoHeight: 49,
    hairline: 1,
    // Ícone de visualizar senha (extra, docs/adr/0002-visualizar-senha.md).
    icon: 24,
    iconEyeHeight: 14,
    iconPupil: 8,
    iconStroke: 2,
    touchTarget: 44,
  },
  fonts,
  breakpoints: {},
  textVariants: {
    defaults: {
      fontFamily: fonts.regular,
      color: 'textPrimary' as const,
    },
    label: {
      fontFamily: fonts.regular,
      fontSize: 20,
      color: 'textPrimary' as const,
      textAlign: 'center' as const,
    },
    inputValue: {
      fontFamily: fonts.regular,
      fontSize: 32,
      color: 'textPrimary' as const,
      textAlign: 'center' as const,
    },
    button: {
      fontFamily: fonts.medium,
      fontSize: 20,
      textAlign: 'center' as const,
    },
    feedback: {
      fontFamily: fonts.medium,
      fontSize: 16,
      color: 'primary' as const,
      textAlign: 'center' as const,
    },
  },
});

export type Theme = typeof theme;
export default theme;
