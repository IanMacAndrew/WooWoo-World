import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import EnquiryPage from "./pages/EnquiryPage.tsx";
import InvestorsPage from "./pages/InvestorsPage.tsx";
import AboutPortalPage from "./pages/AboutPortalPage.tsx";
import AboutWooWooPage from "./pages/AboutWooWooPage.tsx";
import AboutServicePage from "./pages/AboutServicePage.tsx";
import MachineCheckoutPage from "./pages/MachineCheckoutPage.tsx";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { TermsOfService } from "./pages/TermsOfService";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<AboutWooWooPage />} />
          <Route path="/enquiry/:category" element={<EnquiryPage />} />
          <Route path="/enquiry" element={<Navigate to="/" replace />} />
          <Route path="/investors" element={<InvestorsPage />} />
          <Route path="/machine-checkout" element={<MachineCheckoutPage />} />
          <Route path="/about/:portal" element={<AboutPortalPage />} />
          <Route path="/services/:service" element={<AboutServicePage />} />
          <Route path="/legal/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/legal/terms-of-service" element={<TermsOfService />} />
          {/* /admin and any sub-path returns 404 — admin features were removed */}
          <Route path="/admin/*" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
