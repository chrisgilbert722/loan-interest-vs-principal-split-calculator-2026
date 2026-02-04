import { LoanSplitResult } from '../logic/loanSplitCalculations';

interface ResultsPanelProps { result: LoanSplitResult; }

const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Estimated Total Interest Paid</h2>
            <div className="hero-number">{fmt(result.totalInterestLow)} – {fmt(result.totalInterestHigh)}</div>
            <div className="hero-label">Total interest over the life of the loan</div>
            <div className="secondary-results">
                <div className="secondary-stat">
                    <div className="stat-value">{fmt(result.monthlyPaymentLow)} – {fmt(result.monthlyPaymentHigh)}</div>
                    <div className="stat-label">Monthly Payment</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{result.principalRatioHigh.toFixed(0)}% – {result.principalRatioLow.toFixed(0)}%</div>
                    <div className="stat-label">Principal Ratio</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{(100 - result.principalRatioLow).toFixed(0)}% – {(100 - result.principalRatioHigh).toFixed(0)}%</div>
                    <div className="stat-label">Interest Ratio</div>
                </div>
            </div>
        </div>
    );
}
