import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Home,
  PlusCircle,
  FileText,
  CreditCard,
  MessageSquare,
  User,
  Users,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';

export default function Sidebar() {
  const { user } = useAuth();
  const role = user?.role?.toUpperCase();

  const getLinks = () => {
    switch (role) {
      case 'TENANT':
        return [
          { label: 'Overview', path: '/tenant/dashboard', icon: LayoutDashboard },
          { label: 'My Bookings', path: '/tenant/bookings', icon: FileText },
          { label: 'Rent Payments', path: '/tenant/payments', icon: CreditCard },
          { label: 'My Complaints', path: '/tenant/complaints', icon: MessageSquare },
          { label: 'My Profile', path: '/tenant/profile', icon: User },
        ];
      case 'OWNER':
        return [
          { label: 'Overview', path: '/owner/dashboard', icon: LayoutDashboard },
          { label: 'My Properties', path: '/owner/properties', icon: Home },
          { label: 'Add Property', path: '/owner/add-property', icon: PlusCircle },
          { label: 'Rent Requests', path: '/owner/bookings', icon: FileText },
          { label: 'Payments Received', path: '/owner/payments', icon: CreditCard },
          { label: 'Complaints', path: '/owner/complaints', icon: MessageSquare },
          { label: 'My Profile', path: '/owner/profile', icon: User },
        ];
      case 'ADMIN':
        return [
          { label: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
          { label: 'User Hub', path: '/admin/users', icon: Users },
          { label: 'Properties catalog', path: '/admin/properties', icon: Home },
          { label: 'Bookings Log', path: '/admin/bookings', icon: FileText },
          { label: 'Disputes Audit', path: '/admin/complaints', icon: MessageSquare },
          { label: 'Verifications', path: '/admin/verification', icon: ShieldCheck },
          { label: 'Assign Inspectors', path: '/admin/inspectors', icon: UserCheck },
        ];
      default:
        return [];
    }
  };

  const links = getLinks();

  return (
    <aside className="w-full md:w-64 bg-white border-r border-gray-100 flex flex-col shrink-0 min-h-screen shadow-sm">
      {/* Profile Header card */}
      <div className="p-6 border-b border-gray-50 flex items-center gap-3">
        <div className="bg-primary/10 w-11 h-11 rounded-xl flex items-center justify-center text-primary font-bold text-lg uppercase shadow-sm">
          {user?.fullName?.charAt(0) || 'U'}
        </div>
        <div className="flex flex-col min-w-0">
          <span className="font-bold text-gray-800 text-sm truncate leading-snug">{user?.fullName}</span>
          <span className="text-[10px] font-bold text-secondary tracking-wider uppercase">{user?.role} Portal</span>
        </div>
      </div>

      {/* Nav List */}
      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-primary text-white shadow-md shadow-primary/10'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-primary'
                }`
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
