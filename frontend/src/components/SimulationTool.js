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
import React, { useState } from "react";

const SmartSimulator = () => {
  const [amount, setAmount] = useState("");
  const [ruleType, setRuleType] = useState("ROUND_UP");
  const [result, setResult] = useState(null);

  const handleSimulate = () => {
    const purchase = parseFloat(amount) || 0;
    let savings = 0;

    if (ruleType === "ROUND_UP") {
      savings = Math.ceil(purchase) - purchase;
      if (savings === 0) savings = 1.0;
    } else {
      savings = purchase * 0.1;
    }

    setResult({ purchase, savings });
  };

  return (
    <main
      data-testid="simulation-tool"
      style={{
        maxWidth: "580px",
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

      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="purchase-amount"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569",
            }}
          >
            Purchase Amount
          </label>
          <input
            id="purchase-amount"
            className="form-control"
            type="number"
            placeholder="Enter purchase amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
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
            htmlFor="simulation-rule"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569",
            }}
          >
            Rule Type
          </label>
          <select
            id="simulation-rule"
            className="form-control"
            value={ruleType}
            onChange={(e) => setRuleType(e.target.value)}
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
            <option value="ROUND_UP">ROUND_UP</option>
            <option value="PERCENTAGE">PERCENTAGE</option>
          </select>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={handleSimulate}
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
      </div>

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
            Calculated Savings: {result.savings}
          </p>
        </div>
      )}
    </main>
  );
};

export default SmartSimulator;