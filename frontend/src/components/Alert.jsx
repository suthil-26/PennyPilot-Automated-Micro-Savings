import React, { useEffect, useState } from "react";

const Alert = ({ status, message, autoDismiss = 3000 }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (autoDismiss > 0) {
      const timer = setTimeout(() => setVisible(false), autoDismiss);
      return () => clearTimeout(timer);
    }
  }, [autoDismiss]);

  if (!visible) return null;

  if (status === "success") {
    return <div data-testid="alert-success">{message || "Operation successful"}</div>;
  }
  if (status === "warning") {
    return <div data-testid="alert-warning">{message || "Something went wrong"}</div>;
  }
  return null;
};

export default Alert;
