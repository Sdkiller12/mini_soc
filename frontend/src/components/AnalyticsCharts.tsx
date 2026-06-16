import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export default function AnalyticsCharts({ analytics }: { analytics: any }) {
  if (!analytics) return <div>Loading charts...</div>;

  const pieData = Object.entries(analytics.severityCounts).map(([name, value]) => ({ name, value }));
  const COLORS = {
    'Faible': '#22c55e',
    'Moyenne': '#eab308',
    'Haute': '#f97316',
    'Critique': '#ef4444'
  };

  const lineData = analytics.volumeByHour.map((item: any) => {
    const d = new Date(item.time);
    return {
      time: `${d.getHours()}:00`,
      count: item.count
    };
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
      <div className="bg-soc-card p-4 rounded shadow">
        <h3 className="text-lg font-bold mb-4">Attacks Volume (Last 24h)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <RechartsTooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none' }} />
              <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="bg-soc-card p-4 rounded shadow">
        <h3 className="text-lg font-bold mb-4">Severity Distribution</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry: any, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
                ))}
              </Pie>
              <RechartsTooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none' }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
