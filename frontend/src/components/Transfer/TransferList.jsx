import React, {
  useEffect,
  useState
} from "react";

import transferService from "../../services/transferService";

function TransferList({
  role,
  onEdit,
  refreshKey = 0
}) {
  const [transfers, setTransfers] =
    useState([]);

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

  useEffect(() => {
    loadTransfers();
  }, [refreshKey]);

  return (
    <section>
      <h2>Transfers</h2>

      {transfers.length === 0 && (
        <p>
          No transfers found.
        </p>
      )}

      {transfers.map((transfer) => (
        <article
          key={transfer.id}
          data-testid={`transfer-${transfer.id}`}
        >
          <p>
            Amount: {transfer.amount}
          </p>

          <p>
            Date:{" "}
            {transfer.transferDate}
          </p>

          <p>
            Status: {transfer.status}
          </p>

          {role === "ADMIN" &&
            onEdit && (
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