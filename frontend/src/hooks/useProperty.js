import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { propertyApi } from '../api/propertyApi';
import {
  fetchPropertiesStart,
  fetchPropertiesSuccess,
  fetchPropertiesFailure,
  fetchVacantSoonSuccess,
  fetchPropertyDetailStart,
  fetchPropertyDetailSuccess,
  fetchPropertyDetailFailure,
  setFilters as setFiltersAction,
  resetFilters as resetFiltersAction,
  setSearch as setSearchAction,
  setSort as setSortAction,
  setPage as setPageAction,
  addPropertyLocal,
  updatePropertyLocal,
  deletePropertyLocal,
} from '../features/property/propertySlice';
import { selectPropertyState } from '../features/property/propertySelectors';
import toast from 'react-hot-toast';

export default function useProperty() {
  const dispatch = useDispatch();
  const propertyState = useSelector(selectPropertyState);

  const getProperties = useCallback(async () => {
    const { filters, search, sort, pagination } = propertyState;
    dispatch(fetchPropertiesStart());
    try {
      const data = await propertyApi.fetchProperties(filters, search, sort, pagination.page, pagination.limit);
      dispatch(fetchPropertiesSuccess(data));
    } catch (err) {
      const errMsg = err.message || "Failed to load properties";
      dispatch(fetchPropertiesFailure(errMsg));
      toast.error(errMsg);
    }
  }, [dispatch, propertyState]);

  const getVacantSoon = useCallback(async () => {
    try {
      const data = await propertyApi.fetchVacantSoon();
      dispatch(fetchVacantSoonSuccess(data));
    } catch (err) {
      console.error("Failed to load vacant soon properties:", err);
    }
  }, [dispatch]);

  const getPropertyDetail = useCallback(async (id) => {
    dispatch(fetchPropertyDetailStart());
    try {
      const data = await propertyApi.fetchPropertyDetail(id);
      dispatch(fetchPropertyDetailSuccess(data));
      return data;
    } catch (err) {
      const errMsg = err.message || "Failed to load property details";
      dispatch(fetchPropertyDetailFailure(errMsg));
      toast.error(errMsg);
    }
  }, [dispatch]);

  const createProperty = useCallback(async (formData) => {
    try {
      const data = await propertyApi.createProperty(formData);
      dispatch(addPropertyLocal(data));
      toast.success("Property listed successfully!");
      return data;
    } catch (err) {
      const errMsg = err.message || "Failed to create property";
      toast.error(errMsg);
      throw err;
    }
  }, [dispatch]);

  const updateProperty = useCallback(async (id, formData) => {
    try {
      const data = await propertyApi.updateProperty(id, formData);
      dispatch(updatePropertyLocal(data));
      toast.success("Property updated successfully!");
      return data;
    } catch (err) {
      const errMsg = err.message || "Failed to update property";
      toast.error(errMsg);
      throw err;
    }
  }, [dispatch]);

  const deleteProperty = useCallback(async (id) => {
    try {
      await propertyApi.deleteProperty(id);
      dispatch(deletePropertyLocal(id));
      toast.success("Property removed successfully!");
    } catch (err) {
      const errMsg = err.message || "Failed to delete property";
      toast.error(errMsg);
      throw err;
    }
  }, [dispatch]);

  const setFilters = useCallback((filters) => {
    dispatch(setFiltersAction(filters));
  }, [dispatch]);

  const resetFilters = useCallback(() => {
    dispatch(resetFiltersAction());
  }, [dispatch]);

  const setSearch = useCallback((query) => {
    dispatch(setSearchAction(query));
  }, [dispatch]);

  const setSort = useCallback((sortOrder) => {
    dispatch(setSortAction(sortOrder));
  }, [dispatch]);

  const setPage = useCallback((pageNum) => {
    dispatch(setPageAction(pageNum));
  }, [dispatch]);

  return {
    ...propertyState,
    getProperties,
    getVacantSoon,
    getPropertyDetail,
    createProperty,
    updateProperty,
    deleteProperty,
    setFilters,
    resetFilters,
    setSearch,
    setSort,
    setPage,
  };
}
