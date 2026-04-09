import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SEO, { SEO_CONFIG } from "@/components/SEO";
import { 
  Briefcase,
  Building,
  User,
  Home,
  Car,
  RefreshCw,
  Truck,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

const LoanSolutions = () => {
  const loanTypes = [
    {
      id: "business",
      icon: Briefcase,
      title: "Business Loans",
      description: "Strategic capital solutions designed to support business growth, operational expansion, and working capital requirements.",
      useCases: [
        "Working capital enhancement",
        "Equipment acquisition",
        "Inventory financing",
        "Business expansion",
        "Cash flow optimization"
      ],
      targetAudience: "Small to mid-sized businesses seeking structured capital for growth initiatives or operational needs.",
      cta: "Discuss Business Financing"
    },
    {
      id: "commercial",
      icon: Building,
      title: "Commercial Loans",
      description: "Comprehensive financing structures for commercial real estate acquisition, development, and refinancing.",
      useCases: [
        "Commercial property acquisition",
        "Development financing",
        "Construction projects",
        "Property refinancing",
        "Portfolio expansion"
      ],
      targetAudience: "Real estate investors, developers, and business owners seeking commercial property financing.",
      cta: "Explore Commercial Options"
    },
    {
      id: "personal",
      icon: User,
      title: "Personal Loans",
      description: "Flexible personal financing solutions structured to meet individual financial objectives and circumstances.",
      useCases: [
        "Debt consolidation",
        "Major purchases",
        "Home improvements",
        "Emergency reserves",
        "Life events"
      ],
      targetAudience: "Individuals seeking structured personal financing with clear terms and manageable repayment.",
      cta: "Review Personal Options"
    },
    {
      id: "real-estate",
      icon: Home,
      title: "Real Estate Loans",
      description: "Residential and investment property financing designed to support your real estate objectives.",
      useCases: [
        "Primary residence acquisition",
        "Investment property financing",
        "Refinancing existing mortgages",
        "Home equity utilization",
        "Second home purchases"
      ],
      targetAudience: "Homebuyers, real estate investors, and property owners seeking optimal financing structures.",
      cta: "Discuss Real Estate Financing"
    },
    {
      id: "auto",
      icon: Car,
      title: "Auto Loans",
      description: "Vehicle financing solutions with competitive structures for new and pre-owned vehicle acquisition.",
      useCases: [
        "New vehicle purchase",
        "Pre-owned vehicle financing",
        "Luxury vehicle acquisition",
        "Multi-vehicle needs",
        "Lease buyouts"
      ],
      targetAudience: "Individuals and families seeking efficient vehicle financing with favorable terms.",
      cta: "Explore Auto Financing"
    },
    {
      id: "auto-refinance",
      icon: RefreshCw,
      title: "Auto Refinance",
      description: "Restructure existing auto loans to potentially reduce payments, lower rates, or adjust terms.",
      useCases: [
        "Rate reduction opportunities",
        "Payment restructuring",
        "Term adjustment",
        "Equity access",
        "Credit improvement leverage"
      ],
      targetAudience: "Current auto loan holders seeking to optimize existing financing arrangements.",
      cta: "Review Refinance Options"
    },
    {
      id: "fleet",
      icon: Truck,
      title: "Fleet Financing",
      description: "Comprehensive financing solutions for commercial vehicle fleets and business transportation needs.",
      useCases: [
        "Fleet expansion",
        "Vehicle replacement programs",
        "Commercial vehicle acquisition",
        "Lease structures",
        "Fleet modernization"
      ],
      targetAudience: "Businesses requiring multiple vehicles for operations, logistics, or service delivery.",
      cta: "Discuss Fleet Solutions"
    }
  ];

  return (
    <div data-testid="loan-solutions-page">
      <SEO {...SEO_CONFIG.loanSolutions} />
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-white border-b border-gray-200" data-testid="loan-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.2em] text-[#006341] font-semibold mb-4">
              Financing Solutions
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl font-medium text-gray-900 tracking-tight mb-6">
              Structured Capital Solutions
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Mydia Capital provides advisory guidance across a comprehensive range of 
              financing solutions, structured to align with your specific objectives 
              and financial circumstances.
            </p>
          </div>
        </div>
      </section>

      {/* Loan Types Grid */}
      <section className="py-20 bg-[#F3F4F6]" data-testid="loan-types-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {loanTypes.map((loan, idx) => (
              <div 
                key={loan.id}
                className="bg-white border border-gray-200 hover:border-[#006341] transition-colors"
                data-testid={`loan-type-${loan.id}`}
              >
                <div className="grid lg:grid-cols-3 gap-0">
                  {/* Main Info */}
                  <div className="lg:col-span-2 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-gray-200">
                    <div className="flex items-start mb-6">
                      <loan.icon className="h-10 w-10 text-[#006341] mr-4" strokeWidth={1.5} />
                      <div>
                        <h2 className="font-heading text-2xl font-medium text-gray-900">
                          {loan.title}
                        </h2>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {loan.description}
                    </p>
                    
                    {/* Use Cases */}
                    <div className="mb-6">
                      <h3 className="text-sm uppercase tracking-wider text-gray-500 font-semibold mb-4">
                        Common Use Cases
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {loan.useCases.map((useCase, uidx) => (
                          <div key={uidx} className="flex items-center text-sm text-gray-600">
                            <CheckCircle2 className="h-4 w-4 text-[#006341] mr-2 flex-shrink-0" />
                            {useCase}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Target & CTA */}
                  <div className="p-8 lg:p-12 flex flex-col justify-between bg-gray-50">
                    <div>
                      <h3 className="text-sm uppercase tracking-wider text-gray-500 font-semibold mb-3">
                        Ideal For
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {loan.targetAudience}
                      </p>
                    </div>
                    <Link to="/contact" className="mt-8">
                      <Button 
                        className="w-full bg-[#006341] hover:bg-[#004d33] text-white py-4 rounded-sm font-medium"
                        data-testid={`loan-cta-${loan.id}`}
                      >
                        {loan.cta}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Note */}
      <section className="py-16 bg-white border-y border-gray-200" data-testid="advisory-note">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-2xl font-medium text-gray-900 mb-4">
              Advisory-Driven Approach
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Mydia Capital provides advisory guidance to help you understand financing options 
              and navigate the lending landscape. We work with you to identify structures that 
              align with your objectives, connecting you with appropriate lenders and professionals 
              as needed. Our role is to provide clarity and support throughout the process.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#006341]" data-testid="loan-cta-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-medium text-white tracking-tight mb-6">
            Ready to Explore Your Options?
          </h2>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto mb-10">
            Our team is prepared to review your financing needs and provide 
            structured guidance toward solutions that fit your circumstances.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button 
                className="bg-white text-[#006341] hover:bg-gray-100 px-10 py-6 text-base rounded-sm font-medium"
                data-testid="loan-final-cta"
              >
                Request Consultation
              </Button>
            </Link>
            <Link to="/investment-tools">
              <Button 
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-[#006341] px-10 py-6 text-base rounded-sm font-medium bg-transparent"
                data-testid="explore-calculators-btn"
              >
                Use Planning Tools
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LoanSolutions;
