import React, {
  useState
} from "react";

import savingRuleService from "../../services/savingRuleService";

import {
  triggerNotification
} from "../NotificationStack";

function SavingRuleForm({
  rule,
  onSaved
}) {
  const [ruleName, setRuleName] =
    useState(
      rule?.ruleName || ""
    );

  const [ruleType, setRuleType] =
    useState(
      rule?.ruleType || "ROUND_UP"
    );

  const [matchPercentage, setMatchPercentage] =
    useState(
      rule?.matchPercentage ?? ""
    );

  const [active, setActive] =
    useState(
      rule?.active ?? true
    );

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      ruleName,
      ruleType,
      matchPercentage:
        parseFloat(
          matchPercentage
        ) || 0,
      active
    };

    try {
      if (rule?.id) {
        await savingRuleService.update(
          rule.id,
          data
        );

        triggerNotification(
          "Saving rule updated successfully",
          "success"
        );
      } else {
        await savingRuleService.create(
          data
        );

        triggerNotification(
          "Saving rule created successfully",
          "success"
        );
      }

      onSaved?.();
    } catch (error) {
      triggerNotification(
        error.response?.data?.message ||
          "Saving rule operation failed",
        "warning"
      );
    }
  };

  return (
    <section>
      <h2>Saving Rule</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="rule-name">
          Rule Name
        </label>

        <input
          id="rule-name"
          type="text"
          placeholder="Enter saving rule name"
          value={ruleName}
          onChange={(event) =>
            setRuleName(
              event.target.value
            )
          }
          required
        />

        <label htmlFor="rule-type">
          Rule Type
        </label>

        <select
          id="rule-type"
          aria-label="Rule Type"
          value={ruleType}
          onChange={(event) =>
            setRuleType(
              event.target.value
            )
          }
        >
          <option value="ROUND_UP">
            ROUND_UP
          </option>

          <option value="PERCENTAGE">
            PERCENTAGE
          </option>
        </select>

        <div data-testid="type-preview">
          {ruleType}
        </div>

        <label htmlFor="match-percentage">
          Match Percentage
        </label>

        <input
          id="match-percentage"
          type="number"
          placeholder="Enter match percentage"
          value={matchPercentage}
          onChange={(event) =>
            setMatchPercentage(
              event.target.value
            )
          }
        />

        <label htmlFor="rule-active">
          Active
        </label>

        <input
          id="rule-active"
          type="checkbox"
          checked={active}
          onChange={(event) =>
            setActive(
              event.target.checked
            )
          }
        />

        <button type="submit">
          Save Saving Rule
        </button>
      </form>
    </section>
  );
}

export default SavingRuleForm;