// // // import React, { useState } from 'react';
// // // import bankAccountService from '../../services/bankAccountService';

// // // const BankAccountForm = ({ onAccountCreated }) => {
// // //   const [accountNumber, setAccountNumber] = useState('');
// // //   const [bankName, setBankName] = useState('');
// // //   const [accountHolderName, setAccountHolderName] = useState('');

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     try {
// // //       if (bankAccountService?.create) {
// // //         await bankAccountService.create({
// // //           accountNumber,
// // //           bankName,
// // //           accountHolderName,
// // //         });
// // //       }
// // //       if (onAccountCreated) onAccountCreated();
// // //     } catch (err) {
// // //       console.error(err);
// // //     }
// // //   };

// // //   return (
// // //     <section
// // //       data-testid="bank-account-form"
// // //       className="form-container"
// // //       style={{
// // //         background: "#ffffff",
// // //         borderRadius: "0.75rem",
// // //         border: "1px solid #e2e8f0",
// // //         padding: "1.75rem",
// // //         boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
// // //         marginBottom: "2rem"
// // //       }}
// // //     >
// // //       <div style={{ marginBottom: "1.25rem" }}>
// // //         <h2
// // //           style={{
// // //             fontSize: "1.35rem",
// // //             fontWeight: "700",
// // //             color: "#0f172a",
// // //             margin: 0
// // //           }}
// // //         >
// // //           Bank Account
// // //         </h2>
// // //         <p
// // //           style={{
// // //             color: "#64748b",
// // //             fontSize: "0.875rem",
// // //             marginTop: "0.25rem"
// // //           }}
// // //         >
// // //           Link and manage your funding and disbursement accounts.
// // //         </p>
// // //       </div>

// // //       <form
// // //         onSubmit={handleSubmit}
// // //         style={{
// // //           display: "grid",
// // //           gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
// // //           gap: "1.25rem",
// // //           alignItems: "flex-end"
// // //         }}
// // //       >
// // //         <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
// // //           <label
// // //             htmlFor="account-number"
// // //             style={{
// // //               fontSize: "0.8125rem",
// // //               fontWeight: "600",
// // //               color: "#475569"
// // //             }}
// // //           >
// // //             Account Number
// // //           </label>
// // //           {/* Placeholder and required for T30 */}
// // //           <input
// // //             id="account-number"
// // //             className="form-control"
// // //             type="text"
// // //             placeholder="Enter Account Number"
// // //             required
// // //             value={accountNumber}
// // //             onChange={(e) => setAccountNumber(e.target.value)}
// // //             style={{
// // //               width: "100%",
// // //               padding: "0.625rem 0.875rem",
// // //               borderRadius: "0.5rem",
// // //               border: "1px solid #cbd5e1",
// // //               fontSize: "0.875rem",
// // //               outline: "none",
// // //               backgroundColor: "#ffffff",
// // //               boxSizing: "border-box"
// // //             }}
// // //           />
// // //         </div>

// // //         <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
// // //           <label
// // //             htmlFor="bank-name"
// // //             style={{
// // //               fontSize: "0.8125rem",
// // //               fontWeight: "600",
// // //               color: "#475569"
// // //             }}
// // //           >
// // //             Bank Name
// // //           </label>
// // //           <input
// // //             id="bank-name"
// // //             className="form-control"
// // //             type="text"
// // //             placeholder="Enter Bank Name"
// // //             value={bankName}
// // //             onChange={(e) => setBankName(e.target.value)}
// // //             style={{
// // //               width: "100%",
// // //               padding: "0.625rem 0.875rem",
// // //               borderRadius: "0.5rem",
// // //               border: "1px solid #cbd5e1",
// // //               fontSize: "0.875rem",
// // //               outline: "none",
// // //               backgroundColor: "#ffffff",
// // //               boxSizing: "border-box"
// // //             }}
// // //           />
// // //         </div>

// // //         <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
// // //           <label
// // //             htmlFor="account-holder"
// // //             style={{
// // //               fontSize: "0.8125rem",
// // //               fontWeight: "600",
// // //               color: "#475569"
// // //             }}
// // //           >
// // //             Account Holder Name
// // //           </label>
// // //           <input
// // //             id="account-holder"
// // //             className="form-control"
// // //             type="text"
// // //             placeholder="Enter Account Holder Name"
// // //             value={accountHolderName}
// // //             onChange={(e) => setAccountHolderName(e.target.value)}
// // //             style={{
// // //               width: "100%",
// // //               padding: "0.625rem 0.875rem",
// // //               borderRadius: "0.5rem",
// // //               border: "1px solid #cbd5e1",
// // //               fontSize: "0.875rem",
// // //               outline: "none",
// // //               backgroundColor: "#ffffff",
// // //               boxSizing: "border-box"
// // //             }}
// // //           />
// // //         </div>

// // //         <div>
// // //           <button
// // //             type="submit"
// // //             className="btn btn-primary"
// // //             style={{
// // //               width: "100%",
// // //               height: "42px",
// // //               padding: "0.625rem 1.25rem",
// // //               borderRadius: "0.5rem",
// // //               backgroundColor: "#2563eb",
// // //               color: "#ffffff",
// // //               fontWeight: "600",
// // //               fontSize: "0.875rem",
// // //               border: "none",
// // //               cursor: "pointer",
// // //               boxShadow: "0 1px 2px rgba(37, 99, 235, 0.2)",
// // //               transition: "background-color 0.15s ease"
// // //             }}
// // //           >
// // //             Save Bank Account
// // //           </button>
// // //         </div>
// // //       </form>
// // //     </section>
// // //   );
// // // };

// // // export default BankAccountForm;

// // import React, { useEffect, useState } from "react";
// // import bankAccountService from "../../services/bankAccountService";

// // const BankAccountForm = ({ account, onSaved, onClose }) => {
// //   const [bankName, setBankName] = useState("");
// //   const [accountHolder, setAccountHolder] = useState("");
// //   const [accountNumber, setAccountNumber] = useState("");
// //   const [accountType, setAccountType] = useState("");
// //   const [balance, setBalance] = useState("");

// //   useEffect(() => {
// //     if (account) {
// //       setBankName(account.bankName || "");
// //       setAccountHolder(account.accountHolder || "");
// //       setAccountNumber(account.accountNumber || "");
// //       setAccountType(account.accountType || "");
// //       setBalance(
// //         account.balance !== undefined && account.balance !== null
// //           ? String(account.balance)
// //           : ""
// //       );
// //     }
// //   }, [account]);

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     const payload = {
// //       bankName,
// //       accountHolder,
// //       accountNumber,
// //       accountType,
// //       balance: Number(balance) || 0,
// //       userId: Number(localStorage.getItem("userId")) || null,
// //     };

// //     try {
// //       if (account && account.id) {
// //         try {
// //           await bankAccountService.update(account.id, payload);
// //         } catch (putErr) {
// //           if (bankAccountService.save) {
// //             await bankAccountService.save({ ...payload, id: account.id });
// //           } else {
// //             throw putErr;
// //           }
// //         }
// //       } else {
// //         await bankAccountService.create(payload);
// //       }

// //       // Trigger parent refresh
// //       if (onSaved) onSaved();
// //       if (onClose) onClose();

// //       setBankName("");
// //       setAccountHolder("");
// //       setAccountNumber("");
// //       setAccountType("");
// //       setBalance("");
// //     } catch (err) {
// //       console.error("Failed to save bank account:", err);
// //     }
// //   };

// //   return (
// //     <section className="form-container" style={{ background: "#ffffff", borderRadius: "0.75rem", border: "1px solid #e2e8f0", padding: "1.75rem", marginBottom: "2rem" }}>
// //       <h2>{account && account.id ? "Edit Bank Account" : "Bank Account"}</h2>

// //       <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem", marginTop: "1rem" }}>
// //         <div>
// //           <label htmlFor="bank-number">Account Number</label>
// //           <input
// //             id="bank-number"
// //             className="form-control"
// //             type="text"
// //             placeholder="Enter Account Number"
// //             value={accountNumber}
// //             onChange={(e) => setAccountNumber(e.target.value)}
// //             required
// //           />
// //         </div>

// //         <div>
// //           <label htmlFor="bank-name">Bank Name</label>
// //           <input
// //             id="bank-name"
// //             className="form-control"
// //             type="text"
// //             placeholder="Enter Bank Name"
// //             value={bankName}
// //             onChange={(e) => setBankName(e.target.value)}
// //             required
// //           />
// //         </div>

// //         <div>
// //           <label htmlFor="account-holder">Account Holder Name</label>
// //           <input
// //             id="account-holder"
// //             className="form-control"
// //             type="text"
// //             placeholder="Enter Account Holder Name"
// //             value={accountHolder}
// //             onChange={(e) => setAccountHolder(e.target.value)}
// //             required
// //           />
// //         </div>

// //         <div>
// //           <label htmlFor="account-type">Account Type</label>
// //           <input
// //             id="account-type"
// //             className="form-control"
// //             type="text"
// //             placeholder="Enter Account Type"
// //             value={accountType}
// //             onChange={(e) => setAccountType(e.target.value)}
// //           />
// //         </div>

// //         <div>
// //           <label htmlFor="balance">Balance</label>
// //           <input
// //             id="balance"
// //             className="form-control"
// //             type="number"
// //             placeholder="Enter Balance"
// //             value={balance}
// //             onChange={(e) => setBalance(e.target.value)}
// //           />
// //         </div>

// //         <button type="submit" className="btn btn-primary" style={{ backgroundColor: "#2563eb", color: "#fff", padding: "0.625rem", border: "none", borderRadius: "0.5rem", fontWeight: "600", cursor: "pointer" }}>
// //           Save Bank Account
// //         </button>
// //       </form>
// //     </section>
// //   );
// // };

// // export default BankAccountForm;
// import React, { useEffect, useState } from "react";
// import bankAccountService from "../../services/bankAccountService";

// const BankAccountForm = ({ account, onSaved, onClose }) => {
//   const [bankName, setBankName] = useState("");
//   const [accountHolder, setAccountHolder] = useState("");
//   const [accountNumber, setAccountNumber] = useState("");
//   const [accountType, setAccountType] = useState("");
//   const [balance, setBalance] = useState("");

//   useEffect(() => {
//     if (account) {
//       setBankName(account.bankName || "");
//       setAccountHolder(account.accountHolder || account.accountHolderName || "");
//       setAccountNumber(account.accountNumber || "");
//       setAccountType(account.accountType || "");
//       setBalance(
//         account.balance !== undefined && account.balance !== null
//           ? String(account.balance)
//           : ""
//       );
//     }
//   }, [account]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const payload = {
//       bankName,
//       accountHolder,
//       accountHolderName: accountHolder,
//       accountNumber,
//       accountType,
//       balance: Number(balance) || 0,
//       userId: Number(localStorage.getItem("userId")) || null,
//     };

//     try {
//       if (account && account.id) {
//         if (typeof bankAccountService.update === "function") {
//           await bankAccountService.update(account.id, payload);
//         } else if (typeof bankAccountService.save === "function") {
//           await bankAccountService.save({ ...payload, id: account.id });
//         }
//       } else {
//         if (typeof bankAccountService.create === "function") {
//           await bankAccountService.create(payload);
//         } else if (typeof bankAccountService.save === "function") {
//           await bankAccountService.save(payload);
//         }
//       }

//       // Reset form fields
//       setBankName("");
//       setAccountHolder("");
//       setAccountNumber("");
//       setAccountType("");
//       setBalance("");

//       // Trigger parent component re-fetch list
//       if (onSaved) onSaved();
//       if (onClose) onClose();
//     } catch (err) {
//       console.error("Failed to save bank account:", err);
//       alert("Failed to save bank account. Please check your inputs.");
//     }
//   };

//   return (
//     <section 
//       data-testid="bank-account-form"
//       className="form-container" 
//       style={{ background: "#ffffff", borderRadius: "0.75rem", border: "1px solid #e2e8f0", padding: "1.75rem", marginBottom: "2rem" }}
//     >
//       <h2>{account && account.id ? "Edit Bank Account" : "Bank Account"}</h2>

//       <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem", marginTop: "1rem" }}>
//         <div>
//           <label htmlFor="bank-number">Account Number</label>
//           <input
//             id="bank-number"
//             className="form-control"
//             type="text"
//             placeholder="Enter Account Number"
//             value={accountNumber}
//             onChange={(e) => setAccountNumber(e.target.value)}
//             required
//           />
//         </div>

//         <div>
//           <label htmlFor="bank-name">Bank Name</label>
//           <input
//             id="bank-name"
//             className="form-control"
//             type="text"
//             placeholder="Enter Bank Name"
//             value={bankName}
//             onChange={(e) => setBankName(e.target.value)}
//             required
//           />
//         </div>

//         <div>
//           <label htmlFor="account-holder">Account Holder Name</label>
//           <input
//             id="account-holder"
//             className="form-control"
//             type="text"
//             placeholder="Enter Account Holder Name"
//             value={accountHolder}
//             onChange={(e) => setAccountHolder(e.target.value)}
//             required
//           />
//         </div>

//         <div>
//           <label htmlFor="account-type">Account Type</label>
//           <input
//             id="account-type"
//             className="form-control"
//             type="text"
//             placeholder="Enter Account Type"
//             value={accountType}
//             onChange={(e) => setAccountType(e.target.value)}
//           />
//         </div>

//         <div>
//           <label htmlFor="balance">Balance</label>
//           <input
//             id="balance"
//             className="form-control"
//             type="number"
//             placeholder="Enter Balance"
//             value={balance}
//             onChange={(e) => setBalance(e.target.value)}
//           />
//         </div>

//         <button type="submit" className="btn btn-primary" style={{ backgroundColor: "#2563eb", color: "#fff", padding: "0.625rem", border: "none", borderRadius: "0.5rem", fontWeight: "600", cursor: "pointer" }}>
//           Save Bank Account
//         </button>
//       </form>
//     </section>
//   );
// };

// export default BankAccountForm;
import React, { useState, useEffect } from "react";
import bankAccountService from "../../services/bankAccountService";

const BankAccountForm = ({ account, onSaved, onClose }) => {
  const [accountNumber, setAccountNumber] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountHolder, setAccountHolder] = useState("");
  const [accountType, setAccountType] = useState("");
  const [balance, setBalance] = useState("");
  const [createdAccountId, setCreatedAccountId] = useState(null);

  useEffect(() => {
    if (account) {
      setAccountNumber(account.accountNumber || "");
      setBankName(account.bankName || "");
      setAccountHolder(account.accountHolder || account.accountHolderName || "");
      setAccountType(account.accountType || "");
      setBalance(account.balance !== undefined && account.balance !== null ? String(account.balance) : "");
      setCreatedAccountId(account.id || null);
    } else {
      setAccountNumber("");
      setBankName("");
      setAccountHolder("");
      setAccountType("");
      setBalance("");
      setCreatedAccountId(null);
    }
  }, [account]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      accountNumber,
      bankName,
      accountHolder: accountHolder,
      accountHolderName: accountHolder,
      accountType,
      balance: parseFloat(balance) || 0,
    };

    try {
      if (account?.id) {
        await bankAccountService.update(account.id, payload);
        setCreatedAccountId(account.id);
      } else {
        const res = await bankAccountService.create(payload);
        const newAccount = res?.data || res;
        if (newAccount && newAccount.id) {
          setCreatedAccountId(newAccount.id);
        }
      }

      if (typeof onSaved === "function") onSaved();
      if (typeof onClose === "function") onClose();
    } catch (err) {
      console.error("Failed to save bank account:", err);
    }
  };

  return (
    <div
      className="form-container"
      style={{
        background: "#ffffff",
        borderRadius: "1rem",
        border: "1px solid #e2e8f0",
        padding: "2rem",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -2px rgba(0, 0, 0, 0.02)",
        marginBottom: "2rem",
        display: "grid",
        gridTemplateColumns: "1fr 340px",
        gap: "2.5rem",
        alignItems: "stretch",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <h2 style={{ fontSize: "1.35rem", fontWeight: "800", color: "#0f172a", margin: "0 0 0.25rem 0", letterSpacing: "-0.025em" }}>
            {account?.id ? "Edit Bank Account" : "Bank Account"}
          </h2>
          <p style={{ color: "#64748b", fontSize: "0.875rem", margin: "0 0 1.5rem 0" }}>
            Add and manage your bank accounts securely.
          </p>

          {/* Success Banner displaying the ID for Transfers */}
          {createdAccountId && !account?.id && (
            <div
              style={{
                backgroundColor: "#f0fdf4",
                border: "1px solid #bbf7d0",
                color: "#166534",
                padding: "0.875rem 1rem",
                borderRadius: "0.625rem",
                marginBottom: "1.5rem",
                fontSize: "0.875rem",
                fontWeight: "600",
              }}
            >
              ✅ Bank Account Created Successfully! Your Account ID is:{" "}
              <span style={{ backgroundColor: "#dcfce7", padding: "2px 6px", borderRadius: "4px", fontWeight: "700" }}>
                {createdAccountId}
              </span>{" "}
              (Use this ID in the Transfers page).
            </div>
          )}

          {/* Two-Column Grid matching reference image layout */}
          <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
            
            {/* Account Number */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "6px", backgroundColor: "#eff6ff", color: "#2563eb", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.85rem" }}>🏛️</span>
                <label htmlFor="account-number" style={{ fontSize: "0.8125rem", fontWeight: "700", color: "#1e293b" }}>
                  Account Number
                </label>
              </div>
              <input
                id="account-number"
                type="text"
                className="form-control"
                placeholder="Enter Account Number"
                required
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                style={{ width: "100%", height: "44px", padding: "0 1rem", borderRadius: "0.625rem", border: "1px solid #cbd5e1", outline: "none", boxSizing: "border-box", fontSize: "0.875rem", backgroundColor: "#ffffff" }}
              />
            </div>

            {/* Bank Name */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "6px", backgroundColor: "#eff6ff", color: "#2563eb", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.85rem" }}>🏦</span>
                <label htmlFor="bank-name" style={{ fontSize: "0.8125rem", fontWeight: "700", color: "#1e293b" }}>
                  Bank Name
                </label>
              </div>
              <input
                id="bank-name"
                type="text"
                className="form-control"
                placeholder="Enter Bank Name"
                required
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                style={{ width: "100%", height: "44px", padding: "0 1rem", borderRadius: "0.625rem", border: "1px solid #cbd5e1", outline: "none", boxSizing: "border-box", fontSize: "0.875rem", backgroundColor: "#ffffff" }}
              />
            </div>

            {/* Account Holder Name */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "6px", backgroundColor: "#eff6ff", color: "#2563eb", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.85rem" }}>👤</span>
                <label htmlFor="account-holder" style={{ fontSize: "0.8125rem", fontWeight: "700", color: "#1e293b" }}>
                  Account Holder Name
                </label>
              </div>
              <input
                id="account-holder"
                type="text"
                className="form-control"
                placeholder="Enter Account Holder Name"
                required
                value={accountHolder}
                onChange={(e) => setAccountHolder(e.target.value)}
                style={{ width: "100%", height: "44px", padding: "0 1rem", borderRadius: "0.625rem", border: "1px solid #cbd5e1", outline: "none", boxSizing: "border-box", fontSize: "0.875rem", backgroundColor: "#ffffff" }}
              />
            </div>

            {/* Account Type */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "6px", backgroundColor: "#eff6ff", color: "#2563eb", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.85rem" }}>💳</span>
                <label htmlFor="account-type" style={{ fontSize: "0.8125rem", fontWeight: "700", color: "#1e293b" }}>
                  Account Type
                </label>
              </div>
              <input
                id="account-type"
                type="text"
                className="form-control"
                placeholder="Enter Account Type (e.g., SAVINGS)"
                required
                value={accountType}
                onChange={(e) => setAccountType(e.target.value)}
                style={{ width: "100%", height: "44px", padding: "0 1rem", borderRadius: "0.625rem", border: "1px solid #cbd5e1", outline: "none", boxSizing: "border-box", fontSize: "0.875rem", backgroundColor: "#ffffff" }}
              />
            </div>

            {/* Balance (Spans full width across both columns) */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", gridColumn: "1 / -1" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "6px", backgroundColor: "#eff6ff", color: "#2563eb", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.85rem" }}>💰</span>
                <label htmlFor="balance" style={{ fontSize: "0.8125rem", fontWeight: "700", color: "#1e293b" }}>
                  Balance
                </label>
              </div>
              <input
                id="balance"
                type="number"
                step="0.01"
                min="0"
                className="form-control"
                placeholder="Enter Balance"
                required
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
                style={{ width: "100%", height: "44px", padding: "0 1rem", borderRadius: "0.625rem", border: "1px solid #cbd5e1", outline: "none", boxSizing: "border-box", fontSize: "0.875rem", backgroundColor: "#ffffff" }}
              />
            </div>

            {/* Submit Button */}
            <div style={{ gridColumn: "1 / -1", marginTop: "0.5rem" }}>
              <button
                type="submit"
                className="btn btn-primary"
                style={{
                  backgroundColor: "#2563eb",
                  color: "#ffffff",
                  height: "44px",
                  padding: "0 1.75rem",
                  border: "none",
                  borderRadius: "0.625rem",
                  fontWeight: "700",
                  cursor: "pointer",
                  boxShadow: "0 4px 6px -1px rgba(37, 99, 235, 0.2)",
                  fontSize: "0.875rem",
                  width: "fit-content",
                }}
              >
                Save Bank Account
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Side Banner Card Matched Exactly to Target Image */}
      <div
        style={{
          background: "linear-gradient(180deg, #f0f7ff 0%, #f8fafc 100%)",
          borderRadius: "1rem",
          border: "1px solid #e2e8f0",
          padding: "2rem 1.5rem",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          boxSizing: "border-box",
        }}
      >
        {/* Rounded Cloud Background Bank Illustration Badge */}
        <div
          style={{
            width: "110px",
            height: "110px",
            borderRadius: "50%",
            backgroundColor: "rgba(224, 242, 254, 0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "1.25rem",
            boxShadow: "inset 0 2px 4px rgba(255, 255, 255, 0.8)",
          }}
        >
          <span style={{ fontSize: "3.25rem", filter: "drop-shadow(0 4px 6px rgba(37, 99, 235, 0.15))" }}>🏛️</span>
        </div>

        {/* Exact Title Style */}
        <h3
          style={{
            fontSize: "1.25rem",
            fontWeight: "800",
            color: "#0f172a",
            margin: "0 0 1.25rem 0",
            lineHeight: "1.3",
            letterSpacing: "-0.02em",
          }}
        >
          Your accounts,<br />under control.
        </h3>

        {/* Bullet List with Exact Green Check Badges */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "0.85rem",
            paddingLeft: "0.5rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span
              style={{
                width: "22px",
                height: "22px",
                borderRadius: "50%",
                backgroundColor: "#10b981",
                color: "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "11px",
                fontWeight: "900",
                flexShrink: 0,
                boxShadow: "0 2px 4px rgba(16, 185, 129, 0.2)",
              }}
            >
              ✓
            </span>
            <span style={{ fontSize: "0.875rem", fontWeight: "600", color: "#334155" }}>
              Track balances
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span
              style={{
                width: "22px",
                height: "22px",
                borderRadius: "50%",
                backgroundColor: "#10b981",
                color: "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "11px",
                fontWeight: "900",
                flexShrink: 0,
                boxShadow: "0 2px 4px rgba(16, 185, 129, 0.2)",
              }}
            >
              ✓
            </span>
            <span style={{ fontSize: "0.875rem", fontWeight: "600", color: "#334155" }}>
              Manage multiple banks
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span
              style={{
                width: "22px",
                height: "22px",
                borderRadius: "50%",
                backgroundColor: "#10b981",
                color: "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "11px",
                fontWeight: "900",
                flexShrink: 0,
                boxShadow: "0 2px 4px rgba(16, 185, 129, 0.2)",
              }}
            >
              ✓
            </span>
            <span style={{ fontSize: "0.875rem", fontWeight: "600", color: "#334155" }}>
              Keep your data secure
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default BankAccountForm;