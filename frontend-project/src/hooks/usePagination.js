import { useMemo, useState } from "react";

const DEFAULT_PAGE_SIZE = 8;

export const usePagination = (items = [], pageSize = DEFAULT_PAGE_SIZE) => {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));

  const safePage = Math.min(page, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, safePage, pageSize]);

  const goToPage = (nextPage) => {
    const clamped = Math.min(Math.max(1, nextPage), totalPages);
    setPage(clamped);
  };

  const resetPage = () => setPage(1);

  return {
    page: safePage,
    totalPages,
    pageSize,
    totalItems: items.length,
    paginatedItems,
    goToPage,
    resetPage,
    hasPrev: safePage > 1,
    hasNext: safePage < totalPages,
  };
};
