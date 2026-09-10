import React, { useState } from 'react';

const BankAccountsPage = () => {
  // 1. State for the form
  const [formData, setFormData] = useState({
    accountNumber: '',
    bankName: '',
    accountHolderName: '',
  });

  // 2. Mock state for the list (matches your screenshot)
  const [accounts, setAccounts] = useState([
    { id: 1, bankName: 'SBI', accountHolderName: 'Suthil', accountNumber: '1234567890', balance: 1000 },
    { id: 2, bankName: 'sbi', accountHolderName: 'suthil', accountNumber: '1234567890', balance: 1000 },
    { id: 3, bankName: 'SBI', accountHolderName: 'Suthil', accountNumber: '1234567890', balance: 1000 },
  ]);

  const handleSave = (e) => {
    e.preventDefault();
    // Temporary logic to add the new account to the UI list immediately
    const newAccount = {
      id: accounts.length + 1,
      bankName: formData.bankName,
      accountHolderName: formData.accountHolderName,
      accountNumber: formData.accountNumber,
      balance: 0, // Default balance for new accounts
    };
    
    setAccounts([...accounts, newAccount]);
    
    // Clear the form
    setFormData({ accountNumber: '', bankName: '', accountHolderName: '' });
    
    // TODO: Dispatch Redux action or Axios POST here
  };

  return (
    <main>
      
      {/* 1. Add Bank Account Form Card */}
      <div className="table-container">
        <h2 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Add Bank Account</h2>
        
        <form onSubmit={handleSave} style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'flex-end' }}>
          
          <div style={{ flex: '1', minWidth: '200px' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem' }}>
              Account Number
            </label>
            <input 
              type="text" 
              placeholder="Enter Account Number"
              value={formData.accountNumber}
              onChange={(e) => setFormData({...formData, accountNumber: e.target.value})}
              className="form-control"
              required
            />
          </div>

          <div style={{ flex: '1', minWidth: '200px' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem' }}>
              Bank Name
            </label>
            <input 
              type="text" 
              placeholder="e.g. Chase, SBI"
              value={formData.bankName}
              onChange={(e) => setFormData({...formData, bankName: e.target.value})}
              className="form-control"
              required
            />
          </div>

          <div style={{ flex: '1', minWidth: '200px' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.9rem' }}>
              Account Holder Name
            </label>
            <input 
              type="text" 
              placeholder="Enter Account Holder Name"
              value={formData.accountHolderName}
              onChange={(e) => setFormData({...formData, accountHolderName: e.target.value})}
              className="form-control"
              required
            />
          </div>

          <div>
            <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', height: '100%' }}>
              Save Bank Account
            </button>
          </div>

        </form>
      </div>

      {/* 2. Bank Accounts List Card */}
      <div className="table-container">
        <div className="table-header-flex">
          <h2>Bank Accounts</h2>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Bank Name</th>
                <th>Account Holder</th>
                <th>Account Number</th>
                <th>Balance</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {accounts.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', color: '#6c757d' }}>No accounts found.</td>
                </tr>
              ) : (
                accounts.map((acc) => (
                  <tr key={acc.id}>
                    <td>{acc.id}</td>
                    <td style={{ fontWeight: '500' }}>{acc.bankName}</td>
                    <td>{acc.accountHolderName}</td>
                    <td>{acc.accountNumber}</td>
                    <td>${acc.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                    <td>
                      <div className="action-group">
                        <button className="btn btn-primary" style={{ fontSize: '0.8rem' }}>Edit</button>
                        <button className="btn btn-danger" style={{ fontSize: '0.8rem' }}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </main>
  );
};

export default BankAccountsPage;