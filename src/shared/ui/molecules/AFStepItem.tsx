import Box from '@mui/material/Box'
import AFIcon from '../atoms/AFIcon'
import AFTypography from '../atoms/AFTypography'

export type AFStepItemProps = {
  title: string
  description: string
  index?: number
  iconName?: string
}

const AFStepItem = ({ title, description, index, iconName }: AFStepItemProps) => {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        alignItems: 'flex-start',
      }}
    >
      {iconName ? (
        <AFIcon name={iconName} size={28} tone="primary" />
      ) : index !== undefined ? (
        <AFTypography variant="caption" muted>
          {String(index).padStart(2, '0')}
        </AFTypography>
      ) : null}
      <Box sx={{ display: 'grid', gap: 0.5 }}>
        <AFTypography variant="h3">{title}</AFTypography>
        <AFTypography variant="body" muted>
          {description}
        </AFTypography>
      </Box>
    </Box>
  )
}

export default AFStepItem
