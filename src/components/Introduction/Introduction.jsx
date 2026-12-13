import { Box, Container, Grid, Typography } from '@mui/material';
import { brand, profile } from '../../data';
import useScrollAway from '../../hooks/useScrollAway';
import CinematicText from '../common/CinematicText';
import DataIcon from '../common/DataIcon';
import PlaceholderText from '../common/PlaceholderText';
import Reveal from '../common/Reveal';
import OverviewMetrics from '../Overview/OverviewMetrics';
import ExpertiseGrid from './ExpertiseGrid';
import WatchFilmButton from '../Showreel/WatchFilmButton';

const META = [
  { icon: 'organization', value: profile.organization, image: brand.mark },
  { icon: 'location', value: [profile.workMode, profile.location].filter(Boolean).join(' · ') },
  { icon: 'domain', value: profile.domain },
].filter((item) => item.value);

function MetaLine() {
  return (
    <Box
      component="ul"
      sx={{ listStyle: 'none', m: 0, p: 0, mt: 2.5, display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 1 }}
    >
      {META.map((item) => (
        <Box
          component="li"
          key={item.icon}
          sx={{ display: 'flex', alignItems: 'center', gap: 0.85, color: 'text.secondary', fontSize: '0.92rem' }}
        >
          {item.image ? (
            <Box component="img" src={item.image} alt="" aria-hidden sx={{ width: 18, height: 18, objectFit: 'contain', flexShrink: 0 }} />
          ) : (
            <Box sx={{ display: 'flex', color: 'custom.accent', flexShrink: 0 }}>
              <DataIcon name={item.icon} size={15} />
            </Box>
          )}
          <PlaceholderText>{item.value}</PlaceholderText>
        </Box>
      ))}
    </Box>
  );
}

/** Company logo beside the document title: the page is presented as SNR Edatas work. */
function BrandLockup() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: { xs: 1.5, sm: 2.5 }, mb: { xs: 3, md: 4 } }}>
      <Box component="img" src={brand.logo} alt={brand.name} sx={{ height: { xs: 44, md: 60 }, width: 'auto', display: 'block' }} />
      <Box aria-hidden sx={{ width: '1px', height: 32, bgcolor: 'divider', display: { xs: 'none', sm: 'block' } }} />
      <Typography variant="overline" component="p" sx={{ m: 0 }}>
        {profile.documentTitle}
      </Typography>
    </Box>
  );
}

/** Opening: who and where, then areas of expertise beside the numbers at a glance. */
export default function Introduction() {
  const heroRef = useScrollAway();

  return (
    <Box component="section" id="overview" aria-labelledby="overview-heading" sx={{ scrollMarginTop: 64 }}>
      <Container ref={heroRef} sx={{ pt: { xs: 5, md: 9 }, willChange: 'transform, opacity', '@media print': { transform: 'none !important', opacity: '1 !important' } }}>
        <Reveal>
          <BrandLockup />
        </Reveal>

        <Grid container columnSpacing={{ xs: 0, md: 8 }} rowSpacing={4} sx={{ alignItems: 'flex-end' }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <CinematicText
              text={profile.name}
              component="h1"
              id="overview-heading"
              sx={(theme) => ({ ...theme.typography.h1, m: 0 })}
            />
            <Reveal delay={450}>
              <Typography component="p" sx={{ mt: 1, fontSize: { xs: '1.15rem', md: '1.35rem' }, color: 'text.secondary' }}>
                <PlaceholderText>{profile.designation}</PlaceholderText>
              </Typography>
              <MetaLine />
            </Reveal>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Reveal delay={650}>
              <Typography
                variant="editorial"
                sx={{
                  maxWidth: '46ch',
                  ml: { md: 'auto' },
                  fontSize: { xs: '1.05rem', md: '1.15rem' },
                  lineHeight: 1.6,
                  color: 'text.primary',
                  pl: 2.5,
                  borderLeft: 2,
                  borderColor: 'custom.accent',
                }}
              >
                {profile.introduction}
              </Typography>
            </Reveal>
          </Grid>
        </Grid>
      </Container>

      {/* Areas of expertise beside the numbers at a glance. It sits
          above the opening, which drifts down slightly as the page scrolls. */}
      <Box sx={{ position: 'relative', zIndex: 1, bgcolor: 'background.default', mt: { xs: 5, md: 8 } }}>
        <Container>
          <Grid container columnSpacing={{ xs: 0, lg: 5 }} rowSpacing={4} sx={{ alignItems: 'stretch' }}>
            <Grid size={{ xs: 12, lg: 7 }} sx={{ display: 'flex', flexDirection: 'column' }}>
              <Typography variant="overline" component="p" sx={{ mb: 2, color: 'custom.accent' }}>
                Areas of expertise
              </Typography>
              <Box sx={{ flex: 1 }}>
                <ExpertiseGrid />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, lg: 5 }} sx={{ display: 'flex', flexDirection: 'column' }}>
              {/* The film link is pulled into the overline's height so both columns still start level. */}
              <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
                <Typography variant="overline" component="p" sx={{ color: 'custom.accent' }}>
                  At a glance
                </Typography>
                <Box sx={{ height: 0, display: 'flex', alignItems: 'center' }}>
                  <WatchFilmButton />
                </Box>
              </Box>
              <Box sx={{ flex: 1 }}>
                <OverviewMetrics />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
