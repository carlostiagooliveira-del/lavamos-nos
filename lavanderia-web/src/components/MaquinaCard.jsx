const NOMES_TIPO = { lavadora: "Lavadora", secadora: "Secadora" };
const NOMES_STATUS = { livre: "Livre", em_uso: "Em uso", manutencao: "Em manutenção" };

export function MaquinaCard({ maquina }) {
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
    </li>
  );
}
