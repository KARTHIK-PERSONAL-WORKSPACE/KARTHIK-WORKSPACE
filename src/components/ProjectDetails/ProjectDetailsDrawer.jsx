import { Box, Drawer, Snackbar } from '@mui/material';
import { useCallback, useEffect, useRef, useState } from 'react';
import DrawerHeader from './DrawerHeader';
import ProjectDetailsContent from './ProjectDetailsContent';
import { copyText, projectUrl } from '../../utils/links';

/**
 * Right-hand drawer with the full project record. Keeps the last project
 * rendered while closing so the exit transition never shows empty content.
 */
export default function ProjectDetailsDrawer({ project, projects, onNavigate, onClose }) {
  const [snackbar, setSnackbar] = useState(null);
  const scrollRef = useRef(null);
  // Remember the last opened project (React's "adjust state on prop change"
  // pattern) so content stays visible during the closing transition.
  const [shown, setShown] = useState(project);
  if (project && project !== shown) setShown(project);

  const index = shown ? projects.findIndex((item) => item.id === shown.id) : -1;
  const previous = index > 0 ? projects[index - 1] : null;
  const next = index >= 0 && index < projects.length - 1 ? projects[index + 1] : null;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [shown?.id]);

  const handleKeyDown = useCallback(
    (event) => {
      if (event.target.closest?.('input, textarea')) return;
      if (event.key === 'ArrowLeft' && previous) onNavigate(previous.id);
      if (event.key === 'ArrowRight' && next) onNavigate(next.id);
    },
    [previous, next, onNavigate],
  );

  const handleCopyLink = useCallback(async () => {
    const copied = await copyText(projectUrl(shown.id));
    setSnackbar(copied ? 'Link to this project copied' : 'Could not access the clipboard. Copy the address bar instead.');
  }, [shown]);

  return (
    <>
      <Drawer
        anchor="right"
        open={Boolean(project)}
        onClose={onClose}
        onKeyDown={handleKeyDown}
        slotProps={{
          paper: {
            sx: { width: { xs: '100%', sm: 600 }, maxWidth: '100%' },
            role: 'dialog',
            'aria-labelledby': 'project-details-title',
          },
        }}
      >
        {shown && (
          <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <DrawerHeader
              project={shown}
              position={index + 1}
              total={projects.length}
              previous={previous}
              next={next}
              onNavigate={onNavigate}
              onCopyLink={handleCopyLink}
              onClose={onClose}
            />
            <Box ref={scrollRef} sx={{ flex: 1, overflowY: 'auto' }}>
              <ProjectDetailsContent project={shown} />
            </Box>
          </Box>
        )}
      </Drawer>

      <Snackbar
        open={Boolean(snackbar)}
        message={snackbar}
        autoHideDuration={2800}
        onClose={() => setSnackbar(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      />
    </>
  );
}
