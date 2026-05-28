import { Flame } from 'lucide-react';

export default function VacantSoonBadge() {
  return (
    <span className="flex items-center gap-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md shadow-orange-500/20 animate-pulse uppercase tracking-wider shrink-0 border border-orange-400/20">
      <Flame className="w-3.5 h-3.5 shrink-0 fill-current" />
      <span>Vacant Soon</span>
    </span>
  );
}
