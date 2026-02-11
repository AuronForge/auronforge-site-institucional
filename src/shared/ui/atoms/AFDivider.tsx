import Divider from '@mui/material/Divider'

export type AFDividerProps = {
  orientation?: 'horizontal' | 'vertical'
  opacity?: number
}

const AFDivider = ({ orientation = 'horizontal', opacity = 0.8 }: AFDividerProps) => {
  return (
    <Divider
      orientation={orientation}
      sx={{
        borderColor: 'divider',
        opacity,
      }}
    />
  )
}

export default AFDivider
