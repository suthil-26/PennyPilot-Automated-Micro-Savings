import React, { useState, useEffect } from "react";
import savingRuleService from "../../services/savingRuleService";

const SavingRuleList = ({ refreshKey }) => {
  const [rules, setRules] = useState([]);
  const [filter, setFilter] = useState("ALL");

  const isAdmin =
    String(localStorage.getItem("role") || "").toUpperCase() === "ADMIN";

  const fetchRules = async () => {
    try {
      const fn =
        savingRuleService.getAll ||
        savingRuleService.getRules;

      if (typeof fn === "function") {
        const res = await fn(); // Fetch all rules
        const data = res?.data !== undefined ? res.data : res;
        const allRules = Array.isArray(data) ? data : [];

        // Apply local filter to ensure robust filtering for ALL, ROUND_UP, or PERCENTAGE
        if (filter === "ALL") {
          setRules(allRules);
        } else {
          setRules(allRules.filter(rule => (rule.ruleType || rule.type) === filter));
        }
      }
    } catch (err) {
      console.error(err);
      setRules([]);
    }
  };
  useEffect(() => {
    fetchRules();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, refreshKey]);

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this saving rule?");
    if (!ok) return;

    try {
      if (typeof savingRuleService.delete === "function") {
        await savingRuleService.delete(id);
      } else if (typeof savingRuleService.remove === "function") {
        await savingRuleService.remove(id);
      }

      fetchRules();
    } catch (err) {
      console.error(err);
      alert("Failed to delete saving rule");
    }
  };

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
        {rules.length === 0 ? (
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
          rules.map((rule, idx) => (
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
                gap: "0.75rem",
              }}
            >
              <div>
                <div
                  style={{
                    fontWeight: "600",
                    color: "#1e293b",
                    fontSize: "0.95rem",
                  }}
                >
                  {rule.ruleName || rule.name}
                </div>
                <div style={{ color: "#64748b", fontSize: "0.85rem" }}>
                  {rule.ruleType} · {rule.active ? "Active" : "Inactive"}
                </div>
              </div>

              {isAdmin && (
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => handleDelete(rule.id)}
                  style={{
                    minHeight: "38px",
                    padding: "0.45rem 0.85rem",
                    borderRadius: "0.5rem",
                  }}
                >
                  Delete
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default SavingRuleList;