import React, { useState } from "react";

function Pagination() {
  const items = [
    "Item 1","Item 2","Item 3","Item 4","Item 5",
    "Item 6","Item 7","Item 8","Item 9","Item 10",
    "Item 11","Item 12","Item 13","Item 14","Item 15",
    "Item 16","Item 17","Item 18","Item 19","Item 20",
  ];

  const itemsPerPage = 5;

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(items.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const currentItems = items.slice(startIndex, endIndex);

  return (
    <div>
      <h2>Pagination Example</h2>

      <ul>
        {currentItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <button
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous
      </button>

      <span style={{ margin: "0 10px" }}>
        Page {currentPage} of {totalPages}
      </span>

      <button
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;