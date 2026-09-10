import React, { useState } from 'react';

const SavingRulesPage = () => {
  const [formData, setFormData] = useState({
    ruleName: '',
    ruleType: 'ROUND_UP',
    matchPercentage: '',
    isActive: true,
  });

  const [filter, setFilter] = useState('All');

  // Mock data based on your screenshot's list
  const rules = [
    { id: 1, name: 'Salary Saving', type: 'PERCENTAGE', percentage: 10, active: true },
    { id: 2, name: 'Coffee Round-Up', type: 'ROUND_UP', percentage: 0, active: true },
    { id: 3, name: 'Freelance Tax', type: 'PERCENTAGE', percentage: 25, active: false },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Saving Rule:', formData);
    // Add dispatch action here
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* CREATE RULE FORM CARD */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-5 border-b pb-2">Create Saving Rule</h2>
          
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-5 items-end">
            <div className="flex-1 w-full">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Rule Name</label>
              <input 
                type="text" 
                placeholder="e.g. Salary Saving"
                value={formData.ruleName}
                onChange={(e) => setFormData({...formData, ruleName: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" 
              />
            </div>
            
            <div className="w-full md:w-48">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Rule Type</label>
              <select 
                value={formData.ruleType}
                onChange={(e) => setFormData({...formData, ruleType: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
              >
                <option value="ROUND_UP">ROUND_UP</option>
                <option value="PERCENTAGE">PERCENTAGE</option>
                <option value="FIXED_AMOUNT">FIXED_AMOUNT</option>
              </select>
            </div>

            <div className="w-full md:w-48">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Match Percentage</label>
              <input 
                type="number" 
                placeholder="e.g. 10"
                value={formData.matchPercentage}
                disabled={formData.ruleType === 'ROUND_UP'}
                onChange={(e) => setFormData({...formData, matchPercentage: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 outline-none transition-all" 
              />
            </div>

            <div className="flex items-center h-10 mb-1">
              <label className="flex items-center cursor-pointer gap-2">
                <input 
                  type="checkbox" 
                  checked={formData.isActive}
                  onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                  className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Active</span>
              </label>
            </div>

            <button 
              type="submit" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-semibold shadow-sm transition-colors h-[42px] mb-[2px]"
            >
              Save Rule
            </button>
          </form>
        </section>

        {/* RULES LIST CARD */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <h2 className="text-xl font-bold text-gray-800">Saving Rules List</h2>
            
            <div className="flex items-center gap-3">
              <label className="text-sm font-medium text-gray-700">Filter Rules:</label>
              <select 
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
              >
                <option value="All">All Rules</option>
                <option value="Active">Active Only</option>
                <option value="Inactive">Inactive Only</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-600 text-sm font-semibold border-y border-gray-200">
                  <th className="py-3 px-4">Rule Name</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Match %</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {rules.map((rule) => (
                  <tr key={rule.id} className="border-b border-gray-100 hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-medium text-gray-800">{rule.name}</td>
                    <td className="py-3 px-4 text-gray-600">
                      <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-mono">
                        {rule.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      {rule.type === 'PERCENTAGE' ? `${rule.percentage}%` : '-'}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        rule.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {rule.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="py-3 px-4 flex justify-center gap-2">
                      <button className="text-blue-600 hover:bg-blue-50 px-2 py-1 rounded transition-colors">
                        Edit
                      </button>
                      <button className="text-red-600 hover:bg-red-50 px-2 py-1 rounded transition-colors">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </div>
  );
};

export default SavingRulesPage;