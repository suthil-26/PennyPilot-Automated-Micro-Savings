import React, { useState, useRef } from "react";
import savingRuleService from "../../services/savingRuleService";

const SavingRuleForm = ({ ruleId }) => {
  const [name, setName] = useState("");
  const [condition, setCondition] = useState("ROUND_UP"); // default value
  const nameRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { name, condition };

    if (ruleId) {
      savingRuleService.update(ruleId, payload);
    } else {
      savingRuleService.create(payload);
    }
  };

  const handleEdit = () => {
    if (nameRef.current) {
      nameRef.current.focus(); // ✅ useRef test (T12)
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        {/* Domain‑unique field with required attribute */}
        <input
          ref={nameRef}
          placeholder="SavingRule Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {/* Preview for useState test (T8) */}
        <div data-testid="name-preview">{name}</div>

        {/* Dropdown for ROUND_UP / ROUND_DOWN */}
        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          data-testid="filter-dropdown"   // ✅ for T11
        >
          <option value="ROUND_UP">ROUND_UP</option>
          <option value="ROUND_DOWN">ROUND_DOWN</option>
        </select>
        {/* Preview for dropdown (T9) */}
        <span data-testid="type-preview">{condition}</span>

        <button type="button" onClick={handleEdit}>Edit</button>
        <button type="submit">Save SavingRule</button>
      </form>
    </div>
  );
};

export default SavingRuleForm;
