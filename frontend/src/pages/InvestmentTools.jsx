import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SEO, { SEO_CONFIG } from "@/components/SEO";
import { 
  Calculator, 
  DollarSign, 
  Percent, 
  Calendar,
  TrendingUp,
  PiggyBank,
  BarChart3,
  ArrowRight,
  Info
} from "lucide-react";

const InvestmentTools = () => {
  // Loan Calculator State
  const [loanAmount, setLoanAmount] = useState(250000);
  const [loanRate, setLoanRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);

  // Affordability Calculator State
  const [annualIncome, setAnnualIncome] = useState(100000);
  const [monthlyDebts, setMonthlyDebts] = useState(500);
  const [downPayment, setDownPayment] = useState(50000);
  const [estimatedRate, setEstimatedRate] = useState(6.5);

  // Planning Tool State
  const [currentSavings, setCurrentSavings] = useState(50000);
  const [monthlySavings, setMonthlySavings] = useState(1000);
  const [targetGoal, setTargetGoal] = useState(200000);
  const [expectedReturn, setExpectedReturn] = useState(5);

  // Loan Calculator Functions
  const calculateMonthlyPayment = () => {
    const principal = loanAmount;
    const monthlyRate = loanRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;
    
    if (monthlyRate === 0) return principal / numberOfPayments;
    
    const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                    (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    return payment;
  };

  const monthlyPayment = calculateMonthlyPayment();
  const totalPayment = monthlyPayment * loanTerm * 12;
  const totalInterest = totalPayment - loanAmount;

  // Affordability Calculator Functions
  const calculateAffordability = () => {
    const monthlyIncome = annualIncome / 12;
    const maxHousingPayment = monthlyIncome * 0.28; // 28% front-end ratio
    const maxTotalDebt = monthlyIncome * 0.36; // 36% back-end ratio
    const availableForHousing = Math.min(maxHousingPayment, maxTotalDebt - monthlyDebts);
    
    // Estimate max loan based on available payment
    const monthlyRate = estimatedRate / 100 / 12;
    const numberOfPayments = 30 * 12; // Assume 30-year term
    
    if (monthlyRate === 0) return availableForHousing * numberOfPayments + downPayment;
    
    const maxLoan = availableForHousing * (Math.pow(1 + monthlyRate, numberOfPayments) - 1) / 
                    (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments));
    
    return maxLoan + downPayment;
  };

  const affordableAmount = calculateAffordability();
  const monthlyIncome = annualIncome / 12;
  const housingBudget = monthlyIncome * 0.28;

  // Planning Tool Functions
  const calculateTimeToGoal = () => {
    const monthlyReturn = expectedReturn / 100 / 12;
    const remaining = targetGoal - currentSavings;
    
    if (monthlyReturn === 0) {
      return remaining / monthlySavings;
    }
    
    // Future Value of Annuity + Compound Interest formula
    let months = 0;
    let balance = currentSavings;
    
    while (balance < targetGoal && months < 600) { // Max 50 years
      balance = balance * (1 + monthlyReturn) + monthlySavings;
      months++;
    }
    
    return months;
  };

  const monthsToGoal = calculateTimeToGoal();
  const yearsToGoal = Math.floor(monthsToGoal / 12);
  const remainingMonths = Math.round(monthsToGoal % 12);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div data-testid="investment-tools-page">
      <SEO {...SEO_CONFIG.investmentTools} />
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-white border-b border-gray-200" data-testid="tools-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.2em] text-[#006341] font-semibold mb-4">
              Planning Tools
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl font-medium text-gray-900 tracking-tight mb-6">
              Decision-Support Instruments
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Our analytical tools provide preliminary guidance on financing scenarios, 
              affordability thresholds, and planning projections. These instruments support 
              initial exploration and do not constitute professional financial advice.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Tabs */}
      <section className="py-20 bg-[#F3F4F6]" data-testid="calculators-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="loan" className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-xl mx-auto mb-12 bg-white border border-gray-200 p-1 rounded-none">
              <TabsTrigger 
                value="loan" 
                className="rounded-none data-[state=active]:bg-[#006341] data-[state=active]:text-white py-3"
                data-testid="loan-calculator-tab"
              >
                <Calculator className="h-4 w-4 mr-2" />
                Loan Calculator
              </TabsTrigger>
              <TabsTrigger 
                value="affordability" 
                className="rounded-none data-[state=active]:bg-[#006341] data-[state=active]:text-white py-3"
                data-testid="affordability-calculator-tab"
              >
                <DollarSign className="h-4 w-4 mr-2" />
                Affordability
              </TabsTrigger>
              <TabsTrigger 
                value="planning" 
                className="rounded-none data-[state=active]:bg-[#006341] data-[state=active]:text-white py-3"
                data-testid="planning-tool-tab"
              >
                <TrendingUp className="h-4 w-4 mr-2" />
                Planning Tool
              </TabsTrigger>
            </TabsList>

            {/* Loan Calculator */}
            <TabsContent value="loan" data-testid="loan-calculator-content">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Input Panel */}
                <div className="bg-white border border-gray-200 p-8">
                  <h2 className="font-heading text-2xl font-medium text-gray-900 mb-2">
                    Loan Calculator
                  </h2>
                  <p className="text-gray-600 text-sm mb-8">
                    Model payment structures and total financing costs.
                  </p>

                  {/* Loan Amount */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <Label className="text-sm font-medium text-gray-700">Loan Amount</Label>
                      <span className="text-lg font-semibold text-[#006341]">{formatCurrency(loanAmount)}</span>
                    </div>
                    <Slider
                      value={[loanAmount]}
                      onValueChange={(value) => setLoanAmount(value[0])}
                      max={2000000}
                      min={10000}
                      step={10000}
                      className="w-full"
                      data-testid="loan-amount-slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>$10,000</span>
                      <span>$2,000,000</span>
                    </div>
                  </div>

                  {/* Interest Rate */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <Label className="text-sm font-medium text-gray-700">Interest Rate</Label>
                      <span className="text-lg font-semibold text-[#006341]">{loanRate.toFixed(2)}%</span>
                    </div>
                    <Slider
                      value={[loanRate]}
                      onValueChange={(value) => setLoanRate(value[0])}
                      max={15}
                      min={1}
                      step={0.125}
                      className="w-full"
                      data-testid="loan-rate-slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>1%</span>
                      <span>15%</span>
                    </div>
                  </div>

                  {/* Loan Term */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <Label className="text-sm font-medium text-gray-700">Loan Term</Label>
                      <span className="text-lg font-semibold text-[#006341]">{loanTerm} years</span>
                    </div>
                    <Slider
                      value={[loanTerm]}
                      onValueChange={(value) => setLoanTerm(value[0])}
                      max={30}
                      min={1}
                      step={1}
                      className="w-full"
                      data-testid="loan-term-slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>1 year</span>
                      <span>30 years</span>
                    </div>
                  </div>
                </div>

                {/* Results Panel */}
                <div className="bg-white border border-gray-200">
                  <div className="bg-[#006341] p-8 text-white">
                    <p className="text-sm uppercase tracking-wider text-gray-200 mb-2">Estimated Monthly Payment</p>
                    <p className="font-heading text-4xl font-medium" data-testid="monthly-payment-result">
                      {formatCurrency(monthlyPayment)}
                    </p>
                  </div>
                  <div className="p-8 space-y-6">
                    <div className="flex justify-between items-center py-4 border-b border-gray-200">
                      <span className="text-gray-600">Principal Amount</span>
                      <span className="font-medium text-gray-900">{formatCurrency(loanAmount)}</span>
                    </div>
                    <div className="flex justify-between items-center py-4 border-b border-gray-200">
                      <span className="text-gray-600">Total Interest</span>
                      <span className="font-medium text-gray-900" data-testid="total-interest-result">{formatCurrency(totalInterest)}</span>
                    </div>
                    <div className="flex justify-between items-center py-4">
                      <span className="text-gray-600">Total Payment</span>
                      <span className="font-semibold text-[#006341] text-lg" data-testid="total-payment-result">{formatCurrency(totalPayment)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Affordability Calculator */}
            <TabsContent value="affordability" data-testid="affordability-calculator-content">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Input Panel */}
                <div className="bg-white border border-gray-200 p-8">
                  <h2 className="font-heading text-2xl font-medium text-gray-900 mb-2">
                    Affordability Calculator
                  </h2>
                  <p className="text-gray-600 text-sm mb-8">
                    Assess potential borrowing capacity based on income and obligations.
                  </p>

                  {/* Annual Income */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <Label className="text-sm font-medium text-gray-700">Annual Income</Label>
                      <span className="text-lg font-semibold text-[#006341]">{formatCurrency(annualIncome)}</span>
                    </div>
                    <Slider
                      value={[annualIncome]}
                      onValueChange={(value) => setAnnualIncome(value[0])}
                      max={500000}
                      min={30000}
                      step={5000}
                      className="w-full"
                      data-testid="income-slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>$30,000</span>
                      <span>$500,000</span>
                    </div>
                  </div>

                  {/* Monthly Debts */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <Label className="text-sm font-medium text-gray-700">Monthly Debt Payments</Label>
                      <span className="text-lg font-semibold text-[#006341]">{formatCurrency(monthlyDebts)}</span>
                    </div>
                    <Slider
                      value={[monthlyDebts]}
                      onValueChange={(value) => setMonthlyDebts(value[0])}
                      max={5000}
                      min={0}
                      step={50}
                      className="w-full"
                      data-testid="debts-slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>$0</span>
                      <span>$5,000</span>
                    </div>
                  </div>

                  {/* Down Payment */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <Label className="text-sm font-medium text-gray-700">Available Down Payment</Label>
                      <span className="text-lg font-semibold text-[#006341]">{formatCurrency(downPayment)}</span>
                    </div>
                    <Slider
                      value={[downPayment]}
                      onValueChange={(value) => setDownPayment(value[0])}
                      max={500000}
                      min={0}
                      step={5000}
                      className="w-full"
                      data-testid="down-payment-slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>$0</span>
                      <span>$500,000</span>
                    </div>
                  </div>

                  {/* Estimated Rate */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <Label className="text-sm font-medium text-gray-700">Estimated Interest Rate</Label>
                      <span className="text-lg font-semibold text-[#006341]">{estimatedRate.toFixed(2)}%</span>
                    </div>
                    <Slider
                      value={[estimatedRate]}
                      onValueChange={(value) => setEstimatedRate(value[0])}
                      max={12}
                      min={3}
                      step={0.125}
                      className="w-full"
                      data-testid="estimated-rate-slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>3%</span>
                      <span>12%</span>
                    </div>
                  </div>
                </div>

                {/* Results Panel */}
                <div className="bg-white border border-gray-200">
                  <div className="bg-[#006341] p-8 text-white">
                    <p className="text-sm uppercase tracking-wider text-gray-200 mb-2">Estimated Affordable Amount</p>
                    <p className="font-heading text-4xl font-medium" data-testid="affordable-amount-result">
                      {formatCurrency(affordableAmount)}
                    </p>
                  </div>
                  <div className="p-8 space-y-6">
                    <div className="flex justify-between items-center py-4 border-b border-gray-200">
                      <span className="text-gray-600">Monthly Income</span>
                      <span className="font-medium text-gray-900">{formatCurrency(monthlyIncome)}</span>
                    </div>
                    <div className="flex justify-between items-center py-4 border-b border-gray-200">
                      <span className="text-gray-600">Recommended Housing Budget</span>
                      <span className="font-medium text-gray-900">{formatCurrency(housingBudget)}/mo</span>
                    </div>
                    <div className="flex justify-between items-center py-4 border-b border-gray-200">
                      <span className="text-gray-600">Down Payment Included</span>
                      <span className="font-medium text-gray-900">{formatCurrency(downPayment)}</span>
                    </div>
                    <div className="p-4 bg-gray-50 border border-gray-200">
                      <div className="flex items-start">
                        <Info className="h-4 w-4 text-[#006341] mr-2 mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-gray-600">
                          Based on standard 28/36 debt-to-income ratios. Actual qualification 
                          depends on credit profile, lender requirements, and other factors.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Planning Tool */}
            <TabsContent value="planning" data-testid="planning-tool-content">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Input Panel */}
                <div className="bg-white border border-gray-200 p-8">
                  <h2 className="font-heading text-2xl font-medium text-gray-900 mb-2">
                    Savings Planning Tool
                  </h2>
                  <p className="text-gray-600 text-sm mb-8">
                    Project time horizons for reaching financial goals.
                  </p>

                  {/* Current Savings */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <Label className="text-sm font-medium text-gray-700">Current Savings</Label>
                      <span className="text-lg font-semibold text-[#006341]">{formatCurrency(currentSavings)}</span>
                    </div>
                    <Slider
                      value={[currentSavings]}
                      onValueChange={(value) => setCurrentSavings(value[0])}
                      max={500000}
                      min={0}
                      step={1000}
                      className="w-full"
                      data-testid="current-savings-slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>$0</span>
                      <span>$500,000</span>
                    </div>
                  </div>

                  {/* Monthly Contribution */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <Label className="text-sm font-medium text-gray-700">Monthly Contribution</Label>
                      <span className="text-lg font-semibold text-[#006341]">{formatCurrency(monthlySavings)}</span>
                    </div>
                    <Slider
                      value={[monthlySavings]}
                      onValueChange={(value) => setMonthlySavings(value[0])}
                      max={10000}
                      min={100}
                      step={100}
                      className="w-full"
                      data-testid="monthly-savings-slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>$100</span>
                      <span>$10,000</span>
                    </div>
                  </div>

                  {/* Target Goal */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <Label className="text-sm font-medium text-gray-700">Target Goal</Label>
                      <span className="text-lg font-semibold text-[#006341]">{formatCurrency(targetGoal)}</span>
                    </div>
                    <Slider
                      value={[targetGoal]}
                      onValueChange={(value) => setTargetGoal(value[0])}
                      max={1000000}
                      min={10000}
                      step={10000}
                      className="w-full"
                      data-testid="target-goal-slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>$10,000</span>
                      <span>$1,000,000</span>
                    </div>
                  </div>

                  {/* Expected Return */}
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <Label className="text-sm font-medium text-gray-700">Expected Annual Return</Label>
                      <span className="text-lg font-semibold text-[#006341]">{expectedReturn}%</span>
                    </div>
                    <Slider
                      value={[expectedReturn]}
                      onValueChange={(value) => setExpectedReturn(value[0])}
                      max={12}
                      min={0}
                      step={0.5}
                      className="w-full"
                      data-testid="expected-return-slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>0%</span>
                      <span>12%</span>
                    </div>
                  </div>
                </div>

                {/* Results Panel */}
                <div className="bg-white border border-gray-200">
                  <div className="bg-[#006341] p-8 text-white">
                    <p className="text-sm uppercase tracking-wider text-gray-200 mb-2">Time to Reach Goal</p>
                    <p className="font-heading text-4xl font-medium" data-testid="time-to-goal-result">
                      {monthsToGoal >= 600 ? "50+ years" : `${yearsToGoal} years ${remainingMonths} months`}
                    </p>
                  </div>
                  <div className="p-8 space-y-6">
                    <div className="flex justify-between items-center py-4 border-b border-gray-200">
                      <span className="text-gray-600">Starting Balance</span>
                      <span className="font-medium text-gray-900">{formatCurrency(currentSavings)}</span>
                    </div>
                    <div className="flex justify-between items-center py-4 border-b border-gray-200">
                      <span className="text-gray-600">Total Contributions</span>
                      <span className="font-medium text-gray-900">{formatCurrency(monthlySavings * monthsToGoal)}</span>
                    </div>
                    <div className="flex justify-between items-center py-4 border-b border-gray-200">
                      <span className="text-gray-600">Target Goal</span>
                      <span className="font-semibold text-[#006341] text-lg">{formatCurrency(targetGoal)}</span>
                    </div>
                    <div className="p-4 bg-gray-50 border border-gray-200">
                      <div className="flex items-start">
                        <Info className="h-4 w-4 text-[#006341] mr-2 mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-gray-600">
                          Projections assume consistent contributions and returns. Actual results 
                          will vary based on market conditions and contribution timing.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-16 bg-white border-y border-gray-200" data-testid="tools-disclaimer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-2xl font-medium text-gray-900 mb-4">
              Tool Limitations
            </h2>
            <p className="text-gray-600 leading-relaxed">
              These calculators provide estimates for informational purposes only. Results 
              do not constitute loan approval, financial advice, or guarantee of terms. 
              Actual rates, terms, and qualifications depend on lender requirements, credit 
              profile, and market conditions. Consult with qualified professionals before 
              making financial decisions.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#006341]" data-testid="tools-cta-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-medium text-white tracking-tight mb-6">
            Ready for Personalized Guidance?
          </h2>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto mb-10">
            Our advisory team can provide tailored analysis that accounts for your 
            complete financial picture and specific objectives.
          </p>
          <Link to="/contact">
            <Button 
              className="bg-white text-[#006341] hover:bg-gray-100 px-10 py-6 text-base rounded-sm font-medium"
              data-testid="tools-consultation-btn"
            >
              Request Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default InvestmentTools;
