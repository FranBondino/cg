import { useState } from 'react';

const ExpenseForm = ({ onAddExpense }) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [method, setMethod] = useState('Tarjeta');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !description) return;

    onAddExpense({
      date: new Date().toISOString().split('T')[0],
      amount: parseFloat(amount),
      description,
      method
    });

    setAmount('');
    setDescription('');
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2>Registrar Gasto</h2>
      <div className="input-group">
        <input 
          type="number" 
          placeholder="Monto" 
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          <option value="Tarjeta">Tarjeta de Crédito</option>
          <option value="MP">Plata Propia / MP</option>
        </select>
      </div>
      <input 
        type="text" 
        placeholder="Descripción (ej. Café, Uber, Súper)" 
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <button type="submit" className="btn-primary">Guardar Gasto</button>
    </form>
  );
};

export default ExpenseForm;
