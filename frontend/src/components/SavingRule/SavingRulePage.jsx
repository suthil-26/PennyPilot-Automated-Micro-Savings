import React, { useState } from 'react';

const SavingRulesPage = () => {
  const [formData, setFormData] = useState({
    ruleName: '',
    ruleType: 'ROUND_UP',
    matchPercentage: '',
    isActive: true,
  });

  const [filter, setFilter] = useState('All');

  // Mock data based on your screenshot's list
  const rules = [
    { id: 1, name: 'Salary Saving', type: 'PERCENTAGE', percentage: 10, active: true },
    { id: 2, name: 'Coffee Round-Up', type: 'ROUND_UP', percentage: 0, active: true },
    { id: 3, name: 'Freelance Tax', type: 'PERCENTAGE', percentage: 25, active: false },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Saving Rule:', formData);
    // Add dispatch action here
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1.5rem" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        
        {/* CREATE RULE FORM CARD */}
        <section
          className="form-container"
          style={{
            background: "#ffffff",
            padding: "1.75rem",
            borderRadius: "0.75rem",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
            border: "1px solid #e2e8f0"
          }}
        >
          <h2 style={{ fontSize: "1.35rem", fontWeight: "700", color: "#0f172a", marginBottom: "1.25rem" }}>
            Create Saving Rule
          </h2>
          
          <form
            onSubmit={handleSubmit}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "1.25rem",
              alignItems: "flex-end"
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
              <label style={{ fontSize: "0.8125rem", fontWeight: "600", color: "#475569" }}>Rule Name</label>
              <input 
                type="text" 
                placeholder="e.g. Salary Saving"
                value={formData.ruleName}
                onChange={(e) => setFormData({...formData, ruleName: e.target.value})}
                className="form-control"
                style={{
                  width: "100%",
                  padding: "0.625rem 0.875rem",
                  borderRadius: "0.5rem",
                  border: "1px solid #cbd5e1",
                  fontSize: "0.875rem",
                  outline: "none",
                  backgroundColor: "#ffffff",
                  boxSizing: "border-box"
                }}
              />
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
              <label style={{ fontSize: "0.8125rem", fontWeight: "600", color: "#475569" }}>Rule Type</label>
              <select 
                value={formData.ruleType}
                onChange={(e) => setFormData({...formData, ruleType: e.target.value})}
                className="form-control"
                style={{
                  width: "100%",
                  padding: "0.625rem 0.875rem",
                  borderRadius: "0.5rem",
                  border: "1px solid #cbd5e1",
                  fontSize: "0.875rem",
                  outline: "none",
                  backgroundColor: "#ffffff",
                  boxSizing: "border-box"
                }}
              >
                <option value="ROUND_UP">ROUND_UP</option>
                <option value="PERCENTAGE">PERCENTAGE</option>
                <option value="FIXED_AMOUNT">FIXED_AMOUNT</option>
              </select>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
              <label style={{ fontSize: "0.8125rem", fontWeight: "600", color: "#475569" }}>Match Percentage</label>
              <input 
                type="number" 
                placeholder="e.g. 10"
                value={formData.matchPercentage}
                disabled={formData.ruleType === 'ROUND_UP'}
                onChange={(e) => setFormData({...formData, matchPercentage: e.target.value})}
                className="form-control"
                style={{
                  width: "100%",
                  padding: "0.625rem 0.875rem",
                  borderRadius: "0.5rem",
                  border: "1px solid #cbd5e1",
                  fontSize: "0.875rem",
                  outline: "none",
                  backgroundColor: formData.ruleType === 'ROUND_UP' ? "#f1f5f9" : "#ffffff",
                  boxSizing: "border-box"
                }}
              />
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", height: "42px" }}>
              <input 
                type="checkbox" 
                checked={formData.isActive}
                onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                style={{ width: "1.25rem", height: "1.25rem", cursor: "pointer", accentColor: "#2563eb" }}
              />
              <span style={{ fontSize: "0.875rem", fontWeight: "600", color: "#475569" }}>Active</span>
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
                  transition: "background-color 0.15s ease"
                }}
              >
                Save Rule
              </button>
            </div>
          </form>
        </section>

        {/* RULES LIST CARD */}
        <section
          className="table-container"
          style={{
            background: "#ffffff",
            padding: "1.75rem",
            borderRadius: "0.75rem",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
            border: "1px solid #e2e8f0"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
            <h2 style={{ fontSize: "1.35rem", fontWeight: "700", color: "#0f172a", margin: 0 }}>Saving Rules List</h2>
            
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <label style={{ fontSize: "0.875rem", fontWeight: "600", color: "#475569" }}>Filter Rules:</label>
              <select 
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="form-control"
                style={{
                  padding: "0.5rem 0.875rem",
                  borderRadius: "0.5rem",
                  border: "1px solid #cbd5e1",
                  fontSize: "0.875rem",
                  backgroundColor: "#ffffff",
                  outline: "none"
                }}
              >
                <option value="All">All Rules</option>
                <option value="Active">Active Only</option>
                <option value="Inactive">Inactive Only</option>
              </select>
            </div>
          </div>

          <div style={{ overflowX: "auto", borderRadius: "0.5rem", border: "1px solid #e2e8f0" }}>
            <table className="data-table" style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.875rem" }}>
              <thead>
                <tr style={{ backgroundColor: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                  <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Rule Name</th>
                  <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Type</th>
                  <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Match %</th>
                  <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Status</th>
                  <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em", textAlign: "center" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rules.map((rule, index) => (
                  <tr
                    key={rule.id}
                    style={{
                      backgroundColor: index % 2 === 0 ? "#ffffff" : "#f8fafc",
                      borderBottom: "1px solid #f1f5f9",
                      transition: "background-color 0.15s ease"
                    }}
                  >
                    <td style={{ padding: "1rem 1.25rem", fontWeight: "600", color: "#0f172a" }}>{rule.name}</td>
                    <td style={{ padding: "1rem 1.25rem", color: "#475569" }}>
                      <span style={{ backgroundColor: "#f1f5f9", color: "#334155", padding: "0.25rem 0.5rem", borderRadius: "0.375rem", fontSize: "0.75rem", fontFamily: "monospace", fontWeight: "600" }}>
                        {rule.type}
                      </span>
                    </td>
                    <td style={{ padding: "1rem 1.25rem", color: "#475569" }}>
                      {rule.type === 'PERCENTAGE' ? `${rule.percentage}%` : '-'}
                    </td>
                    <td style={{ padding: "1rem 1.25rem" }}>
                      <span style={{
                        padding: "0.25rem 0.625rem",
                        borderRadius: "9999px",
                        fontSize: "0.75rem",
                        fontWeight: "600",
                        backgroundColor: rule.active ? "#dcfce7" : "#fee2e2",
                        color: rule.active ? "#15803d" : "#b91c1c",
                        border: `1px solid ${rule.active ? "#bbf7d0" : "#fecaca"}`
                      }}>
                        {rule.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td style={{ padding: "1rem 1.25rem", textAlign: "center" }}>
                      <div className="action-group" style={{ display: "inline-flex", gap: "0.5rem" }}>
                        <button className="btn btn-primary" style={{ padding: "0.375rem 0.75rem", borderRadius: "0.375rem", backgroundColor: "#2563eb", color: "#fff", border: "none", fontSize: "0.8125rem", fontWeight: "600", cursor: "pointer" }}>
                          Edit
                        </button>
                        <button className="btn btn-danger" style={{ padding: "0.375rem 0.75rem", borderRadius: "0.375rem", backgroundColor: "#dc2626", color: "#fff", border: "none", fontSize: "0.8125rem", fontWeight: "600", cursor: "pointer" }}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </div>
  );
};

export default SavingRulesPage;