import React from "react";

function ErrorHandler({ error }) {
  if (!error) {
    return null;
  }

  let message = "Something went wrong";

  if (error.response?.status === 500) {
    message = "Internal Server Error";
  } else if (error.response?.status === 401) {
    message = "Unauthorized";
  } else if (error.response?.data?.message) {
    message = error.response.data.message;
  } else if (error.message) {
    message = error.message;
  } else if (typeof error === "string") {
    message = error;
  }

  return (
    <div
      role="alert"
      data-testid="error-handler"
    >
      {message}
    </div>
  );
}

export default ErrorHandler;