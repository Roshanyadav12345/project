import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { bookingApi } from '../api/bookingApi';
import {
  bookingActionStart,
  fetchTenantBookingsSuccess,
  fetchOwnerRequestsSuccess,
  bookingActionFailure,
  addBookingLocal,
  updateBookingStatusLocal,
} from '../features/booking/bookingSlice';
import toast from 'react-hot-toast';

export default function useBooking() {
  const dispatch = useDispatch();
  const { bookings, ownerRequests, loading, error } = useSelector((state) => state.booking);

  const getTenantBookings = useCallback(async () => {
    dispatch(bookingActionStart());
    try {
      const data = await bookingApi.fetchTenantBookings();
      dispatch(fetchTenantBookingsSuccess(data));
    } catch (err) {
      const errMsg = err.message || "Failed to load bookings";
      dispatch(bookingActionFailure(errMsg));
      toast.error(errMsg);
    }
  }, [dispatch]);

  const getOwnerRequests = useCallback(async () => {
    dispatch(bookingActionStart());
    try {
      const data = await bookingApi.fetchOwnerRequests();
      dispatch(fetchOwnerRequestsSuccess(data));
    } catch (err) {
      const errMsg = err.message || "Failed to load booking requests";
      dispatch(bookingActionFailure(errMsg));
      toast.error(errMsg);
    }
  }, [dispatch]);

  const requestBooking = useCallback(async (bookingData) => {
    dispatch(bookingActionStart());
    try {
      const data = await bookingApi.createBooking(bookingData);
      dispatch(addBookingLocal(data));
      toast.success("Booking request submitted successfully!");
      return data;
    } catch (err) {
      const errMsg = err.message || "Failed to submit booking request";
      dispatch(bookingActionFailure(errMsg));
      toast.error(errMsg);
      throw err;
    }
  }, [dispatch]);

  const updateBookingStatus = useCallback(async (id, status) => {
    dispatch(bookingActionStart());
    try {
      const data = await bookingApi.updateBookingStatus(id, status);
      dispatch(updateBookingStatusLocal({ id, status: data.status }));
      toast.success(`Booking ${status.toLowerCase()} successfully!`);
      return data;
    } catch (err) {
      const errMsg = err.message || "Failed to update booking status";
      dispatch(bookingActionFailure(errMsg));
      toast.error(errMsg);
      throw err;
    }
  }, [dispatch]);

  return {
    bookings,
    ownerRequests,
    loading,
    error,
    getTenantBookings,
    getOwnerRequests,
    requestBooking,
    updateBookingStatus,
  };
}
