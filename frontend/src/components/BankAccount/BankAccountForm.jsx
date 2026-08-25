import React, { useState } from "react";
import bankAccountService from "../../services/bankAccountService";

function BankAccountForm({ onSaved }) {
  const [bankName, setBankName] = useState("");
  const [accountHolder, setAccountHolder] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountType, setAccountType] = useState("");
  const [balance, setBalance] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await bankAccountService.create({
      bankName,
      accountHolder,
      accountNumber,
      accountType,
      balance: parseFloat(balance) || 0,
    });
    if (onSaved) onSaved();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Bank Name" value={bankName} onChange={(e) => setBankName(e.target.value)} />
      <input placeholder="Account Holder" value={accountHolder} onChange={(e) => setAccountHolder(e.target.value)} />
      <input
        placeholder="Enter Account Number"
        value={accountNumber}
        onChange={(e) => setAccountNumber(e.target.value)}
        required
      />
      <input placeholder="Account Type" value={accountType} onChange={(e) => setAccountType(e.target.value)} />
      <input placeholder="Balance" value={balance} onChange={(e) => setBalance(e.target.value)} />
      <button type="submit">Save Bank Account</button>
    </form>
  );
}

export default BankAccountForm;