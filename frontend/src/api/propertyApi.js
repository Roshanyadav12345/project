import axiosInstance from './axiosInstance';

// Robust mock properties for a premium demo experience
export const MOCK_PROPERTIES = [
  {
    id: 'prop-1',
    title: 'Modern 2BHK Flat in Jamsikhel',
    description: 'Beautiful, well-lit modern flat located in the premium Jamsikhel residential hub. Walking distance to popular eateries, cafes, and supermarkets. Ideal for small families or working professionals.',
    type: 'flat',
    district: 'Lalitpur',
    address: 'Jamsikhel, Lalitpur',
    rent: 28000,
    deposit: 50000,
    floor: 2,
    size: '950 sq. ft.',
    furnished: 'furnished',
    parking: true,
    availableFrom: '2026-06-01',
    vacantSoon: true,
    lat: 27.6775,
    lng: 85.3120,
    amenities: ['wifi', 'water', 'electricity', 'parking', 'kitchen', 'furnished'],
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=400&q=80'
    ],
    owner: {
      id: 'owner-456',
      fullName: 'Hari Prasad Sharma',
      phone: '9841234567',
      verified: true
    }
  },
  {
    id: 'prop-2',
    title: 'Cozy Studio Room in Kapan',
    description: 'Perfect studio room featuring a small shared kitchen and private bathroom. Extremely peaceful locality near Kapan Monastery with a stunning rooftop view of Kathmandu valley.',
    type: 'room',
    district: 'Kathmandu',
    address: 'Kapan, Kathmandu',
    rent: 12000,
    deposit: 15000,
    floor: 3,
    size: '350 sq. ft.',
    furnished: 'unfurnished',
    parking: false,
    availableFrom: '2026-05-28',
    vacantSoon: true,
    lat: 27.7348,
    lng: 85.3621,
    amenities: ['wifi', 'water', 'electricity', 'kitchen'],
    images: [
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=400&q=80'
    ],
    owner: {
      id: 'owner-999',
      fullName: 'Sita Devi Adhikari',
      phone: '9851098765',
      verified: true
    }
  },
  {
    id: 'prop-3',
    title: 'Premium 4BHK Family House in Bakhundole',
    description: 'Double-storey independent house featuring a landscaped private lawn, modular kitchen, wooden parquet floors, secure brick boundary wall, and dedicated car garage in Bakhundole.',
    type: 'house',
    district: 'Lalitpur',
    address: 'Bakhundole, Lalitpur',
    rent: 75000,
    deposit: 150000,
    floor: 2,
    size: '2800 sq. ft.',
    furnished: 'furnished',
    parking: true,
    availableFrom: '2026-06-15',
    vacantSoon: false,
    lat: 27.6811,
    lng: 85.3168,
    amenities: ['wifi', 'water', 'electricity', 'parking', 'kitchen', 'furnished', 'laundry', 'pets'],
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80'
    ],
    owner: {
      id: 'owner-456',
      fullName: 'Hari Prasad Sharma',
      phone: '9841234567',
      verified: true
    }
  },
  {
    id: 'prop-4',
    title: 'Spacious 3BHK Flat near Pokhara Lakeside',
    description: 'Unmatched 3-bedroom spacious apartment offering gorgeous direct panoramic views of Fewa Lake and Mount Machhapuchhre. Completely furnished with backup solar systems.',
    type: 'flat',
    district: 'Kaski',
    address: 'Lakeside, Ward 6, Pokhara',
    rent: 45000,
    deposit: 90000,
    floor: 1,
    size: '1400 sq. ft.',
    furnished: 'furnished',
    parking: true,
    availableFrom: '2026-06-05',
    vacantSoon: false,
    lat: 28.2120,
    lng: 83.9585,
    amenities: ['wifi', 'water', 'electricity', 'parking', 'kitchen', 'furnished', 'laundry'],
    images: [
      'https://images.unsplash.com/photo-1560185127-6a2806647f81?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1560184897-ae75f418493e?auto=format&fit=crop&w=400&q=80'
    ],
    owner: {
      id: 'owner-777',
      fullName: 'Binod Sherchan',
      phone: '9806123456',
      verified: true
    }
  },
  {
    id: 'prop-5',
    title: 'Sunny Flat in Sanepa',
    description: 'Beautiful top floor flat with private sunny terrace in Sanepa. Safe diplomatic zone, water filter, parking, fully secured gate, friendly environment.',
    type: 'flat',
    district: 'Lalitpur',
    address: 'Sanepa, Lalitpur',
    rent: 22000,
    deposit: 30000,
    floor: 4,
    size: '800 sq. ft.',
    furnished: 'unfurnished',
    parking: true,
    availableFrom: '2026-05-27',
    vacantSoon: true,
    lat: 27.6858,
    lng: 85.3052,
    amenities: ['wifi', 'water', 'electricity', 'parking', 'kitchen'],
    images: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      id: 'owner-101',
      fullName: 'Prakash Raj Shrestha',
      phone: '9841999888',
      verified: false
    }
  },
  {
    id: 'prop-6',
    title: '2 Room Flat in Bhaktapur',
    description: 'Charming traditional flat close to Nyatapola Temple. Two spacious rooms, brick walls, wooden carvings, and a beautiful community square view. Safe and secure locality.',
    type: 'flat',
    district: 'Bhaktapur',
    address: 'Taumadhi Square, Bhaktapur',
    rent: 15000,
    deposit: 15000,
    floor: 1,
    size: '600 sq. ft.',
    furnished: 'unfurnished',
    parking: false,
    availableFrom: '2026-06-10',
    vacantSoon: false,
    lat: 27.6715,
    lng: 85.4289,
    amenities: ['water', 'electricity', 'kitchen'],
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80'
    ],
    owner: {
      id: 'owner-202',
      fullName: 'Ramesh Kelkar',
      phone: '9812984711',
      verified: true
    }
  }
];

export const propertyApi = {
  fetchProperties: async (filters = {}, search = '', sort = '', page = 1, limit = 6) => {
    try {
      const res = await axiosInstance.get('/properties', {
        params: { ...filters, search, sort, page, limit }
      });
      return res.data;
    } catch (err) {
      console.warn("Property fetch failed, returning filtered mockup data:", err.message);
      
      // Implement extensive search filtering client-side
      let filtered = [...MOCK_PROPERTIES];

      if (search) {
        const query = search.toLowerCase();
        filtered = filtered.filter(
          p => p.title.toLowerCase().includes(query) || 
               p.description.toLowerCase().includes(query) || 
               p.address.toLowerCase().includes(query)
        );
      }

      if (filters.type && filters.type !== 'all') {
        filtered = filtered.filter(p => p.type === filters.type);
      }

      if (filters.district) {
        filtered = filtered.filter(p => p.district.toLowerCase() === filters.district.toLowerCase());
      }

      if (filters.priceMin !== undefined) {
        filtered = filtered.filter(p => p.rent >= Number(filters.priceMin));
      }

      if (filters.priceMax !== undefined) {
        filtered = filtered.filter(p => p.rent <= Number(filters.priceMax));
      }

      if (filters.furnished && filters.furnished !== 'all') {
        filtered = filtered.filter(p => p.furnished === filters.furnished);
      }

      if (filters.parking) {
        filtered = filtered.filter(p => p.parking === true);
      }

      if (filters.vacantSoon) {
        filtered = filtered.filter(p => p.vacantSoon === true);
      }

      // Sort
      if (sort === 'price_asc') {
        filtered.sort((a, b) => a.rent - b.rent);
      } else if (sort === 'price_desc') {
        filtered.sort((a, b) => b.rent - a.rent);
      }

      const total = filtered.length;
      const startIndex = (page - 1) * limit;
      const paginated = filtered.slice(startIndex, startIndex + limit);

      return {
        properties: paginated,
        total
      };
    }
  },

  fetchPropertyDetail: async (id) => {
    try {
      const res = await axiosInstance.get(`/properties/${id}`);
      return res.data;
    } catch (err) {
      console.warn(`Property detail ${id} fetch failed, using fallback mock:`, err.message);
      const property = MOCK_PROPERTIES.find(p => p.id === id) || MOCK_PROPERTIES[0];
      return property;
    }
  },

  fetchVacantSoon: async () => {
    try {
      const res = await axiosInstance.get('/properties/vacant-soon');
      return res.data;
    } catch (err) {
      console.warn("Vacant-soon fetch failed, returning mock:", err.message);
      return MOCK_PROPERTIES.filter(p => p.vacantSoon);
    }
  },

  createProperty: async (formData) => {
    try {
      const res = await axiosInstance.post('/properties', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return res.data;
    } catch (err) {
      console.warn("Create property API failed, returning mock success:", err.message);
      
      // Generate standard object matching format
      const newProp = {
        id: `prop-${Date.now()}`,
        title: formData.get('title') || 'Demo New Property',
        description: formData.get('description') || 'No description provided.',
        type: formData.get('type') || 'flat',
        district: formData.get('district') || 'Kathmandu',
        address: formData.get('address') || 'Nepal',
        rent: Number(formData.get('rent')) || 20000,
        deposit: Number(formData.get('deposit')) || 20000,
        floor: Number(formData.get('floor')) || 1,
        size: formData.get('size') || '800 sq. ft.',
        furnished: formData.get('furnished') || 'unfurnished',
        parking: formData.get('parking') === 'true',
        availableFrom: formData.get('availableFrom') || '2026-06-01',
        vacantSoon: formData.get('vacantSoon') === 'true',
        lat: 27.7172,
        lng: 85.3240,
        amenities: JSON.parse(formData.get('amenities') || '[]'),
        images: [
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
        ],
        owner: {
          id: 'owner-456',
          fullName: 'Hari Prasad Sharma',
          phone: '9841234567',
          verified: true
        }
      };
      
      MOCK_PROPERTIES.unshift(newProp);
      return newProp;
    }
  },

  updateProperty: async (id, formData) => {
    try {
      const res = await axiosInstance.put(`/properties/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return res.data;
    } catch (err) {
      console.warn("Update property API failed, returning mock success:", err.message);
      const idx = MOCK_PROPERTIES.findIndex(p => p.id === id);
      if (idx !== -1) {
        const current = MOCK_PROPERTIES[idx];
        const updated = {
          ...current,
          title: formData.get('title') || current.title,
          description: formData.get('description') || current.description,
          type: formData.get('type') || current.type,
          district: formData.get('district') || current.district,
          address: formData.get('address') || current.address,
          rent: Number(formData.get('rent')) || current.rent,
          deposit: Number(formData.get('deposit')) || current.deposit,
          floor: Number(formData.get('floor')) || current.floor,
          size: formData.get('size') || current.size,
          furnished: formData.get('furnished') || current.furnished,
          parking: formData.get('parking') === 'true',
          vacantSoon: formData.get('vacantSoon') === 'true',
          amenities: JSON.parse(formData.get('amenities') || JSON.stringify(current.amenities)),
        };
        MOCK_PROPERTIES[idx] = updated;
        return updated;
      }
      throw new Error("Property not found");
    }
  },

  deleteProperty: async (id) => {
    try {
      const res = await axiosInstance.delete(`/properties/${id}`);
      return res.data;
    } catch (err) {
      console.warn("Delete property API failed, using mock:", err.message);
      const idx = MOCK_PROPERTIES.findIndex(p => p.id === id);
      if (idx !== -1) {
        MOCK_PROPERTIES.splice(idx, 1);
        return { success: true };
      }
      throw new Error("Property not found");
    }
  }
};
