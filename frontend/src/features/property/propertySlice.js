import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  properties: [],
  vacantSoonProperties: [],
  selectedProperty: null,
  loading: false,
  error: null,
  filters: {
    type: 'all',
    district: '',
    priceMin: 0,
    priceMax: 100000,
    furnished: 'all', // 'all', 'furnished', 'unfurnished'
    parking: false,
    vacantSoon: false,
  },
  search: '',
  sort: 'newest', // 'newest', 'price_asc', 'price_desc'
  pagination: {
    page: 1,
    limit: 6,
    total: 0,
    totalPages: 1,
  },
};

const propertySlice = createSlice({
  name: 'property',
  initialState,
  reducers: {
    fetchPropertiesStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchPropertiesSuccess(state, action) {
      state.loading = false;
      state.properties = action.payload.properties;
      state.pagination.total = action.payload.total;
      state.pagination.totalPages = Math.ceil(action.payload.total / state.pagination.limit);
    },
    fetchPropertiesFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    fetchVacantSoonSuccess(state, action) {
      state.vacantSoonProperties = action.payload;
    },
    fetchPropertyDetailStart(state) {
      state.loading = true;
      state.selectedProperty = null;
      state.error = null;
    },
    fetchPropertyDetailSuccess(state, action) {
      state.loading = false;
      state.selectedProperty = action.payload;
    },
    fetchPropertyDetailFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
      state.pagination.page = 1; // Reset to page 1 on filter change
    },
    resetFilters(state) {
      state.filters = initialState.filters;
      state.search = '';
      state.pagination.page = 1;
    },
    setSearch(state, action) {
      state.search = action.payload;
      state.pagination.page = 1;
    },
    setSort(state, action) {
      state.sort = action.payload;
    },
    setPage(state, action) {
      state.pagination.page = action.payload;
    },
    addPropertyLocal(state, action) {
      state.properties.unshift(action.payload);
    },
    updatePropertyLocal(state, action) {
      const idx = state.properties.findIndex(p => p.id === action.payload.id);
      if (idx !== -1) {
        state.properties[idx] = action.payload;
      }
      if (state.selectedProperty?.id === action.payload.id) {
        state.selectedProperty = action.payload;
      }
    },
    deletePropertyLocal(state, action) {
      state.properties = state.properties.filter(p => p.id !== action.payload);
      if (state.selectedProperty?.id === action.payload) {
        state.selectedProperty = null;
      }
    },
  },
});

export const {
  fetchPropertiesStart,
  fetchPropertiesSuccess,
  fetchPropertiesFailure,
  fetchVacantSoonSuccess,
  fetchPropertyDetailStart,
  fetchPropertyDetailSuccess,
  fetchPropertyDetailFailure,
  setFilters,
  resetFilters,
  setSearch,
  setSort,
  setPage,
  addPropertyLocal,
  updatePropertyLocal,
  deletePropertyLocal,
} = propertySlice.actions;

export default propertySlice.reducer;
