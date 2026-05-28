import { useEffect, useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import { adminApi, MOCK_USERS } from '../../api/adminApi';
import { propertyApi, MOCK_PROPERTIES } from '../../api/propertyApi';
import { BadgeCheck, ShieldAlert, Eye, CheckCircle2, XCircle, X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminVerification() {
  const [owners, setOwners] = useState([]);
  const [properties, setProperties] = useState([]);
  const [activeTab, setActiveTab] = useState('OWNERS'); // OWNERS, PROPERTIES

  // View Modals state
  const [selectedOwner, setSelectedOwner] = useState(null);
  const [selectedProp, setSelectedProp] = useState(null);
  const [reason, setReason] = useState('');

  useEffect(() => {
    // In a demo, select PENDING owners and PENDING properties
    setOwners(MOCK_USERS.filter(u => u.role === 'OWNER'));
    setProperties(MOCK_PROPERTIES); // Demarcated as pending for visual demo
  }, []);

  const handleVerifyOwner = async (ownerId, status) => {
    try {
      await adminApi.verifyOwner(ownerId, status, reason);
      toast.success(`Owner accounts verified as: ${status}`);
      setOwners(prev => prev.map(o => o.id === ownerId ? { ...o, status: status === 'APPROVE' ? 'ACTIVE' : 'REJECTED' } : o));
      setSelectedOwner(null);
      setReason('');
    } catch (err) {
      toast.error("Failed to update verification status");
    }
  };

  const handleVerifyProperty = async (propId, status) => {
    try {
      await adminApi.verifyProperty(propId, status, reason);
      toast.success(`Property listing successfully ${status.toLowerCase()}d!`);
      // Update locally
      setProperties(prev => prev.filter(p => p.id !== propId));
      setSelectedProp(null);
      setReason('');
    } catch (err) {
      toast.error("Failed to verify property");
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <Sidebar />

      <main className="flex-grow p-6 md:p-8 space-y-6 overflow-y-auto max-w-7xl">
        {/* Title */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">Verification Portal</h1>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Audit new landlords registrations and property listings submissions</p>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-white border border-gray-100 rounded-xl p-1 shadow-sm shrink-0">
            <button
              onClick={() => setActiveTab('OWNERS')}
              className={`py-1.5 px-3.5 text-[10px] font-bold rounded-lg uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'OWNERS' ? 'bg-primary text-white shadow-sm' : 'text-gray-500 hover:text-primary'
              }`}
            >
              Owner Auditing
            </button>
            <button
              onClick={() => setActiveTab('PROPERTIES')}
              className={`py-1.5 px-3.5 text-[10px] font-bold rounded-lg uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'PROPERTIES' ? 'bg-primary text-white shadow-sm' : 'text-gray-500 hover:text-primary'
              }`}
            >
              Property Auditing
            </button>
          </div>
        </div>

        {/* Tab 1: OWNER VERIFICATION */}
        {activeTab === 'OWNERS' && (
          <div className="max-w-4xl space-y-4">
            <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    <th className="py-4.5 px-6">Landlord</th>
                    <th className="py-4.5 px-6">Citizenship Number</th>
                    <th className="py-4.5 px-6">Auditing Status</th>
                    <th className="py-4.5 px-6 text-right">Verification Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-xs font-semibold text-gray-700">
                  {owners.map((owner) => (
                    <tr key={owner.id} className="hover:bg-gray-50/30 transition-colors">
                      <td className="py-4 px-6 flex items-center gap-2.5">
                        <div className="bg-primary/5 w-8.5 h-8.5 rounded-full flex items-center justify-center font-bold text-primary">
                          {owner.fullName.charAt(0)}
                        </div>
                        <div>
                          <span className="text-gray-800 block">{owner.fullName}</span>
                          <span className="text-[10px] text-gray-400 font-medium">{owner.email}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-mono text-gray-500 font-bold">{owner.citizenshipNumber || 'N/A'}</td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          owner.status === 'PENDING'
                            ? 'bg-yellow-50 text-yellow-700 border border-yellow-100'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                        }`}>
                          {owner.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => setSelectedOwner(owner)}
                          className="bg-primary hover:bg-primary-dark text-white rounded-lg px-3.5 py-2 font-bold text-[10px] uppercase tracking-wider transition-all shadow-md shadow-primary/5 cursor-pointer inline-flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Document</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: PROPERTY VERIFICATION */}
        {activeTab === 'PROPERTIES' && (
          <div className="max-w-4xl space-y-4">
            <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    <th className="py-4.5 px-6">Property / Title</th>
                    <th className="py-4.5 px-6">District Location</th>
                    <th className="py-4.5 px-6">Owner Name</th>
                    <th className="py-4.5 px-6 text-right">Verification Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-xs font-semibold text-gray-700">
                  {properties.map((prop) => (
                    <tr key={prop.id} className="hover:bg-gray-50/30 transition-colors">
                      <td className="py-4 px-6 flex items-center gap-2.5">
                        <img src={prop.images?.[0]} alt="" className="w-10 h-10 rounded-lg object-cover border border-gray-100" />
                        <span className="text-gray-800">{prop.title}</span>
                      </td>
                      <td className="py-4 px-6 text-gray-500 font-bold uppercase tracking-wider">{prop.district}</td>
                      <td className="py-4 px-6 text-gray-500 font-semibold">{prop.owner?.fullName}</td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => setSelectedProp(prop)}
                          className="bg-primary hover:bg-primary-dark text-white rounded-lg px-3.5 py-2 font-bold text-[10px] uppercase tracking-wider transition-all shadow-md shadow-primary/5 cursor-pointer inline-flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Audit Listing</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Owner verification document viewer modal */}
      {selectedOwner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 relative animate-scale-up">
            <div className="px-6 py-4 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-800 text-base">Audit Landlord: {selectedOwner.fullName}</h3>
              <button onClick={() => setSelectedOwner(null)} className="p-1 rounded-full hover:bg-gray-100 transition-colors text-gray-400"><X className="w-5.5 h-5.5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Citizenship Photo attachment</span>
              <div className="h-56 rounded-2xl overflow-hidden border border-gray-100 bg-gray-50 shadow-inner relative">
                <img src={selectedOwner.citizenshipPhoto} alt="Citizenship" className="w-full h-full object-contain" />
              </div>

              {/* Response reason message input */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Audit Remarks / Audit Reason (Optional)</label>
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="e.g. Photo details unclear, please re-upload..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 outline-none text-gray-700 bg-gray-50/30 font-semibold"
                />
              </div>

              <div className="flex gap-2 justify-end pt-3 border-t border-gray-50">
                <button
                  onClick={() => handleVerifyOwner(selectedOwner.id, 'REJECT')}
                  className="border border-gray-200 hover:bg-red-50 hover:text-red-600 text-gray-600 rounded-xl font-bold px-5 py-2.5 text-xs transition-colors cursor-pointer"
                >
                  Reject & Notify
                </button>
                <button
                  onClick={() => handleVerifyOwner(selectedOwner.id, 'APPROVE')}
                  className="bg-accent hover:bg-accent-dark text-white rounded-xl font-bold px-6 py-2.5 text-xs shadow-md shadow-emerald-500/10 transition-colors cursor-pointer"
                >
                  Approve Verification
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Property verification audit modal */}
      {selectedProp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 relative animate-scale-up">
            <div className="px-6 py-4 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-800 text-base">Audit Property Listing</h3>
              <button onClick={() => setSelectedProp(null)} className="p-1 rounded-full hover:bg-gray-100 transition-colors text-gray-400"><X className="w-5.5 h-5.5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10 space-y-2">
                <h4 className="font-bold text-gray-800 text-sm leading-tight">{selectedProp.title}</h4>
                <p className="text-xs text-gray-500 font-semibold uppercase">{selectedProp.address}, {selectedProp.district}</p>
                <span className="block text-xs font-bold text-primary mt-1">Rent: NPR {selectedProp.rent.toLocaleString()} / month</span>
              </div>

              {/* Photo spotlight */}
              <div className="h-44 rounded-2xl overflow-hidden border border-gray-100 bg-gray-50 shadow-inner">
                <img src={selectedProp.images?.[0]} alt="Property" className="w-full h-full object-cover" />
              </div>

              {/* Remarks */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Audit Remarks / Audit Reason</label>
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="e.g. Please specify if dedicated parking fits cars..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 outline-none text-gray-700 bg-gray-50/30 font-semibold"
                />
              </div>

              <div className="flex gap-2 justify-end pt-3 border-t border-gray-50 text-xs font-bold">
                <button
                  onClick={() => handleVerifyProperty(selectedProp.id, 'REJECT')}
                  className="border border-gray-200 hover:bg-red-50 hover:text-red-600 text-gray-600 rounded-xl px-4.5 py-2.5 transition-colors cursor-pointer"
                >
                  Reject
                </button>
                <button
                  onClick={() => handleVerifyProperty(selectedProp.id, 'REVISION')}
                  className="border border-gray-200 hover:bg-orange-50 hover:text-orange-600 text-gray-600 rounded-xl px-4.5 py-2.5 transition-colors cursor-pointer"
                >
                  Request Revision
                </button>
                <button
                  onClick={() => handleVerifyProperty(selectedProp.id, 'APPROVE')}
                  className="bg-accent hover:bg-accent-dark text-white rounded-xl px-5 py-2.5 shadow-md shadow-emerald-500/10 transition-colors cursor-pointer"
                >
                  Approve Listing
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
