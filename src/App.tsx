import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import DashboardLayout from "./pages/DashboardLayout";
import OverviewSection from "./components/dashboard/OverviewSection";
import FinancialsSection from "./components/dashboard/FinancialsSection";
import RiskSection from "./components/dashboard/RiskSection";
import NewsSection from "./components/dashboard/NewsSection";
import CompetitorSection from "./components/dashboard/CompetitorSection";
import ChatPage from "./pages/ChatPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<OverviewSection />} />
            <Route path="financials" element={<FinancialsSection />} />
            <Route path="risk" element={<RiskSection />} />
            <Route path="news" element={<NewsSection />} />
            <Route path="competitors" element={<CompetitorSection />} />
            <Route path="chat" element={<ChatPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
