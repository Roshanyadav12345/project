import { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Bell, Check, Clock, ShieldAlert, Heart, Calendar } from 'lucide-react';
import { markAllAsRead, markAsRead } from '../../features/notification/notificationSlice';

export default function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const notifications = useSelector(state => state.notification.notifications);
  const unreadCount = useSelector(state => state.notification.unreadCount);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMarkAll = () => {
    dispatch(markAllAsRead());
  };

  const handleItemClick = (id) => {
    dispatch(markAsRead(id));
  };

  const getIcon = (type) => {
    switch (type) {
      case "booking_confirmed":
        return <Calendar className="w-4 h-4 text-green-600" />;
      case "payment_due":
        return <ShieldAlert className="w-4 h-4 text-orange-600" />;
      case "complaint_updated":
        return <Clock className="w-4 h-4 text-purple-600" />;
      case "inspector_assigned":
        return <Bell className="w-4 h-4 text-blue-600" />;
      default:
        return <Heart className="w-4 h-4 text-primary" />;
    }
  };

  const getBgColor = (type) => {
    switch (type) {
      case "booking_confirmed":
        return "bg-green-50";
      case "payment_due":
        return "bg-orange-50";
      case "complaint_updated":
        return "bg-purple-50";
      case "inspector_assigned":
        return "bg-blue-50";
      default:
        return "bg-primary/5";
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full text-gray-500 hover:text-primary hover:bg-gray-100 transition-all focus:outline-none"
      >
        <Bell className="w-5.5 h-5.5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 bg-secondary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Notifications Dropdown Panel */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-gray-100 rounded-2xl shadow-xl z-50 overflow-hidden">
          {/* Header */}
          <div className="px-4 py-3 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
            <span className="font-bold text-gray-800 text-sm">Notifications</span>
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAll}
                className="text-xs text-secondary hover:text-secondary-dark font-semibold flex items-center gap-1 transition-colors"
              >
                <Check className="w-3.5 h-3.5" />
                Mark all as read
              </button>
            )}
          </div>

          {/* List */}
          <div className="max-h-80 overflow-y-auto divide-y divide-gray-50">
            {notifications.length === 0 ? (
              <div className="px-4 py-8 text-center text-gray-400 text-sm">
                No notifications yet.
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => handleItemClick(notif.id)}
                  className={`p-4 hover:bg-gray-50/80 cursor-pointer flex gap-3 transition-colors ${
                    !notif.read ? 'bg-gray-50/30' : ''
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${getBgColor(notif.type)}`}>
                    {getIcon(notif.type)}
                  </div>
                  <div className="flex flex-col gap-1 min-w-0">
                    <p className={`text-xs text-gray-700 leading-normal ${!notif.read ? 'font-semibold' : 'font-normal'}`}>
                      {notif.message}
                    </p>
                    <span className="text-[10px] text-gray-400 font-medium">
                      {notif.timestamp}
                    </span>
                  </div>
                  {!notif.read && (
                    <span className="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5 self-start"></span>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-2.5 bg-gray-50/30 border-t border-gray-100 text-center">
            <span className="text-[11px] text-gray-400 font-medium">Showing latest 10 notifications</span>
          </div>
        </div>
      )}
    </div>
  );
}
