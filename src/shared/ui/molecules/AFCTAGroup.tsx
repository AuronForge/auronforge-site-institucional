import Stack from '@mui/material/Stack'
import AFButton from '../atoms/AFButton'

export type AFCTAGroupProps = {
  primary: {
    label: string
    href?: string
    onClick?: () => void
  }
  secondary: {
    label: string
    href?: string
    onClick?: () => void
  }
  align?: 'left' | 'center'
  stackedOnMobile?: boolean
}

const AFCTAGroup = ({
  primary,
  secondary,
  align = 'left',
  stackedOnMobile = true,
}: AFCTAGroupProps) => {
  return (
    <Stack
      direction={{ xs: stackedOnMobile ? 'column' : 'row', sm: 'row' }}
      spacing={2}
      sx={{
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        alignItems: stackedOnMobile ? { xs: 'stretch', sm: 'center' } : 'center',
      }}
    >
      <AFButton
        label={primary.label}
        variant="primary"
        href={primary.href}
        onClick={primary.onClick}
      />
      <AFButton
        label={secondary.label}
        variant="outline"
        href={secondary.href}
        onClick={secondary.onClick}
      />
    </Stack>
  )
}

export default AFCTAGroup
