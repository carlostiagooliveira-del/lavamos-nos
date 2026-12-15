import { useCadastro } from "../hooks/useCadastro.js";
import { Mensagem } from "./Mensagem.jsx";

export function MaquinaForm({ aoCadastrar }) {
  const { numero, setNumero, tipo, setTipo, erro, ocupado, enviar } = useCadastro(aoCadastrar);

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <div>
        <h2>Cadastrar máquina</h2>
        <p>Ela entra no painel como livre.</p>
      </div>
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
      <button className="botao" type="submit" disabled={ocupado}>
        {ocupado ? "Cadastrando..." : "Cadastrar"}
      </button>
      {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
    </form>
  );
}
