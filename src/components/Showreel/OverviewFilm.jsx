import { Dialog } from '@mui/material';
import FilmPlayer from './FilmPlayer';

/** Full-screen dialog for the overview film; audio stops as soon as it closes. */
export default function OverviewFilm({ open, onClose }) {
  return (
    <Dialog
      fullScreen
      open={open}
      onClose={onClose}
      aria-labelledby="film-title"
      slotProps={{ paper: { sx: { bgcolor: '#08111F', backgroundImage: 'none' } } }}
    >
      {open && <FilmPlayer onClose={onClose} />}
    </Dialog>
  );
}
