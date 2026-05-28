import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  bookings: [],
  ownerRequests: [],
  loading: false,
  error: null,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    bookingActionStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchTenantBookingsSuccess(state, action) {
      state.loading = false;
      state.bookings = action.payload;
    },
    fetchOwnerRequestsSuccess(state, action) {
      state.loading = false;
      state.ownerRequests = action.payload;
    },
    bookingActionFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    addBookingLocal(state, action) {
      state.bookings.unshift(action.payload);
    },
    updateBookingStatusLocal(state, action) {
      const { id, status } = action.payload;
      const tIdx = state.bookings.findIndex(b => b.id === id);
      if (tIdx !== -1) {
        state.bookings[tIdx].status = status;
      }
      const oIdx = state.ownerRequests.findIndex(b => b.id === id);
      if (oIdx !== -1) {
        state.ownerRequests[oIdx].status = status;
      }
    },
  },
});

export const {
  bookingActionStart,
  fetchTenantBookingsSuccess,
  fetchOwnerRequestsSuccess,
  bookingActionFailure,
  addBookingLocal,
  updateBookingStatusLocal,
} = bookingSlice.actions;

export default bookingSlice.reducer;
