import { Box, ButtonBase, Typography } from '@mui/material';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { metrics } from '../../data';
import useReveal from '../../hooks/useReveal';
import CountUp from '../common/CountUp';
import { EASE_OUT } from '../common/motion';
import PlaceholderText from '../common/PlaceholderText';
import MetricDialog from './MetricDialog';

/**
 * Four numbers in a 2 × 2 joined grid: label, number, one-line caption.
 * Selecting a number opens a modal that explains what is behind it.
 */
export default function OverviewMetrics() {
  const [ref, visible] = useReveal();
  const [openId, setOpenId] = useState(null);
  const open = metrics.find((metric) => metric.id === openId) ?? null;

  return (
    <>
      <Box
        ref={ref}
        role="group"
        aria-label="Overview"
        sx={{
          m: 0,
          height: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gridAutoRows: '1fr',
          gap: '1px',
          bgcolor: 'divider',
          border: 1,
          borderColor: 'divider',
          borderRadius: 2,
          overflow: 'hidden',
        }}
      >
        {metrics.map((metric, index) => (
          <ButtonBase
            key={metric.id}
            onClick={() => setOpenId(metric.id)}
            aria-haspopup="dialog"
            aria-label={`${metric.label}: ${metric.value}. Open overview`}
            sx={(theme) => ({
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              textAlign: 'left',
              p: { xs: 2, md: 2.75 },
              bgcolor: 'background.paper',
              minWidth: 0,
              transition: 'background-color 200ms ease',
              '&:hover': { bgcolor: 'custom.accentSoft' },
              '&.Mui-focusVisible': { outline: `2px solid ${theme.palette.custom.accent}`, outlineOffset: -2 },
              '& > *': {
                opacity: visible ? 1 : 0,
                transform: visible ? 'none' : 'translateY(8px)',
                transition: `opacity 600ms ease ${index * 90}ms, transform 800ms ${EASE_OUT} ${index * 90}ms`,
              },
              // The arrow shows on hover only (listed after the entrance rule so it wins).
              '& > .metric-arrow': { opacity: 0, transform: 'translate(-3px, 3px)', transition: 'opacity 200ms ease, transform 250ms ease' },
              '&:hover > .metric-arrow': { opacity: 1, transform: 'none' },
              '@media print': { '& > *': { opacity: 1, transform: 'none' }, '& > .metric-arrow': { display: 'none' } },
            })}
          >
            <Typography component="span" variant="overline" sx={{ order: 1, lineHeight: 1.5 }}>
              {metric.label}
            </Typography>
            <Typography
              component="span"
              sx={{
                order: 2,
                m: 0,
                mt: 0.75,
                fontSize: { xs: '1.6rem', md: '2.1rem' },
                fontWeight: 400,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                color: 'text.primary',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              <CountUp value={metric.value} />
            </Typography>
            <Typography component="span" variant="caption" sx={{ order: 3, m: 0, mt: 0.75 }}>
              <PlaceholderText>{metric.caption}</PlaceholderText>
            </Typography>
            <Box
              className="metric-arrow"
              aria-hidden
              sx={{ position: 'absolute', top: 12, right: 12, display: 'flex', color: 'custom.accent' }}
            >
              <ArrowUpRight size={15} />
            </Box>
          </ButtonBase>
        ))}
      </Box>
      <MetricDialog metric={open} onClose={() => setOpenId(null)} />
    </>
  );
}
