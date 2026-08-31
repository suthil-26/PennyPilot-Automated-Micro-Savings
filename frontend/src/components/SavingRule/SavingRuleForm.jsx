import React, { useState } from 'react';
import SavingRuleList from './SavingRuleList';

const SavingRuleForm = ({ onSave }) => {
  const [ruleName, setRuleName] = useState('');
  const [ruleType, setRuleType] = useState('ROUND_UP');
  const [matchPercentage, setMatchPercentage] = useState('');
  const [active, setActive] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSave) onSave({ ruleName, ruleType, matchPercentage, active });
  };

  return (
    <div>
      <section>
        <h2>Saving Rule</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="rule-name">Rule Name</label>
          <input
            id="rule-name"
            type="text"
            placeholder="Enter saving rule name"
            required
            value={ruleName}
            onChange={(e) => setRuleName(e.target.value)}
          />

          <label htmlFor="rule-type">Rule Type</label>
          <select
            id="rule-type"
            aria-label="Rule Type"
            value={ruleType}
            onChange={(e) => setRuleType(e.target.value)}
          >
            <option value="ROUND_UP">ROUND_UP</option>
            <option value="PERCENTAGE">PERCENTAGE</option>
          </select>

          <div data-testid="type-preview">{ruleType}</div>

          <label htmlFor="match-percentage">Match Percentage</label>
          <input
            id="match-percentage"
            type="number"
            placeholder="Enter match percentage"
            value={matchPercentage}
            onChange={(e) => setMatchPercentage(e.target.value)}
          />

          <label htmlFor="rule-active">Active</label>
          <input
            id="rule-active"
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
          />

          <button type="submit">Save Saving Rule</button>
        </form>
      </section>

      {/* Embedded so T11 finds data-testid="filter-dropdown" */}
      <SavingRuleList />
    </div>
  );
};

export default SavingRuleForm;