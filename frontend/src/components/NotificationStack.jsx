import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState
} from "react";

const NotificationContext =
  createContext(null);

let externalNotificationHandler = null;

export function triggerNotification(
  message,
  type = "success"
) {
  if (externalNotificationHandler) {
    externalNotificationHandler(
      message,
      type
    );
  }
}

export function NotificationProvider({
  children
}) {
  const [notifications, setNotifications] =
    useState([]);

  const addNotification = useCallback(
    (message, type = "success") => {
      const id =
        Date.now() +
        Math.random();

      setNotifications((current) => [
        ...current,
        {
          id,
          message,
          type
        }
      ]);
    },
    []
  );

  const removeNotification = useCallback(
    (id) => {
      setNotifications((current) =>
        current.filter(
          (notification) =>
            notification.id !== id
        )
      );
    },
    []
  );

  useEffect(() => {
    externalNotificationHandler =
      addNotification;

    return () => {
      externalNotificationHandler = null;
    };
  }, [addNotification]);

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

export function useNotification() {
  return useContext(
    NotificationContext
  );
}

function NotificationStack() {
  const context = useContext(
    NotificationContext
  );

  if (!context) {
    return null;
  }

  const {
    notifications,
    removeNotification
  } = context;

  return (
    <div
      aria-live="polite"
      data-testid="notification-stack"
    >
      {notifications.map(
        (notification) => (
          <Notification
            key={notification.id}
            notification={notification}
            onDismiss={removeNotification}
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
    const timer = setTimeout(() => {
      onDismiss(notification.id);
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
      data-testid={`alert-${notification.type}`}
    >
      {notification.message}
    </div>
  );
}

export default NotificationStack;