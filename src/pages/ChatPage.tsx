import AIChatPanel from "@/components/dashboard/AIChatPanel";

export default function ChatPage() {
  return (
    <div className="h-full flex items-center justify-center">
      <div className="w-full max-w-2xl h-[600px] border border-border rounded-2xl overflow-hidden shadow-card">
        <AIChatPanel onClose={() => {}} />
      </div>
    </div>
  );
}
