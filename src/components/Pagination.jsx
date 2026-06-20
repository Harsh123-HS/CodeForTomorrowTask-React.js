function Pagination({ currentPage, setCurrentPage, totalPages }) {
  return (
    <div className="flex justify-center gap-3 mt-10">

      {[...Array(totalPages).keys()].map((page) => (
        <button
          key={page}
          onClick={() => setCurrentPage(page + 1)}
          className={`w-10 h-10 rounded-full hover:bg-gray-400 hover:cursor-pointer ${
            currentPage === page + 1 ? "bg-black text-white" : ""
          }`}
        >
          {page + 1}
        </button>
      ))}

    </div>
  );
}

export default Pagination;
