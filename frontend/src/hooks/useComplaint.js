import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { complaintApi } from '../api/complaintApi';
import {
  complaintActionStart,
  fetchTenantComplaintsSuccess,
  fetchOwnerComplaintsSuccess,
  complaintActionFailure,
  addComplaintLocal,
  updateComplaintLocal,
} from '../features/complaint/complaintSlice';
import toast from 'react-hot-toast';

export default function useComplaint() {
  const dispatch = useDispatch();
  const { complaints, ownerComplaints, loading, error } = useSelector((state) => state.complaint);

  const getTenantComplaints = useCallback(async () => {
    dispatch(complaintActionStart());
    try {
      const data = await complaintApi.fetchTenantComplaints();
      dispatch(fetchTenantComplaintsSuccess(data));
    } catch (err) {
      const errMsg = err.message || "Failed to load complaints";
      dispatch(complaintActionFailure(errMsg));
      toast.error(errMsg);
    }
  }, [dispatch]);

  const getOwnerComplaints = useCallback(async () => {
    dispatch(complaintActionStart());
    try {
      const data = await complaintApi.fetchOwnerComplaints();
      dispatch(fetchOwnerComplaintsSuccess(data));
    } catch (err) {
      const errMsg = err.message || "Failed to load tenant complaints";
      dispatch(complaintActionFailure(errMsg));
      toast.error(errMsg);
    }
  }, [dispatch]);

  const raiseComplaint = useCallback(async (formData) => {
    dispatch(complaintActionStart());
    try {
      const data = await complaintApi.createComplaint(formData);
      dispatch(addComplaintLocal(data));
      toast.success("Complaint submitted successfully!");
      return data;
    } catch (err) {
      const errMsg = err.message || "Failed to submit complaint";
      dispatch(complaintActionFailure(errMsg));
      toast.error(errMsg);
      throw err;
    }
  }, [dispatch]);

  const respondToComplaint = useCallback(async (id, responseText, authorName) => {
    dispatch(complaintActionStart());
    try {
      const data = await complaintApi.respondToComplaint(id, responseText, authorName);
      dispatch(updateComplaintLocal(data));
      toast.success("Response submitted successfully!");
      return data;
    } catch (err) {
      const errMsg = err.message || "Failed to submit response";
      dispatch(complaintActionFailure(errMsg));
      toast.error(errMsg);
      throw err;
    }
  }, [dispatch]);

  const updateComplaintStatus = useCallback(async (id, status) => {
    dispatch(complaintActionStart());
    try {
      const data = await complaintApi.updateComplaintStatus(id, status);
      dispatch(updateComplaintLocal(data));
      toast.success(`Complaint status updated to ${status.toLowerCase().replace('_', ' ')}!`);
      return data;
    } catch (err) {
      const errMsg = err.message || "Failed to update complaint status";
      dispatch(complaintActionFailure(errMsg));
      toast.error(errMsg);
      throw err;
    }
  }, [dispatch]);

  return {
    complaints,
    ownerComplaints,
    loading,
    error,
    getTenantComplaints,
    getOwnerComplaints,
    raiseComplaint,
    respondToComplaint,
    updateComplaintStatus,
  };
}
