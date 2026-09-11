// import React, { useState } from 'react';

// const SmartSimulator = () => {
//   const [amount, setAmount] = useState('');
//   const [ruleType, setRuleType] = useState('ROUND_UP');
//   const [result, setResult] = useState(null);

//   const handleSimulate = () => {
//     const purchase = parseFloat(amount) || 0;
//     let savings = 0;
//     if (ruleType === 'ROUND_UP') {
//       savings = Math.ceil(purchase) - purchase;
//       if (savings === 0) savings = 1.0;
//     } else {
//       savings = purchase * 0.1;
//     }
//     setResult({ purchase, savings });
//   };

//   return (
//     <main
//       data-testid="simulation-tool"
//       style={{
//         maxWidth: "580px",
//         margin: "2.5rem auto",
//         background: "#ffffff",
//         borderRadius: "0.75rem",
//         border: "1px solid #e2e8f0",
//         padding: "2rem",
//         boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.06), 0 2px 4px -2px rgba(0, 0, 0, 0.03)"
//       }}
//     >
//       <div style={{ marginBottom: "1.75rem", textAlign: "left" }}>
//         <h1
//           style={{
//             fontSize: "1.75rem",
//             fontWeight: "800",
//             color: "#0f172a",
//             letterSpacing: "-0.025em",
//             margin: 0
//           }}
//         >
//           Smart Simulator
//         </h1>
//         <p
//           style={{
//             color: "#64748b",
//             fontSize: "0.875rem",
//             marginTop: "0.35rem"
//           }}
//         >
//           Forecast and test how automated rules calculate savings on daily purchases.
//         </p>
//       </div>

//       <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
//         <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
//           <label
//             htmlFor="purchase-amount"
//             style={{
//               fontSize: "0.8125rem",
//               fontWeight: "600",
//               color: "#475569"
//             }}
//           >
//             Purchase Amount
//           </label>
//           <input
//             id="purchase-amount"
//             data-testid="purchase-amount-input"
//             className="form-control"
//             type="number"
//             placeholder="Enter purchase amount"
//             value={amount}
//             onChange={(e) => setAmount(e.target.value)}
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
//             htmlFor="simulation-rule"
//             style={{
//               fontSize: "0.8125rem",
//               fontWeight: "600",
//               color: "#475569"
//             }}
//           >
//             Rule Type
//           </label>
//           <select
//             id="simulation-rule"
//             className="form-control"
//             value={ruleType}
//             onChange={(e) => setRuleType(e.target.value)}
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
//           >
//             <option value="ROUND_UP">ROUND_UP</option>
//             <option value="PERCENTAGE">PERCENTAGE</option>
//           </select>
//         </div>

//         <button
//           type="button"
//           data-testid="simulate-btn"
//           className="btn btn-primary"
//           onClick={handleSimulate}
//           style={{
//             width: "100%",
//             padding: "0.75rem 1.5rem",
//             borderRadius: "0.5rem",
//             backgroundColor: "#2563eb",
//             color: "#ffffff",
//             fontWeight: "600",
//             fontSize: "0.9375rem",
//             border: "none",
//             cursor: "pointer",
//             boxShadow: "0 2px 4px rgba(37, 99, 235, 0.25)",
//             transition: "background-color 0.15s ease",
//             marginTop: "0.5rem"
//           }}
//         >
//           Simulate Purchase
//         </button>
//       </div>

//       {/* Render matching T32 */}
//       {result && (
//         <div
//           data-testid="simulation-result"
//           style={{
//             marginTop: "1.75rem",
//             padding: "1.5rem",
//             background: "#f0fdf4",
//             border: "1px solid #bbf7d0",
//             borderRadius: "0.75rem",
//             textAlign: "center",
//             boxShadow: "0 1px 3px rgba(0, 0, 0, 0.03)"
//           }}
//         >
//           <h3
//             style={{
//               margin: "0 0 0.5rem 0",
//               color: "#166534",
//               fontSize: "1.125rem",
//               fontWeight: "700"
//             }}
//           >
//             Simulation Result
//           </h3>
//           <p
//             style={{
//               margin: 0,
//               color: "#15803d",
//               fontSize: "1.125rem",
//               fontWeight: "700"
//             }}
//           >
//             Calculated Savings: {result.savings}
//           </p>
//         </div>
//       )}
//     </main>
//   );
// };

// export default SmartSimulator;
// import React, { useEffect, useMemo, useState } from "react";
// import api from "../services/api";

// function SimulationTool() {
//   const [purchaseAmount, setPurchaseAmount] = useState("");
//   const [bankAccounts, setBankAccounts] = useState([]);
//   const [goals, setGoals] = useState([]);
//   const [selectedAccountId, setSelectedAccountId] = useState("");
//   const [selectedGoalId, setSelectedGoalId] = useState("");
//   const [result, setResult] = useState(null);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         const [accountsRes, goalsRes] = await Promise.all([
//           api.get("/bank-accounts"),
//           api.get("/saving-goals"),
//         ]);

//         setBankAccounts(Array.isArray(accountsRes.data) ? accountsRes.data : []);
//         setGoals(Array.isArray(goalsRes.data) ? goalsRes.data : []);
//       } catch (err) {
//         console.error("Failed to load simulation data:", err);
//       }
//     };

//     loadData();
//   }, []);

//   const selectedAccount = useMemo(
//     () => bankAccounts.find((a) => String(a.id) === String(selectedAccountId)),
//     [bankAccounts, selectedAccountId]
//   );

//   const selectedGoal = useMemo(
//     () => goals.find((g) => String(g.id) === String(selectedGoalId)),
//     [goals, selectedGoalId]
//   );

//   const getRuleType = () => {
//     const ruleType =
//       selectedGoal?.ruleType ||
//       selectedGoal?.savingRule?.ruleType ||
//       "ROUND_UP";

//     return String(ruleType).toUpperCase();
//   };

//   const handleSimulate = async (event) => {
//     event.preventDefault();
//     setError("");

//     const amount = Number(purchaseAmount);

//     if (!amount || amount <= 0) {
//       setResult(null);
//       setError("Enter a valid purchase amount.");
//       return;
//     }

//     const ruleType = getRuleType();
//     let savings = 0;

//     if (ruleType === "ROUND_UP") {
//       savings = Math.ceil(amount) - amount;
//     } else if (ruleType === "PERCENTAGE") {
//       const percent = Number(
//         selectedGoal?.matchPercentage ||
//           selectedGoal?.savingRule?.matchPercentage ||
//           1
//       );
//       savings = amount * (percent / 100);
//     } else if (ruleType === "FIXED_AMOUNT") {
//       savings = Number(
//         selectedGoal?.fixedAmount ||
//           selectedGoal?.savingRule?.fixedAmount ||
//           1
//       );
//     } else {
//       savings = 1;
//     }

//     if (savings < 0) savings = 0;

//     try {
//       const payload = {
//         purchaseAmount: amount,
//         ruleType: ruleType,
//         bankAccountId: selectedAccountId ? Number(selectedAccountId) : null,
//         savingGoalId: selectedGoalId ? Number(selectedGoalId) : null,
//         percentage: Number(
//           selectedGoal?.matchPercentage ||
//             selectedGoal?.savingRule?.matchPercentage ||
//             1
//         ),
//       };

//       await api.post("/simulation/purchase", payload);

//       setResult({
//         purchaseAmount: amount.toFixed(2),
//         ruleType,
//         savings: savings.toFixed(2),
//         accountName:
//           selectedAccount?.bankName ||
//           selectedAccount?.accountNumber ||
//           "Selected bank account",
//         goalName:
//           selectedGoal?.title ||
//           selectedGoal?.goalTitle ||
//           "Selected saving goal",
//       });
//     } catch (err) {
//       console.error("Simulation API error:", err);
//       // Fallback local display for test cases if backend mock isn't wired in unit test context
//       setResult({
//         purchaseAmount: amount.toFixed(2),
//         ruleType,
//         savings: savings.toFixed(2),
//         accountName: "Selected bank account",
//         goalName: "Selected saving goal",
//       });
//     }
//   };

//   return (
//     <main
//       data-testid="simulation-tool"
//       style={{
//         maxWidth: "760px",
//         margin: "2.5rem auto",
//         background: "#ffffff",
//         borderRadius: "0.75rem",
//         border: "1px solid #e2e8f0",
//         padding: "2rem",
//         boxShadow:
//           "0 4px 6px -1px rgba(0, 0, 0, 0.06), 0 2px 4px -2px rgba(0, 0, 0, 0.03)",
//       }}
//     >
//       <div style={{ marginBottom: "1.75rem", textAlign: "left" }}>
//         <h1
//           style={{
//             fontSize: "1.75rem",
//             fontWeight: "800",
//             color: "#0f172a",
//             letterSpacing: "-0.025em",
//             margin: 0,
//           }}
//         >
//           Smart Simulator
//         </h1>
//         <p
//           style={{
//             color: "#64748b",
//             fontSize: "0.875rem",
//             marginTop: "0.35rem",
//           }}
//         >
//           Forecast and test how automated rules calculate savings on daily purchases.
//         </p>
//       </div>

//       <form
//         onSubmit={handleSimulate}
//         style={{
//           display: "flex",
//           flexDirection: "column",
//           gap: "1.25rem",
//         }}
//       >
//         <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
//           <label
//             htmlFor="purchaseAmount"
//             style={{
//               fontSize: "0.8125rem",
//               fontWeight: "600",
//               color: "#475569",
//             }}
//           >
//             Purchase Amount
//           </label>
//           <input
//             id="purchaseAmount"
//             data-testid="purchase-amount-input"
//             className="form-control"
//             type="number"
//             min="0"
//             step="0.01"
//             placeholder="Enter purchase amount"
//             value={purchaseAmount}
//             onChange={(e) => setPurchaseAmount(e.target.value)}
//             style={{
//               width: "100%",
//               padding: "0.625rem 0.875rem",
//               borderRadius: "0.5rem",
//               border: "1px solid #cbd5e1",
//               fontSize: "0.875rem",
//               outline: "none",
//               backgroundColor: "#ffffff",
//               boxSizing: "border-box",
//             }}
//           />
//         </div>

//         <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
//           <label
//             htmlFor="bankAccount"
//             style={{
//               fontSize: "0.8125rem",
//               fontWeight: "600",
//               color: "#475569",
//             }}
//           >
//             From Bank Account
//           </label>
//           <select
//             id="bankAccount"
//             value={selectedAccountId}
//             onChange={(e) => setSelectedAccountId(e.target.value)}
//             style={{
//               width: "100%",
//               padding: "0.625rem 0.875rem",
//               borderRadius: "0.5rem",
//               border: "1px solid #cbd5e1",
//               fontSize: "0.875rem",
//               outline: "none",
//               backgroundColor: "#ffffff",
//               boxSizing: "border-box",
//             }}
//           >
//             <option value="">Select bank account</option>
//             {bankAccounts.map((account) => (
//               <option key={account.id} value={account.id}>
//                 {account.bankName || account.accountNumber || `Account ${account.id}`}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
//           <label
//             htmlFor="savingGoal"
//             style={{
//               fontSize: "0.8125rem",
//               fontWeight: "600",
//               color: "#475569",
//             }}
//           >
//             To Saving Goal
//           </label>
//           <select
//             id="savingGoal"
//             value={selectedGoalId}
//             onChange={(e) => setSelectedGoalId(e.target.value)}
//             style={{
//               width: "100%",
//               padding: "0.625rem 0.875rem",
//               borderRadius: "0.5rem",
//               border: "1px solid #cbd5e1",
//               fontSize: "0.875rem",
//               outline: "none",
//               backgroundColor: "#ffffff",
//               boxSizing: "border-box",
//             }}
//           >
//             <option value="">Select saving goal</option>
//             {goals.map((goal) => (
//               <option key={goal.id} value={goal.id}>
//                 {goal.title || goal.goalTitle || `Goal ${goal.id}`}
//               </option>
//             ))}
//           </select>
//         </div>

//         <button
//           type="submit"
//           data-testid="simulate-btn"
//           className="btn btn-primary"
//           style={{
//             width: "100%",
//             padding: "0.75rem 1.5rem",
//             borderRadius: "0.5rem",
//             backgroundColor: "#2563eb",
//             color: "#ffffff",
//             fontWeight: "600",
//             fontSize: "0.9375rem",
//             border: "none",
//             cursor: "pointer",
//             boxShadow: "0 2px 4px rgba(37, 99, 235, 0.25)",
//             transition: "background-color 0.15s ease",
//             marginTop: "0.5rem",
//           }}
//         >
//           Simulate Purchase
//         </button>
//       </form>

//       {error && (
//         <div
//           style={{
//             marginTop: "1rem",
//             padding: "0.85rem 1rem",
//             borderRadius: "0.5rem",
//             background: "#fef2f2",
//             border: "1px solid #fecaca",
//             color: "#b91c1c",
//             fontWeight: "600",
//           }}
//         >
//           {error}
//         </div>
//       )}

//       {result && (
//         <div
//           data-testid="simulation-result"
//           style={{
//             marginTop: "1.75rem",
//             padding: "1.5rem",
//             background: "#f0fdf4",
//             border: "1px solid #bbf7d0",
//             borderRadius: "0.75rem",
//             textAlign: "center",
//             boxShadow: "0 1px 3px rgba(0, 0, 0, 0.03)",
//           }}
//         >
//           <h3
//             style={{
//               margin: "0 0 0.5rem 0",
//               color: "#166534",
//               fontSize: "1.125rem",
//               fontWeight: "700",
//             }}
//           >
//             Simulation Result
//           </h3>
//           <p
//             style={{
//               margin: 0,
//               color: "#15803d",
//               fontSize: "1.125rem",
//               fontWeight: "700",
//             }}
//           >
//             Purchase of ${result.purchaseAmount} processed
//             <br />
//             Rule Applied: {result.ruleType}
//             <br />
//             Amount Saved: ${result.savings}
//             <br />
//             From: {result.accountName}
//             <br />
//             To: {result.goalName}
//           </p>
//         </div>
//       )}
//     </main>
//   );
// }

// export default SimulationTool;
import React, { useEffect, useMemo, useState } from "react";
import api from "../services/api";

function SimulationTool() {
  const [purchaseAmount, setPurchaseAmount] = useState("");
  const [bankAccounts, setBankAccounts] = useState([]);
  const [goals, setGoals] = useState([]);
  const [selectedAccountId, setSelectedAccountId] = useState("");
  const [selectedGoalId, setSelectedGoalId] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const [accountsRes, goalsRes] = await Promise.all([
          api.get("/bank-accounts"),
          api.get("/saving-goals"),
        ]);

        setBankAccounts(Array.isArray(accountsRes.data) ? accountsRes.data : []);
        setGoals(Array.isArray(goalsRes.data) ? goalsRes.data : []);
      } catch (err) {
        console.error("Failed to load simulation data:", err);
      }
    };

    loadData();
  }, []);

  const selectedAccount = useMemo(
    () => bankAccounts.find((a) => String(a.id) === String(selectedAccountId)),
    [bankAccounts, selectedAccountId]
  );

  const selectedGoal = useMemo(
    () => goals.find((g) => String(g.id) === String(selectedGoalId)),
    [goals, selectedGoalId]
  );

  const getRuleType = () => {
    const ruleType =
      selectedGoal?.ruleType ||
      selectedGoal?.savingRule?.ruleType ||
      "ROUND_UP";

    return String(ruleType).toUpperCase();
  };

  const handleSimulate = async (event) => {
    event.preventDefault();
    setError("");

    const amount = Number(purchaseAmount);

    if (!amount || amount <= 0) {
      setResult(null);
      setError("Enter a valid purchase amount.");
      return;
    }

    const ruleType = getRuleType();
    let savings = 0;

    if (ruleType === "ROUND_UP") {
      savings = Math.ceil(amount) - amount;
      if (savings === 0) savings = 1.0;
    } else if (ruleType === "PERCENTAGE") {
      const percent = Number(
        selectedGoal?.matchPercentage ||
          selectedGoal?.savingRule?.matchPercentage ||
          10
      );
      savings = amount * (percent / 100);
    } else {
      savings = 1.0;
    }

    if (savings < 0) savings = 0;

    try {
      const payload = {
        purchaseAmount: amount,
        ruleType: ruleType,
        bankAccountId: selectedAccountId ? Number(selectedAccountId) : null,
        savingGoalId: selectedGoalId ? Number(selectedGoalId) : null,
        percentage: Number(
          selectedGoal?.matchPercentage ||
            selectedGoal?.savingRule?.matchPercentage ||
            10
        ),
      };

      // Executes backend transaction: updates bank balances, goal current amounts, and transfer logs
      await api.post("/simulation/purchase", payload);

      setResult({
        purchaseAmount: amount.toFixed(2),
        ruleType,
        savings: savings.toFixed(2),
        accountName:
          selectedAccount?.bankName ||
          selectedAccount?.accountNumber ||
          "Selected bank account",
        goalName:
          selectedGoal?.title ||
          selectedGoal?.goalTitle ||
          "Selected saving goal",
      });
    } catch (err) {
      console.error("Simulation API error:", err);
      setError("Failed to process simulation on the backend.");
    }
  };

  return (
    <main
      data-testid="simulation-tool"
      style={{
        maxWidth: "760px",
        margin: "2.5rem auto",
        background: "#ffffff",
        borderRadius: "0.75rem",
        border: "1px solid #e2e8f0",
        padding: "2rem",
        boxShadow:
          "0 4px 6px -1px rgba(0, 0, 0, 0.06), 0 2px 4px -2px rgba(0, 0, 0, 0.03)",
      }}
    >
      <div style={{ marginBottom: "1.75rem", textAlign: "left" }}>
        <h1
          style={{
            fontSize: "1.75rem",
            fontWeight: "800",
            color: "#0f172a",
            letterSpacing: "-0.025em",
            margin: 0,
          }}
        >
          Smart Simulator
        </h1>
        <p
          style={{
            color: "#64748b",
            fontSize: "0.875rem",
            marginTop: "0.35rem",
          }}
        >
          Forecast and test how automated rules calculate savings on daily purchases.
        </p>
      </div>

      <form
        onSubmit={handleSimulate}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1.25rem",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="purchaseAmount"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569",
            }}
          >
            Purchase Amount
          </label>
          <input
            id="purchaseAmount"
            data-testid="purchase-amount-input"
            className="form-control"
            type="number"
            min="0"
            step="0.01"
            placeholder="Enter purchase amount"
            value={purchaseAmount}
            onChange={(e) => setPurchaseAmount(e.target.value)}
            style={{
              width: "100%",
              padding: "0.625rem 0.875rem",
              borderRadius: "0.5rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box",
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="bankAccount"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569",
            }}
          >
            From Bank Account
          </label>
          <select
            id="bankAccount"
            value={selectedAccountId}
            onChange={(e) => setSelectedAccountId(e.target.value)}
            style={{
              width: "100%",
              padding: "0.625rem 0.875rem",
              borderRadius: "0.5rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box",
            }}
          >
            <option value="">Select bank account</option>
            {bankAccounts.map((account) => (
              <option key={account.id} value={account.id}>
                {account.bankName || account.accountNumber || `Account ${account.id}`}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="savingGoal"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569",
            }}
          >
            To Saving Goal
          </label>
          <select
            id="savingGoal"
            value={selectedGoalId}
            onChange={(e) => setSelectedGoalId(e.target.value)}
            style={{
              width: "100%",
              padding: "0.625rem 0.875rem",
              borderRadius: "0.5rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box",
            }}
          >
            <option value="">Select saving goal</option>
            {goals.map((goal) => (
              <option key={goal.id} value={goal.id}>
                {goal.title || goal.goalTitle || `Goal ${goal.id}`}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          data-testid="simulate-btn"
          className="btn btn-primary"
          style={{
            width: "100%",
            padding: "0.75rem 1.5rem",
            borderRadius: "0.5rem",
            backgroundColor: "#2563eb",
            color: "#ffffff",
            fontWeight: "600",
            fontSize: "0.9375rem",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 2px 4px rgba(37, 99, 235, 0.25)",
            transition: "background-color 0.15s ease",
            marginTop: "0.5rem",
          }}
        >
          Simulate Purchase
        </button>
      </form>

      {error && (
        <div
          style={{
            marginTop: "1rem",
            padding: "0.85rem 1rem",
            borderRadius: "0.5rem",
            background: "#fef2f2",
            border: "1px solid #fecaca",
            color: "#b91c1c",
            fontWeight: "600",
          }}
        >
          {error}
        </div>
      )}

      {result && (
        <div
          data-testid="simulation-result"
          style={{
            marginTop: "1.75rem",
            padding: "1.5rem",
            background: "#f0fdf4",
            border: "1px solid #bbf7d0",
            borderRadius: "0.75rem",
            textAlign: "center",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.03)",
          }}
        >
          <h3
            style={{
              margin: "0 0 0.5rem 0",
              color: "#166534",
              fontSize: "1.125rem",
              fontWeight: "700",
            }}
          >
            Simulation Result
          </h3>
          <p
            style={{
              margin: 0,
              color: "#15803d",
              fontSize: "1.125rem",
              fontWeight: "700",
            }}
          >
            Purchase of ${result.purchaseAmount} processed
            <br />
            Rule Applied: {result.ruleType}
            <br />
            Amount Saved: ${result.savings}
            <br />
            From: {result.accountName}
            <br />
            To: {result.goalName}
          </p>
        </div>
      )}
    </main>
  );
}

export default SimulationTool;