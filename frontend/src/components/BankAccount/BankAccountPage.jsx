import React, { useState } from 'react';

const BankAccountsPage = () => {
  // 1. State for the form
  const [formData, setFormData] = useState({
    accountNumber: '',
    bankName: '',
    accountHolderName: '',
  });

  // 2. Mock state for the list (matches your screenshot)
  const [accounts, setAccounts] = useState([
    { id: 1, bankName: 'SBI', accountHolderName: 'Suthil', accountNumber: '1234567890', balance: 1000 },
    { id: 2, bankName: 'sbi', accountHolderName: 'suthil', accountNumber: '1234567890', balance: 1000 },
    { id: 3, bankName: 'SBI', accountHolderName: 'Suthil', accountNumber: '1234567890', balance: 1000 },
  ]);

  const handleSave = (e) => {
    e.preventDefault();
    // Temporary logic to add the new account to the UI list immediately
    const newAccount = {
      id: accounts.length + 1,
      bankName: formData.bankName,
      accountHolderName: formData.accountHolderName,
      accountNumber: formData.accountNumber,
      balance: 0, // Default balance for new accounts
    };
    
    setAccounts([...accounts, newAccount]);
    
    // Clear the form
    setFormData({ accountNumber: '', bankName: '', accountHolderName: '' });
    
    // TODO: Dispatch Redux action or Axios POST here
  };

  return (
    <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1.5rem" }}>
      {/* 1. Add Bank Account Form Card */}
      <div
        className="table-container"
        style={{
          background: "#ffffff",
          borderRadius: "0.75rem",
          border: "1px solid #e2e8f0",
          padding: "1.75rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
          marginBottom: "2rem"
        }}
      >
        <h2 style={{ marginBottom: "1.25rem", color: "#0f172a", fontSize: "1.35rem", fontWeight: "700" }}>
          Add Bank Account
        </h2>

        <form
          onSubmit={handleSave}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1.25rem",
            alignItems: "flex-end"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
            <label style={{ fontSize: "0.8125rem", fontWeight: "600", color: "#475569" }}>
              Account Number
            </label>
            <input
              type="text"
              placeholder="Enter Account Number"
              value={formData.accountNumber}
              onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
              className="form-control"
              required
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
            <label style={{ fontSize: "0.8125rem", fontWeight: "600", color: "#475569" }}>
              Bank Name
            </label>
            <input
              type="text"
              placeholder="e.g. Chase, SBI"
              value={formData.bankName}
              onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
              className="form-control"
              required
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
            <label style={{ fontSize: "0.8125rem", fontWeight: "600", color: "#475569" }}>
              Account Holder Name
            </label>
            <input
              type="text"
              placeholder="Enter Account Holder Name"
              value={formData.accountHolderName}
              onChange={(e) => setFormData({ ...formData, accountHolderName: e.target.value })}
              className="form-control"
              required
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

          <div>
            <button
              type="submit"
              className="btn btn-primary"
              style={{
                width: "100%",
                height: "42px",
                padding: "0.625rem 1.5rem",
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
              Save Bank Account
            </button>
          </div>
        </form>
      </div>

      {/* 2. Bank Accounts List Card */}
      <div
        className="table-container"
        style={{
          background: "#ffffff",
          borderRadius: "0.75rem",
          border: "1px solid #e2e8f0",
          padding: "1.75rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)"
        }}
      >
        <div className="table-header-flex" style={{ marginBottom: "1.5rem" }}>
          <h2 style={{ fontSize: "1.35rem", fontWeight: "700", color: "#0f172a", margin: 0 }}>
            Bank Accounts
          </h2>
        </div>

        <div style={{ overflowX: "auto", borderRadius: "0.5rem", border: "1px solid #e2e8f0" }}>
          <table
            className="data-table"
            style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.875rem" }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>ID</th>
                <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Bank Name</th>
                <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Account Holder</th>
                <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Account Number</th>
                <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Balance</th>
                <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {accounts.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ padding: "2rem", textAlign: "center", color: "#64748b", fontStyle: "italic" }}>
                    No accounts found.
                  </td>
                </tr>
              ) : (
                accounts.map((acc, index) => (
                  <tr
                    key={acc.id}
                    style={{
                      backgroundColor: index % 2 === 0 ? "#ffffff" : "#f8fafc",
                      borderBottom: "1px solid #f1f5f9",
                      transition: "background-color 0.15s ease"
                    }}
                  >
                    <td style={{ padding: "1rem 1.25rem", color: "#64748b" }}>{acc.id}</td>
                    <td style={{ padding: "1rem 1.25rem", fontWeight: "600", color: "#0f172a" }}>{acc.bankName}</td>
                    <td style={{ padding: "1rem 1.25rem", color: "#475569" }}>{acc.accountHolderName}</td>
                    <td style={{ padding: "1rem 1.25rem", color: "#475569" }}>{acc.accountNumber}</td>
                    <td style={{ padding: "1rem 1.25rem", fontWeight: "700", color: "#16a34a" }}>
                      ${acc.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td style={{ padding: "1rem 1.25rem" }}>
                      <div className="action-group" style={{ display: "flex", gap: "0.625rem" }}>
                        <button
                          className="btn btn-primary"
                          style={{
                            padding: "0.375rem 0.875rem",
                            borderRadius: "0.375rem",
                            backgroundColor: "#2563eb",
                            color: "#ffffff",
                            border: "none",
                            fontSize: "0.8125rem",
                            fontWeight: "600",
                            cursor: "pointer"
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger"
                          style={{
                            padding: "0.375rem 0.875rem",
                            borderRadius: "0.375rem",
                            backgroundColor: "#dc2626",
                            color: "#ffffff",
                            border: "none",
                            fontSize: "0.8125rem",
                            fontWeight: "600",
                            cursor: "pointer"
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
};

export default BankAccountsPage;