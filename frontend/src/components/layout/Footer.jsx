import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { name: "Business Loans", href: "/loan-solutions" },
      { name: "Commercial Loans", href: "/loan-solutions" },
      { name: "Personal Loans", href: "/loan-solutions" },
      { name: "Real Estate Loans", href: "/loan-solutions" },
      { name: "Auto Financing", href: "/loan-solutions" },
    ],
    company: [
      { name: "About Us", href: "/about" },
      { name: "Capabilities", href: "/capabilities" },
      { name: "Foreign Investor Advisory", href: "/foreign-investor" },
      { name: "Contact", href: "/contact" },
    ],
    tools: [
      { name: "Loan Calculator", href: "/investment-tools" },
      { name: "Affordability Calculator", href: "/investment-tools" },
      { name: "Planning Tools", href: "/investment-tools" },
    ],
  };

  return (
    <footer 
      className="bg-[#006341] text-white"
      data-testid="main-footer"
    >
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block" data-testid="footer-logo">
              <span className="font-heading text-2xl font-semibold tracking-tight text-white">
                Mydia Capital
              </span>
            </Link>
            <p className="mt-4 text-gray-200 text-sm leading-relaxed max-w-sm">
              Institutional-grade financial advisory and capital solutions. 
              We provide structured guidance for businesses and individuals 
              seeking clarity in their financial decisions.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center text-gray-200 text-sm">
                <MapPin className="h-4 w-4 mr-3 flex-shrink-0" />
                <span>Houston, Texas, USA</span>
              </div>
              <div className="flex items-center text-gray-200 text-sm">
                <Phone className="h-4 w-4 mr-3 flex-shrink-0" />
                <span>(000) 000-0000</span>
              </div>
              <div className="flex items-center text-gray-200 text-sm">
                <Mail className="h-4 w-4 mr-3 flex-shrink-0" />
                <span>info@mydiacapital.com</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Loan Solutions
            </h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-200 hover:text-white text-sm transition-colors"
                    data-testid={`footer-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-200 hover:text-white text-sm transition-colors"
                    data-testid={`footer-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Planning Tools
            </h3>
            <ul className="space-y-3">
              {footerLinks.tools.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-200 hover:text-white text-sm transition-colors"
                    data-testid={`footer-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-300 text-xs">
              © {currentYear} Mydia Capital. All rights reserved.
            </p>
            <p className="text-gray-300 text-xs max-w-xl text-center md:text-right">
              Mydia Capital is not a law firm and does not provide legal advice. 
              Legal matters should be handled by licensed legal professionals.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
