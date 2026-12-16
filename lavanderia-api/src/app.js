// PRÉDIO: abre a loja (liga o servidor) e entrega ao cliente os bilhetes de recusa.
// Caminho de um pedido: placa (routes) -> atendente (controller) -> gerente (service) -> funcionário do armário (repository) -> armário (banco).
import express from "express";
import cors from "cors";
import "./banco/conexao.js";
import maquinaRoutes from "./routes/maquina.routes.js";

const app = express();
app.disable("x-powered-by");

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ mensagem: "API da Lavanderia no ar!" });
});

app.use("/maquinas", maquinaRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: "Rota não encontrada" });
});

app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ erro: status === 500 ? "Erro interno" : err.message });
});

const PORTA = process.env.PORT || 3000;

app.listen(PORTA, () => {
  console.log(`API rodando em http://localhost:${PORTA}`);
});