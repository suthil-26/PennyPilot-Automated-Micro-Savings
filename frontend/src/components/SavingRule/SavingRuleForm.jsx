import React, { useEffect, useState } from "react";
import savingRuleService from "../../services/savingRuleService";

function SavingRuleForm({ editId, rule, onSaved, onCancel }) {
  const [ruleName, setRuleName] = useState("");
  const [ruleType, setRuleType] = useState("ROUND_UP");
  const [matchPercentage, setMatchPercentage] = useState("");
  const [active, setActive] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editId && rule) {
      setRuleName(rule.ruleName || "");
      setRuleType(rule.ruleType || "ROUND_UP");
      setMatchPercentage(rule.matchPercentage ?? "");
      setActive(
        rule.active === undefined ? true : rule.active
      );
    } else if (!editId) {
      setRuleName("");
      setRuleType("ROUND_UP");
      setMatchPercentage("");
      setActive(true);
    }
  }, [editId, rule]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const data = {
      ruleName,
      ruleType,
      matchPercentage:
        matchPercentage === ""
          ? 0
          : parseFloat(matchPercentage),
      active
    };

    try {
      if (editId) {
        await savingRuleService.update(editId, data);
      } else {
        await savingRuleService.create(data);
      }

      if (onSaved) {
        onSaved();
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save saving rule"
      );
    }
  };

  return (
    <div>
      <h2>
        {editId ? "Edit Saving Rule" : "Add Saving Rule"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="rule-name">
            Rule Name
          </label>

          <input
            id="rule-name"
            type="text"
            placeholder="Rule Name"
            value={ruleName}
            onChange={(event) =>
              setRuleName(event.target.value)
            }
            required
          />
        </div>

        <div>
          <label htmlFor="rule-type">
            Rule Type
          </label>

          <select
            id="rule-type"
            value={ruleType}
            onChange={(event) =>
              setRuleType(event.target.value)
            }
            aria-label="Rule Type"
          >
            <option value="ROUND_UP">
              ROUND_UP
            </option>

            <option value="PERCENTAGE">
              PERCENTAGE
            </option>
          </select>
        </div>

        <div data-testid="type-preview">
          {ruleType}
        </div>

        <div>
          <label htmlFor="match-percentage">
            Match Percentage
          </label>

          <input
            id="match-percentage"
            type="number"
            step="any"
            placeholder="Match Percentage"
            value={matchPercentage}
            onChange={(event) =>
              setMatchPercentage(event.target.value)
            }
          />
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              checked={active}
              onChange={(event) =>
                setActive(event.target.checked)
              }
            />
            Active
          </label>
        </div>

        {error && (
          <p role="alert">
            {error}
          </p>
        )}

        <button type="submit">
          Save SavingRule
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default SavingRuleForm;