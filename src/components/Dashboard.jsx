import { limits } from '../data';

const Dashboard = ({ expenses }) => {
  const today = new Date().toISOString().split('T')[0];
  
  const todayExpenses = expenses.filter(e => e.date === today);
  
  const spent = {
    Tarjeta: todayExpenses.filter(e => e.method === 'Tarjeta').reduce((acc, e) => acc + e.amount, 0),
    MP: todayExpenses.filter(e => e.method === 'MP').reduce((acc, e) => acc + e.amount, 0),
  };

  const getPercentage = (amount, limit) => Math.min((amount / limit) * 100, 100);
  const getColor = (amount, limit) => amount > limit ? 'var(--error)' : 'var(--accent)';

  return (
    <div className="dashboard">
      <h2>Resumen de Hoy</h2>
      <div className="progress-group">
        <div className="progress-item">
          <div className="label">
            <span>Tarjeta de Crédito</span>
            <span>${spent.Tarjeta.toLocaleString()} / ${limits.Tarjeta.toLocaleString()}</span>
          </div>
          <div className="progress-bar-bg">
            <div 
              className="progress-bar-fill" 
              style={{ 
                width: `${getPercentage(spent.Tarjeta, limits.Tarjeta)}%`,
                backgroundColor: getColor(spent.Tarjeta, limits.Tarjeta)
              }}
            ></div>
          </div>
        </div>

        <div className="progress-item">
          <div className="label">
            <span>Plata Propia / MP</span>
            <span>${spent.MP.toLocaleString()} / ${limits.MP.toLocaleString()}</span>
          </div>
          <div className="progress-bar-bg">
            <div 
              className="progress-bar-fill" 
              style={{ 
                width: `${getPercentage(spent.MP, limits.MP)}%`,
                backgroundColor: getColor(spent.MP, limits.MP)
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
