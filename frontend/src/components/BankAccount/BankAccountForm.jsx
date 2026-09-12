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
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import bankAccountService from "../../services/bankAccountService";

const BankAccountList = ({ onEdit, refreshKey }) => {
  const [accounts, setAccounts] = useState([]);
  const auth = useSelector((state) => state.auth) || {};
  const isAdmin = auth.role === "ADMIN" || localStorage.getItem("role") === "ADMIN";

  useEffect(() => {
    let mounted = true;

    const fetchAccounts = async () => {
      try {
        const res = await bankAccountService.getAll();
        const data = res?.data !== undefined ? res.data : res;
        if (mounted) setAccounts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch bank accounts:", err);
      }
    };

    fetchAccounts();

    return () => {
      mounted = false;
    };
  }, [refreshKey]);

  const handleDelete = async (id) => {
    try {
      await bankAccountService.delete(id);
      const res = await bankAccountService.getAll();
      const data = res?.data !== undefined ? res.data : res;
      setAccounts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: "0.75rem",
        border: "1px solid #e2e8f0",
        padding: "1.75rem",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
        marginTop: "1.5rem",
      }}
    >
      <div style={{ marginBottom: "1.25rem" }}>
        <h2 style={{ fontSize: "1.35rem", fontWeight: "700", color: "#0f172a", margin: 0 }}>
          Bank Accounts
        </h2>
        <p style={{ color: "#64748b", fontSize: "0.875rem", marginTop: "0.25rem" }}>
          Overview of registered bank accounts and available balances.
        </p>
      </div>

      <div style={{ display: "grid", gap: "1rem" }}>
        {accounts.length === 0 ? (
          <p style={{ color: "#64748b", fontStyle: "italic", textAlign: "center", padding: "1.5rem" }}>
            No bank accounts found.
          </p>
        ) : (
          accounts.map((acc, index) => {
            // Extract identifier safely
            const accountId = acc.id || acc.accountId || acc._id || (index + 1);

            return (
              <div
                key={accountId}
                style={{
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: "0.5rem",
                  padding: "1.25rem",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "1rem"
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.35rem" }}>
                    <h4 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#0f172a", margin: 0 }}>
                      {acc.bankName || acc.name || "Bank Account"}
                    </h4>
                    {/* Visual Account ID Badge */}
                    <span
                      style={{
                        backgroundColor: "#dbeafe",
                        color: "#1d4ed8",
                        border: "1px solid #bfdbfe",
                        padding: "2px 8px",
                        borderRadius: "9999px",
                        fontSize: "0.75rem",
                        fontWeight: "700",
                      }}
                    >
                      ID: {accountId}
                    </span>
                  </div>
                  <p style={{ margin: "0.2rem 0", fontSize: "0.875rem", color: "#475569" }}>
                    Account Holder: {acc.accountHolder || acc.accountHolderName || "N/A"}
                  </p>
                  <p style={{ margin: "0.2rem 0", fontSize: "0.875rem", color: "#475569" }}>
                    Account Number: {acc.accountNumber || "N/A"}
                  </p>
                  <p style={{ margin: "0.2rem 0", fontSize: "0.875rem", fontWeight: "600", color: "#16a34a" }}>
                    Balance: ${acc.balance !== undefined ? acc.balance : "0.00"}
                  </p>
                  {/* Fallback raw data string snippet to verify exact keys */}
                  <details style={{ marginTop: "0.5rem", fontSize: "0.75rem", color: "#94a3b8" }}>
                    <summary style={{ cursor: "pointer" }}>View Raw Data Keys</summary>
                    <pre style={{ margin: "4px 0 0 0" }}>{JSON.stringify(acc, null, 2)}</pre>
                  </details>
                </div>

                {onEdit && (
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button
                      type="button"
                      onClick={() => onEdit(acc)}
                      style={{
                        padding: "0.375rem 0.875rem",
                        borderRadius: "0.375rem",
                        backgroundColor: "#2563eb",
                        color: "#ffffff",
                        border: "none",
                        fontSize: "0.8125rem",
                        fontWeight: "600",
                        cursor: "pointer",
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(accountId)}
                      style={{
                        padding: "0.375rem 0.875rem",
                        borderRadius: "0.375rem",
                        backgroundColor: "#dc2626",
                        color: "#ffffff",
                        border: "none",
                        fontSize: "0.8125rem",
                        fontWeight: "600",
                        cursor: "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default BankAccountList;