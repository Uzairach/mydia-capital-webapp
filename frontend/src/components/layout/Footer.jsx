import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Linkedin, Twitter, Facebook } from "lucide-react";
import { useSite } from "@/context/SiteContext";

const Footer = () => {
  const { settings, content } = useSite();
  const currentYear = new Date().getFullYear();

  const companyName = settings?.company_name || "Mydia Capital";
  const phone = settings?.phone || "(000) 000-0000";
  const email = settings?.email || "info@mydiacapital.com";
  const address = settings?.address || "Houston, Texas, USA";
  const footerText = settings?.footer_text || "Institutional-grade financial advisory and capital solutions.";
  const disclaimer = settings?.legal_disclaimer || content?.disclaimer_text || "Mydia Capital is not a law firm and does not provide legal advice. Legal matters should be handled by licensed legal professionals.";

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
    legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
    ],
  };

  return (
    <footer 
      className="bg-[#006341]"
      data-testid="main-footer"
    >
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block" data-testid="footer-logo">
              <span className="font-heading text-2xl font-semibold tracking-tight text-white">
                {companyName}
              </span>
            </Link>
            <p className="mt-6 text-white/70 text-sm leading-relaxed max-w-sm">
              {footerText}
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-center text-white/80 text-sm">
                <MapPin className="h-4 w-4 mr-4 flex-shrink-0 text-white/60" />
                <span>{address}</span>
              </div>
              <div className="flex items-center text-white/80 text-sm">
                <Phone className="h-4 w-4 mr-4 flex-shrink-0 text-white/60" />
                <span>{phone}</span>
              </div>
              <div className="flex items-center text-white/80 text-sm">
                <Mail className="h-4 w-4 mr-4 flex-shrink-0 text-white/60" />
                <span>{email}</span>
              </div>
            </div>

            {/* Social Links */}
            {(settings?.linkedin_url || settings?.twitter_url || settings?.facebook_url) && (
              <div className="mt-8 flex gap-4">
                {settings?.linkedin_url && (
                  <a
                    href={settings.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
                {settings?.twitter_url && (
                  <a
                    href={settings.twitter_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors"
                    aria-label="Twitter"
                  >
                    <Twitter className="h-4 w-4" />
                  </a>
                )}
                {settings?.facebook_url && (
                  <a
                    href={settings.facebook_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90 mb-6">
              Loan Solutions
            </h3>
            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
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
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90 mb-6">
              Company
            </h3>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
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
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90 mb-6">
              Planning Tools
            </h3>
            <ul className="space-y-4">
              {footerLinks.tools.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                    data-testid={`footer-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            
            {/* Legal Links */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90 mb-4">
                Legal
              </h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-white/60 hover:text-white text-sm transition-colors"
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
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
            <div className="flex items-center gap-6">
              <p className="text-white/50 text-xs">
                © {currentYear} {companyName}. All rights reserved.
              </p>
              <div className="hidden sm:flex items-center gap-4 text-xs">
                <Link to="/privacy" className="text-white/50 hover:text-white/80 transition-colors">
                  Privacy
                </Link>
                <span className="text-white/30">|</span>
                <Link to="/terms" className="text-white/50 hover:text-white/80 transition-colors">
                  Terms
                </Link>
              </div>
            </div>
            <p className="text-white/50 text-xs max-w-2xl text-center lg:text-right leading-relaxed">
              {disclaimer}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
