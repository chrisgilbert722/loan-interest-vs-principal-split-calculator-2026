export interface LoanSplitInput {
  loanAmount: number;
  rateTier: string;
  termYears: number;
}

export interface LoanSplitResult {
  totalInterestLow: number;
  totalInterestHigh: number;
  monthlyPaymentLow: number;
  monthlyPaymentHigh: number;
  principalRatioLow: number;
  principalRatioHigh: number;
  yearlyBreakdown: { year: number; principalLow: number; principalHigh: number; interestLow: number; interestHigh: number; balanceLow: number; balanceHigh: number }[];
}

const RATE_TIERS: Record<string, [number, number]> = {
  'mortgage-excellent': [0.055, 0.07],
  'mortgage-good': [0.065, 0.08],
  'mortgage-fair': [0.075, 0.095],
  'auto-excellent': [0.045, 0.065],
  'auto-good': [0.06, 0.085],
  'auto-fair': [0.08, 0.12],
  'personal-excellent': [0.07, 0.10],
  'personal-good': [0.10, 0.15],
  'personal-fair': [0.15, 0.22],
  'student': [0.05, 0.08],
};

function computeAmortization(principal: number, annualRate: number, termYears: number) {
  const monthlyRate = annualRate / 12;
  const totalPayments = termYears * 12;
  const monthlyPayment = monthlyRate > 0
    ? principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1)
    : principal / totalPayments;

  let balance = principal;
  const yearly: { principal: number; interest: number; balance: number }[] = [];
  let yearPrincipal = 0;
  let yearInterest = 0;

  for (let m = 1; m <= totalPayments; m++) {
    const interestPayment = balance * monthlyRate;
    const principalPayment = monthlyPayment - interestPayment;
    balance -= principalPayment;
    yearPrincipal += principalPayment;
    yearInterest += interestPayment;

    if (m % 12 === 0) {
      yearly.push({ principal: yearPrincipal, interest: yearInterest, balance: Math.max(0, balance) });
      yearPrincipal = 0;
      yearInterest = 0;
    }
  }

  const totalInterest = monthlyPayment * totalPayments - principal;
  return { monthlyPayment, totalInterest, yearly };
}

export function calculateLoanSplit(input: LoanSplitInput): LoanSplitResult {
  const tier = RATE_TIERS[input.rateTier];
  const rateLow = tier ? tier[0] : 0.06;
  const rateHigh = tier ? tier[1] : 0.08;

  const low = computeAmortization(input.loanAmount, rateLow, input.termYears);
  const high = computeAmortization(input.loanAmount, rateHigh, input.termYears);

  const totalPaidLow = low.monthlyPayment * input.termYears * 12;
  const totalPaidHigh = high.monthlyPayment * input.termYears * 12;

  const yearlyBreakdown: LoanSplitResult['yearlyBreakdown'] = [];
  for (let y = 0; y < input.termYears; y++) {
    const lowYear = low.yearly[y];
    const highYear = high.yearly[y];
    if (lowYear && highYear) {
      yearlyBreakdown.push({
        year: y + 1,
        principalLow: lowYear.principal,
        principalHigh: highYear.principal,
        interestLow: lowYear.interest,
        interestHigh: highYear.interest,
        balanceLow: lowYear.balance,
        balanceHigh: highYear.balance,
      });
    }
  }

  return {
    totalInterestLow: low.totalInterest,
    totalInterestHigh: high.totalInterest,
    monthlyPaymentLow: low.monthlyPayment,
    monthlyPaymentHigh: high.monthlyPayment,
    principalRatioLow: totalPaidLow > 0 ? (input.loanAmount / totalPaidLow) * 100 : 0,
    principalRatioHigh: totalPaidHigh > 0 ? (input.loanAmount / totalPaidHigh) * 100 : 0,
    yearlyBreakdown,
  };
}
