import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SEO, { SEO_CONFIG } from "@/components/SEO";
import { 
  Globe,
  Building,
  FileText,
  Users,
  CheckCircle2,
  ArrowRight,
  Shield,
  Briefcase,
  Scale,
  AlertTriangle
} from "lucide-react";

const ForeignInvestor = () => {
  const services = [
    {
      icon: Building,
      title: "Business Identification",
      description: "We help identify suitable business opportunities and investment structures aligned with your objectives and risk tolerance."
    },
    {
      icon: FileText,
      title: "Investment Guidance",
      description: "Structured guidance on investment frameworks, market dynamics, and strategic considerations for cross-border capital deployment."
    },
    {
      icon: Users,
      title: "Decision Support",
      description: "Analytical frameworks and scenario modeling to support informed investment decisions across international markets."
    },
    {
      icon: Scale,
      title: "Professional Referrals",
      description: "Connection with licensed attorneys, CPAs, and regulatory specialists for legal, tax, and compliance matters."
    }
  ];

  const regions = [
    {
      name: "United States",
      flag: "🇺🇸",
      description: "Guidance for international investors exploring U.S. market opportunities across multiple sectors and investment types.",
      highlights: [
        "Real estate investment structures",
        "Business acquisition guidance",
        "Market entry strategies",
        "Regulatory awareness"
      ]
    },
    {
      name: "Pakistan",
      flag: "🇵🇰",
      description: "Advisory support for investors interested in Pakistan's growing economy and diverse investment landscape.",
      highlights: [
        "Emerging market opportunities",
        "Sector-specific guidance",
        "Cross-border considerations",
        "Local market insights"
      ]
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Initial Assessment",
      description: "We review your investment objectives, risk parameters, and timeline to understand your goals."
    },
    {
      step: "02",
      title: "Market Analysis",
      description: "Research and analysis of relevant market opportunities that align with your investment criteria."
    },
    {
      step: "03",
      title: "Structure Development",
      description: "Development of potential investment structures with consideration of cross-border implications."
    },
    {
      step: "04",
      title: "Professional Coordination",
      description: "Introduction to licensed professionals for legal, tax, and regulatory requirements."
    }
  ];

  return (
    <div data-testid="foreign-investor-page">
      <SEO {...SEO_CONFIG.foreignInvestor} />
      {/* Hero Section */}
      <section 
        className="relative py-24 lg:py-32 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1616330938331-e37839eab781?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxmaW5hbmNpYWwlMjBkaXN0cmljdCUyMGFyY2hpdGVjdHVyZXxlbnwwfHx8fDE3NzU3MjA2NDd8MA&ixlib=rb-4.1.0&q=85')`
        }}
        data-testid="foreign-investor-hero"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-300 font-semibold mb-4">
              International Advisory
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-medium text-white tracking-tight mb-6">
              Foreign Investor Advisory
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Strategic guidance for international investors navigating cross-border 
              opportunities in the United States and Pakistan markets.
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white" data-testid="services-overview">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-semibold mb-4">
              Advisory Services
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-medium text-gray-900 tracking-tight">
              Structured International Guidance
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200">
            {services.map((service, idx) => (
              <div 
                key={idx}
                className="bg-white p-8 flex flex-col"
                data-testid={`foreign-service-${idx}`}
              >
                <service.icon className="h-10 w-10 text-[#006341] mb-6" strokeWidth={1.5} />
                <h3 className="font-heading text-xl font-medium text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Markets */}
      <section className="py-20 bg-[#F3F4F6]" data-testid="markets-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-semibold mb-4">
              Markets
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-medium text-gray-900 tracking-tight">
              Geographic Focus
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {regions.map((region, idx) => (
              <div 
                key={idx}
                className="bg-white border border-gray-200 p-8 lg:p-12"
                data-testid={`region-${region.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="flex items-center mb-6">
                  <span className="text-4xl mr-4">{region.flag}</span>
                  <h3 className="font-heading text-2xl font-medium text-gray-900">
                    {region.name}
                  </h3>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {region.description}
                </p>
                <ul className="space-y-3">
                  {region.highlights.map((highlight, hidx) => (
                    <li key={hidx} className="flex items-center text-sm text-gray-600">
                      <CheckCircle2 className="h-4 w-4 text-[#006341] mr-3 flex-shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white border-y border-gray-200" data-testid="foreign-process">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-semibold mb-4">
                Our Process
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-medium text-gray-900 tracking-tight mb-6">
                Advisory Framework
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Our structured approach ensures thorough analysis and appropriate professional 
                coordination for international investment activities.
              </p>
              <div className="space-y-8">
                {processSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start">
                    <div className="w-12 h-12 border border-[#006341] flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="font-heading text-lg text-[#006341]">{step.step}</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 mb-1">{step.title}</h3>
                      <p className="text-sm text-gray-600">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div 
              className="aspect-square bg-cover bg-center hidden lg:block"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1585377411866-9a36320135d0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBkaXN0cmljdCUyMGFyY2hpdGVjdHVyZXxlbnwwfHx8fDE3NzU3MjA2NDd8MA&ixlib=rb-4.1.0&q=85')`
              }}
            ></div>
          </div>
        </div>
      </section>

      {/* Important Disclaimer */}
      <section className="py-16 bg-[#F3F4F6]" data-testid="disclaimer-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white border border-gray-200 p-8">
              <div className="flex items-start">
                <AlertTriangle className="h-6 w-6 text-[#D4AF37] mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-heading text-xl font-medium text-gray-900 mb-3">
                    Important Notice
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    <strong>Mydia Capital is not a law firm and does not provide legal advice.</strong> 
                    Legal matters, where applicable, should be reviewed by licensed legal professionals.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Our advisory services focus on investment structure guidance, market analysis, and 
                    strategic planning. For immigration, regulatory compliance, tax, and legal matters, 
                    we coordinate with and refer clients to appropriately licensed professionals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#006341]" data-testid="foreign-investor-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Globe className="h-12 w-12 text-white mx-auto mb-6" strokeWidth={1.5} />
          <h2 className="font-heading text-3xl sm:text-4xl font-medium text-white tracking-tight mb-6">
            Exploring International Opportunities?
          </h2>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto mb-10">
            Our team is prepared to discuss your international investment objectives 
            and provide structured guidance for your cross-border considerations.
          </p>
          <Link to="/contact">
            <Button 
              className="bg-white text-[#006341] hover:bg-gray-100 px-10 py-6 text-base rounded-sm font-medium"
              data-testid="foreign-investor-consultation-btn"
            >
              Request Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ForeignInvestor;
