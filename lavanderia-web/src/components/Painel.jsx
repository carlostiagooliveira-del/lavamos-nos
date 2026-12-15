import { useState } from "react";
import { GRUPOS } from "../constants/textos.js";
import { Filtros } from "./Filtros.jsx";
import { MaquinaForm } from "./MaquinaForm.jsx";
import { MaquinaLista } from "./MaquinaLista.jsx";
import { Resumo } from "./Resumo.jsx";

export function Painel({ maquinas, aoCadastrar, aoMudarStatus, aoExcluir }) {
  const [filtro, setFiltro] = useState("todas");
  const filtraPorTipo = filtro === "lavadora" || filtro === "secadora";
  const grupos = GRUPOS.filter((grupo) => !filtraPorTipo || grupo.tipo === filtro);

  return (
    <>
      <MaquinaForm aoCadastrar={aoCadastrar} />
      <div className="painel-barra">
        <Filtros filtro={filtro} aoFiltrar={setFiltro} />
        <Resumo maquinas={maquinas} />
      </div>
      {grupos.map((grupo) => (
        <MaquinaLista
          key={grupo.tipo}
          titulo={grupo.titulo}
          maquinas={maquinas.filter((maquina) => maquina.tipo === grupo.tipo)}
          soLivres={filtro === "livre"}
          aoMudarStatus={aoMudarStatus}
          aoExcluir={aoExcluir}
        />
      ))}
    </>
  );
}
