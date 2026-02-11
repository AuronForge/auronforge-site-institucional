import { createTheme } from '@mui/material/styles'
import { tokens } from './tokens'

export const theme = createTheme({
  palette: {
    primary: tokens.palette.primary,
    secondary: tokens.palette.secondary,
    background: tokens.palette.background,
  },
  typography: {
    fontFamily: tokens.typography.fontFamily,
  },
})
