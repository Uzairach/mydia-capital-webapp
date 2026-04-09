import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useSite } from "@/context/SiteContext";
import SEO, { SEO_CONFIG } from "@/components/SEO";
import { 
  Building2, 
  TrendingUp, 
  Globe, 
  Calculator, 
  Shield, 
  Users,
  ArrowRight,
  CheckCircle2,
  Briefcase,
  Home as HomeIcon,
  Car,
  Landmark,
  ChevronRight
} from "lucide-react";

const Home = () => {
  const { content, settings, loading } = useSite();

  const capabilities = [
    {
      icon: Building2,
      title: "Structured Lending Advisory",
      description: "Strategic guidance on capital acquisition tailored to your business objectives and financial position."
    },
    {
      icon: TrendingUp,
      title: "Capital Strategy",
      description: "Comprehensive capital planning that aligns with your growth trajectory and risk tolerance."
    },
    {
      icon: Globe,
      title: "Cross-Border Advisory",
      description: "Expert guidance for international investors navigating U.S. and Pakistan markets."
    },
    {
      icon: Calculator,
      title: "Financial Planning",
      description: "Decision-support tools and analysis to inform your financial strategy."
    }
  ];

  const loanServices = [
    { icon: Briefcase, name: "Business Loans", description: "Capital solutions for enterprise growth and operations" },
    { icon: Landmark, name: "Commercial Loans", description: "Commercial real estate and property financing" },
    { icon: HomeIcon, name: "Real Estate Loans", description: "Residential and investment property financing" },
    { icon: Car, name: "Auto & Fleet", description: "Vehicle and fleet financing solutions" }
  ];

  const processSteps = [
    { step: "01", title: "Initial Consultation", description: "Comprehensive review of your financial objectives and current position." },
    { step: "02", title: "Strategic Analysis", description: "Tailored recommendations based on your unique circumstances." },
    { step: "03", title: "Solution Design", description: "Financing options that align with your goals and timeline." },
    { step: "04", title: "Ongoing Support", description: "Continued guidance through implementation and beyond." }
  ];

  const heroHeading = content?.hero_heading || "Structured Capital. Informed Decisions. Long-Term Clarity.";
  const heroSubheading = content?.hero_subheading || "Comprehensive wealth management and strategic capital solutions for high net-worth individuals and growing enterprises.";
  const heroCTA = content?.hero_cta_text || "Request Consultation";

  return (
    <div data-testid="home-page">
      <SEO {...SEO_CONFIG.home} />

      {/* Hero Section */}
      <section 
        className="relative min-h-[92vh] flex items-center"
        style={{
          backgroundImage: `url('https://static.prod-images.emergentagent.com/jobs/38a6bd9b-0284-4724-964a-6cfb0f13e9ba/images/46606e80e4aa8d2b0b85cb1bf95a58e271fb17a50de6ccee35960a0d28a678bc.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%'
        }}
        data-testid="hero-section"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/35"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 mb-10">
              <span className="w-8 h-px bg-[#B8972F]"></span>
              <span className="text-[11px] uppercase tracking-[0.25em] text-white/70 font-semibold">
                Institutional Financial Advisory
              </span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-bold text-white tracking-tight leading-[1.08] mb-8">
              {heroHeading.split('.').filter(p => p.trim()).map((part, idx, arr) => (
                <span key={idx} className="block">
                  {part.trim()}{idx < arr.length - 1 ? '.' : ''}
                </span>
              ))}
            </h1>
            <p className="text-[17px] sm:text-lg text-white/70 leading-relaxed mb-12 max-w-2xl">
              {heroSubheading}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <Button 
                  className="bg-[#006341] hover:bg-[#004d33] text-white px-10 py-7 text-[15px] rounded-none font-medium shadow-lg hover:shadow-[0_8px_30px_rgba(0,99,65,0.4)] transition-all tracking-[0.02em]"
                  data-testid="hero-cta-consultation"
                >
                  {heroCTA}
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/capabilities">
                <Button 
                  variant="outline" 
                  className="border-[1.5px] border-white/40 text-white hover:bg-white hover:text-[#006341] px-10 py-7 text-[15px] rounded-none font-medium bg-transparent transition-all tracking-[0.02em]"
                  data-testid="hero-cta-capabilities"
                >
                  Explore Capabilities
                </Button>
              </Link>
            </div>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <div className="w-5 h-9 border border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-0.5 h-2.5 bg-white/50 rounded-full animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* Trust Indicators Bar */}
      <section className="py-5 bg-[#006341]" data-testid="trust-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20">
            {[
              { icon: Shield, text: "Institutional-Grade Advisory" },
              { icon: Users, text: "Client-Centered Approach" },
              { icon: Globe, text: "Cross-Border Expertise" }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-white/80">
                <item.icon className="h-4 w-4 text-white/50" strokeWidth={1.5} />
                <span className="text-[12px] tracking-[0.06em] font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Positioning */}
      <section className="py-24 lg:py-32 bg-white" data-testid="positioning-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <p className="section-label mb-6">Our Approach</p>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-gray-900 tracking-tight mb-8 leading-[1.12]">
                Institutional Discipline.<br />Personalized Advisory.
              </h2>
              <div className="space-y-5 text-gray-500 leading-relaxed">
                <p className="text-[17px] text-gray-600">
                  At Mydia Capital, we bring institutional-grade rigor to every engagement. 
                  Our advisory framework combines systematic analysis with personalized attention, 
                  ensuring that each recommendation reflects your unique financial landscape.
                </p>
                <p className="text-[15px]">
                  We believe that sound financial decisions emerge from clarity, not complexity. 
                  Our role is to provide the structure and insight needed for confident capital allocation.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-px bg-gray-200">
              {[
                { label: "Client-Centered", desc: "Your objectives drive our recommendations" },
                { label: "Structured Process", desc: "Systematic approach to every engagement" },
                { label: "Transparent Guidance", desc: "Clear communication at every stage" },
                { label: "Long-Term Focus", desc: "Building sustainable financial foundations" }
              ].map((item, idx) => (
                <div key={idx} className="p-8 lg:p-10 bg-white">
                  <div className="w-8 h-px bg-[#B8972F] mb-5"></div>
                  <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2">{item.label}</h3>
                  <p className="text-[13px] text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Overview */}
      <section className="py-24 lg:py-32 bg-[#FAFBFC]" data-testid="capabilities-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <p className="section-label justify-center mb-5">Capabilities</p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-gray-900 tracking-tight">
              Comprehensive Advisory Services
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 border border-gray-200">
            {capabilities.map((cap, idx) => (
              <div 
                key={idx} 
                className="bg-white p-10 lg:p-12 flex flex-col group hover:bg-[#006341] transition-all duration-400"
                data-testid={`capability-${idx}`}
              >
                <cap.icon className="h-9 w-9 text-[#006341] mb-8 group-hover:text-white transition-colors" strokeWidth={1.25} />
                <h3 className="font-heading text-lg font-semibold text-gray-900 mb-3 group-hover:text-white transition-colors">
                  {cap.title}
                </h3>
                <p className="text-gray-500 text-[14px] leading-relaxed flex-1 group-hover:text-white/75 transition-colors">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-16">
            <Link to="/capabilities">
              <Button 
                variant="outline" 
                className="border-[1.5px] border-[#006341] text-[#006341] hover:bg-[#006341] hover:text-white px-10 py-4 rounded-none font-medium text-sm tracking-[0.02em] transition-all"
                data-testid="view-capabilities-btn"
              >
                View All Capabilities
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Loan Solutions Preview */}
      <section className="py-24 lg:py-32 bg-white" data-testid="loan-preview-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-end lg:justify-between mb-16">
            <div>
              <p className="section-label mb-5">Financing Solutions</p>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-gray-900 tracking-tight leading-[1.12]">
                Capital Structured For<br className="hidden sm:block" /> Your Objectives
              </h2>
            </div>
            <Link to="/loan-solutions" className="hidden lg:block">
              <Button 
                variant="outline" 
                className="border-[1.5px] border-[#006341] text-[#006341] hover:bg-[#006341] hover:text-white px-8 py-4 rounded-none font-medium text-sm"
                data-testid="explore-loans-btn"
              >
                Explore All Solutions
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {loanServices.map((service, idx) => (
              <Link
                to="/loan-solutions"
                key={idx} 
                className="service-card border border-gray-200 p-8 lg:p-10 bg-white hover:border-[#006341] group"
                data-testid={`loan-service-${idx}`}
              >
                <service.icon className="h-10 w-10 text-[#006341] mb-7" strokeWidth={1.25} />
                <h3 className="font-heading text-lg font-semibold text-gray-900 mb-2 group-hover:text-[#006341] transition-colors">
                  {service.name}
                </h3>
                <p className="text-gray-500 text-[14px] leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-6 flex items-center text-[#006341] text-[13px] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
          <div className="lg:hidden text-center mt-12">
            <Link to="/loan-solutions">
              <Button 
                variant="outline" 
                className="border-[1.5px] border-[#006341] text-[#006341] hover:bg-[#006341] hover:text-white px-8 py-4 rounded-none font-medium text-sm"
              >
                Explore All Solutions
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Investment Tools Preview */}
      <section className="py-24 lg:py-32 bg-[#FAFBFC]" data-testid="tools-preview-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div>
              <p className="section-label mb-5">Planning Tools</p>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-gray-900 tracking-tight mb-8 leading-[1.12]">
                Decision-Support<br />Systems
              </h2>
              <p className="text-gray-500 text-[16px] leading-relaxed mb-10">
                Our analytical tools provide clarity on financing scenarios, affordability thresholds, 
                and long-term planning considerations. These instruments support informed decision-making 
                without replacing professional advisory relationships.
              </p>
              <div className="space-y-4 mb-12">
                {[
                  { icon: Calculator, title: "Loan Calculator", desc: "Model payment structures and total costs" },
                  { icon: Shield, title: "Affordability Calculator", desc: "Assess capacity relative to income" },
                  { icon: TrendingUp, title: "Planning Tools", desc: "Project scenarios across time horizons" }
                ].map((tool, idx) => (
                  <div key={idx} className="flex items-start p-4 bg-white border border-gray-100 hover:border-[#006341]/20 transition-colors">
                    <tool.icon className="h-5 w-5 text-[#006341] mr-4 mt-0.5" strokeWidth={1.5} />
                    <div>
                      <span className="font-medium text-gray-900 text-[15px]">{tool.title}</span>
                      <p className="text-[13px] text-gray-500 mt-0.5">{tool.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/investment-tools">
                <Button 
                  className="bg-[#006341] hover:bg-[#004d33] text-white px-10 py-4 rounded-none font-medium text-sm tracking-[0.02em] hover:shadow-[0_6px_20px_rgba(0,99,65,0.3)] transition-all"
                  data-testid="access-tools-btn"
                >
                  Access Planning Tools
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="bg-white border border-gray-200 p-10 lg:p-12">
              <div className="aspect-[4/3] bg-gradient-to-br from-[#FAFBFC] to-gray-100 flex items-center justify-center mb-8 border border-gray-100">
                <div className="text-center">
                  <Calculator className="h-16 w-16 text-[#006341]/20 mx-auto mb-4" strokeWidth={1} />
                  <p className="text-[13px] text-gray-400 font-medium">Interactive Planning Tools</p>
                </div>
              </div>
              <p className="text-[13px] text-gray-400 text-center">
                Professional-grade calculators designed for analytical clarity
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Foreign Investor Highlight */}
      <section className="py-24 lg:py-32 bg-white" data-testid="foreign-investor-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div 
              className="aspect-[4/3] bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1616330938331-e37839eab781?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxmaW5hbmNpYWwlMjBkaXN0cmljdCUyMGFyY2hpdGVjdHVyZXxlbnwwfHx8fDE3NzU3MjA2NDd8MA&ixlib=rb-4.1.0&q=85')`
              }}
            ></div>
            <div className="flex flex-col justify-center">
              <p className="section-label mb-5">International Advisory</p>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-gray-900 tracking-tight mb-8 leading-[1.12]">
                Foreign Investor<br />Advisory
              </h2>
              <p className="text-gray-500 text-[16px] leading-relaxed mb-8">
                {content?.foreign_investor_summary || "Mydia Capital provides structured guidance for international investors exploring opportunities in the United States and Pakistan. Our advisory framework helps identify suitable investment structures and connects clients with appropriate licensed professionals."}
              </p>
              <div className="flex flex-wrap gap-3 mb-10">
                {["USA Markets", "Pakistan Markets", "Cross-Border Capital"].map((tag) => (
                  <span key={tag} className="px-5 py-2.5 bg-[#006341]/[0.04] border border-[#006341]/15 text-[#006341] text-[13px] font-medium">
                    {tag}
                  </span>
                ))}
              </div>
              <Link to="/foreign-investor">
                <Button 
                  variant="outline" 
                  className="border-[1.5px] border-[#006341] text-[#006341] hover:bg-[#006341] hover:text-white px-10 py-4 rounded-none font-medium text-sm w-fit transition-all"
                  data-testid="learn-foreign-investor-btn"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-24 lg:py-32 bg-[#FAFBFC]" data-testid="process-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <p className="section-label justify-center mb-5">Our Process</p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-gray-900 tracking-tight">
              How We Work
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {processSteps.map((item, idx) => (
              <div key={idx} className="text-center relative" data-testid={`process-step-${idx}`}>
                <div className="w-16 h-16 mx-auto mb-7 border border-[#006341]/30 flex items-center justify-center">
                  <span className="font-heading text-2xl text-[#006341] font-light">{item.step}</span>
                </div>
                <h3 className="font-heading text-lg font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-[14px] leading-relaxed">
                  {item.description}
                </p>
                {idx < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] border-t border-dashed border-gray-300"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-28 lg:py-36 bg-[#006341]" data-testid="final-cta-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[11px] uppercase tracking-[0.25em] text-white/40 font-semibold mb-6">Begin Today</p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-white tracking-tight mb-6 leading-[1.15]">
            Ready to Discuss Your<br className="hidden sm:block" /> Financial Strategy?
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto mb-12">
            Our team is prepared to provide the structured guidance you need 
            for confident financial decision-making.
          </p>
          <Link to="/contact">
            <Button 
              className="bg-white text-[#006341] hover:bg-gray-50 px-12 py-7 text-base rounded-none font-medium shadow-xl hover:shadow-2xl transition-all tracking-[0.02em]"
              data-testid="final-cta-btn"
            >
              Schedule a Consultation
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
