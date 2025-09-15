import { useState } from "react";
import './index.css'; 

function Conversor() {
  const [valorReal, setValorReal] = useState(0);
  const [valorDolar, setValorDolar] = useState("");

  const cotacaoDolar = 5.34; 

  const converter = () => {
    const dolar = Number(valorReal) / cotacaoDolar;
    setValorDolar(dolar.toFixed(2));
  };

  return (
    <div className="container">
      <div className="card">
        <h3>Conversor Real → Dólar</h3>

        <div className="grid-inputs">
          <div className="input-box">
            <label>Valor em Reais (R$):</label>
            <input
              type="number"
              min="0"
              value={valorReal}
              onChange={(e) => setValorReal(e.target.value)}
            />
          </div>

          <div className="input-box">
            <label>Valor em Dólar (US$):</label>
            <div className="resultado-box">
              {valorDolar ? `US$ ${valorDolar}` : "Aguardando..."}
            </div>
          </div>
        </div>

        <button type="button" onClick={converter}>
          Converter
        </button>
      </div>
    </div>
  );
}

export default Conversor;
