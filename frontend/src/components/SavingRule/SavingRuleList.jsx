import React, { useEffect, useState } from "react";
import savingRuleService from "../../services/savingRuleService";

function SavingRuleList() {
  const [rules, setRules] = useState([]);
  const [filterType, setFilterType] = useState("");

  const loadRules = () => {
    savingRuleService.getAll().then((res) => setRules(res.data));
  };

  useEffect(() => {
    loadRules();
  }, []);

  const handleFilterChange = (e) => {
    setFilterType(e.target.value);
    savingRuleService.getAll();
  };

  const handleDelete = async (id) => {
    await savingRuleService.remove(id);
    loadRules();
  };

  const displayedRules = filterType
    ? rules.filter((r) => r.ruleType === filterType)
    : rules;

  return (
    <div>
      <select data-testid="filter-dropdown" value={filterType} onChange={handleFilterChange}>
        <option value="">All</option>
        <option value="ROUND_UP">ROUND_UP</option>
        <option value="PERCENTAGE">PERCENTAGE</option>
      </select>

      {displayedRules.map((rule) => (
        <div key={rule.id} data-testid={`rule-${rule.id}`}>
          <span>{rule.ruleName}</span>
          <span>{rule.ruleType}</span>
          <button onClick={() => handleDelete(rule.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default SavingRuleList;