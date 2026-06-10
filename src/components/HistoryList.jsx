import { useState } from 'react';

const HistoryList = ({ expenses, onUpdateExpense, onDeleteExpense }) => {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ amount: '', description: '', method: '' });

  const groupedExpenses = expenses.reduce((acc, expense, index) => {
    const date = expense.date;
    if (!acc[date]) acc[date] = [];
    acc[date].push({ ...expense, originalIndex: index });
    return acc;
  }, {});

  const sortedDates = Object.keys(groupedExpenses).sort((a, b) => new Date(b) - new Date(a));

  const startEditing = (expense, index) => {
    setEditingId(index);
    setEditForm({ amount: expense.amount, description: expense.description, method: expense.method });
  };

  const handleSave = (index) => {
    onUpdateExpense(index, {
      ...expenses[index],
      amount: parseFloat(editForm.amount),
      description: editForm.description,
      method: editForm.method
    });
    setEditingId(null);
  };

  return (
    <div className="history-list">
      <h2>Historial de Gastos</h2>
      {sortedDates.map(date => (
        <div key={date} className="history-day">
          <h3>{new Date(date).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })}</h3>
          <ul>
            {groupedExpenses[date].map((e) => {
              const isEditing = editingId === e.originalIndex;
              return (
                <li key={e.originalIndex} className={`history-item ${isEditing ? 'editing' : ''}`}>
                  {isEditing ? (
                    <div className="edit-row">
                      <div className="edit-inputs">
                        <input 
                          type="number" 
                          value={editForm.amount} 
                          onChange={(ev) => setEditForm({...editForm, amount: ev.target.value})}
                        />
                        <select 
                          value={editForm.method} 
                          onChange={(ev) => setEditForm({...editForm, method: ev.target.value})}
                        >
                          <option value="Tarjeta">Tarjeta</option>
                          <option value="MP">MP</option>
                        </select>
                        <input 
                          type="text" 
                          value={editForm.description} 
                          onChange={(ev) => setEditForm({...editForm, description: ev.target.value})}
                        />
                      </div>
                      <div className="edit-actions">
                        <button onClick={() => handleSave(e.originalIndex)} className="btn-save">💾</button>
                        <button onClick={() => setEditingId(null)} className="btn-cancel">✖</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="item-info" onClick={() => startEditing(e, e.originalIndex)}>
                        <span className={`method-badge ${e.method}`}>{e.method === 'Tarjeta' ? '💳' : '💵'}</span>
                        <span className="description">{e.description}</span>
                      </div>
                      <div className="item-right">
                        <span className="amount">${e.amount.toLocaleString()}</span>
                        <button className="btn-delete" onClick={() => onDeleteExpense(e.originalIndex)}>🗑️</button>
                      </div>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default HistoryList;
