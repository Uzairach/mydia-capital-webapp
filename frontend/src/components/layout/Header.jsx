import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSite } from "@/context/SiteContext";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { settings } = useSite();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Capabilities", href: "/capabilities" },
    { name: "Loan Solutions", href: "/loan-solutions" },
    { name: "Investment Tools", href: "/investment-tools" },
    { name: "Foreign Investor", href: "/foreign-investor" },
    { name: "About", href: "/about" },
  ];

  const isActive = (href) => location.pathname === href;

  const companyName = settings?.company_name || "Mydia Capital";
  const phone = settings?.phone || "(000) 000-0000";

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white/98 backdrop-blur-sm shadow-sm border-b border-gray-100" 
          : "bg-white border-b border-gray-200"
      }`}
      data-testid="main-header"
    >
      {/* Top bar - contact info */}
      <div className={`bg-[#006341] text-white transition-all duration-300 ${scrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-auto opacity-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2 text-xs">
            <div className="hidden sm:flex items-center gap-6">
              <span className="text-white/80">Institutional Financial Advisory</span>
            </div>
            <div className="flex items-center gap-4 ml-auto">
              <a href={`tel:${phone.replace(/[^0-9]/g, '')}`} className="flex items-center gap-2 text-white/90 hover:text-white transition-colors">
                <Phone className="h-3 w-3" />
                <span>{phone}</span>
              </a>
              <Link 
                to="/admin/login" 
                className="text-white/60 hover:text-white/90 transition-colors hidden sm:inline"
              >
                Admin
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center group flex-shrink-0"
            data-testid="logo-link"
          >
            <span className="font-heading text-xl sm:text-2xl lg:text-[1.75rem] font-semibold tracking-tight text-[#006341] group-hover:text-[#004d33] transition-colors">
              {companyName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-center flex-1 mx-8">
            <div className="flex items-center space-x-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-4 py-2 text-sm font-medium transition-all relative whitespace-nowrap ${
                    isActive(item.href)
                      ? "text-[#006341]"
                      : "text-gray-600 hover:text-[#006341]"
                  }`}
                  data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.name}
                  {isActive(item.href) && (
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#006341]"></span>
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center flex-shrink-0">
            <Link to="/contact">
              <Button 
                className="bg-[#006341] hover:bg-[#004d33] text-white px-6 lg:px-8 py-2.5 rounded-none font-medium text-sm tracking-wide transition-all hover:shadow-lg"
                data-testid="header-contact-btn"
              >
                Contact Us
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 -mr-2 text-gray-600 hover:text-gray-900 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="mobile-menu-toggle"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div 
            className="lg:hidden mobile-menu border-t border-gray-100 py-4 bg-white"
            data-testid="mobile-menu"
          >
            <div className="flex flex-col">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-4 py-3.5 text-base font-medium border-l-2 transition-all ${
                    isActive(item.href)
                      ? "text-[#006341] bg-[#006341]/5 border-[#006341]"
                      : "text-gray-600 hover:text-[#006341] hover:bg-gray-50 border-transparent"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`mobile-nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-4 pt-4 mt-2 border-t border-gray-100">
                <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                  <Button 
                    className="w-full bg-[#006341] hover:bg-[#004d33] text-white py-3.5 rounded-none font-medium"
                    data-testid="mobile-contact-btn"
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>
              <div className="px-4 pt-3">
                <Link 
                  to="/admin/login" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm text-gray-500 hover:text-[#006341] transition-colors"
                >
                  Admin Login →
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
