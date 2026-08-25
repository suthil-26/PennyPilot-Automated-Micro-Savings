import React, { useEffect, useState } from "react";
import transferService from "../../services/transferService";

function TransferList({ role }) {
  const [transfers, setTransfers] = useState([]);

  const loadTransfers = () => {
    transferService.getAll().then((res) => setTransfers(res.data));
  };

  useEffect(() => {
    loadTransfers();
  }, []);

  const handleDelete = async (id) => {
    await transferService.remove(id);
    loadTransfers();
  };

  return (
    <div>
      {role === "ADMIN" && <button>Add Transfer</button>}
      {transfers.map((t) => (
        <div key={t.id} data-testid={`transfer-${t.id}`}>
          <span>{t.amount}</span>
          <span>{t.referenceNo}</span>
          {role === "ADMIN" && (
            <button onClick={() => handleDelete(t.id)}>Delete</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default TransferList;