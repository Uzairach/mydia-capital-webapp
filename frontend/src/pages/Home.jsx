import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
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
  Landmark
} from "lucide-react";

const Home = () => {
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
    { icon: Briefcase, name: "Business Loans", description: "Capital solutions for enterprise growth" },
    { icon: Landmark, name: "Commercial Loans", description: "Commercial real estate and property financing" },
    { icon: HomeIcon, name: "Real Estate Loans", description: "Residential and investment property financing" },
    { icon: Car, name: "Auto & Fleet", description: "Vehicle and fleet financing solutions" }
  ];

  const processSteps = [
    { step: "01", title: "Initial Consultation", description: "We begin with a comprehensive review of your financial objectives and current position." },
    { step: "02", title: "Strategic Analysis", description: "Our team develops tailored recommendations based on your unique circumstances." },
    { step: "03", title: "Solution Design", description: "We structure financing options that align with your goals and timeline." },
    { step: "04", title: "Ongoing Support", description: "Continued guidance through implementation and beyond." }
  ];

  return (
    <div data-testid="home-page">
      {/* Hero Section */}
      <section 
        className="relative min-h-[85vh] flex items-center"
        style={{
          backgroundImage: `url('https://static.prod-images.emergentagent.com/jobs/38a6bd9b-0284-4724-964a-6cfb0f13e9ba/images/46606e80e4aa8d2b0b85cb1bf95a58e271fb17a50de6ccee35960a0d28a678bc.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
        data-testid="hero-section"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-300 font-semibold mb-6">
              Institutional Financial Advisory
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-medium text-white tracking-tight leading-tight mb-6">
              Structured Capital.<br />
              Informed Decisions.<br />
              Long-Term Clarity.
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 leading-relaxed mb-10 max-w-2xl">
              Comprehensive wealth management and strategic capital solutions 
              for high net-worth individuals and growing enterprises.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <Button 
                  className="bg-[#006341] hover:bg-[#004d33] text-white px-8 py-6 text-base rounded-sm font-medium"
                  data-testid="hero-cta-consultation"
                >
                  Request Consultation
                </Button>
              </Link>
              <Link to="/capabilities">
                <Button 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-[#006341] px-8 py-6 text-base rounded-sm font-medium bg-transparent"
                  data-testid="hero-cta-capabilities"
                >
                  Explore Capabilities
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Positioning */}
      <section className="py-20 bg-white border-b border-gray-200" data-testid="positioning-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-semibold mb-4">
                Our Approach
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-medium text-gray-900 tracking-tight mb-6">
                Institutional Discipline. Personalized Advisory.
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                At Mydia Capital, we bring institutional-grade rigor to every engagement. 
                Our advisory framework combines systematic analysis with personalized attention, 
                ensuring that each recommendation reflects your unique financial landscape.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We believe that sound financial decisions emerge from clarity, not complexity. 
                Our role is to provide the structure and insight needed for confident capital allocation.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "Client-Centered", desc: "Your objectives drive our recommendations" },
                { label: "Structured Process", desc: "Systematic approach to every engagement" },
                { label: "Transparent Guidance", desc: "Clear communication at every stage" },
                { label: "Long-Term Focus", desc: "Building sustainable financial foundations" }
              ].map((item, idx) => (
                <div key={idx} className="p-6 border border-gray-200 bg-gray-50">
                  <CheckCircle2 className="h-5 w-5 text-[#006341] mb-3" />
                  <h3 className="font-medium text-gray-900 mb-1">{item.label}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Overview */}
      <section className="py-20 bg-[#F3F4F6]" data-testid="capabilities-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-semibold mb-4">
              Capabilities
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-medium text-gray-900 tracking-tight">
              Comprehensive Advisory Services
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200">
            {capabilities.map((cap, idx) => (
              <div 
                key={idx} 
                className="bg-white p-8 flex flex-col"
                data-testid={`capability-${idx}`}
              >
                <cap.icon className="h-8 w-8 text-[#006341] mb-6" strokeWidth={1.5} />
                <h3 className="font-heading text-xl font-medium text-gray-900 mb-3">
                  {cap.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed flex-1">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/capabilities">
              <Button 
                variant="outline" 
                className="border-[#006341] text-[#006341] hover:bg-[#006341] hover:text-white px-8 py-3 rounded-sm font-medium"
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
      <section className="py-20 bg-white border-y border-gray-200" data-testid="loan-preview-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-end lg:justify-between mb-12">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-semibold mb-4">
                Financing Solutions
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-medium text-gray-900 tracking-tight">
                Capital Structured For Your Objectives
              </h2>
            </div>
            <Link to="/loan-solutions" className="hidden lg:block">
              <Button 
                variant="outline" 
                className="border-[#006341] text-[#006341] hover:bg-[#006341] hover:text-white px-6 py-3 rounded-sm font-medium"
                data-testid="explore-loans-btn"
              >
                Explore All Solutions
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {loanServices.map((service, idx) => (
              <div 
                key={idx} 
                className="service-card border border-gray-200 p-8 bg-white hover:border-[#006341] transition-colors"
                data-testid={`loan-service-${idx}`}
              >
                <service.icon className="h-10 w-10 text-[#006341] mb-6" strokeWidth={1.5} />
                <h3 className="font-heading text-xl font-medium text-gray-900 mb-2">
                  {service.name}
                </h3>
                <p className="text-gray-600 text-sm">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
          <div className="lg:hidden text-center mt-8">
            <Link to="/loan-solutions">
              <Button 
                variant="outline" 
                className="border-[#006341] text-[#006341] hover:bg-[#006341] hover:text-white px-6 py-3 rounded-sm font-medium"
              >
                Explore All Solutions
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Investment Tools Preview */}
      <section className="py-20 bg-[#F3F4F6]" data-testid="tools-preview-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-semibold mb-4">
                Planning Tools
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-medium text-gray-900 tracking-tight mb-6">
                Decision-Support Systems
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Our analytical tools provide clarity on financing scenarios, affordability thresholds, 
                and long-term planning considerations. These instruments support informed decision-making 
                without replacing professional advisory relationships.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <Calculator className="h-5 w-5 text-[#006341] mr-3 mt-0.5" />
                  <div>
                    <span className="font-medium text-gray-900">Loan Calculator</span>
                    <p className="text-sm text-gray-500">Model payment structures and total costs</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Shield className="h-5 w-5 text-[#006341] mr-3 mt-0.5" />
                  <div>
                    <span className="font-medium text-gray-900">Affordability Calculator</span>
                    <p className="text-sm text-gray-500">Assess capacity relative to income and obligations</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-[#006341] mr-3 mt-0.5" />
                  <div>
                    <span className="font-medium text-gray-900">Planning Tools</span>
                    <p className="text-sm text-gray-500">Project scenarios across different time horizons</p>
                  </div>
                </div>
              </div>
              <Link to="/investment-tools">
                <Button 
                  className="bg-[#006341] hover:bg-[#004d33] text-white px-8 py-3 rounded-sm font-medium"
                  data-testid="access-tools-btn"
                >
                  Access Planning Tools
                </Button>
              </Link>
            </div>
            <div className="bg-white border border-gray-200 p-8">
              <div className="aspect-video bg-gray-100 flex items-center justify-center mb-6">
                <Calculator className="h-16 w-16 text-gray-300" />
              </div>
              <p className="text-sm text-gray-500 text-center">
                Interactive calculators designed for analytical clarity
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Foreign Investor Highlight */}
      <section 
        className="py-20 bg-white border-y border-gray-200"
        data-testid="foreign-investor-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div 
              className="aspect-[4/3] bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1616330938331-e37839eab781?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxmaW5hbmNpYWwlMjBkaXN0cmljdCUyMGFyY2hpdGVjdHVyZXxlbnwwfHx8fDE3NzU3MjA2NDd8MA&ixlib=rb-4.1.0&q=85')`
              }}
            ></div>
            <div className="flex flex-col justify-center">
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-semibold mb-4">
                International Advisory
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-medium text-gray-900 tracking-tight mb-6">
                Foreign Investor Advisory
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Mydia Capital provides structured guidance for international investors exploring 
                opportunities in the United States and Pakistan. Our advisory framework helps 
                identify suitable investment structures and connects clients with appropriate 
                licensed professionals.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <span className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium">
                  USA Markets
                </span>
                <span className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium">
                  Pakistan Markets
                </span>
                <span className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium">
                  Cross-Border Capital
                </span>
              </div>
              <Link to="/foreign-investor">
                <Button 
                  variant="outline" 
                  className="border-[#006341] text-[#006341] hover:bg-[#006341] hover:text-white px-8 py-3 rounded-sm font-medium w-fit"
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
      <section className="py-20 bg-[#F3F4F6]" data-testid="process-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-semibold mb-4">
              Our Process
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-medium text-gray-900 tracking-tight">
              How We Work
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((item, idx) => (
              <div key={idx} className="text-center" data-testid={`process-step-${idx}`}>
                <div className="w-16 h-16 mx-auto mb-6 border border-[#006341] flex items-center justify-center">
                  <span className="font-heading text-2xl text-[#006341]">{item.step}</span>
                </div>
                <h3 className="font-heading text-xl font-medium text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section 
        className="py-24 bg-[#006341]"
        data-testid="final-cta-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-medium text-white tracking-tight mb-6">
            Ready to Discuss Your Financial Strategy?
          </h2>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto mb-10">
            Our team is prepared to provide the structured guidance you need 
            for confident financial decision-making.
          </p>
          <Link to="/contact">
            <Button 
              className="bg-white text-[#006341] hover:bg-gray-100 px-10 py-6 text-base rounded-sm font-medium"
              data-testid="final-cta-btn"
            >
              Schedule a Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
