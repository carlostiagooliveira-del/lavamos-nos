export function Resumo({ maquinas }) {
  const contar = (status) => maquinas.filter((maquina) => maquina.status === status).length;

  return (
    <ul className="legenda">
      <li>
        <span className="led led-livre" /> <strong>{contar("livre")}</strong> livres
      </li>
      <li>
        <span className="led led-em_uso" /> <strong>{contar("em_uso")}</strong> em uso
      </li>
      <li>
        <span className="led led-manutencao" /> <strong>{contar("manutencao")}</strong> em manutenção
      </li>
    </ul>
  );
}
