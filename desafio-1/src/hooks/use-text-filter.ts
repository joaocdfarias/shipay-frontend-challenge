import { useMemo } from "react";

function useTextFilter<T>(
  items: T[],
  query: string,
  getText: (item: T) => string
) {
  return useMemo(() => {
    const term = query.trim().toLowerCase();

    if (!term) return items;

    return items.filter((item) => getText(item).toLowerCase().includes(term));
  }, [items, query, getText]);
}

export default useTextFilter;