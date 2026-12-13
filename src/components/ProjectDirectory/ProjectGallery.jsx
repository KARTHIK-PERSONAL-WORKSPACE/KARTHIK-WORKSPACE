import { Box, Button, ButtonBase, Typography } from '@mui/material';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { memo } from 'react';
import useReveal from '../../hooks/useReveal';
import useShowMore from '../../hooks/useShowMore';
import { hasContent } from '../../utils/placeholder';
import { EASE_OUT, rowEntrance } from '../common/motion';
import PlaceholderText from '../common/PlaceholderText';
import ProjectCover from './ProjectCover';

const STEP = 8; // two full rows on wide screens

/** The one line under the name: the descriptor, else the summary. */
const oneLiner = (project) => {
  if (hasContent(project.tagline)) return project.tagline;
  if (hasContent(project.summary)) return project.summary;
  return '';
};

/** Footer line: a dot and the category, then "Live" or the status. */
function CardMeta({ project }) {
  const live = Boolean(project.live);
  return (
    <Box
      sx={(theme) => ({
        ...theme.typography.mono,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        columnGap: 1,
        rowGap: 0.25,
        fontSize: '0.66rem',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'text.primary',
      })}
    >
      <Box component="span" aria-hidden sx={{ width: 6, height: 6, borderRadius: '50%', flexShrink: 0, bgcolor: live ? 'custom.success' : 'custom.accent' }} />
      <span>{project.category.short ?? project.category.label}</span>
      <Box component="span" aria-hidden sx={{ color: 'custom.inkMuted' }}>·</Box>
      <Box component="span" sx={{ color: live ? 'custom.success' : 'custom.inkMuted', fontWeight: live ? 600 : 400 }}>
        {live ? 'Live' : project.status.label}
      </Box>
    </Box>
  );
}

/**
 * One project card: glyph (or screenshot), number, name, a short description
 * and a footer line. Cards in a row share one height. Opens the details.
 */
const ProjectTile = memo(function ProjectTile({ project, index, visible, selected, onSelect }) {
  const line = oneLiner(project);
  const drawDelay = 180 + index * 70;

  return (
    <Box component="li" sx={{ ...(visible ? rowEntrance(index, 70) : { opacity: 0, '@media print': { opacity: 1 } }), display: 'flex', minWidth: 0 }}>
      <ButtonBase
        onClick={() => onSelect(project.id)}
        aria-haspopup="dialog"
        aria-label={`Project ${project.number}: ${project.name}${project.live ? ', live application available' : ''}. Open details`}
        disableRipple
        className={visible ? 'is-drawn' : undefined}
        sx={(theme) => ({
          position: 'relative',
          flex: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          justifyContent: 'flex-start',
          textAlign: 'left',
          p: { xs: 2.5, md: 3 },
          bgcolor: 'background.paper',
          border: 1,
          borderColor: selected ? 'custom.accent' : 'divider',
          borderRadius: 2,
          transition: `transform 450ms ${EASE_OUT}, box-shadow 450ms ${EASE_OUT}, border-color 200ms ease`,

          // Glyph: lines draw in once the card is on screen, fills follow.
          '& .g-line': { strokeDasharray: 1, strokeDashoffset: 1, transition: `stroke-dashoffset 1100ms ${EASE_OUT} ${drawDelay}ms` },
          '& .g-fill': { opacity: 0, transition: `opacity 500ms ease ${drawDelay + 450}ms` },
          '&.is-drawn .g-line': { strokeDashoffset: 0 },
          '&.is-drawn .g-fill': { opacity: 1 },
          '& .g-accent': { transformBox: 'fill-box', transformOrigin: 'center', transition: `transform 500ms ${EASE_OUT}, opacity 500ms ease ${drawDelay + 450}ms, stroke-dashoffset 1100ms ${EASE_OUT} ${drawDelay}ms` },

          // Hover: the card lifts a little, the accent part moves, the arrow appears.
          '&:hover': {
            transform: 'translateY(-4px)',
            borderColor: selected ? 'custom.accent' : 'custom.borderStrong',
            boxShadow: '0 22px 40px -28px rgba(14, 27, 51, 0.45)',
          },
          '&:hover .g-accent': { transform: 'translateY(-3px) scale(1.06)' },
          '&:hover .card-arrow': { opacity: 1, transform: 'none' },
          '&:hover .project-cover': { transform: 'scale(1.04)' },
          '&.Mui-focusVisible': { outline: `2px solid ${theme.palette.custom.accent}`, outlineOffset: 3 },
          '&.Mui-focusVisible .card-arrow': { opacity: 1, transform: 'none' },

          '@media (prefers-reduced-motion: reduce)': {
            transition: 'border-color 200ms ease',
            '&:hover': { transform: 'none' },
            '& .g-line, & .g-fill, & .g-accent': { transition: 'none' },
            '& .g-line': { strokeDashoffset: 0 },
            '& .g-fill': { opacity: 1 },
            '&:hover .g-accent, &:hover .project-cover': { transform: 'none' },
          },
          '@media print': { '& .g-line': { strokeDashoffset: 0 }, '& .g-fill': { opacity: 1 } },
        })}
      >
        <Box
          className="card-arrow"
          aria-hidden
          sx={{
            position: 'absolute',
            top: { xs: 16, md: 20 },
            right: { xs: 16, md: 20 },
            width: 34,
            height: 34,
            display: 'grid',
            placeItems: 'center',
            borderRadius: '50%',
            bgcolor: 'custom.ink',
            color: 'common.white',
            opacity: 0,
            transform: 'translate(-4px, 4px) scale(0.9)',
            transition: `opacity 250ms ease, transform 400ms ${EASE_OUT}`,
            zIndex: 1,
          }}
        >
          <ArrowUpRight size={16} strokeWidth={2} />
        </Box>

        <ProjectCover project={project} />

        <Box
          component="span"
          sx={(theme) => ({
            ...theme.typography.mono,
            alignSelf: 'flex-start',
            mt: 2.5,
            px: 0.9,
            py: 0.3,
            fontSize: '0.72rem',
            fontWeight: 600,
            lineHeight: 1.4,
            color: 'custom.accent',
            bgcolor: 'custom.accentSoft',
            borderRadius: 0.75,
          })}
        >
          {project.number}
        </Box>

        <Typography
          component="span"
          sx={{ display: 'block', mt: 1.5, fontWeight: 600, fontSize: '1.08rem', lineHeight: 1.3, color: 'text.primary', overflowWrap: 'anywhere' }}
        >
          <PlaceholderText>{project.name}</PlaceholderText>
        </Typography>
        {line && (
          <Typography
            component="span"
            // Wraps instead of being cut off, so the full description is always readable.
            sx={{ display: 'block', mt: 0.75, fontSize: '0.86rem', lineHeight: 1.55, color: 'text.secondary', overflowWrap: 'anywhere' }}
          >
            {line}
          </Typography>
        )}

        {/* Pushes the footer to the bottom, so footers line up across a row. */}
        <Box sx={{ flex: 1, minHeight: 20 }} />
        <CardMeta project={project} />
      </ButtonBase>
    </Box>
  );
});

/**
 * Projects as a gallery of uniform cards. Shows a first batch and reveals
 * more on request.
 */
export default function ProjectGallery({ projects, viewKey, selectedId, onSelect }) {
  const { shown, remaining, canCollapse, showMore, collapse } = useShowMore(projects.length, viewKey, STEP);
  // Tiles wait until the gallery is on screen, so the entrance is actually seen.
  const [ref, visible] = useReveal();

  return (
    <Box sx={{ px: { xs: 2, md: 2.5 }, py: { xs: 2, md: 2.75 } }}>
      <Box
        ref={ref}
        component="ol"
        aria-label="Projects"
        sx={{
          listStyle: 'none',
          m: 0,
          p: 0,
          display: 'grid',
          columnGap: { xs: 2, md: 2.5 },
          rowGap: { xs: 2, md: 2.5 },
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, minmax(0, 1fr))',
            md: 'repeat(3, minmax(0, 1fr))',
            lg: 'repeat(4, minmax(0, 1fr))',
          },
        }}
      >
        {projects.slice(0, shown).map((project, index) => (
          <ProjectTile
            key={`${viewKey}-${project.id}`}
            project={project}
            // New batches animate from their own start, not the list start.
            index={index % STEP}
            visible={visible}
            selected={project.id === selectedId}
            onSelect={onSelect}
          />
        ))}
      </Box>

      {(remaining > 0 || canCollapse) && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: { xs: 2, md: 2.5 }, displayPrint: 'none' }}>
          {remaining > 0 ? (
            <Button variant="outlined" onClick={showMore} endIcon={<ChevronDown size={16} />} sx={{ px: 2.5 }}>
              Show more · {remaining} more {remaining === 1 ? 'project' : 'projects'}
            </Button>
          ) : (
            <Button variant="text" onClick={collapse} endIcon={<ChevronUp size={16} />} sx={{ color: 'text.secondary' }}>
              Show fewer
            </Button>
          )}
        </Box>
      )}
    </Box>
  );
}
