import React from "react";

const titleStyle = {
  color: "white",
  letterSpacing: "3px",
  fontFamily: "'Poppins', Arial, sans-serif",
};

export default function SectionTitle({ children }) {
  return <div className="heading"><h3 style={titleStyle}>{children}</h3></div>;
}
