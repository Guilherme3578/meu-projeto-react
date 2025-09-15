import { useState } from "react";
import './index.css';

function TotalIngressos() {
  const [inteira, setInteira] = useState(0);
  const [meia, setMeia] = useState(0);
  const [totalIngressos, setTotalIngressos] = useState(0);

  const calcularTotalIngressos = () => {
    const inteiraNum = Number(inteira) || 0;
    const meiaNum = Number(meia) || 0;
    setTotalIngressos(inteiraNum + meiaNum);
  };

  return (
    <div className="container">
      <div className="card">
        <h3>Quantidade de Ingressos</h3>
        <div>
          <label>Inteira:</label>
          <input
            type="number"
            min="0"
            value={inteira}
            onChange={(e) => setInteira(e.target.value)}
          />
        </div>
        <div>
          <label>Meia:</label>
          <input
            type="number"
            min="0"
            value={meia}
            onChange={(e) => setMeia(e.target.value)}
          />
        </div>
        <button type="button" onClick={calcularTotalIngressos}>
          Calcular Total
        </button>
        <div className="total">
          Total de Ingressos: {totalIngressos}
        </div>
      </div>
    </div>
  );
}

export default TotalIngressos;

