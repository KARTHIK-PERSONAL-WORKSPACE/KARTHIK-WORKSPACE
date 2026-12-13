import { Box, ButtonBase, Drawer, IconButton, Typography } from '@mui/material';
import { X } from 'lucide-react';

/** Compact top sheet with the section links for small screens. */
export default function MobileMenu({ open, items, activeId, onClose, onNavigate, onExited }) {
  return (
    <Drawer
      anchor="top"
      open={open}
      onClose={onClose}
      disableRestoreFocus
      slotProps={{
        paper: { sx: { borderLeft: 0, borderBottom: 1, borderColor: 'divider' } },
        transition: { onExited },
      }}
    >
      <Box component="nav" aria-label="Primary" sx={{ px: 2.5, pt: 1.5, pb: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="overline">Sections</Typography>
          <IconButton aria-label="Close navigation menu" onClick={onClose} size="small">
            <X size={20} strokeWidth={1.75} />
          </IconButton>
        </Box>
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
          {items.map((item, index) => {
            const active = item.id === activeId;
            return (
              <li key={item.id}>
                <ButtonBase
                  component="a"
                  href={`#${item.id}`}
                  aria-current={active ? 'location' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(item.id);
                  }}
                  sx={{
                    width: '100%',
                    justifyContent: 'flex-start',
                    gap: 2,
                    py: 1.5,
                    borderTop: 1,
                    borderColor: 'divider',
                    fontSize: '1.05rem',
                    fontWeight: 500,
                    color: active ? 'custom.accent' : 'text.primary',
                  }}
                >
                  <Typography variant="mono" sx={{ color: 'custom.inkMuted', width: 20 }}>
                    {String(index + 1).padStart(2, '0')}
                  </Typography>
                  {item.label}
                </ButtonBase>
              </li>
            );
          })}
        </Box>
      </Box>
    </Drawer>
  );
}
