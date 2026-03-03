import { motion } from "framer-motion";
import { Search, ArrowRight, Brain, TrendingUp, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const features = [
  {
    icon: Brain,
    title: "AI Company Insights",
    description: "Deep learning models analyze thousands of data points to deliver comprehensive company intelligence in seconds.",
  },
  {
    icon: TrendingUp,
    title: "Financial Intelligence",
    description: "Real-time financial metrics, revenue trends, and predictive analytics powered by advanced AI algorithms.",
  },
  {
    icon: ShieldCheck,
    title: "Risk & Sentiment Analysis",
    description: "Multi-dimensional risk scoring with NLP-driven sentiment analysis across news, filings, and social data.",
  },
];

const footerLinks = [
  { label: "Product", items: ["Features", "Pricing", "API", "Docs"] },
  { label: "Company", items: ["About", "Blog", "Careers", "Contact"] },
  { label: "Legal", items: ["Privacy", "Terms", "Security"] },
];

export default function LandingPage() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleAnalyze = () => {
    if (query.trim()) {
      navigate(`/dashboard?company=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 glass border-b border-border/50">
        <div className="container mx-auto flex items-center justify-between h-16 px-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
              <Search className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">CompanyLens</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#" className="hover:text-foreground transition-colors">Pricing</a>
            <a href="#" className="hover:text-foreground transition-colors">Docs</a>
          </div>
          <button
            onClick={() => navigate("/dashboard")}
            className="text-sm font-medium px-4 py-2 rounded-lg gradient-bg text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Launch App
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border/60 bg-secondary/50 text-xs text-muted-foreground mb-8">
              <span className="w-1.5 h-1.5 rounded-full gradient-bg animate-pulse-glow" />
              AI-Powered Intelligence Platform
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-foreground mb-4 leading-tight">
              See companies<br />
              <span className="gradient-text">clearly.</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
              AI-powered company intelligence & risk analysis platform. Instant insights on financials, risks, competitors, and sentiment.
            </p>

            <div className="flex items-center max-w-xl mx-auto bg-card border border-border rounded-2xl p-2 glow">
              <Search className="w-5 h-5 text-muted-foreground ml-4 shrink-0" />
              <input
                type="text"
                placeholder="Enter Company Name"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground px-4 py-3 text-sm"
              />
              <button
                onClick={handleAnalyze}
                className="gradient-bg text-primary-foreground px-6 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity shrink-0"
              >
                Analyze Company
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Intelligence at your fingertips
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Three pillars of company intelligence, powered by state-of-the-art AI.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-card border border-border rounded-2xl p-8 shadow-card hover:glow transition-shadow group"
              >
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-6 group-hover:animate-float">
                  <f.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg gradient-bg flex items-center justify-center">
                  <Search className="w-3.5 h-3.5 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground">CompanyLens</span>
              </div>
              <p className="text-sm text-muted-foreground">AI-powered company intelligence for modern teams.</p>
            </div>
            {footerLinks.map((col) => (
              <div key={col.label}>
                <h4 className="text-sm font-semibold text-foreground mb-4">{col.label}</h4>
                <ul className="space-y-2">
                  {col.items.map((item) => (
                    <li key={item}>
                      <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-xs text-muted-foreground">
            © 2026 CompanyLens. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
