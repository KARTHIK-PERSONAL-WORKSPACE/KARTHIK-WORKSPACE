import { Box, ButtonBase, Typography } from '@mui/material';
import CountUp from '../common/CountUp';
import DataIcon from '../common/DataIcon';

const toneOf = (theme, id) => theme.palette.areaTones[id] ?? theme.palette.areaTones.default;

/** The total number of technologies, spanning the grid's first column. */
function TotalCell({ areas, total }) {
  return (
    <Box
      sx={{
        gridColumn: { xs: '1 / -1', lg: 'auto' },
        gridRow: { lg: '1 / 3' },
        display: 'flex',
        alignItems: { xs: 'baseline', lg: 'center' },
        gap: 1.25,
        p: { xs: 2, md: 2.5 },
        bgcolor: 'background.paper',
      }}
    >
      <Typography component="p" sx={{ fontSize: { xs: '2.5rem', md: '3.25rem' }, fontWeight: 400, lineHeight: 1, letterSpacing: '-0.03em', color: 'custom.ink' }}>
        <CountUp value={String(total)} />
      </Typography>
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: '0.95rem', color: 'text.primary' }}>Technologies</Typography>
        <Typography sx={{ fontSize: '0.78rem', color: 'custom.inkMuted' }}>across {areas} areas of work</Typography>
      </Box>
    </Box>
  );
}

function AreaCell({ group, selected, dimmed, onSelect }) {
  const count = group.technologies.length;

  return (
    <ButtonBase
      onClick={() => onSelect(selected ? null : group.id)}
      aria-pressed={selected}
      aria-label={`${group.title}: ${count} ${count === 1 ? 'technology' : 'technologies'}. ${selected ? 'Show all technologies' : 'Show only this area'}`}
      sx={(theme) => {
        const tone = toneOf(theme, group.id);
        return {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          justifyContent: 'flex-start',
          textAlign: 'left',
          gap: 1,
          p: { xs: 1.5, md: 2 },
          userSelect: 'text',
          bgcolor: selected ? tone.bg : 'background.paper',
          boxShadow: selected ? `inset 0 0 0 1.5px ${tone.fg}` : 'none',
          opacity: dimmed ? 0.55 : 1,
          transition: 'background-color 160ms ease, box-shadow 160ms ease, opacity 160ms ease',
          '&:hover': { bgcolor: tone.bg },
          '& .tone-icon': { bgcolor: tone.bg, color: tone.fg },
        };
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
        <Box className="tone-icon" sx={{ width: 30, height: 30, display: 'grid', placeItems: 'center', borderRadius: 1, flexShrink: 0 }}>
          <DataIcon name={group.icon} size={15} />
        </Box>
        <Typography component="span" sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' }, fontWeight: 400, lineHeight: 1, letterSpacing: '-0.02em', color: 'text.primary' }}>
          {count}
        </Typography>
      </Box>
      <Typography component="span" sx={{ fontSize: '0.82rem', fontWeight: 500, lineHeight: 1.3, color: 'text.primary' }}>
        {group.title}
      </Typography>
    </ButtonBase>
  );
}

/** Total plus one stat per area, as a single hairline grid. Clicking an area filters the tiles below. */
export default function AreaStats({ groups, total, selectedId, onSelect }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(2, minmax(0, 1fr))',
          md: 'repeat(4, minmax(0, 1fr))',
          lg: `minmax(200px, 1.2fr) repeat(${Math.ceil(groups.length / 2)}, minmax(0, 1fr))`,
        },
        gap: '1px',
        bgcolor: 'divider',
        border: 1,
        borderColor: 'divider',
        borderRadius: 1.5,
        overflow: 'hidden',
      }}
    >
      <TotalCell areas={groups.length} total={total} />
      {groups.map((group) => (
        <AreaCell
          key={group.id}
          group={group}
          selected={group.id === selectedId}
          dimmed={Boolean(selectedId) && selectedId !== group.id}
          onSelect={onSelect}
        />
      ))}
    </Box>
  );
}
