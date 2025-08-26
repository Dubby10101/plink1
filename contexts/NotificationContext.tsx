import React, { createContext, useContext, useState, ReactNode } from 'react';
import SuccessNotification from '../components/SuccessNotification';

interface NotificationContextType {
  showNotification: (message: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [notificationMessage, setNotificationMessage] = useState('');
  const [isNotificationVisible, setIsNotificationVisible] = useState(false);

  const showNotification = (message: string) => {
    setNotificationMessage(message);
    setIsNotificationVisible(true);
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
      <SuccessNotification
        visible={isNotificationVisible}
        message={notificationMessage}
        onHide={() => setIsNotificationVisible(false)}
      />
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};