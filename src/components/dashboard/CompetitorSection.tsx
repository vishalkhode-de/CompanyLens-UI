

const competitors = [
  { name: "Stripe", revenue: "$18.6B", growth: "+55%", position: "Market Leader", highlight: true },
  { name: "Adyen", revenue: "$8.2B", growth: "+32%", position: "Strong Challenger" },
  { name: "Square (Block)", revenue: "$21.9B", growth: "+18%", position: "Diversified Player" },
  { name: "PayPal", revenue: "$30.4B", growth: "+8%", position: "Incumbent" },
  { name: "Checkout.com", revenue: "$2.1B", growth: "+62%", position: "Fast Grower" },
];

export default function CompetitorSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-1">Competitor Analysis</h1>
        <p className="text-sm text-muted-foreground">Market positioning and peer comparison</p>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left text-xs font-semibold text-muted-foreground px-6 py-4">Company</th>
              <th className="text-left text-xs font-semibold text-muted-foreground px-6 py-4">Revenue</th>
              <th className="text-left text-xs font-semibold text-muted-foreground px-6 py-4">Growth Rate</th>
              <th className="text-left text-xs font-semibold text-muted-foreground px-6 py-4">Market Position</th>
            </tr>
          </thead>
          <tbody>
            {competitors.map((c) => (
              <tr
                key={c.name}
                className={`border-b border-border last:border-0 ${
                  c.highlight ? "bg-primary/5" : "hover:bg-secondary/50"
                } transition-colors`}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                      c.highlight ? "gradient-bg text-primary-foreground" : "bg-secondary text-secondary-foreground"
                    }`}>
                      {c.name[0]}
                    </div>
                    <span className={`text-sm font-medium ${c.highlight ? "text-primary" : "text-foreground"}`}>
                      {c.name}
                      {c.highlight && <span className="ml-2 text-[10px] text-primary/70">(Current)</span>}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-foreground font-mono">{c.revenue}</td>
                <td className="px-6 py-4">
                  <span className="text-sm font-mono text-success">{c.growth}</span>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{c.position}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
