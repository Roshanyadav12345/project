import { useEffect, useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import ComplaintCard from '../../components/complaint/ComplaintCard';
import useComplaint from '../../hooks/useComplaint';
import { ShieldAlert, Filter } from 'lucide-react';
import toast from 'react-hot-toast';

export default function OwnerComplaints() {
  const { ownerComplaints, loading, getOwnerComplaints, respondToComplaint } = useComplaint();
  const [statusFilter, setStatusFilter] = useState('ALL');

  useEffect(() => {
    getOwnerComplaints();
  }, [getOwnerComplaints]);

  const handleRespond = async (id, responseText) => {
    try {
      await respondToComplaint(id, responseText, 'Hari Prasad Sharma (Owner)');
    } catch (err) {
      console.error(err);
    }
  };

  const filteredComplaints = statusFilter === 'ALL'
    ? ownerComplaints
    : ownerComplaints.filter(c => c.status === statusFilter);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <Sidebar />

      <main className="flex-grow p-6 md:p-8 space-y-6 overflow-y-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">Tenant Disputes & Complaints</h1>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Manage and respond to tenant support tickets</p>
          </div>

          {/* Filtering */}
          <div className="flex items-center border border-gray-200 rounded-xl px-3 py-2 bg-white relative shadow-sm">
            <Filter className="w-4 h-4 text-gray-400 mr-2" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent text-xs font-semibold focus:outline-none text-gray-700 cursor-pointer"
            >
              <option value="ALL">All Complaints</option>
              <option value="SUBMITTED">Submitted</option>
              <option value="UNDER_REVIEW">Under Review</option>
              <option value="RESOLVED">Resolved</option>
              <option value="REJECTED">Declined</option>
            </select>
          </div>
        </div>

        {/* Content list */}
        {loading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-44 bg-white border border-gray-100 rounded-2xl"></div>
            <div className="h-44 bg-white border border-gray-100 rounded-2xl"></div>
          </div>
        ) : filteredComplaints.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm space-y-3">
            <ShieldAlert className="w-12 h-12 text-gray-300 mx-auto" />
            <p className="text-sm text-gray-400 font-semibold leading-normal">
              No complaint tickets logged matching filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 max-w-4xl">
            {filteredComplaints.map((c) => (
              <ComplaintCard
                key={c.id}
                complaint={c}
                role="OWNER"
                onRespond={handleRespond}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
