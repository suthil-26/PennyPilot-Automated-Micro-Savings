import React, { useEffect, useState } from "react";
import bankAccountService from "../../services/bankAccountService";

function BankAccountList() {
  const [accounts, setAccounts] = useState([]);

  const loadAccounts = () => {
    bankAccountService.getAll().then((res) => setAccounts(res.data));
  };

  useEffect(() => {
    loadAccounts();
  }, []);

  const handleDelete = async (id) => {
    await bankAccountService.remove(id);
    loadAccounts();
  };

  return (
    <div>
      {accounts.map((acc) => (
        <div key={acc.id} data-testid={`account-${acc.id}`}>
          <span>{acc.bankName}</span>
          <span>{acc.accountNumber}</span>
          <span>{acc.balance}</span>
          <button onClick={() => handleDelete(acc.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default BankAccountList;