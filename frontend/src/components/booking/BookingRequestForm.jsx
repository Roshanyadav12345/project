import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, Send, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const schema = z.object({
  message: z.string()
    .min(10, { message: "Please introduce yourself (minimum 10 characters)" })
    .max(500, { message: "Message is too long (maximum 500 characters)" })
});

export default function BookingRequestForm({ property, onClose, onSubmitRequest }) {
  const [success, setSuccess] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema)
  });

  const onSubmit = async (data) => {
    await onSubmitRequest(data.message);
    setSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 relative animate-scale-up">
        {/* Header */}
        <div className="px-6 py-4 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-bold text-gray-800 text-lg">Request Rent Booking</h3>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-700">
            <X className="w-5.5 h-5.5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {success ? (
            <div className="text-center py-8 space-y-4">
              <div className="bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-green-600 border border-green-100 shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-gray-800 text-lg">Request Sent!</h4>
                <p className="text-sm text-gray-500 max-w-sm mx-auto">
                  Your rental inquiry for <strong>{property?.title}</strong> was delivered to the landlord. You will receive an alert once updated.
                </p>
              </div>
              <button
                onClick={onClose}
                className="mt-6 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold px-6 py-2.5 transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Summary Summary Card */}
              <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10 flex items-center gap-3">
                <img
                  src={property?.images?.[0]}
                  alt={property?.title}
                  className="w-16 h-16 rounded-xl object-cover border border-white/50 shadow-sm shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-widest leading-none block">Property selected</span>
                  <h4 className="font-bold text-gray-800 text-sm truncate leading-snug mt-0.5">{property?.title}</h4>
                  <span className="text-xs font-semibold text-primary block mt-0.5">NPR {property?.rent?.toLocaleString()} / month</span>
                </div>
              </div>

              {/* Textarea description input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Introduce Yourself to Landlord</label>
                <textarea
                  {...register('message')}
                  rows="4"
                  placeholder="e.g. Hi Hari, I am Roshan. I work as a Software Developer. I am looking to rent your apartment for at least a year..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30"
                ></textarea>
                {errors.message && (
                  <p className="text-xs text-error font-semibold flex items-center gap-1">
                    <span>⚠️</span> {errors.message.message}
                  </p>
                )}
              </div>

              {/* Footer */}
              <div className="flex gap-3 justify-end pt-3 border-t border-gray-50">
                <button
                  type="button"
                  onClick={onClose}
                  className="border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl font-bold px-5 py-2.5 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-primary hover:bg-primary-dark text-white rounded-xl font-bold px-6 py-2.5 flex items-center gap-2 shadow-lg shadow-primary/10 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Request</span>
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
