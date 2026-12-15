import { useState } from "react";
import { Mensagem } from "./Mensagem.jsx";

const NOMES_TIPO = { lavadora: "Lavadora", secadora: "Secadora" };
const NOMES_STATUS = { livre: "Livre", em_uso: "Em uso", manutencao: "Em manutenção" };
const NOMES_INICIAR = { lavadora: "Iniciar lavagem", secadora: "Iniciar secagem" };

export function MaquinaCard({ maquina, aoMudarStatus, aoExcluir }) {
  const [erro, setErro] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const livre = maquina.status === "livre";

  async function executar(acao) {
    setErro("");
    setOcupado(true);
    try {
      await acao();
    } catch (falha) {
      setErro(falha.message);
    } finally {
      setOcupado(false);
    }
  }

  function mudarPara(status) {
    executar(() => aoMudarStatus(maquina.id, status));
  }

  function confirmarExclusao() {
    if (window.confirm(`Excluir a máquina ${maquina.numero}?`)) {
      executar(() => aoExcluir(maquina.id));
    }
  }

  return (
    <li className={`maquina ${maquina.tipo} ${maquina.status}`}>
      <div className="maquina-painel">
        <strong className="maquina-numero">{maquina.numero}</strong>
        <span className="maquina-status">{NOMES_STATUS[maquina.status]}</span>
      </div>
      <div className="maquina-porta" aria-hidden="true">
        <div className="maquina-tambor" />
      </div>
      <h2 className="maquina-tipo">{NOMES_TIPO[maquina.tipo]}</h2>

      <div className="maquina-acoes">
        {livre ? (
          <>
            <button disabled={ocupado} onClick={() => mudarPara("em_uso")}>
              {NOMES_INICIAR[maquina.tipo]}
            </button>
            <button className="botao-secundario" disabled={ocupado} onClick={() => mudarPara("manutencao")}>
              Manutenção
            </button>
          </>
        ) : (
          <button disabled={ocupado} onClick={() => mudarPara("livre")}>
            Liberar
          </button>
        )}
        {maquina.status !== "em_uso" && (
          <button className="botao-excluir" disabled={ocupado} onClick={confirmarExclusao}>
            Excluir
          </button>
        )}
      </div>
      {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
    </li>
  );
}
