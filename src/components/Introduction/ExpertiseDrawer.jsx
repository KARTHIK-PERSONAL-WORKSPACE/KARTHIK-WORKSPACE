import { Box, ButtonBase, Chip, Drawer, IconButton, Typography } from '@mui/material';
import { ChevronRight, X } from 'lucide-react';
import { useState } from 'react';
import { projects, skills } from '../../data';
import DataIcon from '../common/DataIcon';

/**
 * Side panel with a short overview of one area of expertise. Everything in it
 * comes from the data: the layer note (profile.js), the skill group's
 * description and technologies (skills.js), and the projects whose
 * technologies include them (projects.js). No new claims are made here.
 */

const skillsById = new Map(skills.map((group) => [group.id, group]));

/** Projects that use at least one of the given technologies, in register order. */
const projectsUsing = (technologies) => {
  const wanted = new Set(technologies);
  return projects.filter((project) => project.technologies.some((technology) => wanted.has(technology)));
};

function Heading({ children }) {
  return (
    <Typography variant="overline" component="h3" sx={{ display: 'block', mb: 1.25, color: 'custom.inkMuted' }}>
      {children}
    </Typography>
  );
}

function Overview({ area, layer, onOpenProject }) {
  const group = skillsById.get(area.skills);
  const technologies = group?.technologies ?? [];
  const used = projectsUsing(technologies);

  return (
    <Box sx={{ px: { xs: 2.5, sm: 4 }, pt: 4, pb: 6 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75 }}>
        <Box sx={{ width: 44, height: 44, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: 1.25, bgcolor: 'custom.accentSoft', color: 'custom.accent' }}>
          <DataIcon name={area.icon} size={22} strokeWidth={1.7} />
        </Box>
        <Box sx={{ minWidth: 0 }}>
          {layer && (
            <Typography variant="mono" component="p" sx={{ fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'custom.accent' }}>
              {layer.label} layer
            </Typography>
          )}
          <Typography variant="h3" component="h2" id="expertise-details-title" sx={{ fontSize: { xs: '1.5rem', sm: '1.75rem' }, lineHeight: 1.2 }}>
            {group?.title ?? area.label}
          </Typography>
        </Box>
      </Box>

      {(layer?.note || group?.description) && (
        <Box sx={{ mt: 3, pl: 2, borderLeft: 2, borderColor: 'custom.accent' }}>
          {layer?.note && (
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {layer.note}
            </Typography>
          )}
          {group?.description && (
            <Typography sx={{ mt: 0.5, color: 'text.primary', lineHeight: 1.6 }}>{group.description}</Typography>
          )}
        </Box>
      )}

      {technologies.length > 0 && (
        <Box sx={{ mt: 4 }}>
          <Heading>Technologies · {technologies.length}</Heading>
          <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
            {technologies.map((technology) => (
              <Box component="li" key={technology}>
                <Chip label={technology} size="small" variant="outlined" sx={{ bgcolor: 'background.paper' }} />
              </Box>
            ))}
          </Box>
        </Box>
      )}

      <Box sx={{ mt: 4 }}>
        <Heading>Used in {used.length} {used.length === 1 ? 'project' : 'projects'}</Heading>
        {used.length ? (
          <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, border: 1, borderColor: 'divider', borderRadius: 1.5, overflow: 'hidden', bgcolor: 'background.paper' }}>
            {used.map((project, index) => (
              <Box component="li" key={project.id} sx={{ borderTop: index ? 1 : 0, borderColor: 'divider' }}>
                <ButtonBase
                  onClick={() => onOpenProject(project.id)}
                  sx={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    px: 2,
                    py: 1.25,
                    textAlign: 'left',
                    justifyContent: 'flex-start',
                    transition: 'background-color 160ms ease',
                    '&:hover': { bgcolor: 'custom.accentSoft' },
                    '&:hover .row-arrow': { transform: 'translateX(2px)', color: 'custom.accent' },
                  }}
                >
                  <Typography variant="mono" sx={{ fontSize: '0.72rem', color: 'custom.inkMuted', flexShrink: 0 }}>
                    {project.number}
                  </Typography>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography sx={{ fontSize: '0.92rem', fontWeight: 600, lineHeight: 1.35, color: 'text.primary' }}>{project.name}</Typography>
                    {project.tagline && (
                      <Typography variant="body2" sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>
                        {project.tagline}
                      </Typography>
                    )}
                  </Box>
                  <Box className="row-arrow" sx={{ display: 'flex', color: 'custom.inkMuted', transition: 'transform 200ms ease, color 200ms ease' }}>
                    <ChevronRight size={16} />
                  </Box>
                </ButtonBase>
              </Box>
            ))}
          </Box>
        ) : (
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            No listed project names these technologies yet.
          </Typography>
        )}
      </Box>
    </Box>
  );
}

/** Right-hand panel; keeps the last area rendered while it slides closed. */
export default function ExpertiseDrawer({ area, layer, onClose }) {
  const [shown, setShown] = useState({ area, layer });
  if (area && area !== shown.area) setShown({ area, layer });

  // Opens the project's own details (the register listens to the URL hash).
  const openProject = (id) => {
    onClose();
    // Clear a matching hash first so the change always registers.
    if (window.location.hash === `#${id}`) window.history.replaceState(null, '', window.location.pathname);
    window.location.hash = id;
  };

  return (
    <Drawer
      anchor="right"
      open={Boolean(area)}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: { width: { xs: '100%', sm: 520 }, maxWidth: '100%' },
          role: 'dialog',
          'aria-labelledby': 'expertise-details-title',
        },
      }}
    >
      {shown.area && (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              px: { xs: 2, sm: 3 },
              height: 56,
              flexShrink: 0,
              borderBottom: 1,
              borderColor: 'divider',
              bgcolor: 'background.default',
            }}
          >
            <Typography variant="mono" sx={{ flex: 1, color: 'custom.inkMuted' }}>
              Area of expertise · {shown.area.label}
            </Typography>
            <IconButton size="small" aria-label="Close overview" onClick={onClose}>
              <X size={19} />
            </IconButton>
          </Box>
          <Box sx={{ flex: 1, overflowY: 'auto' }}>
            <Overview area={shown.area} layer={shown.layer} onOpenProject={openProject} />
          </Box>
        </Box>
      )}
    </Drawer>
  );
}
