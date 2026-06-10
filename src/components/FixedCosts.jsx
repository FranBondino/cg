const FixedCosts = ({ fixedData }) => {
  return (
    <div className="fixed-costs">
      <h2>Estructura Fija e Inversiones</h2>
      
      <div className="card">
        <h3>🏗️ Inversión Obra Depto</h3>
        <p className="total-amount">${fixedData.inversionObra.toLocaleString()}</p>
        <p className="detail">Acumulado actualizado</p>
      </div>

      <div className="card">
        <h3>🛠️ Herramientas Laburo</h3>
        <p className="total-amount">${fixedData.herramientasLaburo.toLocaleString()}</p>
        <p className="detail">Google AI, Antigravity, Infra</p>
      </div>

      <div className="card">
        <h3>🧠 Salud Mental</h3>
        <p className="total-amount">${fixedData.saludMental.toLocaleString()}</p>
        <p className="detail">Sesión de terapia</p>
      </div>

      <div className="card">
        <h3>📡 Servicios y Deudas</h3>
        <ul className="mini-list">
          <li><span>Expensas:</span> <span>${fixedData.servicios.expensas.toLocaleString()}</span></li>
          <li><span>EPE Plan Pago:</span> <span>${fixedData.servicios.epe.toLocaleString()}</span></li>
        </ul>
      </div>

      <div className="card highlight">
        <h3>🤝 A Recuperar (FUNN)</h3>
        <p className="total-amount positive">+${fixedData.porRecuperar.brenda.toLocaleString()}</p>
        <p className="detail">50% Antigravity (Brenda)</p>
      </div>
    </div>
  );
};

export default FixedCosts;
