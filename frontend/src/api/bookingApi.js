import axiosInstance from './axiosInstance';

export const MOCK_BOOKINGS = [
  {
    id: 'book-101',
    property: {
      id: 'prop-1',
      title: 'Modern 2BHK Flat in Jamsikhel',
      address: 'Jamsikhel, Lalitpur',
      rent: 28000
    },
    tenant: {
      fullName: 'Roshan Kumar Yadav',
      phone: '9812345678',
      email: 'roshan@tenant.com'
    },
    owner: {
      fullName: 'Hari Prasad Sharma',
      phone: '9841234567'
    },
    submittedDate: '2026-05-20T10:30:00Z',
    status: 'CONFIRMED', // PENDING, CONFIRMED, REJECTED, COMPLETED
    message: 'Hello, I am looking to rent this beautiful flat for at least a year. I work nearby in Lalitpur.'
  },
  {
    id: 'book-102',
    property: {
      id: 'prop-2',
      title: 'Cozy Studio Room in Kapan',
      address: 'Kapan, Kathmandu',
      rent: 12000
    },
    tenant: {
      fullName: 'Roshan Kumar Yadav',
      phone: '9812345678',
      email: 'roshan@tenant.com'
    },
    owner: {
      fullName: 'Sita Devi Adhikari',
      phone: '9851098765'
    },
    submittedDate: '2026-05-25T14:15:00Z',
    status: 'PENDING',
    message: 'I am a student looking for a quiet room to study. I can move in by the end of this week.'
  },
  {
    id: 'book-103',
    property: {
      id: 'prop-3',
      title: 'Premium 4BHK Family House in Bakhundole',
      address: 'Bakhundole, Lalitpur',
      rent: 75000
    },
    tenant: {
      fullName: 'Sunil Thapa',
      phone: '9841000222',
      email: 'sunil@gmail.com'
    },
    owner: {
      fullName: 'Hari Prasad Sharma',
      phone: '9841234567'
    },
    submittedDate: '2026-05-18T08:00:00Z',
    status: 'PENDING',
    message: 'Interested in leasing the house for my corporate agency staff lodging.'
  }
];

export const bookingApi = {
  createBooking: async (bookingData) => {
    try {
      const res = await axiosInstance.post('/bookings', bookingData);
      return res.data;
    } catch (err) {
      console.warn("Booking creation failed, returning mock success:", err.message);
      const newBook = {
        id: `book-${Date.now()}`,
        property: {
          id: bookingData.propertyId,
          title: bookingData.propertyTitle || 'Nepal Home',
          address: bookingData.propertyAddress || 'Kathmandu, Nepal',
          rent: bookingData.rentAmount || 15000
        },
        tenant: {
          fullName: 'Roshan Kumar Yadav',
          phone: '9812345678',
          email: 'roshan@tenant.com'
        },
        owner: {
          fullName: bookingData.ownerName || 'Property Owner',
          phone: '9841000000'
        },
        submittedDate: new Date().toISOString(),
        status: 'PENDING',
        message: bookingData.message || ''
      };
      MOCK_BOOKINGS.unshift(newBook);
      return newBook;
    }
  },

  updateBookingStatus: async (id, status) => {
    try {
      const res = await axiosInstance.patch(`/bookings/${id}`, { status });
      return res.data;
    } catch (err) {
      console.warn(`Update status for booking ${id} failed, matching locally:`, err.message);
      const booking = MOCK_BOOKINGS.find(b => b.id === id);
      if (booking) {
        booking.status = status.toUpperCase();
        return booking;
      }
      throw new Error("Booking not found");
    }
  },

  fetchTenantBookings: async () => {
    try {
      const res = await axiosInstance.get('/bookings/tenant');
      return res.data;
    } catch (err) {
      console.warn("Fetch tenant bookings failed, using mock data:", err.message);
      // Filter for current tenant Roshan
      return MOCK_BOOKINGS.filter(b => b.tenant.email === 'roshan@tenant.com');
    }
  },

  fetchOwnerRequests: async () => {
    try {
      const res = await axiosInstance.get('/bookings/owner');
      return res.data;
    } catch (err) {
      console.warn("Fetch owner requests failed, using mock data:", err.message);
      // Filter for owner Hari Prasad
      return MOCK_BOOKINGS.filter(b => b.owner.fullName.includes('Hari'));
    }
  }
};
