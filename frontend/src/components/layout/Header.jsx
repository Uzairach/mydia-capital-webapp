import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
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
          ? "bg-white/[0.98] backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.05)]"
          : "bg-white"
      }`}
      data-testid="main-header"
    >
      {/* Gold accent line */}
      <div className="h-[2px] bg-gradient-to-r from-[#006341] via-[#B8972F] to-[#006341]"></div>

      {/* Top utility bar */}
      <div className={`bg-[#00291b] text-white transition-all duration-300 ${scrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-auto opacity-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2">
            <div className="hidden sm:flex items-center gap-1">
              <span className="text-[11px] uppercase tracking-[0.15em] text-white/60 font-medium">
                Institutional Financial Advisory
              </span>
            </div>
            <div className="flex items-center gap-6 ml-auto">
              <a
                href={`tel:${phone.replace(/[^0-9]/g, '')}`}
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-[11px] tracking-wide"
              >
                <Phone className="h-3 w-3" />
                <span>{phone}</span>
              </a>
              <span className="text-white/20">|</span>
              <Link
                to="/admin/login"
                className="text-white/40 hover:text-white/70 transition-colors text-[11px] tracking-wide hidden sm:inline"
              >
                Client Portal
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[72px] lg:h-[80px]">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center group flex-shrink-0"
            data-testid="logo-link"
          >
            <div className="flex flex-col">
              <span className="font-heading text-[22px] sm:text-[26px] lg:text-[28px] font-bold tracking-[-0.02em] text-[#006341] group-hover:text-[#004d33] transition-colors leading-none">
                {companyName}
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-[#B8972F] font-semibold mt-0.5 hidden sm:block">
                Capital Advisory
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-center flex-1 mx-12">
            <div className="flex items-center gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-4 py-2 text-[13px] font-medium transition-all relative whitespace-nowrap tracking-[0.01em] ${
                    isActive(item.href)
                      ? "text-[#006341]"
                      : "text-gray-500 hover:text-[#006341]"
                  }`}
                  data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.name}
                  {isActive(item.href) && (
                    <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#006341]"></span>
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center flex-shrink-0">
            <Link to="/contact">
              <Button
                className="bg-[#006341] hover:bg-[#004d33] text-white px-8 py-3 rounded-none font-medium text-[13px] tracking-[0.04em] uppercase transition-all hover:shadow-[0_4px_16px_rgba(0,99,65,0.3)]"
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
            className="lg:hidden mobile-menu border-t border-gray-100 py-3 bg-white"
            data-testid="mobile-menu"
          >
            <div className="flex flex-col">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-4 py-3.5 text-[15px] font-medium border-l-2 transition-all ${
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
                    className="w-full bg-[#006341] hover:bg-[#004d33] text-white py-3.5 rounded-none font-medium text-sm tracking-wide"
                    data-testid="mobile-contact-btn"
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>
              <div className="px-4 pt-3 pb-1">
                <Link
                  to="/admin/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs text-gray-400 hover:text-[#006341] transition-colors"
                >
                  Client Portal
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Bottom border */}
      <div className={`h-px transition-all duration-300 ${scrolled ? 'bg-transparent' : 'bg-gray-200'}`}></div>
    </header>
  );
};

export default Header;
