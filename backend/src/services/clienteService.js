import { clienteModel } from "../models/clienteModel.js";
import { agendamentoModel } from "../models/agendamentoModel.js";
import { erro } from "../utils/erro.js";

export const clienteService = {
  listar() {
    return clienteModel.listar();
  },

  buscarPorId(id) {
    const cliente = clienteModel.buscarPorId(id);
    if (!cliente) throw erro(404, "Cliente não encontrado");
    return cliente;
  },

  criar({ nome, email, telefone, idade } = {}) {
    // Regra 1: nome, email e telefone são obrigatórios
    if (!nome || !email || !telefone) {
      throw erro(400, 'Campos "nome", "email" e "telefone" são obrigatórios');
    }
    // Regra 2: email é único
    if (clienteModel.existeEmail(email)) {
      throw erro(409, "Já existe um cliente com este email");
    }
    return clienteModel.inserir({ nome, email, telefone, idade });
  },

  atualizar(id, dados = {}) {
    // As mesmas regras do cadastro valem para o que veio na edição
    for (const campo of ["nome", "email", "telefone"]) {
      if (campo in dados && !dados[campo]) {
        throw erro(400, `Campo "${campo}" não pode ficar vazio`);
      }
    }
    // Quem já usa o email precisa ser o próprio cliente que está sendo editado
    const donoDoEmail = dados.email && clienteModel.buscarPorEmail(dados.email);
    if (donoDoEmail && donoDoEmail.id !== id) {
      throw erro(409, "Já existe um cliente com este email");
    }
    const atualizado = clienteModel.atualizar(id, dados);
    if (!atualizado) throw erro(404, "Cliente não encontrado");
    return atualizado;
  },

  remover(id) {
    // Cliente com agendamentos não pode ser removido
    if (agendamentoModel.listarPorCliente(id).length > 0) {
      throw erro(
        409,
        "Cliente possui agendamentos. Remova os agendamentos primeiro.",
      );
    }
    const removido = clienteModel.remover(id);
    if (!removido) throw erro(404, "Cliente não encontrado");
  },
};
