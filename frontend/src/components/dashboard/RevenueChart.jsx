import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DEFAULT_DATA = [
  { month: 'Jan', revenue: 45000 },
  { month: 'Feb', revenue: 68000 },
  { month: 'Mar', revenue: 95000 },
  { month: 'Apr', revenue: 142000 },
  { month: 'May', revenue: 284000 }
];

export default function RevenueChart({ data = DEFAULT_DATA }) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
      <div>
        <h3 className="font-bold text-gray-800 text-base">Monthly Income Stream</h3>
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Revenue collection in NPR (रू)</p>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1E3A5F" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#1E3A5F" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
            <XAxis
              dataKey="month"
              stroke="#94A3B8"
              fontSize={10}
              fontWeight={700}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis
              stroke="#94A3B8"
              fontSize={10}
              fontWeight={700}
              tickLine={false}
              axisLine={false}
              dx={-5}
              tickFormatter={(v) => `रू ${v >= 1000 ? `${v / 1000}k` : v}`}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-white border border-gray-100 rounded-xl p-3 shadow-xl space-y-1">
                      <p className="text-xs font-extrabold text-gray-800">{payload[0].payload.month}</p>
                      <p className="text-xs font-bold text-secondary">Collection: रू {payload[0].value.toLocaleString()}</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#1E3A5F"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorRevenue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
