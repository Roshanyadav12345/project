import { Calendar, User, Phone, MessageSquare, CreditCard, Ban } from 'lucide-react';
import BookingStatusBadge from './BookingStatusBadge';
import { format } from 'date-fns';

export default function BookingCard({ booking, role, onAction, onPay }) {
  const { id, property, tenant, owner, submittedDate, status, message } = booking;

  const formattedDate = submittedDate ? format(new Date(submittedDate), 'MMM dd, yyyy - hh:mm a') : 'Date unavailable';

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4 hover:shadow-md transition-all">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-gray-50">
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Booking #{id}</span>
          <h4 className="font-bold text-gray-800 text-base leading-snug">{property?.title}</h4>
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">{property?.address}</p>
        </div>
        <BookingStatusBadge status={status} />
      </div>

      {/* Info details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        {/* Submitted date */}
        <div className="flex items-center gap-2.5 text-gray-600">
          <Calendar className="w-4.5 h-4.5 text-gray-400 shrink-0" />
          <div>
            <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-wider">Date Submitted</span>
            <span className="font-semibold text-gray-700">{formattedDate}</span>
          </div>
        </div>

        {/* Contact info depending on view role */}
        <div className="flex items-center gap-2.5 text-gray-600">
          <User className="w-4.5 h-4.5 text-gray-400 shrink-0" />
          <div>
            <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-wider">
              {role === 'OWNER' ? 'Tenant Contact' : 'Landlord Contact'}
            </span>
            <span className="font-semibold text-gray-700">
              {role === 'OWNER' ? tenant?.fullName : owner?.fullName}
            </span>
          </div>
        </div>
      </div>

      {/* Message description box */}
      {message && (
        <div className="bg-gray-50/50 rounded-xl p-3.5 border border-gray-100/50 flex gap-2.5 items-start">
          <MessageSquare className="w-4.5 h-4.5 text-secondary shrink-0 mt-0.5" />
          <p className="text-xs text-gray-600 leading-normal italic">
            "{message}"
          </p>
        </div>
      )}

      {/* Action buttons */}
      <div className="pt-2 flex flex-wrap gap-2.5 justify-end">
        {role === 'TENANT' && status === 'PENDING' && (
          <button
            onClick={() => onAction(id, 'CANCEL')}
            className="flex items-center gap-1.5 border border-gray-200 hover:bg-red-50 hover:text-red-600 text-gray-600 rounded-xl font-bold px-4 py-2 text-xs transition-colors cursor-pointer"
          >
            <Ban className="w-4 h-4" />
            <span>Cancel Request</span>
          </button>
        )}

        {role === 'TENANT' && status === 'CONFIRMED' && (
          <button
            onClick={() => onPay(booking)}
            className="flex items-center gap-1.5 bg-secondary hover:bg-secondary-dark text-white rounded-xl font-bold px-4.5 py-2 text-xs shadow-md shadow-secondary/10 transition-colors cursor-pointer"
          >
            <CreditCard className="w-4 h-4" />
            <span>Make Rent Payment</span>
          </button>
        )}

        {role === 'OWNER' && status === 'PENDING' && (
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={() => onAction(id, 'DECLINED')}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 border border-gray-200 hover:bg-red-50 hover:text-red-600 text-gray-600 rounded-xl font-bold px-4.5 py-2 text-xs transition-colors cursor-pointer"
            >
              <span>Decline</span>
            </button>
            <button
              onClick={() => onAction(id, 'CONFIRMED')}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold px-4.5 py-2 text-xs shadow-md shadow-primary/10 transition-colors cursor-pointer"
            >
              <span>Approve & Accept</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
