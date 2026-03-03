import { Send, X, Bot, User } from "lucide-react";
import { useState } from "react";

interface Props {
  onClose: () => void;
}

type Message = { role: "ai" | "user"; text: string };

const initialMessages: Message[] = [
  { role: "ai", text: "Hello! I'm your AI analyst. Ask me anything about this company — financials, risks, competitors, or strategy." },
];

export default function AIChatPanel({ onClose }: Props) {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", text: input } as Message,
      { role: "ai", text: "Based on my analysis, this company shows strong fundamentals with a diversified revenue stream. The risk profile is moderate with key concerns in regulatory compliance. Would you like me to dive deeper into any specific area?" } as Message,
    ]);
    setInput("");
  };

  return (
    <div className="w-80 border-l border-border bg-card flex flex-col shrink-0">
      <div className="h-14 flex items-center justify-between px-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">AI Analyst</span>
        </div>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === "ai" ? "bg-primary/10" : "gradient-bg"
            }`}>
              {msg.role === "ai" ? <Bot className="w-3.5 h-3.5 text-primary" /> : <User className="w-3.5 h-3.5 text-primary-foreground" />}
            </div>
            <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
              msg.role === "ai"
                ? "bg-secondary text-secondary-foreground"
                : "gradient-bg text-primary-foreground"
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-border">
        <div className="flex items-center gap-2 bg-secondary rounded-xl px-3 py-2">
          <input
            type="text"
            placeholder="Ask about this company..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1 bg-transparent border-none outline-none text-xs text-foreground placeholder:text-muted-foreground"
          />
          <button onClick={handleSend} className="text-primary hover:opacity-80">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
