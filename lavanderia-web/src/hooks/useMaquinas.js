import { useEffect, useState } from "react";
import { alterarMaquina, criarMaquina, excluirMaquina, listarMaquinas } from "../services/api.js";

// Guarda a lista de máquinas e as ações que mudam essa lista
export function useMaquinas() {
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

  return { maquinas, carregando, erro, cadastrar, mudarStatus, excluir };
}
