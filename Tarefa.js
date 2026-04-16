export class Tarefa {
  constructor(descricao) {
    this.id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    this.descricao = descricao;
    this.concluida = false;
    this.criadaEm = new Date().toISOString();
  }

  static criar(descricao) {
    return new Tarefa(descricao);
  }
}
