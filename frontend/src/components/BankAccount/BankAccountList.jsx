import React, {
  useEffect,
  useState
} from "react";

import bankAccountService from "../../services/bankAccountService";

function BankAccountList({
  onEdit,
  refreshKey = 0
}) {
  const [accounts, setAccounts] =
    useState([]);

  const loadAccounts = async () => {
    try {
      const response =
        await bankAccountService.getAll();

      setAccounts(
        Array.isArray(response.data)
          ? response.data
          : []
      );
    } catch (error) {
      setAccounts([]);
    }
  };

  useEffect(() => {
    loadAccounts();
  }, [refreshKey]);

  return (
    <section>
      <h2>Bank Accounts</h2>

      {accounts.length === 0 && (
        <p>
          No bank accounts found.
        </p>
      )}

      {accounts.map((account) => (
        <article
          key={account.id}
          data-testid={`account-${account.id}`}
        >
          <h3>
            {account.bankName}
          </h3>

          <p>
            Account Holder:{" "}
            {account.accountHolder}
          </p>

          <p>
            Account Number:{" "}
            {account.accountNumber}
          </p>

          <p>
            Balance: {account.balance}
          </p>

          {onEdit && (
            <button
              type="button"
              onClick={() =>
                onEdit(account)
              }
            >
              Edit
            </button>
          )}
        </article>
      ))}
    </section>
  );
}

export default BankAccountList;