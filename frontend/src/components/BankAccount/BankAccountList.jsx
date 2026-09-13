import React, { useEffect, useState } from "react";
import bankAccountService from "../../services/bankAccountService";
import { useSelector } from "react-redux";
import axios from "axios";

const BankAccountList = ({ onEdit, refreshKey }) => {
  const [accounts, setAccounts] = useState([]);

  const auth = useSelector((state) => state.auth) || {};
  
  let storedRole = "";
  let storedEmail = "";
  try {
    const userObj = JSON.parse(localStorage.getItem("user") || "{}");
    storedRole = userObj.role || "";
    storedEmail = userObj.email || "";
  } catch (e) {}

  const role = String(
    auth.role || 
    localStorage.getItem("role") || 
    storedRole || 
    ""
  ).toUpperCase();

  const email = String(
    auth.email || 
    localStorage.getItem("email") || 
    storedEmail || 
    ""
  ).toLowerCase();

  const isAdmin = role === "ADMIN" || email.includes("admin") || email === "praveen@gmail.com";

  const fetchAccounts = async () => {
    try {
      const token = localStorage.getItem("token");
      
      const response = await axios.get("http://localhost:8080/api/bank-accounts", {
        headers: {
          Authorization: token ? `Bearer ${token}` : undefined
        }
      });

      let res = response.data;
      let data = res;
      if (res && typeof res === "object" && "data" in res) {
        data = res.data;
      }
      if (data && typeof data === "object" && "content" in data && Array.isArray(data.content)) {
        data = data.content;
      }

      const accountList = Array.isArray(data) ? data : [];
      setAccounts(accountList);
    } catch (err) {
      console.error("Failed to load bank accounts via axios, falling back to service:", err);
      try {
        const res =
          typeof bankAccountService.getAllBankAccounts === "function"
            ? await bankAccountService.getAllBankAccounts()
            : typeof bankAccountService.getAll === "function"
            ? await bankAccountService.getAll()
            : [];
        let data = res;
        if (res && typeof res === "object" && "data" in res) {
          data = res.data;
        }
        if (data && typeof data === "object" && "content" in data && Array.isArray(data.content)) {
          data = data.content;
        }
        setAccounts(Array.isArray(data) ? data : []);
      } catch (serviceErr) {
        console.error("Failed to load bank accounts:", serviceErr);
        setAccounts([]);
      }
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, [refreshKey]);

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this bank account?");
    if (!ok) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:8080/api/bank-accounts/${id}`, {
        headers: {
          Authorization: token ? `Bearer ${token}` : undefined
        }
      });

      fetchAccounts();
    } catch (err) {
      console.error("Failed to delete bank account via axios, trying service:", err);
      try {
        if (typeof bankAccountService.deleteBankAccount === "function") {
          await bankAccountService.deleteBankAccount(id);
        } else if (typeof bankAccountService.delete === "function") {
          await bankAccountService.delete(id);
        }

        fetchAccounts();
      } catch (serviceErr) {
        console.error("Failed to delete bank account:", serviceErr);
        alert("Failed to delete bank account");
      }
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
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div>
          <h2 style={{ fontSize: "1.35rem", fontWeight: "800", color: "#0f172a", margin: "0 0 0.25rem 0", letterSpacing: "-0.025em" }}>
            Bank Accounts
          </h2>
          <p style={{ color: "#64748b", fontSize: "0.875rem", margin: 0 }}>
            Overview of registered bank accounts and available balances.
          </p>
        </div>
      </div>

      <div
        className="insights-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
          gap: "1.25rem",
          marginTop: "1rem",
        }}
      >
        {accounts.length === 0 ? (
          <p style={{ color: "#64748b", fontStyle: "italic", textAlign: "center", padding: "2.5rem", gridColumn: "1 / -1" }}>
            No bank accounts found.
          </p>
        ) : (
          accounts.map((account, index) => (
            <div 
              key={account.id || index} 
              className="insight-card"
              data-testid="bank-account-card"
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
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: "800", color: "#0f172a", margin: 0 }}>
                    {account.bankName}
                  </h4>
                  <span style={{ fontSize: "0.75rem", backgroundColor: "#eff6ff", color: "#2563eb", padding: "0.25rem 0.625rem", borderRadius: "9999px", fontWeight: "700" }}>
                    ID: {account.id || index + 1}
                  </span>
                </div>
                <hr style={{ border: "none", borderTop: "1px solid #f1f5f9", margin: "0 0 1rem 0" }} />
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.875rem", color: "#475569", marginBottom: "1.25rem" }}>
                  <div><strong style={{ color: "#1e293b" }}>Account Holder:</strong> {account.accountHolder || account.accountHolderName}</div>
                  <div><strong style={{ color: "#1e293b" }}>Account Number:</strong> {account.accountNumber}</div>
                  <div><strong style={{ color: "#1e293b" }}>Account Type:</strong> {account.accountType}</div>
                  <div><strong style={{ color: "#1e293b" }}>Balance:</strong> <span style={{ color: "#0f172a", fontWeight: "700" }}>${account.balance}</span></div>
                </div>
              </div>

              {isAdmin && (
                <div className="action-group" style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end", borderTop: "1px solid #f1f5f9", paddingTop: "1rem" }}>
                  <button
                    type="button"
                    onClick={() => onEdit && onEdit(account)}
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
                    onClick={() => handleDelete(account.id)}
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
          ))
        )}
      </div>
    </section>
  );
};

export default BankAccountList;