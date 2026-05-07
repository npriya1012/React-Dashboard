import React from "react";

const Pagination = ({ totalPages, currentPage, setCurrentPage }) => {
  return (
    <div style={{ marginTop: "20px" }}>
      {[...Array(totalPages)].map((_, index) => (
        <button
          key={index}
          onClick={() => setCurrentPage(index + 1)}
          style={{
            margin: "5px",
            padding: "8px",
          }}
        >
          {index + 1}
        </button>
      ))}
    </div>
  );
};

export default Pagination;