import { Box } from '@mui/material';
import { useState } from 'react';
import ProjectGlyph from './ProjectGlyph';

/**
 * Top of a project card: the real screenshot when a `cover` is set, otherwise
 * (or if the image fails to load) the project's line glyph.
 */
export default function ProjectCover({ project }) {
  const [failed, setFailed] = useState(false);

  if (project.coverUrl && !failed) {
    return (
      <Box
        sx={{
          aspectRatio: '16 / 9',
          overflow: 'hidden',
          borderRadius: 1.25,
          bgcolor: 'custom.subtle',
          boxShadow: (theme) => `inset 0 0 0 1px ${theme.palette.custom.border}`,
        }}
      >
        <Box
          component="img"
          src={project.coverUrl}
          alt={`${project.name} screenshot`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="project-cover"
          sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block', transition: 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </Box>
    );
  }

  return (
    <Box sx={{ height: 42, display: 'flex', alignItems: 'center' }}>
      <ProjectGlyph name={project.illustration} categoryId={project.category.id} width={60} />
    </Box>
  );
}
