import { Helmet } from "react-helmet-async";

const SEO = ({ 
  title, 
  description, 
  keywords,
  canonical,
  type = "website"
}) => {
  const siteName = "Mydia Capital";
  const defaultDescription = "Institutional-grade financial advisory and capital solutions. Structured lending, investment planning, and cross-border advisory services.";
  
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} | Institutional Financial Advisory`;
  const metaDescription = description || defaultDescription;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={metaDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:site_name" content={siteName} />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={metaDescription} />
      
      {/* Canonical URL */}
      {canonical && <link rel="canonical" href={canonical} />}
      
      {/* Additional Meta */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="author" content={siteName} />
    </Helmet>
  );
};

export default SEO;

// SEO configurations for all pages
export const SEO_CONFIG = {
  home: {
    title: "Institutional Financial Advisory",
    description: "Mydia Capital provides institutional-grade financial advisory and capital solutions. Structured lending, investment planning, and cross-border advisory for high net-worth individuals and enterprises.",
    keywords: "financial advisory, capital solutions, business loans, investment planning, wealth management, institutional finance"
  },
  capabilities: {
    title: "Our Capabilities",
    description: "Comprehensive financial advisory services including structured lending advisory, capital strategy, financial planning support, and cross-border investment guidance.",
    keywords: "financial services, lending advisory, capital strategy, financial planning, investment guidance"
  },
  loanSolutions: {
    title: "Loan Solutions",
    description: "Structured capital solutions including business loans, commercial loans, personal loans, real estate financing, auto loans, and fleet financing.",
    keywords: "business loans, commercial loans, personal loans, real estate loans, auto financing, fleet financing"
  },
  investmentTools: {
    title: "Investment Planning Tools",
    description: "Professional financial calculators and planning tools. Loan calculator, affordability calculator, and savings planning tool for informed decision-making.",
    keywords: "loan calculator, affordability calculator, financial planning tools, payment calculator"
  },
  foreignInvestor: {
    title: "Foreign Investor Advisory",
    description: "Strategic guidance for international investors navigating opportunities in the United States and Pakistan markets. Cross-border investment advisory services.",
    keywords: "foreign investor, international investment, USA investment, Pakistan investment, cross-border advisory"
  },
  about: {
    title: "About Us",
    description: "Mydia Capital provides institutional-grade financial advisory with personalized attention. Learn about our disciplined approach and client-centered philosophy.",
    keywords: "about mydia capital, financial advisory firm, investment advisory, wealth management"
  },
  contact: {
    title: "Contact Us",
    description: "Get in touch with Mydia Capital for personalized financial advisory services. Schedule a consultation to discuss your financial objectives.",
    keywords: "contact mydia capital, financial consultation, advisory services, schedule consultation"
  },
  privacy: {
    title: "Privacy Policy",
    description: "Mydia Capital Privacy Policy. Learn how we collect, use, and protect your personal information.",
    keywords: "privacy policy, data protection, personal information"
  },
  terms: {
    title: "Terms of Service",
    description: "Mydia Capital Terms of Service. Read our terms and conditions for using our financial advisory services.",
    keywords: "terms of service, terms and conditions, legal terms"
  }
};
