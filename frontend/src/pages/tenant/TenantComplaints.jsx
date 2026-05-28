import { useEffect, useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import ComplaintCard from '../../components/complaint/ComplaintCard';
import ComplaintForm from '../../components/complaint/ComplaintForm';
import useComplaint from '../../hooks/useComplaint';
import useProperty from '../../hooks/useProperty';
import { MessageSquare, Plus, Filter } from 'lucide-react';

export default function TenantComplaints() {
  const { complaints, loading, getTenantComplaints, raiseComplaint } = useComplaint();
  const { properties, getProperties } = useProperty();
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    getTenantComplaints();
    getProperties(); // Need to fetch rented properties for the raise dispute dropdown
  }, [getTenantComplaints, getProperties]);

  const handleRaiseSubmit = async (formData) => {
    await raiseComplaint(formData);
  };

  const filteredComplaints = statusFilter === 'ALL'
    ? complaints
    : complaints.filter(c => c.status === statusFilter);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <Sidebar />

      <main className="flex-grow p-6 md:p-8 space-y-6 overflow-y-auto max-w-7xl">
        {/* Title */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">Support Disputes & Complaints</h1>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">File and track property dispute tickets</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Filter */}
            <div className="flex items-center border border-gray-200 rounded-xl px-3 py-2 bg-white relative shadow-sm">
              <Filter className="w-4 h-4 text-gray-400 mr-2" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent text-xs font-semibold focus:outline-none text-gray-700 cursor-pointer"
              >
                <option value="ALL">All Disputes</option>
                <option value="SUBMITTED">Submitted</option>
                <option value="UNDER_REVIEW">Under Review</option>
                <option value="RESOLVED">Resolved</option>
                <option value="REJECTED">Declined</option>
              </select>
            </div>

            {/* Raise complaint */}
            <button
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 bg-secondary hover:bg-secondary-dark text-white rounded-xl font-bold px-4.5 py-2.5 text-xs shadow-md shadow-secondary/15 transition-all cursor-pointer"
            >
              <Plus className="w-4.5 h-4.5" />
              <span>Raise Complaint</span>
            </button>
          </div>
        </div>

        {/* Complaint list */}
        {loading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-44 bg-white border border-gray-100 rounded-2xl"></div>
            <div className="h-44 bg-white border border-gray-100 rounded-2xl"></div>
          </div>
        ) : filteredComplaints.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm space-y-3">
            <p className="text-sm text-gray-400 font-semibold leading-normal">
              No complaint tickets logged matching your filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 max-w-4xl">
            {filteredComplaints.map((c) => (
              <ComplaintCard
                key={c.id}
                complaint={c}
                role="TENANT"
              />
            ))}
          </div>
        )}
      </main>

      {/* Raise modal */}
      {modalOpen && (
        <ComplaintForm
          properties={properties}
          onClose={() => setModalOpen(false)}
          onSubmitComplaint={handleRaiseSubmit}
        />
      )}
    </div>
  );
}
