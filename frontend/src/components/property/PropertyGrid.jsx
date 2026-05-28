import PropertyCard from './PropertyCard';
import EmptyState from '../common/EmptyState';

export default function PropertyGrid({ properties, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-gray-100 p-4 space-y-4 shadow-sm animate-pulse h-[380px] flex flex-col justify-between"
          >
            {/* Shimmer Image */}
            <div className="bg-gray-100 rounded-xl h-48 w-full"></div>
            {/* Shimmer Body */}
            <div className="space-y-3 flex-1 pt-2">
              <div className="h-4 bg-gray-100 rounded w-1/3"></div>
              <div className="h-6 bg-gray-100 rounded w-3/4"></div>
              <div className="h-4 bg-gray-100 rounded w-1/2"></div>
            </div>
            {/* Shimmer Footer */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-50">
              <div className="h-5 bg-gray-100 rounded w-1/4"></div>
              <div className="h-8 bg-gray-100 rounded w-1/3"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!properties || properties.length === 0) {
    return (
      <div className="py-12">
        <EmptyState
          title="No Properties Found"
          description="We couldn't find any rooms, flats or houses matching your filter combinations. Try adjusting your search query or reset the filters."
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
