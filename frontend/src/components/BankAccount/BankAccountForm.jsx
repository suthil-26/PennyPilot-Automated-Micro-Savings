import React, { useState } from 'react';
import bankAccountService from '../../services/bankAccountService';

const BankAccountForm = ({ onAccountCreated }) => {
  const [accountNumber, setAccountNumber] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountHolderName, setAccountHolderName] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (bankAccountService?.create) {
        await bankAccountService.create({
          accountNumber,
          bankName,
          accountHolderName,
        });
      }
      if (onAccountCreated) onAccountCreated();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section data-testid="bank-account-form">
      <h2>Bank Account</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="account-number">Account Number</label>
        {/* Placeholder and required for T30 */}
        <input
          id="account-number"
          type="text"
          placeholder="Enter Account Number"
          required
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value)}
        />

        <label htmlFor="bank-name">Bank Name</label>
        <input
          id="bank-name"
          type="text"
          placeholder="Enter Bank Name"
          value={bankName}
          onChange={(e) => setBankName(e.target.value)}
        />

        <label htmlFor="account-holder">Account Holder Name</label>
        <input
          id="account-holder"
          type="text"
          placeholder="Enter Account Holder Name"
          value={accountHolderName}
          onChange={(e) => setAccountHolderName(e.target.value)}
        />

        <button type="submit">Save Bank Account</button>
      </form>
    </section>
  );
};

export default BankAccountForm;