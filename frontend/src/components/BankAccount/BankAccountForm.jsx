// import React, { useState } from 'react';
// import bankAccountService from '../../services/bankAccountService';

// const BankAccountForm = ({ onAccountCreated }) => {
//   const [accountNumber, setAccountNumber] = useState('');
//   const [bankName, setBankName] = useState('');
//   const [accountHolderName, setAccountHolderName] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (bankAccountService?.create) {
//         await bankAccountService.create({
//           accountNumber,
//           bankName,
//           accountHolderName,
//         });
//       }
//       if (onAccountCreated) onAccountCreated();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <section
//       data-testid="bank-account-form"
//       className="form-container"
//       style={{
//         background: "#ffffff",
//         borderRadius: "0.75rem",
//         border: "1px solid #e2e8f0",
//         padding: "1.75rem",
//         boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
//         marginBottom: "2rem"
//       }}
//     >
//       <div style={{ marginBottom: "1.25rem" }}>
//         <h2
//           style={{
//             fontSize: "1.35rem",
//             fontWeight: "700",
//             color: "#0f172a",
//             margin: 0
//           }}
//         >
//           Bank Account
//         </h2>
//         <p
//           style={{
//             color: "#64748b",
//             fontSize: "0.875rem",
//             marginTop: "0.25rem"
//           }}
//         >
//           Link and manage your funding and disbursement accounts.
//         </p>
//       </div>

//       <form
//         onSubmit={handleSubmit}
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//           gap: "1.25rem",
//           alignItems: "flex-end"
//         }}
//       >
//         <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
//           <label
//             htmlFor="account-number"
//             style={{
//               fontSize: "0.8125rem",
//               fontWeight: "600",
//               color: "#475569"
//             }}
//           >
//             Account Number
//           </label>
//           {/* Placeholder and required for T30 */}
//           <input
//             id="account-number"
//             className="form-control"
//             type="text"
//             placeholder="Enter Account Number"
//             required
//             value={accountNumber}
//             onChange={(e) => setAccountNumber(e.target.value)}
//             style={{
//               width: "100%",
//               padding: "0.625rem 0.875rem",
//               borderRadius: "0.5rem",
//               border: "1px solid #cbd5e1",
//               fontSize: "0.875rem",
//               outline: "none",
//               backgroundColor: "#ffffff",
//               boxSizing: "border-box"
//             }}
//           />
//         </div>

//         <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
//           <label
//             htmlFor="bank-name"
//             style={{
//               fontSize: "0.8125rem",
//               fontWeight: "600",
//               color: "#475569"
//             }}
//           >
//             Bank Name
//           </label>
//           <input
//             id="bank-name"
//             className="form-control"
//             type="text"
//             placeholder="Enter Bank Name"
//             value={bankName}
//             onChange={(e) => setBankName(e.target.value)}
//             style={{
//               width: "100%",
//               padding: "0.625rem 0.875rem",
//               borderRadius: "0.5rem",
//               border: "1px solid #cbd5e1",
//               fontSize: "0.875rem",
//               outline: "none",
//               backgroundColor: "#ffffff",
//               boxSizing: "border-box"
//             }}
//           />
//         </div>

//         <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
//           <label
//             htmlFor="account-holder"
//             style={{
//               fontSize: "0.8125rem",
//               fontWeight: "600",
//               color: "#475569"
//             }}
//           >
//             Account Holder Name
//           </label>
//           <input
//             id="account-holder"
//             className="form-control"
//             type="text"
//             placeholder="Enter Account Holder Name"
//             value={accountHolderName}
//             onChange={(e) => setAccountHolderName(e.target.value)}
//             style={{
//               width: "100%",
//               padding: "0.625rem 0.875rem",
//               borderRadius: "0.5rem",
//               border: "1px solid #cbd5e1",
//               fontSize: "0.875rem",
//               outline: "none",
//               backgroundColor: "#ffffff",
//               boxSizing: "border-box"
//             }}
//           />
//         </div>

//         <div>
//           <button
//             type="submit"
//             className="btn btn-primary"
//             style={{
//               width: "100%",
//               height: "42px",
//               padding: "0.625rem 1.25rem",
//               borderRadius: "0.5rem",
//               backgroundColor: "#2563eb",
//               color: "#ffffff",
//               fontWeight: "600",
//               fontSize: "0.875rem",
//               border: "none",
//               cursor: "pointer",
//               boxShadow: "0 1px 2px rgba(37, 99, 235, 0.2)",
//               transition: "background-color 0.15s ease"
//             }}
//           >
//             Save Bank Account
//           </button>
//         </div>
//       </form>
//     </section>
//   );
// };

// export default BankAccountForm;

import React, { useEffect, useState } from "react";
import bankAccountService from "../../services/bankAccountService";

const BankAccountForm = ({ account, onSaved }) => {
  const [bankName, setBankName] = useState("");
  const [accountHolder, setAccountHolder] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountType, setAccountType] = useState("");
  const [balance, setBalance] = useState("");

  useEffect(() => {
    if (account) {
      setBankName(account.bankName || "");
      setAccountHolder(account.accountHolder || "");
      setAccountNumber(account.accountNumber || "");
      setAccountType(account.accountType || "");
      setBalance(
        account.balance !== undefined && account.balance !== null
          ? String(account.balance)
          : ""
      );
    }
  }, [account]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      bankName,
      accountHolder,
      accountNumber,
      accountType,
      balance: Number(balance) || 0,
      userId: Number(localStorage.getItem("userId")) || null,
    };

    try {
      if (account && account.id) {
        try {
          await bankAccountService.update(account.id, payload);
        } catch (putErr) {
          if (bankAccountService.save) {
            await bankAccountService.save({ ...payload, id: account.id });
          } else {
            throw putErr;
          }
        }
      } else {
        await bankAccountService.create(payload);
      }

      if (onSaved) onSaved();

      setBankName("");
      setAccountHolder("");
      setAccountNumber("");
      setAccountType("");
      setBalance("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section className="form-container">
      <h2>{account && account.id ? "Edit Bank Account" : "Bank Account"}</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="bank-number">Account Number</label>
        <input
          id="bank-number"
          type="text"
          placeholder="Enter Account Number"
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value)}
          required
        />

        <label htmlFor="bank-name">Bank Name</label>
        <input
          id="bank-name"
          type="text"
          placeholder="Enter Bank Name"
          value={bankName}
          onChange={(e) => setBankName(e.target.value)}
          required
        />

        <label htmlFor="account-holder">Account Holder Name</label>
        <input
          id="account-holder"
          type="text"
          placeholder="Enter Account Holder Name"
          value={accountHolder}
          onChange={(e) => setAccountHolder(e.target.value)}
          required
        />

        <label htmlFor="account-type">Account Type</label>
        <input
          id="account-type"
          type="text"
          placeholder="Enter Account Type"
          value={accountType}
          onChange={(e) => setAccountType(e.target.value)}
        />

        <label htmlFor="balance">Balance</label>
        <input
          id="balance"
          type="number"
          placeholder="Enter Balance"
          value={balance}
          onChange={(e) => setBalance(e.target.value)}
        />

        <button type="submit" className="btn btn-primary">
          Save Bank Account
        </button>
      </form>
    </section>
  );
};

export default BankAccountForm;