import { useEffect, useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import StatsCard from '../../components/dashboard/StatsCard';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import { adminApi } from '../../api/adminApi';
import { Users, Home, FileText, CreditCard, ShieldAlert, BadgeCheck } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data = await adminApi.fetchAnalytics();
        setAnalytics(data);
      } catch (err) {
        toast.error("Failed to load platform analytics");
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  const COLORS = ['#27AE60', '#F39C12', '#E74C3C'];

  if (loading) {
    return (
      <div className="flex flex-col md:flex-row min-h-screen bg-background">
        <Sidebar />
        <main className="flex-grow p-6 animate-pulse space-y-6">
          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-4 gap-6">
            <div className="h-28 bg-gray-200 rounded-3xl"></div>
            <div className="h-28 bg-gray-200 rounded-3xl"></div>
          </div>
        </main>
      </div>
    );
  }

  const { stats, userGrowth, complaintResolution } = analytics || {};

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <Sidebar />

      <main className="flex-grow p-6 md:p-8 space-y-8 overflow-y-auto max-w-7xl">
        {/* Title */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">Hamro Ghar Platform Analytics</h1>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Platform-wide statistics and auditing overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatsCard title="Total Audited Users" value={stats?.totalUsers} icon={Users} trend="+18% growth" />
          <StatsCard title="Active Properties" value={stats?.totalProperties} icon={Home} trend="+8% growth" />
          <StatsCard title="Completed Bookings" value={stats?.totalBookings} icon={FileText} trend="+24% leases" />
          <StatsCard title="Total Platform Revenue" value={`रू ${stats?.totalRevenue.toLocaleString()}`} icon={CreditCard} trend="+14% stream" />
          <StatsCard title="Dispute Tickets" value={stats?.openComplaints} icon={ShieldAlert} trend="3 active" trendType="down" />
          <StatsCard title="Auditing Verifications" value={stats?.pendingVerifications} icon={BadgeCheck} trend="4 pending" trendType="down" />
        </div>

        {/* Recharts Analytics graphs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* User Growth Line Chart */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
            <div>
              <h3 className="font-bold text-gray-800 text-base">User Registration Velocity</h3>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Registered platform accounts (monthly)</p>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={userGrowth} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1E3A5F" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#1E3A5F" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                  <XAxis dataKey="month" stroke="#94A3B8" fontSize={10} fontWeight={700} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="#94A3B8" fontSize={10} fontWeight={700} tickLine={false} axisLine={false} dx={-5} />
                  <Tooltip />
                  <Area type="monotone" dataKey="users" stroke="#1E3A5F" strokeWidth={3} fillOpacity={1} fill="url(#colorUsers)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Dispute Resolution Pie Chart */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
            <div>
              <h3 className="font-bold text-gray-800 text-base">Disputes Audit & Resolution Rate</h3>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Ticket state divisions (%)</p>
            </div>
            <div className="h-72 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={complaintResolution}
                    cx="50%"
                    cy="45%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {complaintResolution?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ fontSize: 11, fontWeight: 700 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Activity feed logs */}
        <div className="max-w-3xl">
          <ActivityFeed />
        </div>
      </main>
    </div>
  );
}
