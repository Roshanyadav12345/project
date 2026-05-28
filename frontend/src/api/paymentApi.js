import axiosInstance from './axiosInstance';

export const MOCK_PAYMENTS = [
  {
    id: 'TXN-9023412',
    property: 'Modern 2BHK Flat in Jamsikhel',
    amount: 28000,
    date: '2026-05-02T10:00:00Z',
    method: 'eSewa',
    status: 'PAID' // PAID, PENDING, FAILED
  },
  {
    id: 'TXN-9023413',
    property: 'Modern 2BHK Flat in Jamsikhel',
    amount: 28000,
    date: '2026-06-01T09:30:00Z',
    method: 'Khalti',
    status: 'PENDING'
  },
  {
    id: 'TXN-8812399',
    property: 'Cozy Studio Room in Kapan',
    amount: 12000,
    date: '2026-04-15T15:45:00Z',
    method: 'eSewa',
    status: 'PAID'
  }
];

export const paymentApi = {
  initiateEsewa: async (bookingId, amount) => {
    try {
      const res = await axiosInstance.post('/payments/esewa/initiate', { bookingId, amount });
      return res.data;
    } catch (err) {
      console.warn("Esewa initiate API offline, returning client side mock payload:", err.message);
      
      const esewaGatewayUrl = import.meta.env.VITE_ESEWA_URL || 'https://rc-epay.esewa.com.np/api/epay/main/v2/form';
      // Mock parameters for eSewa v2 signature / form
      const signaturePayload = `total_amount=${amount},transaction_uuid=${bookingId}-${Date.now()},product_code=EPAYTEST`;
      
      return {
        gatewayUrl: esewaGatewayUrl,
        params: {
          amount: amount.toString(),
          tax_amount: "0",
          total_amount: amount.toString(),
          transaction_uuid: `${bookingId}-${Date.now()}`,
          product_code: "EPAYTEST",
          product_service_charge: "0",
          product_delivery_charge: "0",
          success_url: "http://localhost:5173/tenant/payments?status=success",
          failure_url: "http://localhost:5173/tenant/payments?status=failed",
          signed_field_names: "total_amount,transaction_uuid,product_code",
          signature: "mock_signature_esewa_v2_xyz="
        }
      };
    }
  },

  initiateKhalti: async (bookingId, amount) => {
    try {
      const res = await axiosInstance.post('/payments/khalti/initiate', { bookingId, amount });
      return res.data;
    } catch (err) {
      console.warn("Khalti initiate API offline, returning client side mock payload:", err.message);
      
      const khaltiGatewayUrl = import.meta.env.VITE_KHALTI_URL || 'https://a.khalti.com/api/v2/epayment/initiate/';
      
      return {
        pidx: `khalti_pidx_${Math.random().toString(36).substring(7)}`,
        payment_url: "http://localhost:5173/tenant/payments?status=success&method=khalti"
      };
    }
  },

  fetchPaymentHistory: async () => {
    try {
      const res = await axiosInstance.get('/payments/history');
      return res.data;
    } catch (err) {
      console.warn("Fetch payments failed, returning mock:", err.message);
      return MOCK_PAYMENTS;
    }
  }
};
