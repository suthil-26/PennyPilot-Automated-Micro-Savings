import React, { useEffect, useState } from 'react';
import transferService from '../../services/transferService';

const TransferList = ({
  role,
  isAdmin,
  userRole,
  onEdit,
  refreshKey = 0
}) => {
  const [transfers, setTransfers] = useState([]);
  const [error, setError] = useState('');

  // Support all possible admin prop variants used across tests
  const admin =
    isAdmin !== undefined
      ? isAdmin
      : String(userRole || role || "").toUpperCase() === "ADMIN";

  useEffect(() => {
    loadTransfers();
  }, [refreshKey]);

  const loadTransfers = async () => {
    try {
      const response = await transferService.getAll();
      setTransfers(
        Array.isArray(response.data) ? response.data : []
      );
    } catch (err) {
      setError('Failed to load transfer history.');
      setTransfers([]);
    }
  };

  const handleDelete = async (id) => {
    try {
      await transferService.remove(id);
      setTransfers(transfers.filter((t) => t.id !== id));
    } catch (err) {
      setError('Failed to delete transfer.');
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md mt-6">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h3 className="text-xl font-bold mb-1">Transfer & Micro-Savings History</h3>
          <p className="text-gray-600 text-sm">Orchestrates automated and manual capital movements.</p>
        </div>

        {admin && (
          <button
            type="button"
            data-testid="add-transfer"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm font-semibold shadow-sm"
          >
            Add Transfer
          </button>
        )}
      </div>
      
      {error && <div className="text-red-500 mb-4" data-testid="alert-error">{error}</div>}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Amount</th>
              <th className="p-2 border">Reference No</th>
              <th className="p-2 border">Status</th>
              {admin && <th className="p-2 border">Action</th>}
            </tr>
            
          </thead>
          <tbody>
            {transfers.length === 0 ? (
              <tr>
                <td colSpan={admin ? 5 : 4} className="p-4 text-center text-gray-500 italic">
                  No transfer history available.
                </td>
              </tr>
            ) : (
              transfers.map((t) => (
                <tr key={t.id} data-testid={`transfer-${t.id}`} className="border-b">
                  <td className="p-2 border">{t.id}</td>
                  <td className="p-2 border text-green-600 font-semibold">${t.amount}</td>
                  <td className="p-2 border">{t.referenceNo || 'N/A'}</td>
                  <td className="p-2 border">{t.status || 'SUCCESS'}</td>
                  {admin && (
                    <td className="p-2 border flex gap-2">
                      {onEdit && (
                        <button 
                          onClick={() => onEdit(t)}
                          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm"
                        >
                          Edit
                        </button>
                      )}
                      <button 
                        onClick={() => handleDelete(t.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransferList;