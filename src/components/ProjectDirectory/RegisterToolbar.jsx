import { Box, Button, IconButton, Tooltip, Typography } from '@mui/material';
import { Download, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { ALL } from '../../hooks/useProjectFilters';
import FilterPanel from './FilterPanel';
import { TextFilter } from './FilterControls';

const panelFilterCount = (filters) =>
  [filters.categoryId !== ALL, filters.statusId !== ALL, Boolean(filters.technology), filters.keyOnly].filter(Boolean).length;

/** CSV export of the projects currently shown. */
function ExportButton({ onExport, exportCount }) {
  const label = `Export ${exportCount} ${exportCount === 1 ? 'project' : 'projects'} as CSV`;
  return (
    <Tooltip title={label}>
      <span>
        <IconButton
          aria-label={label}
          onClick={onExport}
          disabled={!exportCount}
          sx={{ border: 1, borderColor: 'divider', borderRadius: 1, width: 40, height: 40 }}
        >
          <Download size={17} strokeWidth={1.8} />
        </IconButton>
      </span>
    </Tooltip>
  );
}

/**
 * Register top bar: title and summary, then one search box, a Filters
 * button (with an active count) and CSV export.
 */
export default function RegisterToolbar({ summary, filters, categories, statuses, technologies, total, onExport, exportCount }) {
  const [panelAnchor, setPanelAnchor] = useState(null);
  const activeCount = panelFilterCount(filters);

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 2, rowGap: 1.5, px: { xs: 2, md: 2.5 }, py: { xs: 1.75, md: 2 } }}>
      <Box sx={{ flex: '1 1 220px', minWidth: 0 }}>
        <Typography variant="h4" component="h3" sx={{ fontSize: '1.05rem', lineHeight: 1.3 }}>
          Project register
        </Typography>
        <Typography variant="caption" component="p" sx={{ mt: 0.25 }}>
          {summary}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: { xs: '1 1 100%', sm: '0 1 auto' } }}>
        <TextFilter
          value={filters.query}
          onChange={filters.setQuery}
          placeholder="Search projects or roles"
          ariaLabel="Search projects"
          sx={{ width: { sm: 280, lg: 320 }, flex: { xs: 1, sm: 'none' }, '& .MuiOutlinedInput-root': { height: 40 } }}
        />
        <Button
          variant="outlined"
          onClick={(event) => setPanelAnchor(event.currentTarget)}
          aria-haspopup="dialog"
          aria-expanded={Boolean(panelAnchor)}
          aria-label={activeCount ? `Filters, ${activeCount} active` : 'Filters'}
          sx={{
            height: 40,
            minWidth: 0,
            px: { xs: 1.25, sm: 1.75 },
            gap: 0.75,
            flexShrink: 0,
            whiteSpace: 'nowrap',
            borderColor: activeCount ? 'custom.accent' : 'divider',
            color: activeCount ? 'custom.accent' : 'text.primary',
            bgcolor: activeCount ? 'custom.accentSoft' : 'transparent',
          }}
        >
          <SlidersHorizontal size={15} strokeWidth={1.8} aria-hidden />
          {/* Phones show the icon alone so the search keeps its width. */}
          <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
            Filters
          </Box>
          {activeCount > 0 && (
            <Box
              component="span"
              aria-hidden
              sx={{ minWidth: 18, height: 18, px: 0.5, display: 'inline-grid', placeItems: 'center', borderRadius: 9, bgcolor: 'custom.accent', color: 'common.white', fontSize: '0.68rem', fontWeight: 600 }}
            >
              {activeCount}
            </Box>
          )}
        </Button>
        <ExportButton onExport={onExport} exportCount={exportCount} />
      </Box>

      <FilterPanel
        anchorEl={panelAnchor}
        onClose={() => setPanelAnchor(null)}
        filters={filters}
        categories={categories}
        statuses={statuses}
        technologies={technologies}
        total={total}
      />
    </Box>
  );
}
