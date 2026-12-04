export default function Pagination({ setPage, pageNo = 1, totalPages = 1 }) {
  // Use a distinct style for the selected page.
  const buttonClassName =
    "px-2 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:px-3";
  const className = `inline-flex ${buttonClassName} bg-white text-black hover:bg-gray-200`;
  const activeClassName = `inline-flex ${buttonClassName} bg-blue-600 text-white hover:bg-blue-700`;
  const desktopPageClassName = `hidden ${buttonClassName} md:inline-flex bg-white text-black hover:bg-gray-200`;
  const visiblePageCount = 5;
  const currentPage = Math.min(Math.max(1, pageNo), totalPages);

  // Center the visible page range around the current page when possible.
  let startPage = currentPage - Math.floor(visiblePageCount / 2);
  if (startPage < 1) {
    startPage = 1;
  }

  let endPage = startPage + visiblePageCount - 1;
  // Shift the range back if it goes beyond the last page.
  if (endPage > totalPages) {
    endPage = totalPages;
    startPage = endPage - visiblePageCount + 1;
    if (startPage < 1) {
      startPage = 1;
    }
  }

  // Create the page numbers that will be rendered as buttons.
  const pages = [];

  for (let page = startPage; page <= endPage; page += 1) {
    pages.push(page);
  }

  return (
    <nav
      aria-label="Page navigation"
      className="mt-6 flex flex-col items-center"
    >
      {/* Disable boundary controls when the current page is already at an end. */}
      <div className="flex flex-wrap items-center justify-center gap-1 md:gap-2">
        <button
          type="button"
          className={className}
          disabled={currentPage <= 1}
          onClick={() => setPage(1)}
        >
          First
        </button>
        <button
          type="button"
          className={className}
          disabled={currentPage <= 1}
          onClick={() => setPage(currentPage - 1)}
        >
          Previous
        </button>
        {/* Highlight the current page and allow direct page selection. */}
        {pages.map((page) => (
          <button
            key={page}
            type="button"
            className={
              currentPage === page ? activeClassName : desktopPageClassName
            }
            aria-current={currentPage === page ? "page" : undefined}
            onClick={() => setPage(page)}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          className={className}
          disabled={currentPage >= totalPages}
          onClick={() => setPage(currentPage + 1)}
        >
          Next
        </button>
        <button
          type="button"
          className={className}
          disabled={currentPage >= totalPages}
          onClick={() => setPage(totalPages)}
        >
          Last
        </button>
      </div>
      {/* Show the current page and total page count below the controls. */}
      <p className="mt-2 px-3 py-2 text-center text-sm text-slate-200 sm:text-base">{`Page ${currentPage} of ${totalPages}`}</p>
    </nav>
  );
}
