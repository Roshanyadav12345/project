import { Home } from 'lucide-react';

export default function EmptyState({ 
  title = "No data found", 
  description = "There is nothing to display here at the moment.", 
  actionLabel, 
  onAction 
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-white border border-dashed border-gray-200 rounded-2xl shadow-sm my-6">
      <div className="bg-gray-50 p-4 rounded-full mb-4 text-gray-400">
        <Home className="w-10 h-10" />
      </div>
      <h3 className="text-lg font-semibold text-gray-800 mb-1">{title}</h3>
      <p className="text-sm text-gray-500 max-w-sm mb-6">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="bg-primary hover:bg-primary-dark text-white font-medium text-sm px-5 py-2.5 rounded-lg shadow-sm transition-all"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
