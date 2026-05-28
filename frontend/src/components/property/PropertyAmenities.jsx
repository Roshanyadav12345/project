import { Wifi, Car, Droplet, Zap, ChefHat, Wind, Sofa, PawPrint } from 'lucide-react';
import { AMENITIES_LIST } from '../../utils/constants';

export default function PropertyAmenities({ amenities }) {
  const getIcon = (id) => {
    switch (id) {
      case 'wifi':
        return <Wifi className="w-5 h-5 text-primary" />;
      case 'parking':
        return <Car className="w-5 h-5 text-primary" />;
      case 'water':
        return <Droplet className="w-5 h-5 text-primary" />;
      case 'electricity':
        return <Zap className="w-5 h-5 text-primary" />;
      case 'kitchen':
        return <ChefHat className="w-5 h-5 text-primary" />;
      case 'laundry':
        return <Wind className="w-5 h-5 text-primary" />;
      case 'furnished':
        return <Sofa className="w-5 h-5 text-primary" />;
      case 'pets':
        return <PawPrint className="w-5 h-5 text-primary" />;
      default:
        return null;
    }
  };

  if (!amenities || amenities.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
      <h3 className="font-bold text-gray-800 text-lg">Amenities & Features</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {AMENITIES_LIST.map((item) => {
          const isAvailable = amenities.includes(item.id);
          return (
            <div
              key={item.id}
              className={`flex items-center gap-3 p-3 rounded-xl border text-sm font-semibold transition-all ${
                isAvailable
                  ? 'bg-primary/5 border-primary/10 text-primary shadow-sm'
                  : 'bg-gray-50/50 border-gray-100 text-gray-400 opacity-60'
              }`}
            >
              <div className={isAvailable ? 'text-primary' : 'text-gray-300'}>
                {getIcon(item.id)}
              </div>
              <span className="truncate">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
