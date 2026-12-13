import { Box, Typography } from '@mui/material';
import { timeline } from '../../data';
import useReveal from '../../hooks/useReveal';
import { EASE_OUT } from '../common/motion';
import PlaceholderText from '../common/PlaceholderText';

const STEP = 36; // px each milestone rises above the one before (wide screens)
const GAP = 24; // px between cards (wide screens)

/**
 * The journey as a rising staircase. On wide screens the first milestone sits
 * lowest and each later one steps higher, with all cards sharing one baseline,
 * so the layout itself reads as growth. Dashed links join the steps. Below
 * that width the cards stack in order, joined by a dashed line.
 */
export default function Timeline() {
  const [ref, visible] = useReveal();
  const count = timeline.length;

  return (
    <Box ref={ref}>
      <Box
        component="ol"
        sx={{
          listStyle: 'none',
          m: 0,
          p: 0,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: `repeat(${count}, minmax(0, 1fr))` },
          columnGap: `${GAP}px`,
          alignItems: 'stretch',
        }}
      >
        {timeline.map((milestone, index) => {
          const isLast = index === count - 1;
          const delay = 120 + index * 140;
          const dash = {
            content: '""',
            position: 'absolute',
            borderColor: 'custom.accent',
            borderStyle: 'dashed',
            borderWidth: 0,
            opacity: visible ? 0.7 : 0,
            transition: `opacity 400ms ease ${delay + 450}ms`,
            '@media print': { opacity: 0.7 },
          };

          return (
            <Box
              component="li"
              key={milestone.id}
              sx={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                // Each step starts higher than the last; bottoms stay level.
                mt: { xs: 0, lg: `${(count - 1 - index) * STEP}px` },
                pb: { xs: isLast ? 0 : 3, lg: 0 },
                breakInside: 'avoid',
                opacity: visible ? 1 : 0,
                transform: visible ? 'none' : 'translateY(24px)',
                transition: `opacity 600ms ease ${delay}ms, transform 900ms ${EASE_OUT} ${delay}ms`,
                '@media print': { opacity: 1, transform: 'none' },
                '@media (prefers-reduced-motion: reduce)': { transform: 'none', transition: 'opacity 300ms ease' },
                ...(!isLast && {
                  '&::after': {
                    ...dash,
                    // Stacked: a short vertical dash between cards. Wide: a dash across the gap.
                    left: { xs: 40, lg: '100%' },
                    bottom: { xs: 0, lg: 'auto' },
                    top: { xs: 'auto', lg: 46 },
                    width: { xs: 0, lg: GAP },
                    height: { xs: 24, lg: 0 },
                    borderLeftWidth: { xs: 1.5, lg: 0 },
                    borderTopWidth: { xs: 0, lg: 1.5 },
                  },
                }),
              }}
            >
              <Box
                sx={(theme) => ({
                  flex: 1,
                  p: { xs: 2.5, lg: 2.5 },
                  bgcolor: 'background.paper',
                  border: 1,
                  borderColor: milestone.current ? 'custom.accent' : 'divider',
                  borderRadius: 2,
                  boxShadow: milestone.current ? `0 0 0 3px ${theme.palette.custom.accentSoft}` : 'none',
                  transition: `transform 400ms ${EASE_OUT}, box-shadow 400ms ${EASE_OUT}`,
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: `${milestone.current ? `0 0 0 3px ${theme.palette.custom.accentSoft}, ` : ''}0 18px 36px -26px rgba(14, 27, 51, 0.45)`,
                  },
                  '@media (prefers-reduced-motion: reduce)': { '&:hover': { transform: 'none' } },
                })}
              >
                <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1.25 }}>
                  <Typography
                    component="span"
                    aria-hidden
                    sx={{ fontSize: { xs: '2.4rem', lg: '2.6rem' }, fontWeight: 300, lineHeight: 0.9, letterSpacing: '-0.03em', color: 'custom.accent', flexShrink: 0 }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </Typography>
                  <Typography
                    variant="mono"
                    component="p"
                    sx={{ fontSize: '0.64rem', lineHeight: 1.45, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'custom.accent', pb: '2px' }}
                  >
                    {milestone.tag}
                  </Typography>
                </Box>

                <Typography variant="h5" component="h4" sx={{ mt: 2, fontSize: '1.02rem', fontWeight: 600, lineHeight: 1.3 }}>
                  {milestone.title}
                </Typography>
                <Typography variant="mono" component="p" sx={{ mt: 0.5, fontSize: '0.7rem', color: milestone.current ? 'custom.accent' : 'custom.inkMuted' }}>
                  <PlaceholderText>{milestone.period}</PlaceholderText>
                </Typography>
                {milestone.points?.length > 0 && (
                  <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 1.5, p: 0, display: 'flex', flexDirection: 'column', gap: 0.6 }}>
                    {milestone.points.map((point) => (
                      <Box
                        component="li"
                        key={point}
                        sx={{
                          position: 'relative',
                          pl: 1.75,
                          fontSize: '0.86rem',
                          lineHeight: 1.5,
                          color: 'text.secondary',
                          // Small accent dash as the bullet.
                          '&::before': {
                            content: '""',
                            position: 'absolute',
                            left: 0,
                            top: '0.72em',
                            width: 7,
                            height: '1.5px',
                            bgcolor: 'custom.accent',
                          },
                        }}
                      >
                        <PlaceholderText>{point}</PlaceholderText>
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
