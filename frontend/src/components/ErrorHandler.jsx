import React from "react";

function ErrorHandler({ error }) {
  if (!error) return null;
  return <div data-testid="error-handler">{error}</div>;
}

export default ErrorHandler;