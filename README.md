# CRUD de Tarefas — MVC + localStorage

Aplicação de gerenciamento de tarefas implementada com arquitetura **MVC**, **módulos ES6** e persistência via **localStorage**.

## Estrutura de Pastas

```
projeto-tarefas/
├── index.html                        ← View (HTML + CSS)
├── main.js                          ← Ponto de entrada (View JS + eventos DOM)
├── package.json                      ← "type": "module"
└── src/
    ├── model/
    │   └── Tarefa.js                ← Entidade Tarefa
    ├── service/
    │   └── TarefaService.js         ← Persistência no localStorage
    └── controller/
        └── TarefaController.js      ← Lógica de negócio (CRUD)
```

## Entidade Tarefa

| Propriedade | Tipo   | Descrição                          |
|-------------|--------|------------------------------------|
| id          | String | ID único (timestamp + random)      |
| descricao   | String | Texto da tarefa                    |
| concluida   | Boolean| Status (concluída ou pendente)     |
| criadaEm   | String | Data de criação (ISO 8601)         |

## Como executar

Por ser uma aplicação com módulos ES6, **não abre diretamente pelo `file://`**. Use um servidor local:

```bash
# Opção 1 — npx serve (recomendado)
npx serve .

# Opção 2 — Python
python3 -m http.server 8080

# Opção 3 — Node http-server
npx http-server .
```

Depois acesse `http://localhost:3000` (ou a porta indicada).

## Fluxo MVC

```
View (main.js)
  └── chama → TarefaController
                └── chama → TarefaService  ←→  localStorage
                └── chama → Tarefa (Model)
```

A View **nunca** acessa diretamente o Service ou o Model.

## Funcionalidades

- ✅ **Adicionar** tarefa com validação
- ✅ **Listar** com filtros (Todas / Pendentes / Concluídas)
- ✅ **Editar** inline (clique no ícone de lápis, Enter para salvar, Esc para cancelar)
- ✅ **Alternar conclusão** com clique no círculo
- ✅ **Remover** tarefa individual
- ✅ **Limpar** todas as concluídas de uma vez
- ✅ Contador de pendentes
- ✅ Dados persistidos no `localStorage`
