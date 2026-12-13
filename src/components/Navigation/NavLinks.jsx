import { Box, ButtonBase } from '@mui/material';

/** Desktop section links with an underline marking the active section. */
export default function NavLinks({ items, activeId, onNavigate }) {
  return (
    <Box component="ul" sx={{ display: 'flex', gap: 0.5, listStyle: 'none', m: 0, p: 0 }}>
      {items.map((item) => {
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
                position: 'relative',
                px: 1.5,
                height: 36,
                borderRadius: 1,
                fontSize: '0.875rem',
                fontWeight: 500,
                color: active ? 'text.primary' : 'custom.inkMuted',
                transition: 'color 140ms ease',
                '&:hover': { color: 'text.primary' },
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  left: 12,
                  right: 12,
                  bottom: 2,
                  height: 1.5,
                  bgcolor: 'custom.accent',
                  transform: active ? 'scaleX(1)' : 'scaleX(0)',
                  transformOrigin: 'left',
                  transition: 'transform 200ms ease',
                },
              }}
            >
              {item.label}
            </ButtonBase>
          </li>
        );
      })}
    </Box>
  );
}
