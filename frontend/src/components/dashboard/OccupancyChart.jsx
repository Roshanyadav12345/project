import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const DEFAULT_DATA = [
  { name: 'Jamsikhel Flat', occupancy: 100 },
  { name: 'Kapan Studio', occupancy: 100 },
  { name: 'Bakhundole House', occupancy: 0 },
  { name: 'Pokhara Lakeside', occupancy: 50 },
  { name: 'Sanepa Sunny', occupancy: 100 },
  { name: 'Bhaktapur Flat', occupancy: 0 }
];

export default function OccupancyChart({ data = DEFAULT_DATA }) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
      <div>
        <h3 className="font-bold text-gray-800 text-base">Occupancy Rate per Property</h3>
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Active occupancy (%)</p>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
            <XAxis
              dataKey="name"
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
              domain={[0, 100]}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              cursor={{ fill: '#F8FAFC' }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-white border border-gray-100 rounded-xl p-3 shadow-xl space-y-1">
                      <p className="text-xs font-extrabold text-gray-800">{payload[0].payload.name}</p>
                      <p className="text-xs font-bold text-primary">Occupancy: {payload[0].value}%</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="occupancy" radius={[6, 6, 0, 0]} barSize={28}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.occupancy > 50 ? '#1E3A5F' : entry.occupancy > 0 ? '#E85D26' : '#94A3B8'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
