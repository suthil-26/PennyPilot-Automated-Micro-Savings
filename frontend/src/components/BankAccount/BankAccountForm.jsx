import React, { useState } from 'react';
import bankAccountService from '../../services/bankAccountService';

const BankAccountForm = ({ onAccountCreated }) => {
  const [accountNumber, setAccountNumber] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountHolderName, setAccountHolderName] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (bankAccountService?.create) {
        await bankAccountService.create({
          accountNumber,
          bankName,
          accountHolderName,
        });
      }
      if (onAccountCreated) onAccountCreated();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section
      data-testid="bank-account-form"
      className="form-container"
      style={{
        background: "#ffffff",
        borderRadius: "0.75rem",
        border: "1px solid #e2e8f0",
        padding: "1.75rem",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
        marginBottom: "2rem"
      }}
    >
      <div style={{ marginBottom: "1.25rem" }}>
        <h2
          style={{
            fontSize: "1.35rem",
            fontWeight: "700",
            color: "#0f172a",
            margin: 0
          }}
        >
          Bank Account
        </h2>
        <p
          style={{
            color: "#64748b",
            fontSize: "0.875rem",
            marginTop: "0.25rem"
          }}
        >
          Link and manage your funding and disbursement accounts.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1.25rem",
          alignItems: "flex-end"
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="account-number"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569"
            }}
          >
            Account Number
          </label>
          {/* Placeholder and required for T30 */}
          <input
            id="account-number"
            className="form-control"
            type="text"
            placeholder="Enter Account Number"
            required
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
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
          <label
            htmlFor="bank-name"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569"
            }}
          >
            Bank Name
          </label>
          <input
            id="bank-name"
            className="form-control"
            type="text"
            placeholder="Enter Bank Name"
            value={bankName}
            onChange={(e) => setBankName(e.target.value)}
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
          <label
            htmlFor="account-holder"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569"
            }}
          >
            Account Holder Name
          </label>
          <input
            id="account-holder"
            className="form-control"
            type="text"
            placeholder="Enter Account Holder Name"
            value={accountHolderName}
            onChange={(e) => setAccountHolderName(e.target.value)}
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
            Save Bank Account
          </button>
        </div>
      </form>
    </section>
  );
};

export default BankAccountForm;