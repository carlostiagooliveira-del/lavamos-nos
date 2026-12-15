import { useState } from "react";
import { useAcao } from "./useAcao.js";

// Guarda o que foi digitado no formulário e envia o cadastro
export function useCadastro(aoCadastrar) {
  const [numero, setNumero] = useState("");
  const [tipo, setTipo] = useState("");
  const { erro, ocupado, executar } = useAcao();

  function enviar(evento) {
    evento.preventDefault();
    executar(async () => {
      await aoCadastrar({ numero: Number(numero), tipo });
      setNumero("");
      setTipo("");
    });
  }

  return { numero, setNumero, tipo, setTipo, erro, ocupado, enviar };
}
