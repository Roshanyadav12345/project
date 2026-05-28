import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Sidebar from '../../components/common/Sidebar';
import useAuth from '../../hooks/useAuth';
import { Save, User, Mail, Phone, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

const profileSchema = z.object({
  fullName: z.string().min(3, { message: "FullName must be at least 3 characters" }),
  email: z.string().email({ message: "Please enter a valid email" }),
  phone: z.string().min(10, { message: "Phone number must be at least 10 digits" })
});

export default function TenantProfile() {
  const { user, updateUser } = useAuth();
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: user?.fullName || '',
      email: user?.email || '',
      phone: user?.phone || ''
    }
  });

  const onSubmit = async (data) => {
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    updateUser(data);
    toast.success("Profile updated successfully!");
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <Sidebar />

      <main className="flex-grow p-6 md:p-8 space-y-6 overflow-y-auto max-w-4xl">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">My Profile Settings</h1>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Manage your personal credentials</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="flex items-center gap-4 pb-6 border-b border-gray-50">
              <div className="bg-primary text-white w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-2xl uppercase shadow-md shadow-primary/10 shrink-0">
                {user?.fullName?.charAt(0)}
              </div>
              <div>
                <h4 className="font-extrabold text-gray-800 text-lg leading-tight">{user?.fullName}</h4>
                <span className="text-[10px] font-bold text-secondary uppercase tracking-wider block mt-0.5">{user?.role} Portal</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    {...register('fullName')}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 pl-10 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                  />
                </div>
                {errors.fullName && (
                  <p className="text-xs text-error font-semibold">⚠️ {errors.fullName.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="email"
                    {...register('email')}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 pl-10 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                  />
                </div>
                {errors.email && (
                  <p className="text-xs text-error font-semibold">⚠️ {errors.email.message}</p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Contact Number</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    {...register('phone')}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 pl-10 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                  />
                </div>
                {errors.phone && (
                  <p className="text-xs text-error font-semibold">⚠️ {errors.phone.message}</p>
                )}
              </div>
            </div>

            {/* Save Buttons */}
            <div className="flex justify-end pt-4 border-t border-gray-50">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-primary hover:bg-primary-dark text-white rounded-xl font-bold px-6 py-3 text-xs flex items-center justify-center gap-2 shadow-lg shadow-primary/10 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>Save Adjustments</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
