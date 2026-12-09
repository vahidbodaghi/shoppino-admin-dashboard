export default function TablePagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  if (totalPages <= 0) return null;

  const getPages = () => {
    const pages = new Set();

  
    for (let i = 1; i <= Math.min(2, totalPages); i++) {
      pages.add(i);
    }

   
    for (let i = Math.max(1, totalPages - 1); i <= totalPages; i++) {
      pages.add(i);
    }

   
    for (
      let i = Math.max(1, currentPage - 1);
      i <= Math.min(totalPages, currentPage + 1);
      i++
    ) {
      pages.add(i);
    }

    return Array.from(pages).sort((a, b) => a - b);
  };

  const pages = getPages();

  return (
    <div className="flex items-center justify-center gap-4 border-t border-[#eeeaf8] bg-white p-5">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="rounded-xl border border-[#9ec6fa] bg-white px-4 py-2 text-sm font-medium text-[#6425ff] transition-all duration-200 hover:bg-[#9ec6fa]/30 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        {pages.map((page, index) => (
          <div key={page} className="flex items-center gap-2">
            {index > 0 && page - pages[index - 1] > 1 && (
              <span className="px-1 text-sm font-semibold text-gray-400">
                ...
              </span>
            )}

            <button
              type="button"
              onClick={() => onPageChange(page)}
              className={`flex h-10 min-w-10 items-center justify-center rounded-xl px-3 text-sm font-semibold transition-all duration-200 ${
                currentPage === page
                  ? "bg-[#6425ff] text-white shadow-lg shadow-[#6425ff]/20"
                  : "border border-transparent bg-[#f5f2ff] text-[#6425ff] hover:border-[#a6f7e2] hover:bg-[#a6f7e2] hover:-translate-y-0.5"
              }`}
            >
              {page}
            </button>
          </div>
        ))}

        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="rounded-xl border border-[#9ec6fa] bg-white px-4 py-2 text-sm font-medium text-[#6425ff] transition-all duration-200 hover:bg-[#9ec6fa]/30 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}
