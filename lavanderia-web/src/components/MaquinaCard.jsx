import { NOMES_STATUS, NOMES_TIPO, TEXTOS_BOTAO, TEXTOS_VISOR } from "../constants/textos.js";
import { useAcao } from "../hooks/useAcao.js";
import { Mensagem } from "./Mensagem.jsx";

export function MaquinaCard({ maquina, aoMudarStatus, aoExcluir }) {
  const { erro, ocupado, executar } = useAcao();
  const { id, numero, tipo, status } = maquina;

  function mudarPara(novoStatus) {
    executar(() => aoMudarStatus(id, novoStatus));
  }

  function confirmarExclusao() {
    if (window.confirm(`Excluir a máquina ${numero}?`)) {
      executar(() => aoExcluir(id));
    }
  }

  return (
    <li className={`maquina maquina-${tipo} maquina-${status}`}>
      <div className="maquina-painel">
        <span className="maquina-id">
          Nº <strong className="painel-digital">{String(numero).padStart(2, "0")}</strong>
        </span>
        <span className="maquina-visor painel-digital" aria-hidden="true">{TEXTOS_VISOR[status]}</span>
        <span className={`led led-${status}`} />
      </div>

      <div className="maquina-corpo">
        <div className="porta" aria-hidden="true">
          <div className="porta-agua" />
          <div className="porta-roupa" />
        </div>
        <div className="maquina-detalhes">
          <strong>{NOMES_TIPO[tipo]}</strong>
          <span className={`etiqueta etiqueta-${status}`}>{NOMES_STATUS[status]}</span>
        </div>

        <div className="maquina-acoes">
          <button
            className={status === "livre" ? "botao" : "botao botao-contorno"}
            title={status === "livre" ? "Clique para marcar em uso" : "Clique para marcar como disponível"}
            disabled={ocupado}
            onClick={() => mudarPara(status === "livre" ? "em_uso" : "livre")}
          >
            {TEXTOS_BOTAO[status]}
          </button>
          {status === "livre" && (
            <button className="botao-texto" disabled={ocupado} onClick={() => mudarPara("manutencao")}>
              Manutenção
            </button>
          )}
          {status !== "em_uso" && (
            <button className="botao-texto botao-excluir" disabled={ocupado} onClick={confirmarExclusao}>
              Excluir
            </button>
          )}
        </div>
        {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
      </div>
    </li>
  );
}
