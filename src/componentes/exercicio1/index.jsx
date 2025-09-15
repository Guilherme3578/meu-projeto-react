import { useState } from "react";
import './index.css';

function Exercicio() {
  const [inteira, setInteira] = useState(0);
  const [meia, setMeia] = useState(0);
  const [total, setTotal] = useState(0);

  const precoInteira = 24;
  const precoMeia = 12;

  const calcularTotal = () => {
    const inteiraNum = parseInt(inteira, 10) || 0;
    const meiaNum = parseInt(meia, 10) || 0;

    const soma = inteiraNum * precoInteira + meiaNum * precoMeia;
    setTotal(soma);
    console.log("Calculado:", soma); 
  };

  return (
    <div className="container">
      <div className="card">
        <h3>Entradas</h3>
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
        <button type="button" onClick={calcularTotal}>
          Calcular Total
        </button>
        <div className="total">
          Total: R${total}
        </div>
      </div>
    </div>
  );
}

export default Exercicio;
