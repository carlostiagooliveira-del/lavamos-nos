// GERENTE: confere as regras e recusa o que está errado.
// Não fala com o cliente (sem req e res) nem abre o armário (sem SQL).
import { maquinaRepository } from "../repositories/maquina.repository.js";
import { AppError } from "../errors/AppError.js";

const TIPOS = ["lavadora", "secadora"];
const STATUS = ["livre", "em_uso", "manutencao"];

function validarNumeroETipo(numero, tipo) {
  if (!Number.isInteger(numero) || numero <= 0) {
    throw new AppError("O número deve ser inteiro e maior que zero");
  }
  if (!TIPOS.includes(tipo)) {
    throw new AppError("O tipo deve ser lavadora ou secadora");
  }
}

export const maquinaService = {
  listar() {
    return maquinaRepository.listar();
  },

  buscarPorId(id) {
    const maquina = maquinaRepository.buscarPorId(id);
    if (!maquina) throw new AppError("Máquina não encontrada", 404);
    return maquina;
  },

  criar({ numero, tipo } = {}) {
    validarNumeroETipo(numero, tipo);
    if (maquinaRepository.buscarPorNumero(numero)) {
      throw new AppError("Já existe uma máquina com esse número", 409);
    }
    return maquinaRepository.criar({ numero, tipo });
  },

  atualizar(id, dados = {}) {
    const atual = this.buscarPorId(id);
    const { numero = atual.numero, tipo = atual.tipo, status = atual.status } = dados;

    validarNumeroETipo(numero, tipo);
    if (!STATUS.includes(status)) {
      throw new AppError("O status deve ser livre, em_uso ou manutencao");
    }

    const repetida = maquinaRepository.buscarPorNumero(numero);
    if (repetida && repetida.id !== id) {
      throw new AppError("Já existe uma máquina com esse número", 409);
    }
    return maquinaRepository.atualizar(id, { numero, tipo, status });
  },

  excluir(id) {
    this.buscarPorId(id);
    maquinaRepository.excluir(id);
  },
};