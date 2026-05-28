import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import FilterPanel from '../../components/common/FilterPanel';
import PropertyGrid from '../../components/property/PropertyGrid';
import Pagination from '../../components/common/Pagination';
import useProperty from '../../hooks/useProperty';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';

export default function PropertyListingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    properties,
    loading,
    filters,
    search,
    sort,
    pagination,
    getProperties,
    setFilters,
    setSearch,
    setSort,
    setPage,
    resetFilters
  } = useProperty();

  // Sync initial search parameters from URL on load
  useEffect(() => {
    const type = searchParams.get('type') || 'all';
    const district = searchParams.get('district') || '';
    const vacantSoon = searchParams.get('vacantSoon') === 'true';
    const searchVal = searchParams.get('search') || '';
    const sortVal = searchParams.get('sort') || 'newest';
    const pageVal = Number(searchParams.get('page')) || 1;

    setFilters({ type, district, vacantSoon });
    setSearch(searchVal);
    setSort(sortVal);
    setPage(pageVal);
  }, [searchParams, setFilters, setSearch, setSort, setPage]);

  // Trigger property load on filter or search parameter change
  useEffect(() => {
    getProperties();
  }, [getProperties, filters, search, sort, pagination.page]);

  const updateUrlParams = (newFilters) => {
    const params = new URLSearchParams(searchParams);
    
    Object.entries(newFilters).forEach(([key, val]) => {
      if (val === 'all' || val === '' || val === false || val === undefined) {
        params.delete(key);
      } else {
        params.set(key, val.toString());
      }
    });
    
    setSearchParams(params);
  };

  const handleFilterChange = (updates) => {
    setFilters(updates);
    updateUrlParams({ ...filters, ...updates });
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearch(val);
    updateUrlParams({ search: val });
  };

  const handleSortChange = (e) => {
    const val = e.target.value;
    setSort(val);
    updateUrlParams({ sort: val });
  };

  const handlePageChange = (pageNum) => {
    setPage(pageNum);
    updateUrlParams({ page: pageNum });
  };

  const handleReset = () => {
    resetFilters();
    setSearchParams(new URLSearchParams());
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-background">
      {/* Top Title bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">Search Rental Properties</h2>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Found {pagination.total} active listings in Nepal</p>
        </div>

        {/* Top Controls */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Search text input */}
          <div className="flex-1 md:flex-initial relative min-w-[200px]">
            <input
              type="text"
              value={search}
              onChange={handleSearchChange}
              placeholder="Search address or title..."
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 pl-10 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-white font-semibold"
            />
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">🔍</span>
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center border border-gray-200 rounded-xl px-3 py-2 bg-white relative">
            <ArrowUpDown className="w-4 h-4 text-gray-400 mr-2" />
            <select
              value={sort}
              onChange={handleSortChange}
              className="bg-transparent text-xs font-semibold focus:outline-none text-gray-700 cursor-pointer"
            >
              <option value="newest">Sort: Newest</option>
              <option value="price_asc">Price: Low-High</option>
              <option value="price_desc">Price: High-Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-80 shrink-0 sticky top-24">
          <div className="flex items-center gap-2 mb-3 lg:hidden bg-white p-3.5 rounded-xl border border-gray-100">
            <SlidersHorizontal className="w-4.5 h-4.5 text-primary" />
            <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Adjustment Panel</span>
          </div>
          <FilterPanel filters={filters} onFilterChange={handleFilterChange} onReset={handleReset} />
        </div>

        {/* Listings Grid */}
        <div className="flex-1 w-full space-y-6">
          <PropertyGrid properties={properties} loading={loading} />
          
          {/* Pagination */}
          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </div>
  );
}
