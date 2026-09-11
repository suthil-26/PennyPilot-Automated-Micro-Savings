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
      </div>
      
      {error && <div className="text-red-500 mb-4" data-testid="alert-error">{error}</div>}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse" style={{ minWidth: "600px" }}>
          <thead>
            <tr className="bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              <th className="py-3 px-4 border-b">ID</th>
              <th className="py-3 px-4 border-b">Amount</th>
              <th className="py-3 px-4 border-b">Reference No</th>
              <th className="py-3 px-4 border-b">Status</th>
              {admin && <th className="py-3 px-4 border-b">Action</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {transfers.length === 0 ? (
              <tr>
                <td colSpan={admin ? 5 : 4} className="p-6 text-center text-gray-500 italic">
                  No transfer history available.
                </td>
              </tr>
            ) : (
              transfers.map((t) => (
                <tr key={t.id} data-testid={`transfer-${t.id}`}>
                  <td className="py-3 px-4 text-sm text-gray-800 font-medium">{t.id}</td>
                  <td className="py-3 px-4 text-sm text-green-600 font-bold">${t.amount}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{t.referenceNo || 'N/A'}</td>
                  <td className="py-3 px-4 text-sm">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      t.status === 'COMPLETED' ? 'bg-green-100 text-green-800' : 
                      t.status === 'FAILED' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {t.status || 'PENDING'}
                    </span>
                  </td>
                  {admin && (
                    <td className="py-3 px-4 text-sm flex gap-2">
                      {onEdit && (
                        <button 
                          onClick={() => onEdit(t)}
                          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-xs font-semibold transition"
                        >
                          Edit
                        </button>
                      )}
                      <button 
                        onClick={() => handleDelete(t.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-xs font-semibold transition"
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