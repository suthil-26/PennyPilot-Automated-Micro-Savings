import React, { useEffect, useState } from "react";
import bankAccountService from "../../services/bankAccountService";
import { useSelector } from "react-redux";

const BankAccountList = ({ onEdit, refreshKey }) => {
  const [accounts, setAccounts] = useState([]);

  const auth = useSelector((state) => state.auth) || {};
  const role = String(auth.role || localStorage.getItem("role") || "").toUpperCase();
  const isAdmin = role === "ADMIN";

  const fetchAccounts = async () => {
    try {
      const res =
        typeof bankAccountService.getAllBankAccounts === "function"
          ? await bankAccountService.getAllBankAccounts()
          : typeof bankAccountService.getAll === "function"
          ? await bankAccountService.getAll()
          : [];

      // Robustly unwrap data regardless of whether it's wrapped in an axios object or nested
      let data = res;
      if (res && typeof res === "object" && "data" in res) {
        data = res.data;
      }
      if (data && typeof data === "object" && "content" in data && Array.isArray(data.content)) {
        data = data.content;
      }

      // Ensure data is strictly an array before setting state
      const accountList = Array.isArray(data) ? data : [];
      setAccounts(accountList);
    } catch (err) {
      console.error("Failed to load bank accounts:", err);
      setAccounts([]);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, [refreshKey]);

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this bank account?");
    if (!ok) return;

    try {
      if (typeof bankAccountService.deleteBankAccount === "function") {
        await bankAccountService.deleteBankAccount(id);
      } else if (typeof bankAccountService.delete === "function") {
        await bankAccountService.delete(id);
      }

      fetchAccounts();
    } catch (err) {
      console.error("Failed to delete bank account:", err);
      alert("Failed to delete bank account");
    }
  };

  return (
    <section className="table-container">
      <div className="table-header-flex">
        <div>
          <h2>Bank Accounts</h2>
          <p>Overview of registered bank accounts and available balances.</p>
        </div>
      </div>

      <div className="insights-grid">
        {accounts.length === 0 ? (
          <p style={{ color: "#64748b", fontStyle: "italic", padding: "1rem" }}>
            No bank accounts found.
          </p>
        ) : (
          accounts.map((account, index) => (
            <div 
              key={account.id || index} 
              className="insight-card"
              data-testid="bank-account-card"
            >
              <h4>{account.bankName}</h4>
              <hr />
              <p>Account Holder: {account.accountHolder || account.accountHolderName}</p>
              <p>Account Number: {account.accountNumber}</p>
              <p>
                <b>Balance:</b> ${account.balance}
              </p>

              {isAdmin && (
                <div className="action-group" style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onEdit && onEdit(account)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => handleDelete(account.id)}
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