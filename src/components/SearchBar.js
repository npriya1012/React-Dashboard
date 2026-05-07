import React from "react";

const SearchBar = ({ value, onChange }) => {
  return (
    <input
      placeholder="Search users..."
      value={value}
      onChange={onChange}
      style={{
        padding: "10px",
        width: "300px",
        marginBottom: "20px",
      }}
    />
  );
};

export default SearchBar;