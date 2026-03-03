import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const sentimentOverall = { label: "Mostly Positive", type: "positive" };

const headlines = [
  { title: "Stripe Raises $6.5B Series I, Valued at $65B", source: "TechCrunch", date: "Feb 28, 2026", sentiment: "positive", summary: "Stripe closed its latest funding round, marking a major milestone as the company prepares for a potential public listing." },
  { title: "EU Regulators Eye Stripe's Market Dominance", source: "Financial Times", date: "Feb 25, 2026", sentiment: "negative", summary: "European antitrust regulators have opened a preliminary investigation into Stripe's pricing practices in the payment processing market." },
  { title: "Stripe Launches AI-Powered Fraud Detection Suite", source: "Bloomberg", date: "Feb 22, 2026", sentiment: "positive", summary: "New machine learning models reportedly reduce fraudulent transactions by 40% for Stripe merchants globally." },
  { title: "Payment Industry Growth Slows in Q4 2025", source: "Reuters", date: "Feb 18, 2026", sentiment: "neutral", summary: "Industry-wide payment volumes show slight deceleration, though Stripe maintained above-average growth relative to peers." },
  { title: "Stripe Expands Operations in Southeast Asia", source: "Nikkei Asia", date: "Feb 14, 2026", sentiment: "positive", summary: "The company announced new partnerships with major banks in Indonesia and Vietnam to capture the rapidly growing digital economy." },
];

function SentimentBadge({ type }: { type: string }) {
  const config: Record<string, { icon: any; cls: string; label: string }> = {
    positive: { icon: TrendingUp, cls: "bg-success/10 text-success border-success/20", label: "Positive" },
    negative: { icon: TrendingDown, cls: "bg-destructive/10 text-destructive border-destructive/20", label: "Negative" },
    neutral: { icon: Minus, cls: "bg-muted text-muted-foreground border-border", label: "Neutral" },
  };
  const c = config[type];
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border ${c.cls}`}>
      <c.icon className="w-3 h-3" />
      {c.label}
    </span>
  );
}

export default function NewsSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-1">News & Sentiment</h1>
        <p className="text-sm text-muted-foreground">Latest headlines and AI-powered sentiment analysis</p>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 shadow-card flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-success/10 flex items-center justify-center">
          <TrendingUp className="w-6 h-6 text-success" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground font-medium mb-1">Overall Sentiment</p>
          <p className="text-lg font-bold text-foreground">{sentimentOverall.label}</p>
        </div>
      </div>

      <div className="space-y-3">
        {headlines.map((h, i) => (
          <div key={i} className="bg-card border border-border rounded-2xl p-5 shadow-card hover:glow-sm transition-shadow">
            <div className="flex items-start justify-between gap-4 mb-2">
              <h3 className="text-sm font-semibold text-foreground leading-snug">{h.title}</h3>
              <SentimentBadge type={h.sentiment} />
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">{h.summary}</p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="font-medium">{h.source}</span>
              <span>·</span>
              <span>{h.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
