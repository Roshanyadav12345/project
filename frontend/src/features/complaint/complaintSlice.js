import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  complaints: [],
  ownerComplaints: [],
  loading: false,
  error: null,
};

const complaintSlice = createSlice({
  name: 'complaint',
  initialState,
  reducers: {
    complaintActionStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchTenantComplaintsSuccess(state, action) {
      state.loading = false;
      state.complaints = action.payload;
    },
    fetchOwnerComplaintsSuccess(state, action) {
      state.loading = false;
      state.ownerComplaints = action.payload;
    },
    complaintActionFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    addComplaintLocal(state, action) {
      state.complaints.unshift(action.payload);
    },
    updateComplaintLocal(state, action) {
      const updated = action.payload;
      const tIdx = state.complaints.findIndex(c => c.id === updated.id);
      if (tIdx !== -1) {
        state.complaints[tIdx] = updated;
      }
      const oIdx = state.ownerComplaints.findIndex(c => c.id === updated.id);
      if (oIdx !== -1) {
        state.ownerComplaints[oIdx] = updated;
      }
    },
  },
});

export const {
  complaintActionStart,
  fetchTenantComplaintsSuccess,
  fetchOwnerComplaintsSuccess,
  complaintActionFailure,
  addComplaintLocal,
  updateComplaintLocal,
} = complaintSlice.actions;

export default complaintSlice.reducer;
