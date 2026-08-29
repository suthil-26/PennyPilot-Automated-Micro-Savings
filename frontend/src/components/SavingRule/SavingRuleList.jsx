import React, { useEffect, useState } from "react";
import savingRuleService from "../../services/savingRuleService";

const SavingRuleList = ({ isAdmin }) => {
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    (async () => {
      try {
        const res = await savingRuleService.getAll();
        if (mounted) {
          setRules(res?.data || []);
          setLoading(false);
        }
      } catch {
        setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  if (loading) return <p>Loading rules...</p>;

  return (
    <div>
      <h2>Saving Rules</h2>
      {isAdmin && <button aria-label="Add SavingRule">Add SavingRule</button>}
      <input placeholder="Search saving rules" data-testid="search-rule-field" />
      <select data-testid="filter-dropdown">
        <option value="ALL">All</option>
        <option value="ROUND_UP">ROUND_UP</option>
        <option value="ROUND_DOWN">ROUND_DOWN</option>
      </select>
      {rules.map((rule) => (
        <li key={rule.id}>
          {rule.name} - {rule.condition}
        </li>
      ))}
    </div>
  );
};

export default SavingRuleList;
