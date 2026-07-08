import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ pagination, onPageChange }) => {
  const { page, pages } = pagination;

  if (pages <= 1) return null;

  // Generate numbered list
  const pageNumbers = [];
  for (let i = 1; i <= pages; i++) {
    pageNumbers.push(i);
  }

  return (
    <nav className="flex items-center justify-between border-t border-gray-100 px-4 py-3 sm:px-6 mt-8" aria-label="Pagination">
      <div className="hidden sm:block">
        <p className="text-sm text-gray-500">
          Showing page <span className="font-semibold text-gray-700">{page}</span> of{' '}
          <span className="font-semibold text-gray-700">{pages}</span>
        </p>
      </div>

      <div className="flex flex-1 justify-between sm:justify-end gap-2">
        {/* Previous */}
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="relative inline-flex items-center gap-1 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:hover:bg-white transition"
          id="btn-prev-page"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Previous</span>
        </button>

        {/* Numbers for desktop */}
        <div className="hidden md:flex gap-1">
          {pageNumbers.map((num) => (
            <button
              key={num}
              onClick={() => onPageChange(num)}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition ${
                page === num
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-white border border-gray-200 text-gray-500 hover:bg-gray-50'
              }`}
              id={`btn-page-${num}`}
            >
              {num}
            </button>
          ))}
        </div>

        {/* Next */}
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page >= pages}
          className="relative inline-flex items-center gap-1 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:hover:bg-white transition"
          id="btn-next-page"
        >
          <span>Next</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </nav>
  );
};

export default Pagination;
