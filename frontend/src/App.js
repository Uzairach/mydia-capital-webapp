import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/context/AuthContext";
import { SiteProvider } from "@/context/SiteContext";
import Analytics from "@/components/Analytics";

// Layout
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Public Pages
import Home from "@/pages/Home";
import Capabilities from "@/pages/Capabilities";
import LoanSolutions from "@/pages/LoanSolutions";
import InvestmentTools from "@/pages/InvestmentTools";
import ForeignInvestor from "@/pages/ForeignInvestor";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";

// Admin Pages
import AdminLogin from "@/pages/admin/AdminLogin";
import AuthCallback from "@/pages/admin/AuthCallback";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminLeads from "@/pages/admin/AdminLeads";
import AdminSettings from "@/pages/admin/AdminSettings";
import AdminContent from "@/pages/admin/AdminContent";
import ProtectedRoute from "@/components/admin/ProtectedRoute";

// Layout wrapper for public pages
const PublicLayout = ({ children }) => {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
};

// Router component to handle session_id detection
const AppRouter = () => {
  const location = useLocation();
  
  // Check URL fragment for session_id synchronously during render
  if (location.hash?.includes('session_id=')) {
    return <AuthCallback />;
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
      <Route path="/capabilities" element={<PublicLayout><Capabilities /></PublicLayout>} />
      <Route path="/loan-solutions" element={<PublicLayout><LoanSolutions /></PublicLayout>} />
      <Route path="/investment-tools" element={<PublicLayout><InvestmentTools /></PublicLayout>} />
      <Route path="/foreign-investor" element={<PublicLayout><ForeignInvestor /></PublicLayout>} />
      <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
      <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
      <Route path="/privacy" element={<PublicLayout><PrivacyPolicy /></PublicLayout>} />
      <Route path="/terms" element={<PublicLayout><TermsOfService /></PublicLayout>} />

      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/auth-callback" element={<AuthCallback />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute requireAdmin>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/leads"
        element={
          <ProtectedRoute requireAdmin>
            <AdminLeads />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute requireAdmin>
            <AdminSettings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/content"
        element={
          <ProtectedRoute requireAdmin>
            <AdminContent />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

function App() {
  return (
    <HelmetProvider>
      <div className="App min-h-screen flex flex-col bg-[#F8F9FA]">
        <BrowserRouter>
          <AuthProvider>
            <SiteProvider>
              <Analytics />
              <AppRouter />
              <Toaster position="top-right" richColors />
            </SiteProvider>
          </AuthProvider>
        </BrowserRouter>
      </div>
    </HelmetProvider>
  );
}

export default App;
