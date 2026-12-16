// BILHETE DE RECUSA: leva o motivo e o código HTTP. O gerente escreve e o app.js entrega.
export class AppError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}