import React from "react";

const ErrorHandler = ({ error }) => {
  if (!error) return null;
  return (
    <div role="alert">
      <p>{error.message || "An error occurred"}</p>
    </div>
  );
};

export default ErrorHandler;
