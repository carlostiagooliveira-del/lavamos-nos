const URL_API = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function pedir(caminho, opcoes) {
  let resposta;
  try {
    resposta = await fetch(URL_API + caminho, opcoes);
  } catch {
    throw new Error("Não foi possível falar com a API. Confira se ela está ligada e recarregue a página.");
  }

  const dados = await resposta.json();
  if (!resposta.ok) throw new Error(dados.erro);
  return dados;
}

export function listarMaquinas() {
  return pedir("/maquinas");
}

export function criarMaquina(dados) {
  return pedir("/maquinas", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
}
