import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

const emailSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" })
});

export default function ForgotPasswordPage() {
  const [success, setSuccess] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(emailSchema)
  });

  const onSubmit = async (data) => {
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSuccess(true);
    toast.success("Recovery link sent!");
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-background px-4 py-12">
      <div className="bg-white border border-gray-100 rounded-3xl max-w-md w-full p-8 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-bold text-secondary uppercase tracking-widest leading-none block">Password Recovery</span>
          <h2 className="text-2xl font-extrabold text-gray-800 tracking-tight leading-none">Forgot Password</h2>
          <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider leading-none">Recover your credentials</p>
        </div>

        {success ? (
          <div className="text-center space-y-4 py-6">
            <div className="bg-green-50 w-14 h-14 rounded-full flex items-center justify-center mx-auto text-green-600 border border-green-100 animate-bounce">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <p className="text-xs text-gray-500 font-semibold leading-relaxed">
              We have dispatched a secure password reset link to your email. Please check your inbox and spam folders.
            </p>
            <Link
              to="/login"
              className="mt-6 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl font-bold px-6 py-2.5 text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Login</span>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="email"
                  {...register('email')}
                  placeholder="e.g. roshan@gmail.com"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 pl-10 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                />
              </div>
              {errors.email && (
                <p className="text-xs text-error font-semibold">⚠️ {errors.email.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-primary-dark text-white rounded-xl py-3 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-primary/10 transition-colors disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              ) : (
                <span>Send Reset Link</span>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
