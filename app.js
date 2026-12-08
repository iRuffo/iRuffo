"use strict";

// ---------- Plano expandido ----------
function expandir(r) {
  const out = [];
  for (const parte of r.split(";")) {
    const [, livro, caps] = parte.trim().match(/^(\S+)\s+(.+)$/);
    for (const pedaco of caps.split(",")) {
      const [a, b] = pedaco.split("-").map(Number);
      for (let c = a; c <= (b || a); c++) out.push(livro + "." + c);
    }
  }
  return out;
}

const ORDEM = [];      // todos os capítulos na ordem cronológica
const POSICAO = {};    // id -> índice na ordem
PLANO.forEach((era, e) => {
  era.leituras.forEach((l, i) => {
    l.caps = expandir(l.r);
    l.id = e + "-" + i;
    l.caps.forEach((c) => { POSICAO[c] = ORDEM.length; ORDEM.push(c); });
  });
  era.caps = era.leituras.flatMap((l) => l.caps);
});
const TOTAL = ORDEM.length;

function rotulo(id) {
  const [livro, c] = id.split(".");
  return LIVROS[livro][2] === 1 ? LIVROS[livro][1] : LIVROS[livro][1] + " " + c;
}

// "1SA 21; PSA 34,56" -> "1Sm 21 · Sl 34, 56"
function referencia(r) {
  return r.split(";").map((p) => {
    const [, livro, caps] = p.trim().match(/^(\S+)\s+(.+)$/);
    if (LIVROS[livro][2] === 1) return LIVROS[livro][0];
    const intervalos = caps.split(",").map((x) => x.replace("-", "–"));
    // Agrupa listas de salmos consecutivos (111,112,113 -> 111–113)
    const nums = caps.includes("-") ? null : caps.split(",").map(Number);
    let txt = intervalos.join(", ");
    if (nums && nums.length > 2 && nums.every((n, i) => i === 0 || n === nums[i - 1] + 1)) {
      txt = nums[0] + "–" + nums[nums.length - 1];
    }
    return LIVROS[livro][1] + " " + txt;
  }).join(" · ");
}

// ---------- Estado ----------
const CHAVE = "bibliaCronologica.v1";
let estado = carregar();

function carregar() {
  try {
    const s = JSON.parse(localStorage.getItem(CHAVE));
    if (s && s.perfis && Object.keys(s.perfis).length) return s;
  } catch (_) { /* ignora */ }
  return {
    atual: "Eu",
    perfis: { Eu: { lidos: {}, inicio: hojeISO(), duracao: 365 } },
    versao: "129|NVI",
  };
}
function salvar() { localStorage.setItem(CHAVE, JSON.stringify(estado)); }
function perfil() { return estado.perfis[estado.atual]; }
function lido(id) { return !!perfil().lidos[id]; }
function qtdLidos(lista) { const l = perfil().lidos; return lista.reduce((n, c) => n + (l[c] ? 1 : 0), 0); }

function hojeISO() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function marcar(ids, valor) {
  const l = perfil().lidos;
  const agora = Date.now();
  ids.forEach((id) => { if (valor) l[id] = l[id] || agora; else delete l[id]; });
  salvar();
  atualizar(ids);
}

// ---------- Elementos ----------
const $ = (s) => document.querySelector(s);
const elEras = $("#eras");
const elLivros = $("#livros");

function el(tag, attrs = {}, ...filhos) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (v !== undefined && v !== null && v !== false) n.setAttribute(k, v === true ? "" : v);
  }
  for (const f of filhos.flat()) if (f !== null && f !== undefined) n.append(f);
  return n;
}

function chip(id) {
  return el("button", {
    class: "cap" + (lido(id) ? " lido" : ""),
    "data-cap": id,
    "aria-pressed": lido(id) ? "true" : "false",
    title: LIVROS[id.split(".")[0]][0] + " " + id.split(".")[1],
  }, rotulo(id));
}

function urlLeitura(id) {
  const [num, sigla] = estado.versao.split("|");
  const [livro, c] = id.split(".");
  return `https://www.bible.com/bible/${num}/${livro}.${c}.${sigla}`;
}

// ---------- Aba Plano ----------
function montarPlano() {
  elEras.innerHTML = "";
  const proxima = proximoNaoLido();
  PLANO.forEach((era, e) => {
    const feitos = qtdLidos(era.caps);
    const contemProxima = proxima && era.caps.includes(proxima);
    const det = el("details", { class: "era", "data-era": e, open: contemProxima || undefined },
      el("summary", {},
        el("div", { class: "era-cab" },
          el("span", { class: "era-num" }, e + 1),
          el("div", { class: "era-tit" },
            el("strong", {}, era.titulo),
            el("small", {}, era.periodo)),
          el("span", { class: "era-prog", "data-prog-era": e }, `${feitos}/${era.caps.length}`)),
        el("div", { class: "barra fina" }, el("div", { "data-barra-era": e, style: `width:${(100 * feitos) / era.caps.length}%` }))),
      el("p", { class: "era-desc" }, era.descricao),
      era.leituras.map((l) => montarLeitura(l)));
    elEras.append(det);
  });
}

function montarLeitura(l) {
  const completa = qtdLidos(l.caps) === l.caps.length;
  return el("div", { class: "leitura" + (completa ? " completa" : ""), id: "l-" + l.id, "data-leitura": l.id },
    el("div", { class: "leitura-cab" },
      el("div", {},
        el("div", { class: "leitura-tit" }, l.t),
        el("div", { class: "leitura-ref" }, referencia(l.r))),
      el("div", { class: "leitura-acoes" },
        el("a", { class: "ler", target: "_blank", rel: "noopener", "data-ler": l.id, href: "#" }, "Ler ↗"),
        el("button", { class: "tudo", "data-tudo": l.id }, completa ? "Desmarcar" : "✓ Tudo"))),
    el("div", { class: "caps" }, l.caps.map(chip)));
}

function acharLeitura(id) {
  const [e, i] = id.split("-").map(Number);
  return PLANO[e].leituras[i];
}

function proximoNaoLido() {
  return ORDEM.find((c) => !lido(c)) || null;
}

function atualizarContinuar() {
  const btn = $("#continuar");
  const prox = proximoNaoLido();
  if (!prox) {
    btn.textContent = "🎉 Você leu a Bíblia inteira em ordem cronológica!";
    btn.disabled = true;
    return;
  }
  btn.disabled = false;
  const l = PLANO.flatMap((e) => e.leituras).find((x) => x.caps.includes(prox));
  btn.innerHTML = "";
  btn.append(el("small", {}, "Continuar de onde parou"), el("span", {}, `${rotulo(prox)} — ${l.t}`));
  btn.dataset.alvo = l.id;
}

// ---------- Aba Por livro ----------
function montarLivros() {
  elLivros.innerHTML = "";
  let testamento = null;
  ORDEM_CANONICA.forEach((livro) => {
    const t = livro === "MAT" ? "Novo Testamento" : (testamento ? null : "Antigo Testamento");
    if (t) { testamento = t; elLivros.append(el("h2", { class: "testamento" }, t)); }
    const [nome, , n] = LIVROS[livro];
    const caps = Array.from({ length: n }, (_, i) => livro + "." + (i + 1));
    const feitos = qtdLidos(caps);
    elLivros.append(el("details", { class: "livro" + (feitos === n ? " completo" : "") },
      el("summary", {},
        el("span", {}, nome),
        el("span", { class: "livro-prog", "data-prog-livro": livro }, `${feitos}/${n}`),
        el("div", { class: "barra fina" }, el("div", { "data-barra-livro": livro, style: `width:${(100 * feitos) / n}%` }))),
      el("div", { class: "caps" }, caps.map(chip))));
  });
}

// ---------- Atualizações ----------
function atualizar(ids) {
  // chips
  ids.forEach((id) => {
    document.querySelectorAll(`[data-cap="${id}"]`).forEach((b) => {
      b.classList.toggle("lido", lido(id));
      b.setAttribute("aria-pressed", lido(id) ? "true" : "false");
    });
  });
  // leituras afetadas
  const afetadas = new Set();
  PLANO.forEach((era, e) => {
    era.leituras.forEach((l) => { if (l.caps.some((c) => ids.includes(c))) afetadas.add(l); });
    if (era.caps.some((c) => ids.includes(c))) {
      const f = qtdLidos(era.caps);
      const p = document.querySelector(`[data-prog-era="${e}"]`);
      if (p) p.textContent = `${f}/${era.caps.length}`;
      const b = document.querySelector(`[data-barra-era="${e}"]`);
      if (b) b.style.width = (100 * f) / era.caps.length + "%";
    }
  });
  afetadas.forEach((l) => {
    const completa = qtdLidos(l.caps) === l.caps.length;
    const n = document.querySelector(`[data-leitura="${l.id}"]`);
    if (n) {
      n.classList.toggle("completa", completa);
      n.querySelector("[data-tudo]").textContent = completa ? "Desmarcar" : "✓ Tudo";
    }
  });
  // livros
  new Set(ids.map((id) => id.split(".")[0])).forEach((livro) => {
    const n = LIVROS[livro][2];
    const f = qtdLidos(Array.from({ length: n }, (_, i) => livro + "." + (i + 1)));
    const p = document.querySelector(`[data-prog-livro="${livro}"]`);
    if (p) {
      p.textContent = `${f}/${n}`;
      p.closest("details").classList.toggle("completo", f === n);
    }
    const b = document.querySelector(`[data-barra-livro="${livro}"]`);
    if (b) b.style.width = (100 * f) / n + "%";
  });
  atualizarTopo();
  atualizarContinuar();
}

function diasDesde(iso) {
  const [a, m, d] = iso.split("-").map(Number);
  const ini = new Date(a, m - 1, d);
  const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  return Math.round((hoje - ini) / 86400000);
}

function atualizarTopo() {
  const n = qtdLidos(ORDEM);
  const pct = (100 * n) / TOTAL;
  $("#barra-total").style.width = pct + "%";
  $("#txt-total").textContent = `${n} de ${TOTAL} capítulos (${pct.toFixed(pct < 10 && n ? 1 : 0).replace(".", ",")}%)`;

  const p = perfil();
  const hojeInicio = new Date(); hojeInicio.setHours(0, 0, 0, 0);
  const lidosHoje = Object.values(p.lidos).filter((t) => t >= hojeInicio.getTime()).length;
  let meta = lidosHoje ? `Hoje: ${lidosHoje} ✓` : "";

  if (p.duracao > 0 && p.inicio) {
    const dia = diasDesde(p.inicio) + 1; // 1º dia = dia de início
    if (dia >= 1 && n < TOTAL) {
      const alvo = (d) => Math.min(TOTAL, Math.ceil((TOTAL * Math.min(d, p.duracao)) / p.duracao));
      const ateOntem = alvo(dia - 1);  // o que já devia estar lido
      const ateHoje = alvo(dia);       // meta ao fim de hoje
      let metaTxt;
      if (dia > p.duracao) metaTxt = `prazo encerrado · faltam ${TOTAL - n}`;
      else if (n < ateOntem) metaTxt = `${ateOntem - n} atrasado${ateOntem - n > 1 ? "s" : ""} · meta de hoje: ${ateHoje - n}`;
      else if (n < ateHoje) metaTxt = `faltam ${ateHoje - n} hoje`;
      else metaTxt = "meta de hoje ✓" + (n > ateHoje ? ` · ${n - ateHoje} adiantado${n - ateHoje > 1 ? "s" : ""}` : "");
      meta = `Dia ${Math.min(dia, p.duracao)}/${p.duracao} · ${metaTxt}`;
      $("#txt-meta").classList.toggle("atrasado", n < ateOntem);
    } else if (dia < 1) {
      meta = `Começa em ${-dia + 1} dia(s)`;
    }
  }
  $("#txt-meta").textContent = meta;
  atualizarInfoMeta();
}

function atualizarInfoMeta() {
  const p = perfil();
  const info = $("#info-meta");
  if (!p.duracao) { info.textContent = "Sem meta: leia no seu ritmo."; return; }
  const porDia = TOTAL / p.duracao;
  const restantes = TOTAL - qtdLidos(ORDEM);
  const dia = diasDesde(p.inicio) + 1;
  const diasRestantes = Math.max(1, p.duracao - Math.max(0, dia - 1));
  info.textContent = `Média de ${porDia.toFixed(1).replace(".", ",")} capítulos por dia. ` +
    (restantes ? `Para terminar no prazo, leia cerca de ${Math.ceil(restantes / diasRestantes)} por dia a partir de hoje.` : "");
}

// ---------- Perfis ----------
function montarPerfis() {
  const sel = $("#perfil");
  sel.innerHTML = "";
  Object.keys(estado.perfis).forEach((nome) => sel.append(el("option", { value: nome, selected: nome === estado.atual }, nome)));
  sel.hidden = Object.keys(estado.perfis).length < 2;
  $("#inicio").value = perfil().inicio || "";
  $("#duracao").value = String(perfil().duracao || 0);
  $("#excluir-perfil").disabled = Object.keys(estado.perfis).length < 2;
}

function tudo() {
  montarPerfis();
  montarPlano();
  montarLivros();
  atualizarTopo();
  atualizarContinuar();
}

function avisar(txt) {
  const a = $("#aviso");
  a.textContent = txt;
  a.hidden = false;
  clearTimeout(avisar.t);
  avisar.t = setTimeout(() => { a.hidden = true; }, 2500);
}

// ---------- Eventos ----------
document.addEventListener("click", (ev) => {
  const cap = ev.target.closest("[data-cap]");
  if (cap) { marcar([cap.dataset.cap], !lido(cap.dataset.cap)); return; }

  const t = ev.target.closest("[data-tudo]");
  if (t) {
    const l = acharLeitura(t.dataset.tudo);
    const completa = qtdLidos(l.caps) === l.caps.length;
    marcar(l.caps, !completa);
    return;
  }

  const ler = ev.target.closest("[data-ler]");
  if (ler) {
    const l = acharLeitura(ler.dataset.ler);
    ler.href = urlLeitura(l.caps.find((c) => !lido(c)) || l.caps[0]);
    return; // segue o link
  }

  const aba = ev.target.closest("[data-aba]");
  if (aba) {
    document.querySelectorAll("[data-aba]").forEach((b) => b.classList.toggle("ativa", b === aba));
    ["plano", "livros", "ajustes"].forEach((a) => { $("#aba-" + a).hidden = a !== aba.dataset.aba; });
    window.scrollTo(0, 0);
  }
});

$("#continuar").addEventListener("click", () => {
  const id = $("#continuar").dataset.alvo;
  if (!id) return;
  const alvo = document.getElementById("l-" + id);
  alvo.closest("details").open = true;
  alvo.scrollIntoView({ behavior: "smooth", block: "center" });
  alvo.classList.add("destaque");
  setTimeout(() => alvo.classList.remove("destaque"), 1600);
});

$("#perfil").addEventListener("change", (e) => { estado.atual = e.target.value; salvar(); tudo(); });

$("#novo-perfil").addEventListener("click", () => {
  const nome = (prompt("Nome do novo leitor:") || "").trim();
  if (!nome) return;
  if (estado.perfis[nome]) { avisar("Já existe um leitor com esse nome."); return; }
  estado.perfis[nome] = { lidos: {}, inicio: hojeISO(), duracao: 365 };
  estado.atual = nome;
  salvar(); tudo(); avisar(`Leitor "${nome}" criado.`);
});

$("#renomear-perfil").addEventListener("click", () => {
  const novo = (prompt("Novo nome:", estado.atual) || "").trim();
  if (!novo || novo === estado.atual) return;
  if (estado.perfis[novo]) { avisar("Já existe um leitor com esse nome."); return; }
  const perfis = {};
  for (const [k, v] of Object.entries(estado.perfis)) perfis[k === estado.atual ? novo : k] = v;
  estado.perfis = perfis; estado.atual = novo;
  salvar(); montarPerfis();
});

$("#excluir-perfil").addEventListener("click", () => {
  if (Object.keys(estado.perfis).length < 2) return;
  if (!confirm(`Excluir o leitor "${estado.atual}" e todo o seu progresso?`)) return;
  delete estado.perfis[estado.atual];
  estado.atual = Object.keys(estado.perfis)[0];
  salvar(); tudo();
});

$("#inicio").addEventListener("change", (e) => { perfil().inicio = e.target.value; salvar(); atualizarTopo(); });
$("#duracao").addEventListener("change", (e) => { perfil().duracao = Number(e.target.value); salvar(); atualizarTopo(); });

$("#versao").value = estado.versao;
$("#versao").addEventListener("change", (e) => { estado.versao = e.target.value; salvar(); });

$("#zerar").addEventListener("click", () => {
  if (!confirm(`Apagar todas as marcações de "${estado.atual}"? Isso não pode ser desfeito.`)) return;
  perfil().lidos = {};
  salvar(); tudo(); avisar("Marcações apagadas.");
});

$("#exportar").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(estado, null, 1)], { type: "application/json" });
  const a = el("a", { href: URL.createObjectURL(blob), download: `biblia-cronologica-${hojeISO()}.json` });
  document.body.append(a); a.click(); a.remove();
});
$("#importar").addEventListener("click", () => $("#arquivo").click());
$("#arquivo").addEventListener("change", async (e) => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const dados = JSON.parse(await f.text());
    if (!dados.perfis || !Object.keys(dados.perfis).length) throw new Error();
    if (!confirm("Substituir o progresso deste aparelho pelo do arquivo?")) return;
    estado = dados;
    if (!estado.perfis[estado.atual]) estado.atual = Object.keys(estado.perfis)[0];
    estado.versao = estado.versao || "129|NVI";
    salvar(); tudo(); $("#versao").value = estado.versao; avisar("Progresso importado.");
  } catch (_) {
    avisar("Arquivo inválido.");
  } finally {
    e.target.value = "";
  }
});

// Atualiza a meta quando o app volta ao primeiro plano (ex.: no dia seguinte)
document.addEventListener("visibilitychange", () => { if (!document.hidden) atualizarTopo(); });

tudo();

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
