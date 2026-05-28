import { useState } from 'react';
import { MessageSquare, Calendar, Send, CornerDownRight } from 'lucide-react';
import ComplaintStatusTracker from './ComplaintStatusTracker';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

export default function ComplaintCard({ complaint, role, onRespond, onUpdateStatus }) {
  const { id, property, tenant, category, description, status, submittedDate, responses } = complaint;
  const [replyText, setReplyText] = useState('');

  const formattedDate = submittedDate ? format(new Date(submittedDate), 'MMM dd, yyyy') : 'N/A';

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    onRespond(id, replyText.trim());
    setReplyText('');
    toast.success("Response sent successfully!");
  };

  const getCategoryLabel = (cat) => {
    switch (cat) {
      case 'maintenance':
        return 'Maintenance & Repairs';
      case 'conduct':
        return 'Neighbor Conduct';
      case 'payment':
        return 'Payment Dispute';
      default:
        return 'Other Issues';
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6 hover:shadow-md transition-all">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-gray-50">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">{id}</span>
            <span className="bg-secondary/10 text-secondary text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              {getCategoryLabel(category)}
            </span>
          </div>
          <h4 className="font-bold text-gray-800 text-base leading-snug">{property?.title}</h4>
          {role === 'OWNER' && (
            <p className="text-[11px] text-gray-500 font-semibold">Filed by: {tenant?.fullName}</p>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400 font-semibold">
          <Calendar className="w-4.5 h-4.5 shrink-0" />
          <span>{formattedDate}</span>
        </div>
      </div>

      {/* Stepper Status tracker */}
      <ComplaintStatusTracker status={status} />

      {/* Description */}
      <div className="space-y-1">
        <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-wider">Issue Description</span>
        <p className="text-sm text-gray-600 leading-normal font-medium bg-gray-50/50 rounded-2xl p-4 border border-gray-50">
          {description}
        </p>
      </div>

      {/* Responses list */}
      {responses && responses.length > 0 && (
        <div className="space-y-3">
          <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-wider">Response Timeline</span>
          <div className="space-y-3 pl-2 border-l-2 border-gray-100">
            {responses.map((resp, idx) => (
              <div key={idx} className="flex gap-2.5 items-start text-xs leading-normal">
                <CornerDownRight className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <div className="space-y-1 min-w-0">
                  <p className="font-bold text-gray-700">
                    {resp.author}
                    <span className="font-medium text-[10px] text-gray-400 ml-2">
                      {resp.date ? format(new Date(resp.date), 'MMM dd, hh:mm a') : ''}
                    </span>
                  </p>
                  <p className="text-gray-600 font-medium bg-gray-50/50 rounded-xl px-3 py-2 border border-gray-100/50">
                    {resp.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Owner respond input / Admin resolution buttons */}
      {role === 'OWNER' && (
        <form onSubmit={handleReplySubmit} className="pt-2 border-t border-gray-50 flex gap-2">
          <input
            type="text"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Type your response to tenant here..."
            className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
          />
          <button
            type="submit"
            className="bg-primary hover:bg-primary-dark text-white rounded-xl font-bold px-4 py-2.5 text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send</span>
          </button>
        </form>
      )}

      {/* Admin resolving tools */}
      {role === 'ADMIN' && status !== 'RESOLVED' && (
        <div className="pt-4 border-t border-gray-50 flex gap-2 justify-end">
          <button
            onClick={() => onUpdateStatus(id, 'REJECTED')}
            className="border border-gray-200 hover:bg-red-50 hover:text-red-600 text-gray-600 rounded-xl font-bold px-4 py-2 text-xs transition-colors cursor-pointer"
          >
            Reject Ticket
          </button>
          <button
            onClick={() => onUpdateStatus(id, 'RESOLVED')}
            className="bg-accent hover:bg-accent-dark text-white rounded-xl font-bold px-5 py-2 text-xs shadow-md shadow-emerald-500/10 transition-colors cursor-pointer"
          >
            Mark Resolved
          </button>
        </div>
      )}
    </div>
  );
}
