import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import propertyReducer from '../features/property/propertySlice';
import bookingReducer from '../features/booking/bookingSlice';
import complaintReducer from '../features/complaint/complaintSlice';
import notificationReducer from '../features/notification/notificationSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    property: propertyReducer,
    booking: bookingReducer,
    complaint: complaintReducer,
    notification: notificationReducer,
  },
});
