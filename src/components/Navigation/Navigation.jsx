import { AppBar, Box, Container, IconButton, Toolbar, Tooltip } from '@mui/material';
import { Menu, Printer } from 'lucide-react';
import { useRef, useState } from 'react';
import { navigation } from '../../data';
import useActiveSection from '../../hooks/useActiveSection';
import { scrollToSection } from '../../utils/scroll';
import { layout } from '../../theme/tokens';
import MobileMenu from './MobileMenu';
import NavLinks from './NavLinks';
import { fadeDownKeyframes, EASE_OUT } from '../common/motion';

const SECTION_IDS = navigation.map((item) => item.id);

export default function Navigation() {
  const activeId = useActiveSection(SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);
  const pendingSection = useRef(null);

  // The mobile menu locks page scroll while open, so scrolling waits until
  // its exit transition has finished.
  const handleMenuNavigate = (id) => {
    pendingSection.current = id;
    setMenuOpen(false);
  };

  const handleMenuExited = () => {
    if (pendingSection.current) scrollToSection(pendingSection.current);
    pendingSection.current = null;
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="inherit"
      sx={{
        bgcolor: 'rgba(248, 247, 243, 0.92)',
        backdropFilter: 'saturate(160%) blur(8px)',
        displayPrint: 'none',
        animation: `${fadeDownKeyframes} 900ms ${EASE_OUT} both`,
        '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
      }}
    >
      <Container>
        <Toolbar disableGutters sx={{ minHeight: `${layout.navHeight}px !important`, gap: 2 }}>
          <Box sx={{ flex: 1 }} />

          <Box component="nav" aria-label="Primary" sx={{ display: { xs: 'none', md: 'block' } }}>
            <NavLinks items={navigation} activeId={activeId} onNavigate={scrollToSection} />
          </Box>

          <Tooltip title="Print or save as PDF">
            <IconButton aria-label="Print or save as PDF" onClick={() => window.print()} size="small">
              <Printer size={18} strokeWidth={1.75} />
            </IconButton>
          </Tooltip>

          <IconButton
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            size="small"
            sx={{ display: { md: 'none' } }}
          >
            <Menu size={20} strokeWidth={1.75} />
          </IconButton>
        </Toolbar>
      </Container>


      <MobileMenu
        open={menuOpen}
        items={navigation}
        activeId={activeId}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleMenuNavigate}
        onExited={handleMenuExited}
      />
    </AppBar>
  );
}
