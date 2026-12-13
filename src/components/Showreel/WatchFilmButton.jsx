import { Box, ButtonBase, Typography } from '@mui/material';
import { Play } from 'lucide-react';
import { useState } from 'react';
import { formatClock } from '../../utils/showreel';
import { film } from './film';
import OverviewFilm from './OverviewFilm';

/** Small "watch the overview" link that opens the full-screen film. */
export default function WatchFilmButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ButtonBase
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        sx={(theme) => ({
          display: 'inline-flex',
          alignItems: 'center',
          gap: 1,
          py: 0.5,
          pl: 0.5,
          pr: 1.25,
          borderRadius: 999,
          color: 'custom.accent',
          transition: 'background-color 200ms ease',
          '&:hover': { bgcolor: 'custom.accentSoft' },
          '&:hover .film-play': { transform: 'scale(1.08)' },
          '&.Mui-focusVisible': { outline: `2px solid ${theme.palette.custom.accent}`, outlineOffset: 2 },
          '@media print': { display: 'none' },
        })}
      >
        <Box
          className="film-play"
          sx={{ width: 26, height: 26, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'custom.accent', color: '#fff', transition: 'transform 250ms ease' }}
        >
          <Play size={12} fill="currentColor" style={{ marginLeft: 2 }} />
        </Box>
        <Typography component="span" sx={{ fontSize: '0.82rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
          Watch the overview
          <Box component="span" sx={{ ml: 0.75, fontWeight: 400, color: 'custom.inkMuted', fontVariantNumeric: 'tabular-nums' }}>
            {formatClock(film.total)}
          </Box>
        </Typography>
      </ButtonBase>
      <OverviewFilm open={open} onClose={() => setOpen(false)} />
    </>
  );
}
