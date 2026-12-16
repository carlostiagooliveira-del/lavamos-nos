// PRIMEIRAS FICHAS: cadastra 6 máquinas de exemplo, sem duplicar.
import db from "./conexao.js";

const maquinas = [
  { numero: 1, tipo: "lavadora" },
  { numero: 2, tipo: "lavadora" },
  { numero: 3, tipo: "lavadora" },
  { numero: 4, tipo: "lavadora" },
  { numero: 5, tipo: "secadora" },
  { numero: 6, tipo: "secadora" },
];

const inserir = db.prepare("INSERT OR IGNORE INTO maquinas (numero, tipo) VALUES (?, ?)");

for (const maquina of maquinas) {
  inserir.run(maquina.numero, maquina.tipo);
}

console.log("Máquinas de exemplo cadastradas");