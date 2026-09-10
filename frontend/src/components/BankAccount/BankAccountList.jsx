// import React, {
//   useEffect,
//   useState
// } from "react";

// import bankAccountService from "../../services/bankAccountService";

// function BankAccountList({
//   onEdit,
//   refreshKey = 0
// }) {
//   const [accounts, setAccounts] =
//     useState([]);

//   const loadAccounts = async () => {
//     try {
//       const response =
//         await bankAccountService.getAll();

//       setAccounts(
//         Array.isArray(response.data)
//           ? response.data
//           : []
//       );
//     } catch (error) {
//       setAccounts([]);
//     }
//   };

//   useEffect(() => {
//     loadAccounts();
//   }, [refreshKey]);

//   return (
//     <section
//       className="table-container"
//       style={{
//         background: "#ffffff",
//         borderRadius: "0.75rem",
//         border: "1px solid #e2e8f0",
//         padding: "1.75rem",
//         boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)"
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
//           Bank Accounts
//         </h2>
//         <p
//           style={{
//             color: "#64748b",
//             fontSize: "0.875rem",
//             marginTop: "0.25rem"
//           }}
//         >
//           Overview of registered bank accounts and available balances.
//         </p>
//       </div>

//       {accounts.length === 0 && (
//         <p
//           style={{
//             color: "#64748b",
//             fontStyle: "italic",
//             padding: "1rem 0"
//           }}
//         >
//           No bank accounts found.
//         </p>
//       )}

//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
//           gap: "1.25rem"
//         }}
//       >
//         {accounts.map((account) => (
//           <article
//             key={account.id}
//             data-testid={`account-${account.id}`}
//             style={{
//               background: "#ffffff",
//               border: "1px solid #e2e8f0",
//               borderRadius: "0.75rem",
//               padding: "1.5rem",
//               boxShadow: "0 1px 3px rgba(0, 0, 0, 0.04)",
//               display: "flex",
//               flexDirection: "column",
//               gap: "0.5rem",
//               transition: "transform 0.15s ease, box-shadow 0.15s ease"
//             }}
//           >
//             <h3
//               style={{
//                 margin: "0 0 0.5rem 0",
//                 color: "#0f172a",
//                 fontSize: "1.125rem",
//                 fontWeight: "700",
//                 borderBottom: "1px solid #f1f5f9",
//                 paddingBottom: "0.5rem"
//               }}
//             >
//               {account.bankName}
//             </h3>

//             <p
//               style={{
//                 margin: "0.15rem 0",
//                 fontSize: "0.875rem",
//                 color: "#475569"
//               }}
//             >
//               Account Holder:{" "}
//               {account.accountHolder}
//             </p>

//             <p
//               style={{
//                 margin: "0.15rem 0",
//                 fontSize: "0.875rem",
//                 color: "#475569"
//               }}
//             >
//               Account Number:{" "}
//               {account.accountNumber}
//             </p>

//             <p
//               style={{
//                 margin: "0.15rem 0",
//                 fontSize: "0.95rem",
//                 fontWeight: "700",
//                 color: "#0f172a"
//               }}
//             >
//               Balance: {account.balance}
//             </p>

//             {onEdit && (
//               <button
//                 type="button"
//                 className="btn btn-primary"
//                 onClick={() =>
//                   onEdit(account)
//                 }
//                 style={{
//                   alignSelf: "flex-start",
//                   marginTop: "0.75rem",
//                   padding: "0.4rem 1rem",
//                   borderRadius: "0.375rem",
//                   backgroundColor: "#2563eb",
//                   color: "#ffffff",
//                   fontWeight: "600",
//                   fontSize: "0.8125rem",
//                   border: "none",
//                   cursor: "pointer",
//                   boxShadow: "0 1px 2px rgba(37, 99, 235, 0.2)"
//                 }}
//               >
//                 Edit
//               </button>
//             )}
//           </article>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default BankAccountList;
import React, { useEffect, useState } from "react";
import bankAccountService from "../../services/bankAccountService";
import { useSelector } from "react-redux";

const BankAccountList = ({ onEdit, refreshKey }) => {
  const [accounts, setAccounts] = useState([]);

  const auth = useSelector((state) => state.auth) || {};
  const isAdmin =
    auth.role === "ADMIN" || localStorage.getItem("role") === "ADMIN";

  useEffect(() => {
    let mounted = true;

    const fetchAccounts = async () => {
      try {
        const res = await bankAccountService.getAllBankAccounts?.() || await bankAccountService.getAll();
        const data = res?.data !== undefined ? res.data : res;
        if (mounted) {
          setAccounts(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error(err);
        if (mounted) setAccounts([]);
      }
    };

    fetchAccounts();
    return () => {
      mounted = false;
    };
  }, [refreshKey]);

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
            <div key={account.id || index} className="insight-card">
              <h4>{account.bankName}</h4>
              <hr />
              <p>Account Holder: {account.accountHolder}</p>
              <p>Account Number: {account.accountNumber}</p>
              <p><b>Balance:</b> {account.balance}</p>

              {isAdmin && (
                <div className="action-group">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onEdit && onEdit(account)}
                  >
                    Edit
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