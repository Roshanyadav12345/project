import { useEffect, useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import { adminApi } from '../../api/adminApi';
import { Users, Mail, Phone, Check, ShieldAlert, Ban } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await adminApi.fetchUsers();
        setUsers(data);
      } catch (err) {
        toast.error("Failed to load user directory");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleToggleStatus = (userId, currentStatus) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const updatedStatus = currentStatus === 'ACTIVE' ? 'BLOCKED' : 'ACTIVE';
        toast.success(`User successfully ${updatedStatus.toLowerCase()}`);
        return { ...u, status: updatedStatus };
      }
      return u;
    }));
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <Sidebar />

      <main className="flex-grow p-6 md:p-8 space-y-6 overflow-y-auto max-w-7xl">
        {/* Title */}
        <div className="border-b border-gray-100 pb-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">Platform Users Hub</h1>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Directory database of all tenants, landlords and platform staff</p>
        </div>

        {/* Directory table */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-6 animate-pulse space-y-4">
            <div className="h-10 bg-gray-100 rounded w-full"></div>
            <div className="h-10 bg-gray-100 rounded w-full"></div>
          </div>
        ) : (
          <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    <th className="py-4.5 px-6">User Name</th>
                    <th className="py-4.5 px-6">Email Address</th>
                    <th className="py-4.5 px-6">Contact Number</th>
                    <th className="py-4.5 px-6">Portal Role</th>
                    <th className="py-4.5 px-6">Auditing Status</th>
                    <th className="py-4.5 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-xs font-semibold text-gray-700">
                  {users.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/30 transition-colors">
                      {/* Name */}
                      <td className="py-4 px-6 flex items-center gap-3">
                        <div className="bg-primary/5 w-8.5 h-8.5 rounded-full flex items-center justify-center text-primary font-bold shadow-inner">
                          {item.fullName.charAt(0)}
                        </div>
                        <span className="text-gray-800">{item.fullName}</span>
                      </td>

                      {/* Email */}
                      <td className="py-4 px-6">
                        <span className="flex items-center gap-1.5 text-gray-500 font-medium">
                          <Mail className="w-4 h-4 text-gray-300" />
                          {item.email}
                        </span>
                      </td>

                      {/* Phone */}
                      <td className="py-4 px-6">
                        <span className="flex items-center gap-1.5 text-gray-500 font-medium">
                          <Phone className="w-4 h-4 text-gray-300" />
                          {item.phone}
                        </span>
                      </td>

                      {/* Role */}
                      <td className="py-4 px-6">
                        <span className="bg-primary/5 text-primary text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider border border-primary/5">
                          {item.role}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center gap-1.5 py-1 px-2.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${
                          item.status === 'ACTIVE'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                            : 'bg-red-50 text-red-700 border-red-100'
                        }`}>
                          <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0"></span>
                          <span>{item.status}</span>
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => handleToggleStatus(item.id, item.status)}
                          className={`p-2 rounded-lg transition-colors border cursor-pointer ${
                            item.status === 'ACTIVE'
                              ? 'border-gray-200 hover:bg-red-50 text-gray-400 hover:text-red-600'
                              : 'border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-600'
                          }`}
                          title={item.status === 'ACTIVE' ? 'Block User' : 'Activate User'}
                        >
                          {item.status === 'ACTIVE' ? <Ban className="w-4 h-4" /> : <Check className="w-4 h-4" />}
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
    </div>
  );
}
