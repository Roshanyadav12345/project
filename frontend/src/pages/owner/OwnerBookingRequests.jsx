import { useEffect, useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import BookingCard from '../../components/booking/BookingCard';
import useBooking from '../../hooks/useBooking';
import { FileText, Filter } from 'lucide-react';
import toast from 'react-hot-toast';

export default function OwnerBookingRequests() {
  const { ownerRequests, loading, getOwnerRequests, updateBookingStatus } = useBooking();
  const [statusFilter, setStatusFilter] = useState('ALL');

  useEffect(() => {
    getOwnerRequests();
  }, [getOwnerRequests]);

  const handleAction = async (id, action) => {
    const confirm = window.confirm(`Are you sure you want to ${action === 'CONFIRMED' ? 'APPROVE' : 'DECLINE'} this tenant request?`);
    if (!confirm) return;
    
    try {
      await updateBookingStatus(id, action);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredRequests = statusFilter === 'ALL'
    ? ownerRequests
    : ownerRequests.filter(b => b.status === statusFilter);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <Sidebar />

      <main className="flex-grow p-6 md:p-8 space-y-6 overflow-y-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">Lease Booking Requests</h1>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Manage incoming tenant rent requests</p>
          </div>

          {/* Filters */}
          <div className="flex items-center border border-gray-200 rounded-xl px-3 py-2 bg-white relative shadow-sm">
            <Filter className="w-4 h-4 text-gray-400 mr-2" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent text-xs font-semibold focus:outline-none text-gray-700 cursor-pointer"
            >
              <option value="ALL">All Queries</option>
              <option value="PENDING">Pending</option>
              <option value="CONFIRMED">Approved</option>
              <option value="REJECTED">Declined</option>
            </select>
          </div>
        </div>

        {/* Content list */}
        {loading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-36 bg-white border border-gray-100 rounded-3xl"></div>
            <div className="h-36 bg-white border border-gray-100 rounded-3xl"></div>
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm space-y-3">
            <FileText className="w-12 h-12 text-gray-300 mx-auto" />
            <p className="text-sm text-gray-400 font-semibold leading-normal">
              No booking inquiries found matching filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 max-w-4xl">
            {filteredRequests.map((b) => (
              <BookingCard
                key={b.id}
                booking={b}
                role="OWNER"
                onAction={handleAction}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
