import { createTheme } from '@mui/material/styles'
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
      primary: tokens.palette.foreground,
      secondary: tokens.palette.muted,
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
          transition: 'transform 150ms ease, box-shadow 150ms ease, background-color 150ms ease',
          '&:hover': {
            transform: 'translateY(-1px)',
            boxShadow: tokens.shadow.sm,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: tokens.radii.lg,
          border: `1px solid ${tokens.palette.border}`,
          backgroundColor: 'rgba(17, 26, 41, 0.8)',
          boxShadow: tokens.shadow.sm,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: tokens.radii['2xl'],
          fontWeight: 600,
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: tokens.palette.border,
          opacity: 0.8,
        },
      },
    },
  },
})

export default theme
