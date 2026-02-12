import { useEffect, useState } from 'react'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import Link from '@mui/material/Link'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import Toolbar from '@mui/material/Toolbar'
import MenuIcon from '@mui/icons-material/Menu'
import AFButton from '../atoms/AFButton'
import AFTypography from '../atoms/AFTypography'

export type AFHeaderLink = {
  label: string
  href: string
}

export type AFHeaderProps = {
  brandName?: string
  links: AFHeaderLink[]
  cta?: { label: string; href: string }
}

const AFHeader = ({ brandName = 'AuronForge', links, cta }: AFHeaderProps) => {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY >= 24)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AppBar
      position="fixed"
      elevation={0}
      color="transparent"
      sx={{
        borderBottom: scrolled ? '1px solid rgba(91, 188, 255, 0.15)' : '1px solid transparent',
        transition: 'all 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        backgroundColor: scrolled ? 'rgba(11, 15, 20, 0.75)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
      }}
    >
      <Toolbar sx={{ minHeight: { xs: 64, md: 72 } }}>
        <div className="container" style={{ width: '100%' }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 3,
            }}
          >
            <Link href="#top" underline="none" color="inherit" sx={{ display: 'flex' }}>
              <AFTypography variant="h3">{brandName}</AFTypography>
            </Link>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3, alignItems: 'center' }}>
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  underline="none"
                  color="inherit"
                  sx={{ fontWeight: 500, fontSize: 15 }}
                >
                  {link.label}
                </Link>
              ))}
            </Box>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
              {cta && <AFButton label={cta.label} href={cta.href} variant="primary" />}
            </Box>

            <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center' }}>
              <IconButton
                color="inherit"
                aria-label="Abrir menu"
                onClick={() => setDrawerOpen(true)}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          </Box>
        </div>
      </Toolbar>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 280, padding: 2 }} role="presentation">
          <AFTypography variant="h3">{brandName}</AFTypography>
          <List sx={{ marginTop: 2 }}>
            {links.map((link) => (
              <ListItem key={link.href} disablePadding>
                <ListItemButton component="a" href={link.href}>
                  <ListItemText primary={link.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          {cta && (
            <Box sx={{ marginTop: 2 }}>
              <AFButton label={cta.label} href={cta.href} variant="primary" fullWidth />
            </Box>
          )}
        </Box>
      </Drawer>
    </AppBar>
  )
}

export default AFHeader
