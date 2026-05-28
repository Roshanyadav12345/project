import { useEffect, useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import { propertyApi } from '../../api/propertyApi';
import { Home, MapPin, Eye, BadgeCheck, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function AdminProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProps = async () => {
      try {
        const data = await propertyApi.fetchProperties();
        setProperties(data.properties);
      } catch (err) {
        toast.error("Failed to load platform properties portfolio");
      } finally {
        setLoading(false);
      }
    };
    fetchProps();
  }, []);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <Sidebar />

      <main className="flex-grow p-6 md:p-8 space-y-6 overflow-y-auto max-w-7xl">
        {/* Title */}
        <div className="border-b border-gray-100 pb-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">Platform Properties Catalog</h1>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Directory database of all listed rooms, flats and houses in Nepal</p>
        </div>

        {/* List catalog */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">
            <div className="h-28 bg-white border border-gray-100 rounded-2xl"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
            {properties.map((prop) => (
              <div key={prop.id} className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-4">
                <div className="flex gap-4 items-start min-w-0">
                  <img src={prop.images?.[0]} alt={prop.title} className="w-16 h-16 rounded-xl object-cover shrink-0 border border-gray-50 shadow-inner" />
                  
                  <div className="min-w-0 space-y-1">
                    <span className="bg-primary/5 text-primary text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider block leading-none w-max">
                      {prop.type}
                    </span>
                    <h4 className="font-bold text-gray-800 text-sm truncate leading-snug">{prop.title}</h4>
                    <p className="text-[10px] text-gray-400 font-semibold uppercase flex items-center gap-0.5">
                      <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" />
                      <span className="truncate">{prop.address}</span>
                    </p>
                    <span className="block text-xs font-bold text-primary">रू {prop.rent.toLocaleString()} / mo</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                  {/* Verification Indicator */}
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                    <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>Verified</span>
                  </span>
                  
                  <Link
                    to={`/properties/${prop.id}`}
                    className="flex items-center justify-center gap-1 bg-gray-50 border border-gray-150 hover:bg-gray-100 text-gray-600 rounded-xl px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Detail</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
