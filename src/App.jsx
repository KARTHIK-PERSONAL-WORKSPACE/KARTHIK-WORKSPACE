import { Box } from '@mui/material';
import Contributions from './components/Contributions/Contributions';
import FieldOperations from './components/FieldOperations/FieldOperations';
import Introduction from './components/Introduction/Introduction';
import Journey from './components/Journey/Journey';
import Navigation from './components/Navigation/Navigation';
import ProjectDirectory from './components/ProjectDirectory/ProjectDirectory';
import TechnicalExposure from './components/TechnicalExposure/TechnicalExposure';
import { visuallyHidden } from './theme/a11y';

const skipLinkSx = {
  ...visuallyHidden,
  '&:focus': {
    position: 'fixed',
    top: 8,
    left: 8,
    width: 'auto',
    height: 'auto',
    clip: 'auto',
    zIndex: 2000,
    px: 2,
    py: 1,
    bgcolor: 'custom.ink',
    color: 'common.white',
    borderRadius: 1,
  },
};

export default function App() {
  return (
    <>
      <Box component="a" href="#main" sx={skipLinkSx}>
        Skip to content
      </Box>
      <Navigation />
      <Box component="main" id="main" sx={{ pb: { xs: 6, md: 10 } }}>
        <Introduction />
        <Journey />
        <ProjectDirectory />
        <TechnicalExposure />
        <Contributions />
        <FieldOperations />
      </Box>
    </>
  );
}
