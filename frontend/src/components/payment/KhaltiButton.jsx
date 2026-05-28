import { useState } from 'react';
import { CreditCard } from 'lucide-react';
import { paymentApi } from '../../api/paymentApi';
import toast from 'react-hot-toast';

export default function KhaltiButton({ bookingId, amount, onSuccess }) {
  const [loading, setLoading] = useState(false);

  const handleKhaltiPayment = async () => {
    setLoading(true);
    try {
      const paymentData = await paymentApi.initiateKhalti(bookingId, amount);
      toast.loading("Contacting Khalti Checkout...", { duration: 1500 });
      
      setTimeout(() => {
        toast.success("Redirecting to Khalti Hosted Portal...");
        // Redirect to mocked hosted URL
        window.location.href = paymentData.payment_url;
      }, 1500);

    } catch (err) {
      toast.error(err.message || "Failed to initiate Khalti payment");
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleKhaltiPayment}
      disabled={loading}
      className="w-full bg-[#5C2D91] hover:bg-[#4a2375] text-white rounded-xl py-3 px-4 font-bold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/10 transition-all cursor-pointer disabled:opacity-50"
    >
      {loading ? (
        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
      ) : (
        <>
          <CreditCard className="w-5 h-5" />
          <span>Pay with Khalti (रू {amount?.toLocaleString()})</span>
        </>
      )}
    </button>
  );
}
