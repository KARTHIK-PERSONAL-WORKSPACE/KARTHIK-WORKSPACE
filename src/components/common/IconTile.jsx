import { Box } from '@mui/material';
import { memo } from 'react';
import DataIcon from './DataIcon';

/** Small square icon badge used for categories and work areas. */
function IconTile({ name, size = 28, iconSize = 15, muted = false }) {
  return (
    <Box
      aria-hidden
      sx={{
        width: size,
        height: size,
        flexShrink: 0,
        display: 'grid',
        placeItems: 'center',
        borderRadius: 1,
        bgcolor: muted ? 'custom.neutralSoft' : 'custom.accentSoft',
        color: muted ? 'custom.inkMuted' : 'custom.accent',
      }}
    >
      <DataIcon name={name} size={iconSize} />
    </Box>
  );
}

export default memo(IconTile);
