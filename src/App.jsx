
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import "./App.css";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import ServiceDetail from "./pages/ServiceDetail.jsx";
import Services from "./pages/Services.jsx";
import Careers from "./pages/Careers.jsx";
import CustomCursor from "./components/CustomCursor.jsx";

import BrandingLayout from "./branding/BrandingLayout.jsx";

function AppContent() {
  const location = useLocation();
  const isBranding = location.pathname === "/growth-marketing";

  return (
    <div className="bg-black">

      {!isBranding && <CustomCursor />}
      {!isBranding && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/service/:slug" element={<ServiceDetail />} />
        <Route path="/careers" element={<Careers />} />

        {/* Direct Branding URL only */}
        <Route path="/growth-marketing" element={<BrandingLayout />} />
      </Routes>

      {!isBranding && <Footer />}

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
