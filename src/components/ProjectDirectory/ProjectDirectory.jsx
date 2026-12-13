import { Box, Button, Fade, LinearProgress, Snackbar, Typography } from '@mui/material';
import { SearchX } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import { categories, projects, projectTechnologies, statusIndex } from '../../data';
import useProjectFilters from '../../hooks/useProjectFilters';
import useProjectSelection from '../../hooks/useProjectSelection';
import { downloadCsv } from '../../utils/csv';
import { projectsToCsv } from '../../utils/projectExport';
import ProjectDetailsDrawer from '../ProjectDetails/ProjectDetailsDrawer';
import Section from '../common/Section';
import ActiveFilters from './ActiveFilters';
import ProjectGallery from './ProjectGallery';
import RegisterToolbar from './RegisterToolbar';

const summary = [
  `${projects.length} projects`,
  `${projects.filter((project) => project.live).length} live`,
  `${projects.filter((project) => project.status.id === 'production').length} in production`,
  `${categories.filter((category) => category.count && category.id !== 'unassigned').length} categories`,
].join(' · ');

function EmptyState({ onReset }) {
  return (
    <Box sx={{ py: { xs: 6, md: 8 }, px: 2, textAlign: 'center' }}>
      <Box sx={{ display: 'inline-flex', p: 1.5, mb: 1.5, borderRadius: '50%', bgcolor: 'custom.subtle', color: 'custom.inkMuted' }}>
        <SearchX size={22} strokeWidth={1.6} aria-hidden />
      </Box>
      <Typography variant="h4" component="p">
        No projects match these filters
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5, mb: 2 }}>
        Try a different search, or clear the filters to see all {projects.length} projects.
      </Typography>
      <Button variant="outlined" size="small" onClick={onReset}>
        Clear filters
      </Button>
    </Box>
  );
}

/** Projects section: one register (toolbar, gallery, footer) plus the detail drawer. */
export default function ProjectDirectory() {
  const filters = useProjectFilters(projects);
  const { results, reset, isPending, signature } = filters;
  const { selectedId, select, clear } = useProjectSelection(projects);
  const [notice, setNotice] = useState(null);


  // Drawer navigation follows the current table order; a deep-linked project
  // outside the filter still opens on its own.
  const navigationList = useMemo(
    () => (results.some((project) => project.id === selectedId) ? results : projects),
    [results, selectedId],
  );
  const selectedProject = useMemo(() => projects.find((project) => project.id === selectedId) ?? null, [selectedId]);

  const handleExport = useCallback(() => {
    downloadCsv('project-register.csv', projectsToCsv(results));
    setNotice(`Exported ${results.length} ${results.length === 1 ? 'project' : 'projects'} to CSV`);
  }, [results]);

  return (
    <Section
      id="projects"
      index="02"
      eyebrow="Project portfolio"
      title="Projects and my role in each"
    >
      <Box
        sx={{
          border: 1,
          borderColor: 'divider',
          borderRadius: 1.5,
          bgcolor: 'background.paper',
          overflow: 'hidden',
          boxShadow: '0 1px 2px rgba(14, 27, 51, 0.04), 0 12px 32px -24px rgba(14, 27, 51, 0.25)',
        }}
      >
        <RegisterToolbar
          summary={summary}
          filters={filters}
          categories={categories}
          statuses={statusIndex}
          technologies={projectTechnologies}
          total={projects.length}
          onExport={handleExport}
          exportCount={results.length}
        />
        <ActiveFilters filters={filters} categories={categories} statuses={statusIndex} resultCount={results.length} total={projects.length} />

        <Box sx={{ position: 'relative', borderTop: 1, borderColor: 'divider' }}>
          <Fade in={isPending} unmountOnExit>
            <LinearProgress aria-label="Updating results" sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, zIndex: 1 }} />
          </Fade>

          {results.length ? (
            <ProjectGallery projects={results} viewKey={signature} selectedId={selectedId} onSelect={select} />
          ) : (
            <EmptyState onReset={reset} />
          )}
        </Box>
      </Box>

      <ProjectDetailsDrawer project={selectedProject} projects={navigationList} onNavigate={select} onClose={clear} />

      <Snackbar
        open={Boolean(notice)}
        message={notice}
        autoHideDuration={2600}
        onClose={() => setNotice(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Section>
  );
}
