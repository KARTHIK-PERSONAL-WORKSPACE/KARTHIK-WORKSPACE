import { Box } from '@mui/material';
import useReveal from '../../hooks/useReveal';
import { revealStyle } from './motion';

/** Fades, lifts and focuses its content into place the first time it enters view. */
export default function Reveal({ children, delay = 0, distance = 18, component = 'div', sx }) {
  const [ref, visible] = useReveal();

  return (
    <Box ref={ref} component={component} className={visible ? 'is-revealed' : undefined} sx={{ ...revealStyle(visible, { delay, distance }), ...sx }}>
      {children}
    </Box>
  );
}
