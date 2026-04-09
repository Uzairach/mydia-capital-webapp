import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";

// Layout
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Pages
import Home from "@/pages/Home";
import Capabilities from "@/pages/Capabilities";
import LoanSolutions from "@/pages/LoanSolutions";
import InvestmentTools from "@/pages/InvestmentTools";
import ForeignInvestor from "@/pages/ForeignInvestor";
import About from "@/pages/About";
import Contact from "@/pages/Contact";

function App() {
  return (
    <div className="App min-h-screen flex flex-col bg-[#F3F4F6]">
      <BrowserRouter>
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/capabilities" element={<Capabilities />} />
            <Route path="/loan-solutions" element={<LoanSolutions />} />
            <Route path="/investment-tools" element={<InvestmentTools />} />
            <Route path="/foreign-investor" element={<ForeignInvestor />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <Toaster position="top-right" />
      </BrowserRouter>
    </div>
  );
}

export default App;
