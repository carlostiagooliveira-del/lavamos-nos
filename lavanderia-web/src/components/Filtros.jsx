import { FILTROS } from "../constants/textos.js";

export function Filtros({ filtro, aoFiltrar }) {
  return (
    <div className="segmentos" role="group" aria-label="Filtrar máquinas">
      {FILTROS.map((opcao) => (
        <button
          key={opcao.valor}
          className="segmento"
          aria-pressed={filtro === opcao.valor}
          onClick={() => aoFiltrar(opcao.valor)}
        >
          {opcao.texto}
        </button>
      ))}
    </div>
  );
}
