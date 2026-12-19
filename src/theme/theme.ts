import { createTheme } from '@shopify/restyle';

// Tokens extraídos do Figma: página "Login" (specs/001-login/research.md R1) e casca
// autenticada (specs/002-cabecalho-rodape/research.md R1); agenda medida no PNG 1:1 da página
// "Aulas" (specs/003-agenda/research.md R1, R8) e boletim no PNG 1:1 da página "Boletim"
// (specs/004-boletim/research.md R1, R8).
const palette = {
  black: '#000000',
  white: '#FFFFFF',
  turquoise: '#29F4D5',
  gray777: '#777777',
  gray525: '#525252',
  gray262: '#262626',
  gray4D: '#4D4D4D',
};

const fonts = {
  regular: 'Montserrat-Regular',
  medium: 'Montserrat-Medium',
  bold: 'Montserrat-Bold',
};

const theme = createTheme({
  colors: {
    background: palette.black,
    primary: palette.turquoise,
    textPrimary: palette.white,
    textOnPrimary: palette.black,
    textDisabled: palette.gray777,
    lineInactive: palette.gray525,
    tabBarBackground: palette.gray262,
    surface: palette.gray262,
    card: palette.gray4D,
  },
  spacing: {
    none: 0,
    xxs: 4,
    xs: 8,
    tabIconTop: 11,
    s: 16,
    actionGap: 24,
    greetingToStudent: 36,
    titleTop: 64,
    m: 32,
    l: 40,
    xl: 48,
    logoToField: 80,
    logoTop: 100,
    // Agenda (specs/003-agenda/research.md R1).
    screenPadding: 24,
    dayListGap: 8,
    markerGap: 11,
    emptyIllustrationTop: 30,
    emptyTextTop: 24,
    // Boletim (specs/004-boletim/research.md R1; P3 aprovada).
    cardInset: 12,
    // Seleção de aluno (specs/005-selecionar-aluno/research.md R1).
    closeIconGap: 13,
    closeInset: 20,
    closeTop: 19,
    selectTitleTop: 208,
    titleToCards: 65,
    cardTextInset: 16,
    yearListInset: 19,
    subjectInset: 14,
    contentBottom: 32,
    subjectListTop: 6,
    gradeLineGap: 4,
    gradeBottom: 9,
    gradeValueGap: 14,
  },
  borderRadii: {
    none: 0,
    s: 8,
    // Estimado no PNG (specs/004-boletim/research.md R8).
    card: 6,
  },
  sizes: {
    fieldHeight: 96,
    buttonHeight: 60,
    logoWidth: 306,
    logoHeight: 49,
    hairline: 1,
    closeIcon: 18,
    actionsBarHeight: 48,
    tabBarHeight: 64,
    tabIcon: 24,
    actionIcon: 10,
    headerLogoWidth: 100,
    headerLogoHeight: 16,
    touchTarget: 44,
    selectorHeight: 45,
    dayRowHeight: 36,
    lessonMarker: 6,
    chevronWidth: 14,
    chevronHeight: 8,
    emptyIllustrationWidth: 324,
    emptyIllustrationHeight: 194,
    trimesterHeight: 90,
    subjectRowHeight: 37,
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
    // Casca autenticada. Alturas de linha = caixas de texto "Auto" do Figma (≈ 1,22 × tamanho),
    // o que reproduz os topos 64, 129, 157 e a altura 177 do cabeçalho.
    action: {
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 15,
      color: 'textPrimary' as const,
    },
    greeting: {
      fontFamily: fonts.regular,
      fontSize: 24,
      lineHeight: 29,
      color: 'textPrimary' as const,
      textAlign: 'center' as const,
    },
    greetingName: {
      fontFamily: fonts.bold,
      fontSize: 24,
      lineHeight: 29,
      color: 'textPrimary' as const,
    },
    studentName: {
      fontFamily: fonts.medium,
      fontSize: 16,
      lineHeight: 20,
      color: 'textPrimary' as const,
      textAlign: 'center' as const,
    },
    studentInfo: {
      fontFamily: fonts.regular,
      fontSize: 16,
      lineHeight: 20,
      color: 'textPrimary' as const,
      textAlign: 'center' as const,
    },
    // Provisório até P2 (specs/002-cabecalho-rodape/research.md R11): lido do PNG de referência.
    pageTitle: {
      fontFamily: fonts.bold,
      fontSize: 20,
      lineHeight: 24,
      color: 'primary' as const,
      textAlign: 'center' as const,
    },
    // Agenda: fontes e pesos estimados pela altura dos glifos no PNG, provisórios até P2
    // (specs/003-agenda/research.md R8).
    selector: {
      fontFamily: fonts.regular,
      fontSize: 16,
      lineHeight: 20,
      color: 'textPrimary' as const,
    },
    lessonTime: {
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 15,
      color: 'textPrimary' as const,
    },
    lessonSubject: {
      fontFamily: fonts.medium,
      fontSize: 16,
      lineHeight: 20,
      color: 'textPrimary' as const,
    },
    emptyDay: {
      fontFamily: fonts.regular,
      fontSize: 20,
      lineHeight: 24,
      color: 'textPrimary' as const,
      textAlign: 'center' as const,
    },
    // Boletim: fontes e pesos estimados no PNG, provisórios até P2
    // (specs/004-boletim/research.md R8).
    closeLabel: {
      fontFamily: fonts.bold,
      fontSize: 16,
      lineHeight: 20,
      color: 'primary' as const,
    },
    selectTitle: {
      fontFamily: fonts.regular,
      fontSize: 24,
      lineHeight: 29,
      color: 'textPrimary' as const,
      textAlign: 'center' as const,
    },
    trimesterLabel: {
      fontFamily: fonts.bold,
      fontSize: 16,
      lineHeight: 20,
      color: 'primary' as const,
    },
    subjectName: {
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 15,
      color: 'textPrimary' as const,
    },
    grade: {
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 15,
      color: 'textPrimary' as const,
    },
    tabLabel: {
      fontFamily: fonts.bold,
      fontSize: 10,
      lineHeight: 12,
      textAlign: 'center' as const,
    },
  },
});

export type Theme = typeof theme;
export default theme;
