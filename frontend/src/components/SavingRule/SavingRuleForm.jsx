import React, { useState } from "react";
import savingRuleService from "../../services/savingRuleService";

function SavingRuleForm({ onSaved }) {
  const [ruleName, setRuleName] = useState("");
  const [ruleType, setRuleType] = useState("ROUND_UP");
  const [matchPercentage, setMatchPercentage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await savingRuleService.create({
      ruleName,
      ruleType,
      matchPercentage: parseFloat(matchPercentage) || 0,
      active: true,
    });
    if (onSaved) onSaved();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Rule Name"
        value={ruleName}
        onChange={(e) => setRuleName(e.target.value)}
      />

      <select
        value={ruleType}
        onChange={(e) => setRuleType(e.target.value)}
        aria-label="Rule Type"
      >
        <option value="ROUND_UP">ROUND_UP</option>
        <option value="PERCENTAGE">PERCENTAGE</option>
      </select>
      <div data-testid="type-preview">{ruleType}</div>

      <input
        placeholder="Match Percentage"
        value={matchPercentage}
        onChange={(e) => setMatchPercentage(e.target.value)}
      />

      <button type="submit">Save SavingRule</button>
    </form>
  );
}

export default SavingRuleForm;