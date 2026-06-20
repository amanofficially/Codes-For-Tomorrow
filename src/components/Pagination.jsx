import { usePosts } from "../context/PostContext";

const Pagination = () => {
  const { currentPage, totalPages, goToPage } = usePosts();

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  );

  return (
    <div className="pagination">
      <button
        className="page-button prev-button"
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        &laquo;
      </button>

      {pageNumbers.map((pageNumber) => (
        <button
          key={pageNumber}
          className={`page-button ${pageNumber === currentPage ? "active" : ""}`}
          onClick={() => goToPage(pageNumber)}
        >
          {pageNumber}
        </button>
      ))}

      <button
        className="page-button next-button"
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        &raquo;
      </button>
    </div>
  );
};

export default Pagination;
