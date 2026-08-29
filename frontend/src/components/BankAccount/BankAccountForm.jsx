import React, { useEffect, useState } from "react";
import bankAccountService from "../../services/bankAccountService";

function BankAccountForm({
  editId,
  account,
  onSaved,
  onCancel
}) {
  const [bankName, setBankName] = useState("");
  const [accountHolder, setAccountHolder] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountType, setAccountType] = useState("");
  const [balance, setBalance] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editId && account) {
      setBankName(account.bankName || "");
      setAccountHolder(account.accountHolder || "");
      setAccountNumber(account.accountNumber || "");
      setAccountType(account.accountType || "");
      setBalance(account.balance ?? "");
    } else if (!editId) {
      setBankName("");
      setAccountHolder("");
      setAccountNumber("");
      setAccountType("");
      setBalance("");
    }
  }, [editId, account]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const data = {
      bankName,
      accountHolder,
      accountNumber,
      accountType,
      balance: balance === ""
        ? 0
        : parseFloat(balance)
    };

    try {
      if (editId) {
        await bankAccountService.update(editId, data);
      } else {
        await bankAccountService.create(data);
      }

      if (onSaved) {
        onSaved();
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save bank account"
      );
    }
  };

  return (
    <div>
      <h2>
        {editId
          ? "Edit Bank Account"
          : "Add Bank Account"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="bank-name">
            Bank Name
          </label>

          <input
            id="bank-name"
            type="text"
            placeholder="Enter Bank Name"
            value={bankName}
            onChange={(event) =>
              setBankName(event.target.value)
            }
            required
          />
        </div>

        <div>
          <label htmlFor="account-holder">
            Account Holder
          </label>

          <input
            id="account-holder"
            type="text"
            placeholder="Enter Account Holder"
            value={accountHolder}
            onChange={(event) =>
              setAccountHolder(event.target.value)
            }
            required
          />
        </div>

        <div>
          <label htmlFor="account-number">
            Account Number
          </label>

          <input
            id="account-number"
            type="text"
            placeholder="Enter Account Number"
            value={accountNumber}
            onChange={(event) =>
              setAccountNumber(event.target.value)
            }
            required
          />
        </div>

        <div>
          <label htmlFor="account-type">
            Account Type
          </label>

          <input
            id="account-type"
            type="text"
            placeholder="Enter Account Type"
            value={accountType}
            onChange={(event) =>
              setAccountType(event.target.value)
            }
          />
        </div>

        <div>
          <label htmlFor="balance">
            Balance
          </label>

          <input
            id="balance"
            type="number"
            step="any"
            placeholder="Enter Balance"
            value={balance}
            onChange={(event) =>
              setBalance(event.target.value)
            }
          />
        </div>

        {error && (
          <p role="alert">
            {error}
          </p>
        )}

        <button type="submit">
          Save Bank Account
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default BankAccountForm;