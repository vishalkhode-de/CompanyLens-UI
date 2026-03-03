import { ShieldAlert, AlertTriangle, Scale, Settings, FileText } from "lucide-react";

const riskScore = { level: "Medium", score: 52, color: "warning" };

const riskCategories = [
  {
    icon: Scale,
    title: "Financial Risk",
    level: "Low",
    score: 28,
    description: "Strong balance sheet with manageable debt levels.",
    color: "success",
  },
  {
    icon: AlertTriangle,
    title: "Legal Risk",
    level: "Medium",
    score: 55,
    description: "Ongoing regulatory scrutiny in EU markets. Antitrust concerns flagged.",
    color: "warning",
  },
  {
    icon: Settings,
    title: "Operational Risk",
    level: "Low",
    score: 31,
    description: "Robust infrastructure with 99.99% uptime. Diversified vendor base.",
    color: "success",
  },
];

function ScoreBadge({ level, color }: { level: string; color: string }) {
  const colorMap: Record<string, string> = {
    success: "bg-success/10 text-success border-success/20",
    warning: "bg-warning/10 text-warning border-warning/20",
    destructive: "bg-destructive/10 text-destructive border-destructive/20",
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${colorMap[color]}`}>
      {level}
    </span>
  );
}

function ScoreBar({ score, color }: { score: number; color: string }) {
  const bgMap: Record<string, string> = {
    success: "bg-success",
    warning: "bg-warning",
    destructive: "bg-destructive",
  };
  return (
    <div className="w-full h-1.5 rounded-full bg-secondary">
      <div className={`h-full rounded-full ${bgMap[color]} transition-all`} style={{ width: `${score}%` }} />
    </div>
  );
}

export default function RiskSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-1">Risk Analysis</h1>
        <p className="text-sm text-muted-foreground">Multi-dimensional risk assessment</p>
      </div>

      {/* Overall */}
      <div className="bg-card border border-border rounded-2xl p-6 shadow-card flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-warning/10 flex items-center justify-center">
            <ShieldAlert className="w-7 h-7 text-warning" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-medium mb-1">Overall Risk Score</p>
            <p className="text-3xl font-bold text-foreground font-mono">{riskScore.score}<span className="text-sm text-muted-foreground font-sans">/100</span></p>
          </div>
        </div>
        <ScoreBadge level={riskScore.level} color={riskScore.color} />
      </div>

      {/* Categories */}
      <div className="grid lg:grid-cols-3 gap-4">
        {riskCategories.map((cat) => (
          <div key={cat.title} className="bg-card border border-border rounded-2xl p-6 shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <cat.icon className="w-4 h-4 text-muted-foreground" />
                <h3 className="text-sm font-semibold text-foreground">{cat.title}</h3>
              </div>
              <ScoreBadge level={cat.level} color={cat.color} />
            </div>
            <ScoreBar score={cat.score} color={cat.color} />
            <p className="text-xs text-muted-foreground leading-relaxed">{cat.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 shadow-card">
        <div className="flex items-center gap-2 mb-3">
          <FileText className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">AI Risk Explanation</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          The overall risk profile for Stripe, Inc. is classified as Medium (52/100). Financial fundamentals remain strong with low leverage ratios and consistent profitability. However, elevated legal risk stems from ongoing EU regulatory proceedings related to data processing and competitive practices. Operational risk remains low due to robust technology infrastructure and global redundancy measures.
        </p>
      </div>
    </div>
  );
}
