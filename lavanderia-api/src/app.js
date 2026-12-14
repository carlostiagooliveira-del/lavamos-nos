import express from 'express';
import "./banco/conexao.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ mensagem: "API da Lavanderia no ar!" });
});

app.listen(3000, () => {
    console.log("API rodando em http://localhost:3000");
});