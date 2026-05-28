import { useState } from 'react';
import { CreditCard } from 'lucide-react';
import { paymentApi } from '../../api/paymentApi';
import toast from 'react-hot-toast';

export default function EsewaButton({ bookingId, amount, onSuccess }) {
  const [loading, setLoading] = useState(false);

  const handleEsewaPayment = async () => {
    setLoading(true);
    try {
      const paymentData = await paymentApi.initiateEsewa(bookingId, amount);
      toast.loading("Initiating eSewa Transaction...", { duration: 1500 });
      
      setTimeout(() => {
        toast.success("Redirecting to eSewa Secure Portal...");
        
        // Auto-create eSewa v2 Form and submit
        const form = document.createElement('form');
        form.setAttribute('method', 'POST');
        form.setAttribute('action', paymentData.gatewayUrl);
        
        Object.entries(paymentData.params).forEach(([key, val]) => {
          const input = document.createElement('input');
          input.setAttribute('type', 'hidden');
          input.setAttribute('name', key);
          input.setAttribute('value', val);
          form.appendChild(input);
        });
        
        document.body.appendChild(form);
        form.submit();
      }, 1500);

    } catch (err) {
      toast.error(err.message || "Failed to initiate eSewa payment");
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleEsewaPayment}
      disabled={loading}
      className="w-full bg-[#60bb46] hover:bg-[#50a03a] text-white rounded-xl py-3 px-4 font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-500/10 transition-all cursor-pointer disabled:opacity-50"
    >
      {loading ? (
        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
      ) : (
        <>
          <CreditCard className="w-5 h-5" />
          <span>Pay with eSewa (रू {amount?.toLocaleString()})</span>
        </>
      )}
    </button>
  );
}
