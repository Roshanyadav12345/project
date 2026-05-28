import { useEffect, useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import BookingCard from '../../components/booking/BookingCard';
import useBooking from '../../hooks/useBooking';
import EsewaButton from '../../components/payment/EsewaButton';
import KhaltiButton from '../../components/payment/KhaltiButton';
import { X, CreditCard, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';

export default function TenantBookings() {
  const { bookings, loading, getTenantBookings, updateBookingStatus } = useBooking();
  const [statusFilter, setStatusFilter] = useState('ALL');
  
  // Payment modal state
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);

  useEffect(() => {
    getTenantBookings();
  }, [getTenantBookings]);

  const handleAction = async (id, action) => {
    if (action === 'CANCEL') {
      const confirm = window.confirm("Are you sure you want to cancel this booking request?");
      if (!confirm) return;
      await updateBookingStatus(id, 'REJECTED');
    }
  };

  const handlePayClick = (booking) => {
    setSelectedBooking(booking);
    setPaymentModalOpen(true);
  };

  const filteredBookings = statusFilter === 'ALL'
    ? bookings
    : bookings.filter(b => b.status === statusFilter);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <Sidebar />

      <main className="flex-grow p-6 md:p-8 space-y-6 overflow-y-auto max-w-7xl">
        {/* Title */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">My Rental Bookings</h1>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Track and manage your rent applications</p>
          </div>

          {/* Filters pills */}
          <div className="flex flex-wrap gap-1.5 bg-white border border-gray-100 rounded-xl p-1 shadow-sm shrink-0">
            {['ALL', 'PENDING', 'CONFIRMED', 'REJECTED', 'COMPLETED'].map((f) => (
              <button
                key={f}
                onClick={() => setStatusFilter(f)}
                className={`py-1.5 px-3.5 text-[10px] font-bold rounded-lg uppercase tracking-wider transition-all cursor-pointer ${
                  statusFilter === f
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-gray-500 hover:text-primary hover:bg-gray-50'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Content list */}
        {loading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-32 bg-white border border-gray-100 rounded-2xl"></div>
            <div className="h-32 bg-white border border-gray-100 rounded-2xl"></div>
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm space-y-3">
            <p className="text-sm text-gray-400 font-semibold leading-normal">
              No bookings found matching your selected filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 max-w-4xl">
            {filteredBookings.map((b) => (
              <BookingCard
                key={b.id}
                booking={b}
                role="TENANT"
                onAction={handleAction}
                onPay={handlePayClick}
              />
            ))}
          </div>
        )}
      </main>

      {/* Payment checkout modal popup */}
      {paymentModalOpen && selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-gray-100 relative animate-scale-up">
            {/* Header */}
            <div className="px-6 py-4 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-800 text-base">Select Rent Checkout Gateway</h3>
              <button
                onClick={() => setPaymentModalOpen(false)}
                className="p-1 rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-700"
              >
                <X className="w-5.5 h-5.5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Payment Details summary card */}
              <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-none block">Property rent due</span>
                  <h4 className="font-bold text-gray-800 text-sm truncate leading-snug mt-1">{selectedBooking.property?.title}</h4>
                </div>
                <div className="text-right shrink-0">
                  <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest">Amount Due</span>
                  <span className="block text-base font-extrabold text-primary tracking-tight mt-0.5">
                    रू {selectedBooking.property?.rent?.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Digital Checkouts Warning */}
              <div className="flex gap-2.5 items-start bg-amber-50 border border-amber-100 rounded-xl p-3 text-[11px] text-amber-800 font-semibold leading-normal">
                <ShieldAlert className="w-4.5 h-4.5 shrink-0 text-amber-600 mt-0.5" />
                <span>
                  Payments will be processed securely using sandbox digital signatures. Upon authorization, your transaction invoice receipt will generate instantly.
                </span>
              </div>

              {/* Action checkout buttons */}
              <div className="space-y-3 pt-2">
                <EsewaButton
                  bookingId={selectedBooking.id}
                  amount={selectedBooking.property?.rent}
                />
                
                <KhaltiButton
                  bookingId={selectedBooking.id}
                  amount={selectedBooking.property?.rent}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
