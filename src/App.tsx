import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Services from "./pages/Services";
import VPN from "./pages/VPN";
import Website from "./pages/Website";
import ComputerServices from "./pages/ComputerServices";
import Etsy from "./pages/Etsy";
import Automation from "./pages/Automation";
import EmailService from "./pages/EmailService";
import IoTProject from "./pages/IoTProject";
import Gallery from "./pages/Gallery";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/services" element={<Services />} />
            <Route path="/vpn" element={<VPN />} />
            <Route path="/website" element={<Website />} />
            <Route path="/computer-services" element={<ComputerServices />} />
            <Route path="/etsy" element={<Etsy />} />
            <Route path="/automation" element={<Automation />} />
            <Route path="/email-service" element={<EmailService />} />
            <Route path="/iot-project" element={<IoTProject />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

