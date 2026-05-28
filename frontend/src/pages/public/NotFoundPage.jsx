import { Link } from 'react-router-dom';
import { HelpCircle, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-4 bg-background">
      <div className="space-y-6 max-w-md bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
        <div className="bg-primary/5 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-primary border border-primary/5">
          <HelpCircle className="w-8 h-8" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold text-gray-800 tracking-tight leading-none">Page Not Found</h1>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Error Code: 404</p>
          <p className="text-xs text-gray-500 font-semibold leading-relaxed">
            The page you are looking for does not exist or has been moved to a new route.
          </p>
        </div>

        <div className="pt-4 flex flex-col gap-2.5">
          <Link
            to="/"
            className="w-full bg-primary hover:bg-primary-dark text-white rounded-xl py-3 font-bold transition-all shadow-md shadow-primary/10 text-xs flex items-center justify-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go to HomePage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
