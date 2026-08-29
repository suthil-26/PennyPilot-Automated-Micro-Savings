import React, { useState } from "react";
import savingRuleService from "../../services/savingRuleService";

const SavingRuleForm = ({ ruleId }) => {
  const [name, setName] = useState("");
  const [condition, setCondition] = useState("ROUND_UP"); // default value

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { name, condition };

    if (ruleId) {
      savingRuleService.update(ruleId, payload);
    } else {
      savingRuleService.create(payload);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        {/* Domain‑unique field with required attribute */}
        <input
          placeholder="SavingRule Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Dropdown for ROUND_UP / ROUND_DOWN */}
        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        >
          <option value="ROUND_UP">ROUND_UP</option>
          <option value="ROUND_DOWN">ROUND_DOWN</option>
        </select>

        <button type="submit">Save SavingRule</button>
      </form>
    </div>
  );
};

export default SavingRuleForm;
