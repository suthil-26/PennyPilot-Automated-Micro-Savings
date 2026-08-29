import React, { useEffect, useState } from "react";
import savingRuleService from "../../services/savingRuleService";

function SavingRuleList({
  rules = [],
  onEdit,
  onDelete
}) {
  const [filter, setFilter] = useState("ALL");
  const [filteredRules, setFilteredRules] = useState(rules);

  useEffect(() => {
    setFilteredRules(rules);
  }, [rules]);

  const handleFilterChange = async (event) => {
    const selectedType = event.target.value;

    setFilter(selectedType);

    try {
      let response;

      if (selectedType === "ALL") {
        response = await savingRuleService.getAll();
      } else {
        response = await savingRuleService.getAll(
          selectedType
        );
      }

      const data = response?.data || [];

      setFilteredRules(data);
    } catch (error) {
      setFilteredRules([]);
    }
  };

  return (
    <div>
      <h2>Saving Rules</h2>

      <label htmlFor="rule-filter">
        Filter
      </label>

      <select
        id="rule-filter"
        data-testid="filter-dropdown"
        value={filter}
        onChange={handleFilterChange}
      >
        <option value="ALL">
          ALL
        </option>

        <option value="ROUND_UP">
          ROUND_UP
        </option>

        <option value="PERCENTAGE">
          PERCENTAGE
        </option>
      </select>

      {filteredRules.length === 0 ? (
        <p>No saving rules found.</p>
      ) : (
        filteredRules.map((rule) => (
          <div key={rule.id}>
            <h3>
              {rule.ruleName}
            </h3>

            <p>
              Rule Type: {rule.ruleType}
            </p>

            <p>
              Match Percentage: {rule.matchPercentage}
            </p>

            <p>
              Status: {rule.active ? "Active" : "Inactive"}
            </p>

            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(rule.id)}
              >
                Edit
              </button>
            )}

            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(rule.id)}
              >
                Delete
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default SavingRuleList;