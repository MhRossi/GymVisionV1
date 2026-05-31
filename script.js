/* ============================================
   GymVision — script.js
   HTML + CSS + JS puro, dados em localStorage.
   ============================================ */

// ===================== BASE DE EXERCÍCIOS =====================
const EXERCICIOS = [
  {
    nome: "Supino reto", musculo: "Peito", equipamento: "Barra e banco",
    dificuldade: "intermediário",
    passos: [
      "Deite no banco com os pés firmes no chão.",
      "Segure a barra com as mãos um pouco mais abertas que os ombros.",
      "Desça a barra controladamente até o peito.",
      "Empurre a barra de volta estendendo os cotovelos."
    ],
    dicas: ["Mantenha os ombros retraídos.", "Não trave os cotovelos no topo."],
    erros: ["Quicar a barra no peito.", "Levantar o quadril do banco."]
  },
  {
    nome: "Agachamento livre", musculo: "Pernas", equipamento: "Barra",
    dificuldade: "avançado",
    passos: [
      "Apoie a barra no trapézio, pés na largura dos ombros.",
      "Desça flexionando joelhos e quadris.",
      "Mantenha o tronco ereto.",
      "Suba estendendo as pernas."
    ],
    dicas: ["Olhe para frente.", "Joelhos alinhados com os pés."],
    erros: ["Curvar a coluna.", "Joelhos caindo para dentro."]
  },
  {
    nome: "Leg press", musculo: "Pernas", equipamento: "Máquina leg press",
    dificuldade: "iniciante",
    passos: [
      "Sente-se na máquina com as costas apoiadas.",
      "Posicione os pés na plataforma.",
      "Desça o peso flexionando os joelhos a 90°.",
      "Empurre a plataforma de volta."
    ],
    dicas: ["Não trave os joelhos.", "Mantenha o quadril apoiado."],
    erros: ["Descer demais.", "Empurrar com a ponta dos pés."]
  },
  {
    nome: "Rosca direta", musculo: "Bíceps", equipamento: "Barra",
    dificuldade: "iniciante",
    passos: [
      "Em pé, segure a barra com pegada supinada.",
      "Cotovelos colados ao corpo.",
      "Flexione os cotovelos levantando a barra.",
      "Desça controladamente."
    ],
    dicas: ["Mantenha o tronco firme.", "Movimento só nos cotovelos."],
    erros: ["Balançar o corpo.", "Abrir os cotovelos."]
  },
  {
    nome: "Tríceps pulley", musculo: "Tríceps", equipamento: "Polia alta",
    dificuldade: "iniciante",
    passos: [
      "Em pé de frente para a polia, segure a barra.",
      "Cotovelos colados ao tronco.",
      "Estenda os cotovelos empurrando a barra para baixo.",
      "Retorne controladamente."
    ],
    dicas: ["Não use o peso do corpo.", "Mantenha os ombros estáveis."],
    erros: ["Afastar os cotovelos do tronco.", "Inclinar o corpo para frente."]
  },
  {
    nome: "Desenvolvimento com halteres", musculo: "Ombros", equipamento: "Halteres e banco",
    dificuldade: "intermediário",
    passos: [
      "Sente-se com as costas apoiadas.",
      "Segure os halteres na altura dos ombros.",
      "Empurre os halteres para cima até quase estender os braços.",
      "Desça controladamente."
    ],
    dicas: ["Não trave os cotovelos.", "Contraia o abdômen."],
    erros: ["Arquear muito a coluna.", "Subir muito rápido."]
  },
  {
    nome: "Remada baixa", musculo: "Costas", equipamento: "Máquina remada",
    dificuldade: "intermediário",
    passos: [
      "Sente-se com os pés apoiados e segure a barra.",
      "Mantenha o tronco ereto.",
      "Puxe a barra em direção ao abdômen.",
      "Retorne controladamente."
    ],
    dicas: ["Aperte as escápulas no final.", "Não use impulso."],
    erros: ["Curvar a coluna.", "Puxar só com os braços."]
  },
  {
    nome: "Prancha abdominal", musculo: "Abdômen", equipamento: "Peso corporal",
    dificuldade: "iniciante",
    passos: [
      "Apoie antebraços e pontas dos pés no chão.",
      "Mantenha o corpo reto da cabeça aos pés.",
      "Contraia o abdômen e o glúteo.",
      "Segure pelo tempo desejado."
    ],
    dicas: ["Olhe para o chão.", "Respire normalmente."],
    erros: ["Elevar o quadril.", "Deixar a lombar afundar."]
  }
];

// ===================== STORAGE =====================
const KEY_USERS = "gv_usuarios";
const KEY_LOGADO = "gv_logado";
const KEY_TREINOS = "gv_treinos"; // { username: [ {exercicio, musculo, minutos, dataISO} ] }

function getUsuarios() { return JSON.parse(localStorage.getItem(KEY_USERS) || "[]"); }
function setUsuarios(u) { localStorage.setItem(KEY_USERS, JSON.stringify(u)); }
function getLogado() { return localStorage.getItem(KEY_LOGADO); }
function setLogado(u) { localStorage.setItem(KEY_LOGADO, u); }
function clearLogado() { localStorage.removeItem(KEY_LOGADO); }
function getTreinos() { return JSON.parse(localStorage.getItem(KEY_TREINOS) || "{}"); }
function setTreinos(t) { localStorage.setItem(KEY_TREINOS, JSON.stringify(t)); }

// Usuário teste padrão
function seedUsuarioTeste() {
  const users = getUsuarios();
  if (!users.find(u => u.usuario === "pedro")) {
    users.push({ nome: "Pedro", usuario: "pedro", senha: "1234" });
    setUsuarios(users);
  }
  // Treinos de exemplo para Pedro (se ainda não tiver)
  const treinos = getTreinos();
  if (!treinos["pedro"]) {
    const hoje = new Date();
    const fmt = d => d.toISOString();
    const diasAtras = n => { const x = new Date(hoje); x.setDate(x.getDate() - n); return x; };
    treinos["pedro"] = [
      { exercicio: "Supino reto", musculo: "Peito", minutos: 20, dataISO: fmt(diasAtras(0)) },
      { exercicio: "Rosca direta", musculo: "Bíceps", minutos: 15, dataISO: fmt(diasAtras(0)) },
      { exercicio: "Prancha abdominal", musculo: "Abdômen", minutos: 17, dataISO: fmt(diasAtras(0)) },
      { exercicio: "Agachamento livre", musculo: "Pernas", minutos: 30, dataISO: fmt(diasAtras(2)) },
      { exercicio: "Remada baixa", musculo: "Costas", minutos: 25, dataISO: fmt(diasAtras(3)) },
      { exercicio: "Desenvolvimento com halteres", musculo: "Ombros", minutos: 20, dataISO: fmt(diasAtras(5)) }
    ];
    setTreinos(treinos);
  }
}

// ===================== NAVEGAÇÃO DE TELAS =====================
function mostrarTela(id) {
  document.querySelectorAll(".tela").forEach(t => t.classList.remove("ativa"));
  document.getElementById(id).classList.add("ativa");
}

function trocarView(view, btn) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("ativa"));
  document.getElementById("view-" + view).classList.add("ativa");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("ativo"));
  if (btn) btn.classList.add("ativo");

  if (view === "dashboard") carregarDashboard();
  if (view === "relatorio") carregarRelatorio();
  if (view === "pesquisa") pesquisarExercicios();
  if (view === "progresso") carregarProgresso();
}

// ===================== AUTENTICAÇÃO =====================
function cadastrarUsuario() {
  const nome = document.getElementById("cad-nome").value.trim();
  const usuario = document.getElementById("cad-usuario").value.trim().toLowerCase();
  const senha = document.getElementById("cad-senha").value;
  const msg = document.getElementById("cad-msg");

  if (!nome || !usuario || !senha) {
    msg.textContent = "Preencha todos os campos."; return;
  }
  const users = getUsuarios();
  if (users.find(u => u.usuario === usuario)) {
    msg.textContent = "Usuário já existe."; return;
  }
  users.push({ nome, usuario, senha });
  setUsuarios(users);
  msg.style.color = "var(--verde)";
  msg.textContent = "Conta criada! Redirecionando…";
  setTimeout(() => {
    msg.textContent = ""; msg.style.color = "";
    document.getElementById("cad-nome").value = "";
    document.getElementById("cad-usuario").value = "";
    document.getElementById("cad-senha").value = "";
    mostrarTela("tela-login");
  }, 900);
}

function login() {
  const usuario = document.getElementById("login-usuario").value.trim().toLowerCase();
  const senha = document.getElementById("login-senha").value;
  const erro = document.getElementById("login-erro");
  const u = getUsuarios().find(x => x.usuario === usuario && x.senha === senha);
  if (!u) { erro.textContent = "Usuário ou senha incorretos."; return; }
  erro.textContent = "";
  setLogado(usuario);
  mostrarTela("tela-app");
  trocarView("dashboard", document.querySelector('[data-view=dashboard]'));
}

function logout() {
  clearLogado();
  document.getElementById("login-usuario").value = "";
  document.getElementById("login-senha").value = "";
  mostrarTela("tela-splash");
}

// ===================== DASHBOARD =====================
function carregarDashboard() {
  const usuario = getLogado();
  const u = getUsuarios().find(x => x.usuario === usuario);
  document.getElementById("saudacao").textContent = "Bem-vindo, " + (u ? u.nome : usuario) + " 👋";
  // Preenche select de exercícios do form
  const sel = document.getElementById("treino-exercicio");
  if (sel && sel.options.length === 0) {
    EXERCICIOS.forEach(e => {
      const opt = document.createElement("option");
      opt.value = e.nome; opt.textContent = `${e.nome} (${e.musculo})`;
      sel.appendChild(opt);
    });
  }
}

// ===================== RELATÓRIO =====================
function treinosDoUsuario() {
  const t = getTreinos();
  return t[getLogado()] || [];
}

function ehHoje(iso) {
  const d = new Date(iso); const h = new Date();
  return d.toDateString() === h.toDateString();
}

function carregarRelatorio() {
  const treinos = treinosDoUsuario();
  const hoje = treinos.filter(t => ehHoje(t.dataISO));

  const tempoHoje = hoje.reduce((s, t) => s + Number(t.minutos), 0);
  document.getElementById("stat-tempo-hoje").textContent = tempoHoje + " min";
  document.getElementById("stat-exercicios-hoje").textContent = hoje.length;

  // frequência semana atual (dom..sab)
  const agora = new Date();
  const inicioSemana = new Date(agora);
  inicioSemana.setHours(0,0,0,0);
  inicioSemana.setDate(agora.getDate() - agora.getDay());

  const dias = new Set();
  treinos.forEach(t => {
    const d = new Date(t.dataISO);
    if (d >= inicioSemana) dias.add(d.toDateString());
  });
  document.getElementById("stat-freq-semana").textContent = dias.size + " treinos";

  // resumo
  let resumo;
  if (dias.size >= 4) resumo = "🔥 Ótima frequência! Continue mantendo a constância.";
  else if (dias.size >= 2) resumo = "💪 Bom ritmo. Tente alcançar 4 treinos esta semana.";
  else if (dias.size === 1) resumo = "👍 Começou bem. Que tal mais um treino hoje?";
  else resumo = "🚀 A semana está só começando — bora treinar!";
  document.getElementById("resumo-desempenho").textContent = resumo;

  // gráfico semana
  const nomesDias = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
  const minPorDia = [0,0,0,0,0,0,0];
  treinos.forEach(t => {
    const d = new Date(t.dataISO);
    if (d >= inicioSemana) minPorDia[d.getDay()] += Number(t.minutos);
  });
  const maxMin = Math.max(...minPorDia, 60);
  const graf = document.getElementById("grafico-semana");
  graf.innerHTML = "";
  minPorDia.forEach((m, i) => {
    const barra = document.createElement("div");
    barra.className = "barra";
    const altura = (m / maxMin) * 100;
    barra.innerHTML = `
      <div class="barra-fill" style="height:${altura}%" title="${m} min"></div>
      <div class="barra-label">${nomesDias[i]}</div>`;
    graf.appendChild(barra);
  });

  // lista hoje
  const lista = document.getElementById("lista-exercicios-hoje");
  lista.innerHTML = "";
  if (hoje.length === 0) {
    lista.innerHTML = `<p class="vazio">Nenhum exercício registrado hoje.</p>`;
  } else {
    hoje.forEach(t => {
      const li = document.createElement("li");
      li.innerHTML = `
        <div class="ex-info"><b>${t.exercicio}</b><span>${t.musculo}</span></div>
        <div class="ex-tempo">${t.minutos} min</div>`;
      lista.appendChild(li);
    });
  }
}

function adicionarTreino() {
  const exercicio = document.getElementById("treino-exercicio").value;
  const minutos = parseInt(document.getElementById("treino-tempo").value, 10);
  if (!exercicio || !minutos || minutos <= 0) {
    alert("Escolha um exercício e informe o tempo em minutos.");
    return;
  }
  const ex = EXERCICIOS.find(e => e.nome === exercicio);
  const todos = getTreinos();
  const user = getLogado();
  if (!todos[user]) todos[user] = [];
  todos[user].push({
    exercicio, musculo: ex ? ex.musculo : "—",
    minutos, dataISO: new Date().toISOString()
  });
  setTreinos(todos);
  document.getElementById("treino-tempo").value = "";
  carregarRelatorio();
}

// ===================== PESQUISA =====================
function pesquisarExercicios() {
  const musculo = document.getElementById("filtro-musculo").value;
  const nome = document.getElementById("filtro-nome").value.trim().toLowerCase();
  const cont = document.getElementById("resultados-exercicios");
  cont.innerHTML = "";

  const lista = EXERCICIOS.filter(e =>
    (!musculo || e.musculo === musculo) &&
    (!nome || e.nome.toLowerCase().includes(nome))
  );

  if (lista.length === 0) {
    cont.innerHTML = `<p class="vazio">Nenhum exercício encontrado.</p>`;
    return;
  }

  lista.forEach(e => {
    const div = document.createElement("div");
    div.className = "ex-card";
    div.innerHTML = `
      <h3>${e.nome}</h3>
      <div class="tags">
        <span class="tag">💪 ${e.musculo}</span>
        <span class="tag">⚙ ${e.equipamento}</span>
        <span class="tag dif-${e.dificuldade}">${e.dificuldade}</span>
      </div>
      <h4>Passo a passo</h4>
      <ol>${e.passos.map(p => `<li>${p}</li>`).join("")}</ol>
      <h4>Dicas de postura</h4>
      <ul>${e.dicas.map(d => `<li>${d}</li>`).join("")}</ul>
      <h4>Erros comuns</h4>
      <ul>${e.erros.map(er => `<li>${er}</li>`).join("")}</ul>
    `;
    cont.appendChild(div);
  });
}

// ===================== PROGRESSO =====================
function carregarProgresso() {
  const treinos = treinosDoUsuario();
  document.getElementById("prog-total").textContent = treinos.length;
  const totalMin = treinos.reduce((s, t) => s + Number(t.minutos), 0);
  document.getElementById("prog-min").textContent = totalMin;

  const cont = {};
  treinos.forEach(t => cont[t.musculo] = (cont[t.musculo] || 0) + 1);
  const top = Object.entries(cont).sort((a,b) => b[1]-a[1])[0];
  document.getElementById("prog-musculo").textContent = top ? top[0] : "—";

  // freq semana
  const agora = new Date();
  const inicio = new Date(agora); inicio.setHours(0,0,0,0);
  inicio.setDate(agora.getDate() - agora.getDay());
  const dias = new Set();
  treinos.forEach(t => {
    const d = new Date(t.dataISO);
    if (d >= inicio) dias.add(d.toDateString());
  });
  document.getElementById("prog-freq").textContent = dias.size;

  let msg;
  if (treinos.length === 0) msg = "Adicione seu primeiro treino e comece sua jornada! 🚀";
  else if (dias.size >= 4) msg = `Você está arrasando, ${dias.size} treinos esta semana! 🔥 Continue assim.`;
  else if (totalMin >= 120) msg = "Sua dedicação está rendendo frutos. Mantenha a constância! 💪";
  else msg = "Cada treino conta. Vamos para o próximo! ⚡";
  document.getElementById("prog-mensagem").textContent = msg;
}

// ===================== INICIALIZAÇÃO =====================
window.addEventListener("DOMContentLoaded", () => {
  seedUsuarioTeste();
  if (getLogado()) {
    mostrarTela("tela-app");
    trocarView("dashboard", document.querySelector('[data-view=dashboard]'));
  } else {
    mostrarTela("tela-splash");
  }
});
