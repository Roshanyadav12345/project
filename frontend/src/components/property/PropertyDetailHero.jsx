import { MapPin, Building2, Calendar, Share2, Heart } from 'lucide-react';
import VacantSoonBadge from './VacantSoonBadge';

export default function PropertyDetailHero({ property }) {
  const { title, type, district, address, rent, deposit, vacantSoon, availableFrom } = property;

  const getPropertyTypeName = (typeStr) => {
    if (typeStr === 'room') return 'Single Room';
    if (typeStr === 'flat') return 'Flat / Apartment';
    return 'Entire House';
  };

  return (
    <div className="bg-white border-b border-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          {/* Main Info */}
          <div className="space-y-4 max-w-3xl">
            {/* Badges & Category */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-primary/5 text-primary text-xs font-extrabold px-3 py-1.5 rounded-lg border border-primary/10 uppercase tracking-wider flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-primary" />
                {getPropertyTypeName(type)}
              </span>

              {vacantSoon && <VacantSoonBadge />}

              <span className="bg-gray-50 text-gray-500 text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-100 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-gray-400" />
                Available from: {availableFrom}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800 tracking-tight leading-tight">
              {title}
            </h1>

            {/* Address */}
            <div className="flex items-center gap-2 text-sm text-gray-500 font-semibold uppercase tracking-wider">
              <MapPin className="w-4.5 h-4.5 text-secondary shrink-0" />
              <span>{address}, {district} district</span>
            </div>
          </div>

          {/* Pricing Blocks */}
          <div className="flex flex-wrap sm:flex-nowrap gap-4 shrink-0">
            {/* Rent */}
            <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 sm:w-40 shadow-sm text-center">
              <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Monthly Rent</span>
              <span className="block text-xl font-extrabold text-primary tracking-tight mt-1">रू {rent.toLocaleString()}</span>
              <span className="block text-[10px] text-gray-400 font-bold uppercase mt-0.5">NPR / Month</span>
            </div>

            {/* Deposit */}
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 sm:w-40 shadow-sm text-center">
              <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Security Deposit</span>
              <span className="block text-xl font-extrabold text-gray-700 tracking-tight mt-1">रू {deposit.toLocaleString()}</span>
              <span className="block text-[10px] text-gray-400 font-bold uppercase mt-0.5">One-time Deposit</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
