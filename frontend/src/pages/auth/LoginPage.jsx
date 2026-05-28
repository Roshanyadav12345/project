import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { Lock, Mail, Users, AlertCircle, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const loginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  role: z.enum(['TENANT', 'OWNER', 'ADMIN'])
});

export default function LoginPage() {
  const { login, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      role: 'TENANT'
    }
  });

  const selectedRole = watch('role');

  const onSubmit = async (data) => {
    try {
      const user = await login(data.email, data.password, data.role);
      toast.success(`Welcome back, ${user.fullName}!`);
      
      const from = location.state?.from?.pathname || `/${user.role.toLowerCase()}/dashboard`;
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.message || "Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-background px-4 py-12">
      <div className="bg-white border border-gray-100 rounded-3xl max-w-md w-full p-8 shadow-xl space-y-6">
        {/* Title */}
        <div className="text-center space-y-2">
          <span className="text-[10px] font-bold text-secondary uppercase tracking-widest leading-none block">Welcome Back</span>
          <h2 className="text-2xl font-extrabold text-gray-800 tracking-tight leading-none">Sign In to Hamro Ghar</h2>
          <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider leading-none">Nepal's Rental Hub</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Role selector tabs */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Choose Portal Access</label>
            <div className="grid grid-cols-3 gap-2 border border-gray-100 rounded-2xl p-1 bg-gray-50/50">
              {['TENANT', 'OWNER', 'ADMIN'].map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setValue('role', role)}
                  className={`py-2 text-[10px] font-bold rounded-xl capitalize transition-all cursor-pointer ${
                    selectedRole === role
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-gray-500 hover:text-primary hover:bg-white'
                  }`}
                >
                  {role.toLowerCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Email input */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="email"
                {...register('email')}
                placeholder="e.g. roshan@tenant.com"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 pl-10 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
              />
            </div>
            {errors.email && (
              <p className="text-xs text-error font-semibold">⚠️ {errors.email.message}</p>
            )}
          </div>

          {/* Password Input */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Password</label>
              <Link to="/forgot-password" className="text-[10px] font-bold text-secondary hover:underline">
                Forgot?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="password"
                {...register('password')}
                placeholder="••••••••"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 pl-10 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
              />
            </div>
            {errors.password && (
              <p className="text-xs text-error font-semibold">⚠️ {errors.password.message}</p>
            )}
          </div>

          {/* Core Error message */}
          {error && (
            <div className="bg-red-50 border border-red-100 rounded-2xl p-3 flex gap-2 items-center text-xs text-red-700 font-semibold leading-normal">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
          )}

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
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Register CTA */}
        <div className="text-center pt-2 text-xs font-semibold text-gray-500">
          New to our platform?{' '}
          <Link to="/register" className="text-secondary font-bold hover:underline">
            Register Account
          </Link>
        </div>
      </div>
    </div>
  );
}
