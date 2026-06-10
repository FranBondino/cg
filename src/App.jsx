import { useLocalStorage } from './hooks/useLocalStorage';
import { initialExpenses, initialFixedStructure } from './data';
import Dashboard from './components/Dashboard';
import ExpenseForm from './components/ExpenseForm';
import HistoryList from './components/HistoryList';
import FixedCosts from './components/FixedCosts';
import Statistics from './components/Statistics';
import './App.css';

function App() {
  const [expenses, setExpenses] = useLocalStorage('expenses', initialExpenses);
  const [fixedData] = useLocalStorage('fixed_structure', initialFixedStructure);

  const handleAddExpense = (newExpense) => {
    setExpenses([newExpense, ...expenses]);
  };

  const handleUpdateExpense = (index, updatedExpense) => {
    const newExpenses = [...expenses];
    newExpenses[index] = updatedExpense;
    setExpenses(newExpenses);
  };

  const handleDeleteExpense = (index) => {
    if (window.confirm('¿Estás seguro de que querés eliminar este gasto?')) {
      const newExpenses = [...expenses];
      newExpenses.splice(index, 1);
      setExpenses(newExpenses);
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>Control de Gastos</h1>
        <p className="subtitle">Estrategia y Seguimiento</p>
      </header>

      <main>
        <section className="dashboard-section">
          <div className="top-grid">
            <Dashboard expenses={expenses} />
            <ExpenseForm onAddExpense={handleAddExpense} />
          </div>
        </section>

        <section className="stats-section">
          <Statistics expenses={expenses} />
        </section>

        <div className="bottom-grid">
          <HistoryList 
            expenses={expenses} 
            onUpdateExpense={handleUpdateExpense} 
            onDeleteExpense={handleDeleteExpense}
          />
          <FixedCosts fixedData={fixedData} />
        </div>
      </main>

      <footer>
        <p>Gemini CLI Edition • 2026</p>
      </footer>
    </div>
  );
}

export default App;
