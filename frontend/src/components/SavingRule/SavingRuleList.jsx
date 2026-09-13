import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import savingRuleService from "../../services/savingRuleService";

const SavingRuleList = ({ onEdit, refreshKey }) => {
  const [rules, setRules] = useState([]);
  const [filter, setFilter] = useState("ALL");

  const auth = useSelector((state) => state.auth) || {};
  const currentRole = String(auth.role || localStorage.getItem("role") || "").toUpperCase();
  const isAdmin = currentRole === "ADMIN";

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
    if (!isAdmin) return;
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
        borderRadius: "1rem",
        border: "1px solid #e2e8f0",
        padding: "2rem",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -2px rgba(0, 0, 0, 0.02)",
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
              fontWeight: "800",
              color: "#0f172a",
              margin: 0,
              letterSpacing: "-0.025em",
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
              fontWeight: "700",
              color: "#334155",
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
              minWidth: "150px",
              padding: "0.625rem 1rem",
              borderRadius: "0.625rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              backgroundColor: "#ffffff",
              outline: "none",
              fontWeight: "600",
              color: "#334155",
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
          gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
          gap: "1.25rem",
          marginTop: "1rem",
        }}
      >
        {rules.length === 0 ? (
          <p
            style={{
              color: "#64748b",
              fontStyle: "italic",
              textAlign: "center",
              padding: "2.5rem",
              gridColumn: "1 / -1",
            }}
          >
            No saving rules found.
          </p>
        ) : (
          rules.map((rule, idx) => {
            const isActive = rule.active !== undefined ? rule.active : true;
            const formattedDate = rule.createdAt ? new Date(rule.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "09 Sep 2025";

            return (
              <div
                key={rule.id || idx}
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "0.875rem",
                  padding: "1.5rem",
                  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.02)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", marginBottom: "1.25rem" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "10px",
                      backgroundColor: "#eff6ff",
                      color: "#2563eb",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.25rem",
                      flexShrink: 0,
                    }}
                  >
                    ⚙️
                  </div>
                  <div>
                    <h3 style={{ fontSize: "1.05rem", fontWeight: "800", color: "#0f172a", margin: "0 0 0.2rem 0" }}>
                      {rule.ruleName || rule.name || "Rule"}
                    </h3>
                    <p style={{ fontSize: "0.8125rem", color: "#64748b", margin: 0, fontWeight: "500" }}>
                      {rule.ruleType || rule.type || "ROUND_UP"} &bull; <span style={{ color: isActive ? "#16a34a" : "#dc2626", fontWeight: "700" }}>{isActive ? "Active" : "Inactive"}</span>
                    </p>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #f1f5f9", paddingTop: "1rem" }}>
                  <span style={{ fontSize: "0.75rem", color: "#94a3b8", fontWeight: "600" }}>
                    Created: {formattedDate}
                  </span>

                  {/* Render Edit and Delete buttons strictly for ADMIN role only */}
                  {isAdmin && (
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button
                        type="button"
                        onClick={() => onEdit && onEdit(rule)}
                        style={{
                          padding: "0.375rem 0.875rem",
                          borderRadius: "0.375rem",
                          backgroundColor: "#eff6ff",
                          color: "#2563eb",
                          border: "1px solid #bfdbfe",
                          fontSize: "0.8125rem",
                          fontWeight: "700",
                          cursor: "pointer",
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => handleDelete(rule.id)}
                        style={{
                          padding: "0.375rem 0.875rem",
                          borderRadius: "0.375rem",
                          backgroundColor: "#ef4444",
                          color: "#ffffff",
                          border: "none",
                          fontSize: "0.8125rem",
                          fontWeight: "700",
                          cursor: "pointer",
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};

export default SavingRuleList;