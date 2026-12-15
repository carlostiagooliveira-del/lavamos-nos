import { Abertura } from "./components/Abertura.jsx";
import { Mensagem } from "./components/Mensagem.jsx";
import { Painel } from "./components/Painel.jsx";
import { Topo } from "./components/Topo.jsx";
import { useMaquinas } from "./hooks/useMaquinas.js";

export default function App() {
  const { maquinas, carregando, erro, cadastrar, mudarStatus, excluir } = useMaquinas();
  const prontas = !carregando && !erro;
  const livres = maquinas.filter((maquina) => maquina.status === "livre");

  return (
    <>
      <Topo />
      <main>
        <Abertura livres={prontas ? `${livres.length} de ${maquinas.length}` : "-- --"} />
        <section className="painel">
          <div className="container">
            <h2>Máquinas agora</h2>
            {carregando && <Mensagem>Carregando máquinas...</Mensagem>}
            {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
            {prontas && (
              <Painel
                maquinas={maquinas}
                aoCadastrar={cadastrar}
                aoMudarStatus={mudarStatus}
                aoExcluir={excluir}
              />
            )}
          </div>
        </section>
      </main>
    </>
  );
}
