import React from "react";

const Alert = ({ status, message }) => {
  if (status === "success") {
    return <div data-testid="alert-success">{message || "Operation successful"}</div>;
  }
  if (status === "warning") {
    return <div data-testid="alert-warning">{message || "Something went wrong"}</div>;
  }
  return null;
};

export default Alert;
