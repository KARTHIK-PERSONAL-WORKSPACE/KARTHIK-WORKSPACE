import { Box, Button, MenuItem, Popover, Stack, TextField, Typography } from '@mui/material';
import { CategorySelect, KeyToggle, StatusSelect, TechnologyFilter } from './FilterControls';

const SORTS = [
  { key: 'number', label: 'Project number' },
  { key: 'name', label: 'Name' },
  { key: 'category', label: 'Category' },
  { key: 'status', label: 'Status' },
];

/** Category, status, technology and key-project filters, plus sort order, in one popover. */
export default function FilterPanel({ anchorEl, onClose, filters, categories, statuses, technologies, total }) {
  return (
    <Popover
      open={Boolean(anchorEl)}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      slotProps={{
        paper: {
          sx: {
            mt: 1,
            width: { xs: 'calc(100vw - 32px)', sm: 340 },
            border: 1,
            borderColor: 'divider',
            boxShadow: '0 16px 40px -20px rgba(14, 27, 51, 0.35)',
          },
        },
      }}
    >
      <Box sx={{ px: 2, pt: 1.75, pb: 1 }}>
        <Typography variant="overline" component="h4">
          Filter & sort
        </Typography>
      </Box>
      <Stack spacing={1.75} sx={{ px: 2, pb: 2, pt: 0.5 }}>
        <CategorySelect label="Category" value={filters.categoryId} onChange={filters.setCategoryId} categories={categories} total={total} />
        <StatusSelect label="Status" value={filters.statusId} onChange={filters.setStatusId} statuses={statuses} total={total} />
        <TechnologyFilter label="Technology" value={filters.technology} onChange={filters.setTechnology} technologies={technologies} disablePortal />
        <KeyToggle value={filters.keyOnly} onChange={filters.setKeyOnly} fullWidth />
        <TextField
          select
          size="small"
          label="Sort by"
          value={filters.sort.key}
          onChange={(event) => filters.setSort({ key: event.target.value, direction: 'asc' })}
          fullWidth
          sx={{ '& .MuiOutlinedInput-root': { fontSize: '0.85rem' } }}
        >
          {SORTS.map((option) => (
            <MenuItem key={option.key} value={option.key}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
      </Stack>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1, px: 2, py: 1.25, borderTop: 1, borderColor: 'divider', bgcolor: 'custom.subtle' }}>
        <Button size="small" onClick={filters.reset} disabled={!filters.isFiltered} sx={{ color: 'text.secondary' }}>
          Clear all
        </Button>
        <Button size="small" variant="contained" disableElevation onClick={onClose}>
          Done
        </Button>
      </Box>
    </Popover>
  );
}
