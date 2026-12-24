import { contaModel } from "../models/contaModel.js";
import { clienteModel } from "../models/clienteModel.js";
import { erro } from "../utils/erro.js";

const TIPOS = ["corrente", "poupanca"];

export const contaService = {
  listar(clienteId) {
    if (clienteId) return contaModel.listarPorCliente(Number(clienteId));
    return contaModel.listar();
  },

  buscarPorId(id) {
    const conta = contaModel.buscarPorId(id);
    if (!conta) throw erro(404, "Conta não encontrada");
    return conta;
  },

  criar({ tipo, saldo = 0, clienteId } = {}) {
    if (!TIPOS.includes(tipo)) {
      throw erro(400, 'Campo "tipo" deve ser "corrente" ou "poupanca"');
    }
    if (Number.isNaN(Number(saldo))) {
      throw erro(400, 'Campo "saldo" deve ser um número');
    }
    // A conta só existe ligada a um cliente que existe
    if (!clienteModel.buscarPorId(Number(clienteId))) {
      throw erro(422, "Cliente informado não existe");
    }
    return contaModel.inserir({ tipo, saldo, clienteId });
  },

  remover(id) {
    const removida = contaModel.remover(id);
    if (!removida) throw erro(404, "Conta não encontrada");
  },
};
