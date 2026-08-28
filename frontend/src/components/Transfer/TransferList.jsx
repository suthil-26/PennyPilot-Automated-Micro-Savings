import React, { useEffect, useState } from "react";
import transferService from "../../services/transferService";

const TransferList = () => {
  const [transfers, setTransfers] = useState([]);   // ✅ initialize with empty array
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadTransfers = () => {
    setLoading(true);
    transferService
      .getAll()
      .then((res) => {
        setTransfers(res?.data || []);              // ✅ safe fallback
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadTransfers();
  }, []);

  if (loading) return <p>Loading transfers...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Transfers</h2>
      {transfers?.length === 0 ? (
        <p>No transfers found.</p>
      ) : (
        <ul>
          {transfers.map((transfer) => (
            <li key={transfer.id}>
              {transfer.sourceAccount} → {transfer.targetAccount} : {transfer.amount}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TransferList;
