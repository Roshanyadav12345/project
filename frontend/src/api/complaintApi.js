import axiosInstance from './axiosInstance';

export const MOCK_COMPLAINTS = [
  {
    id: 'COMP-101',
    property: {
      id: 'prop-1',
      title: 'Modern 2BHK Flat in Jamsikhel'
    },
    tenant: {
      fullName: 'Roshan Kumar Yadav'
    },
    category: 'maintenance',
    description: 'The kitchen faucet is leaking continuously, causing water accumulation on the sink counter. Please send a plumber to fix it.',
    status: 'SUBMITTED', // SUBMITTED, UNDER_REVIEW, RESOLVED, REJECTED
    submittedDate: '2026-05-24T09:00:00Z',
    responses: []
  },
  {
    id: 'COMP-102',
    property: {
      id: 'prop-1',
      title: 'Modern 2BHK Flat in Jamsikhel'
    },
    tenant: {
      fullName: 'Roshan Kumar Yadav'
    },
    category: 'electricity',
    description: 'Power backup is not switching on automatically during load shedding. We are left without electricity for hours.',
    status: 'UNDER_REVIEW',
    submittedDate: '2026-05-21T12:00:00Z',
    responses: [
      {
        author: 'Hari Prasad Sharma (Owner)',
        text: 'I have contacted the inverter battery service technician. They will visit the property tomorrow between 2 PM to 4 PM.',
        date: '2026-05-22T08:00:00Z'
      }
    ]
  }
];

export const complaintApi = {
  createComplaint: async (formData) => {
    try {
      const res = await axiosInstance.post('/complaints', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return res.data;
    } catch (err) {
      console.warn("Create complaint failed, returning mock success:", err.message);
      const newComp = {
        id: `COMP-${Math.floor(100 + Math.random() * 900)}`,
        property: {
          id: formData.get('propertyId') || 'prop-1',
          title: formData.get('propertyTitle') || 'Modern 2BHK Flat in Jamsikhel'
        },
        tenant: {
          fullName: 'Roshan Kumar Yadav'
        },
        category: formData.get('category') || 'maintenance',
        description: formData.get('description') || '',
        status: 'SUBMITTED',
        submittedDate: new Date().toISOString(),
        responses: []
      };
      
      MOCK_COMPLAINTS.unshift(newComp);
      return newComp;
    }
  },

  fetchTenantComplaints: async () => {
    try {
      const res = await axiosInstance.get('/complaints');
      return res.data;
    } catch (err) {
      console.warn("Fetch tenant complaints failed, using mock data:", err.message);
      return MOCK_COMPLAINTS;
    }
  },

  fetchOwnerComplaints: async () => {
    try {
      const res = await axiosInstance.get('/complaints/owner');
      return res.data;
    } catch (err) {
      console.warn("Fetch owner complaints failed, using mock data:", err.message);
      return MOCK_COMPLAINTS; // In a demo, returning the shared list is perfect
    }
  },

  respondToComplaint: async (id, responseText, authorName = 'Owner') => {
    try {
      const res = await axiosInstance.post(`/complaints/${id}/respond`, { response: responseText });
      return res.data;
    } catch (err) {
      console.warn(`Respond to complaint ${id} failed, mocking locally:`, err.message);
      const comp = MOCK_COMPLAINTS.find(c => c.id === id);
      if (comp) {
        const newResponse = {
          author: authorName,
          text: responseText,
          date: new Date().toISOString()
        };
        comp.responses.push(newResponse);
        comp.status = 'UNDER_REVIEW';
        return comp;
      }
      throw new Error("Complaint not found");
    }
  },

  updateComplaintStatus: async (id, status) => {
    try {
      const res = await axiosInstance.patch(`/complaints/${id}/status`, { status });
      return res.data;
    } catch (err) {
      console.warn(`Update status for complaint ${id} failed, mocking locally:`, err.message);
      const comp = MOCK_COMPLAINTS.find(c => c.id === id);
      if (comp) {
        comp.status = status.toUpperCase();
        return comp;
      }
      throw new Error("Complaint not found");
    }
  }
};
