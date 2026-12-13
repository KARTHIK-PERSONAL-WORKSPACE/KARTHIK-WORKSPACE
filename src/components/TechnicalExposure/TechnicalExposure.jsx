import { Box } from '@mui/material';
import { useState } from 'react';
import { skills } from '../../data';
import useReveal from '../../hooks/useReveal';
import Section from '../common/Section';
import AreaStats from './AreaStats';
import ElementTile from './ElementTile';

// Areas without technologies yet stay in data/skills.js but are not shown.
const groups = skills.filter((group) => group.technologies.length);
const elements = groups.flatMap((group) =>
  group.technologies.map((name) => ({ name, groupId: group.id, groupTitle: group.title })),
);

/** Area stats on top, then every technology as an icon tile. Clicking an area highlights its tiles. */
export default function TechnicalExposure() {
  const [selectedId, setSelectedId] = useState(null);
  const [ref, visible] = useReveal();

  return (
    <Section id="technical-exposure" index="03" eyebrow="Technical exposure" title="Technologies by area of work">
      <AreaStats groups={groups} total={elements.length} selectedId={selectedId} onSelect={setSelectedId} />
      <Box
        ref={ref}
        component="ul"
        aria-label="Technologies"
        sx={{
          listStyle: 'none',
          m: 0,
          p: 0,
          mt: { xs: 2, md: 2.5 },
          display: 'grid',
          gap: { xs: 0.75, md: 1 },
          gridTemplateColumns: {
            xs: 'repeat(4, minmax(0, 1fr))',
            sm: 'repeat(5, minmax(0, 1fr))',
            md: 'repeat(8, minmax(0, 1fr))',
            lg: 'repeat(13, minmax(0, 1fr))',
          },
        }}
      >
        {elements.map((element, index) => (
          <ElementTile
            key={element.name}
            element={element}
            index={index}
            visible={visible}
            dimmed={Boolean(selectedId) && element.groupId !== selectedId}
          />
        ))}
      </Box>
    </Section>
  );
}
