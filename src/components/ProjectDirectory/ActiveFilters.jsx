import { Box, Button, Chip, Collapse, Typography } from '@mui/material';
import { ALL } from '../../hooks/useProjectFilters';

/** Builds removable chips for every filter currently applied. */
function describeFilters(filters, categories, statuses) {
  const chips = [];
  const query = filters.query.trim();
  if (query) chips.push({ id: 'query', label: `Search: “${query}”`, clear: () => filters.setQuery('') });
  if (filters.categoryId !== ALL) {
    const category = categories.find((item) => item.id === filters.categoryId);
    chips.push({ id: 'category', label: `Category: ${category?.short ?? filters.categoryId}`, clear: () => filters.setCategoryId(ALL) });
  }
  if (filters.statusId !== ALL) {
    const status = statuses.find((item) => item.id === filters.statusId);
    chips.push({ id: 'status', label: `Status: ${status?.label ?? filters.statusId}`, clear: () => filters.setStatusId(ALL) });
  }
  if (filters.technology) {
    chips.push({ id: 'technology', label: `Technology: ${filters.technology}`, clear: () => filters.setTechnology(null) });
  }
  if (filters.keyOnly) chips.push({ id: 'key', label: 'Key projects only', clear: () => filters.setKeyOnly(false) });
  return chips;
}

/** Strip of active filters that slides open when any filter is applied. */
export default function ActiveFilters({ filters, categories, statuses, resultCount, total }) {
  const chips = describeFilters(filters, categories, statuses);

  return (
    <Collapse in={chips.length > 0} unmountOnExit>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 1,
          px: { xs: 2, md: 2.5 },
          py: 1.25,
          borderTop: 1,
          borderColor: 'divider',
          displayPrint: 'none',
        }}
      >
        <Typography variant="caption" component="p" role="status" aria-live="polite" sx={{ mr: 0.5, color: 'text.primary' }}>
          {resultCount} of {total} shown
        </Typography>
        {chips.map((chip) => (
          <Chip
            key={chip.id}
            label={chip.label}
            size="small"
            onDelete={chip.clear}
            sx={{
              bgcolor: 'custom.accentSoft',
              color: 'custom.accent',
              fontWeight: 500,
              maxWidth: '100%',
              '& .MuiChip-deleteIcon': { color: 'custom.accent', opacity: 0.6, '&:hover': { opacity: 1, color: 'custom.accent' } },
            }}
          />
        ))}
        <Button size="small" variant="text" onClick={filters.reset} sx={{ color: 'text.secondary', minWidth: 0, ml: 'auto' }}>
          Clear all
        </Button>
      </Box>
    </Collapse>
  );
}
