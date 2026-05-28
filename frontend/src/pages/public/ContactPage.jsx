import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const contactSchema = z.object({
  fullName: z.string().min(3, { message: "Please enter your full name (minimum 3 characters)" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  subject: z.string().min(5, { message: "Please summarize the subject (minimum 5 characters)" }),
  message: z.string().min(15, { message: "Please describe your inquiry (minimum 15 characters)" })
});

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data) => {
    // Simulate API request delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSubmitted(true);
    toast.success("Message submitted successfully!");
    reset();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 bg-background">
      {/* Intro */}
      <div className="text-center space-y-2">
        <h2 className="text-xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">Contact Hamro Ghar Team</h2>
        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Got questions? We'd love to hear from you.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {/* Info card column */}
        <div className="bg-primary text-white rounded-3xl p-8 flex flex-col justify-between space-y-8 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/15 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="space-y-6 relative z-10">
            <h3 className="text-lg font-extrabold tracking-tight">Contact Information</h3>
            <p className="text-xs text-gray-300 font-medium leading-relaxed">
              Our dedicated support team is here to assist with billing discrepancies, disputed payments, citizenship audit logs, and general rental inquiries.
            </p>
          </div>

          {/* Details list */}
          <div className="space-y-5 relative z-10 text-xs font-semibold">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-secondary shrink-0" />
              <span>+977 1 4543210 / 9812345678</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-secondary shrink-0" />
              <span>support@hamroghar.com</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-secondary shrink-0" />
              <span>Jamsikhel, Lalitpur (Ward 3), Nepal</span>
            </div>
          </div>

          <div className="text-[10px] text-gray-400 font-bold tracking-wider uppercase relative z-10">
            © 2026 Hamro Ghar Technologies Pvt. Ltd.
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
          {submitted ? (
            <div className="text-center py-16 space-y-4">
              <div className="bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-green-600 border border-green-100 shadow-sm animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-gray-800 text-lg">Inquiry Received</h4>
                <p className="text-sm text-gray-500 max-w-sm mx-auto font-medium">
                  Thank you for reaching out. A platform support officer will review your email and reply within 12-24 business hours.
                </p>
              </div>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl font-bold px-6 py-2.5 text-xs transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <h3 className="font-bold text-gray-800 text-base">Write Us a Message</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full name */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Full Name</label>
                  <input
                    type="text"
                    {...register('fullName')}
                    placeholder="Roshan Kumar Yadav"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-error font-semibold">⚠️ {errors.fullName.message}</p>
                  )}
                </div>

                {/* Email address */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    {...register('email')}
                    placeholder="roshan@example.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                  />
                  {errors.email && (
                    <p className="text-xs text-error font-semibold">⚠️ {errors.email.message}</p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Subject</label>
                <input
                  type="text"
                  {...register('subject')}
                  placeholder="e.g. Inquiry regarding owner verification"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                />
                {errors.subject && (
                  <p className="text-xs text-error font-semibold">⚠️ {errors.subject.message}</p>
                )}
              </div>

              {/* Description message */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Message</label>
                <textarea
                  {...register('message')}
                  rows="5"
                  placeholder="Write your support inquiry in detail here..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                ></textarea>
                {errors.message && (
                  <p className="text-xs text-error font-semibold">⚠️ {errors.message.message}</p>
                )}
              </div>

              {/* Submit */}
              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-primary hover:bg-primary-dark text-white rounded-xl font-bold px-6 py-3 text-xs flex items-center justify-center gap-2 shadow-lg shadow-primary/10 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
