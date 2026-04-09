import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSite } from "@/context/SiteContext";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { settings } = useSite();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white shadow-md border-b border-gray-100" 
          : "bg-white border-b border-gray-200"
      }`}
      data-testid="main-header"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 lg:h-24">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center group"
            data-testid="logo-link"
          >
            <span className="font-heading text-2xl lg:text-3xl font-semibold tracking-tight text-[#006341] group-hover:text-[#004d33] transition-colors">
              {companyName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-5 py-2 text-sm font-medium transition-all relative ${
                  isActive(item.href)
                    ? "text-[#006341]"
                    : "text-gray-600 hover:text-[#006341]"
                }`}
                data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {item.name}
                {isActive(item.href) && (
                  <span className="absolute bottom-0 left-5 right-5 h-0.5 bg-[#006341]"></span>
                )}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link to="/contact">
              <Button 
                className="bg-[#006341] hover:bg-[#004d33] text-white px-8 py-3 rounded-none font-medium text-sm tracking-wide transition-all hover:shadow-lg"
                data-testid="header-contact-btn"
              >
                Contact Us
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 -mr-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div 
            className="lg:hidden mobile-menu border-t border-gray-200 py-6 bg-white"
            data-testid="mobile-menu"
          >
            <div className="flex flex-col space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-4 py-4 text-base font-medium border-l-2 transition-all ${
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
              <div className="px-4 pt-6">
                <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                  <Button 
                    className="w-full bg-[#006341] hover:bg-[#004d33] text-white py-4 rounded-none font-medium"
                    data-testid="mobile-contact-btn"
                  >
                    Contact Us
                  </Button>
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
