import { STATUS_COLORS } from '../../utils/constants';

export default function BookingStatusBadge({ status }) {
  const getLabel = (statusStr) => {
    switch (statusStr?.toUpperCase()) {
      case 'PENDING':
        return 'Pending Approval';
      case 'CONFIRMED':
        return 'Confirmed';
      case 'REJECTED':
        return 'Declined';
      case 'COMPLETED':
        return 'Completed';
      default:
        return statusStr;
    }
  };

  const styleClass = STATUS_COLORS[status?.toUpperCase()] || "bg-gray-100 text-gray-800 border-gray-200";

  return (
    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border shadow-sm capitalize inline-flex items-center gap-1.5 ${styleClass}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0"></span>
      {getLabel(status)}
    </span>
  );
}
