import React from "react";

function ErrorHandler({ error }) {
  if (!error) {
    return null;
  }

  return (
    <div
      role="alert"
      style={{
        padding: "0.875rem 1.25rem",
        borderRadius: "0.75rem",
        border: "1px solid #fecaca",
        backgroundColor: "#fef2f2",
        color: "#991b1b",
        fontSize: "0.875rem",
        fontWeight: "600",
        margin: "1rem 0",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)"
      }}
    >
      {String(error)}
    </div>
  );
}

export default ErrorHandler;