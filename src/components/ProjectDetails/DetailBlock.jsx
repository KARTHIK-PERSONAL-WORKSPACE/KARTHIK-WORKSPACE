import { Box, Typography } from '@mui/material';
import DataIcon from '../common/DataIcon';
import PlaceholderText from '../common/PlaceholderText';

/** Icon + label column and content column, separated by hairlines. */
export default function DetailBlock({ title, icon, children, last = false }) {
  return (
    <Box
      component="section"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: '168px minmax(0, 1fr)' },
        columnGap: 3,
        rowGap: 0.75,
        py: 2.25,
        borderTop: 1,
        borderBottom: last ? 1 : 0,
        borderColor: 'divider',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, alignSelf: 'start', minHeight: 24 }}>
        {icon && (
          <Box sx={{ display: 'flex', color: 'custom.accent' }}>
            <DataIcon name={icon} size={14} />
          </Box>
        )}
        <Typography variant="overline" component="h3" sx={{ fontSize: '0.65rem', lineHeight: 1.4 }}>
          {title}
        </Typography>
      </Box>
      <Typography component="div" variant="body2" sx={{ color: 'text.primary', minWidth: 0 }}>
        {children}
      </Typography>
    </Box>
  );
}

export function BulletList({ items, empty }) {
  if (!items.length) return <PlaceholderText>{empty}</PlaceholderText>;
  return (
    <Box component="ul" sx={{ m: 0, pl: 2.25, '& li': { mb: 0.5 }, '& li::marker': { color: 'custom.accent' } }}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </Box>
  );
}
