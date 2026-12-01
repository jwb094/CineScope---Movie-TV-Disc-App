export default function Pagination({ setPage, pageNo = 1, totalPages = 1 }) {
  const className =
    "inline-flex px-3 py-2 bg-white text-black rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <nav aria-label="Page navigation" className="mt-6 flex justify-center">
      <div className="flex items-center gap-2">
        <button
          type="button"
          className={className}
          disabled={pageNo <= 1}
          onClick={() => setPage(1)}
        >
          First
        </button>
        <button
          type="button"
          className={className}
          disabled={pageNo <= 1}
          onClick={() => setPage(pageNo - 1)}
        >
          Previous
        </button>

        <span className="px-3 py-2 text-white">{`Page ${pageNo} of ${totalPages}`}</span>

        <button
          type="button"
          className={className}
          disabled={pageNo >= totalPages}
          onClick={() => setPage(pageNo + 1)}
        >
          Next
        </button>
        <button
          type="button"
          className={className}
          disabled={pageNo >= totalPages}
          onClick={() => setPage(totalPages)}
        >
          Last
        </button>
      </div>
    </nav>
  );
}
