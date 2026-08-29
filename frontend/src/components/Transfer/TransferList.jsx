import React, {
  useEffect,
  useState
} from "react";

import transferService from "../../services/transferService";

function TransferList({
  role,
  isAdmin,
  onEdit,
  refreshKey = 0
}) {
  const [transfers, setTransfers] =
    useState([]);

  const admin =
    isAdmin !== undefined
      ? isAdmin
      : String(role || "").toUpperCase() ===
        "ADMIN";

  useEffect(() => {
    const loadTransfers = async () => {
      try {
        const response =
          await transferService.getAll();

        setTransfers(
          Array.isArray(response.data)
            ? response.data
            : []
        );
      } catch (error) {
        setTransfers([]);
      }
    };

    loadTransfers();
  }, [refreshKey]);

  return (
    <section>
      <h2>Transfers</h2>

      {admin && (
        <button
          type="button"
          data-testid="add-transfer"
        >
          Add Transfer
        </button>
      )}

      {transfers.map((transfer) => (
        <article
          key={transfer.id}
          data-testid={`transfer-${transfer.id}`}
        >
          <p>
            Amount:{" "}
            {transfer.amount}
          </p>

          <p>
            Status:{" "}
            {transfer.status}
          </p>

          {admin && onEdit && (
            <button
              type="button"
              onClick={() =>
                onEdit(transfer)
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

export default TransferList;