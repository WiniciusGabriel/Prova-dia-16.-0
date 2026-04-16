const STORAGE_KEY = 'tarefas';

export class TarefaService {
  salvarTodas(tarefas) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tarefas));
  }

  buscarTodas() {
    const dados = localStorage.getItem(STORAGE_KEY);
    return dados ? JSON.parse(dados) : [];
  }
}
