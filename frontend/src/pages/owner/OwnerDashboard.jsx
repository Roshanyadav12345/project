import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import StatsCard from '../../components/dashboard/StatsCard';
import OccupancyChart from '../../components/dashboard/OccupancyChart';
import RevenueChart from '../../components/dashboard/RevenueChart';
import useAuth from '../../hooks/useAuth';
import useProperty from '../../hooks/useProperty';
import useBooking from '../../hooks/useBooking';
import { Home, Users, CreditCard, Clock, Plus, ArrowRight } from 'lucide-react';
import BookingStatusBadge from '../../components/booking/BookingStatusBadge';

export default function OwnerDashboard() {
  const { user } = useAuth();
  const { properties, getProperties } = useProperty();
  const { ownerRequests, getOwnerRequests } = useBooking();

  useEffect(() => {
    getProperties();
    getOwnerRequests();
  }, [getProperties, getOwnerRequests]);

  // Compute metrics
  const totalProperties = properties.length;
  const activeTenants = properties.filter(p => p.vacantSoon === false).length; // Simulated
  const pendingRequestsCount = ownerRequests.filter(b => b.status === 'PENDING').length;

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <Sidebar />

      <main className="flex-grow p-6 md:p-8 space-y-8 overflow-y-auto max-w-7xl">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">
              Namaste, {user?.fullName?.split(' ')[0]}!
            </h1>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Welcome to your Hamro Ghar Landlord portal</p>
          </div>

          <Link
            to="/owner/add-property"
            className="inline-flex items-center justify-center gap-1.5 bg-secondary hover:bg-secondary-dark text-white rounded-xl font-bold px-4 py-2.5 text-xs shadow-md shadow-secondary/15 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Property</span>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard title="Total Properties" value={totalProperties} icon={Home} trend="+1 listed" />
          <StatsCard title="Active Tenants" value={activeTenants} icon={Users} trend="82% rate" />
          <StatsCard title="Monthly Income" value="रू 63,000" icon={CreditCard} trend="+12% growth" />
          <StatsCard title="Pending Requests" value={pendingRequestsCount} icon={Clock} trend={`${pendingRequestsCount} items`} trendType={pendingRequestsCount > 0 ? 'down' : 'up'} />
        </div>

        {/* Recharts Analytics Grids */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <OccupancyChart />
          <RevenueChart />
        </div>

        {/* Dynamic lower queue lists */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Incoming requests */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-800 text-base">Incoming Booking Inquiries</h3>
              <Link to="/owner/bookings" className="text-xs font-bold text-secondary hover:underline flex items-center gap-0.5">
                <span>Manage Queries</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-gray-50 text-xs">
              {ownerRequests.length === 0 ? (
                <p className="py-6 text-center text-gray-400 font-semibold">No rent applications received yet.</p>
              ) : (
                ownerRequests.slice(0, 3).map((item) => (
                  <div key={item.id} className="py-3.5 flex items-center justify-between gap-4 first:pt-0 last:pb-0">
                    <div className="space-y-0.5 min-w-0">
                      <h4 className="font-bold text-gray-800 truncate">{item.property?.title}</h4>
                      <p className="text-[10px] text-gray-400 font-bold uppercase">Applicant: {item.tenant?.fullName}</p>
                    </div>
                    <BookingStatusBadge status={item.status} />
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick Info card */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4 text-xs font-semibold text-gray-600">
            <h3 className="font-bold text-gray-800 text-base">Landlord Guidelines</h3>
            <ul className="space-y-3 leading-relaxed list-disc pl-4">
              <li>Keep the <strong>Vacant Soon</strong> status active to immediately attract tenants if a lease is ending.</li>
              <li>Verify citizen credentials to build high trust indexes for listed houses.</li>
              <li>Settle maintenance requests within 48 hours to avoid disputes.</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
