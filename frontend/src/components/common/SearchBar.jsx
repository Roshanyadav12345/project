import { useState } from 'react';
import { Search, MapPin, Home, DollarSign } from 'lucide-react';
import { NEPAL_DISTRICTS } from '../../utils/constants';

export default function SearchBar({ onSearch }) {
  const [district, setDistrict] = useState('');
  const [type, setType] = useState('all');
  const [budget, setBudget] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ district, type, budget });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full bg-white rounded-2xl shadow-xl border border-gray-100/50 p-4 md:p-6 flex flex-col md:flex-row gap-4 items-stretch md:items-center max-w-5xl mx-auto -mt-8 relative z-20 backdrop-blur-md bg-white/95"
    >
      {/* Location */}
      <div className="flex-1 flex items-center gap-3 border-b md:border-b-0 md:border-r border-gray-100 pb-3 md:pb-0 md:pr-4">
        <MapPin className="text-secondary w-6 h-6 shrink-0" />
        <div className="flex-1">
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">District</label>
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="w-full text-gray-800 text-sm font-semibold focus:outline-none bg-transparent cursor-pointer py-1"
          >
            <option value="">Select District (Nepal)</option>
            {NEPAL_DISTRICTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Property Type */}
      <div className="flex-1 flex items-center gap-3 border-b md:border-b-0 md:border-r border-gray-100 pb-3 md:pb-0 md:pr-4">
        <Home className="text-secondary w-6 h-6 shrink-0" />
        <div className="flex-1">
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Property Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full text-gray-800 text-sm font-semibold focus:outline-none bg-transparent cursor-pointer py-1"
          >
            <option value="all">Any Type</option>
            <option value="room">Single Room</option>
            <option value="flat">Flat / Apartment</option>
            <option value="house">Entire House</option>
          </select>
        </div>
      </div>

      {/* Price Range */}
      <div className="flex-1 flex items-center gap-3 pb-3 md:pb-0 md:pr-4">
        <DollarSign className="text-secondary w-6 h-6 shrink-0" />
        <div className="flex-1">
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Max Rent (NPR)</label>
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="e.g. 30000"
            className="w-full text-gray-800 text-sm font-semibold focus:outline-none bg-transparent py-0.5"
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-secondary hover:bg-secondary-dark text-white rounded-xl font-bold px-6 py-4 flex items-center justify-center gap-2 shadow-lg shadow-secondary/20 transition-all cursor-pointer grow md:grow-0"
      >
        <Search className="w-5 h-5" />
        <span>Search</span>
      </button>
    </form>
  );
}
