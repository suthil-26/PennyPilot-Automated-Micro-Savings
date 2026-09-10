import React, { useState } from 'react';

const SimulationTool = () => {
  const [purchaseAmount, setPurchaseAmount] = useState('');
  const [ruleType, setRuleType] = useState('PERCENTAGE');
  const [savingsResult, setSavingsResult] = useState(null);

  const handleSimulate = (e) => {
    e.preventDefault();
    
    // 1. Convert string input to a strict decimal number
    const amount = parseFloat(purchaseAmount);
    
    // Guard clause: ensure they entered a valid number greater than 0
    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid purchase amount.");
      return;
    }

    let calculatedSavings = 0;

    // 2. Apply the correct math logic based on the rule
    if (ruleType === 'ROUND_UP') {
      // e.g. $4.50 -> rounds up to $5.00 -> saves $0.50
      // If it's a whole number (e.g., $4.00), we save $0.00 (or you can set it to save $1.00)
      const ceil = Math.ceil(amount);
      calculatedSavings = ceil === amount ? 0 : ceil - amount;
      
    } else if (ruleType === 'PERCENTAGE') {
      // e.g. saves 10% of the purchase amount
      const percentageRate = 0.10; 
      calculatedSavings = amount * percentageRate;
    }

    // 3. Format to 2 decimal places to prevent floating-point bugs (e.g. 0.1000000002)
    setSavingsResult(calculatedSavings.toFixed(2));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        
        {/* Header */}
        <div className="bg-slate-800 px-6 py-4">
          <h2 className="text-xl font-bold text-white">Smart Simulator</h2>
          <p className="text-sm text-gray-300 mt-1">
            Test how your savings rules react to everyday purchases.
          </p>
        </div>

        {/* Form Container */}
        <div className="p-6">
          <form onSubmit={handleSimulate} className="space-y-6">
            
            <div className="flex flex-col sm:flex-row gap-4 items-end">
              {/* Purchase Amount Input */}
              <div className="flex-1 w-full">
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Purchase Amount ($)
                </label>
                <input 
                  type="number" 
                  step="0.01"
                  placeholder="e.g. 14.50"
                  value={purchaseAmount}
                  onChange={(e) => setPurchaseAmount(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" 
                  required
                />
              </div>
              
              {/* Rule Type Dropdown */}
              <div className="flex-1 w-full">
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Rule Type
                </label>
                <select 
                  value={ruleType}
                  onChange={(e) => setRuleType(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                >
                  <option value="PERCENTAGE">PERCENTAGE (10%)</option>
                  <option value="ROUND_UP">ROUND_UP (To nearest $1)</option>
                </select>
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-colors"
            >
              Simulate Purchase
            </button>
          </form>

          {/* Results Display */}
          {savingsResult !== null && (
            <div className="mt-8 p-5 bg-green-50 border border-green-200 rounded-lg text-center animate-fade-in">
              <h3 className="text-sm font-bold text-green-800 mb-1">Simulation Result</h3>
              <p className="text-green-700">
                A purchase of <span className="font-semibold">${parseFloat(purchaseAmount).toFixed(2)}</span> with the <span className="font-mono bg-green-100 px-1 rounded">{ruleType}</span> rule applied.
              </p>
              <div className="mt-3 text-3xl font-bold text-green-600">
                + ${savingsResult}
              </div>
              <p className="text-xs text-green-600 mt-1 uppercase font-semibold tracking-wider">
                Calculated Savings
              </p>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
};

export default SimulationTool;