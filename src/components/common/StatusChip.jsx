import { Box } from '@mui/material';
import { memo } from 'react';

const TONES = {
  accent: { color: 'custom.accent', dot: 'custom.accent' },
  success: { color: 'custom.success', dot: 'custom.success' },
  warning: { color: 'custom.warning', dot: 'custom.warning' },
  neutral: { color: 'custom.inkMuted', dot: 'custom.borderStrong' },
};

/** Quiet status label: coloured dot + text, no filled pill. */
function StatusChip({ status }) {
  const tone = TONES[status.tone] ?? TONES.neutral;
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.75,
        fontSize: '0.8rem',
        fontWeight: 500,
        color: tone.color,
        whiteSpace: 'nowrap',
      }}
    >
      <Box
        component="span"
        aria-hidden
        sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: tone.dot, flexShrink: 0 }}
      />
      {status.label}
    </Box>
  );
}

export default memo(StatusChip);
