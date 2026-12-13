import { Autocomplete, Box, IconButton, InputAdornment, MenuItem, TextField, ToggleButton, Tooltip } from '@mui/material';
import { Search, Star, X } from 'lucide-react';
import { ALL } from '../../hooks/useProjectFilters';

/**
 * Individual filter controls, composed by the toolbar search and the
 * filter panel.
 */

const fieldSx = { '& .MuiOutlinedInput-root': { bgcolor: 'background.paper', fontSize: '0.85rem' } };

function CountedOption({ label, count }) {
  return (
    <Box sx={{ display: 'flex', width: '100%', justifyContent: 'space-between', gap: 2 }}>
      <span>{label}</span>
      <Box component="span" sx={(theme) => ({ ...theme.typography.mono, color: 'custom.inkMuted' })}>
        {count}
      </Box>
    </Box>
  );
}

function ClearAdornment({ show, label, onClear }) {
  if (!show) return null;
  return (
    <InputAdornment position="end">
      <IconButton size="small" aria-label={label} onClick={onClear} edge="end">
        <X size={14} />
      </IconButton>
    </InputAdornment>
  );
}

export function TextFilter({ value, onChange, placeholder, ariaLabel, withIcon = true, sx }) {
  return (
    <TextField
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      size="small"
      fullWidth
      sx={{ ...fieldSx, ...sx }}
      slotProps={{
        htmlInput: { 'aria-label': ariaLabel },
        input: {
          startAdornment: withIcon ? (
            <InputAdornment position="start">
              <Search size={15} strokeWidth={1.75} aria-hidden />
            </InputAdornment>
          ) : null,
          endAdornment: <ClearAdornment show={Boolean(value)} label={`Clear ${ariaLabel.toLowerCase()}`} onClear={() => onChange('')} />,
        },
      }}
    />
  );
}

export function CategorySelect({ value, onChange, categories, total, label }) {
  return (
    <TextField
      select
      size="small"
      label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      fullWidth
      sx={fieldSx}
      slotProps={{
        htmlInput: label ? undefined : { 'aria-label': 'Filter by category' },
        select: {
          renderValue: (selected) =>
            selected === ALL ? 'All categories' : (categories.find((item) => item.id === selected)?.short ?? selected),
        },
      }}
    >
      <MenuItem value={ALL}>
        <CountedOption label="All categories" count={total} />
      </MenuItem>
      {categories.map((category) => (
        <MenuItem key={category.id} value={category.id} disabled={!category.count}>
          <CountedOption label={category.short} count={category.count} />
        </MenuItem>
      ))}
    </TextField>
  );
}

export function StatusSelect({ value, onChange, statuses, total, label }) {
  return (
    <TextField
      select
      size="small"
      label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      fullWidth
      sx={fieldSx}
      slotProps={{
        htmlInput: label ? undefined : { 'aria-label': 'Filter by status' },
        select: {
          renderValue: (selected) =>
            selected === ALL ? 'All statuses' : (statuses.find((item) => item.id === selected)?.label ?? selected),
        },
      }}
    >
      <MenuItem value={ALL}>
        <CountedOption label="All statuses" count={total} />
      </MenuItem>
      {statuses.map((status) => (
        <MenuItem key={status.id} value={status.id}>
          <CountedOption label={status.label} count={status.count} />
        </MenuItem>
      ))}
    </TextField>
  );
}

export function TechnologyFilter({ value, onChange, technologies, label, disablePortal = false, sx }) {
  return (
    <Autocomplete
      size="small"
      options={technologies}
      value={value}
      onChange={(_, selected) => onChange(selected)}
      disablePortal={disablePortal}
      fullWidth
      sx={{ ...fieldSx, ...sx }}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder="Any technology"
          slotProps={{
            ...params.slotProps,
            htmlInput: { ...params.slotProps.htmlInput, ...(label ? {} : { 'aria-label': 'Filter by technology' }) },
          }}
        />
      )}
    />
  );
}

const keySx = {
  borderColor: 'divider',
  bgcolor: 'background.paper',
  color: 'text.secondary',
  textTransform: 'none',
  fontWeight: 500,
  whiteSpace: 'nowrap',
  transition: 'background-color 160ms ease, color 160ms ease, border-color 160ms ease',
  '&:hover': { bgcolor: 'background.paper', borderColor: 'custom.borderStrong' },
  '&.Mui-selected, &.Mui-selected:hover': { bgcolor: 'custom.accentSoft', color: 'custom.accent', borderColor: 'custom.accent' },
};

/** Key-project toggle. `compact` renders the star alone. */
export function KeyToggle({ value, onChange, compact = false, fullWidth = false }) {
  const star = <Star size={15} strokeWidth={1.8} fill={value ? 'currentColor' : 'none'} aria-hidden />;
  const toggle = (
    <ToggleButton
      value="key"
      size="small"
      selected={value}
      onChange={() => onChange(!value)}
      aria-label="Key projects only"
      fullWidth={fullWidth}
      sx={{ ...keySx, height: compact ? 34 : 40, px: compact ? 1 : 1.5, gap: 0.75 }}
    >
      {star}
      {!compact && 'Key projects'}
    </ToggleButton>
  );
  return compact ? <Tooltip title={value ? 'Showing key projects only' : 'Show key projects only'}>{toggle}</Tooltip> : toggle;
}
