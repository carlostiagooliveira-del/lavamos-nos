import { useState } from "react";

// Executa uma ação da API, trava os botões enquanto ela roda e guarda o erro
export function useAcao() {
  const [erro, setErro] = useState("");
  const [ocupado, setOcupado] = useState(false);

  async function executar(acao) {
    setErro("");
    setOcupado(true);
    try {
      await acao();
    } catch (falha) {
      setErro(falha.message);
    } finally {
      setOcupado(false);
    }
  }

  return { erro, ocupado, executar };
}
