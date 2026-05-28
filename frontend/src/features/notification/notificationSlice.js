import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notifications: [
    {
      id: 1,
      message: "Your booking request for 'Shanti Niwas Flat' has been confirmed by the owner!",
      timestamp: "5 mins ago",
      read: false,
      type: "booking_confirmed"
    },
    {
      id: 2,
      message: "Monthly rent payment of NPR 18,000 for 'Greenhill Cottage' is due in 3 days.",
      timestamp: "2 hours ago",
      read: false,
      type: "payment_due"
    },
    {
      id: 3,
      message: "Complaint #COMP-104 status updated to 'UNDER_REVIEW'.",
      timestamp: "1 day ago",
      read: true,
      type: "complaint_updated"
    },
    {
      id: 4,
      message: "New inspector assignment received for property 'Sunrise Apartment'.",
      timestamp: "2 days ago",
      read: true,
      type: "inspector_assigned"
    }
  ],
  unreadCount: 2
};

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    addNotification(state, action) {
      state.notifications.unshift(action.payload);
      state.unreadCount += 1;
    },
    markAllAsRead(state) {
      state.notifications = state.notifications.map(n => ({ ...n, read: true }));
      state.unreadCount = 0;
    },
    markAsRead(state, action) {
      const notif = state.notifications.find(n => n.id === action.payload);
      if (notif && !notif.read) {
        notif.read = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    }
  }
});

export const { addNotification, markAllAsRead, markAsRead } = notificationSlice.actions;
export default notificationSlice.reducer;
