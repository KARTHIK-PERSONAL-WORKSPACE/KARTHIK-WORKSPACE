import { Box, ButtonBase, Typography } from '@mui/material';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { profile } from '../../data';
import useReveal from '../../hooks/useReveal';
import DataIcon from '../common/DataIcon';
import { EASE_OUT } from '../common/motion';
import ExpertiseDrawer from './ExpertiseDrawer';

const STAGGER = 90;

/**
 * Areas of expertise as one joined grid: an icon, the area and its main
 * technologies. Selecting an area opens a short overview in a side panel.
 */
export default function ExpertiseGrid() {
  const [ref, visible] = useReveal();
  const [openId, setOpenId] = useState(null);
  const items = profile.expertise ?? [];
  if (!items.length) return null;

  const openArea = items.find((item) => item.id === openId) ?? null;
  const openLayer = openArea ? (profile.expertiseLayers ?? []).find((layer) => layer.id === openArea.layer) : null;

  return (
    <>
      <Box
        ref={ref}
        component="ul"
        aria-label="Areas of expertise"
        sx={{
          listStyle: 'none',
          m: 0,
          p: 0,
          height: '100%',
          display: 'grid',
          gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' },
          gridAutoRows: '1fr',
          gap: '1px',
          bgcolor: 'divider',
          border: 1,
          borderColor: 'divider',
          borderRadius: 2,
          overflow: 'hidden',
        }}
      >
        {items.map((item, index) => (
          <Box
            component="li"
            key={item.id}
            sx={{
              display: 'flex',
              bgcolor: 'background.paper',
              opacity: visible ? 1 : 0,
              transform: visible ? 'none' : 'translateY(8px)',
              transition: `opacity 600ms ease ${index * STAGGER}ms, transform 800ms ${EASE_OUT} ${index * STAGGER}ms`,
              '@media print': { opacity: 1, transform: 'none' },
              '@media (prefers-reduced-motion: reduce)': { transform: 'none', transition: 'opacity 300ms ease' },
            }}
          >
            <ButtonBase
              onClick={() => setOpenId(item.id)}
              aria-haspopup="dialog"
              aria-label={`${item.label}: ${item.detail}. Open overview`}
              sx={(theme) => ({
                flex: 1,
                minWidth: 0,
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                justifyContent: 'center',
                textAlign: 'left',
                gap: 0.75,
                p: { xs: 2, md: 2.5 },
                transition: 'background-color 200ms ease',
                '&:hover': { bgcolor: 'custom.accentSoft' },
                '&:hover .area-arrow': { opacity: 1, transform: 'none' },
                '&.Mui-focusVisible': { outline: `2px solid ${theme.palette.custom.accent}`, outlineOffset: -2 },
              })}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'custom.accent' }}>
                <DataIcon name={item.icon} size={18} strokeWidth={1.7} />
                <Typography component="span" sx={{ fontSize: { xs: '1.05rem', md: '1.2rem' }, fontWeight: 600, lineHeight: 1.2, color: 'text.primary' }}>
                  {item.label}
                </Typography>
              </Box>
              <Typography component="span" variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>
                {item.detail}
              </Typography>
              <Box
                className="area-arrow"
                aria-hidden
                sx={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  display: 'flex',
                  color: 'custom.accent',
                  opacity: 0,
                  transform: 'translate(-3px, 3px)',
                  transition: 'opacity 200ms ease, transform 250ms ease',
                }}
              >
                <ArrowUpRight size={15} />
              </Box>
            </ButtonBase>
          </Box>
        ))}
      </Box>

      <ExpertiseDrawer area={openArea} layer={openLayer} onClose={() => setOpenId(null)} />
    </>
  );
}
