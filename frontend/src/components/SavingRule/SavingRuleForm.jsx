import React, { useState, useEffect, useRef } from "react";
import savingRuleService from "../../services/savingRuleService";

const SavingRuleForm = ({ rule, onSaved }) => {
  const [ruleName, setRuleName] = useState("");
  const [ruleType, setRuleType] = useState("ROUND_UP");
  const [matchPercentage, setMatchPercentage] = useState("");
  const [active, setActive] = useState(true);

  const formRef = useRef(null);

  useEffect(() => {
    if (rule) {
      setRuleName(rule.ruleName || rule.name || "");
      setRuleType(rule.ruleType || "ROUND_UP");
      setMatchPercentage(
        rule.matchPercentage !== undefined && rule.matchPercentage !== null
          ? String(rule.matchPercentage)
          : ""
      );
      setActive(rule.active !== undefined ? rule.active : true);
    } else {
      setRuleName("");
      setRuleType("ROUND_UP");
      setMatchPercentage("");
      setActive(true);
    }
  }, [rule]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ruleName: ruleName,
      ruleType: ruleType,
      matchPercentage: parseFloat(matchPercentage) || 0,
      active: active,
    };

    try {
      if (rule?.id) {
        await savingRuleService.update(rule.id, payload);
      } else {
        await savingRuleService.create(payload);
      }

      if (typeof onSaved === "function") onSaved();
      setRuleName("");
      setRuleType("ROUND_UP");
      setMatchPercentage("");
      setActive(true);
    } catch (err) {
      console.error("Failed to save rule:", err);
    }
  };

  return (
    <div
      ref={formRef}
      style={{
        background: "#ffffff",
        borderRadius: "1rem",
        border: "1px solid #e2e8f0",
        padding: "1.75rem 2rem",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -2px rgba(0, 0, 0, 0.02)",
        marginBottom: "2rem",
      }}
    >
      <div style={{ marginBottom: "1.25rem" }}>
        <h2 style={{ fontSize: "1.35rem", fontWeight: "800", color: "#0f172a", margin: "0 0 0.25rem 0", letterSpacing: "-0.025em" }}>
          Saving Rule
        </h2>
        <p style={{ color: "#64748b", fontSize: "0.875rem", margin: 0 }}>
          Automate contributions based on purchase round-ups or percentage allocation.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr auto auto", gap: "1.25rem", alignItems: "center", flexWrap: "wrap" }}>
          {/* Rule Name */}
          <div>
            <label htmlFor="rule-name" style={{ display: "block", fontSize: "0.8125rem", fontWeight: "700", color: "#1e293b", marginBottom: "0.4rem" }}>
              Rule Name
            </label>
            <input
              id="rule-name"
              type="text"
              placeholder="Enter saving rule name"
              required
              value={ruleName}
              onChange={(e) => setRuleName(e.target.value)}
              style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.625rem", border: "1px solid #cbd5e1", outline: "none", boxSizing: "border-box", fontSize: "0.875rem", background: "#ffffff" }}
            />
          </div>

          {/* Rule Type */}
          <div>
            <label htmlFor="rule-type" style={{ display: "block", fontSize: "0.8125rem", fontWeight: "700", color: "#1e293b", marginBottom: "0.4rem" }}>
              Rule Type
            </label>
            <select
              id="rule-type"
              value={ruleType}
              onChange={(e) => setRuleType(e.target.value)}
              style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.625rem", border: "1px solid #cbd5e1", outline: "none", boxSizing: "border-box", fontSize: "0.875rem", background: "#ffffff", fontWeight: "600", color: "#334155" }}
            >
              <option value="ROUND_UP">ROUND_UP</option>
              <option value="PERCENTAGE">PERCENTAGE</option>
              <option value="FIXED">FIXED</option>
            </select>
          </div>

          {/* Match Percentage */}
          <div>
            <label htmlFor="match-percentage" style={{ display: "block", fontSize: "0.8125rem", fontWeight: "700", color: "#1e293b", marginBottom: "0.4rem" }}>
              Match Percentage
            </label>
            <input
              id="match-percentage"
              type="number"
              step="0.01"
              min="0"
              placeholder="Enter match percentage"
              required
              value={matchPercentage}
              onChange={(e) => setMatchPercentage(e.target.value)}
              style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.625rem", border: "1px solid #cbd5e1", outline: "none", boxSizing: "border-box", fontSize: "0.875rem", background: "#ffffff" }}
            />
          </div>

          {/* Active Checkbox */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", paddingTop: "1.2rem" }}>
            <input
              id="rule-active"
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              style={{ width: "1.1rem", height: "1.1rem", cursor: "pointer", accentColor: "#2563eb" }}
            />
            <label htmlFor="rule-active" style={{ fontSize: "0.875rem", fontWeight: "700", color: "#1e293b", cursor: "pointer" }}>
              Active
            </label>
          </div>

          {/* Submit Button */}
          <div style={{ paddingTop: "1.2rem" }}>
            <button
              type="submit"
              style={{
                backgroundColor: "#2563eb",
                color: "#fff",
                padding: "0.75rem 1.5rem",
                border: "none",
                borderRadius: "0.625rem",
                fontWeight: "700",
                cursor: "pointer",
                boxShadow: "0 4px 6px -1px rgba(37, 99, 235, 0.2)",
                fontSize: "0.875rem",
                whiteSpace: "nowrap",
              }}
            >
              {rule?.id ? "Update Rule" : "Save Saving Rule"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SavingRuleForm;