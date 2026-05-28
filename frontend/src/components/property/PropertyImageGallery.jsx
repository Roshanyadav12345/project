import { useState } from 'react';

export default function PropertyImageGallery({ images }) {
  const defaultImages = [
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'
  ];
  
  const galleryList = images && images.length > 0 ? images : defaultImages;
  const [activeImage, setActiveImage] = useState(galleryList[0]);

  return (
    <div className="space-y-4">
      {/* Main Large Spotlight */}
      <div className="h-[400px] md:h-[500px] rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 shadow-sm relative group">
        <img
          src={activeImage}
          alt="Property Spotlight"
          className="w-full h-full object-cover transition-all duration-300 group-hover:scale-[1.01]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
      </div>

      {/* Thumbnails Row */}
      {galleryList.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
          {galleryList.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImage(img)}
              className={`w-24 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                activeImage === img ? 'border-secondary shadow-md scale-95' : 'border-transparent hover:border-gray-300'
              }`}
            >
              <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
