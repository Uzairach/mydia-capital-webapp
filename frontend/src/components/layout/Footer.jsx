import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Linkedin, Twitter, Facebook, ArrowRight } from "lucide-react";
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
      { name: "Fleet Financing", href: "/loan-solutions" },
    ],
    company: [
      { name: "About Us", href: "/about" },
      { name: "Our Capabilities", href: "/capabilities" },
      { name: "Foreign Investor Advisory", href: "/foreign-investor" },
      { name: "Investment Tools", href: "/investment-tools" },
      { name: "Contact Us", href: "/contact" },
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
      {/* CTA Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h3 className="font-heading text-2xl lg:text-3xl text-white font-medium">
                Ready to discuss your financial objectives?
              </h3>
              <p className="text-white/70 mt-2 max-w-xl">
                Our advisory team is prepared to provide structured guidance for your capital needs.
              </p>
            </div>
            <Link 
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#006341] font-medium hover:bg-gray-100 transition-colors group whitespace-nowrap"
            >
              Request Consultation
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block" data-testid="footer-logo">
              <span className="font-heading text-2xl font-semibold tracking-tight text-white">
                {companyName}
              </span>
            </Link>
            <p className="mt-6 text-white/60 text-sm leading-relaxed max-w-xs">
              {footerText}
            </p>
            <div className="mt-8 space-y-3">
              <a 
                href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start text-white/70 text-sm hover:text-white transition-colors group"
              >
                <MapPin className="h-4 w-4 mr-3 mt-0.5 flex-shrink-0 text-white/50 group-hover:text-white" />
                <span>{address}</span>
              </a>
              <a 
                href={`tel:${phone.replace(/[^0-9]/g, '')}`}
                className="flex items-center text-white/70 text-sm hover:text-white transition-colors group"
              >
                <Phone className="h-4 w-4 mr-3 flex-shrink-0 text-white/50 group-hover:text-white" />
                <span>{phone}</span>
              </a>
              <a 
                href={`mailto:${email}`}
                className="flex items-center text-white/70 text-sm hover:text-white transition-colors group"
              >
                <Mail className="h-4 w-4 mr-3 flex-shrink-0 text-white/50 group-hover:text-white" />
                <span>{email}</span>
              </a>
            </div>

            {/* Social Links */}
            {(settings?.linkedin_url || settings?.twitter_url || settings?.facebook_url) && (
              <div className="mt-8 flex gap-3">
                {settings?.linkedin_url && (
                  <a
                    href={settings.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 hover:bg-white/10 transition-all"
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
                    className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 hover:bg-white/10 transition-all"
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
                    className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 hover:bg-white/10 transition-all"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white mb-6">
              Financing Solutions
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors inline-block"
                    data-testid={`footer-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors inline-block"
                    data-testid={`footer-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white mb-6">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors inline-block"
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
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left">
              <p className="text-white/40 text-xs">
                © {currentYear} {companyName}. All rights reserved.
              </p>
              <div className="flex items-center gap-4 text-xs">
                <Link to="/privacy" className="text-white/40 hover:text-white/70 transition-colors">
                  Privacy
                </Link>
                <span className="text-white/20">|</span>
                <Link to="/terms" className="text-white/40 hover:text-white/70 transition-colors">
                  Terms
                </Link>
              </div>
            </div>
            <p className="text-white/40 text-xs max-w-xl text-center lg:text-right leading-relaxed">
              {disclaimer}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
