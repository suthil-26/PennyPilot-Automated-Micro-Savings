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

  return (
    <div
      role="alert"
      data-testid={
        `alert-${notification.type}`
      }
    >
      {notification.message}
    </div>
  );
}

export default NotificationStack;