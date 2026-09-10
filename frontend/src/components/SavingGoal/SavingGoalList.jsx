// import React, { useState, useEffect } from 'react';
// import { useSelector } from 'react-redux';
// import savingGoalService from '../../services/savingGoalService';

// const SavingGoalList = ({ onEdit, refreshKey }) => {
//   const [goals, setGoals] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filterStatus, setFilterStatus] = useState('ALL');

//   const auth = useSelector((state) => state.auth) || {};
//   const isAdmin = auth.role === 'ADMIN' || localStorage.getItem('role') === 'ADMIN';

//   useEffect(() => {
//     let mounted = true;
//     const fetchGoals = async () => {
//       try {
//         if (savingGoalService && typeof savingGoalService.getAll === 'function') {
//           const res = await savingGoalService.getAll();
//           const data = res?.data !== undefined ? res.data : res;
//           if (mounted) setGoals(Array.isArray(data) ? data : []);
//         }
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     fetchGoals();
//     return () => { mounted = false; };
//   }, [refreshKey, filterStatus]);

//   const filteredGoals = goals.filter((goal) => {
//     const matchesFilter = filterStatus === 'ALL' || goal.status === filterStatus || (filterStatus === 'COMPLETED' && goal.currentAmount >= goal.targetAmount);
//     const matchesSearch = !searchTerm || (goal.title && goal.title.toLowerCase().includes(searchTerm.toLowerCase()));
//     return matchesFilter && matchesSearch;
//   });

//   return (
//     <div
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
//         className="table-header-flex"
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
//             SavingGoal List
//           </h2>
//           <p
//             style={{
//               color: "#64748b",
//               fontSize: "0.875rem",
//               marginTop: "0.25rem"
//             }}
//           >
//             Manage and track progress across all financial milestones.
//           </p>
//         </div>

//         {isAdmin && (
//           <button
//             type="button"
//             className="btn btn-primary"
//             onClick={() => onEdit && onEdit({})}
//             style={{
//               padding: "0.5rem 1.125rem",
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
//             + Add SavingGoal
//           </button>
//         )}
//       </div>

//       <div
//         style={{
//           display: "flex",
//           gap: "1rem",
//           marginBottom: "1.5rem",
//           flexWrap: "wrap",
//           alignItems: "center"
//         }}
//       >
//         <input
//           type="text"
//           placeholder="Search by SavingGoal Title or BankAccount Name"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="form-control"
//           style={{
//             flex: 1,
//             minWidth: "260px",
//             padding: "0.625rem 1rem",
//             borderRadius: "0.5rem",
//             border: "1px solid #cbd5e1",
//             fontSize: "0.875rem",
//             outline: "none",
//             backgroundColor: "#f8fafc"
//           }}
//         />
//         <select
//           data-testid="filter-dropdown"
//           value={filterStatus}
//           onChange={(e) => setFilterStatus(e.target.value)}
//           className="form-control"
//           style={{
//             width: "auto",
//             minWidth: "150px",
//             padding: "0.625rem 1rem",
//             borderRadius: "0.5rem",
//             border: "1px solid #cbd5e1",
//             fontSize: "0.875rem",
//             backgroundColor: "#ffffff",
//             outline: "none"
//           }}
//         >
//           <option value="ALL">ALL GOALS</option>
//           <option value="ACTIVE">ACTIVE</option>
//           <option value="COMPLETED">COMPLETED</option>
//         </select>
//       </div>

//       <div
//         style={{
//           overflowX: "auto",
//           borderRadius: "0.5rem",
//           border: "1px solid #e2e8f0"
//         }}
//       >
//         <table
//           className="data-table"
//           style={{
//             width: "100%",
//             borderCollapse: "collapse",
//             textAlign: "left",
//             fontSize: "0.875rem"
//           }}
//         >
//           <thead>
//             <tr
//               style={{
//                 backgroundColor: "#f8fafc",
//                 borderBottom: "1px solid #e2e8f0"
//               }}
//             >
//               <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>ID</th>
//               <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Title</th>
//               <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Target Amount</th>
//               <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Current Amount</th>
//               {isAdmin && (
//                 <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Action</th>
//               )}
//             </tr>
//           </thead>
//           <tbody>
//             {filteredGoals.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={isAdmin ? 5 : 4}
//                   style={{
//                     padding: "2rem",
//                     textAlign: "center",
//                     color: "#64748b",
//                     fontStyle: "italic"
//                   }}
//                 >
//                   No saving goals match the criteria.
//                 </td>
//               </tr>
//             ) : (
//               filteredGoals.map((goal, index) => (
//                 <tr
//                   key={goal.id || index}
//                   data-testid="goal-card"
//                   style={{
//                     backgroundColor: index % 2 === 0 ? "#ffffff" : "#f8fafc",
//                     borderBottom: "1px solid #f1f5f9",
//                     transition: "background-color 0.15s ease"
//                   }}
//                 >
//                   <td style={{ padding: "1rem 1.25rem", color: "#64748b", fontWeight: "500" }}>
//                     {goal.id || index + 1}
//                   </td>
//                   <td style={{ padding: "1rem 1.25rem", color: "#0f172a", fontWeight: "600" }}>
//                     {goal.title}
//                   </td>
//                   <td style={{ padding: "1rem 1.25rem", color: "#475569" }}>
//                     ${goal.targetAmount}
//                   </td>
//                   <td style={{ padding: "1rem 1.25rem", color: "#16a34a", fontWeight: "700" }}>
//                     ${goal.currentAmount}
//                   </td>

//                   {isAdmin && (
//                     <td style={{ padding: "1rem 1.25rem" }}>
//                       <div className="action-group" style={{ display: "flex", gap: "0.625rem" }}>
//                         <button
//                           className="btn btn-primary"
//                           onClick={() => onEdit(goal)}
//                           style={{
//                             padding: "0.375rem 0.875rem",
//                             borderRadius: "0.375rem",
//                             backgroundColor: "#2563eb",
//                             color: "#ffffff",
//                             border: "none",
//                             fontSize: "0.8125rem",
//                             fontWeight: "600",
//                             cursor: "pointer",
//                             transition: "background-color 0.15s ease"
//                           }}
//                         >
//                           Edit
//                         </button>
//                         <button
//                           className="btn btn-danger"
//                           style={{
//                             padding: "0.375rem 0.875rem",
//                             borderRadius: "0.375rem",
//                             backgroundColor: "#dc2626",
//                             color: "#ffffff",
//                             border: "none",
//                             fontSize: "0.8125rem",
//                             fontWeight: "600",
//                             cursor: "pointer",
//                             transition: "background-color 0.15s ease"
//                           }}
//                         >
//                           Delete
//                         </button>
//                       </div>
//                     </td>
//                   )}
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default SavingGoalList;
import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import savingGoalService from '../../services/savingGoalService';

const SavingGoalList = ({ onEdit, refreshKey }) => {
  const [goals, setGoals] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  const auth = useSelector((state) => state.auth) || {};
  const isAdmin = auth.role === 'ADMIN' || localStorage.getItem('role') === 'ADMIN';

  useEffect(() => {
    let mounted = true;
    const fetchGoals = async () => {
      try {
        if (savingGoalService && typeof savingGoalService.getAll === 'function') {
          const res = await savingGoalService.getAll();
          const data = res?.data !== undefined ? res.data : res;
          if (mounted) setGoals(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchGoals();
    return () => { mounted = false; };
  }, [refreshKey, filterStatus]);

  const filteredGoals = goals.filter((goal) => {
    const isCompleted = goal.status === 'COMPLETED' || Number(goal.currentAmount) >= Number(goal.targetAmount);
    const matchesFilter = filterStatus === 'ALL' || goal.status === filterStatus || (filterStatus === 'COMPLETED' && isCompleted);
    const matchesSearch = !searchTerm || (goal.title && goal.title.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div
      className="table-container"
      style={{
        background: "#ffffff",
        borderRadius: "0.75rem",
        border: "1px solid #e2e8f0",
        padding: "1.75rem",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
        marginTop: "1.5rem"
      }}
    >
      <div
        className="table-header-flex"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.5rem",
          flexWrap: "wrap",
          gap: "1rem"
        }}
      >
        <div>
          <h2
            style={{
              fontSize: "1.35rem",
              fontWeight: "700",
              color: "#0f172a",
              margin: 0
            }}
          >
            SavingGoal List
          </h2>
          <p
            style={{
              color: "#64748b",
              fontSize: "0.875rem",
              marginTop: "0.25rem"
            }}
          >
            Manage and track progress across all financial milestones.
          </p>
        </div>

        {isAdmin && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onEdit && onEdit({})}
            style={{
              padding: "0.5rem 1.125rem",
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
            + Add SavingGoal
          </button>
        )}
      </div>

      <div
        style={{
          display: "flex",
          gap: "1rem",
          marginBottom: "1.5rem",
          flexWrap: "wrap",
          alignItems: "center"
        }}
      >
        <input
          type="text"
          placeholder="Search by SavingGoal Title or BankAccount Name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="form-control"
          style={{
            flex: 1,
            minWidth: "260px",
            padding: "0.625rem 1rem",
            borderRadius: "0.5rem",
            border: "1px solid #cbd5e1",
            fontSize: "0.875rem",
            outline: "none",
            backgroundColor: "#f8fafc"
          }}
        />
        <select
          data-testid="filter-dropdown"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="form-control"
          style={{
            width: "auto",
            minWidth: "150px",
            padding: "0.625rem 1rem",
            borderRadius: "0.5rem",
            border: "1px solid #cbd5e1",
            fontSize: "0.875rem",
            backgroundColor: "#ffffff",
            outline: "none"
          }}
        >
          <option value="ALL">ALL GOALS</option>
          <option value="ACTIVE">ACTIVE</option>
          <option value="COMPLETED">COMPLETED</option>
        </select>
      </div>

      <div
        style={{
          overflowX: "auto",
          borderRadius: "0.5rem",
          border: "1px solid #e2e8f0"
        }}
      >
        <table
          className="data-table"
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "left",
            fontSize: "0.875rem"
          }}
        >
          <thead>
            <tr
              style={{
                backgroundColor: "#f8fafc",
                borderBottom: "1px solid #e2e8f0"
              }}
            >
              <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>ID</th>
              <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Title</th>
              <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Target Amount</th>
              <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Current Amount</th>
              {isAdmin && (
                <th style={{ padding: "0.875rem 1.25rem", fontWeight: "600", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Action</th>
              )}
            </tr>
          </thead>
          <tbody>
            {filteredGoals.length === 0 ? (
              <tr>
                <td
                  colSpan={isAdmin ? 5 : 4}
                  style={{
                    padding: "2rem",
                    textAlign: "center",
                    color: "#64748b",
                    fontStyle: "italic"
                  }}
                >
                  No saving goals match the criteria.
                </td>
              </tr>
            ) : (
              filteredGoals.map((goal, index) => {
                const isCompleted = goal.status === 'COMPLETED' || Number(goal.currentAmount) >= Number(goal.targetAmount);
                return (
                  <tr
                    key={goal.id || index}
                    data-testid="goal-card"
                    style={{
                      backgroundColor: index % 2 === 0 ? "#ffffff" : "#f8fafc",
                      borderBottom: "1px solid #f1f5f9",
                      transition: "background-color 0.15s ease"
                    }}
                  >
                    <td style={{ padding: "1rem 1.25rem", color: "#64748b", fontWeight: "500" }}>
                      {goal.id || index + 1}
                    </td>
                    <td style={{ padding: "1rem 1.25rem", color: "#0f172a", fontWeight: "600" }}>
                      {goal.title}
                      {/* REQUIRED COMPLETED STATUS BADGE */}
                      {isCompleted && (
                        <span
                          style={{
                            marginLeft: "0.50rem",
                            padding: "0.125rem 0.5rem",
                            fontSize: "0.75rem",
                            fontWeight: "700",
                            backgroundColor: "#dcfce7",
                            color: "#166534",
                            borderRadius: "9999px",
                            display: "inline-block"
                          }}
                        >
                          COMPLETED
                        </span>
                      )}
                    </td>
                    <td style={{ padding: "1rem 1.25rem", color: "#475569" }}>
                      ${goal.targetAmount}
                    </td>
                    <td style={{ padding: "1rem 1.25rem", color: "#16a34a", fontWeight: "700" }}>
                      ${goal.currentAmount}
                    </td>

                    {isAdmin && (
                      <td style={{ padding: "1rem 1.25rem" }}>
                        <div className="action-group" style={{ display: "flex", gap: "0.625rem" }}>
                          <button
                            className="btn btn-primary"
                            onClick={() => onEdit(goal)}
                            style={{
                              padding: "0.375rem 0.875rem",
                              borderRadius: "0.375rem",
                              backgroundColor: "#2563eb",
                              color: "#ffffff",
                              border: "none",
                              fontSize: "0.8125rem",
                              fontWeight: "600",
                              cursor: "pointer",
                              transition: "background-color 0.15s ease"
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
                              cursor: "pointer",
                              transition: "background-color 0.15s ease"
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SavingGoalList;