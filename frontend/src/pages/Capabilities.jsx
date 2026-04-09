import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SEO, { SEO_CONFIG } from "@/components/SEO";
import { 
  Building2, 
  TrendingUp, 
  Globe, 
  Calculator,
  Shield,
  Users,
  CheckCircle2,
  Lightbulb,
  Target,
  ArrowRight
} from "lucide-react";

const Capabilities = () => {
  const coreCapabilities = [
    {
      icon: Building2,
      title: "Structured Lending Advisory",
      description: "Strategic guidance on capital acquisition structured to align with your business objectives, risk tolerance, and financial position.",
      features: ["Comprehensive loan structure analysis", "Terms optimization strategies", "Lender relationship coordination", "Documentation support"]
    },
    {
      icon: TrendingUp,
      title: "Capital Strategy",
      description: "Development of holistic capital strategies that support sustainable growth while maintaining financial stability.",
      features: ["Capital needs assessment", "Funding mix optimization", "Growth trajectory alignment", "Risk-adjusted planning"]
    },
    {
      icon: Calculator,
      title: "Financial Planning Support",
      description: "Decision-support frameworks and analytical tools to inform strategic financial choices across business and personal contexts.",
      features: ["Scenario modeling", "Cash flow projections", "Debt service analysis", "Affordability assessment"]
    },
    {
      icon: Target,
      title: "Scenario-Based Decision Analysis",
      description: "Rigorous examination of multiple financing scenarios to identify optimal paths forward given your specific circumstances.",
      features: ["Multiple option evaluation", "Comparative analysis", "Risk assessment", "Outcome projection"]
    },
    {
      icon: Globe,
      title: "Cross-Border Investment Guidance",
      description: "Expert navigation for international investors exploring opportunities across U.S. and Pakistan markets.",
      features: ["Market entry strategies", "Investment structure guidance", "Regulatory awareness", "Professional referrals"]
    },
    {
      icon: Users,
      title: "Professional Coordination",
      description: "Seamless coordination with licensed professionals including attorneys, CPAs, and regulatory specialists as needed.",
      features: ["Professional network access", "Referral coordination", "Communication facilitation", "Process streamlining"]
    }
  ];

  const advisoryApproach = [
    { step: "01", title: "Discovery", description: "We begin with a comprehensive assessment of your current financial position, objectives, and constraints." },
    { step: "02", title: "Analysis", description: "Our team conducts rigorous analysis of available options, market conditions, and strategic fit." },
    { step: "03", title: "Recommendation", description: "We present structured recommendations with clear rationale and projected outcomes." },
    { step: "04", title: "Implementation", description: "We support execution through documentation, coordination, and ongoing guidance." }
  ];

  return (
    <div data-testid="capabilities-page">
      <SEO {...SEO_CONFIG.capabilities} />

      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-white border-b border-gray-100" data-testid="capabilities-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="section-label mb-5">Our Capabilities</p>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6 leading-[1.1]">
              Institutional-Grade<br />Advisory Services
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed">
              Mydia Capital delivers structured financial guidance with the discipline and 
              rigor of institutional advisory, combined with personalized attention to your 
              unique circumstances.
            </p>
          </div>
        </div>
      </section>

      {/* Core Capabilities Grid */}
      <section className="py-24 lg:py-28 bg-[#FAFBFC]" data-testid="capabilities-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-label justify-center mb-4">What We Do</p>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight">
              Comprehensive Advisory Framework
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreCapabilities.map((capability, idx) => (
              <div 
                key={idx}
                className="bg-white border border-gray-200 p-8 lg:p-10 hover:border-[#006341]/40 transition-all hover:shadow-[0_8px_32px_rgba(0,0,0,0.04)]"
                data-testid={`capability-card-${idx}`}
              >
                <capability.icon className="h-9 w-9 text-[#006341] mb-6" strokeWidth={1.5} />
                <h3 className="font-heading text-lg font-semibold text-gray-900 mb-3">
                  {capability.title}
                </h3>
                <p className="text-gray-500 text-[14px] leading-relaxed mb-6">
                  {capability.description}
                </p>
                <ul className="space-y-2">
                  {capability.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-start text-[13px] text-gray-500">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#006341] mr-2 mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Approach */}
      <section className="py-24 lg:py-28 bg-white" data-testid="advisory-approach">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div>
              <p className="section-label mb-5">Our Methodology</p>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-6 leading-[1.12]">
                Structured Advisory<br />Approach
              </h2>
              <p className="text-gray-500 leading-relaxed mb-10">
                Every engagement follows a disciplined framework designed to ensure 
                comprehensive analysis and well-reasoned recommendations. This structured 
                approach provides the foundation for confident decision-making.
              </p>
              <div className="space-y-7">
                {advisoryApproach.map((step, idx) => (
                  <div key={idx} className="flex items-start">
                    <div className="w-11 h-11 border border-[#006341]/30 flex items-center justify-center mr-5 flex-shrink-0">
                      <span className="font-heading text-[15px] text-[#006341] font-medium">{step.step}</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 mb-1 text-[15px]">{step.title}</h3>
                      <p className="text-[13px] text-gray-500 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div 
              className="aspect-square bg-cover bg-center hidden lg:block"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1758518731706-be5d5230e5a5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbHMlMjBtZWV0aW5nfGVufDB8fHx8MTc3NTcyMDY0N3ww&ixlib=rb-4.1.0&q=85')`
              }}
            ></div>
          </div>
        </div>
      </section>

      {/* Client-Centered Philosophy */}
      <section className="py-24 lg:py-28 bg-[#FAFBFC]" data-testid="philosophy-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Lightbulb className="h-10 w-10 text-[#006341] mx-auto mb-6" strokeWidth={1.5} />
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-6">
              Client-Centered Philosophy
            </h2>
            <p className="text-gray-500 text-[16px] leading-relaxed mb-10">
              Our advisory relationship is built on the premise that your objectives define our recommendations. 
              We don't advocate for particular products or lenders — we advocate for outcomes that serve 
              your long-term interests.
            </p>
            <div className="grid sm:grid-cols-3 gap-5 text-left">
              {[
                { title: "Objective Guidance", desc: "Recommendations driven by your needs, not external incentives." },
                { title: "Transparent Process", desc: "Clear communication about methodologies, limitations, and rationale." },
                { title: "Long-Term View", desc: "Decisions evaluated against your sustained success, not short-term gains." }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-7 border border-gray-200">
                  <div className="w-6 h-px bg-[#B8972F] mb-4"></div>
                  <h3 className="font-medium text-gray-900 mb-2 text-[15px]">{item.title}</h3>
                  <p className="text-[13px] text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#006341]" data-testid="capabilities-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-white tracking-tight mb-6">
            Explore How We Can Support Your Objectives
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10">
            Whether you're seeking capital, planning for growth, or exploring new markets, 
            our advisory framework provides the structure for informed decisions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button className="bg-white text-[#006341] hover:bg-gray-50 px-10 py-6 text-[15px] rounded-none font-medium" data-testid="capabilities-consultation-btn">
                Request Consultation
              </Button>
            </Link>
            <Link to="/loan-solutions">
              <Button variant="outline" className="border-[1.5px] border-white/40 text-white hover:bg-white hover:text-[#006341] px-10 py-6 text-[15px] rounded-none font-medium bg-transparent" data-testid="view-solutions-btn">
                View Loan Solutions
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Capabilities;
