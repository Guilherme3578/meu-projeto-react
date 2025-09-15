import { useState } from "react";
import './index.css';

function Boletim() {
  const [nome, setNome] = useState("");
  const [disciplina, setDisciplina] = useState("");
  const [nota1, setNota1] = useState(0);
  const [nota2, setNota2] = useState(0);
  const [nota3, setNota3] = useState(0);
  const [media, setMedia] = useState(0);
  const [situacao, setSituacao] = useState("");

  const calcularMedia = () => {
    const n1 = Number(nota1);
    const n2 = Number(nota2);
    const n3 = Number(nota3);

    const m = ((n1 + n2 + n3) / 3).toFixed(2);
    setMedia(m);

    setSituacao(m >= 6? "Aprovado" : "Reprovado");
  };

  return (
    <div className="container">
      <div className="card">
        <h3>Boletim Escolar</h3>

        <div className="grid-inputs">
          <div className="input-box">
            <label>Nome do Aluno:</label>
            <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} />
          </div>

          <div className="input-box">
            <label>Disciplina:</label>
            <input type="text" value={disciplina} onChange={(e) => setDisciplina(e.target.value)} />
          </div>

          <div className="input-box">
            <label>Nota 1:</label>
            <input type="number" min="0" max="10" value={nota1} onChange={(e) => setNota1(e.target.value)} />
          </div>

          <div className="input-box">
            <label>Nota 2:</label>
            <input type="number" min="0" max="10" value={nota2} onChange={(e) => setNota2(e.target.value)} />
          </div>

          <div className="input-box">
            <label>Nota 3:</label>
            <input type="number" min="0" max="10" value={nota3} onChange={(e) => setNota3(e.target.value)} />
          </div>
        </div>

        <button type="button" onClick={calcularMedia}>Calcular Média</button>

        {media > 0 && (
          <div className="total">
            Média: {media} <br />
            Situação: {situacao}
          </div>
        )}
      </div>
    </div>
  );
}

export default Boletim;
