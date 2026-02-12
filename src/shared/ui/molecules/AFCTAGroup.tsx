import Stack from '@mui/material/Stack'
import AFButton from '../atoms/AFButton'

export type AFCTAGroupProps = {
  primary: {
    label: string
    href?: string
    onClick?: () => void
    endIconName?: string
  }
  secondary: {
    label: string
    href?: string
    onClick?: () => void
    endIconName?: string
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
        '& .MuiButton-root': {
          width: { xs: stackedOnMobile ? '100%' : 'auto', sm: 'auto' },
        },
      }}
    >
      <AFButton
        label={primary.label}
        variant="primary"
        href={primary.href}
        onClick={primary.onClick}
        endIconName={primary.endIconName}
      />
      <AFButton
        label={secondary.label}
        variant="outline"
        href={secondary.href}
        onClick={secondary.onClick}
        endIconName={secondary.endIconName}
      />
    </Stack>
  )
}

export default AFCTAGroup
