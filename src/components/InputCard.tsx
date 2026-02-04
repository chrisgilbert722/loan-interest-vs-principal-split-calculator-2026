import { LoanSplitInput } from '../logic/loanSplitCalculations';

interface InputCardProps {
    inputs: LoanSplitInput;
    setInputs: React.Dispatch<React.SetStateAction<LoanSplitInput>>;
}

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group">
                    <label>Loan Amount ($)</label>
                    <input type="number" min="0" step="5000" value={inputs.loanAmount} onChange={e => setInputs(prev => ({ ...prev, loanAmount: Number(e.target.value) }))} />
                </div>
                <div className="input-group">
                    <label>Interest Rate Tier</label>
                    <select value={inputs.rateTier} onChange={e => setInputs(prev => ({ ...prev, rateTier: e.target.value }))}>
                        <option value="mortgage-excellent">Mortgage – Excellent Credit (5.5% – 7.0%)</option>
                        <option value="mortgage-good">Mortgage – Good Credit (6.5% – 8.0%)</option>
                        <option value="mortgage-fair">Mortgage – Fair Credit (7.5% – 9.5%)</option>
                        <option value="auto-excellent">Auto – Excellent Credit (4.5% – 6.5%)</option>
                        <option value="auto-good">Auto – Good Credit (6.0% – 8.5%)</option>
                        <option value="auto-fair">Auto – Fair Credit (8.0% – 12.0%)</option>
                        <option value="personal-excellent">Personal – Excellent Credit (7.0% – 10.0%)</option>
                        <option value="personal-good">Personal – Good Credit (10.0% – 15.0%)</option>
                        <option value="personal-fair">Personal – Fair Credit (15.0% – 22.0%)</option>
                        <option value="student">Student Loan (5.0% – 8.0%)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label>Loan Term (Years)</label>
                    <input type="number" min="1" max="30" step="1" value={inputs.termYears} onChange={e => setInputs(prev => ({ ...prev, termYears: Number(e.target.value) }))} />
                </div>
            </div>
        </div>
    );
}
