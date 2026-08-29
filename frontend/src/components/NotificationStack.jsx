import React, {
  useEffect,
  useState
} from "react";

let notificationHandler = null;

export function triggerNotification(
  message,
  type = "success"
) {
  if (
    notificationHandler &&
    ["success", "warning", "error"].includes(type)
  ) {
    notificationHandler({
      id: Date.now() + Math.random(),
      message,
      type
    });
  }
}

function NotificationStack() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    notificationHandler = (notification) => {
      setAlerts((currentAlerts) => [
        ...currentAlerts,
        notification
      ]);
    };

    return () => {
      notificationHandler = null;
    };
  }, []);

  useEffect(() => {
    const timers = alerts.map((alert) =>
      setTimeout(() => {
        setAlerts((currentAlerts) =>
          currentAlerts.filter(
            (item) => item.id !== alert.id
          )
        );
      }, 4000)
    );

    return () => {
      timers.forEach((timer) =>
        clearTimeout(timer)
      );
    };
  }, [alerts]);

  return (
    <div>
      {alerts.map((alert) => (
        <div
          key={alert.id}
          role="alert"
          data-testid={`alert-${alert.type}`}
        >
          {alert.message}
        </div>
      ))}
    </div>
  );
}

export default NotificationStack;