import React, { useEffect, useState } from "react";
import transferService from "../../services/transferService";

function TransferForm({
  editId,
  transfer,
  onSaved,
  onCancel
}) {
  const [amount, setAmount] = useState("");
  const [bankAccountId, setBankAccountId] = useState("");
  const [savingGoalId, setSavingGoalId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editId && transfer) {
      setAmount(transfer.amount ?? "");

      setBankAccountId(
        transfer.bankAccount?.id ??
        transfer.bankAccountId ??
        ""
      );

      setSavingGoalId(
        transfer.savingGoal?.id ??
        transfer.savingGoalId ??
        ""
      );
    } else if (!editId) {
      setAmount("");
      setBankAccountId("");
      setSavingGoalId("");
    }
  }, [editId, transfer]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const data = {
      amount: parseFloat(amount),
      bankAccountId: Number(bankAccountId),
      savingGoalId: Number(savingGoalId)
    };

    try {
      if (editId) {
        await transferService.update(editId, data);
      } else {
        await transferService.create(data);
      }

      if (onSaved) {
        onSaved();
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save transfer"
      );
    }
  };

  return (
    <div>
      <h2>
        {editId ? "Edit Transfer" : "Add Transfer"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="transfer-amount">
            Amount
          </label>

          <input
            id="transfer-amount"
            type="number"
            step="any"
            placeholder="Enter Amount"
            value={amount}
            onChange={(event) =>
              setAmount(event.target.value)
            }
            required
          />
        </div>

        <div>
          <label htmlFor="bank-account-id">
            Bank Account ID
          </label>

          <input
            id="bank-account-id"
            type="number"
            placeholder="Bank Account ID"
            value={bankAccountId}
            onChange={(event) =>
              setBankAccountId(event.target.value)
            }
            required
          />
        </div>

        <div>
          <label htmlFor="saving-goal-id">
            Saving Goal ID
          </label>

          <input
            id="saving-goal-id"
            type="number"
            placeholder="Saving Goal ID"
            value={savingGoalId}
            onChange={(event) =>
              setSavingGoalId(event.target.value)
            }
            required
          />
        </div>

        {error && (
          <p role="alert">
            {error}
          </p>
        )}

        <button type="submit">
          Save Transfer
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

export default TransferForm;