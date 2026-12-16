// ATENDENTE: recebe o pedido, passa para o gerente (service) e entrega a resposta.
// Não confere regras.
import { maquinaService } from "../services/maquina.service.js";

export const maquinaController = {
  listar(req, res) {
    res.json(maquinaService.listar());
  },

  buscarPorId(req, res) {
    res.json(maquinaService.buscarPorId(Number(req.params.id)));
  },

  criar(req, res) {
    const maquina = maquinaService.criar(req.body);
    res.status(201).json(maquina);
  },

  atualizar(req, res) {
    const maquina = maquinaService.atualizar(Number(req.params.id), req.body);
    res.json(maquina);
  },

  excluir(req, res) {
    maquinaService.excluir(Number(req.params.id));
    res.status(204).end();
  },
};