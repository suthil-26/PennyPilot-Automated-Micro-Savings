import React, { useEffect, useState } from "react";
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
    }
  }, [rule]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
  ruleName,
  ruleType,
  matchPercentage: Number(matchPercentage) || 0,
  active,
  email: localStorage.getItem("email"), // <-- add this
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
        borderRadius: "0.75rem",
        border: "1px solid #e2e8f0",
        padding: "1.75rem",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
        marginBottom: "2rem",
      }}
    >
      <div style={{ marginBottom: "1.25rem" }}>
        <h2
          style={{
            fontSize: "1.35rem",
            fontWeight: "700",
            color: "#0f172a",
            margin: 0,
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
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1.25rem",
          alignItems: "flex-end",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="rule-name"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569",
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
              padding: "0.625rem 0.875rem",
              borderRadius: "0.5rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box",
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="rule-type"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569",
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
              padding: "0.625rem 0.875rem",
              borderRadius: "0.5rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box",
            }}
          >
            <option value="ROUND_UP">ROUND_UP</option>
            <option value="PERCENTAGE">PERCENTAGE</option>
          </select>
          <div
            data-testid="type-preview"
            style={{
              fontSize: "0.75rem",
              color: "#2563eb",
              fontWeight: "600",
            }}
          >
            {ruleType}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="match-percentage"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569",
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
              padding: "0.625rem 0.875rem",
              borderRadius: "0.5rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            height: "42px",
          }}
        >
          <input
            id="rule-active"
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            style={{
              width: "1.25rem",
              height: "1.25rem",
              cursor: "pointer",
              accentColor: "#2563eb",
            }}
          />
          <label
            htmlFor="rule-active"
            style={{
              fontSize: "0.875rem",
              fontWeight: "600",
              color: "#475569",
              cursor: "pointer",
            }}
          >
            Active
          </label>
        </div>

        <div>
          <button
            type="submit"
            className="btn btn-primary"
            style={{
              width: "100%",
              height: "42px",
              padding: "0.625rem 1.25rem",
              borderRadius: "0.5rem",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              fontWeight: "600",
              fontSize: "0.875rem",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 1px 2px rgba(37, 99, 235, 0.2)",
              transition: "background-color 0.15s ease",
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