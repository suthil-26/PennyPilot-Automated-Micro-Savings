import React, { useState, useRef } from "react";
import savingRuleService from "../../services/savingRuleService";

const SavingRuleForm = ({ ruleId }) => {
  const [name, setName] = useState("");
  const [condition, setCondition] = useState("ROUND_UP");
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
      nameRef.current.focus();
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        ref={nameRef}
        placeholder="SavingRule Name"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <div data-testid="name-preview">{name}</div>

      <select
        value={condition}
        onChange={(e) => setCondition(e.target.value)}
        data-testid="filter-dropdown"
      >
        <option value="ROUND_UP">ROUND_UP</option>
        <option value="ROUND_DOWN">ROUND_DOWN</option>
      </select>
      <span data-testid="type-preview">{condition}</span>

      <button type="button" onClick={handleEdit}>Edit</button>
      <button type="submit">Save SavingRule</button>
    </form>
  );
};

export default SavingRuleForm;
