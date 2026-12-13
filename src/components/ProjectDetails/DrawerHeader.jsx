import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import { ChevronLeft, ChevronRight, Link2, X } from 'lucide-react';

/** Sticky drawer header: position, prev/next, copy link and close. */
export default function DrawerHeader({ project, position, total, previous, next, onNavigate, onCopyLink, onClose }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 0.5,
        px: { xs: 2, sm: 3 },
        height: 56,
        flexShrink: 0,
        borderBottom: 1,
        borderColor: 'divider',
        bgcolor: 'background.default',
      }}
    >
      <Typography variant="mono" sx={{ color: 'custom.inkMuted', flex: 1 }}>
        Project {project.number}
        {position > 0 && (
          <Box component="span" sx={{ ml: 1, opacity: 0.7 }}>
            · {position} of {total}
          </Box>
        )}
      </Typography>

      <Tooltip title="Previous project (←)">
        <span>
          <IconButton size="small" aria-label="Previous project" disabled={!previous} onClick={() => onNavigate(previous.id)}>
            <ChevronLeft size={18} />
          </IconButton>
        </span>
      </Tooltip>
      <Tooltip title="Next project (→)">
        <span>
          <IconButton size="small" aria-label="Next project" disabled={!next} onClick={() => onNavigate(next.id)}>
            <ChevronRight size={18} />
          </IconButton>
        </span>
      </Tooltip>
      <Tooltip title="Copy link to this project">
        <IconButton size="small" aria-label="Copy link to this project" onClick={onCopyLink}>
          <Link2 size={17} />
        </IconButton>
      </Tooltip>
      <Box sx={{ width: '1px', height: 20, bgcolor: 'divider', mx: 0.75 }} />
      <IconButton size="small" aria-label="Close project details" onClick={onClose}>
        <X size={19} />
      </IconButton>
    </Box>
  );
}
