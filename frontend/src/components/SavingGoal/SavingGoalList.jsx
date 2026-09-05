import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import savingGoalService from '../../services/savingGoalService';

const SavingGoalList = ({ onEdit, refreshKey }) => {
  const [goals, setGoals] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  const auth = useSelector((state) => state.auth) || {};
  const isAdmin = auth.role === 'ADMIN' || localStorage.getItem('role') === 'ADMIN';

  useEffect(() => {
    let mounted = true;
    const fetchGoals = async () => {
      try {
        if (savingGoalService && typeof savingGoalService.getAll === 'function') {
          const res = await savingGoalService.getAll();
          const data = res?.data !== undefined ? res.data : res;
          if (mounted) setGoals(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchGoals();
    return () => { mounted = false; };
  }, [refreshKey, filterStatus]);

  const filteredGoals = goals.filter((goal) => {
    const matchesFilter = filterStatus === 'ALL' || goal.status === filterStatus || (filterStatus === 'COMPLETED' && goal.currentAmount >= goal.targetAmount);
    const matchesSearch = !searchTerm || (goal.title && goal.title.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="table-container">
      <div className="table-header-flex">
        <h2>SavingGoal List</h2>
        {isAdmin && (
          <button type="button" className="btn btn-primary" onClick={() => onEdit && onEdit({})}>
            + Add SavingGoal
          </button>
        )}
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
        <input 
          type="text" 
          placeholder="Search by SavingGoal Title or BankAccount Name" 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
          className="form-control"
        />
        <select data-testid="filter-dropdown" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="form-control" style={{ width: 'auto' }}>
          <option value="ALL">ALL GOALS</option>
          <option value="ACTIVE">ACTIVE</option>
          <option value="COMPLETED">COMPLETED</option>
        </select>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Target Amount</th>
            <th>Current Amount</th>
            {isAdmin && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {filteredGoals.map((goal, index) => (
            <tr key={goal.id || index} data-testid="goal-card">
              <td>{goal.id || index + 1}</td>
              <td>{goal.title}</td>
              <td>${goal.targetAmount}</td>
              <td>${goal.currentAmount}</td>
              
              {isAdmin && (
                <td>
                  <div className="action-group">
                    <button className="btn btn-primary" onClick={() => onEdit(goal)}>Edit</button>
                    <button className="btn btn-danger">Delete</button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SavingGoalList;