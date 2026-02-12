import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import AFIcon from '../atoms/AFIcon'
import AFTypography from '../atoms/AFTypography'

export type AFFooterLink = {
  label: string
  href: string
}

export type AFFooterSocial = {
  iconName: string
  href: string
}

export type AFFooterProps = {
  brandName: string
  brandDescription?: string
  links?: AFFooterLink[]
  socials?: AFFooterSocial[]
  copyright?: string
}

const AFFooter = ({
  brandName,
  brandDescription,
  links = [],
  socials = [],
  copyright,
}: AFFooterProps) => {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: '1px solid rgba(31, 42, 58, 0.8)',
        paddingY: { xs: 4, md: 6 },
        backgroundColor: 'rgba(11, 15, 20, 0.9)',
      }}
    >
      <div className="container">
        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', md: '2fr 1fr 1fr' },
            alignItems: 'start',
          }}
        >
          <Box sx={{ display: 'grid', gap: 1 }}>
            <AFTypography variant="h3">{brandName}</AFTypography>
            {brandDescription && (
              <AFTypography variant="body" muted>
                {brandDescription}
              </AFTypography>
            )}
          </Box>

          {links.length > 0 && (
            <Box sx={{ display: 'grid', gap: 1 }}>
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  underline="none"
                  color="inherit"
                  sx={{ fontWeight: 500 }}
                >
                  {link.label}
                </Link>
              ))}
            </Box>
          )}

          {socials.length > 0 && (
            <Box sx={{ display: 'flex', gap: 2 }}>
              {socials.map((social) => (
                <Link
                  key={social.href}
                  href={social.href}
                  underline="none"
                  color="inherit"
                  aria-label={social.iconName}
                >
                  <AFIcon name={social.iconName} tone="muted" size={22} />
                </Link>
              ))}
            </Box>
          )}
        </Box>

        {copyright && (
          <Box sx={{ marginTop: 3 }}>
            <AFTypography variant="caption" muted>
              {copyright}
            </AFTypography>
          </Box>
        )}
      </div>
    </Box>
  )
}

export default AFFooter
