import { Box } from '@mui/material';
import { Fragment, memo } from 'react';
import { splitPlaceholders } from '../../utils/placeholder';

// Inherits the surrounding colour (works on light and dark surfaces) and is
// distinguished by the editorial italic face plus reduced opacity.
const placeholderSx = {
  fontFamily: (theme) => theme.typography.editorial.fontFamily,
  fontStyle: 'italic',
  fontWeight: 400,
  letterSpacing: 0,
  opacity: 0.66,
};

/**
 * Renders text, styling any [bracketed] segment as a placeholder so draft
 * content is always visually distinct from verified content.
 */
function PlaceholderText({ children }) {
  return splitPlaceholders(children).map(({ text, placeholder }, index) =>
    placeholder ? (
      <Box component="span" key={index} sx={placeholderSx}>
        {text}
      </Box>
    ) : (
      <Fragment key={index}>{text}</Fragment>
    ),
  );
}

export default memo(PlaceholderText);
