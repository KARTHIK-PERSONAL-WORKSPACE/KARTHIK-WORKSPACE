import { Box, Button, Chip, Typography } from '@mui/material';
import { ArrowUpRight, BadgeCheck, Globe, Info, Trophy, UserRound } from 'lucide-react';
import { evidenceTypeById } from '../../data';
import { hasContent } from '../../utils/placeholder';
import EvidenceLink from '../common/EvidenceLink';
import IconTile from '../common/IconTile';
import PlaceholderText from '../common/PlaceholderText';
import StatusChip from '../common/StatusChip';
import DetailBlock, { BulletList } from './DetailBlock';

function VerificationNote({ project }) {
  const verified = project.verified;
  return (
    <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start', mt: 2, color: verified ? 'custom.accent' : 'custom.inkMuted' }}>
      {verified ? (
        <BadgeCheck size={15} style={{ marginTop: 2, flexShrink: 0 }} aria-hidden />
      ) : (
        <Info size={15} style={{ marginTop: 2, flexShrink: 0 }} aria-hidden />
      )}
      <Typography variant="caption" component="p" sx={{ color: 'inherit' }}>
        {verified
          ? `Verified details${project.source ? `. Source: ${project.source}` : ''}`
          : project.source
            ? `Source: ${project.source}. Bracketed details are still to be confirmed.`
            : 'Draft record. Details are pending verification.'}
      </Typography>
    </Box>
  );
}

/** Link to the running application, opened in a new tab. */
function LiveLink({ live }) {
  if (!live.url) {
    // Live and in use, with no public link to open.
    return (
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 1.5, rowGap: 0.75, mt: 2 }}>
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1,
            px: 1.5,
            py: 0.75,
            borderRadius: 1,
            bgcolor: 'custom.successSoft',
            color: 'custom.success',
            fontSize: '0.875rem',
            fontWeight: 600,
          }}
        >
          <Globe size={16} strokeWidth={1.8} aria-hidden />
          Live application
        </Box>
        {live.note && (
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {live.note}
          </Typography>
        )}
      </Box>
    );
  }
  const host = live.url.replace(/^https:\/\//, '').replace(/\/$/, '');
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 1.5, rowGap: 0.75, mt: 2 }}>
      <Button
        variant="contained"
        disableElevation
        href={live.url}
        target="_blank"
        rel="noopener noreferrer"
        startIcon={<Globe size={16} strokeWidth={1.8} />}
        endIcon={<ArrowUpRight size={15} strokeWidth={1.8} />}
        sx={{ maxWidth: '100%' }}
      >
        Open live application
      </Button>
      <Typography variant="caption" sx={{ color: 'text.secondary', overflowWrap: 'anywhere' }}>
        {host}
        {live.note ? ` · ${live.note}` : ''}
      </Typography>
    </Box>
  );
}

/** Body of the project drawer, in the order a reviewer reads it. */
export default function ProjectDetailsContent({ project }) {
  const meta = [
    { label: 'Category', value: project.category.label },
    { label: 'Period', value: project.period },
    { label: 'Status', value: <StatusChip status={project.status} /> },
  ];

  return (
    <Box sx={{ px: { xs: 2.5, sm: 4 }, pt: 4, pb: 6 }}>
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
        <IconTile name={project.category.icon} size={44} iconSize={22} muted={project.category.id === 'unassigned'} />
        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="h3"
            component="h2"
            id="project-details-title"
            sx={{ fontSize: { xs: '1.5rem', sm: '1.75rem' }, lineHeight: 1.2 }}
          >
            <PlaceholderText>{project.name}</PlaceholderText>
          </Typography>
          {project.tagline && (
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.25 }}>
              {project.tagline}
            </Typography>
          )}
        </Box>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2.5, color: 'text.primary' }}>
        <UserRound size={16} strokeWidth={1.8} aria-hidden style={{ flexShrink: 0 }} />
        <Typography component="p" sx={{ fontSize: '1rem', fontWeight: 500 }}>
          <PlaceholderText>{project.role}</PlaceholderText>
        </Typography>
      </Box>

      {project.live && <LiveLink live={project.live} />}

      {hasContent(project.outcome) && (
        <Box
          sx={{
            display: 'flex',
            gap: 1.25,
            mt: 2,
            p: 1.75,
            borderRadius: 1,
            bgcolor: 'custom.successSoft',
            color: 'custom.success',
          }}
        >
          <Trophy size={16} strokeWidth={1.8} aria-hidden style={{ flexShrink: 0, marginTop: 2 }} />
          <Box>
            <Typography variant="overline" component="p" sx={{ color: 'inherit', fontSize: '0.62rem', lineHeight: 1.6 }}>
              Outcome
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.primary' }}>
              {project.outcome}
            </Typography>
          </Box>
        </Box>
      )}

      <Box
        component="dl"
        sx={{
          m: 0,
          mt: 2,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0, 1fr))' },
          border: 1,
          borderColor: 'divider',
          borderRadius: 1,
          bgcolor: 'background.paper',
        }}
      >
        {meta.map((item, index) => (
          <Box
            key={item.label}
            sx={{
              px: 2,
              py: 1.5,
              borderStyle: 'solid',
              borderColor: 'divider',
              borderWidth: 0,
              borderLeftWidth: { xs: 0, sm: index ? 1 : 0 },
              borderTopWidth: { xs: index ? 1 : 0, sm: 0 },
            }}
          >
            <Typography component="dt" variant="overline" sx={{ fontSize: '0.62rem' }}>
              {item.label}
            </Typography>
            <Typography component="dd" variant="body2" sx={{ m: 0, color: 'text.primary' }}>
              {typeof item.value === 'string' ? <PlaceholderText>{item.value}</PlaceholderText> : item.value}
            </Typography>
          </Box>
        ))}
      </Box>

      <VerificationNote project={project} />

      <Box sx={{ mt: 4 }}>
        <DetailBlock title="Project overview" icon="overview">
          <PlaceholderText>{project.overview}</PlaceholderText>
        </DetailBlock>
        <DetailBlock title="Business objective" icon="objective">
          <PlaceholderText>{project.objective}</PlaceholderText>
        </DetailBlock>
        <DetailBlock title="My individual role" icon="role">
          <Box sx={{ mb: project.responsibilities.length ? 1 : 0, fontWeight: 500 }}>
            <PlaceholderText>{project.role}</PlaceholderText>
          </Box>
          <BulletList items={project.responsibilities} empty="[Responsibilities to be added]" />
        </DetailBlock>
        <DetailBlock title="Key contributions" icon="contributions">
          <BulletList items={project.contributions} empty="[Key contributions to be added]" />
        </DetailBlock>
        <DetailBlock title="Technologies used" icon="technologies">
          {project.technologies.length ? (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
              {project.technologies.map((technology) => (
                <Chip key={technology} label={technology} variant="outlined" />
              ))}
            </Box>
          ) : (
            <PlaceholderText>[Technologies to be added]</PlaceholderText>
          )}
        </DetailBlock>
        <DetailBlock title="Deliverables" icon="deliverables">
          <BulletList items={project.deliverables} empty="[Deliverables to be added]" />
        </DetailBlock>
        <DetailBlock title="Challenges handled" icon="challenges">
          <BulletList items={project.challenges} empty="[Challenges to be added]" />
        </DetailBlock>
        {!hasContent(project.outcome) && (
          <DetailBlock title="Outcome" icon="outcome">
            <PlaceholderText>{project.outcome}</PlaceholderText>
          </DetailBlock>
        )}
        <DetailBlock title="Supporting evidence" icon="evidence" last>
          {project.evidence.length ? (
            project.evidence.map((item) => (
              <EvidenceLink key={item.id} item={item} typeMeta={evidenceTypeById[item.type]} />
            ))
          ) : (
            <PlaceholderText>[Evidence links to be added]</PlaceholderText>
          )}
        </DetailBlock>
      </Box>
    </Box>
  );
}
