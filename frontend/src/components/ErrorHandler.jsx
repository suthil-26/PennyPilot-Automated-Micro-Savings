import React from "react";

function ErrorHandler({ error }) {
  if (!error) {
    return null;
  }

  return (
    <div role="alert">
      {String(error)}
    </div>
  );
}

export default ErrorHandler;