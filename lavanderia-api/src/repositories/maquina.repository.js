import db from "../banco/conexao.js";

export const maquinaRepository = {
  listar() {
    return db.prepare("SELECT * FROM maquinas ORDER BY numero").all();
  },

  buscarPorId(id) {
    return db.prepare("SELECT * FROM maquinas WHERE id = ?").get(id);
  },

  buscarPorNumero(numero) {
    return db.prepare("SELECT * FROM maquinas WHERE numero = ?").get(numero);
  },

  criar({ numero, tipo }) {
    const resultado = db
      .prepare("INSERT INTO maquinas (numero, tipo) VALUES (?, ?)")
      .run(numero, tipo);
    return this.buscarPorId(resultado.lastInsertRowid);
  },
};