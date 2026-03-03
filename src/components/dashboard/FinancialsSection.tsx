import { TrendingUp, TrendingDown, Activity, HeartPulse } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const revenueData = [
  { year: "2019", revenue: 1.5 },
  { year: "2020", revenue: 2.8 },
  { year: "2021", revenue: 4.5 },
  { year: "2022", revenue: 7.4 },
  { year: "2023", revenue: 12.0 },
  { year: "2024", revenue: 18.6 },
];

const profitData = [
  { year: "2019", profit: -0.2 },
  { year: "2020", profit: 0.1 },
  { year: "2021", profit: 0.8 },
  { year: "2022", profit: 1.2 },
  { year: "2023", profit: 2.5 },
  { year: "2024", profit: 4.1 },
];

const metrics = [
  { icon: TrendingUp, label: "Revenue Growth", value: "+55%", trend: "up" },
  { icon: TrendingDown, label: "Debt Ratio", value: "0.32", trend: "neutral" },
  { icon: Activity, label: "Operating Margin", value: "22%", trend: "up" },
  { icon: HeartPulse, label: "Financial Health", value: "Strong", trend: "up" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.[0]) {
    return (
      <div className="bg-card border border-border rounded-xl px-3 py-2 shadow-card text-xs">
        <p className="text-muted-foreground">{label}</p>
        <p className="text-foreground font-semibold">${payload[0].value}B</p>
      </div>
    );
  }
  return null;
};

export default function FinancialsSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-1">Financials</h1>
        <p className="text-sm text-muted-foreground">Financial performance & health indicators</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="bg-card border border-border rounded-2xl p-5 shadow-card">
            <div className="flex items-center gap-2 mb-3">
              <m.icon className="w-4 h-4 text-primary" />
              <span className="text-xs text-muted-foreground font-medium">{m.label}</span>
            </div>
            <p className="text-lg font-bold text-foreground">{m.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-2xl p-6 shadow-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">Revenue Trend ($B)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(217 91% 60%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(217 91% 60%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 20% 18%)" />
              <XAxis dataKey="year" tick={{ fill: "hsl(215 20% 55%)", fontSize: 12 }} axisLine={false} />
              <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 12 }} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="hsl(217 91% 60%)" fill="url(#revGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">Profit Trend ($B)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={profitData}>
              <defs>
                <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(192 91% 56%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(192 91% 56%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 20% 18%)" />
              <XAxis dataKey="year" tick={{ fill: "hsl(215 20% 55%)", fontSize: 12 }} axisLine={false} />
              <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 12 }} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="profit" stroke="hsl(192 91% 56%)" fill="url(#profGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
