import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const NotificationContext =
  createContext(null);

export function NotificationProvider({
  children
}) {
  const [notifications, setNotifications] =
    useState([]);

  const addNotification = (
    message,
    type = "success"
  ) => {
    const id =
      Date.now() +
      Math.random();

    setNotifications(
      (current) => [
        ...current,
        {
          id,
          message,
          type
        }
      ]
    );
  };

  const removeNotification = (
    id
  ) => {
    setNotifications(
      (current) =>
        current.filter(
          (item) =>
            item.id !== id
        )
    );
  };

  useEffect(() => {
    const handler = (event) => {
      addNotification(
        event.detail.message,
        event.detail.type
      );
    };

    window.addEventListener(
      "app-notification",
      handler
    );

    return () => {
      window.removeEventListener(
        "app-notification",
        handler
      );
    };
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        removeNotification
      }}
    >
      {children}

      <NotificationStack />
    </NotificationContext.Provider>
  );
}

export function triggerNotification(
  message,
  type = "success"
) {
  const supportedTypes = [
    "success",
    "warning",
    "error"
  ];

  const safeType =
    supportedTypes.includes(type)
      ? type
      : "success";

  window.dispatchEvent(
    new CustomEvent(
      "app-notification",
      {
        detail: {
          message,
          type: safeType
        }
      }
    )
  );
}

function NotificationStack() {
  const context =
    useContext(
      NotificationContext
    );

  if (!context) {
    return null;
  }

  return (
    <div
      data-testid="notification-stack"
      aria-live="polite"
      style={{
        position: "fixed",
        top: "1.5rem",
        right: "1.5rem",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
        maxWidth: "380px",
        width: "100%",
        pointerEvents: "none"
      }}
    >
      {context.notifications.map(
        (notification) => (
          <Notification
            key={notification.id}
            notification={
              notification
            }
            onDismiss={
              context.removeNotification
            }
          />
        )
      )}
    </div>
  );
}

function Notification({
  notification,
  onDismiss
}) {
  useEffect(() => {
    const timer =
      setTimeout(() => {
        onDismiss(
          notification.id
        );
      }, 3000);

    return () => {
      clearTimeout(timer);
    };
  }, [
    notification.id,
    onDismiss
  ]);

  const typeStyles = {
    success: {
      backgroundColor: "#f0fdf4",
      borderColor: "#bbf7d0",
      color: "#166534"
    },
    warning: {
      backgroundColor: "#fffbeb",
      borderColor: "#fde68a",
      color: "#92400e"
    },
    error: {
      backgroundColor: "#fef2f2",
      borderColor: "#fecaca",
      color: "#991b1b"
    }
  };

  const currentStyle = typeStyles[notification.type] || typeStyles.success;

  return (
    <div
      role="alert"
      data-testid={
        `alert-${notification.type}`
      }
      style={{
        pointerEvents: "auto",
        padding: "0.875rem 1.25rem",
        borderRadius: "0.75rem",
        border: `1px solid ${currentStyle.borderColor}`,
        backgroundColor: currentStyle.backgroundColor,
        color: currentStyle.color,
        fontSize: "0.875rem",
        fontWeight: "600",
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.05)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}
    >
      {notification.message}
    </div>
  );
}

export default NotificationStack;