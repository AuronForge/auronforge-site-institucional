import { alpha, createTheme } from '@mui/material/styles'
import { tokens } from './tokens'

const theme = createTheme({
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
      secondary: tokens.palette.textSecondary,
    },
    divider: tokens.palette.border,
  },
  shape: {
    borderRadius: tokens.radii.md,
  },
  typography: {
    fontFamily: tokens.typography.fontFamily,
    h1: tokens.typography.display,
    h2: tokens.typography.h2,
    h3: tokens.typography.h3,
    body1: tokens.typography.body,
    body2: tokens.typography.body,
    caption: tokens.typography.caption,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: tokens.radii['2xl'],
          textTransform: 'none',
          fontWeight: 600,
          transition: 'all 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: `0 12px 24px rgba(91, 188, 255, 0.2)`,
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
