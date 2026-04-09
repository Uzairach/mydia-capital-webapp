import { useSite } from "@/context/SiteContext";
import { Link } from "react-router-dom";
import SEO, { SEO_CONFIG } from "@/components/SEO";
import { FileText, Shield, Scale, Mail, MapPin, Phone } from "lucide-react";

const PrivacyPolicy = () => {
  const { settings } = useSite();
  const companyName = settings?.company_name || "Mydia Capital";
  const email = settings?.email || "info@mydiacapital.com";
  const address = settings?.address || "Houston, Texas, USA";
  const phone = settings?.phone || "(000) 000-0000";

  return (
    <div data-testid="privacy-policy-page">
      <SEO {...SEO_CONFIG.privacy} />
      {/* Hero Section */}
      <section className="py-16 lg:py-20 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-[#006341]/10 flex items-center justify-center">
              <Shield className="h-6 w-6 text-[#006341]" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-[#006341] font-semibold">Legal</p>
              <h1 className="font-heading text-3xl sm:text-4xl font-medium text-gray-900 tracking-tight">
                Privacy Policy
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
              
              <h2 className="font-heading text-xl font-medium text-gray-900 mt-0 mb-4">Introduction</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {companyName} ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy 
                explains how we collect, use, disclose, and safeguard your information when you visit our website 
                or use our services. Please read this policy carefully. By accessing or using our services, you 
                agree to the terms of this Privacy Policy.
              </p>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Information We Collect</h2>
              
              <h3 className="font-heading text-lg font-medium text-gray-900 mt-6 mb-3">Personal Information</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                We may collect personal information that you voluntarily provide when you:
              </p>
              <ul className="text-gray-600 space-y-2 mb-6 list-disc list-inside">
                <li>Submit a contact form or inquiry</li>
                <li>Request information about our services</li>
                <li>Subscribe to our communications</li>
                <li>Engage with our advisory services</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mb-6">
                This information may include your name, email address, phone number, mailing address, 
                and any other information you choose to provide.
              </p>

              <h3 className="font-heading text-lg font-medium text-gray-900 mt-6 mb-3">Automatically Collected Information</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                When you visit our website, we may automatically collect certain information about your device, 
                including your IP address, browser type, operating system, referring URLs, and information 
                about how you interact with our website. This information is collected using cookies and 
                similar technologies.
              </p>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">How We Use Your Information</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We use the information we collect to:
              </p>
              <ul className="text-gray-600 space-y-2 mb-6 list-disc list-inside">
                <li>Respond to your inquiries and provide requested services</li>
                <li>Communicate with you about our services and updates</li>
                <li>Improve our website and service offerings</li>
                <li>Comply with legal obligations and protect our rights</li>
                <li>Analyze usage patterns to enhance user experience</li>
              </ul>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Information Sharing</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We do not sell, trade, or rent your personal information to third parties. We may share your 
                information in the following circumstances:
              </p>
              <ul className="text-gray-600 space-y-2 mb-6 list-disc list-inside">
                <li><strong>Service Providers:</strong> With trusted third parties who assist us in operating our website and services</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our legal rights</li>
                <li><strong>Professional Referrals:</strong> With licensed professionals when requested and authorized by you</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              </ul>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Data Security</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                We implement appropriate technical and organizational measures to protect your personal information 
                against unauthorized access, alteration, disclosure, or destruction. However, no method of 
                transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee 
                absolute security.
              </p>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Your Rights</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Depending on your location, you may have certain rights regarding your personal information, including:
              </p>
              <ul className="text-gray-600 space-y-2 mb-6 list-disc list-inside">
                <li>The right to access your personal information</li>
                <li>The right to correct inaccurate information</li>
                <li>The right to request deletion of your information</li>
                <li>The right to opt-out of marketing communications</li>
              </ul>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Cookies</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our website uses cookies and similar tracking technologies to enhance your browsing experience. 
                You can control cookie settings through your browser preferences. Disabling cookies may affect 
                certain features of our website.
              </p>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Third-Party Links</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our website may contain links to third-party websites. We are not responsible for the privacy 
                practices or content of these external sites. We encourage you to review the privacy policies 
                of any third-party sites you visit.
              </p>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Children's Privacy</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our services are not directed to individuals under 18 years of age. We do not knowingly collect 
                personal information from children. If you believe we have collected information from a child, 
                please contact us immediately.
              </p>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Changes to This Policy</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting 
                the new Privacy Policy on this page and updating the "Last Updated" date. Your continued use of 
                our services after any changes constitutes acceptance of the updated policy.
              </p>

              <h2 className="font-heading text-xl font-medium text-gray-900 mt-8 mb-4">Contact Us</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you have questions about this Privacy Policy or our privacy practices, please contact us:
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
            <Link to="/terms" className="text-[#006341] hover:underline text-sm font-medium">
              View Terms of Service →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
