const PAGE_SIZE = 8;

/** Returns one page of a list, kept inside the pages that exist. */
export function paginate<Item>(
  items: readonly Item[],
  page: number,
  pageSize = PAGE_SIZE,
) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(Math.max(1, page), totalPages);
  return {
    items: items.slice((current - 1) * pageSize, current * pageSize),
    page: current,
    totalPages,
  };
}

/** Tells whether any of the texts contains the search term, ignoring case. */
export function matchesTerm(query: string, ...texts: readonly string[]) {
  const term = query.trim().toLowerCase();
  return !term || texts.some((text) => text.toLowerCase().includes(term));
}
