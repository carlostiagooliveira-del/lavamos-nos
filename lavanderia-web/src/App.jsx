import { useEffect, useState } from "react";
import { MaquinaLista } from "./components/MaquinaLista.jsx";
import { Mensagem } from "./components/Mensagem.jsx";
import { listarMaquinas } from "./services/api.js";

export default function App() {
  const [maquinas, setMaquinas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    listarMaquinas()
      .then((lista) => setMaquinas(lista))
      .catch((falha) => setErro(falha.message))
      .finally(() => setCarregando(false));
  }, []);

  return (
    <main className="pagina">
      <header className="cabecalho">
        <h1>Lavamos nós</h1>
        <p>Painel das máquinas da lavanderia</p>
      </header>

      {carregando && <Mensagem>Carregando máquinas...</Mensagem>}
      {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
      {!carregando && !erro && <MaquinaLista maquinas={maquinas} />}
    </main>
  );
}
