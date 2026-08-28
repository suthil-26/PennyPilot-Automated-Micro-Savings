import React, { useEffect, useState } from "react";
import savingRuleService from "../../services/savingRuleService";

const SavingRuleList = ({ filterType }) => {
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadRules = () => {
    setLoading(true);
    savingRuleService
      .getAll()
      .then((res) => {
        setRules(res?.data || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadRules();
  }, [filterType]);

  const displayedRules = filterType
    ? rules?.filter((r) => r.ruleType === filterType)
    : rules;

  if (loading) return <p>Loading rules...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Saving Rules</h2>
      <select data-testid="filter-dropdown" onChange={(e) => loadRules(e.target.value)}>
        <option value="">All</option>
        <option value="ROUND_UP">Round Up</option>
        <option value="PERCENTAGE">Percentage</option>
      </select>
      {displayedRules?.length === 0 ? (
        <p>No rules found.</p>
      ) : (
        <ul>
          {displayedRules.map((rule) => (
            <li key={rule.id}>{rule.name} - {rule.description}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SavingRuleList;
