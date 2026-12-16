// PLACA: indica qual atendente (controller) cuida de cada pedido. Não decide nada.
import { Router } from "express";
import { maquinaController } from "../controllers/maquina.controller.js";

const router = Router();

router.get("/", maquinaController.listar);
router.get("/:id", maquinaController.buscarPorId);
router.post("/", maquinaController.criar);
router.patch("/:id", maquinaController.atualizar);
router.delete("/:id", maquinaController.excluir);

export default router;