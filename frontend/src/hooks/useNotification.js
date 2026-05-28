import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { notificationApi } from '../api/notificationApi';
import {
  markAllAsRead as markAllAsReadAction,
  markAsRead as markAsReadAction,
  addNotification
} from '../features/notification/notificationSlice';

export default function useNotification() {
  const dispatch = useDispatch();
  const notifications = useSelector((state) => state.notification.notifications);
  const unreadCount = useSelector((state) => state.notification.unreadCount);

  const getNotifications = useCallback(async () => {
    try {
      const data = await notificationApi.fetchNotifications();
      if (data && data.length > 0) {
        // Sync local storage / memory lists
      }
    } catch (err) {
      console.error("Failed to load notifications from service:", err);
    }
  }, []);

  const markAllRead = useCallback(async () => {
    dispatch(markAllAsReadAction());
    try {
      await notificationApi.markAllAsRead();
    } catch (err) {
      console.error("Failed to mark all as read on server:", err);
    }
  }, [dispatch]);

  const markRead = useCallback((id) => {
    dispatch(markAsReadAction(id));
  }, [dispatch]);

  const triggerNotification = useCallback((message, type = 'booking_confirmed') => {
    dispatch(addNotification({
      id: Date.now(),
      message,
      timestamp: "Just now",
      read: false,
      type
    }));
  }, [dispatch]);

  return {
    notifications,
    unreadCount,
    getNotifications,
    markAllRead,
    markRead,
    triggerNotification,
  };
}
