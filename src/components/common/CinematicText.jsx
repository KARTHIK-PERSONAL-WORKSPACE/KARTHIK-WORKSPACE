import { Box } from '@mui/material';
import useReveal from '../../hooks/useReveal';
import { DURATION, EASE_OUT } from './motion';

/**
 * Reveals text word by word: each word rises out of a mask while coming into
 * focus. Screen readers get the plain text once; print shows it static.
 */
export default function CinematicText({ text, component = 'span', delay = 0, stagger = 90, sx, ...rest }) {
  const [ref, visible] = useReveal();
  const words = String(text).split(/\s+/).filter(Boolean);

  return (
    <Box ref={ref} component={component} aria-label={text} sx={sx} {...rest}>
      {words.map((word, index) => (
        <Box
          key={`${word}-${index}`}
          component="span"
          aria-hidden
          sx={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', pb: '0.12em', mb: '-0.12em' }}
        >
          <Box
            component="span"
            sx={{
              display: 'inline-block',
              transform: visible ? 'none' : 'translateY(105%)',
              filter: visible ? 'none' : 'blur(6px)',
              opacity: visible ? 1 : 0,
              transition: `transform ${DURATION.slow}ms ${EASE_OUT}, filter 900ms ease, opacity ${DURATION.base}ms ease`,
              '@media (prefers-reduced-motion: reduce)': { transform: 'none', filter: 'none', opacity: 1, transition: 'none' },
              transitionDelay: `${delay + index * stagger}ms`,
              '@media print': { transform: 'none', filter: 'none', opacity: 1 },
            }}
          >
            {word}
          </Box>
          {index < words.length - 1 && ' '}
        </Box>
      ))}
    </Box>
  );
}
