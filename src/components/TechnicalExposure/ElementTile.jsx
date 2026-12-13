import { Box, Tooltip, Typography } from '@mui/material';
import { createElement, memo } from 'react';
import { EASE_OUT } from '../common/motion';
import { iconForTechnology } from './technologyIcons';

const toneOf = (theme, groupId) => theme.palette.areaTones[groupId] ?? theme.palette.areaTones.default;

/** One technology: an area-coloured icon and its name. */
function ElementTile({ element, index, dimmed, visible }) {
  const delay = Math.min(index, 40) * 18;

  return (
    <Tooltip title={`${element.name} · ${element.groupTitle}`} placement="top" disableInteractive>
      <Box
        component="li"
        tabIndex={0}
        aria-label={`${element.name}, ${element.groupTitle}`}
        sx={(theme) => {
          const tone = toneOf(theme, element.groupId);
          return {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 1,
            minWidth: 0,
            px: 0.5,
            pt: { xs: 1.25, sm: 1.75 },
            pb: { xs: 1, sm: 1.5 },
            bgcolor: 'background.paper',
            border: 1,
            borderColor: 'divider',
            borderRadius: 1,
            outline: 'none',
            cursor: 'default',
            '& .tile-icon': { bgcolor: tone.bg, color: tone.fg },
            opacity: visible ? (dimmed ? 0.3 : 1) : 0,
            transform: visible ? 'none' : 'translateY(10px) scale(0.96)',
            transition: [
              `opacity 500ms ease ${visible && !dimmed ? delay : 0}ms`,
              `transform 700ms ${EASE_OUT} ${delay}ms`,
              'border-color 160ms ease',
              'box-shadow 160ms ease',
            ].join(', '),
            '&:hover, &:focus-visible': {
              borderColor: tone.fg,
              boxShadow: `0 8px 18px -14px ${tone.fg}`,
              transform: 'translateY(-2px)',
              transitionDelay: '0ms',
            },
            '@media print': { opacity: 1, transform: 'none' },
          };
        }}
      >
        <Box className="tile-icon" aria-hidden sx={{ width: { xs: 34, sm: 38 }, height: { xs: 34, sm: 38 }, display: 'grid', placeItems: 'center', borderRadius: 1.25 }}>
          {createElement(iconForTechnology(element.name), { size: 18, strokeWidth: 1.7 })}
        </Box>
        <Typography
          component="span"
          sx={{
            fontSize: { xs: '0.64rem', sm: '0.74rem' },
            fontWeight: 500,
            lineHeight: 1.25,
            color: 'text.primary',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: '2.5em',
            wordBreak: 'break-word',
          }}
        >
          {element.name}
        </Typography>
      </Box>
    </Tooltip>
  );
}

export default memo(ElementTile);
