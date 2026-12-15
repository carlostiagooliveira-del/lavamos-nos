import { useEffect, useState } from "react";
import { MaquinaForm } from "./components/MaquinaForm.jsx";
import { MaquinaLista } from "./components/MaquinaLista.jsx";
import { Mensagem } from "./components/Mensagem.jsx";
import { criarMaquina, listarMaquinas } from "./services/api.js";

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
          <MaquinaLista maquinas={maquinas} />
        </>
      )}
    </main>
  );
}
