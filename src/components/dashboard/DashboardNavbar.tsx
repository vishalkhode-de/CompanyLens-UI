import { Bell, MessageSquare, Search } from "lucide-react";

interface Props {
  onToggleChat: () => void;
  chatOpen: boolean;
}

export default function DashboardNavbar({ onToggleChat, chatOpen }: Props) {
  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-3 bg-secondary rounded-xl px-4 py-2 max-w-md w-full">
        <Search className="w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search companies, metrics..."
          className="bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground flex-1"
        />
      </div>

      <div className="flex items-center gap-2">
        <button className="p-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors relative">
          <Bell className="w-4.5 h-4.5" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full gradient-bg" />
        </button>
        <button
          onClick={onToggleChat}
          className={`p-2.5 rounded-xl transition-colors ${
            chatOpen ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
          }`}
        >
          <MessageSquare className="w-4.5 h-4.5" />
        </button>
        <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-xs font-bold text-primary-foreground ml-2">
          JD
        </div>
      </div>
    </header>
  );
}
