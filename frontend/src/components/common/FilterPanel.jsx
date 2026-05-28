import { NEPAL_DISTRICTS } from '../../utils/constants';

export default function FilterPanel({ filters, onFilterChange, onReset }) {
  const handleToggle = (name) => {
    onFilterChange({ [name]: !filters[name] });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-gray-50">
        <h3 className="font-bold text-gray-800 text-base">Filters</h3>
        <button
          onClick={onReset}
          className="text-xs text-secondary hover:text-secondary-dark font-bold transition-colors cursor-pointer"
        >
          Reset All
        </button>
      </div>

      {/* Property Type */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Property Type</label>
        <div className="grid grid-cols-3 gap-2">
          {['all', 'room', 'flat', 'house'].map((type) => (
            <button
              key={type}
              onClick={() => onFilterChange({ type })}
              className={`py-2 text-xs font-bold rounded-lg border capitalize transition-all cursor-pointer ${
                filters.type === type
                  ? 'bg-primary border-primary text-white shadow-sm'
                  : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* District Select */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">District</label>
        <select
          value={filters.district}
          onChange={(e) => onFilterChange({ district: e.target.value })}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-white"
        >
          <option value="">All Nepal Districts</option>
          {NEPAL_DISTRICTS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* Rent Slider */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-gray-500 font-semibold">
          <label className="font-bold text-gray-400 uppercase tracking-wider">Max Rent (NPR)</label>
          <span className="text-secondary font-bold">NPR {filters.priceMax?.toLocaleString()}</span>
        </div>
        <input
          type="range"
          min="0"
          max="100000"
          step="2000"
          value={filters.priceMax || 100000}
          onChange={(e) => onFilterChange({ priceMax: Number(e.target.value) })}
          className="w-full accent-secondary h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold">
          <span>NPR 0</span>
          <span>NPR 100,000+</span>
        </div>
      </div>

      {/* Furnished Status */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Furnished Status</label>
        <div className="flex flex-col gap-2">
          {['all', 'furnished', 'unfurnished'].map((status) => (
            <label key={status} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer font-medium">
              <input
                type="radio"
                name="furnished"
                value={status}
                checked={filters.furnished === status}
                onChange={() => onFilterChange({ furnished: status })}
                className="w-4 h-4 text-primary focus:ring-primary border-gray-300 accent-primary"
              />
              <span className="capitalize">{status === 'all' ? 'Any status' : status}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div className="space-y-3 pt-2">
        <label className="flex items-center justify-between text-sm text-gray-700 cursor-pointer font-semibold">
          <span>Has Dedicated Parking</span>
          <input
            type="checkbox"
            checked={filters.parking || false}
            onChange={() => handleToggle('parking')}
            className="w-4 h-4 text-primary focus:ring-primary border-gray-300 accent-primary rounded"
          />
        </label>

        <label className="flex items-center justify-between text-sm text-gray-700 cursor-pointer font-semibold">
          <span className="flex flex-col">
            <span>Vacant Soon</span>
            <span className="text-[10px] text-gray-400 font-normal">Available in 1-2 days</span>
          </span>
          <input
            type="checkbox"
            checked={filters.vacantSoon || false}
            onChange={() => handleToggle('vacantSoon')}
            className="w-4 h-4 text-primary focus:ring-primary border-gray-300 accent-primary rounded"
          />
        </label>
      </div>
    </div>
  );
}
