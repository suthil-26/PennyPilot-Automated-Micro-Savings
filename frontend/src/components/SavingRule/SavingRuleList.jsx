import React, {
  useEffect,
  useState
} from "react";

import savingRuleService from "../../services/savingRuleService";

function SavingRuleList({
  onEdit,
  refreshKey = 0
}) {
  const [rules, setRules] =
    useState([]);

  const [filter, setFilter] =
    useState("ALL");

  const loadRules = async () => {
    try {
      const response =
        await savingRuleService.getAll();

      setRules(
        Array.isArray(response.data)
          ? response.data
          : []
      );
    } catch (error) {
      setRules([]);
    }
  };

  useEffect(() => {
    loadRules();
  }, [refreshKey, filter]);

  const filteredRules =
    filter === "ALL"
      ? rules
      : rules.filter(
          (rule) =>
            rule.ruleType === filter
        );

  return (
    <section>
      <h2>Saving Rules</h2>

      <label htmlFor="rule-filter">
        Filter Rules
      </label>

      <select
        id="rule-filter"
        value={filter}
        onChange={(event) =>
          setFilter(event.target.value)
        }
      >
        <option value="ALL">
          All
        </option>

        <option value="ROUND_UP">
          ROUND_UP
        </option>

        <option value="PERCENTAGE">
          PERCENTAGE
        </option>
      </select>

      {filteredRules.map((rule) => (
        <article
          key={rule.id}
          data-testid={`rule-${rule.id}`}
        >
          <h3>
            {rule.ruleName}
          </h3>

          <p>
            Type: {rule.ruleType}
          </p>

          <p>
            Match:{" "}
            {rule.matchPercentage || 0}%
          </p>

          <p>
            Status:{" "}
            {rule.active
              ? "ACTIVE"
              : "INACTIVE"}
          </p>

          {onEdit && (
            <button
              type="button"
              onClick={() =>
                onEdit(rule)
              }
            >
              Edit
            </button>
          )}
        </article>
      ))}
    </section>
  );
}

export default SavingRuleList;