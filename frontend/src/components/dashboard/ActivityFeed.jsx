import { Info, UserCheck, ShieldAlert, Sparkles } from 'lucide-react';

const DEFAULT_FEEDS = [
  { id: 1, message: "Landlord 'Hari Prasad' submitted CITIZENSHIP document for auditing.", date: "10 mins ago", type: 'verification' },
  { id: 2, message: "Tenant 'Roshan Kumar' completed booking transaction for prop 'prop-1' via eSewa.", date: "45 mins ago", type: 'payment' },
  { id: 3, message: "Dispute #COMP-101 registered against Jamsikhel Flat.", date: "2 hours ago", type: 'dispute' },
  { id: 4, message: "Inspector assigned to Lakeside Villa.", date: "1 day ago", type: 'info' }
];

export default function ActivityFeed({ feeds = DEFAULT_FEEDS }) {
  const getIcon = (type) => {
    switch (type) {
      case 'verification':
        return <UserCheck className="w-4.5 h-4.5 text-blue-600" />;
      case 'payment':
        return <Sparkles className="w-4.5 h-4.5 text-emerald-600" />;
      case 'dispute':
        return <ShieldAlert className="w-4.5 h-4.5 text-orange-600" />;
      default:
        return <Info className="w-4.5 h-4.5 text-gray-500" />;
    }
  };

  const getIconBg = (type) => {
    switch (type) {
      case 'verification':
        return 'bg-blue-50 border-blue-100';
      case 'payment':
        return 'bg-emerald-50 border-emerald-100';
      case 'dispute':
        return 'bg-orange-50 border-orange-100';
      default:
        return 'bg-gray-50 border-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
      <h3 className="font-bold text-gray-800 text-base">Recent Platform Activity</h3>
      <div className="space-y-4">
        {feeds.map((feed) => (
          <div key={feed.id} className="flex gap-3.5 items-start text-xs leading-normal">
            <div className={`w-8.5 h-8.5 rounded-full flex items-center justify-center shrink-0 border shadow-inner ${getIconBg(feed.type)}`}>
              {getIcon(feed.type)}
            </div>
            <div className="space-y-0.5 min-w-0 flex-1">
              <p className="font-semibold text-gray-700">{feed.message}</p>
              <span className="text-[10px] text-gray-400 font-bold">{feed.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
