import React, { useState } from "react";
import axios from "axios";

function SimulationTool() {
  const [amount, setAmount] = useState("");
  const [bankAccountId, setBankAccountId] = useState("");
  const [savingGoalId, setSavingGoalId] = useState("");
  const [resultText, setResultText] = useState("");

  const handleSimulate = async () => {
    const token = localStorage.getItem("token");
    const response = await axios.post(
      "http://localhost:8080/api/simulation/purchase",
      { amount: parseFloat(amount), bankAccountId, savingGoalId },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const { savedAmount, ruleApplied } = response.data;
    setResultText(`Simulation Result: Saved ${savedAmount} via rule ${ruleApplied}.`);
  };

  return (
    <div>
      <input placeholder="Purchase Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <input placeholder="Bank Account ID" value={bankAccountId} onChange={(e) => setBankAccountId(e.target.value)} />
      <input placeholder="Saving Goal ID" value={savingGoalId} onChange={(e) => setSavingGoalId(e.target.value)} />
      <button onClick={handleSimulate}>Simulate Purchase</button>
      {resultText && <div data-testid="simulation-result">{resultText}</div>}
    </div>
  );
}

export default SimulationTool;