import { useEffect, useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import { bookingApi, MOCK_BOOKINGS } from '../../api/bookingApi';
import { FileText, Calendar, User, ArrowUpRight } from 'lucide-react';
import BookingStatusBadge from '../../components/booking/BookingStatusBadge';
import { format } from 'date-fns';

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      // In a platform-wide admin view, get all records
      setTimeout(() => {
        setBookings(MOCK_BOOKINGS);
        setLoading(false);
      }, 500);
    };
    fetchBookings();
  }, []);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <Sidebar />

      <main className="flex-grow p-6 md:p-8 space-y-6 overflow-y-auto max-w-7xl">
        {/* Title */}
        <div className="border-b border-gray-100 pb-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">Platform Bookings Auditing</h1>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Auditing logs of all rent leases, pending submissions and completions</p>
        </div>

        {/* Bookings catalog */}
        {loading ? (
          <div className="bg-white border border-gray-100 rounded-3xl p-6 animate-pulse space-y-4">
            <div className="h-10 bg-gray-100 rounded w-full"></div>
          </div>
        ) : (
          <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    <th className="py-4.5 px-6">Booking ID</th>
                    <th className="py-4.5 px-6">Property / Title</th>
                    <th className="py-4.5 px-6">Tenant Name</th>
                    <th className="py-4.5 px-6">Landlord</th>
                    <th className="py-4.5 px-6">Rent (NPR)</th>
                    <th className="py-4.5 px-6">Audit Status</th>
                    <th className="py-4.5 px-6">Submitted Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-xs font-semibold text-gray-700">
                  {bookings.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/30 transition-colors">
                      {/* ID */}
                      <td className="py-4 px-6 text-gray-400 font-mono text-[11px] font-bold">{item.id}</td>

                      {/* Property */}
                      <td className="py-4 px-6 text-gray-800 max-w-xs truncate">{item.property?.title}</td>

                      {/* Tenant */}
                      <td className="py-4 px-6 text-gray-600">
                        <span className="flex items-center gap-1.5 font-bold">
                          <User className="w-4 h-4 text-gray-300" />
                          {item.tenant?.fullName}
                        </span>
                      </td>

                      {/* Landlord */}
                      <td className="py-4 px-6 text-gray-600">{item.owner?.fullName}</td>

                      {/* Rent */}
                      <td className="py-4 px-6 text-primary font-bold">रू {item.property?.rent?.toLocaleString()}</td>

                      {/* Status */}
                      <td className="py-4 px-6">
                        <BookingStatusBadge status={item.status} />
                      </td>

                      {/* Date */}
                      <td className="py-4 px-6 text-gray-500 font-medium">
                        {item.submittedDate ? format(new Date(item.submittedDate), 'MMM dd, yyyy') : 'N/A'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
