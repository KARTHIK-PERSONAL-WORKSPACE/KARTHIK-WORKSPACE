import { Box, Container, Grid, Typography } from '@mui/material';
import useReveal from '../../hooks/useReveal';
import CinematicText from './CinematicText';
import { DURATION, EASE_OUT, revealStyle } from './motion';
import Reveal from './Reveal';

/**
 * Shared section frame. On first view the top rule draws across, the
 * eyebrow fades in, the title rises word by word and the content follows.
 */
export default function Section({ id, index, eyebrow, title, description, aside, children, sx }) {
  const headingId = `${id}-heading`;
  const [ref, visible] = useReveal();

  return (
    <Box component="section" id={id} aria-labelledby={headingId} sx={{ scrollMarginTop: 64, py: { xs: 7, md: 10 }, ...sx }}>
      <Container>
        <Grid
          ref={ref}
          container
          columnSpacing={{ xs: 0, md: 6 }}
          rowSpacing={2}
          sx={{
            position: 'relative',
            pt: 2.5,
            mb: { xs: 4, md: 6 },
            // The rule draws from left to right instead of simply appearing.
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '1px',
              bgcolor: 'custom.ink',
              transformOrigin: 'left center',
              transform: visible ? 'scaleX(1)' : 'scaleX(0)',
              transition: `transform 1400ms ${EASE_OUT}`,
              '@media (prefers-reduced-motion: reduce)': { transform: 'none', transition: 'none' },
              '@media print': { transform: 'none' },
            },
          }}
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="overline" component="p" sx={{ mb: 1.5, ...revealStyle(visible, { delay: 150, distance: 8, blur: 0 }) }}>
              <Box component="span" sx={{ fontFamily: (theme) => theme.typography.mono.fontFamily, mr: 1.5, color: 'custom.accent' }}>
                {index}
              </Box>
              {eyebrow}
            </Typography>
            <CinematicText text={title} component="h2" id={headingId} delay={250} stagger={70} sx={(theme) => ({ ...theme.typography.h2, m: 0 })} />
          </Grid>
          {(description || aside) && (
            <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex', alignItems: 'flex-end' }}>
              <Box sx={{ width: '100%', ...revealStyle(visible, { delay: 450 }) }}>
                {description && (
                  <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: '52ch' }}>
                    {description}
                  </Typography>
                )}
                {aside}
              </Box>
            </Grid>
          )}
        </Grid>
        <Reveal delay={Math.round(DURATION.quick * 2)} distance={24}>
          {children}
        </Reveal>
      </Container>
    </Box>
  );
}
