import React, { useEffect, useState } from "react";
import savingRuleService from "../../services/savingRuleService";

const SavingRuleList = ({ onEdit, refreshKey }) => {
  const [rules, setRules] = useState([]);
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    let mounted = true;

    const fetchRules = async () => {
      try {
        const fn = savingRuleService.getAll || savingRuleService.getRules;

        if (typeof fn === "function") {
          const res = await fn(filter);
          const data = res?.data !== undefined ? res.data : res;

          if (mounted) {
            setRules(Array.isArray(data) ? data : []);
          }
        }
      } catch (err) {
        console.error(err);
        if (mounted) setRules([]);
      }
    };

    fetchRules();

    return () => {
      mounted = false;
    };
  }, [filter, refreshKey]);

  const filteredRules = rules.filter((rule) => {
    const activeMatch =
      filter === "ALL" ||
      rule.ruleType === filter ||
      (filter === "ALL" && true);

    return activeMatch;
  });

  return (
    <section
      className="table-container"
      style={{
        background: "#ffffff",
        borderRadius: "0.75rem",
        border: "1px solid #e2e8f0",
        padding: "1.75rem",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
        marginTop: "1.5rem",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.5rem",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <div>
          <h2
            style={{
              fontSize: "1.35rem",
              fontWeight: "700",
              color: "#0f172a",
              margin: 0,
            }}
          >
            Saving Rules
          </h2>
          <p
            style={{
              color: "#64748b",
              fontSize: "0.875rem",
              marginTop: "0.25rem",
            }}
          >
            Configured automated saving rules and triggers.
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <label
            htmlFor="rule-filter"
            style={{
              fontSize: "0.875rem",
              fontWeight: "600",
              color: "#475569",
            }}
          >
            Filter Rules
          </label>
          <select
            id="rule-filter"
            aria-label="Filter Saving Rules"
            data-testid="filter-dropdown"
            className="form-control"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{
              width: "auto",
              minWidth: "140px",
              padding: "0.5rem 0.875rem",
              borderRadius: "0.5rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              backgroundColor: "#ffffff",
              outline: "none",
            }}
          >
            <option value="ALL">All</option>
            <option value="ROUND_UP">ROUND_UP</option>
            <option value="PERCENTAGE">PERCENTAGE</option>
          </select>
        </div>
      </div>

      <div
        className="rules-list"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "1rem",
          marginTop: "1rem",
        }}
      >
        {filteredRules.length === 0 ? (
          <p
            style={{
              color: "#64748b",
              fontStyle: "italic",
              padding: "1rem 0",
              gridColumn: "1 / -1",
            }}
          >
            No saving rules found.
          </p>
        ) : (
          filteredRules.map((rule, idx) => (
            <div
              key={rule.id || idx}
              style={{
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "0.75rem",
                padding: "1.25rem",
                boxShadow: "0 1px 2px rgba(0, 0, 0, 0.03)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontWeight: "600",
                color: "#1e293b",
                fontSize: "0.95rem",
              }}
            >
              <div>
                <div>{rule.ruleName || rule.name}</div>
                <div style={{ fontSize: "0.8rem", color: "#64748b", marginTop: "0.25rem" }}>
                  {rule.ruleType} · {rule.active ? "Active" : "Inactive"}
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onEdit && onEdit(rule)}
                >
                  Edit
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default SavingRuleList;