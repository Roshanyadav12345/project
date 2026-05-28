import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function StatsCard({ title, value, icon: Icon, trend, trendType = 'up' }) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex items-center justify-between gap-4 hover:shadow-md transition-all">
      <div className="space-y-2">
        <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">
          {title}
        </span>
        <h3 className="text-2xl md:text-3xl font-extrabold text-gray-800 tracking-tight leading-none">
          {value}
        </h3>
        
        {/* Trend Indicator */}
        {trend && (
          <div className="flex items-center gap-1">
            {trendType === 'up' ? (
              <span className="flex items-center gap-0.5 text-[10px] font-extrabold text-accent bg-accent/10 px-1.5 py-0.5 rounded leading-none">
                <ArrowUpRight className="w-3 h-3" />
                {trend}
              </span>
            ) : (
              <span className="flex items-center gap-0.5 text-[10px] font-extrabold text-error bg-error/10 px-1.5 py-0.5 rounded leading-none">
                <ArrowDownRight className="w-3 h-3" />
                {trend}
              </span>
            )}
            <span className="text-[10px] text-gray-400 font-semibold leading-none">vs last month</span>
          </div>
        )}
      </div>

      {/* Circle Icon Wrapper */}
      <div className="bg-primary/5 w-14 h-14 rounded-2xl flex items-center justify-center text-primary shrink-0 border border-primary/5 shadow-inner">
        <Icon className="w-7 h-7" />
      </div>
    </div>
  );
}
