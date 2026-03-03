import { Building2, Calendar, MapPin, Briefcase, Sparkles } from "lucide-react";

const companyData = {
  name: "Stripe, Inc.",
  industry: "Financial Technology",
  founded: "2010",
  headquarters: "San Francisco, CA",
  businessModel: "Payment Processing & Infrastructure",
  summary:
    "Stripe is a global technology company that builds economic infrastructure for the internet. Businesses of every size use Stripe's software and APIs to accept payments, send payouts, and manage their businesses online. The company has demonstrated consistent growth with strong market positioning in the digital payments ecosystem.",
};

const infoCards = [
  { icon: Building2, label: "Industry", value: companyData.industry },
  { icon: Calendar, label: "Founded", value: companyData.founded },
  { icon: MapPin, label: "Headquarters", value: companyData.headquarters },
  { icon: Briefcase, label: "Business Model", value: companyData.businessModel },
];

export default function OverviewSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-1">{companyData.name}</h1>
        <p className="text-sm text-muted-foreground">Company Overview</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {infoCards.map((card) => (
          <div
            key={card.label}
            className="bg-card border border-border rounded-2xl p-5 shadow-card"
          >
            <div className="flex items-center gap-2 mb-3">
              <card.icon className="w-4 h-4 text-primary" />
              <span className="text-xs text-muted-foreground font-medium">{card.label}</span>
            </div>
            <p className="text-sm font-semibold text-foreground">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 shadow-card">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">AI-Generated Summary</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{companyData.summary}</p>
      </div>
    </div>
  );
}
