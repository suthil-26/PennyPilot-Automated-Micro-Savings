import React, { useState } from 'react';

const SimulationTool = () => {
  const [purchaseAmount, setPurchaseAmount] = useState('');
  const [ruleType, setRuleType] = useState('PERCENTAGE');
  const [savingsResult, setSavingsResult] = useState(null);

  const handleSimulate = (e) => {
    e.preventDefault();
    const amount = parseFloat(purchaseAmount);
    if (isNaN(amount) || amount <= 0) return;

    let calculatedSavings = 0;
    if (ruleType === 'ROUND_UP') {
      const ceil = Math.ceil(amount);
      calculatedSavings = ceil === amount ? 0 : ceil - amount;
    } else if (ruleType === 'PERCENTAGE') {
      calculatedSavings = amount * 0.10;
    }
    setSavingsResult(calculatedSavings.toFixed(2));
  };

  return (
    <main>
      <div className="table-container">
        <h2>Smart Simulator</h2>
        <p style={{ marginBottom: '1.5rem', color: 'var(--nav-link-muted)' }}>
          Test how your savings rules react to everyday purchases.
        </p>

        <form onSubmit={handleSimulate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Purchase Amount ($)
            </label>
            <input 
              type="number" 
              step="0.01"
              value={purchaseAmount}
              onChange={(e) => setPurchaseAmount(e.target.value)}
              className="form-control"
              required
            />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Rule Type
            </label>
            <select 
              value={ruleType}
              onChange={(e) => setRuleType(e.target.value)}
              className="form-control"
            >
              <option value="PERCENTAGE">PERCENTAGE (10%)</option>
              <option value="ROUND_UP">ROUND_UP</option>
            </select>
          </div>

          <div style={{ marginTop: '1rem' }}>
            <button type="submit" className="btn btn-primary">
              Simulate Purchase
            </button>
          </div>
        </form>

        {savingsResult !== null && (
          <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#e8f5e9', borderLeft: '4px solid #4caf50', borderRadius: '4px' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#2e7d32' }}>Simulation Result</h3>
            <p>A purchase of ${parseFloat(purchaseAmount).toFixed(2)} with the {ruleType} rule applied.</p>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2e7d32', margin: '0.5rem 0' }}>
              + ${savingsResult}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default SimulationTool;