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
        borderTop: '1px solid rgba(91, 188, 255, 0.15)',
        paddingY: { xs: 5, md: 7 },
        marginTop: { xs: 4, md: 6 },
        backgroundColor: 'rgba(11, 15, 20, 0.6)',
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
                  sx={{
                    fontWeight: 500,
                    transition: 'color 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    '&:hover': {
                      color: 'primary.main',
                    },
                  }}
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
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    transition: 'all 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                    },
                  }}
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
