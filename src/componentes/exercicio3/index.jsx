import { useState } from "react";
import './index.css';

function CalculadoraLeitura() {
  const [nomePessoa, setNomePessoa] = useState("");
  const [nomeLivro, setNomeLivro] = useState("");
  const [paginas, setPaginas] = useState(0);
  const [segundosPorPagina, setSegundosPorPagina] = useState(0);
  const [tempoTotal, setTempoTotal] = useState("");

  const calcularTempo = () => {
    const totalSegundos = Number(paginas) * Number(segundosPorPagina);
    const horas = Math.floor(totalSegundos / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;

    setTempoTotal(`${horas}h ${minutos}m ${segundos}s`);
  };

  return (
    <div className="container">
      <div className="card">
        <h3>Calculadora de Tempo de Leitura</h3>

        <div className="grid-inputs">
          <div className="input-box">
            <label>Nome da Pessoa:</label>
            <input
              type="text"
              value={nomePessoa}
              onChange={(e) => setNomePessoa(e.target.value)}
            />
          </div>

          <div className="input-box">
            <label>Nome do Livro:</label>
            <input
              type="text"
              value={nomeLivro}
              onChange={(e) => setNomeLivro(e.target.value)}
            />
          </div>

          <div className="input-box">
            <label>Quantidade de Páginas:</label>
            <input
              type="number"
              min="0"
              value={paginas}
              onChange={(e) => setPaginas(e.target.value)}
            />
          </div>

          <div className="input-box">
            <label>Segundos por Página:</label>
            <input
              type="number"
              min="0"
              value={segundosPorPagina}
              onChange={(e) => setSegundosPorPagina(e.target.value)}
            />
          </div>
        </div>

        <button type="button" onClick={calcularTempo}>
          Calcular Tempo
        </button>

        {tempoTotal && (
          <div className="total">
            {nomePessoa} levará aproximadamente {tempoTotal} para ler "{nomeLivro}"
          </div>
        )}
      </div>
    </div>
  );
}

export default CalculadoraLeitura;
