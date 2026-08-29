import React, {
  useState
} from "react";

import transferService from "../../services/transferService";
import {
  triggerNotification
} from "../NotificationStack";

function TransferForm({
  transfer,
  onSaved
}) {
  const [amount, setAmount] =
    useState(
      transfer?.amount ?? ""
    );

  const [transferDate, setTransferDate] =
    useState(
      transfer?.transferDate || ""
    );

  const [status, setStatus] =
    useState(
      transfer?.status || "PENDING"
    );

  const [bankAccountId, setBankAccountId] =
    useState(
      transfer?.bankAccount?.id || ""
    );

  const [savingGoalId, setSavingGoalId] =
    useState(
      transfer?.savingGoal?.id || ""
    );

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      amount: Number(amount),
      transferDate,
      status,
      bankAccount: bankAccountId
        ? { id: Number(bankAccountId) }
        : null,
      savingGoal: savingGoalId
        ? { id: Number(savingGoalId) }
        : null
    };

    try {
      if (transfer?.id) {
        await transferService.update(
          transfer.id,
          data
        );

        triggerNotification(
          "Transfer updated successfully",
          "success"
        );
      } else {
        await transferService.create(
          data
        );

        triggerNotification(
          "Transfer created successfully",
          "success"
        );
      }

      onSaved?.();
    } catch (error) {
      triggerNotification(
        error.response?.data?.message ||
          "Transfer operation failed",
        "warning"
      );
    }
  };

  return (
    <section>
      <h2>Transfer</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="transfer-amount">
          Transfer Amount
        </label>

        <input
          id="transfer-amount"
          type="number"
          placeholder="Enter transfer amount"
          value={amount}
          onChange={(event) =>
            setAmount(
              event.target.value
            )
          }
          required
        />

        <label htmlFor="transfer-date">
          Transfer Date
        </label>

        <input
          id="transfer-date"
          type="date"
          value={transferDate}
          onChange={(event) =>
            setTransferDate(
              event.target.value
            )
          }
          required
        />

        <label htmlFor="transfer-status">
          Status
        </label>

        <select
          id="transfer-status"
          value={status}
          onChange={(event) =>
            setStatus(
              event.target.value
            )
          }
        >
          <option value="PENDING">
            PENDING
          </option>

          <option value="COMPLETED">
            COMPLETED
          </option>

          <option value="FAILED">
            FAILED
          </option>
        </select>

        <label htmlFor="bank-account-id">
          Bank Account ID
        </label>

        <input
          id="bank-account-id"
          type="number"
          placeholder="Enter bank account ID"
          value={bankAccountId}
          onChange={(event) =>
            setBankAccountId(
              event.target.value
            )
          }
        />

        <label htmlFor="saving-goal-id">
          Saving Goal ID
        </label>

        <input
          id="saving-goal-id"
          type="number"
          placeholder="Enter saving goal ID"
          value={savingGoalId}
          onChange={(event) =>
            setSavingGoalId(
              event.target.value
            )
          }
        />

        <button type="submit">
          {transfer?.id
            ? "Update Transfer"
            : "Create Transfer"}
        </button>
      </form>
    </section>
  );
}

export default TransferForm;