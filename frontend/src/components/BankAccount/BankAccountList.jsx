import React, { useEffect, useState } from "react";
import bankAccountService from "../../services/bankAccountService";
import { useSelector } from "react-redux";

const BankAccountList = ({ onEdit, refreshKey }) => {
  const [accounts, setAccounts] = useState([]);

  const auth = useSelector((state) => state.auth) || {};
  const isAdmin =
    auth.role === "ADMIN" || localStorage.getItem("role") === "ADMIN";

  const fetchAccounts = async () => {
    try {
      const res =
        typeof bankAccountService.getAllBankAccounts === "function"
          ? await bankAccountService.getAllBankAccounts()
          : await bankAccountService.getAll();

      const data = res?.data !== undefined ? res.data : res;
      setAccounts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setAccounts([]);
    }
  };

  useEffect(() => {
    fetchAccounts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
      console.error(err);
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
          <p>No bank accounts found.</p>
        ) : (
          accounts.map((account, index) => (
            <div 
              key={account.id || index} 
              className="insight-card"
              data-testid="bank-account-card"
            >
              <h4>{account.bankName}</h4>
              <hr />
              <p>Account Holder: {account.accountHolder}</p>
              <p>Account Number: {account.accountNumber}</p>
              <p>
                <b>Balance:</b> ${account.balance}
              </p>

              {isAdmin && (
                <div className="action-group">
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