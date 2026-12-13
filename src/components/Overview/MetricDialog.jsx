import { Box, Button, ButtonBase, Dialog, IconButton, Typography, useMediaQuery, useTheme } from '@mui/material';
import { ArrowRight, ChevronRight, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { categories, contributions, contributionStages, profile, projects, skills, timeline } from '../../data';
import { scrollToSection } from '../../utils/scroll';
import DataIcon from '../common/DataIcon';
import PlaceholderText from '../common/PlaceholderText';

/**
 * Modal with a plain overview of one "At a glance" number: what it counts and
 * what is behind it. Everything shown is read from the data files.
 */

const SECTION = {
  projects: { id: 'projects', label: 'See all projects' },
  period: { id: 'journey', label: 'See the full journey' },
  domains: { id: 'technical-exposure', label: 'See technical exposure' },
  responsibilities: { id: 'contributions', label: 'See contributions' },
};

const EXPLAIN = {
  projects: 'Projects I have worked on at SNR Edatas, grouped by the kind of work. Select a project to open its details.',
  period: `How long I have been with ${profile.organization}, and how the work grew over that time.`,
  domains: 'The technical areas I have worked in, each with the technologies used.',
  responsibilities: 'Work I take on beyond writing code, grouped by stage.',
};

function Heading({ children }) {
  return (
    <Typography variant="overline" component="h3" sx={{ display: 'block', mb: 1.25, color: 'custom.inkMuted' }}>
      {children}
    </Typography>
  );
}

/** A bordered list whose rows are joined by thin lines. */
function JoinedList({ children, label }) {
  return (
    <Box
      component="ul"
      aria-label={label}
      sx={{ listStyle: 'none', m: 0, p: 0, border: 1, borderColor: 'divider', borderRadius: 1.5, overflow: 'hidden', bgcolor: 'background.paper', '& > li + li': { borderTop: 1, borderColor: 'divider' } }}
    >
      {children}
    </Box>
  );
}

function ProjectsOverview({ onOpenProject }) {
  const used = categories.filter((category) => category.count > 0);
  const live = projects.filter((project) => project.live);
  const max = Math.max(...used.map((category) => category.count), 1);

  return (
    <>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 1.5 }}>
        {[
          { value: projects.length, label: 'Listed in this portfolio' },
          { value: live.length, label: 'With a live application' },
        ].map((item) => (
          <Box key={item.label} sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 1.5, bgcolor: 'background.paper' }}>
            <Typography sx={{ fontSize: '1.6rem', lineHeight: 1.1, fontVariantNumeric: 'tabular-nums' }}>{item.value}</Typography>
            <Typography variant="caption" component="p" sx={{ mt: 0.5 }}>
              {item.label}
            </Typography>
          </Box>
        ))}
      </Box>

      <Box sx={{ mt: 3.5 }}>
        <Heading>By kind of work</Heading>
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: 1.25 }}>
          {used.map((category) => (
            <Box component="li" key={category.id}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, fontSize: '0.94rem' }}>
                <span>{category.label}</span>
                <Box component="span" sx={{ fontVariantNumeric: 'tabular-nums', color: 'text.secondary' }}>
                  {category.count}
                </Box>
              </Box>
              <Box sx={{ mt: 0.5, height: 4, borderRadius: 2, bgcolor: 'custom.subtle', overflow: 'hidden' }}>
                <Box sx={{ height: '100%', width: `${(category.count / max) * 100}%`, bgcolor: 'custom.accent', borderRadius: 2 }} />
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {live.length > 0 && (
        <Box sx={{ mt: 3.5 }}>
          <Heading>Live applications · {live.length}</Heading>
          <JoinedList label="Live applications">
            {live.map((project) => (
              <Box component="li" key={project.id}>
                <ButtonBase
                  onClick={() => onOpenProject(project.id)}
                  sx={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    gap: 1.5,
                    px: 2,
                    py: 1.25,
                    textAlign: 'left',
                    '&:hover': { bgcolor: 'custom.accentSoft' },
                  }}
                >
                  <Typography variant="mono" sx={{ fontSize: '0.72rem', color: 'custom.inkMuted', flexShrink: 0 }}>
                    {project.number}
                  </Typography>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography sx={{ fontSize: '0.98rem', fontWeight: 600, lineHeight: 1.35 }}>{project.name}</Typography>
                    {project.tagline && (
                      <Typography variant="body2" sx={{ fontSize: '0.86rem', color: 'text.secondary' }}>
                        {project.tagline}
                      </Typography>
                    )}
                  </Box>
                  <ChevronRight size={16} />
                </ButtonBase>
              </Box>
            ))}
          </JoinedList>
        </Box>
      )}

      {projects.length > live.length && (profile.notLiveReasons ?? []).length > 0 && (
        <Box sx={{ mt: 3.5 }}>
          <Heading>Not live yet · {projects.length - live.length}</Heading>
          <Typography variant="body2" sx={{ mb: 1.5, color: 'text.secondary' }}>
            The other projects are not public yet, for one of these reasons:
          </Typography>
          <JoinedList label="Why the other projects are not live yet">
            {profile.notLiveReasons.map((reason) => (
              <Box component="li" key={reason.id} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 2, py: 1.25 }}>
                <Box sx={{ width: 30, height: 30, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: 1, bgcolor: 'custom.accentSoft', color: 'custom.accent' }}>
                  <DataIcon name={reason.icon} size={16} strokeWidth={1.7} />
                </Box>
                <Typography sx={{ fontSize: '0.96rem' }}>{reason.label}</Typography>
              </Box>
            ))}
          </JoinedList>
        </Box>
      )}
    </>
  );
}

function PeriodOverview() {
  return (
    <>
      <Box sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 1.5, bgcolor: 'background.paper' }}>
        <Typography sx={{ fontWeight: 600 }}>{profile.designation}</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {[profile.organization, profile.workMode, profile.location].filter(Boolean).join(' · ')}
        </Typography>
      </Box>

      <Box sx={{ mt: 3.5 }}>
        <Heading>Milestones · {timeline.length}</Heading>
        <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, position: 'relative', '&::before': { content: '""', position: 'absolute', left: 5, top: 8, bottom: 8, width: '1.5px', bgcolor: 'custom.borderStrong' } }}>
          {timeline.map((milestone, index) => (
            <Box component="li" key={milestone.id} sx={{ position: 'relative', pl: 3.5, pb: index < timeline.length - 1 ? 2.25 : 0 }}>
              <Box
                aria-hidden
                sx={{
                  position: 'absolute',
                  left: 0,
                  top: 5,
                  width: 11,
                  height: 11,
                  borderRadius: '50%',
                  border: 1.5,
                  borderColor: 'custom.accent',
                  bgcolor: milestone.current ? 'custom.accent' : 'background.default',
                }}
              />
              <Typography variant="mono" component="p" sx={{ fontSize: '0.7rem', color: milestone.current ? 'custom.accent' : 'custom.inkMuted' }}>
                <PlaceholderText>{milestone.period}</PlaceholderText>
              </Typography>
              <Typography sx={{ fontSize: '1rem', fontWeight: 600, lineHeight: 1.35 }}>{milestone.title}</Typography>
              {milestone.points?.length > 0 && (
                <Typography variant="body2" sx={{ mt: 0.25, color: 'text.secondary' }}>
                  {milestone.points.join(' · ')}
                </Typography>
              )}
            </Box>
          ))}
        </Box>
      </Box>
    </>
  );
}

function DomainsOverview() {
  const groups = skills.filter((group) => group.technologies.length);
  return (
    <JoinedList label="Technical domains">
      {groups.map((group) => (
        <Box component="li" key={group.id} sx={{ display: 'flex', gap: 1.5, px: 2, py: 1.5 }}>
          <Box sx={{ width: 30, height: 30, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: 1, bgcolor: 'custom.accentSoft', color: 'custom.accent' }}>
            <DataIcon name={group.icon} size={16} strokeWidth={1.7} />
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontSize: '0.98rem', fontWeight: 600, lineHeight: 1.35 }}>
              {group.title}
              <Box component="span" sx={{ ml: 0.75, fontWeight: 400, color: 'custom.inkMuted', fontSize: '0.86rem' }}>
                · {group.technologies.length}
              </Box>
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.25, fontSize: '0.88rem', color: 'text.secondary' }}>
              {group.technologies.join(' · ')}
            </Typography>
          </Box>
        </Box>
      ))}
    </JoinedList>
  );
}

function ResponsibilitiesOverview() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {contributionStages.map((stage, index) => {
        const items = contributions.filter((item) => item.stage === stage.id);
        if (!items.length) return null;
        return (
          <Box key={stage.id}>
            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mb: 1.25 }}>
              <Typography variant="mono" sx={{ fontSize: '0.72rem', color: 'custom.accent' }}>
                {String(index + 1).padStart(2, '0')}
              </Typography>
              <Typography sx={{ fontWeight: 600 }}>{stage.title}</Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                · {stage.summary}
              </Typography>
            </Box>
            <JoinedList label={stage.title}>
              {items.map((item) => (
                <Box component="li" key={item.id} sx={{ px: 2, py: 1.25 }}>
                  <Typography sx={{ fontSize: '0.96rem', fontWeight: 600, lineHeight: 1.35 }}>{item.title}</Typography>
                  <Typography variant="body2" sx={{ mt: 0.25, fontSize: '0.88rem', color: 'text.secondary' }}>
                    {item.description}
                  </Typography>
                </Box>
              ))}
            </JoinedList>
          </Box>
        );
      })}
    </Box>
  );
}

const BODY = {
  projects: ProjectsOverview,
  period: PeriodOverview,
  domains: DomainsOverview,
  responsibilities: ResponsibilitiesOverview,
};

/** Keeps the last metric rendered while the modal fades out. */
export default function MetricDialog({ metric, onClose }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const [shown, setShown] = useState(metric);
  if (metric && metric !== shown) setShown(metric);
  // Where to go once the modal has closed: a section id or a project hash.
  const after = useRef(null);

  const goTo = (target) => {
    after.current = target;
    onClose();
  };

  const handleExited = () => {
    const target = after.current;
    after.current = null;
    if (!target) return;
    if (target.startsWith('project-')) {
      if (window.location.hash === `#${target}`) window.history.replaceState(null, '', window.location.pathname);
      window.location.hash = target;
    } else {
      scrollToSection(target);
    }
  };

  const Body = shown ? BODY[shown.id] : null;
  const section = shown ? SECTION[shown.id] : null;

  return (
    <Dialog
      open={Boolean(metric)}
      onClose={onClose}
      fullScreen={fullScreen}
      fullWidth
      maxWidth="md"
      aria-labelledby="metric-dialog-title"
      slotProps={{
        transition: { onExited: handleExited },
        paper: { sx: { bgcolor: 'background.default', borderRadius: fullScreen ? 0 : 2, backgroundImage: 'none', ...(fullScreen ? {} : { maxWidth: 840, m: 3, maxHeight: 'calc(100% - 48px)' }) } },
      }}
    >
      {shown && (
        <Box sx={{ display: 'flex', flexDirection: 'column', maxHeight: fullScreen ? '100%' : 'calc(100vh - 48px)' }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, px: { xs: 2.5, sm: 4, md: 5 }, pt: 3, pb: 2.5, borderBottom: 1, borderColor: 'divider' }}>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="overline" component="p" sx={{ color: 'custom.accent' }}>
                At a glance · {shown.label}
              </Typography>
              <Typography id="metric-dialog-title" component="h2" sx={{ mt: 0.5, fontSize: { xs: '2rem', sm: '2.6rem' }, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                {shown.value}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary', lineHeight: 1.6 }}>
                {EXPLAIN[shown.id]}
              </Typography>
            </Box>
            <IconButton size="small" aria-label="Close" onClick={onClose} sx={{ mt: -0.5, mr: -1 }}>
              <X size={19} />
            </IconButton>
          </Box>

          <Box sx={{ flex: 1, overflowY: 'auto', px: { xs: 2.5, sm: 4, md: 5 }, py: 3 }}>
            {Body && <Body onOpenProject={(id) => goTo(id)} />}
          </Box>

          {section && (
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', px: { xs: 2.5, sm: 4, md: 5 }, py: 1.75, borderTop: 1, borderColor: 'divider' }}>
              <Button variant="text" endIcon={<ArrowRight size={16} />} onClick={() => goTo(section.id)}>
                {section.label}
              </Button>
            </Box>
          )}
        </Box>
      )}
    </Dialog>
  );
}
