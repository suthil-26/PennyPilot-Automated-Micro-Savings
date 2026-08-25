import React, { useState, useEffect, useCallback } from "react";

let externalTrigger = null;

function NotificationStack() {
  const [alerts, setAlerts] = useState([]);

  const addAlert = useCallback((message, type) => {
    const id = Date.now() + Math.random();
    setAlerts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setAlerts((prev) => prev.filter((a) => a.id !== id));
    }, 4000); // 3-5 seconds
  }, []);

  useEffect(() => {
    externalTrigger = addAlert;
    return () => {
      externalTrigger = null;
    };
  }, [addAlert]);

  return (
    <div>
      {alerts.map((alert) => (
        <div
          key={alert.id}
          data-testid={`alert-${alert.id}`}
        >
          <div data-testid={`alert-${alert.type}`}>{alert.message}</div>
        </div>
      ))}
    </div>
  );
}

export function triggerNotification(message, type) {
  if (externalTrigger) {
    externalTrigger(message, type);
  }
}

export default NotificationStack;