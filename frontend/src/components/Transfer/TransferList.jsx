import React from "react";

function TransferList({
  transfers = [],
  role = localStorage.getItem("role"),
  onEdit,
  onDelete,
  onAdd
}) {
  const isAdmin =
    String(role || "").toUpperCase() === "ADMIN";

  return (
    <div>
      <h2>Transfers</h2>

      {isAdmin && (
        <button
          type="button"
          onClick={onAdd}
        >
          Add Transfer
        </button>
      )}

      {transfers.length === 0 ? (
        <p>No transfers found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Amount</th>
              <th>Transfer Date</th>
              <th>Status</th>
              <th>Reference No</th>

              {isAdmin && (
                <th>Actions</th>
              )}
            </tr>
          </thead>

          <tbody>
            {transfers.map((transfer) => (
              <tr key={transfer.id}>
                <td>
                  {transfer.id}
                </td>

                <td>
                  {transfer.amount}
                </td>

                <td>
                  {transfer.transferDate}
                </td>

                <td>
                  {transfer.status}
                </td>

                <td>
                  {transfer.referenceNo}
                </td>

                {isAdmin && (
                  <td>
                    {onEdit && (
                      <button
                        type="button"
                        onClick={() =>
                          onEdit(transfer.id)
                        }
                      >
                        Edit
                      </button>
                    )}

                    {onDelete && (
                      <button
                        type="button"
                        onClick={() =>
                          onDelete(transfer.id)
                        }
                      >
                        Delete
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TransferList;