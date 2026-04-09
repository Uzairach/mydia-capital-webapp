import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SEO, { SEO_CONFIG } from "@/components/SEO";
import { 
  Target,
  Shield,
  Users,
  Clock,
  CheckCircle2,
  ArrowRight,
  Award,
  Compass
} from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Shield,
      title: "Integrity",
      description: "Our recommendations are driven solely by your best interests. We maintain independence from external pressures that could compromise objective guidance."
    },
    {
      icon: Target,
      title: "Discipline",
      description: "Every engagement follows a structured methodology designed to ensure comprehensive analysis and well-reasoned recommendations."
    },
    {
      icon: Users,
      title: "Partnership",
      description: "We view our role as long-term partners in your financial success, not transactional service providers."
    },
    {
      icon: Clock,
      title: "Long-Term Focus",
      description: "Our guidance prioritizes sustainable outcomes over short-term gains, building foundations for lasting financial health."
    }
  ];

  const commitments = [
    "Client objectives define our recommendations",
    "Transparent communication at every stage",
    "Structured analysis for confident decisions",
    "Coordination with licensed professionals",
    "Long-term relationship orientation",
    "Continuous improvement of advisory processes"
  ];

  return (
    <div data-testid="about-page">
      <SEO {...SEO_CONFIG.about} />
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-white border-b border-gray-200" data-testid="about-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-[#006341] font-semibold mb-4">
                About Mydia Capital
              </p>
              <h1 className="font-heading text-4xl sm:text-5xl font-medium text-gray-900 tracking-tight mb-6">
                Institutional Discipline. Personalized Advisory.
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-6">
                Mydia Capital provides institutional-grade financial advisory with the 
                personalized attention that complex financial decisions require.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We believe that sound financial decisions emerge from clarity, structure, 
                and objective analysis—not from complexity or pressure. Our role is to 
                provide the frameworks and insights that enable confident capital allocation.
              </p>
            </div>
            <div 
              className="aspect-square bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1758518726324-62bef7c815b0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHwyfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbHMlMjBtZWV0aW5nfGVufDB8fHx8MTc3NTcyMDY0N3ww&ixlib=rb-4.1.0&q=85')`
              }}
            ></div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 bg-[#F3F4F6]" data-testid="philosophy-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <Compass className="h-12 w-12 text-[#006341] mx-auto mb-6" strokeWidth={1.5} />
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-semibold mb-4">
              Our Philosophy
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-medium text-gray-900 tracking-tight mb-6">
              Advisory Built on Trust
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Financial advisory should be a partnership built on mutual trust and 
              shared objectives. We don't advocate for particular products or lenders—we 
              advocate for outcomes that serve your long-term interests.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <div 
                key={idx}
                className="bg-white border border-gray-200 p-8"
                data-testid={`value-${idx}`}
              >
                <value.icon className="h-10 w-10 text-[#006341] mb-6" strokeWidth={1.5} />
                <h3 className="font-heading text-xl font-medium text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-20 bg-white border-y border-gray-200" data-testid="approach-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div 
              className="aspect-[4/3] bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1758518731706-be5d5230e5a5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbHMlMjBtZWV0aW5nfGVufDB8fHx8MTc3NTcyMDY0N3ww&ixlib=rb-4.1.0&q=85')`
              }}
            ></div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 font-semibold mb-4">
                Our Approach
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-medium text-gray-900 tracking-tight mb-6">
                Structured Advisory Framework
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Every engagement at Mydia Capital follows a disciplined framework designed 
                to ensure thorough analysis and actionable recommendations. This structured 
                approach provides consistency while allowing for the flexibility that 
                individual circumstances require.
              </p>
              <div className="space-y-4">
                {commitments.map((commitment, idx) => (
                  <div key={idx} className="flex items-center">
                    <CheckCircle2 className="h-5 w-5 text-[#006341] mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{commitment}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment Statement */}
      <section className="py-20 bg-[#F3F4F6]" data-testid="commitment-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Award className="h-12 w-12 text-[#006341] mx-auto mb-6" strokeWidth={1.5} />
            <h2 className="font-heading text-3xl sm:text-4xl font-medium text-gray-900 tracking-tight mb-6">
              Our Commitment
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Mydia Capital is committed to providing advisory services with the same 
              rigor and discipline expected of major financial institutions, while 
              maintaining the personalized attention that our clients deserve.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We measure our success not by transactions completed, but by the long-term 
              financial outcomes of those we serve. This commitment to your sustained 
              success guides every recommendation we make.
            </p>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 bg-white border-y border-gray-200" data-testid="about-disclaimer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gray-500 text-sm">
              <strong>Mydia Capital is not a law firm and does not provide legal advice.</strong> 
              {" "}Legal matters should be handled by licensed legal professionals.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#006341]" data-testid="about-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-medium text-white tracking-tight mb-6">
            Begin the Conversation
          </h2>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto mb-10">
            We're ready to learn about your financial objectives and discuss 
            how our advisory framework can support your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button 
                className="bg-white text-[#006341] hover:bg-gray-100 px-10 py-6 text-base rounded-sm font-medium"
                data-testid="about-consultation-btn"
              >
                Request Consultation
              </Button>
            </Link>
            <Link to="/capabilities">
              <Button 
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-[#006341] px-10 py-6 text-base rounded-sm font-medium bg-transparent"
                data-testid="view-capabilities-btn"
              >
                View Our Capabilities
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
