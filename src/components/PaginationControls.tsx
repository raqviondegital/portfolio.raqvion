'use client';

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  itemLabel?: string;
  onPageChange: (page: number) => void;
  onItemsPerPageChange?: (perPage: number) => void;
  perPageOptions?: number[];
}

function getPageTokens(current: number, total: number): Array<number | 'ellipsis-left' | 'ellipsis-right'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const tokens: Array<number | 'ellipsis-left' | 'ellipsis-right'> = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);

  if (left > 2) tokens.push('ellipsis-left');
  for (let p = left; p <= right; p += 1) {
    tokens.push(p);
  }
  if (right < total - 1) tokens.push('ellipsis-right');
  tokens.push(total);

  return tokens;
}

export default function PaginationControls({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  itemLabel = 'items',
  onPageChange,
  onItemsPerPageChange,
  perPageOptions,
}: PaginationControlsProps) {
  if (totalItems === 0) return null;

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(totalItems, currentPage * itemsPerPage);
  const tokens = getPageTokens(currentPage, totalPages);

  return (
    <div className="robotic-review-panel mt-10 flex flex-col items-center justify-between gap-4 px-5 py-4 sm:flex-row">
      {/* Range Info & Per-Page Selector */}
      <div className="flex flex-wrap items-center gap-3 font-sans text-xs text-[#6F6A63]">
        <span>
          Showing <strong className="font-semibold text-[#4E463C]">{startItem}–{endItem}</strong> of{' '}
          <strong className="font-semibold text-[#4E463C]">{totalItems}</strong> {itemLabel}
        </span>

        {onItemsPerPageChange && perPageOptions && perPageOptions.length > 1 && (
          <label className="inline-flex items-center gap-1.5">
            <span>Per page:</span>
            <select
              value={itemsPerPage}
              onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
              className="rounded border border-[#E7E2DA] bg-white px-2 py-1 font-sans text-xs font-semibold text-[#4E463C] outline-none focus:border-[#0891B2]"
            >
              {perPageOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {/* Page Buttons */}
      {totalPages > 1 && (
        <nav aria-label="Pagination" className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(1)}
            aria-label="First page"
            className="robotic-mobile-toggle robotic-mobile-toggle--light inline-flex h-9 w-9 items-center justify-center text-[#4E463C] transition-colors hover:text-[#0891B2] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronsLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            aria-label="Previous page"
            className="robotic-mobile-toggle robotic-mobile-toggle--light inline-flex h-9 w-9 items-center justify-center text-[#4E463C] transition-colors hover:text-[#0891B2] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {tokens.map((token) => {
            if (token === 'ellipsis-left' || token === 'ellipsis-right') {
              return (
                <span
                  key={token}
                  className="px-1.5 font-sans text-xs font-semibold text-[#6F6A63]"
                >
                  …
                </span>
              );
            }

            const isActive = token === currentPage;
            return (
              <button
                key={token}
                type="button"
                onClick={() => onPageChange(token)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={`Page ${token}`}
                className={`relative inline-flex h-9 min-w-[36px] items-center justify-center rounded-md border px-2.5 font-sans text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'border-[#0891B2] bg-gradient-to-b from-[#0891B2]/15 to-[#A98E73]/15 text-[#2D2720] shadow-[0_0_12px_rgba(8,145,178,0.18)]'
                    : 'border-[#E7E2DA] bg-white/80 text-[#4E463C] hover:border-[#A98E73] hover:bg-white'
                }`}
              >
                {token}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0.5 left-2 right-2 h-0.5 rounded-full bg-gradient-to-r from-[#0891B2] to-[#A98E73]"
                  />
                )}
              </button>
            );
          })}

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            aria-label="Next page"
            className="robotic-mobile-toggle robotic-mobile-toggle--light inline-flex h-9 w-9 items-center justify-center text-[#4E463C] transition-colors hover:text-[#0891B2] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(totalPages)}
            aria-label="Last page"
            className="robotic-mobile-toggle robotic-mobile-toggle--light inline-flex h-9 w-9 items-center justify-center text-[#4E463C] transition-colors hover:text-[#0891B2] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronsRight className="h-4 w-4" />
          </button>
        </nav>
      )}
    </div>
  );
}
