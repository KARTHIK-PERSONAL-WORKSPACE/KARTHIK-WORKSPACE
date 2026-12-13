import { Box, Typography, useMediaQuery } from '@mui/material';
import { alpha } from '@mui/material/styles';
import useReveal from '../../hooks/useReveal';
import DataIcon from '../common/DataIcon';
import { EASE_OUT } from '../common/motion';

/*
 * Contributions as a simple line diagram, readable in one glance:
 *
 *                  [ Beyond development ]
 *                            │
 *          ┌─────────────────┼─────────────────┐
 *       [01 Plan]     [02 Build & deliver]  [03 Coordinate]
 *           │                │                 │
 *      responsibility   responsibility    responsibility
 *           │                │                 │
 *          …                …                 …
 *
 * Titles only on screen; descriptions are kept for print. On narrow screens
 * the same tree becomes an indented outline with a trunk on the left.
 */

// Connector colour: navy at low strength, clear enough to read as a diagram.
const LINE = (theme) => alpha(theme.palette.custom.ink, 0.3);
const STROKE = 1.5; // px
const COL_GAP = 28; // px between stage columns
const DROP = 28; // px: connector height above each stage
const LINK = 16; // px: connector between nodes in a column
const RADIUS = 12;

const appear = (visible, delay) => ({
  opacity: visible ? 1 : 0,
  transform: visible ? 'none' : 'translateY(8px)',
  transition: `opacity 600ms ease ${delay}ms, transform 800ms ${EASE_OUT} ${delay}ms`,
  '@media print': { opacity: 1, transform: 'none' },
  '@media (prefers-reduced-motion: reduce)': { transform: 'none', transition: 'opacity 300ms ease' },
});

/** A connector line that draws itself downwards. */
function Link({ height = LINK, visible, delay }) {
  return (
    <Box
      aria-hidden
      sx={{
        width: STROKE,
        height,
        flexShrink: 0,
        bgcolor: LINE,
        transformOrigin: 'top',
        transform: visible ? 'none' : 'scaleY(0)',
        transition: `transform 500ms ${EASE_OUT} ${delay}ms`,
        '@media print': { transform: 'none' },
        '@media (prefers-reduced-motion: reduce)': { transform: 'none', transition: 'none' },
      }}
    />
  );
}

function RootNode({ total, stages }) {
  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1.25,
        py: 1.1,
        pl: 1.1,
        pr: 2,
        bgcolor: 'custom.ink',
        color: 'common.white',
        borderRadius: 1.5,
        textAlign: 'left',
      }}
    >
      <Box sx={{ width: 32, height: 32, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: 1, bgcolor: 'rgba(255,255,255,0.12)' }}>
        <DataIcon name="organization" size={16} />
      </Box>
      <Box>
        <Typography component="p" sx={{ fontWeight: 600, fontSize: '0.95rem', lineHeight: 1.25, color: 'inherit' }}>
          Beyond development
        </Typography>
        <Typography component="p" sx={{ fontSize: '0.74rem', color: 'rgba(255,255,255,0.72)' }}>
          {total} responsibilities · {stages} stages
        </Typography>
      </Box>
    </Box>
  );
}

function StageNode({ stage, index }) {
  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1,
        py: 0.9,
        pl: 0.9,
        pr: 1.75,
        bgcolor: 'background.paper',
        border: 1.5,
        borderColor: 'custom.ink',
        borderRadius: 1.5,
        maxWidth: '100%',
      }}
    >
      <Box
        component="span"
        sx={(theme) => ({
          ...theme.typography.mono,
          px: 0.75,
          py: 0.2,
          fontSize: '0.7rem',
          fontWeight: 600,
          lineHeight: 1.5,
          color: 'common.white',
          bgcolor: 'custom.accent',
          borderRadius: 0.75,
        })}
      >
        {String(index + 1).padStart(2, '0')}
      </Box>
      <Typography variant="h4" component="h3" sx={{ fontSize: '0.98rem', lineHeight: 1.3, fontWeight: 600 }}>
        {stage.title}
      </Typography>
    </Box>
  );
}

function Leaf({ item }) {
  return (
    <Box
      title={item.description}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        width: '100%',
        maxWidth: 300,
        px: 1.5,
        py: 1,
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        borderRadius: 1.25,
        textAlign: 'left',
        transition: 'border-color 200ms ease, background-color 200ms ease',
        '&:hover': { borderColor: 'custom.accent', bgcolor: 'custom.accentSoft' },
      }}
    >
      <Box sx={{ display: 'flex', color: 'custom.accent', flexShrink: 0 }}>
        <DataIcon name={item.icon} size={15} strokeWidth={1.7} />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography component="p" sx={{ fontSize: '0.86rem', fontWeight: 500, lineHeight: 1.35, color: 'text.primary' }}>
          {item.title}
        </Typography>
        <Typography component="p" sx={{ display: 'none', displayPrint: 'block', fontSize: '0.78rem', color: 'text.secondary' }}>
          {item.description}
        </Typography>
      </Box>
    </Box>
  );
}

/** Rounded bar from the root's drop into each stage column. */
const columnConnector = (index, count, visible, delay) => {
  const line = {
    content: '""',
    position: 'absolute',
    top: 0,
    height: DROP,
    borderStyle: 'solid',
    borderColor: LINE,
    borderWidth: 0,
    opacity: visible ? 1 : 0,
    transition: `opacity 500ms ease ${delay}ms`,
    '@media print': { opacity: 1 },
  };
  const half = `-${COL_GAP / 2}px`;
  if (count === 1) return { '&::before': { ...line, left: '50%', borderLeftWidth: STROKE } };
  if (index === 0) {
    return { '&::before': { ...line, left: `calc(50% - ${STROKE / 2}px)`, right: half, borderTopWidth: STROKE, borderLeftWidth: STROKE, borderTopLeftRadius: RADIUS } };
  }
  if (index === count - 1) {
    return { '&::before': { ...line, left: half, right: `calc(50% - ${STROKE / 2}px)`, borderTopWidth: STROKE, borderRightWidth: STROKE, borderTopRightRadius: RADIUS } };
  }
  return {
    '&::before': { ...line, left: half, right: half, borderTopWidth: STROKE },
    '&::after': { ...line, left: `calc(50% - ${STROKE / 2}px)`, borderLeftWidth: STROKE },
  };
};

/** Wide screens: root on top, one centred column per stage. */
function TopDownTree({ stages, total, visible }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Box sx={appear(visible, 0)}>
        <RootNode total={total} stages={stages.length} />
      </Box>
      <Link height={DROP} visible={visible} delay={150} />
      <Box
        component="ol"
        aria-label="Contribution stages"
        sx={{
          listStyle: 'none',
          m: 0,
          p: 0,
          width: '100%',
          display: 'grid',
          gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))`,
          columnGap: `${COL_GAP}px`,
        }}
      >
        {stages.map((stage, column) => {
          const base = 250 + column * 120;
          return (
            <Box
              component="li"
              key={stage.id}
              sx={{ position: 'relative', pt: `${DROP}px`, minWidth: 0, ...columnConnector(column, stages.length, visible, 200) }}
            >
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Box sx={appear(visible, base)}>
                  <StageNode stage={stage} index={column} />
                </Box>
                <Box component="ul" aria-label={`${stage.title} responsibilities`} sx={{ listStyle: 'none', m: 0, p: 0, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  {stage.items.map((item, row) => {
                    const delay = base + 120 + row * 90;
                    return (
                      <Box component="li" key={item.id} sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <Link visible={visible} delay={delay - 60} />
                        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', ...appear(visible, delay) }}>
                          <Leaf item={item} />
                        </Box>
                      </Box>
                    );
                  })}
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

const TRUNK_X = 13; // px: where the trunk runs
const INDENT = 30; // px: indent of each level

/** Outline connector: trunk on the left and an elbow into this row. */
const elbow = (last, y) => ({
  position: 'relative',
  pl: `${INDENT}px`,
  '&::before': {
    content: '""',
    position: 'absolute',
    left: TRUNK_X,
    top: 0,
    width: INDENT - TRUNK_X - 4,
    height: y,
    borderStyle: 'solid',
    borderColor: LINE,
    borderWidth: 0,
    borderLeftWidth: STROKE,
    borderBottomWidth: STROKE,
    borderBottomLeftRadius: 8,
  },
  ...(!last && {
    '&::after': { content: '""', position: 'absolute', left: TRUNK_X, top: 0, bottom: 0, borderLeft: `${STROKE}px solid`, borderColor: LINE },
  }),
});

/** Narrow screens: the same tree as an indented outline. */
function OutlineTree({ stages, total, visible }) {
  return (
    <Box>
      <Box sx={appear(visible, 0)}>
        <RootNode total={total} stages={stages.length} />
      </Box>
      <Box component="ol" aria-label="Contribution stages" sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {stages.map((stage, column) => (
          <Box component="li" key={stage.id} sx={{ ...elbow(column === stages.length - 1, 38), pt: 2, ...appear(visible, 150 + column * 110) }}>
            <StageNode stage={stage} index={column} />
            <Box component="ul" aria-label={`${stage.title} responsibilities`} sx={{ listStyle: 'none', m: 0, p: 0 }}>
              {stage.items.map((item, row) => (
                <Box component="li" key={item.id} sx={{ ...elbow(row === stage.items.length - 1, 30), pt: 1 }}>
                  <Leaf item={item} />
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

/** Contribution tree; the layout switches at the md breakpoint. */
export default function ContributionTree(props) {
  const [ref, visible] = useReveal();
  const wide = useMediaQuery((theme) => theme.breakpoints.up('md'), { noSsr: true });
  const Tree = wide ? TopDownTree : OutlineTree;

  return (
    <Box ref={ref}>
      <Tree {...props} visible={visible} />
    </Box>
  );
}
