import { useCallback, useEffect, useState } from 'react';

const PROJECT_HASH = /^#(project-[\w-]+)$/;

const readProjectIdFromHash = (validIds) => {
  const match = window.location.hash.match(PROJECT_HASH);
  return match && validIds.has(match[1]) ? match[1] : null;
};

/**
 * Selected project, kept in sync with the URL hash (#project-03) so any
 * project can be linked to directly from a shared URL.
 */
export default function useProjectSelection(projects) {
  const [validIds] = useState(() => new Set(projects.map((project) => project.id)));
  const [selectedId, setSelectedId] = useState(() => readProjectIdFromHash(validIds));

  useEffect(() => {
    const onHashChange = () => {
      const id = readProjectIdFromHash(validIds);
      if (id) setSelectedId(id);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [validIds]);

  const select = useCallback((id) => {
    setSelectedId(id);
    window.history.replaceState(null, '', `#${id}`);
  }, []);

  const clear = useCallback(() => {
    setSelectedId(null);
    window.history.replaceState(null, '', '#projects');
  }, []);

  return { selectedId, select, clear };
}
