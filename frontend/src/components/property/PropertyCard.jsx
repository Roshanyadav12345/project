import { Link } from 'react-router-dom';
import { MapPin, Wifi, Car, Droplet, Zap, Eye, Building2 } from 'lucide-react';
import VacantSoonBadge from './VacantSoonBadge';

export default function PropertyCard({ property }) {
  const { id, title, type, district, address, rent, amenities, vacantSoon, images } = property;

  const renderAmenityIcon = (name) => {
    switch (name) {
      case 'wifi':
        return <Wifi key="wifi" className="w-4 h-4 text-gray-400" title="WiFi" />;
      case 'parking':
        return <Car key="parking" className="w-4 h-4 text-gray-400" title="Dedicated Parking" />;
      case 'water':
        return <Droplet key="water" className="w-4 h-4 text-gray-400" title="24/7 Water" />;
      case 'electricity':
        return <Zap key="electricity" className="w-4 h-4 text-gray-400" title="Power Backup" />;
      default:
        return null;
    }
  };

  const getPropertyTypeName = (typeStr) => {
    if (typeStr === 'room') return 'Room';
    if (typeStr === 'flat') return 'Flat / Apartment';
    return 'Entire House';
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden bg-gray-50">
        <img
          src={images?.[0] || 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80'}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Type Badge */}
        <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm text-white text-xs font-extrabold px-3 py-1.5 rounded-lg shadow-md border border-white/10 uppercase tracking-wider flex items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5" />
          {getPropertyTypeName(type)}
        </div>

        {/* Vacant Badge */}
        {vacantSoon && (
          <div className="absolute top-4 right-4">
            <VacantSoonBadge />
          </div>
        )}

        {/* Price Overlays */}
        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm text-primary px-3.5 py-2 rounded-xl shadow-md border border-white/50 flex items-baseline gap-1 font-sans">
          <span className="text-lg font-extrabold tracking-tight">रू {rent.toLocaleString()}</span>
          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">/ Mo</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          {/* Location */}
          <div className="flex items-center gap-1.5 text-xs text-gray-400 font-semibold uppercase tracking-wider">
            <MapPin className="w-4 h-4 text-secondary shrink-0" />
            <span>{district}</span>
          </div>

          {/* Title */}
          <h4 className="font-bold text-gray-800 text-base leading-snug group-hover:text-primary transition-colors line-clamp-1">
            {title}
          </h4>

          {/* Address */}
          <p className="text-xs text-gray-500 font-medium line-clamp-1">
            {address}
          </p>
        </div>

        {/* Bottom Actions & Amenities */}
        <div className="mt-5 pt-4 border-t border-gray-50 flex items-center justify-between gap-4">
          {/* Amenity Icons */}
          <div className="flex items-center gap-2">
            {amenities?.slice(0, 4).map(renderAmenityIcon)}
            {amenities?.length > 4 && (
              <span className="text-[10px] text-gray-400 font-bold font-sans bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">
                +{amenities.length - 4} more
              </span>
            )}
          </div>

          {/* Details trigger */}
          <Link
            to={`/properties/${id}`}
            className="flex items-center gap-1.5 text-xs font-bold text-secondary hover:text-secondary-dark transition-colors bg-secondary/5 hover:bg-secondary/10 px-3.5 py-2 rounded-lg"
          >
            <Eye className="w-4 h-4" />
            <span>View Details</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
