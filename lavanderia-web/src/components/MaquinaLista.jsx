import { MaquinaCard } from "./MaquinaCard.jsx";

export function MaquinaLista({ titulo, maquinas, soLivres, aoMudarStatus, aoExcluir }) {
  const livres = maquinas.filter((maquina) => maquina.status === "livre");
  const visiveis = soLivres ? livres : maquinas;

  return (
    <section className="grupo">
      <header className="grupo-cabecalho">
        <h3>{titulo}</h3>
        <p>
          <strong>
            {livres.length} de {maquinas.length}
          </strong>{" "}
          livres agora
        </p>
      </header>

      {visiveis.length === 0 ? (
        <p className="grupo-vazio">Nenhuma máquina para mostrar aqui.</p>
      ) : (
        <ul className="maquinas">
          {visiveis.map((maquina) => (
            <MaquinaCard
              key={maquina.id}
              maquina={maquina}
              aoMudarStatus={aoMudarStatus}
              aoExcluir={aoExcluir}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
