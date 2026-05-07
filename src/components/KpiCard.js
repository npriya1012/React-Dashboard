import React from "react";

const KPIcard = ({ title, value }) => {
  return (
    <div
      style={{
        padding: "20px",
        background: "#fff",
        borderRadius: "10px",
        width: "200px",
        boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  );
};

export default KPIcard;