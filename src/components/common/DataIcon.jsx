import { createElement, memo } from 'react';
import { getIcon } from './iconRegistry';

/** Renders the Lucide icon registered under a data-file key. */
function DataIcon({ name, size = 16, strokeWidth = 1.7 }) {
  return createElement(getIcon(name), { size, strokeWidth, 'aria-hidden': true });
}

export default memo(DataIcon);
