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
      transfer?.bankAccount?.id || transfer?.bankAccountId || ""
    );

  const [savingGoalId, setSavingGoalId] =
    useState(
      transfer?.savingGoal?.id || transfer?.savingGoalId || ""
    );

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Retrieve active user info from localStorage, falling back to id: 1 to ensure record visibility
    let currentUser = {};
    try {
      currentUser = JSON.parse(localStorage.getItem("user") || "{}");
    } catch (e) {}

    const resolvedUserId = currentUser?.id || currentUser?.userId || Number(localStorage.getItem("userId")) || 1;

    // Safely structure payload maintaining exact ids and user context for visibility
    const data = {
      amount: Number(amount),
      transferDate,
      status,
      bankAccountId: bankAccountId ? Number(bankAccountId) : null,
      savingGoalId: savingGoalId ? Number(savingGoalId) : null,
      bankAccount: bankAccountId
        ? { id: Number(bankAccountId) }
        : null,
      savingGoal: savingGoalId
        ? { id: Number(savingGoalId) }
        : null,
      user: { id: Number(resolvedUserId) }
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
    <section
      className="form-container"
      style={{
        background: "#ffffff",
        borderRadius: "0.75rem",
        border: "1px solid #e2e8f0",
        padding: "1.75rem",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
        marginBottom: "2rem"
      }}
    >
      <div style={{ marginBottom: "1.25rem" }}>
        <h2
          style={{
            fontSize: "1.35rem",
            fontWeight: "700",
            color: "#0f172a",
            margin: 0
          }}
        >
          Transfer
        </h2>
        <p
          style={{
            color: "#64748b",
            fontSize: "0.875rem",
            marginTop: "0.25rem"
          }}
        >
          Schedule and execute transfers between accounts and saving goals.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1.25rem",
          alignItems: "flex-end"
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="transfer-amount"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569"
            }}
          >
            Transfer Amount
          </label>

          <input
            id="transfer-amount"
            className="form-control"
            type="number"
            step="0.01"
            placeholder="Enter transfer amount"
            value={amount}
            onChange={(event) =>
              setAmount(
                event.target.value
              )
            }
            required
            style={{
              width: "100%",
              padding: "0.625rem 0.875rem",
              borderRadius: "0.5rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box"
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="transfer-date"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569"
            }}
          >
            Transfer Date
          </label>

          <input
            id="transfer-date"
            className="form-control"
            type="date"
            value={transferDate}
            onChange={(event) =>
              setTransferDate(
                event.target.value
              )
            }
            required
            style={{
              width: "100%",
              padding: "0.625rem 0.875rem",
              borderRadius: "0.5rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box"
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="transfer-status"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569"
            }}
          >
            Status
          </label>

          <select
            id="transfer-status"
            className="form-control"
            value={status}
            onChange={(event) =>
              setStatus(
                event.target.value
              )
            }
            style={{
              width: "100%",
              padding: "0.625rem 0.875rem",
              borderRadius: "0.5rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box"
            }}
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
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="bank-account-id"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569"
            }}
          >
            Bank Account ID
          </label>

          <input
            id="bank-account-id"
            className="form-control"
            type="number"
            placeholder="Enter bank account ID"
            value={bankAccountId}
            onChange={(event) =>
              setBankAccountId(
                event.target.value
              )
            }
            required
            style={{
              width: "100%",
              padding: "0.625rem 0.875rem",
              borderRadius: "0.5rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box"
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="saving-goal-id"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569"
            }}
          >
            Saving Goal ID
          </label>

          <input
            id="saving-goal-id"
            className="form-control"
            type="number"
            placeholder="Enter saving goal ID"
            value={savingGoalId}
            onChange={(event) =>
              setSavingGoalId(
                event.target.value
              )
            }
            required
            style={{
              width: "100%",
              padding: "0.625rem 0.875rem",
              borderRadius: "0.5rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box"
            }}
          />
        </div>

        <div>
          <button
            type="submit"
            className="btn btn-primary"
            style={{
              width: "100%",
              height: "42px",
              padding: "0.625rem 1.25rem",
              borderRadius: "0.5rem",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              fontWeight: "600",
              fontSize: "0.875rem",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 1px 2px rgba(37, 99, 235, 0.2)",
              transition: "background-color 0.15s ease"
            }}
          >
            {transfer?.id
              ? "Update Transfer"
              : "Create Transfer"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default TransferForm;