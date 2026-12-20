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
  grayCC: '#CCCCCC',
};

const fonts = {
  regular: 'Montserrat-Regular',
  medium: 'Montserrat-Medium',
  semiBold: 'Montserrat-SemiBold',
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
    // Borda do marcador da aula (Figma "Aulas - Lista de aulas", Rectangle 4).
    lessonMarker: palette.grayCC,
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
    // Lista aberta a 7 do seletor (Figma: seletor termina em 342/326, lista em 349/333).
    dayListGap: 7,
    markerGap: 10,
    // Figma: ilustração 20 abaixo do seletor e texto 20 abaixo dela.
    emptyIllustrationTop: 20,
    emptyTextTop: 20,
    // Boletim (specs/004-boletim/research.md R1; P3 aprovada).
    cardInset: 12,
    // Seleção de aluno: valores do nó do Figma "Mudança de aluno" (frame 24 do X, FECHAR a 8).
    closeIconGap: 8,
    closeInset: 16,
    closeTop: 16,
    selectTitleTop: 209,
    titleToCards: 64,
    cardTextInset: 16,
    cardInfoGap: 18,
    // Boletim: valores dos nós do Figma "Boletim - Detalhes das notas e faltas".
    yearListInset: 18,
    subjectInset: 12,
    contentBottom: 32,
    subjectListTop: 5,
    subjectListBottom: 7,
    gradeLineGap: 4,
    gradeBottom: 9,
    gradeValueGap: 12,
  },
  borderRadii: {
    none: 0,
    s: 8,
    // Cartões de trimestre e de aluno: r=8 no Figma.
    card: 8,
  },
  sizes: {
    fieldHeight: 96,
    buttonHeight: 60,
    logoWidth: 306,
    logoHeight: 49,
    hairline: 1,
    // Traço da aba ativa do login (009 FR-025).
    tabIndicator: 2,
    closeIcon: 24,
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
    // Frame 14 × 14 da seta no Figma (down-arrow-svgrepo-com 1).
    chevron: 14,
    emptyIllustrationWidth: 328,
    emptyIllustrationHeight: 208,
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
    // Abas CPF / E-MAIL do login no modo Firebase (009 FR-025).
    loginTab: {
      fontFamily: fonts.medium,
      fontSize: 16,
      color: 'textDisabled' as const,
    },
    action: {
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 15,
      color: 'textPrimary' as const,
    },
    // VER TODAS / FECHAR TODAS no cartão do trimestre aberto: estilo das ações, em turquesa (009 FR-014).
    actionAccent: {
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 15,
      color: 'primary' as const,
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
    // Montserrat Bold 20, conferido nos nós do Figma (AGENDA e BOLETIM).
    pageTitle: {
      fontFamily: fonts.bold,
      fontSize: 20,
      lineHeight: 24,
      color: 'primary' as const,
      textAlign: 'center' as const,
    },
    // Agenda: fontes conferidas nos nós do Figma "Aulas" (disciplina da aula em SemiBold 16).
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
      fontFamily: fonts.semiBold,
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
    // Boletim e seleção de aluno: fontes conferidas nos nós do Figma.
    closeLabel: {
      fontFamily: fonts.bold,
      fontSize: 16,
      lineHeight: 20,
      color: 'primary' as const,
    },
    // Nome no cartão de aluno: Montserrat Medium 16 (Figma "Mudança de aluno").
    cardName: {
      fontFamily: fonts.medium,
      fontSize: 16,
      lineHeight: 20,
      color: 'textPrimary' as const,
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
      fontFamily: fonts.medium,
      fontSize: 12,
      lineHeight: 15,
      color: 'textPrimary' as const,
    },
    grade: {
      fontFamily: fonts.medium,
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
