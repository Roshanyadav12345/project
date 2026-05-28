import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import StatsCard from '../../components/dashboard/StatsCard';
import useAuth from '../../hooks/useAuth';
import useBooking from '../../hooks/useBooking';
import useComplaint from '../../hooks/useComplaint';
import { FileText, CreditCard, MessageSquare, Plus, ArrowRight, UserCheck } from 'lucide-react';
import BookingStatusBadge from '../../components/booking/BookingStatusBadge';
import { format } from 'date-fns';

export default function TenantDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { bookings, getTenantBookings } = useBooking();
  const { complaints, getTenantComplaints } = useComplaint();

  useEffect(() => {
    getTenantBookings();
    getTenantComplaints();
  }, [getTenantBookings, getTenantComplaints]);

  // Compute metrics
  const activeBookings = bookings.filter(b => b.status === 'CONFIRMED').length;
  const pendingPaymentsCount = bookings.filter(b => b.status === 'CONFIRMED').length; // Simulating a pending rent
  const openComplaintsCount = complaints.filter(c => c.status !== 'RESOLVED').length;

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-w-7xl">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">
              Ayo, {user?.fullName?.split(' ')[0]}!
            </h1>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Welcome back to your Hamro Ghar Tenant portal</p>
          </div>
          
          <Link
            to="/properties"
            className="inline-flex items-center justify-center gap-1.5 bg-secondary hover:bg-secondary-dark text-white rounded-xl font-bold px-4 py-2.5 text-xs shadow-md shadow-secondary/15 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Browse Properties</span>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatsCard title="Active Rentals" value={activeBookings} icon={FileText} trend="+1" />
          <StatsCard title="Pending Payments" value={pendingPaymentsCount} icon={CreditCard} trend="1 due" trendType="down" />
          <StatsCard title="Open Disputes" value={openComplaintsCount} icon={MessageSquare} trend="0 urgent" />
        </div>

        {/* Dynamic section grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Rent bookings logs */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-800 text-base">Recent Booking Queries</h3>
              <Link to="/tenant/bookings" className="text-xs font-bold text-secondary hover:underline flex items-center gap-0.5">
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-gray-50 text-xs">
              {bookings.length === 0 ? (
                <p className="py-6 text-center text-gray-400 font-semibold">You haven't filed any rent inquiries yet.</p>
              ) : (
                bookings.slice(0, 3).map((item) => (
                  <div key={item.id} className="py-3.5 flex items-center justify-between gap-4 first:pt-0 last:pb-0">
                    <div className="space-y-0.5 min-w-0">
                      <h4 className="font-bold text-gray-800 truncate">{item.property?.title}</h4>
                      <p className="text-[10px] text-gray-400 font-semibold uppercase">{item.property?.address}</p>
                    </div>
                    <BookingStatusBadge status={item.status} />
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick Actions Panel */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-800 text-base">Quick Links</h3>
            
            <div className="flex flex-col gap-2.5">
              <Link
                to="/tenant/bookings"
                className="flex items-center justify-between p-3.5 rounded-2xl border border-gray-100 hover:bg-gray-50/50 text-xs font-bold text-gray-700 transition-colors"
              >
                <span>Track Rent Applications</span>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </Link>

              <Link
                to="/tenant/payments"
                className="flex items-center justify-between p-3.5 rounded-2xl border border-gray-100 hover:bg-gray-50/50 text-xs font-bold text-gray-700 transition-colors"
              >
                <span>Make Rent Checkout</span>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </Link>

              <Link
                to="/tenant/complaints"
                className="flex items-center justify-between p-3.5 rounded-2xl border border-gray-100 hover:bg-gray-50/50 text-xs font-bold text-gray-700 transition-colors"
              >
                <span>File Dispute Ticket</span>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
