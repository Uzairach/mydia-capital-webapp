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
      { name: "Auto & Fleet Financing", href: "/loan-solutions" },
    ],
    advisory: [
      { name: "Our Capabilities", href: "/capabilities" },
      { name: "Investment Tools", href: "/investment-tools" },
      { name: "Foreign Investor Advisory", href: "/foreign-investor" },
    ],
    company: [
      { name: "About Us", href: "/about" },
      { name: "Contact Us", href: "/contact" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
    ],
  };

  return (
    <footer
      className="bg-[#00291b]"
      data-testid="main-footer"
    >
      {/* CTA Section */}
      <div className="border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <p className="section-label text-white/40 mb-4" style={{ fontSize: '0.65rem' }}>
                <span className="inline-block w-8 h-px bg-[#B8972F] mr-3"></span>
                Get Started
              </p>
              <h3 className="font-heading text-2xl lg:text-[2rem] text-white font-semibold leading-tight tracking-tight">
                Ready to discuss your<br className="hidden sm:block" /> financial objectives?
              </h3>
              <p className="text-white/50 mt-3 max-w-xl text-[15px] leading-relaxed">
                Our advisory team is prepared to provide structured guidance for your capital needs.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-10 py-4 bg-[#006341] text-white font-medium text-sm tracking-[0.03em] hover:bg-[#007a50] transition-all group whitespace-nowrap hover:shadow-[0_8px_24px_rgba(0,99,65,0.3)]"
              data-testid="footer-cta-btn"
            >
              Request Consultation
              <ArrowRight className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform" />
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
              <span className="font-heading text-[22px] font-bold tracking-tight text-white">
                {companyName}
              </span>
              <span className="block text-[9px] uppercase tracking-[0.3em] text-[#B8972F] font-semibold mt-0.5">
                Capital Advisory
              </span>
            </Link>
            <p className="mt-6 text-white/40 text-sm leading-relaxed max-w-xs">
              {footerText}
            </p>
            <div className="mt-8 space-y-3.5">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start text-white/50 text-sm hover:text-white/80 transition-colors group"
              >
                <MapPin className="h-4 w-4 mr-3 mt-0.5 flex-shrink-0 text-white/30 group-hover:text-[#B8972F]" />
                <span>{address}</span>
              </a>
              <a
                href={`tel:${phone.replace(/[^0-9]/g, '')}`}
                className="flex items-center text-white/50 text-sm hover:text-white/80 transition-colors group"
              >
                <Phone className="h-4 w-4 mr-3 flex-shrink-0 text-white/30 group-hover:text-[#B8972F]" />
                <span>{phone}</span>
              </a>
              <a
                href={`mailto:${email}`}
                className="flex items-center text-white/50 text-sm hover:text-white/80 transition-colors group"
              >
                <Mail className="h-4 w-4 mr-3 flex-shrink-0 text-white/30 group-hover:text-[#B8972F]" />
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
                    className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                  </a>
                )}
                {settings?.twitter_url && (
                  <a
                    href={settings.twitter_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all"
                    aria-label="Twitter"
                  >
                    <Twitter className="h-3.5 w-3.5" />
                  </a>
                )}
                {settings?.facebook_url && (
                  <a
                    href={settings.facebook_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Financing Solutions */}
          <div className="lg:col-span-3">
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70 mb-6 pb-3 border-b border-white/[0.06]">
              Financing Solutions
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/40 hover:text-white/80 text-sm transition-colors inline-block"
                    data-testid={`footer-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Advisory */}
          <div className="lg:col-span-2">
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70 mb-6 pb-3 border-b border-white/[0.06]">
              Advisory
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.advisory.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/40 hover:text-white/80 text-sm transition-colors inline-block"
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
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70 mb-6 pb-3 border-b border-white/[0.06]">
              Company
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/40 hover:text-white/80 text-sm transition-colors inline-block"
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

      {/* Disclaimer */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-white/25 text-xs leading-relaxed max-w-4xl">
            {disclaimer}
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-white/25 text-[11px] tracking-wide">
              {currentYear} {companyName}. All rights reserved.
            </p>
            <div className="flex items-center gap-5 text-[11px]">
              <Link to="/privacy" className="text-white/25 hover:text-white/50 transition-colors">
                Privacy
              </Link>
              <Link to="/terms" className="text-white/25 hover:text-white/50 transition-colors">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
