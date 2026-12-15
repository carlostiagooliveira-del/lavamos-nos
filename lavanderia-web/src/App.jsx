import { useEffect, useState } from "react";
import { MaquinaForm } from "./components/MaquinaForm.jsx";
import { MaquinaLista } from "./components/MaquinaLista.jsx";
import { Mensagem } from "./components/Mensagem.jsx";
import { alterarMaquina, criarMaquina, excluirMaquina, listarMaquinas } from "./services/api.js";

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

  async function cadastrar(dados) {
    const nova = await criarMaquina(dados);
    setMaquinas((atuais) => [...atuais, nova].sort((a, b) => a.numero - b.numero));
  }

  async function mudarStatus(id, status) {
    const alterada = await alterarMaquina(id, { status });
    setMaquinas((atuais) => atuais.map((maquina) => (maquina.id === id ? alterada : maquina)));
  }

  async function excluir(id) {
    await excluirMaquina(id);
    setMaquinas((atuais) => atuais.filter((maquina) => maquina.id !== id));
  }

  return (
    <main className="pagina">
      <header className="cabecalho">
        <h1>Lavamos nós</h1>
        <p>Painel das máquinas da lavanderia</p>
      </header>

      {carregando && <Mensagem>Carregando máquinas...</Mensagem>}
      {erro && <Mensagem tipo="erro">{erro}</Mensagem>}
      {!carregando && !erro && (
        <>
          <MaquinaForm aoCadastrar={cadastrar} />
          <MaquinaLista maquinas={maquinas} aoMudarStatus={mudarStatus} aoExcluir={excluir} />
        </>
      )}
    </main>
  );
}
