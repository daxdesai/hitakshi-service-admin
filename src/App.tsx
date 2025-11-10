import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AdminLayout } from "./components/admin/AdminLayout";
import Index from "./pages/Index";
import Technicians from "./pages/Technicians";
import Customers from "./pages/Customers";
import Complaints from "./pages/Complaints";
import Reviews from "./pages/Reviews";
import TrackingMap from "./pages/TrackingMap";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AdminLayout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/technicians" element={<Technicians />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/complaints" element={<Complaints />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/map" element={<TrackingMap />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AdminLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
