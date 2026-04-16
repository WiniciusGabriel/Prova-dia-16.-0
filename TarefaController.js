import { Tarefa } from '../model/Tarefa.js';
import { TarefaService } from '../service/TarefaService.js';

export class TarefaController {
  #service;

  constructor() {
    this.#service = new TarefaService();
  }

  adicionarTarefa(descricao) {
    const descricaoTrimmed = descricao?.trim();
    if (!descricaoTrimmed) throw new Error('A descrição não pode ser vazia.');

    const tarefas = this.#service.buscarTodas();
    const novaTarefa = Tarefa.criar(descricaoTrimmed);
    tarefas.push(novaTarefa);
    this.#service.salvarTodas(tarefas);
    return novaTarefa;
  }

  listarTarefas() {
    return this.#service.buscarTodas();
  }

  atualizarTarefa(id, novosDados) {
    const tarefas = this.#service.buscarTodas();
    const index = tarefas.findIndex(t => t.id === id);
    if (index === -1) throw new Error(`Tarefa com id "${id}" não encontrada.`);

    tarefas[index] = { ...tarefas[index], ...novosDados };
    this.#service.salvarTodas(tarefas);
    return tarefas[index];
  }

  removerTarefa(id) {
    const tarefas = this.#service.buscarTodas();
    const novaLista = tarefas.filter(t => t.id !== id);
    if (novaLista.length === tarefas.length) throw new Error(`Tarefa com id "${id}" não encontrada.`);

    this.#service.salvarTodas(novaLista);
  }

  alternarConclusao(id) {
    const tarefas = this.#service.buscarTodas();
    const tarefa = tarefas.find(t => t.id === id);
    if (!tarefa) throw new Error(`Tarefa com id "${id}" não encontrada.`);

    return this.atualizarTarefa(id, { concluida: !tarefa.concluida });
  }
}
