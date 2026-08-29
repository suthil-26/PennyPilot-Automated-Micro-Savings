import React, {
  useState
} from "react";

import bankAccountService from "../../services/bankAccountService";
import {
  triggerNotification
} from "../NotificationStack";

function BankAccountForm({
  account,
  onSaved
}) {
  const [bankName, setBankName] =
    useState(account?.bankName || "");

  const [accountHolder, setAccountHolder] =
    useState(
      account?.accountHolder || ""
    );

  const [accountNumber, setAccountNumber] =
    useState(
      account?.accountNumber || ""
    );

  const [accountType, setAccountType] =
    useState(
      account?.accountType || "SAVINGS"
    );

  const [balance, setBalance] =
    useState(account?.balance ?? "");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      bankName,
      accountHolder,
      accountNumber,
      accountType,
      balance: Number(balance) || 0
    };

    try {
      if (account?.id) {
        await bankAccountService.update(
          account.id,
          data
        );

        triggerNotification(
          "Bank account updated successfully",
          "success"
        );
      } else {
        await bankAccountService.create(
          data
        );

        triggerNotification(
          "Bank account created successfully",
          "success"
        );
      }

      onSaved?.();
    } catch (error) {
      triggerNotification(
        error.response?.data?.message ||
          "Bank account operation failed",
        "warning"
      );
    }
  };

  return (
    <section>
      <h2>Bank Account</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="bank-name">
          Bank Name
        </label>

        <input
          id="bank-name"
          type="text"
          placeholder="Enter bank name"
          value={bankName}
          onChange={(event) =>
            setBankName(
              event.target.value
            )
          }
          required
        />

        <label htmlFor="account-holder">
          Account Holder
        </label>

        <input
          id="account-holder"
          type="text"
          placeholder="Enter account holder name"
          value={accountHolder}
          onChange={(event) =>
            setAccountHolder(
              event.target.value
            )
          }
          required
        />

        <label htmlFor="account-number">
          Account Number
        </label>

        <input
          id="account-number"
          type="text"
          placeholder="Enter bank account number"
          value={accountNumber}
          onChange={(event) =>
            setAccountNumber(
              event.target.value
            )
          }
          required
        />

        <label htmlFor="account-type">
          Account Type
        </label>

        <select
          id="account-type"
          value={accountType}
          onChange={(event) =>
            setAccountType(
              event.target.value
            )
          }
        >
          <option value="SAVINGS">
            SAVINGS
          </option>

          <option value="CURRENT">
            CURRENT
          </option>
        </select>

        <label htmlFor="balance">
          Balance
        </label>

        <input
          id="balance"
          type="number"
          placeholder="Enter account balance"
          value={balance}
          onChange={(event) =>
            setBalance(
              event.target.value
            )
          }
        />

        <button type="submit">
          {account?.id
            ? "Update Bank Account"
            : "Create Bank Account"}
        </button>
      </form>
    </section>
  );
}

export default BankAccountForm;