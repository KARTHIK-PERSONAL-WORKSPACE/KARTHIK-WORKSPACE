import { Box, Link, Typography } from '@mui/material';
import { ArrowUpRight } from 'lucide-react';
import DataIcon from './DataIcon';
import PlaceholderText from './PlaceholderText';

/**
 * One evidence entry. Renders a real link only when an href was resolved;
 * otherwise a muted "link pending" line, so nothing points nowhere.
 */
export default function EvidenceLink({ item, typeMeta }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25, py: 1 }}>
      <Box sx={{ color: item.isAvailable ? 'custom.accent' : 'custom.inkMuted', pt: '3px', display: 'flex' }}>
        <DataIcon name={typeMeta?.icon} size={16} strokeWidth={1.75} />
      </Box>
      <Box sx={{ minWidth: 0, flex: 1 }}>
        {item.isAvailable ? (
          <Link
            href={item.href}
            target={item.isExternal ? '_blank' : undefined}
            rel={item.isExternal ? 'noopener noreferrer' : undefined}
            sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontSize: '0.925rem' }}
          >
            {item.label}
            <ArrowUpRight size={14} aria-hidden />
          </Link>
        ) : (
          <Typography variant="body2" component="span" sx={{ color: 'text.secondary' }}>
            <PlaceholderText>{item.label}</PlaceholderText>
          </Typography>
        )}
        <Typography variant="caption" component="p">
          {typeMeta?.label ?? 'Evidence'}
          {!item.isAvailable && ' · link pending'}
        </Typography>
      </Box>
    </Box>
  );
}
