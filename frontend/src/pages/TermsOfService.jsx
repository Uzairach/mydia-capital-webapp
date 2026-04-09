import { useSite } from "@/context/SiteContext";
import { Link } from "react-router-dom";
import SEO, { SEO_CONFIG } from "@/components/SEO";
import { FileText, Scale, Mail, MapPin, Phone } from "lucide-react";

const TermsOfService = () => {
  const { settings } = useSite();
  const companyName = settings?.company_name || "Mydia Capital";
  const email = settings?.email || "info@mydiacapital.com";
  const address = settings?.address || "Houston, Texas, USA";
  const phone = settings?.phone || "(000) 000-0000";

  return (
    <div data-testid="terms-of-service-page">
      <SEO {...SEO_CONFIG.terms} />
      {/* Hero Section */}
      <section className="py-16 lg:py-20 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-[#006341]/10 flex items-center justify-center">
              <Scale className="h-6 w-6 text-[#006341]" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-[#006341] font-semibold">Legal</p>
              <h1 className="font-heading text-3xl sm:text-4xl font-medium text-gray-900 tracking-tight">
                Terms of Service
              </h1>
            </div>
          </div>
          <p className="text-gray-500 text-sm">
            Last Updated: January 1, 2025
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-[#FAFAFA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-gray-200 p-8 lg:p-12">
            <div className="prose prose-gray max-w-none">
              
              <h2 className="font-heading text-xl font-medium text-gray-900 mt-0 mb-4">Agreement to Terms</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                By accessing or using the website and services of {companyName} ("we," "our," or "us"), you 
                agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, 
                please do not use our services. We reserve the right to modify these Terms at any time, and 
                such modifications will be effective immediately upon posting.
              </p>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Description of Services</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {companyName} provides financial advisory services, including but not limited to structured 
                lending advisory, capital strategy, financial planning support, and cross-border investment 
                guidance. Our services are advisory in nature and are designed to provide guidance and 
                information to help you make informed financial decisions.
              </p>

              <div className="bg-amber-50 border border-amber-200 p-6 my-6">
                <h3 className="font-heading text-lg font-medium text-amber-900 mt-0 mb-3">Important Notice</h3>
                <p className="text-amber-800 text-sm leading-relaxed mb-0">
                  <strong>{companyName} is not a law firm and does not provide legal advice.</strong> Legal matters, 
                  including but not limited to regulatory compliance, immigration matters, contract review, and 
                  legal documentation, should be handled by licensed legal professionals. We may refer you to 
                  appropriate licensed professionals when needed.
                </p>
              </div>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">User Responsibilities</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                By using our services, you agree to:
              </p>
              <ul className="text-gray-600 space-y-2 mb-6 list-disc list-inside">
                <li>Provide accurate and complete information when requested</li>
                <li>Use our services only for lawful purposes</li>
                <li>Not misrepresent your identity or affiliation</li>
                <li>Not interfere with the proper functioning of our website</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Review and verify any information provided before making financial decisions</li>
              </ul>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">No Guarantees</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                While we strive to provide accurate and helpful guidance, we cannot guarantee:
              </p>
              <ul className="text-gray-600 space-y-2 mb-6 list-disc list-inside">
                <li>Loan approval or specific financing terms</li>
                <li>Investment returns or financial outcomes</li>
                <li>Approval of any application submitted through third parties</li>
                <li>The accuracy of any rates, terms, or conditions quoted by lenders</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mb-6">
                All financial decisions involve risk, and past performance is not indicative of future results. 
                You should independently verify all information and consult with appropriate professionals 
                before making financial decisions.
              </p>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Intellectual Property</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                All content on our website, including text, graphics, logos, images, and software, is the 
                property of {companyName} or our content suppliers and is protected by intellectual property 
                laws. You may not reproduce, distribute, modify, or create derivative works from any content 
                without our express written permission.
              </p>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Limitation of Liability</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                To the fullest extent permitted by law, {companyName}, its officers, directors, employees, 
                and agents shall not be liable for any indirect, incidental, special, consequential, or 
                punitive damages arising from your use of our services, including but not limited to loss 
                of profits, data, or other intangible losses. Our total liability for any claim arising 
                from these Terms shall not exceed the amount you paid us, if any, for the services at issue.
              </p>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Indemnification</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                You agree to indemnify, defend, and hold harmless {companyName} and its officers, directors, 
                employees, agents, and affiliates from any claims, damages, losses, liabilities, and expenses 
                (including reasonable attorneys' fees) arising from your use of our services, violation of 
                these Terms, or infringement of any rights of another party.
              </p>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Third-Party Services</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our services may involve referrals to or interactions with third-party service providers, 
                including lenders, attorneys, accountants, and other professionals. We are not responsible 
                for the acts or omissions of any third parties, and your interactions with them are governed 
                by their respective terms and policies.
              </p>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Governing Law</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                These Terms shall be governed by and construed in accordance with the laws of the State of 
                Texas, United States, without regard to its conflict of law provisions. Any disputes arising 
                from these Terms shall be resolved in the state or federal courts located in Harris County, Texas.
              </p>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Severability</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                If any provision of these Terms is found to be unenforceable or invalid, that provision shall 
                be limited or eliminated to the minimum extent necessary, and the remaining provisions shall 
                remain in full force and effect.
              </p>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Entire Agreement</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                These Terms, together with our Privacy Policy, constitute the entire agreement between you 
                and {companyName} regarding your use of our services and supersede any prior agreements.
              </p>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Contact Information</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                For questions about these Terms of Service, please contact us:
              </p>
              <div className="bg-gray-50 border border-gray-200 p-6 mt-4">
                <p className="font-medium text-gray-900 mb-4">{companyName}</p>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-[#006341]" />
                    <span>{address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#006341]" />
                    <span>{email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#006341]" />
                    <span>{phone}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <div className="mt-8 text-center">
            <Link to="/privacy" className="text-[#006341] hover:underline text-sm font-medium">
              View Privacy Policy →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService;
