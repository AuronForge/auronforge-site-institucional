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
        paddingY: { xs: 1.9, md: 2.6 },
        marginTop: { xs: 1.5, md: 2.25 },
        backgroundColor: 'rgba(17, 26, 41, 0.65)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
      }}
    >
      <div className="container af-container-pad">
        <Box
          sx={{
            display: 'grid',
            gap: { xs: 2, md: 3 },
            gridTemplateColumns: { xs: '1fr', md: 'auto 1fr auto' },
            alignItems: { xs: 'flex-start', md: 'center' },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <AFTypography variant="h3">{brandName}</AFTypography>
            {brandDescription && (
              <AFTypography variant="body" muted>
                {brandDescription}
              </AFTypography>
            )}
          </Box>

          <Box sx={{ textAlign: { xs: 'left', md: 'center' } }}>
            {copyright && (
              <AFTypography variant="caption" muted>
                {copyright}
              </AFTypography>
            )}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'flex-end' }}>
            {links.length > 0 && (
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: { xs: 1.5, md: 2 },
                  alignItems: 'center',
                }}
              >
                {links.map((link) => {
                  const isExternal = link.href.startsWith('http')

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      underline="none"
                      color="inherit"
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      aria-label={isExternal ? `${link.label} (abre em nova aba)` : link.label}
                      sx={{
                        fontWeight: 500,
                        paddingY: 0.5,
                        minHeight: 44,
                        display: 'inline-flex',
                        alignItems: 'center',
                        transition: 'color 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                        '&:hover': {
                          color: 'primary.main',
                        },
                      }}
                    >
                      {link.label}
                    </Link>
                  )
                })}
              </Box>
            )}

            {socials.length > 0 && (
              <Box sx={{ display: 'flex', gap: 2 }}>
                {socials.map((social) => {
                  const isExternal = social.href.startsWith('http')

                  return (
                    <Link
                      key={social.href}
                      href={social.href}
                      underline="none"
                      color="inherit"
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      aria-label={
                        isExternal ? `${social.iconName} (abre em nova aba)` : social.iconName
                      }
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 44,
                        height: 44,
                        transition: 'all 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                        },
                      }}
                    >
                      <AFIcon name={social.iconName} tone="muted" size={22} />
                    </Link>
                  )
                })}
              </Box>
            )}
          </Box>
        </Box>
      </div>
    </Box>
  )
}

export default AFFooter
