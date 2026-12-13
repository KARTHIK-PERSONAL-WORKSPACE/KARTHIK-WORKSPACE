import { Box, ButtonBase, Typography } from '@mui/material';
import { ArrowUpRight } from 'lucide-react';
import { fieldActivities, projects } from '../../data';
import useReveal from '../../hooks/useReveal';
import DataIcon from '../common/DataIcon';
import { EASE_OUT } from '../common/motion';
import PlaceholderText from '../common/PlaceholderText';
import Section from '../common/Section';

const appear = (visible, delay) => ({
  opacity: visible ? 1 : 0,
  transform: visible ? 'none' : 'translateY(10px)',
  transition: `opacity 600ms ease ${delay}ms, transform 800ms ${EASE_OUT} ${delay}ms`,
  '@media print': { opacity: 1, transform: 'none' },
  '@media (prefers-reduced-motion: reduce)': { transform: 'none', transition: 'opacity 300ms ease' },
});

// Opens the related project's details (the register listens to the URL hash).
const openProject = (id) => {
  if (window.location.hash === `#${id}`) window.history.replaceState(null, '', window.location.pathname);
  window.location.hash = id;
};

/** What I did, in order, as numbered steps joined by a rail. */
function Steps({ steps, visible, delay }) {
  return (
    <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, position: 'relative' }}>
      {steps.map((step, index) => (
        <Box
          component="li"
          key={step.title}
          sx={{
            position: 'relative',
            display: 'grid',
            gridTemplateColumns: '32px minmax(0, 1fr)',
            columnGap: 1.75,
            pb: index < steps.length - 1 ? 2 : 0,
            ...appear(visible, delay + index * 90),
            // The rail between step markers
            '&::before':
              index < steps.length - 1
                ? { content: '""', position: 'absolute', left: 15.5, top: 34, bottom: 2, width: '1px', bgcolor: 'custom.borderStrong' }
                : undefined,
          }}
        >
          <Box sx={{ width: 32, height: 32, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'custom.accentSoft', color: 'custom.accent' }}>
            <DataIcon name={step.icon} size={15} />
          </Box>
          <Box sx={{ minWidth: 0, pt: 0.5 }}>
            <Typography sx={{ fontWeight: 600, fontSize: '0.95rem', lineHeight: 1.35, color: 'text.primary' }}>
              <Box component="span" sx={{ fontFamily: (theme) => theme.typography.mono.fontFamily, fontSize: '0.72rem', color: 'custom.accent', mr: 1 }}>
                {String(index + 1).padStart(2, '0')}
              </Box>
              {step.title}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.25 }}>
              {step.detail}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}

function ActivityCard({ activity, index }) {
  const [ref, visible] = useReveal();
  const delay = index * 140;
  const project = activity.project ? projects.find((item) => item.id === activity.project) : null;

  return (
    <Box
      component="article"
      ref={ref}
      aria-labelledby={`${activity.id}-title`}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2.5,
        p: { xs: 2.5, sm: 3.5 },
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'custom.border',
        borderRadius: 1.5,
        minWidth: 0,
        ...appear(visible, delay),
        '@media print': { breakInside: 'avoid' },
      }}
    >
      {/* Context and period */}
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
        <Box sx={{ width: 40, height: 40, flexShrink: 0, borderRadius: 1, display: 'grid', placeItems: 'center', bgcolor: 'custom.ink', color: 'common.white' }}>
          <DataIcon name={activity.icon} size={19} />
        </Box>
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography variant="overline" component="p" sx={{ lineHeight: 1.4, color: 'custom.accent' }}>
            {activity.context}
          </Typography>
          <Typography variant="mono" component="p" sx={{ color: 'text.secondary', mt: 0.25 }}>
            <PlaceholderText>{activity.period}</PlaceholderText>
          </Typography>
        </Box>
      </Box>

      <Box>
        <Typography variant="h3" component="h3" id={`${activity.id}-title`}>
          {activity.title}
        </Typography>
        {/* The scale, in one number */}
        <Box sx={{ mt: 1.5, display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', columnGap: 1.25, rowGap: 0.25 }}>
          <Box sx={{ fontSize: { xs: '2.25rem', sm: '2.75rem' }, lineHeight: 1, fontWeight: 400, letterSpacing: '-0.02em', color: 'custom.ink' }}>
            {activity.figure.value}
          </Box>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {activity.figure.label}
          </Typography>
        </Box>
        <Typography variant="body1" sx={{ mt: 1.5, color: 'text.secondary' }}>
          {activity.summary}
        </Typography>
      </Box>

      <Box sx={{ borderTop: 1, borderColor: 'custom.border', pt: 2.5 }}>
        <Steps steps={activity.steps} visible={visible} delay={delay + 200} />
      </Box>

      {activity.places?.length > 0 && (
        <Box>
          <Typography variant="overline" component="p" sx={{ mb: 1 }}>
            Stations covered · {activity.places.length}
          </Typography>
          <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
            {activity.places.map((place) => (
              <Box component="li" key={place} sx={{ px: 1.25, py: 0.5, fontSize: '0.8rem', borderRadius: 1, bgcolor: 'custom.subtle', color: 'text.primary', border: 1, borderColor: 'custom.border' }}>
                {place}
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {project && (
        <ButtonBase
          onClick={() => openProject(project.id)}
          sx={{
            mt: 'auto',
            alignSelf: 'flex-start',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.75,
            px: 1.5,
            py: 0.875,
            borderRadius: 1,
            border: 1,
            borderColor: 'custom.borderStrong',
            fontSize: '0.85rem',
            fontWeight: 500,
            color: 'custom.accent',
            textAlign: 'left',
            '&:hover': { bgcolor: 'custom.accentSoft' },
            '&:focus-visible': { outline: '2px solid', outlineColor: 'custom.accent', outlineOffset: 2 },
            '@media print': { display: 'none' },
          }}
        >
          Related project: {project.name}
          <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden style={{ flexShrink: 0 }} />
        </ButtonBase>
      )}
    </Box>
  );
}

/** Organisation-level work on the ground, alongside the software projects. */
export default function FieldOperations() {
  if (!fieldActivities.length) return null;
  return (
    <Section
      id="field-operations"
      index="05"
      eyebrow="Beyond the projects"
      title="Field operations"
      description="Organisation-level work on the ground, alongside the software projects: election camera operations and the onsite 3D survey for the Nashik Kumbh railway stations."
    >
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' }, gap: { xs: 2.5, md: 3 }, alignItems: 'stretch' }}>
        {fieldActivities.map((activity, index) => (
          <ActivityCard key={activity.id} activity={activity} index={index} />
        ))}
      </Box>
    </Section>
  );
}
