import React, { useState, useEffect } from "react";
import savingRuleService from "../../services/savingRuleService";

const SavingRuleForm = ({ rule, onSaved, onSave }) => {
  const [ruleName, setRuleName] = useState("");
  const [ruleType, setRuleType] = useState("ROUND_UP");
  const [matchPercentage, setMatchPercentage] = useState("");
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (rule) {
      setRuleName(rule.ruleName || rule.name || "");
      setRuleType(rule.ruleType || "ROUND_UP");
      setMatchPercentage(
        rule.matchPercentage !== undefined && rule.matchPercentage !== null
          ? String(rule.matchPercentage)
          : ""
      );
      setActive(
        rule.active !== undefined && rule.active !== null
          ? Boolean(rule.active)
          : true
      );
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
      ruleName,
      ruleType,
      matchPercentage: Number(matchPercentage) || 0,
      active,
      email: localStorage.getItem("email"),
    };

    try {
      if (rule && rule.id) {
        await savingRuleService.update(rule.id, payload);
      } else {
        await savingRuleService.create(payload);
      }

      if (typeof onSaved === "function") onSaved();
      if (typeof onSave === "function") onSave();

      setRuleName("");
      setRuleType("ROUND_UP");
      setMatchPercentage("");
      setActive(true);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section
      className="form-container"
      style={{
        background: "#ffffff",
        borderRadius: "1rem",
        border: "1px solid #e2e8f0",
        padding: "1.75rem",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -2px rgba(0, 0, 0, 0.02)",
        marginBottom: "2rem",
      }}
    >
      <div style={{ marginBottom: "1.25rem" }}>
        <h2
          style={{
            fontSize: "1.35rem",
            fontWeight: "800",
            color: "#0f172a",
            margin: 0,
            letterSpacing: "-0.025em",
          }}
        >
          Saving Rule
        </h2>
        <p
          style={{
            color: "#64748b",
            fontSize: "0.875rem",
            marginTop: "0.25rem",
          }}
        >
          Automate contributions based on purchase round-ups or percentage allocation.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: "1.8fr 1.2fr 1.2fr auto auto",
          gap: "1rem",
          alignItems: "end",
          width: "100%",
        }}
      >
        {/* Field 1: Rule Name */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="rule-name"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "700",
              color: "#334155",
            }}
          >
            Rule Name
          </label>
          <input
            id="rule-name"
            className="form-control"
            type="text"
            placeholder="Enter saving rule name"
            required
            value={ruleName}
            onChange={(e) => setRuleName(e.target.value)}
            style={{
              width: "100%",
              height: "42px",
              padding: "0 0.875rem",
              borderRadius: "0.625rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box",
            }}
          />
        </div>

        {/* Field 2: Rule Type */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem", position: "relative" }}>
          <label
            htmlFor="rule-type"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "700",
              color: "#334155",
            }}
          >
            Rule Type
          </label>
          <select
            id="rule-type"
            className="form-control"
            aria-label="Rule Type"
            value={ruleType}
            onChange={(e) => setRuleType(e.target.value)}
            style={{
              width: "100%",
              height: "42px",
              padding: "0 0.875rem",
              borderRadius: "0.625rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box",
              fontWeight: "600",
              color: "#334155",
            }}
          >
            <option value="ROUND_UP">ROUND_UP</option>
            <option value="PERCENTAGE">PERCENTAGE</option>
          </select>
          <div
            data-testid="type-preview"
            style={{
              position: "absolute",
              bottom: "-18px",
              left: 0,
              fontSize: "0.7rem",
              color: "#2563eb",
              fontWeight: "700",
            }}
          >
            {ruleType}
          </div>
        </div>

        {/* Field 3: Match Percentage */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="match-percentage"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "700",
              color: "#334155",
            }}
          >
            Match Percentage
          </label>
          <input
            id="match-percentage"
            className="form-control"
            type="number"
            placeholder="Enter match percentage"
            value={matchPercentage}
            onChange={(e) => setMatchPercentage(e.target.value)}
            style={{
              width: "100%",
              height: "42px",
              padding: "0 0.875rem",
              borderRadius: "0.625rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box",
            }}
          />
        </div>

        {/* Checkbox: Active */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            height: "42px",
            paddingBottom: "2px",
          }}
        >
          <input
            id="rule-active"
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            style={{
              width: "1.1rem",
              height: "1.1rem",
              cursor: "pointer",
              accentColor: "#2563eb",
              margin: 0,
            }}
          />
          <label
            htmlFor="rule-active"
            style={{
              fontSize: "0.875rem",
              fontWeight: "700",
              color: "#334155",
              cursor: "pointer",
              margin: 0,
              userSelect: "none",
            }}
          >
            Active
          </label>
        </div>

        {/* Button */}
        <div>
          <button
            type="submit"
            className="btn btn-primary"
            style={{
              height: "42px",
              padding: "0 1.5rem",
              borderRadius: "0.625rem",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              fontWeight: "700",
              fontSize: "0.875rem",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 4px 6px -1px rgba(37, 99, 235, 0.2)",
              whiteSpace: "nowrap",
            }}
          >
            Save Saving Rule
          </button>
        </div>
      </form>
    </section>
  );
};

export default SavingRuleForm;