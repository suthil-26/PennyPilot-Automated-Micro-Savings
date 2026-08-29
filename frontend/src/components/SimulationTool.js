import React, { useState } from "react";
import axios from "axios";

function SimulationTool() {
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleSimulation = async () => {
    setResult("");
    setError("");

    try {
      const response = await axios.post(
        "/api/simulation/purchase",
        {
          amount: parseFloat(amount)
        }
      );

      const data = response.data || {};

      const savedAmount =
        data.savedAmount ?? 0;

      const ruleApplied =
        data.ruleApplied ?? "";

      setResult(
        `Simulation Result: Saved $${savedAmount} via rule ${ruleApplied}.`
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Simulation failed"
      );
    }
  };

  return (
    <div>
      <h2>Simulation Tool</h2>

      <label htmlFor="purchase-amount">
        Purchase Amount
      </label>

      <input
        id="purchase-amount"
        type="number"
        step="any"
        placeholder="Purchase Amount"
        value={amount}
        onChange={(event) =>
          setAmount(event.target.value)
        }
      />

      <button
        type="button"
        onClick={handleSimulation}
      >
        Simulate Purchase
      </button>

      {result && (
        <p>
          {result}
        </p>
      )}

      {error && (
        <p role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default SimulationTool;