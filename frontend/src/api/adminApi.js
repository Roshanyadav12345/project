import axiosInstance from './axiosInstance';

export const MOCK_USERS = [
  { id: 'user-1', fullName: 'Roshan Kumar Yadav', email: 'roshan@tenant.com', phone: '9812345678', role: 'TENANT', status: 'ACTIVE' },
  { id: 'user-2', fullName: 'Hari Prasad Sharma', email: 'hari@owner.com', phone: '9841234567', role: 'OWNER', status: 'PENDING', citizenshipNumber: '12-34-56-7890', citizenshipPhoto: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=600&q=80' },
  { id: 'user-3', fullName: 'Binod Sherchan', email: 'binod@owner.com', phone: '9806123456', role: 'OWNER', status: 'ACTIVE' },
  { id: 'user-4', fullName: 'Prakash Raj Shrestha', email: 'prakash@owner.com', phone: '9841999888', role: 'OWNER', status: 'ACTIVE' },
  { id: 'user-5', fullName: 'Suman Nepal', email: 'suman@inspector.com', phone: '9803129481', role: 'TENANT', status: 'ACTIVE' } // Can be assigned as inspector
];

export const MOCK_ASSIGNMENTS = [
  {
    id: 'assign-1',
    inspector: { fullName: 'Suman Nepal', email: 'suman@inspector.com' },
    property: { title: 'Modern 2BHK Flat in Jamsikhel', address: 'Jamsikhel, Lalitpur' },
    scope: 'INSPECTION',
    startDate: '2026-06-01T09:00:00Z',
    endDate: '2026-06-01T12:00:00Z',
    status: 'ACTIVE'
  }
];

export const adminApi = {
  fetchUsers: async () => {
    try {
      const res = await axiosInstance.get('/admin/users');
      return res.data;
    } catch (err) {
      console.warn("Fetch users failed, using mockup data:", err.message);
      return MOCK_USERS;
    }
  },

  verifyOwner: async (ownerId, status, reason = '') => {
    try {
      const res = await axiosInstance.post('/admin/owners/verify', { ownerId, status, reason });
      return res.data;
    } catch (err) {
      console.warn(`Verify owner ${ownerId} failed, mocking locally:`, err.message);
      const user = MOCK_USERS.find(u => u.id === ownerId);
      if (user) {
        user.status = status === 'APPROVE' ? 'ACTIVE' : 'REJECTED';
        return user;
      }
      throw new Error("Owner not found", { cause: err });
    }
  },

  verifyProperty: async (propertyId, status, reason = '') => {
    try {
      const res = await axiosInstance.post('/admin/properties/verify', { propertyId, status, reason });
      return res.data;
    } catch (err) {
      console.warn(`Verify property ${propertyId} failed, mocking locally:`, err.message);
      return { success: true, status };
    }
  },

  assignInspector: async (assignmentData) => {
    try {
      const res = await axiosInstance.post('/admin/inspectors/assign', assignmentData);
      return res.data;
    } catch (err) {
      console.warn("Assign inspector failed, mocking locally:", err.message);
      const inspectorUser = MOCK_USERS.find(u => u.id === assignmentData.userId) || MOCK_USERS[4];
      const newAssign = {
        id: `assign-${Date.now()}`,
        inspector: { fullName: inspectorUser.fullName, email: inspectorUser.email },
        property: { title: assignmentData.propertyTitle || 'Nepal Property', address: 'Kathmandu, Nepal' },
        scope: assignmentData.scope,
        startDate: assignmentData.startDate,
        endDate: assignmentData.endDate,
        status: 'ACTIVE'
      };
      MOCK_ASSIGNMENTS.unshift(newAssign);
      return newAssign;
    }
  },

  fetchInspectorAssignments: async () => {
    try {
      const res = await axiosInstance.get('/admin/inspectors/assignments');
      return res.data;
    } catch (err) {
      console.warn("Fetch assignments failed, returning mock:", err.message);
      return MOCK_ASSIGNMENTS;
    }
  },

  fetchAnalytics: async () => {
    try {
      const res = await axiosInstance.get('/admin/analytics');
      return res.data;
    } catch (err) {
      console.warn("Fetch analytics failed, returning rich default mock:", err.message);
      return {
        stats: {
          totalUsers: 142,
          totalProperties: 36,
          totalBookings: 89,
          totalRevenue: 284000,
          openComplaints: 3,
          pendingVerifications: 4
        },
        userGrowth: [
          { month: 'Jan', users: 30 },
          { month: 'Feb', users: 55 },
          { month: 'Mar', users: 78 },
          { month: 'Apr', users: 110 },
          { month: 'May', users: 142 }
        ],
        complaintResolution: [
          { name: 'Resolved', value: 82 },
          { name: 'Under Review', value: 12 },
          { name: 'Rejected/Pending', value: 6 }
        ]
      };
    }
  }
};
