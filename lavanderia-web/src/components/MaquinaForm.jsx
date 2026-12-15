import { useState } from "react";
import { Mensagem } from "./Mensagem.jsx";

export function MaquinaForm({ aoCadastrar }) {
  const [numero, setNumero] = useState("");
  const [tipo, setTipo] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();
    setErro("");
    setEnviando(true);
    try {
      await aoCadastrar({ numero: Number(numero), tipo });
      setNumero("");
      setTipo("");
    } catch (falha) {
      setErro(falha.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <h2>Cadastrar máquina</h2>
      <div className="formulario-campos">
        <label>
          Número
          <input type="number" value={numero} onChange={(evento) => setNumero(evento.target.value)} />
        </label>
        <label>
          Tipo
          <select value={tipo} onChange={(evento) => setTipo(evento.target.value)}>
            <option value="">Escolha</option>
            <option value="lavadora">Lavadora</option>
            <option value="secadora">Secadora</option>
          </select>
        </label>
        <button type="submit" disabled={enviando}>
          {enviando ? "Cadastrando..." : "Cadastrar"}
        </button>
      </div>
      {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
    </form>
  );
}
