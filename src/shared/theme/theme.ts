import { alpha, createTheme } from '@mui/material/styles'
import { tokens } from './tokens'

const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  palette: {
    mode: 'dark',
    background: {
      default: tokens.palette.background,
      paper: tokens.palette.surface,
    },
    primary: {
      main: tokens.palette.primary,
    },
    secondary: {
      main: tokens.palette.secondary,
    },
    text: {
      primary: tokens.palette.textPrimary,
      secondary: alpha(tokens.palette.textPrimary, 0.78),
    },
    divider: tokens.palette.border,
  },
  shape: {
    borderRadius: tokens.radii.md,
  },
  typography: {
    fontFamily: tokens.typography.fontFamily,
    h1: {
      ...tokens.typography.display,
      fontSize: 'clamp(36px, 5vw, 64px)',
      lineHeight: 1.1,
    },
    h2: {
      ...tokens.typography.h2,
      fontSize: 'clamp(28px, 3.2vw, 48px)',
      lineHeight: 1.15,
    },
    h3: {
      ...tokens.typography.h3,
      fontSize: 'clamp(18px, 2.2vw, 24px)',
      lineHeight: 1.25,
    },
    body1: {
      ...tokens.typography.body,
      fontSize: 'clamp(14px, 1.6vw, 16px)',
      lineHeight: 1.6,
    },
    body2: {
      ...tokens.typography.body,
      fontSize: 'clamp(14px, 1.5vw, 16px)',
      lineHeight: 1.6,
    },
    caption: {
      ...tokens.typography.caption,
      fontSize: 'clamp(12px, 1.2vw, 13px)',
      lineHeight: 1.4,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: tokens.radii['2xl'],
          textTransform: 'none',
          fontWeight: 600,
          minHeight: 44,
          paddingInline: 18,
          paddingBlock: 10,
          fontSize: 'clamp(14px, 1.4vw, 16px)',
          transition: 'all 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: `0 12px 24px rgba(91, 188, 255, 0.2)`,
          },
          '&.Mui-focusVisible': {
            outline: `2px solid ${tokens.palette.primary}`,
            outlineOffset: 3,
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': {
            outline: `2px solid ${tokens.palette.primary}`,
            outlineOffset: 3,
          },
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': {
            outline: `2px solid ${tokens.palette.primary}`,
            outlineOffset: 3,
          },
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: 16,
          paddingRight: 16,
          '@media (min-width:600px)': {
            paddingLeft: 24,
            paddingRight: 24,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: tokens.radii.xl,
          backgroundColor: alpha(tokens.palette.surfaceGlass, 0.82),
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1px solid ${alpha(tokens.palette.borderSubtle, 0.65)}`,
          boxShadow: tokens.shadow.cardSoft,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: tokens.radii['2xl'],
          fontWeight: 600,
          fontSize: '11px',
          height: 24,
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: alpha(tokens.palette.borderGhost, 0.8),
          opacity: 0.8,
        },
      },
    },
  },
})

export default theme
