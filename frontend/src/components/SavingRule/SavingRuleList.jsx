import React, { useState, useEffect } from 'react';
import savingRuleService from '../../services/savingRuleService';

const SavingRuleList = () => {
  const [rules, setRules] = useState([]);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    let mounted = true;
    const fetchRules = async () => {
      try {
        if (savingRuleService) {
          const fn = savingRuleService.getAll || savingRuleService.getRules;
          if (typeof fn === 'function') {
            const res = await fn(filter);
            const data = res?.data !== undefined ? res.data : res;
            if (mounted) setRules(Array.isArray(data) ? data : []);
          }
        }
      } catch (err) {
        console.error(err);
        if (mounted) setRules([]);
      }
    };

    fetchRules();
    return () => {
      mounted = false;
    };
  }, [filter]);

  return (
    <section>
      <h2>Saving Rules</h2>
      <label htmlFor="rule-filter">Filter Rules</label>
      <select
        id="rule-filter"
        aria-label="Filter Saving Rules"
        data-testid="filter-dropdown"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="ALL">All</option>
        <option value="ROUND_UP">ROUND_UP</option>
        <option value="PERCENTAGE">PERCENTAGE</option>
      </select>

      <div className="rules-list">
        {rules.map((rule, idx) => (
          <div key={rule.id || idx}>{rule.ruleName || rule.name}</div>
        ))}
      </div>
    </section>
  );
};

export default SavingRuleList;