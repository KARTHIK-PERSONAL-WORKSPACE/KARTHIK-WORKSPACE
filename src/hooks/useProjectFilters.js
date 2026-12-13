import { useCallback, useDeferredValue, useMemo, useState } from 'react';
import { matchesQuery } from '../utils/search';
import { compareProjects } from '../utils/projects';

export const ALL = 'all';
const DEFAULT_SORT = { key: 'number', direction: 'asc' };

/**
 * Search (name, role, description…), filters and sorting for the project table. The query is deferred
 * so typing stays responsive with large lists.
 */
export default function useProjectFilters(projects) {
  const [query, setQuery] = useState('');
  const [categoryId, setCategoryId] = useState(ALL);
  const [statusId, setStatusId] = useState(ALL);
  const [technology, setTechnology] = useState(null);
  const [keyOnly, setKeyOnly] = useState(false);
  const [sort, setSort] = useState(DEFAULT_SORT);
  const deferredQuery = useDeferredValue(query);

  const results = useMemo(() => {
    const filtered = projects.filter(
      (project) =>
        (categoryId === ALL || project.category.id === categoryId) &&
        (statusId === ALL || project.status.id === statusId) &&
        (!technology || project.technologies.includes(technology)) &&
        (!keyOnly || project.featured) &&
        matchesQuery(project.searchText, deferredQuery),
    );
    const direction = sort.direction === 'asc' ? 1 : -1;
    return filtered.sort((a, b) => compareProjects(a, b, sort.key, direction));
  }, [projects, categoryId, statusId, technology, keyOnly, deferredQuery, sort]);

  const reset = useCallback(() => {
    setQuery('');
    setCategoryId(ALL);
    setStatusId(ALL);
    setTechnology(null);
    setKeyOnly(false);
  }, []);

  const isFiltered =
    Boolean(query.trim()) || categoryId !== ALL || statusId !== ALL || Boolean(technology) || keyOnly;

  // True while the deferred search is catching up with typing.
  const isPending = query !== deferredQuery;

  // Changes whenever the visible result set or its order changes.
  const signature = [deferredQuery.trim(), categoryId, statusId, technology ?? '', keyOnly, sort.key, sort.direction].join('|');

  return {
    query,
    setQuery,
    categoryId,
    setCategoryId,
    statusId,
    setStatusId,
    technology,
    setTechnology,
    keyOnly,
    setKeyOnly,
    sort,
    setSort,
    results,
    isFiltered,
    isPending,
    signature,
    reset,
  };
}
