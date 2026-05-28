import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Sidebar from '../../components/common/Sidebar';
import { adminApi, MOCK_USERS } from '../../api/adminApi';
import { propertyApi } from '../../api/propertyApi';
import { UserCheck, Calendar, Filter, Plus, ClipboardList } from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const schema = z.object({
  userId: z.string().min(1, { message: "Please choose an inspector" }),
  propertyId: z.string().min(1, { message: "Please select property to inspect" }),
  scope: z.enum(['SHOWING', 'INSPECTION', 'MAINTENANCE_CHECK']),
  startDate: z.string().min(1, { message: "Please select start date and time" }),
  endDate: z.string().min(1, { message: "Please select end date and time" })
});

export default function AdminInspectorAssign() {
  const [properties, setProperties] = useState([]);
  const [inspectors, setInspectors] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  const { register, handleSubmit, setValue, formState: { errors, isSubmitting }, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      scope: 'INSPECTION'
    }
  });

  useEffect(() => {
    const loadDetails = async () => {
      try {
        const propData = await propertyApi.fetchProperties();
        setProperties(propData.properties);
        setInspectors(MOCK_USERS.filter(u => u.fullName.includes('Suman') || u.role === 'OWNER')); // Demarcate inspectors
        
        const assignData = await adminApi.fetchInspectorAssignments();
        setAssignments(assignData);
      } catch (err) {
        toast.error("Failed to load inspectors details");
      } finally {
        setLoading(false);
      }
    };
    loadDetails();
  }, []);

  const onSubmit = async (data) => {
    const propObj = properties.find(p => p.id === data.propertyId);
    
    try {
      const newAssign = await adminApi.assignInspector({
        ...data,
        propertyTitle: propObj?.title || 'Nepal Flat'
      });
      toast.success("Inspector assigned and notified!");
      setAssignments(prev => [newAssign, ...prev]);
      reset();
    } catch (err) {
      toast.error("Failed to allocate inspector task");
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <Sidebar />

      <main className="flex-grow p-6 md:p-8 space-y-8 overflow-y-auto max-w-7xl">
        {/* Title */}
        <div className="border-b border-gray-100 pb-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">Inspector Assignments</h1>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Allocate safety showings, move-in audits and maintenance check scope dates</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Assignment Form */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-800 text-base flex items-center gap-1.5">
              <ClipboardList className="w-5 h-5 text-secondary" />
              <span>Schedule Inspection Task</span>
            </h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Select Inspector */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Select Platform User</label>
                <select
                  {...register('userId')}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 outline-none text-gray-700 bg-white font-semibold"
                >
                  <option value="">Select Inspector</option>
                  {inspectors.map(ins => (
                    <option key={ins.id} value={ins.id}>{ins.fullName} ({ins.email})</option>
                  ))}
                </select>
                {errors.userId && <p className="text-xs text-error font-semibold">⚠️ {errors.userId.message}</p>}
              </div>

              {/* Select Property */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Select Rented Property</label>
                <select
                  {...register('propertyId')}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 outline-none text-gray-700 bg-white font-semibold"
                >
                  <option value="">Choose Property</option>
                  {properties.map(p => (
                    <option key={p.id} value={p.id}>{p.title}</option>
                  ))}
                </select>
                {errors.propertyId && <p className="text-xs text-error font-semibold">⚠️ {errors.propertyId.message}</p>}
              </div>

              {/* Select Scope */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Inspection Scope</label>
                <select
                  {...register('scope')}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 outline-none text-gray-700 bg-white font-semibold"
                >
                  <option value="INSPECTION">Move-in Inspection</option>
                  <option value="SHOWING">Property Showing</option>
                  <option value="MAINTENANCE_CHECK">Safety & Maintenance Check</option>
                </select>
              </div>

              {/* Start Date */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Start Date & Time</label>
                <input
                  type="datetime-local"
                  {...register('startDate')}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 outline-none text-gray-700 bg-gray-50/30 font-semibold"
                />
                {errors.startDate && <p className="text-xs text-error font-semibold">⚠️ {errors.startDate.message}</p>}
              </div>

              {/* End Date */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">End Date & Time</label>
                <input
                  type="datetime-local"
                  {...register('endDate')}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 outline-none text-gray-700 bg-gray-50/30 font-semibold"
                />
                {errors.endDate && <p className="text-xs text-error font-semibold">⚠️ {errors.endDate.message}</p>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary-dark text-white rounded-xl py-3 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-primary/10 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <>
                    <ClipboardList className="w-4 h-4" />
                    <span>Assign Inspector</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Assignments Table */}
          <div className="lg:col-span-2 bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    <th className="py-4.5 px-6">Inspector</th>
                    <th className="py-4.5 px-6">Property</th>
                    <th className="py-4.5 px-6">Scope</th>
                    <th className="py-4.5 px-6">Scheduled Dates</th>
                    <th className="py-4.5 px-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-xs font-semibold text-gray-700">
                  {loading ? (
                    <tr>
                      <td colSpan="5" className="py-8 text-center text-gray-400">Loading assignments...</td>
                    </tr>
                  ) : assignments.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="py-8 text-center text-gray-400">No scheduled tasks.</td>
                    </tr>
                  ) : (
                    assignments.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50/30 transition-colors">
                        {/* Name */}
                        <td className="py-4 px-6">
                          <span className="text-gray-800 block">{item.inspector?.fullName}</span>
                          <span className="text-[10px] text-gray-400 font-medium">{item.inspector?.email}</span>
                        </td>
                        {/* Property */}
                        <td className="py-4 px-6 text-gray-600 max-w-xs truncate">{item.property?.title}</td>
                        {/* Scope */}
                        <td className="py-4 px-6">
                          <span className="bg-primary/5 text-primary text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider border border-primary/5">
                            {item.scope?.replace('_', ' ')}
                          </span>
                        </td>
                        {/* Dates */}
                        <td className="py-4 px-6 text-gray-500 font-medium font-sans">
                          {format(new Date(item.startDate), 'MMM dd')} - {format(new Date(item.endDate), 'MMM dd')}
                        </td>
                        {/* Status */}
                        <td className="py-4 px-6">
                          <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
