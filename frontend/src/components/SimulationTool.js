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
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      {/* Main Card Container */}
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
        
        {/* Header Section */}
        <div className="bg-slate-800 px-6 py-4">
          <h2 className="text-2xl font-bold text-white">Smart Simulator</h2>
          <p className="text-sm text-gray-300 mt-1">
            Test how your savings rules react to everyday purchases.
          </p>
        </div>

        {/* Form Section */}
        <div className="p-6">
          <form onSubmit={handleSimulate} className="flex flex-col gap-5">
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Purchase Amount ($)
              </label>
              <input 
                type="number" 
                step="0.01"
                placeholder="e.g. 1.30"
                value={purchaseAmount}
                onChange={(e) => setPurchaseAmount(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" 
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Rule Type
              </label>
              <select 
                value={ruleType}
                onChange={(e) => setRuleType(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                <option value="PERCENTAGE">PERCENTAGE (10%)</option>
                <option value="ROUND_UP">ROUND_UP</option>
              </select>
            </div>

            <button 
              type="submit" 
              className="mt-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-colors"
            >
              Simulate Purchase
            </button>
          </form>

          {/* Results Section */}
          {savingsResult !== null && (
            <div className="mt-6 p-5 bg-green-50 border border-green-200 rounded-lg text-center">
              <h3 className="text-lg font-bold text-green-800 border-b border-green-200 pb-2 mb-3">
                Simulation Result
              </h3>
              <p className="text-green-700 text-sm">
                A purchase of ${parseFloat(purchaseAmount).toFixed(2)} with the {ruleType} rule applied.
              </p>
              <div className="mt-2 text-3xl font-bold text-green-600">
                + ${savingsResult}
              </div>
              <p className="text-xs text-green-600 mt-1 font-semibold uppercase">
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