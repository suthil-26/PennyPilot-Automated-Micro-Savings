// import React, {
//   useEffect,
//   useState
// } from "react";

// import transferService from "../../services/transferService";

// function TransferList({
//   role,
//   isAdmin,
//   onEdit,
//   refreshKey = 0
// }) {
//   const [transfers, setTransfers] =
//     useState([]);

//   const admin =
//     isAdmin !== undefined
//       ? isAdmin
//       : String(role || "").toUpperCase() ===
//         "ADMIN";

//   useEffect(() => {
//     const loadTransfers = async () => {
//       try {
//         const response =
//           await transferService.getAll();

//         setTransfers(
//           Array.isArray(response.data)
//             ? response.data
//             : []
//         );
//       } catch (error) {
//         setTransfers([]);
//       }
//     };

//     loadTransfers();
//   }, [refreshKey]);

//   return (
//     <section
//       className="table-container"
//       style={{
//         background: "#ffffff",
//         borderRadius: "0.75rem",
//         border: "1px solid #e2e8f0",
//         padding: "1.75rem",
//         boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
//         marginTop: "1.5rem"
//       }}
//     >
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           marginBottom: "1.5rem",
//           flexWrap: "wrap",
//           gap: "1rem"
//         }}
//       >
//         <div>
//           <h2
//             style={{
//               fontSize: "1.35rem",
//               fontWeight: "700",
//               color: "#0f172a",
//               margin: 0
//             }}
//           >
//             Transfers
//           </h2>
//           <p
//             style={{
//               color: "#64748b",
//               fontSize: "0.875rem",
//               marginTop: "0.25rem"
//             }}
//           >
//             History and scheduled transfers across connected entities.
//           </p>
//         </div>

//         {admin && (
//           <button
//             type="button"
//             data-testid="add-transfer"
//             className="btn btn-primary"
//             style={{
//               padding: "0.5rem 1.125rem",
//               borderRadius: "0.5rem",
//               backgroundColor: "#2563eb",
//               color: "#ffffff",
//               fontWeight: "600",
//               fontSize: "0.875rem",
//               border: "none",
//               cursor: "pointer",
//               boxShadow: "0 1px 2px rgba(37, 99, 235, 0.2)"
//             }}
//           >
//             Add Transfer
//           </button>
//         )}
//       </div>

//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
//           gap: "1.25rem"
//         }}
//       >
//         {transfers.length === 0 ? (
//           <p
//             style={{
//               color: "#64748b",
//               fontStyle: "italic",
//               padding: "1rem 0",
//               gridColumn: "1 / -1"
//             }}
//           >
//             No transfers found.
//           </p>
//         ) : (
//           transfers.map((transfer) => (
//             <article
//               key={transfer.id}
//               data-testid={`transfer-${transfer.id}`}
//               style={{
//                 background: "#ffffff",
//                 border: "1px solid #e2e8f0",
//                 borderRadius: "0.75rem",
//                 padding: "1.5rem",
//                 boxShadow: "0 1px 3px rgba(0, 0, 0, 0.04)",
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: "0.5rem"
//               }}
//             >
//               <p
//                 style={{
//                   margin: "0.15rem 0",
//                   fontSize: "1.25rem",
//                   fontWeight: "700",
//                   color: "#0f172a"
//                 }}
//               >
//                 Amount:{" "}
//                 {transfer.amount}
//               </p>

//               <p
//                 style={{
//                   margin: "0.15rem 0",
//                   fontSize: "0.875rem",
//                   color: "#475569"
//                 }}
//               >
//                 Status:{" "}
//                 {transfer.status}
//               </p>

//               {admin && onEdit && (
//                 <button
//                   type="button"
//                   className="btn btn-primary"
//                   onClick={() =>
//                     onEdit(transfer)
//                   }
//                   style={{
//                     alignSelf: "flex-start",
//                     marginTop: "0.5rem",
//                     padding: "0.375rem 0.875rem",
//                     borderRadius: "0.375rem",
//                     backgroundColor: "#2563eb",
//                     color: "#ffffff",
//                     fontWeight: "600",
//                     fontSize: "0.8125rem",
//                     border: "none",
//                     cursor: "pointer",
//                     boxShadow: "0 1px 2px rgba(37, 99, 235, 0.2)"
//                   }}
//                 >
//                   Edit
//                 </button>
//               )}
//             </article>
//           ))
//         )}
//       </div>
//     </section>
//   );
// }

// export default TransferList;
import React, { useEffect, useState } from 'react';
import transferService from '../../services/transferService';

const TransferList = ({ userRole }) => {
  const [transfers, setTransfers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    loadTransfers();
  }, []);

  const loadTransfers = async () => {
    try {
      const response = await transferService.getAll();
      setTransfers(response.data);
    } catch (err) {
      setError('Failed to load transfer history.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await transferService.remove(id);
      setTransfers(transfers.filter((t) => t.id !== id));
    } catch (err) {
      setError('Failed to delete transfer.');
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md mt-6">
      <h3 className="text-xl font-bold mb-2">Transfer & Micro-Savings History</h3>
      <p className="text-gray-600 mb-4">Orchestrates automated and manual capital movements.</p>
      
      {error && <div className="text-red-500 mb-4" data-testid="alert-error">{error}</div>}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Amount</th>
              <th className="p-2 border">Reference No</th>
              {userRole === 'ADMIN' && <th className="p-2 border">Action</th>}
            </tr>
          </thead>
          <tbody>
            {transfers.length === 0 ? (
              <tr>
                <td colSpan={userRole === 'ADMIN' ? 4 : 3} className="p-4 text-center text-gray-500">
                  No transfer history available.
                </td>
              </tr>
            ) : (
              transfers.map((t) => (
                <tr key={t.id} className="border-b">
                  <td className="p-2 border">{t.id}</td>
                  <td className="p-2 border text-green-600 font-semibold">${t.amount}</td>
                  <td className="p-2 border">{t.referenceNo}</td>
                  {userRole === 'ADMIN' && (
                    <td className="p-2 border">
                      <button 
                        onClick={() => handleDelete(t.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransferList;