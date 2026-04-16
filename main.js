import { TarefaController } from './src/controller/TarefaController.js';

const controller = new TarefaController();

// ── Referências DOM ──────────────────────────────────────────────
const form        = document.getElementById('form-tarefa');
const input       = document.getElementById('input-descricao');
const lista       = document.getElementById('lista-tarefas');
const contador    = document.getElementById('contador');
const filtros     = document.querySelectorAll('.filtro-btn');
const btnLimpar   = document.getElementById('btn-limpar-concluidas');
const emptyState  = document.getElementById('empty-state');

let filtroAtivo = 'todas';

// ── Renderização ─────────────────────────────────────────────────
function renderizar() {
  const todas = controller.listarTarefas();

  const visiveis = todas.filter(t => {
    if (filtroAtivo === 'pendentes')  return !t.concluida;
    if (filtroAtivo === 'concluidas') return  t.concluida;
    return true;
  });

  lista.innerHTML = '';

  if (visiveis.length === 0) {
    emptyState.hidden = false;
  } else {
    emptyState.hidden = true;
    visiveis.forEach(tarefa => lista.appendChild(criarItemTarefa(tarefa)));
  }

  const pendentes = todas.filter(t => !t.concluida).length;
  contador.textContent = `${pendentes} pendente${pendentes !== 1 ? 's' : ''}`;
  btnLimpar.disabled = !todas.some(t => t.concluida);
}

function criarItemTarefa(tarefa) {
  const li = document.createElement('li');
  li.className = `tarefa-item${tarefa.concluida ? ' concluida' : ''}`;
  li.dataset.id = tarefa.id;

  li.innerHTML = `
    <button class="btn-toggle" title="${tarefa.concluida ? 'Reabrir' : 'Concluir'}" aria-label="Alternar conclusão">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    </button>
    <span class="tarefa-texto">${escapeHtml(tarefa.descricao)}</span>
    <span class="tarefa-data">${formatarData(tarefa.criadaEm)}</span>
    <button class="btn-editar" title="Editar" aria-label="Editar tarefa">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
      </svg>
    </button>
    <button class="btn-remover" title="Remover" aria-label="Remover tarefa">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
        <path d="M10 11v6"/><path d="M14 11v6"/>
        <path d="M9 6V4h6v2"/>
      </svg>
    </button>
  `;

  li.querySelector('.btn-toggle').addEventListener('click', () => {
    controller.alternarConclusao(tarefa.id);
    renderizar();
  });

  li.querySelector('.btn-remover').addEventListener('click', () => {
    li.classList.add('removendo');
    li.addEventListener('animationend', () => {
      controller.removerTarefa(tarefa.id);
      renderizar();
    }, { once: true });
  });

  li.querySelector('.btn-editar').addEventListener('click', () => iniciarEdicao(li, tarefa));

  return li;
}

// ── Edição inline ────────────────────────────────────────────────
function iniciarEdicao(li, tarefa) {
  const spanTexto = li.querySelector('.tarefa-texto');
  const textoAtual = spanTexto.textContent;

  const inputEdicao = document.createElement('input');
  inputEdicao.type = 'text';
  inputEdicao.value = textoAtual;
  inputEdicao.className = 'input-edicao';

  spanTexto.replaceWith(inputEdicao);
  inputEdicao.focus();
  inputEdicao.select();

  const salvar = () => {
    const novo = inputEdicao.value.trim();
    if (novo && novo !== textoAtual) {
      try {
        controller.atualizarTarefa(tarefa.id, { descricao: novo });
      } catch (e) {
        mostrarErro(e.message);
      }
    }
    renderizar();
  };

  inputEdicao.addEventListener('blur', salvar);
  inputEdicao.addEventListener('keydown', e => {
    if (e.key === 'Enter')  { inputEdicao.blur(); }
    if (e.key === 'Escape') { renderizar(); }
  });
}

// ── Eventos ──────────────────────────────────────────────────────
form.addEventListener('submit', e => {
  e.preventDefault();
  const descricao = input.value.trim();
  if (!descricao) return;

  try {
    controller.adicionarTarefa(descricao);
    input.value = '';
    input.focus();
    renderizar();
  } catch (err) {
    mostrarErro(err.message);
  }
});

filtros.forEach(btn => {
  btn.addEventListener('click', () => {
    filtros.forEach(b => b.classList.remove('ativo'));
    btn.classList.add('ativo');
    filtroAtivo = btn.dataset.filtro;
    renderizar();
  });
});

btnLimpar.addEventListener('click', () => {
  const todas = controller.listarTarefas();
  todas.filter(t => t.concluida).forEach(t => controller.removerTarefa(t.id));
  renderizar();
});

// ── Utilitários ──────────────────────────────────────────────────
function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function formatarData(iso) {
  return new Date(iso).toLocaleDateString('pt-BR', { day:'2-digit', month:'short' });
}

function mostrarErro(msg) {
  const toast = document.createElement('div');
  toast.className = 'toast-erro';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// ── Init ─────────────────────────────────────────────────────────
renderizar();
