import { alpha, createTheme } from '@mui/material/styles';

const ink = '#17211b';
const paper = '#fbfaf5';
const green = '#176b45';
const coral = '#e75b3a';
const shadows = [
  'none',
  ...Array.from({ length: 24 }, (_, level) => (
    `0 ${Math.min(level + 1, 12)}px ${Math.min((level + 1) * 3, 36)}px ${alpha(ink, 0.05 + level * 0.002)}`
  )),
];

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: green, contrastText: '#ffffff' },
    secondary: { main: coral, contrastText: '#ffffff' },
    background: { default: paper, paper: '#ffffff' },
    text: { primary: ink, secondary: '#566159' },
    divider: alpha(ink, 0.16),
    success: { main: '#268354' },
    warning: { main: '#9b6500' },
    error: { main: '#b53c31' },
  },
  typography: {
    fontFamily: 'Inter, Pretendard, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: { fontSize: 'clamp(2.6rem, 7vw, 5.75rem)', fontWeight: 800, letterSpacing: '-0.055em', lineHeight: 0.98 },
    h2: { fontSize: 'clamp(2rem, 5vw, 3.8rem)', fontWeight: 780, letterSpacing: '-0.04em', lineHeight: 1.04 },
    h3: { fontSize: 'clamp(1.6rem, 3vw, 2.6rem)', fontWeight: 760, letterSpacing: '-0.025em' },
    h4: { fontWeight: 740, letterSpacing: '-0.02em' },
    h5: { fontWeight: 650, letterSpacing: '-0.012em' },
    h6: { fontWeight: 700 },
    button: { fontWeight: 720, letterSpacing: 0, textTransform: 'none' },
    overline: { fontWeight: 760, letterSpacing: '0.12em' },
  },
  shape: { borderRadius: 12 },
  spacing: 8,
  shadows,
  breakpoints: { values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 } },
  transitions: {
    duration: { shortest: 100, shorter: 150, short: 180, standard: 220, complex: 300, enteringScreen: 220, leavingScreen: 180 },
  },
  zIndex: { mobileStepper: 1000, fab: 1050, speedDial: 1050, appBar: 1100, drawer: 1200, modal: 1300, snackbar: 1400, tooltip: 1500 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        body: { minWidth: 320 },
        '*:focus-visible': { outline: `3px solid ${alpha(coral, 0.55)}`, outlineOffset: 3 },
        '@media (prefers-reduced-motion: reduce)': {
          html: { scrollBehavior: 'auto' },
          '*, *::before, *::after': { animationDuration: '0.01ms !important', transitionDuration: '0.01ms !important' },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { minHeight: 44, borderRadius: 999, paddingInline: 20 },
        containedPrimary: { '&:hover': { backgroundColor: '#105a39' } },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { backgroundImage: 'none' } },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 700 } },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined' },
    },
    MuiLink: {
      defaultProps: { underline: 'hover' },
      styleOverrides: { root: { fontWeight: 700 } },
    },
  },
});

export default theme;
