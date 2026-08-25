import React, { useState } from "react";
import transferService from "../../services/transferService";

function TransferForm({ onSaved }) {
  const [amount, setAmount] = useState("");
  const [bankAccountId, setBankAccountId] = useState("");
  const [savingGoalId, setSavingGoalId] = useState("");
  const [referenceNo, setReferenceNo] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await transferService.create({
      amount: parseFloat(amount),
      bankAccountId,
      savingGoalId,
      referenceNo,
    });
    if (onSaved) onSaved();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <input placeholder="Bank Account ID" value={bankAccountId} onChange={(e) => setBankAccountId(e.target.value)} />
      <input placeholder="Saving Goal ID" value={savingGoalId} onChange={(e) => setSavingGoalId(e.target.value)} />
      <input placeholder="Reference No" value={referenceNo} onChange={(e) => setReferenceNo(e.target.value)} />
      <button type="submit">Save Transfer</button>
    </form>
  );
}

export default TransferForm;