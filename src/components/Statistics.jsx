const Statistics = ({ expenses }) => {
  const totalSpent = expenses.reduce((acc, e) => acc + e.amount, 0);
  
  const byMethod = expenses.reduce((acc, e) => {
    acc[e.method] = (acc[e.method] || 0) + e.amount;
    return acc;
  }, { Tarjeta: 0, MP: 0 });

  const uniqueDates = [...new Set(expenses.map(e => e.date))];
  const daysCount = uniqueDates.length || 1;
  const averageDaily = totalSpent / daysCount;

  const averageByMethod = {
    Tarjeta: byMethod.Tarjeta / daysCount,
    MP: byMethod.MP / daysCount
  };

  return (
    <div className="statistics">
      <h2>Estadísticas Generales</h2>
      <div className="stats-grid">
        <div className="stat-card main">
          <h3>Total Gastado</h3>
          <p className="stat-value">${totalSpent.toLocaleString()}</p>
          <p className="stat-detail">en {daysCount} días registrados</p>
        </div>
        
        <div className="stat-card">
          <h3>Promedio Diario</h3>
          <p className="stat-value">${Math.round(averageDaily).toLocaleString()}</p>
          <div className="stat-subvalues">
            <span>💳 T: ${Math.round(averageByMethod.Tarjeta).toLocaleString()}</span>
            <span>💵 MP: ${Math.round(averageByMethod.MP).toLocaleString()}</span>
          </div>
        </div>

        <div className="stat-card">
          <h3>Desglose por Método</h3>
          <div className="stat-bars">
            <div className="method-stat">
              <label>Tarjeta</label>
              <div className="stat-bar-bg">
                <div 
                  className="stat-bar-fill tarjeta" 
                  style={{ width: `${(byMethod.Tarjeta / totalSpent) * 100}%` }}
                ></div>
              </div>
              <span>${byMethod.Tarjeta.toLocaleString()}</span>
            </div>
            <div className="method-stat">
              <label>MP / Efectivo</label>
              <div className="stat-bar-bg">
                <div 
                  className="stat-bar-fill mp" 
                  style={{ width: `${(byMethod.MP / totalSpent) * 100}%` }}
                ></div>
              </div>
              <span>${byMethod.MP.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
