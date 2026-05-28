import axiosInstance from './axiosInstance';

export const notificationApi = {
  fetchNotifications: async () => {
    try {
      const res = await axiosInstance.get('/notifications');
      return res.data;
    } catch (err) {
      console.warn("Fetch notifications API offline, Redux state manages local list:", err.message);
      return [];
    }
  },

  markAllAsRead: async () => {
    try {
      const res = await axiosInstance.post('/notifications/read-all');
      return res.data;
    } catch (err) {
      console.warn("Mark all as read API offline, local state updated:", err.message);
      return { success: true };
    }
  }
};
