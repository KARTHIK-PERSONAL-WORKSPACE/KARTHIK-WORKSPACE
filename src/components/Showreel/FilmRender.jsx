import { Box } from '@mui/material';
import { renderScore } from './ambientScore';
import { film } from './film';
import FilmPlayer from './FilmPlayer';

// For the renderer: the film's timeline and the offline music.
if (typeof window !== 'undefined') window.__filmRender = { film, renderScore };

/**
 * The overview film alone, edge to edge, with no controls or audio. Opened
 * at ?render-film by scripts/render-film.mjs, which steps its clock frame by
 * frame and records it to MP4 with ffmpeg.
 */
export default function FilmRender() {
  return (
    <Box sx={{ position: 'fixed', inset: 0, bgcolor: '#08111F' }}>
      <FilmPlayer render onClose={() => {}} />
    </Box>
  );
}
