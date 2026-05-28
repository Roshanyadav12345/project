import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-4 bg-background">
      <div className="space-y-6 max-w-md bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
        <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-red-600 border border-red-100">
          <ShieldAlert className="w-8 h-8" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold text-gray-800 tracking-tight leading-none">Unauthorized Access</h1>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Error Code: 403 Forbidden</p>
          <p className="text-xs text-gray-500 font-semibold leading-relaxed">
            You do not possess the required credentials or role privilege to load this specific administrative dashboard page.
          </p>
        </div>

        <div className="pt-4 flex flex-col gap-2.5">
          <Link
            to="/"
            className="w-full bg-primary hover:bg-primary-dark text-white rounded-xl py-3 font-bold transition-all shadow-md shadow-primary/10 text-xs block cursor-pointer"
          >
            Go to HomePage
          </Link>
          
          <Link
            to="/login"
            className="w-full border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl py-3 font-bold transition-all text-xs flex items-center justify-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Login with different Account</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
