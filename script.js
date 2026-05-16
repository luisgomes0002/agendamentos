// ================================
// SISTEMA DE AGENDAMENTOS
// ================================

let agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];
let proximoId = parseInt(localStorage.getItem("proximoId")) || 1;

// ================================
// FUNÇÃO: Salvar no LocalStorage
// ================================
function salvarNoLocalStorage() {
  localStorage.setItem("agendamentos", JSON.stringify(agendamentos));
  localStorage.setItem("proximoId", proximoId);
}

// ================================
// FUNÇÃO: Atualizar estatísticas
// ================================
function atualizarEstatisticas() {
  let hoje = new Date().toISOString().split("T")[0];

  let totalHoje = agendamentos.filter(function(ag) {
    return ag.data === hoje;
  }).length;

  document.getElementById("totalHoje").textContent  = totalHoje;
  document.getElementById("totalGeral").textContent = agendamentos.length;
}

// ================================
// FUNÇÃO: Adicionar agendamento
// ================================
function adicionarAgendamento() {
  let nome    = document.getElementById("nome").value;
  let data    = document.getElementById("data").value;
  let horario = document.getElementById("horario").value;
  let servico = document.getElementById("servico").value;

  if (nome === "" || data === "" || horario === "" || servico === "") {
    exibirMensagem("⚠️ Preencha todos os campos!", "erro");
    return;
  }

  let novoAgendamento = {
    id: proximoId,
    nome: nome,
    data: data,
    horario: horario,
    servico: servico
  };

  agendamentos.push(novoAgendamento);
  proximoId++;

  salvarNoLocalStorage();
  renderizarAgendamentos(agendamentos);
  atualizarEstatisticas();
  limparFormulario();
  exibirMensagem("✅ Agendamento salvo!", "sucesso");
}

// ================================
// FUNÇÃO: Excluir agendamento
// ================================
function excluirAgendamento(id) {
  agendamentos = agendamentos.filter(function(ag) {
    return ag.id !== id;
  });

  salvarNoLocalStorage();
  renderizarAgendamentos(agendamentos);
  atualizarEstatisticas();
  exibirMensagem("🗑️ Agendamento removido.", "erro");
}

// ================================
// FUNÇÃO: Buscar agendamentos
// ================================
function buscarAgendamentos() {
  let termo = document.getElementById("busca").value.toLowerCase();

  let resultado = agendamentos.filter(function(ag) {
    return ag.nome.toLowerCase().includes(termo) ||
           ag.servico.toLowerCase().includes(termo);
  });

  renderizarAgendamentos(resultado);
}

// ================================
// FUNÇÃO: Renderizar agendamentos
// ================================
function renderizarAgendamentos(lista) {
  let container = document.getElementById("listaAgendamentos");
  let contador  = document.getElementById("contador");

  contador.textContent = lista.length;

  if (lista.length === 0) {
    container.innerHTML = '<p class="vazio">📋 Nenhum agendamento encontrado.</p>';
    return;
  }

  container.innerHTML = "";

  // Ordena por data e horário
  let listaOrdenada = lista.slice().sort(function(a, b) {
    return (a.data + a.horario).localeCompare(b.data + b.horario);
  });

  listaOrdenada.forEach(function(ag) {
    let dataFormatada = formatarData(ag.data);
    let inicial = ag.nome.charAt(0).toUpperCase();

    let card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-left">
        <div class="card-avatar">${inicial}</div>
        <div class="card-info">
          <h3>${ag.nome}</h3>
          <p>${dataFormatada} às ${ag.horario}</p>
        </div>
      </div>
      <div class="card-right">
        <span class="card-badge">${ag.servico}</span>
        <button class="btn-excluir" onclick="excluirAgendamento(${ag.id})">✕</button>
      </div>
    `;
    container.appendChild(card);
  });
}

// ================================
// FUNÇÃO: Formatar data
// ================================
function formatarData(data) {
  let partes = data.split("-");
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

// ================================
// FUNÇÃO: Limpar formulário
// ================================
function limparFormulario() {
  document.getElementById("nome").value    = "";
  document.getElementById("data").value    = "";
  document.getElementById("horario").value = "";
  document.getElementById("servico").value = "";
}

// ================================
// FUNÇÃO: Exibir mensagem
// ================================
function exibirMensagem(texto, tipo) {
  let msg = document.getElementById("mensagem");
  msg.textContent = texto;
  msg.className   = "mensagem " + tipo;

  setTimeout(function() {
    msg.textContent = "";
  }, 3000);
}

// Inicializa
renderizarAgendamentos(agendamentos);
atualizarEstatisticas();
console.log("✅ Sistema iniciado!");