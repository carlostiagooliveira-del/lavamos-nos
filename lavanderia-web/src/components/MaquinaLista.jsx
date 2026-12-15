import { MaquinaCard } from "./MaquinaCard.jsx";
import { Mensagem } from "./Mensagem.jsx";

export function MaquinaLista({ maquinas }) {
  if (maquinas.length === 0) {
    return <Mensagem>Nenhuma máquina cadastrada ainda.</Mensagem>;
  }

  return (
    <ul className="maquina-lista">
      {maquinas.map((maquina) => (
        <MaquinaCard key={maquina.id} maquina={maquina} />
      ))}
    </ul>
  );
}
