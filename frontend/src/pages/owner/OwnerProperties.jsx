import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import useProperty from '../../hooks/useProperty';
import { Plus, Edit2, Trash2, Home, MapPin, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

export default function OwnerProperties() {
  const { properties, loading, getProperties, updateProperty, deleteProperty } = useProperty();

  useEffect(() => {
    getProperties();
  }, [getProperties]);

  const handleToggleVacantSoon = async (prop) => {
    const formData = new FormData();
    formData.append('vacantSoon', (!prop.vacantSoon).toString());
    
    try {
      await updateProperty(prop.id, formData);
      toast.success(`Property marked as ${!prop.vacantSoon ? 'Vacant Soon' : 'Available'}`);
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this property listed?");
    if (!confirm) return;
    try {
      await deleteProperty(id);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <Sidebar />

      <main className="flex-grow p-6 md:p-8 space-y-6 overflow-y-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">My Rented Properties</h1>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Manage your listed property portfolios</p>
          </div>

          <Link
            to="/owner/add-property"
            className="inline-flex items-center justify-center gap-1.5 bg-secondary hover:bg-secondary-dark text-white rounded-xl font-bold px-4.5 py-2.5 text-xs shadow-md shadow-secondary/15 transition-all cursor-pointer"
          >
            <Plus className="w-4.5 h-4.5" />
            <span>Add Property</span>
          </Link>
        </div>

        {/* Content list */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">
            <div className="h-48 bg-white border border-gray-100 rounded-3xl"></div>
            <div className="h-48 bg-white border border-gray-100 rounded-3xl"></div>
          </div>
        ) : properties.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm space-y-3">
            <Home className="w-12 h-12 text-gray-300 mx-auto" />
            <p className="text-sm text-gray-400 font-semibold leading-normal">
              You haven't listed any rooms, flats, or apartments yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
            {properties.map((prop) => (
              <div key={prop.id} className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4">
                {/* Info row */}
                <div className="flex gap-4 items-start">
                  <img
                    src={prop.images?.[0] || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=400&q=80'}
                    alt={prop.title}
                    className="w-24 h-24 rounded-2xl object-cover shrink-0 border border-gray-50"
                  />
                  <div className="min-w-0 space-y-1">
                    <span className="bg-primary/5 text-primary text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider block leading-none w-max">
                      {prop.type === 'room' ? 'Room' : prop.type === 'flat' ? 'Flat' : 'House'}
                    </span>
                    <h4 className="font-bold text-gray-800 text-sm truncate leading-snug">{prop.title}</h4>
                    
                    <div className="flex items-center gap-1 text-[10px] text-gray-400 font-semibold uppercase">
                      <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" />
                      <span className="truncate">{prop.address}</span>
                    </div>

                    <span className="block text-xs font-bold text-primary font-sans">
                      रू {prop.rent.toLocaleString()} / month
                    </span>
                  </div>
                </div>

                {/* Status Toggle & Actions */}
                <div className="pt-3 border-t border-gray-50 flex items-center justify-between gap-4">
                  {/* Vacant switch */}
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-gray-600">
                    <input
                      type="checkbox"
                      checked={prop.vacantSoon || false}
                      onChange={() => handleToggleVacantSoon(prop)}
                      className="w-4 h-4 text-primary focus:ring-primary border-gray-300 accent-primary rounded"
                    />
                    <span>Vacant Soon</span>
                  </label>

                  {/* Actions buttons */}
                  <div className="flex gap-1.5">
                    <Link
                      to={`/properties/${prop.id}`}
                      className="p-2 border border-gray-200 hover:bg-gray-50 text-gray-500 hover:text-primary rounded-lg transition-colors"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>

                    <Link
                      to={`/owner/edit-property/${prop.id}`}
                      className="p-2 border border-gray-200 hover:bg-gray-50 text-gray-500 hover:text-secondary rounded-lg transition-colors"
                      title="Edit Property"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Link>

                    <button
                      onClick={() => handleDelete(prop.id)}
                      className="p-2 border border-gray-200 hover:bg-red-50 text-gray-500 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                      title="Delete Property"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
