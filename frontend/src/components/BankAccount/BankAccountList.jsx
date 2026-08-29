import React from "react";

function BankAccountList({
  accounts = [],
  onEdit,
  onDelete
}) {
  return (
    <div>
      <h2>Bank Accounts</h2>

      {accounts.length === 0 ? (
        <p>No bank accounts found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Bank Name</th>
              <th>Account Holder</th>
              <th>Account Number</th>
              <th>Balance</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {accounts.map((account) => (
              <tr key={account.id}>
                <td>
                  {account.id}
                </td>

                <td>
                  {account.bankName}
                </td>

                <td>
                  {account.accountHolder}
                </td>

                <td>
                  {account.accountNumber}
                </td>

                <td>
                  {account.balance}
                </td>

                <td>
                  {onEdit && (
                    <button
                      type="button"
                      onClick={() =>
                        onEdit(account.id)
                      }
                    >
                      Edit
                    </button>
                  )}

                  {onDelete && (
                    <button
                      type="button"
                      onClick={() =>
                        onDelete(account.id)
                      }
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default BankAccountList;