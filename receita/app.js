(function () {
  const { esc, md, ic, num } = VIS, D = RFB.disc, T = RFB.topicos;
  const app = document.getElementById('app'), nav = document.getElementById('nav');
  const $ = (s, e = app) => e.querySelector(s), $$ = (s, e = app) => [...e.querySelectorAll(s)];
  const por = id => T.find(t => t.id === id);
  const iso = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const dt = s => new Date(s + 'T00:00:00'), dm = s => s.slice(8) + '/' + s.slice(5, 7);
  const mais = (s, n) => { const d = dt(s); d.setDate(d.getDate() + n); return iso(d); };
  const dias = (a, b) => Math.round((dt(b) - dt(a)) / 864e5);
  // Pela internet, os cadernos abrem no site da FGV; no computador, da pasta provas.
  const WEB = location.protocol !== 'file:' && !/^(localhost|127\.)/.test(location.hostname) || /[?&]web/.test(location.search);
  const cad = p => WEB ? RFB.fgvsite + RFB.fgvurl[p] : FG.provas[p].arq;
  const emb = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hms = s => { s = Math.max(0, Math.round(s)); const h = s / 3600 | 0, m = (s % 3600) / 60 | 0; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };

  // ---------- Progresso ----------
  const CH = 'rfb27', VAZIO = { feito: {}, passo: {}, cards: {}, q: {}, dias: {}, chk: {}, provas: {}, sims: [], tema: '', fgv: {}, ativ: {}, fdia: {}, guarda: false };
  const VAZIO0 = JSON.parse(JSON.stringify(VAZIO));
  let S; try { S = { ...VAZIO, ...JSON.parse(localStorage.getItem(CH) || '{}') }; } catch { S = { ...VAZIO }; }
  let avisou = false;
  // Cartões acrescentados depois a temas já concluídos entram na revisão.
  T.forEach(t => S.feito[t.id] && t.f.forEach((_, j) => { S.cards[t.id + '#' + j] ??= { c: 0, v: iso() }; }));
  const salva = () => { agenda(); try { localStorage.setItem(CH, JSON.stringify(S)); } catch { if (!avisou) { avisou = true; toast('Este navegador não está salvando o progresso. Baixe uma cópia em Desempenho.'); } } };
  // ---------- Mesmo progresso em todos os aparelhos ----------
  // Guarda uma cópia na área privada da conta e junta as mudanças de cada aparelho, item por item.
  const BS = CH + 'base', igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  let ref = null, base = {}, relS = 0, gravando = false, pend = null, sy = WEB ? 'Versão offline: progresso guardado só neste aparelho.' : '';
  try { base = JSON.parse(localStorage.getItem(BS) || '{}'); } catch { }
  const limpo = () => { const c = JSON.parse(JSON.stringify(S)); delete c.tema; return c; };
  const status = m => { sy = m; document.querySelectorAll('.sy').forEach(e => e.textContent = m); };
  const junta = rem => {
    let mudou = false;
    for (const k of Object.keys(VAZIO)) {
      if (k === 'tema') continue;
      const v0 = VAZIO0[k], b = base[k] ?? v0, l = S[k] ?? v0, n = rem[k] ?? v0;
      if (Array.isArray(v0)) { const novos = l.filter(x => !b.some(y => igual(x, y)) && !n.some(y => igual(x, y))), t = [...n, ...novos]; if (!igual(t, l)) { S[k] = t; mudou = true; } }
      else if (v0 && typeof v0 === 'object') {
        for (const i of new Set([...Object.keys(l), ...Object.keys(n)])) {
          const daqui = !igual(l[i], b[i]); let v = daqui ? l[i] : n[i];
          if (daqui && (k === 'dias' || k === 'fdia')) v = (n[i] || 0) + Math.max(0, (l[i] || 0) - (b[i] || 0));
          if (igual(v, l[i])) continue; mudou = true; if (v === undefined) delete S[k][i]; else S[k][i] = v;
        }
      } else if (igual(l, b) && !igual(n, l)) { S[k] = n; mudou = true; }
    }
    base = rem; T.forEach(t => S.feito[t.id] && t.f.forEach((_, j) => { S.cards[t.id + '#' + j] ??= { c: 0, v: iso() }; }));
    try { localStorage.setItem(BS, JSON.stringify(base)); localStorage.setItem(CH, JSON.stringify(S)); } catch { }
    return mudou;
  };
  // Junta o progresso de outra versão sem apagar nada: em cada item fica o registro mais avançado. Pode repetir sem duplicar.
  const uniao = n => {
    const maior = { q: (a, b) => b.n > a.n, fgv: (a, b) => b.n > a.n, cards: (a, b) => b.v > a.v || b.v === a.v && b.c > a.c, provas: (a, b) => !!b.fim !== !!a.fim ? !!b.fim : Object.keys(b.r || {}).length > Object.keys(a.r || {}).length };
    for (const k of Object.keys(VAZIO0)) {
      const v0 = VAZIO0[k], x = n[k]; if (k === 'tema' || x == null) continue;
      if (Array.isArray(v0)) { if (Array.isArray(x)) S[k] = [...S[k], ...x.filter(i => !S[k].some(j => igual(i, j)))].sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0); }
      else if (v0 && typeof v0 === 'object') { S[k] = { ...S[k] }; for (const [i, b] of Object.entries(x)) { const a = S[k][i]; if (a == null || (maior[k] ? maior[k](a, b) : typeof a === 'number' && typeof b === 'number' && b > a)) S[k][i] = b; } }
      else if (typeof v0 === 'boolean') S[k] = !!(S[k] || x);
    }
    T.forEach(t => S.feito[t.id] && t.f.forEach((_, j) => { S.cards[t.id + '#' + j] ??= { c: 0, v: iso() }; }));
    salva();
  };
  const copiaProg = async () => { try { await navigator.clipboard.writeText(JSON.stringify(S)); return true; } catch { toast('Não foi possível copiar neste navegador. Use Baixar cópia.'); return false; } };
  // Pela internet só passam endereços simples (#fgv--tema--trib1); no computador, #/fgv/tema/trib1.
  const end = h => WEB ? '#' + h.replace(/^#\/?/, '').replace(/\//g, '--').replace(/:/g, '-x-') : h;
  const rotaDe = () => { const h = location.hash.replace(/^#\/?/, ''); return (WEB ? h.replace(/-x-/g, ':').replace(/--/g, '/') : h).split('/').filter(Boolean); };
  if (WEB) document.addEventListener('click', e => { const a = e.target.closest?.('a[href^="#/"]'); if (a && !e.defaultPrevented) { e.preventDefault(); ir(a.getAttribute('href')); } });
  const recebe = rem => { const [r, a] = rotaDe(); if (r === 'prova') { pend = rem; return; } if (junta(rem) && (!r || ['inicio', 'guia', 'desempenho', 'provas'].includes(r) || r === 'fgv' && !a)) { const y = scrollY; vai(); scrollTo(0, y); } if (!igual(limpo(), base)) agenda(); };
  const hora = () => new Date().toTimeString().slice(0, 5);
  const agenda = (t = 2500) => { if (!ref) return; clearTimeout(relS); relS = setTimeout(envia, t); };
  const envia = async () => {
    if (!ref || gravando) return agenda(); if (rotaDe()[0] === 'prova' && pend) { junta(pend); pend = null; }
    gravando = true;
    try {
      const s = await ref.get(); if (s.metadata.fromCache) throw { code: 'unavailable' };
      if (!s.metadata.hasPendingWrites) junta(s.exists ? JSON.parse(s.data().s) : {});
      const c = limpo(); if (!igual(c, base)) { await ref.set({ s: JSON.stringify(c), em: new Date().toISOString() }); base = c; try { localStorage.setItem(BS, JSON.stringify(base)); } catch { } }
      status(`Progresso salvo na sua conta às ${hora()}.`);
    } catch (e) { status('Sem conexão com a sua conta. O progresso está guardado neste aparelho e será enviado depois.'); if (['revoked', 'not_granted', 'invalid_argument'].includes(e?.code)) ref = null; else agenda(20000); }
    gravando = false;
  };
  const conecta = async () => {
    const so = 'Versão offline: progresso guardado só neste aparelho.';
    if (!window.claude?.use) return status(WEB ? so : '');
    try {
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]), id = await user?.id(); if (!db || !id) return status(so);
      const d = db.doc('data/users/' + id + '/progresso'); let ok = false; setTimeout(() => ok || status('A conta está demorando a responder. O progresso está guardado neste aparelho.'), 10000);
      d.onSnapshot(s => { if (s.metadata.fromCache || s.metadata.hasPendingWrites) return; ok = true; ref = d; let rem = {}; try { rem = s.exists ? JSON.parse(s.data().s) : {}; } catch { return; } recebe(rem); if (igual(limpo(), base)) status(`Progresso em dia com a sua conta às ${hora()}.`); }, () => { ok = true; ref = null; status('A conexão com a conta caiu. Recarregue a página para voltar a sincronizar.'); });
    } catch { status(so); }
  };
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && ref && !igual(limpo(), base)) { clearTimeout(relS); envia(); } });
  const mexeu = () => { const h = iso(); S.dias[h] = (S.dias[h] || 0) + 1; salva(); };
  const seq = () => { let d = iso(), n = 0; if (!S.dias[d]) d = mais(d, -1); while (S.dias[d]) { n++; d = mais(d, -1); } return n; };
  let tt; const toast = m => { const e = document.getElementById('toast'); e.textContent = m; e.className = 'on'; clearTimeout(tt); tt = setTimeout(() => e.className = '', 3800); };
  const aplicaTema = () => { document.documentElement.dataset.tema = S.tema || (matchMedia('(prefers-color-scheme:dark)').matches ? 'escuro' : 'claro'); };

  const regQ = (k, ok) => { const r = S.q[k] || { n: 0, ok: 0, seg: 0, erro: false }; r.n++; if (ok) { r.ok++; r.seg++; if (r.seg >= 2) r.erro = false; } else { r.seg = 0; r.erro = true; } S.q[k] = r; mexeu(); };
  const todasQ = () => T.flatMap(t => t.q.map((q, i) => ({ k: t.id + ':' + i, t, q })));
  const erros = () => todasQ().filter(x => S.q[x.k]?.erro);
  const todosC = () => T.flatMap(t => t.f.map((f, i) => ({ k: t.id + '#' + i, t, f })));
  const vencidos = () => { const h = iso(); return todosC().filter(c => S.cards[c.k] && S.cards[c.k].v <= h); };
  const semana = () => { const h = iso(); if (h < RFB.semanas[0][0]) return 0; const i = RFB.semanas.findIndex(s => h <= s[1]); return i < 0 ? 13 : i + 1; };

  // ---------- Navegação e foco ----------
  const MENU = [['inicio', 'house', 'Início'], ['guia', 'graduation-cap', 'Guia'], ['cards', 'layers', 'Flashcards'], ['questoes', 'list-checks', 'Questões'], ['fgv', 'target', 'FGV'], ['provas', 'file-text', 'Provas'], ['desempenho', 'chart-column', 'Desempenho'], ['novidades', 'newspaper', 'Leis novas']];
  let foco = { on: false, fim: 0, resta: 1500, pausa: false }, fi;
  const montaNav = () => {
    nav.innerHTML = `<a class="marca" href="#/inicio"><span>RFB</span><b>Rumo à Receita</b></a><div class="menu">${MENU.map(m => `<a href="#/${m[0]}" data-r="${m[0]}">${ic(m[1])}<span>${m[2]}</span></a>`).join('')}</div>
    <div class="pe"><div class="foco"><small id="fr">Foco de 25 min</small><b id="ft" role="timer">25:00</b><button id="fb" class="bt sec"></button></div><button id="tm" class="bt txt" aria-label="Trocar tema claro ou escuro"></button></div>`;
    document.getElementById('tm').onclick = () => { S.tema = document.documentElement.dataset.tema === 'escuro' ? 'claro' : 'escuro'; salva(); aplicaTema(); pinta(); };
    document.getElementById('fb').onclick = () => { if (foco.on) { foco.resta = Math.max(0, (foco.fim - Date.now()) / 1000); foco.on = false; } else { foco.fim = Date.now() + foco.resta * 1000; foco.on = true; } pinta(); };
    clearInterval(fi); fi = setInterval(tique, 500); pinta();
  };
  const pinta = () => { document.getElementById('fb').innerHTML = ic(foco.on ? 'pause' : 'play') + (foco.on ? ' Pausar' : ' Começar'); document.getElementById('tm').innerHTML = ic(document.documentElement.dataset.tema === 'escuro' ? 'sun' : 'moon') + ' Trocar tema'; tique(); };
  const tique = () => {
    const r = foco.on ? (foco.fim - Date.now()) / 1000 : foco.resta; document.getElementById('ft').textContent = hms(r);
    if (foco.on && r <= 0) { foco = { on: false, fim: 0, pausa: !foco.pausa, resta: foco.pausa ? 1500 : 300 }; document.getElementById('fr').textContent = foco.pausa ? 'Pausa de 5 min' : 'Foco de 25 min'; toast(foco.pausa ? 'Bloco concluído. Levante e descanse 5 minutos.' : 'Pausa encerrada. Pronto para mais um bloco?'); pinta(); }
  };

  const ROT = {};
  let limpa = null;
  const vai = () => {
    if (limpa) { limpa(); limpa = null; }
    if (pend) { const p = pend; pend = null; junta(p); agenda(); }
    const [r = 'inicio', a, b] = rotaDe();
    app.className = ''; app.style.removeProperty('--c');
    (ROT[r] || ROT.inicio)(a, b);
    const at = { tema: 'guia', treino: 'questoes', prova: 'provas' }[r] || r;
    nav.querySelectorAll('[data-r]').forEach(x => { const on = x.dataset.r === at; x.classList.toggle('on', on); on ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'); });
    scrollTo(0, 0);
  };
  const ir = h => { h = end(h); if (location.hash === h) vai(); else location.hash = h; };
  const topo = (t, s = '') => `<header class="topo"><h1>${t}</h1>${s ? `<p>${s}</p>` : ''}</header>`;
  const barra = (p, rot) => `<div class="prog" role="progressbar" aria-valuenow="${Math.round(p)}" aria-valuemin="0" aria-valuemax="100" aria-label="${rot}"><i style="width:${p}%"></i></div>`;
  const linkTema = t => `<a class="tema ${S.feito[t.id] ? 'ok' : ''}" style="--c:${D[t.d].cor}" href="#/tema/${t.id}"><span class="bola">${ic(S.feito[t.id] ? 'check' : D[t.d].ic)}</span><span><small>${D[t.d].c}</small><b>${esc(t.t)}</b></span></a>`;

  // ---------- Início ----------
  const ALERTA = `<aside class="alerta">${ic('circle-alert')}<div><b>CBS e Imposto Seletivo: data em aberto</b><p>Uma decisão individual no STF adiou o começo para 1º de março de 2027. O Plenário ainda precisa confirmar. Acompanhe até a prova.</p></div><a href="#/novidades">Ver leis novas</a></aside>`;
  ROT.inicio = () => {
    const w = semana(), falta = dias(iso(), RFB.prova), nf = Object.keys(S.feito).length, v = vencidos().length, e = erros().length;
    let sel = Math.min(12, Math.max(1, w));
    const prox = T.filter(t => !S.feito[t.id]).sort((a, b) => a.w - b.w)[0];
    app.innerHTML = `<section class="capa"><div><p>${falta > 0 ? 'Faltam' : falta === 0 ? 'É hoje' : 'A prova já passou'}</p><strong>${falta > 0 ? falta : falta === 0 ? 'Boa prova!' : ''}</strong><p>${falta > 0 ? (falta === 1 ? 'dia' : 'dias') + ' para 21 de março de 2027' : ''}</p></div>
      <div class="acoes">${prox ? `<a class="bt grande" href="#/tema/${prox.id}">${ic('play')}<span>${S.passo[prox.id] ? 'Continuar' : 'Estudar agora'}<small>${esc(D[prox.d].c)}: ${esc(prox.t)}</small></span></a>` : `<a class="bt grande" href="#/questoes">${ic('trophy')}<span>Guia completo<small>Hora de treinar questões</small></span></a>`}
      <a class="bt claro" href="#/cards">${ic('layers')} ${v ? `Revisar ${v} ${v === 1 ? 'cartão' : 'cartões'}` : 'Flashcards'}</a>${e ? `<a class="bt claro" href="#/questoes">${ic('rotate-ccw')} Rever ${e} ${e === 1 ? 'erro' : 'erros'}</a>` : ''}</div></section>
      ${cxHoje()}
      ${ALERTA}
      <section class="nums"><div>${ic('graduation-cap')}<b>${nf}<small>/${T.length}</small></b><span>temas estudados</span></div><div>${ic('flame')}<b>${seq()}</b><span>${seq() === 1 ? 'dia seguido' : 'dias seguidos'}</span></div><div>${ic('list-checks')}<b>${Object.values(S.q).reduce((a, r) => a + r.n, 0)}</b><span>respostas dadas</span></div></section>${WEB ? `<p class="nota sy">${sy}</p>` : ''}
      <section><div class="cab"><h2>Plano de 12 semanas</h2><p>${w === 0 ? `Começa em ${dm(RFB.semanas[0][0])}. Pode adiantar.` : w <= 12 ? `Você está na semana ${w}.` : ''}</p></div><div class="sems" role="tablist">${RFB.semanas.map((s, i) => `<button role="tab" data-s="${i + 1}"><b>${i + 1}</b><small>${dm(s[0])}</small></button>`).join('')}</div><div id="sem"></div></section>`;
    const mostra = () => {
      $$('[data-s]').forEach(b => { const n = +b.dataset.s, ts = T.filter(t => t.w === n); b.classList.toggle('on', n === sel); b.classList.toggle('hoje', n === w); b.classList.toggle('ok', ts.length > 0 && ts.every(t => S.feito[t.id])); b.setAttribute('aria-selected', n === sel); });
      const [a, z] = RFB.semanas[sel - 1], ts = T.filter(t => t.w === sel), esp = ts.filter(t => D[t.d].esp), bas = ts.filter(t => !D[t.d].esp);
      const tar = RFB.finais[sel] || ['Revisar os flashcards vencidos todos os dias', 'Refazer o caderno de erros no domingo', ...(sel >= 3 ? ['Sábado: escrever uma discursiva de 20 a 30 linhas, à mão'] : [])];
      $('#sem').innerHTML = `<h3 class="per">Semana ${sel}: ${dm(a)} a ${dm(z)}</h3>${ts.length ? `<div class="duas"><div><h4>Específicas, peso 2</h4>${esp.map(linkTema).join('')}</div><div><h4>Básicas, peso 1</h4>${bas.map(linkTema).join('')}</div></div>` : ''}<h4>${ts.length ? 'Rotina' : 'Tarefas'}</h4><div class="chks">${tar.map((x, i) => `<label><input type="checkbox" data-c="${sel}-${i}" ${S.chk[sel + '-' + i] ? 'checked' : ''}><span>${esc(x)}</span></label>`).join('')}</div>`;
      $$('[data-c]').forEach(c => c.onchange = () => { if (c.checked) { S.chk[c.dataset.c] = 1; mexeu(); } else { delete S.chk[c.dataset.c]; salva(); } });
    };
    $$('[data-s]').forEach(b => b.onclick = () => { sel = +b.dataset.s; mostra(); }); mostra();
  };

  // ---------- Guia ----------
  ROT.guia = d => {
    const card = k => { const ts = T.filter(t => t.d === k), n = ts.filter(t => S.feito[t.id]).length; return `<a class="disc" style="--c:${D[k].cor}" href="#/guia/${k}"><span class="arte">${ic(D[k].ic)}</span><b>${D[k].n}</b><small>${D[k].q} questões, peso ${D[k].peso}</small>${barra(n / ts.length * 100, 'Progresso em ' + D[k].n)}<small>${n} de ${ts.length} temas</small></a>`; };
    if (!D[d]) { const ks = Object.keys(D); app.innerHTML = topo('Guia de estudos', 'Cada tema alterna leitura curta, esquema interativo e pergunta.') + `<h2>Específicas</h2><div class="grade">${ks.filter(k => D[k].esp).map(card).join('')}</div><h2>Básicas</h2><div class="grade">${ks.filter(k => !D[k].esp).map(card).join('')}</div>`; return; }
    app.style.setProperty('--c', D[d].cor);
    app.innerHTML = `<a class="volta" href="#/guia">${ic('arrow-left')} Guia</a><header class="hero"><div><h1>${D[d].n}</h1><p>${D[d].q} questões de peso ${D[d].peso}. Meta: ${D[d].meta} acertos.</p></div><span>${ic(D[d].ic)}</span></header><div class="lista">${T.filter(t => t.d === d).map((t, i) => `<a class="item ${S.feito[t.id] ? 'ok' : ''}" href="#/tema/${t.id}"><b class="n">${S.feito[t.id] ? ic('check') : i + 1}</b><span><b>${esc(t.t)}</b><small>Semana ${t.w}: ${t.f.length} cartões, ${t.q.length} questões do app e ${reais(t.id).length} da FGV</small></span>${ic('arrow-right')}</a>`).join('')}</div>`;
  };

  // ---------- Questão ----------
  const LET = 'ABCDE';
  function questao(host, x, o = {}) {
    const [en, alt, ex] = x.q, ord = x.ord || (x.ord = emb([0, 1, 2, 3, 4]));
    host.innerHTML = `<article class="q" style="--c:${D[x.t.d].cor}"><p class="qt">${o.num ? `<b>${o.num}</b> ` : ''}${esc(D[x.t.d].c)}: ${esc(x.t.t)}${x.q[3] ? ' <span class="selo">Estilo FGV</span>' : ''}</p><p class="en">${esc(en)}</p><div class="alts">${ord.map((a, i) => `<button data-a="${a}"><b>${LET[i]}</b><span>${esc(alt[a])}</span></button>`).join('')}</div><div class="fb" aria-live="polite"></div></article>`;
    const bs = $$('[data-a]', host);
    if (o.semFb) { bs.forEach(b => { b.classList.toggle('sel', +b.dataset.a === x.r); b.setAttribute('aria-pressed', +b.dataset.a === x.r); b.onclick = () => { x.r = +b.dataset.a; bs.forEach(c => { c.classList.toggle('sel', c === b); c.setAttribute('aria-pressed', c === b); }); o.fim && o.fim(); }; }); return; }
    const fecha = r => { bs.forEach(b => { const a = +b.dataset.a; b.disabled = true; if (a === 0) b.classList.add('certa'); else if (a === r) b.classList.add('errada'); }); $('.fb', host).innerHTML = `<div class="${r === 0 ? 'bom' : 'ruim'}">${ic(r === 0 ? 'circle-check' : 'x')}<div><b>${r === 0 ? 'Isso mesmo.' : r === undefined ? 'Sem resposta. A certa é a ' + LET[ord.indexOf(0)] + '.' : 'Ainda não. A certa é a ' + LET[ord.indexOf(0)] + '.'}</b><p>${esc(ex)}</p></div></div>`; };
    if (o.revisao) return fecha(x.r);
    bs.forEach(b => b.onclick = () => { x.r = +b.dataset.a; regQ(x.k, x.r === 0); fecha(x.r); o.fim && o.fim(x.r === 0); });
    if (x.r !== undefined) fecha(x.r);
  }
  const teclas = f => { const h = e => { if (e.target.matches('input,select,textarea') || e.ctrlKey || e.metaKey || e.altKey) return; f(e); }; addEventListener('keydown', h); return () => removeEventListener('keydown', h); };
  const teclaAlt = e => { const i = LET.indexOf(e.key.toUpperCase()); if (e.key.length === 1 && i >= 0) $$('.q .alts button')[i]?.click(); };

  // ---------- Tema passo a passo ----------
  ROT.tema = id => {
    const t = por(id); if (!t) return ROT.guia();
    app.style.setProperty('--c', D[t.d].cor);
    const P = [], qs = t.q.map((q, i) => ({ k: t.id + ':' + i, t, q })).filter(x => !x.q[3]);
    t.s.forEach((s, i) => { P.push(['ler', s, i]); if (t.v[i]) P.push(['ver', t.v[i]]); if (i < 2 && qs[i]) P.push(['q', qs[i]]); });
    P.push(['cards']); qs.slice(2).forEach(q => P.push(['q', q])); P.push(['fim']);
    let i = Math.min(S.passo[id] || 0, P.length - 1), lac = false, tudo = false;
    app.innerHTML = `<a class="volta" href="#/guia/${t.d}">${ic('arrow-left')} ${D[t.d].c}</a><header class="hero"><div><h1>${esc(t.t)}</h1><p>Semana ${t.w}</p></div><span>${ic(D[t.d].ic)}</span></header>
      <div class="passos" role="tablist" aria-label="Etapas">${P.map((p, j) => `<button data-p="${j}" title="${{ ler: 'Leitura', ver: 'Esquema', q: 'Pergunta', cards: 'Cartões', fim: 'Conclusão' }[p[0]]}" aria-label="Etapa ${j + 1}: ${{ ler: 'leitura', ver: 'esquema', q: 'pergunta', cards: 'cartões', fim: 'conclusão' }[p[0]]}">${ic({ ler: 'book-open', ver: 'eye', q: 'lightbulb', cards: 'layers', fim: 'trophy' }[p[0]])}</button>`).join('')}</div>
      <div class="ferr"><button class="bt txt" id="lac" aria-pressed="false">${ic('eye-off')} Esconder palavras-chave</button><button class="bt txt" id="tudo" aria-pressed="false">${ic('list-ordered')} Ver tudo de uma vez</button></div><div id="palco"></div><div class="linha nav2"><button class="bt sec" id="ant">${ic('arrow-left')} Voltar</button><button class="bt" id="pro"></button></div>`;
    const palco = $('#palco');
    const lacuna = () => { app.classList.toggle('lacuna', lac); $('#lac').setAttribute('aria-pressed', lac); $('#lac').innerHTML = lac ? ic('eye') + ' Mostrar palavras-chave' : ic('eye-off') + ' Esconder palavras-chave'; $$('.txt-r b').forEach(b => { b.classList.remove('visto'); if (lac) { b.tabIndex = 0; b.setAttribute('role', 'button'); } else { b.removeAttribute('tabindex'); b.removeAttribute('role'); } }); };
    const abre = e => { if (lac) { const b = e.target.closest('.txt-r b'); if (b) { b.classList.add('visto'); return true; } } };
    palco.onclick = abre; palco.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && abre(e)) e.preventDefault(); };
    const pinta1 = (p, h) => {
      if (p[0] === 'ler') h.innerHTML = `<article class="txt-r"><h2>${esc(p[1][0])}</h2>${md(p[1][1])}</article>`;
      if (p[0] === 'ver') VIS.render(h, p[1]);
      if (p[0] === 'q') questao(h, p[1], { fim: () => { if (!tudo) $('#pro').focus({ preventScroll: true }); } });
      if (p[0] === 'cards') { h.innerHTML = `<div class="cab"><h2>Lembre antes de virar</h2></div><div class="gcards">${t.f.map(f => `<button class="gc" aria-expanded="false"><span>${esc(f[0])}</span><em>${esc(f[1])}</em></button>`).join('')}</div>`; $$('.gc', h).forEach(b => b.onclick = () => b.setAttribute('aria-expanded', b.classList.toggle('vira'))); }
      if (p[0] === 'fim') {
        const novo = !S.feito[id]; if (novo) { S.feito[id] = iso(); t.f.forEach((_, j) => { S.cards[id + '#' + j] ??= { c: 0, v: mais(iso(), 1) }; }); mexeu(); }
        const ac = qs.filter(x => S.q[x.k]?.seg > 0).length, px = T.filter(x => !S.feito[x.id]).sort((a, b) => a.w - b.w)[0];
        h.innerHTML = `<div class="fim"><span class="bola">${ic('trophy')}</span><h2>Tema concluído</h2><p>${ac} de ${qs.length} questões certas na última tentativa. ${novo ? `Os ${t.f.length} cartões voltam amanhã para revisão.` : ''}</p><div class="linha"><a class="bt" href="#/fgv/tema/${id}">${ic('target')} Treinar este tema com a FGV</a>${px ? `<a class="bt sec" href="#/tema/${px.id}">Próximo: ${esc(px.t)}</a>` : ''}<a class="bt txt" href="#/inicio">Voltar ao plano</a></div></div>`;
      }
    };
    const mostra = () => {
      palco.innerHTML = '';
      if (tudo) P.slice(0, -1).forEach(p => { const h = document.createElement('section'); palco.append(h); pinta1(p, h); }); else pinta1(P[i], palco);
      $$('[data-p]').forEach((b, j) => { b.classList.toggle('on', !tudo && j === i); b.classList.toggle('ok', j < i || !!S.feito[id]); b.disabled = tudo; });
      $('#ant').hidden = tudo || i === 0; $('#pro').hidden = !tudo && i === P.length - 1; $('#pro').innerHTML = (tudo || i === P.length - 2 ? 'Concluir tema' : 'Continuar') + ' ' + ic('arrow-right');
      if (!tudo) { S.passo[id] = i === P.length - 1 ? 0 : i; salva(); } lacuna();
    };
    const go = j => { S.ativ[id] = iso(); i = Math.max(0, Math.min(P.length - 1, j)); mostra(); $('.passos').scrollIntoView({ block: 'start' }); };
    $$('[data-p]').forEach((b, j) => b.onclick = () => go(j));
    $('#ant').onclick = () => go(i - 1); $('#pro').onclick = () => { if (tudo) { tudo = false; $('#tudo').setAttribute('aria-pressed', false); $('#tudo').innerHTML = ic('list-ordered') + ' Ver tudo de uma vez'; go(P.length - 1); } else go(i + 1); };
    $('#lac').onclick = () => { lac = !lac; lacuna(); };
    $('#tudo').onclick = () => { tudo = !tudo; $('#tudo').setAttribute('aria-pressed', tudo); $('#tudo').innerHTML = ic('list-ordered') + (tudo ? ' Voltar às etapas' : ' Ver tudo de uma vez'); mostra(); };
    limpa = teclas(e => { if (tudo) return; if (e.key === 'ArrowRight' && i < P.length - 1) go(i + 1); else if (e.key === 'ArrowLeft') go(i - 1); else teclaAlt(e); });
    mostra();
  };

  // ---------- Flashcards ----------
  const INT = [0, 1, 3, 7, 14, 30];
  ROT.cards = () => {
    const ops = Object.keys(D).map(k => `<option value="${k}">${D[k].n}</option>`).join('');
    const menu = () => {
      const v = vencidos().length, a = Object.keys(S.cards).length;
      app.innerHTML = topo('Flashcards', 'Tente responder antes de virar. O cartão que você erra volta logo; o que você sabe volta cada vez mais tarde.') + `<div class="duas caixas"><section class="caixa"><h2>Revisão de hoje</h2><p class="big">${v}</p><p>${v ? 'cartões para rever' : a ? 'Nada vencido. Volte amanhã ou treine livre.' : 'Conclua um tema do guia para os cartões entrarem aqui.'}</p><button class="bt" id="rev" ${v ? '' : 'disabled'}>${ic('play')} Revisar</button></section><section class="caixa"><h2>Treino livre</h2><label>Disciplina<select id="fd"><option value="">Todas</option>${ops}</select></label><label>Quantidade<select id="fn"><option>10</option><option selected>20</option><option>40</option></select></label><button class="bt" id="liv">${ic('shuffle')} Sortear</button></section></div>`;
      $('#rev').onclick = () => roda(emb(vencidos())); $('#liv').onclick = () => { const d = $('#fd').value; roda(emb(todosC().filter(c => !d || c.t.d === d)).slice(0, +$('#fn').value)); };
    };
    const roda = f => {
      const tot = f.length; let feitos = 0, virou, trava = false; const r = [0, 0, 0];
      const mostra = () => {
        trava = false;
        if (!f.length) { app.innerHTML = `<div class="fim"><span class="bola">${ic('trophy')}</span><h2>Revisão concluída</h2><p>Primeira resposta de cada cartão: ${r[2]} no verde, ${r[1]} no amarelo e ${r[0]} no vermelho.</p><button class="bt" id="ok">Voltar aos flashcards</button></div>`; $('#ok').onclick = () => { limpa && limpa(); limpa = null; menu(); }; return; }
        const c = f[0]; virou = false;
        app.innerHTML = `<div class="sess" style="--c:${D[c.t.d].cor}"><div class="linha"><button class="bt txt" id="sai">${ic('x')} Sair</button><span>${feitos} de ${tot}</span></div>${barra(feitos / tot * 100, 'Progresso da revisão')}<button class="carta" id="carta" aria-live="polite"><small>${esc(D[c.t.d].c)}: ${esc(c.t.t)}</small><span>${esc(c.f[0])}</span><em>Toque ou aperte espaço para virar</em></button><div class="canais" hidden><p>Qual canal?</p><button data-n="0" class="ver"><b>Vermelho</b>Errei. Volta já</button><button data-n="1" class="ama"><b>Amarelo</b>Foi difícil. Volta amanhã</button><button data-n="2" class="vrd"><b>Verde</b>Sabia. Espaça mais</button></div></div>`;
        $('#sai').onclick = () => { limpa && limpa(); limpa = null; menu(); }; $('#carta').onclick = vira; $$('[data-n]').forEach(b => b.onclick = () => nota(+b.dataset.n));
      };
      const vira = () => { if (virou) return; virou = true; const c = f[0], e = $('#carta'); e.classList.add('verso'); e.innerHTML = `<small>${esc(c.f[0])}</small><span>${esc(c.f[1])}</span>`; $('.canais').hidden = false; };
      const nota = n => {
        if (!virou || trava) return; trava = true; const c = f.shift(), s = S.cards[c.k] || { c: 0 }; if (!c.visto) { r[n]++; c.visto = 1; }
        if (n === 0) { S.cards[c.k] = { c: 0, v: iso() }; f.splice(Math.min(3, f.length), 0, c); } else { const cx = c.errou ? 1 : n === 1 ? Math.max(1, Math.min(s.c, 2)) : Math.min(5, s.c + 1); S.cards[c.k] = { c: cx, v: mais(iso(), n === 1 || c.errou ? 1 : INT[cx]) }; feitos++; }
        if (n === 0) c.errou = 1; mexeu(); mostra();
      };
      limpa = teclas(e => { if (!$('#carta') || (e.key.length !== 1 || e.key === ' ') && e.target.closest('button:not(#carta),a')) return; if (e.key === ' ' || e.key === 'Enter') { if (!virou) { e.preventDefault(); vira(); } } else if ('123'.includes(e.key)) nota(+e.key - 1); });
      mostra();
    };
    menu();
  };

  // ---------- Questões ----------
  let sess = null;
  const SIM = { manha: { port: 5, ing: 4, rlm: 4, const: 4, adm: 4, agp: 4, dados: 5 }, tarde: { cont: 8, trib: 10, leg: 11, adu: 11 } };
  ROT.questoes = () => {
    const e = erros().length;
    app.innerHTML = topo('Banco de questões', `${todasQ().length} questões inéditas, escritas para este app no formato da FGV: cinco alternativas e comentário.`) + `<div class="duas caixas"><section class="caixa"><h2>Treino com comentário</h2><label>Disciplina<select id="qd"><option value="">Todas</option>${Object.keys(D).map(k => `<option value="${k}">${D[k].n}</option>`).join('')}</select></label><label>Quais<select id="qs"><option value="nova">Ainda não respondidas</option><option value="erro">Caderno de erros</option><option value="todas">Todas</option></select></label><label>Quantidade<select id="qn"><option>5</option><option selected>10</option><option>20</option><option value="999">Sem limite</option></select></label><button class="bt" id="qi">${ic('play')} Começar</button><p class="nota" id="qc"></p></section>
      <section class="caixa"><h2>Caderno de erros</h2><p class="big">${e}</p><p>${e ? 'Uma questão sai daqui após dois acertos seguidos.' : 'Vazio. As questões que você errar aparecem aqui.'}</p><button class="bt" id="qe" ${e ? '' : 'disabled'}>${ic('rotate-ccw')} Refazer erros</button></section>
      <section class="caixa"><h2>Simulado reduzido</h2><p>Metade da prova, na mesma proporção entre disciplinas. A correção só aparece no fim.</p><button class="bt" data-sim="manha">${ic('timer')} Básicas: 30 questões, 1h30</button><button class="bt" data-sim="tarde">${ic('timer')} Específicas: 40 questões, 2h</button></section>
      <section class="caixa"><h2>Prova oficial de 2023</h2><p>As 140 questões que a FGV aplicou para o mesmo cargo, com correção automática.</p><a class="bt" href="#/provas">${ic('file-text')} Abrir provas</a></section></div>`;
    const pega = () => { const d = $('#qd').value, s = $('#qs').value; return todasQ().filter(x => (!d || x.t.d === d) && (s === 'todas' || (s === 'nova' ? !S.q[x.k] : S.q[x.k]?.erro))); };
    const conta = () => { const n = pega().length; $('#qc').textContent = `${n} ${n === 1 ? 'disponível' : 'disponíveis'}`; $('#qi').disabled = !n; }; $('#qd').onchange = $('#qs').onchange = conta; conta();
    const abre = l => { sess = { l, i: 0, sim: false }; ir('#/treino'); };
    $('#qi').onclick = () => abre(emb(pega()).slice(0, +$('#qn').value)); $('#qe').onclick = () => abre(emb(erros()));
    $$('[data-sim]').forEach(b => b.onclick = () => { const m = b.dataset.sim, l = Object.entries(SIM[m]).flatMap(([d, n]) => emb(todasQ().filter(x => x.t.d === d)).slice(0, n)); sess = { l, i: 0, sim: m, fim: Date.now() + (m === 'manha' ? 90 : 120) * 6e4 }; ir('#/treino'); });
  };
  ROT.treino = () => {
    if (!sess) return ir('#/questoes'); const s = sess; let rel;
    const placar = () => {
      clearInterval(rel);
      if (s.sim && !s.pronto) { s.pronto = true; s.l.forEach(x => { if (x.r !== undefined) regQ(x.k, x.r === 0); }); S.sims.push({ d: iso(), m: s.sim, a: s.l.filter(x => x.r === 0).length, n: s.l.length }); salva(); }
      const ac = s.l.filter(x => x.r === 0).length, g = {}; s.l.forEach(x => { const y = g[x.t.d] ||= [0, 0]; y[1]++; if (x.r === 0) y[0]++; });
      const zer = Object.keys(g).filter(k => !g[k][0]), min = Math.ceil(s.l.length / 2);
      app.innerHTML = `<div class="fim"><span class="bola">${ic('trophy')}</span><h2>${ac} de ${s.l.length} certas</h2>${s.sim ? `<p>${ac >= min && !zer.length ? 'Você passaria do mínimo deste módulo.' : `Abaixo do mínimo: ${[ac < min ? `são necessárias ${min} certas` : '', zer.length ? 'disciplina zerada: ' + zer.map(k => D[k].c).join(', ') : ''].filter(Boolean).join('; ')}.`}</p>` : ''}<div class="linha"><button class="bt" id="nv">Voltar às questões</button></div></div>${tabDisc(Object.entries(g).map(([k, y]) => [D[k].n, y[0], y[1]]))}${s.sim ? '<h2>Correção comentada</h2><div id="rv"></div>' : ''}`;
      $('#nv').onclick = () => { sess = null; ir('#/questoes'); };
      if (s.sim) s.l.forEach((x, i) => { const h = document.createElement('div'); $('#rv').append(h); questao(h, x, { revisao: true, num: i + 1 + '.' }); });
    };
    const mostra = () => {
      const x = s.l[s.i], ult = s.i === s.l.length - 1;
      app.innerHTML = `<div class="sess"><div class="linha"><button class="bt txt" id="sai">${ic('x')} ${s.sim ? 'Encerrar' : 'Sair'}</button><span>${s.i + 1} de ${s.l.length}</span>${s.sim ? '<b id="rl" role="timer"></b>' : ''}</div>${barra((s.i + (s.sim ? 0 : x.r !== undefined)) / s.l.length * 100, 'Progresso')}<div id="qq"></div>${s.sim ? `<div class="mapaq">${s.l.map((y, i) => `<button data-m="${i}" class="${i === s.i ? 'on' : ''} ${y.r !== undefined ? 'ok' : ''}">${i + 1}</button>`).join('')}</div>` : ''}<div class="linha nav2"><button class="bt sec" id="a" ${s.i ? '' : 'disabled'}>${ic('arrow-left')} Anterior</button><button class="bt" id="p">${ult ? (s.sim ? 'Entregar' : 'Ver resultado') : 'Próxima'} ${ic('arrow-right')}</button></div></div>`;
      const pb = $('#p'); if (!s.sim) pb.disabled = x.r === undefined;
      questao($('#qq'), x, { semFb: !!s.sim, fim: () => { if (s.sim) $(`[data-m="${s.i}"]`).classList.add('ok'); else { pb.disabled = false; pb.focus({ preventScroll: true }); } } });
      let cf = false;
      const entrega = b => { const f = s.l.filter(y => y.r === undefined).length; if (f && !cf) { cf = true; b.textContent = `Faltam ${f}. Entregar mesmo assim?`; return; } placar(); };
      $('#a').onclick = () => { s.i--; mostra(); }; pb.onclick = () => { if (!ult) { s.i++; mostra(); } else if (s.sim) entrega(pb); else placar(); };
      $('#sai').onclick = () => { if (s.sim) entrega($('#sai')); else if (s.l.some(y => y.r !== undefined)) { s.l = s.l.filter(y => y.r !== undefined); placar(); } else { sess = null; ir('#/questoes'); } };
      $$('[data-m]').forEach(b => b.onclick = () => { s.i = +b.dataset.m; mostra(); }); if (s.sim) relog();
    };
    const relog = () => { const e = $('#rl'), r = (s.fim - Date.now()) / 1000; if (e) e.textContent = hms(r); if (r <= 0 && !s.pronto) { toast('Tempo encerrado.'); placar(); } };
    const tira = teclas(teclaAlt); limpa = () => { clearInterval(rel); tira(); };
    if (s.pronto) placar(); else { if (s.sim) rel = setInterval(relog, 500); mostra(); }
  };
  const tabDisc = l => `<div class="rola"><table class="dt"><thead><tr><th scope="col">Disciplina</th><th scope="col">Acertos</th><th scope="col" class="gx">Aproveitamento</th></tr></thead><tbody>${l.map(([n, a, t]) => `<tr><th scope="row">${esc(n)}</th><td>${a} de ${t}</td><td class="gx"><div class="gf"><div class="tr"><i style="--w:${t ? a / t * 100 : 0}%"></i></div><b>${t ? Math.round(a / t * 100) : 0}%</b></div></td></tr>`).join('')}</tbody></table></div>`;

  // ---------- Treino FGV ----------
  // Os textos das questões ficam só nos cadernos em PDF da banca; aqui há localização, gabarito e comentário próprio.
  const FG = RFB.fgv, TOT = 10, MAPA = {};
  const reais = id => MAPA[id] ||= Object.entries(FG.temas[id] || {}).flatMap(([p, ns]) => ns.map(n => { const [g, pg, x, y] = FG.provas[p].q[n]; return { real: 1, k: p + ':' + n, t: por(id), p, n, g, pg, x, y }; }));
  const velho = x => !x.p.startsWith('cfp26');
  const CTN = 'O CTN mudou em 2026 (LC 236). Se a resposta depender de multa, suspensão, extinção ou prescrição, confira a aula do tema.';
  const MUDOU = { trib4: CTN, trib5: CTN, trib6: 'Em 2026 mudaram os prazos do processo fiscal, agora de 20 dias úteis (LC 227), e chegou o Código de Defesa do Contribuinte (LC 225). O gabarito é o da época.', leg1: 'O IR das pessoas físicas mudou com a Lei 15.270/2025.', leg2: 'O IR das pessoas físicas mudou com a Lei 15.270/2025.', leg5: 'PIS e Cofins dão lugar à CBS em 2027.', leg6: 'Questão feita com base na EC 132/2023, antes da LC 214/2025.', leg7: 'Questão feita com base na EC 132/2023, antes da LC 214/2025.', adu5: 'Na importação, PIS e Cofins dão lugar à CBS em 2027.', const2: 'A EC 138 e a EC 141 mudaram regras de servidores depois desta prova.' };
  const hojeT = () => { const h = iso(); return T.filter(t => S.ativ[t.id] === h || S.feito[t.id] === h); };
  const embT = x => S.fgv[x.k] ? (S.fgv[x.k].ok ? 2 : 1) : 0;
  const monta = (ids, tot = TOT) => {
    const per = Math.max(2, Math.ceil(tot / ids.length)), usa = new Set();
    const l = ids.map(id => {
      const t = por(id), ordem = (a, f) => a.map((x, i) => [f(x), i, x]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(z => z[2]);
      const R = ordem(reais(id).filter(x => !S.guarda || !x.p.startsWith('at23')), embT).filter(x => !usa.has(x.k)), Q = t.q.map((q, i) => ({ k: id + ':' + i, t, q })), st = x => S.q[x.k] ? (S.q[x.k].seg ? 2 : 1) : 0;
      const E = ordem(Q.filter(x => x.q[3]), st), C = ordem(emb(Q.filter(x => !x.q[3])), st), novas = R.filter(x => !S.fgv[x.k]).length;
      const nr = Math.min(R.length, per - Math.min(E.length, Math.max(per - Math.max(novas, 1), Math.round(per * .3))));
      const s = [...R.slice(0, nr), ...E.slice(0, per - nr)]; if (s.length < per) s.push(...R.slice(nr, nr + per - s.length)); if (s.length < per) s.push(...C.slice(0, per - s.length));
      s.forEach(x => usa.add(x.k)); return s;
    });
    const out = []; for (let i = 0; i < per; i++) l.forEach(s => s[i] && out.push(s[i])); const f = out.slice(0, Math.max(tot, ids.length));
    if (!WEB) return f; const pv = [...new Set(f.filter(x => x.real).map(x => x.p))]; // agrupa por caderno, para abrir menos abas
    return [...f.filter(x => x.real).sort((a, b) => pv.indexOf(a.p) - pv.indexOf(b.p) || a.n - b.n), ...f.filter(x => !x.real)];
  };
  const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  const cxHoje = () => {
    const ts = hojeT(), n = S.fdia[iso()] || 0;
    return `<section class="hj">${ic('target')}<div><h2>Treino FGV de hoje</h2><p>${ts.length ? `Você estudou: ${ts.map(t => esc(t.t)).join('; ')}.` : 'Estude um tema. No fim do dia, as questões da banca sobre ele aparecem aqui.'}${n ? ` ${plural(n, 'questão feita', 'questões feitas')} hoje.` : ''}</p></div>${ts.length ? `<a class="bt" href="#/fgv/hoje">${ic('play')} ${n ? 'Fazer mais' : 'Começar'}</a>` : `<a class="bt sec" href="#/fgv">Escolher tema</a>`}</section>`;
  };
  let sf = null;
  ROT.fgv = (a, b) => {
    if (a === 'guia') return guiaFgv();
    if (a === 'hoje') { const ids = hojeT().map(t => t.id), ch = 'hoje' + ids; if (!ids.length) return ir('#/fgv'); if (!sf || sf.ch !== ch || sf.pronto) sf = { ch, l: monta(ids), i: 0 }; return treinoFgv(); }
    if (a === 'tema' && por(b)) { const ch = 'tema' + b; if (!sf || sf.ch !== ch || sf.pronto) sf = { ch, l: monta([b]), i: 0 }; return treinoFgv(); }
    if (a === 'erros') { const l = errF(); if (!l.length) return ir('#/fgv'); if (!sf || sf.ch !== 'erros' || sf.pronto) sf = { ch: 'erros', l: emb(l).slice(0, TOT), i: 0 }; return treinoFgv(); }
    if (a === 'q' && b) { const x = T.flatMap(t => reais(t.id)).find(x => x.k === b); if (x) { sf = { ch: 'q' + b, l: [{ ...x }], i: 0 }; return treinoFgv(); } }
    const nq = Object.values(FG.provas).reduce((s, p) => s + Object.keys(p.q).length, 0), er = errF().length, ft = Object.keys(S.fgv).length;
    app.innerHTML = topo('Treino FGV', `${nq} questões reais, de ${Object.keys(FG.provas).length} cadernos da banca, separadas por tema. Onde há poucas, entram questões escritas no mesmo estilo.`) + cxHoje() + `<div class="duas caixas" style="margin-top:22px"><section class="caixa"><h2>Escolher um tema</h2><label>Tema<select id="ft">${Object.keys(D).map(k => `<optgroup label="${D[k].n}">${T.filter(t => t.d === k).map(t => `<option value="${t.id}">${esc(t.t)}</option>`).join('')}</optgroup>`).join('')}</select></label><p class="nota" id="fq"></p><button class="bt" id="fi">${ic('play')} Treinar</button></section>
      <section class="caixa"><h2>Erros nas questões reais</h2><p class="big">${er}</p><p>${er ? 'Sai daqui quando você acertar.' : ft ? 'Nenhum erro pendente.' : 'As questões reais que você errar aparecem aqui.'}</p><a class="bt ${er ? '' : 'off'}" ${er ? 'href="#/fgv/erros"' : 'aria-disabled="true"'}>${ic('rotate-ccw')} Refazer erros</a></section>
      <section class="caixa larga2"><h2>Como a FGV pergunta</h2><p>Os formatos, as pegadinhas e um roteiro para ler cada questão, com base na leitura das provas da banca.</p><a class="bt sec" href="#/fgv/guia">${ic('search')} Ver o guia</a></section></div>
      <div class="chks" style="margin-top:20px"><label><input type="checkbox" id="gu" ${S.guarda ? 'checked' : ''}><span>Guardar a prova de Analista de 2023 para o simulado de março. As questões dela deixam de aparecer no treino.</span></label></div>
      <h2>Cadernos usados</h2><div class="rola"><table class="dt"><thead><tr><th>Prova</th><th>Questões aproveitadas</th></tr></thead><tbody>${Object.entries(FG.provas).map(([k, p]) => `<tr><th scope="row"><a href="${cad(k)}" target="_blank" rel="noopener">${esc(p.n)}</a>${p.prel ? ' <span class="selo">gabarito preliminar</span>' : ''}</th><td>${Object.keys(p.q).length}</td></tr>`).join('')}</tbody></table></div>`;
    const c = () => { const id = $('#ft').value, n = reais(id).length, f = reais(id).filter(x => S.fgv[x.k]).length, e = por(id).q.filter(q => q[3]).length; $('#fq').textContent = `${plural(n, 'questão real', 'questões reais')}, ${f} já ${f === 1 ? 'feita' : 'feitas'}${e ? `, mais ${e} no estilo da banca` : ''}.`; };
    const at = hojeT()[0] || T.filter(t => !S.feito[t.id]).sort((a, b) => a.w - b.w)[0]; if (at) $('#ft').value = at.id; $('#ft').onchange = c; c(); $('#gu').onchange = e => { S.guarda = e.target.checked; sf = null; salva(); }; $('#fi').onclick = () => ir('#/fgv/tema/' + $('#ft').value);
  };
  const errF = () => { const v = new Set(); return T.flatMap(t => reais(t.id)).filter(x => S.fgv[x.k] && !S.fgv[x.k].ok && !v.has(x.k) && v.add(x.k)).map(x => ({ ...x })); };
  function treinoFgv() {
    const s = sf; s.l = s.l.map(x => x.real && !x.c ? { ...x, c: 1 } : x);
    const cab = x => `<div class="linha"><a class="volta" href="#/fgv">${ic('x')} Sair</a><span>${s.i + 1} de ${s.l.length}</span></div>${barra((s.i + (x.fim ? 1 : 0)) / s.l.length * 100, 'Progresso do treino')}`;
    const prox = () => { if (s.i < s.l.length - 1) { s.i++; mostra(); } else fim(); };
    const btP = () => `${s.i === s.l.length - 1 ? 'Ver resultado' : 'Próxima'} ${ic('arrow-right')}`;
    const conta = () => { S.fdia[iso()] = (S.fdia[iso()] || 0) + 1; };
    const mostra = () => {
      const x = s.l[s.i]; app.style.setProperty('--c', D[x.t.d].cor); scrollTo(0, 0);
      if (!x.real) {
        app.className = ''; app.innerHTML = `<div class="sess">${cab(x)}<div id="qq"></div><div class="linha nav2"><button class="bt txt" id="pu">Pular</button><button class="bt" id="px" ${x.fim ? '' : 'disabled'}>${btP()}</button></div></div>`;
        questao($('#qq'), x, { fim: ok => { x.fim = 1; x.ok = ok; $('#pu').hidden = true; conta(); salva(); $('#px').disabled = false; $('#px').focus({ preventScroll: true }); } });
        $('#pu').hidden = !!x.fim; $('#px').onclick = $('#pu').onclick = prox; return;
      }
      const P = FG.provas[x.p]; let pg = x.pg;
      app.className = 'cheia';
      app.innerHTML = `<div class="pv ${WEB ? 'so' : ''}"><div class="pdf"></div><section class="cartao fq">${cab(x)}<p class="qt">${esc(D[x.t.d].c)}: ${esc(x.t.t)}</p><h1>Questão ${x.n}</h1><p class="qt">${esc(P.n)}, página ${x.pg} do PDF</p>
        ${WEB ? `<a class="bt abre" href="${cad(x.p)}#page=${x.pg}" target="_blank" rel="noopener">${ic('external-link')} Abrir a questão no site da FGV</a><p class="nota">Procure a questão ${x.n} na página ${x.pg}. No celular e no tablet, o caderno pode abrir na primeira página. Depois volte aqui e marque a resposta.</p>` : ''}<div class="linha pgs" ${WEB ? 'hidden' : ''}><button class="bt sec" id="pa" aria-label="Página anterior">${ic('arrow-left')}</button><button class="bt sec" id="pq">Ir à questão</button><button class="bt sec" id="pp" aria-label="Página seguinte">${ic('arrow-right')}</button><a href="${P.arq}#page=${x.pg}" target="_blank">Outra aba</a></div>
        ${'port ing'.includes(x.t.d) ? '<p class="nota">O texto-base pode estar na coluna ou na página anterior.</p>' : ''}
        <div class="ltr" role="group" aria-label="Sua resposta">${[...LET].map(l => `<button data-l="${l}" aria-pressed="false">${l}</button>`).join('')}</div><button class="bt" id="cf" disabled>Conferir</button><div class="fb" aria-live="polite"></div><div class="linha nav2"><button class="bt txt" id="pu">Pular</button><button class="bt" id="px" hidden>${btP()}</button></div></section></div>`;
      const abre = foco => { if (WEB) return; const f = document.createElement('iframe'); f.title = `${P.n}, página ${pg}`; f.src = `${P.arq}#page=${pg}&navpanes=0&${foco && x.y ? `zoom=${ZF()},${Math.max(0, Math.round((x.x - 10) * 4 / 3))},${Math.max(0, Math.round((x.y - 12) * 4 / 3))}` : 'view=FitH'}`; $('.pdf').replaceChildren(f); };
      abre(true); $('#pa').onclick = () => { if (pg > 1) { pg--; abre(); } }; $('#pp').onclick = () => { pg++; abre(); }; $('#pq').onclick = () => { pg = x.pg; abre(true); };
      const bs = $$('[data-l]');
      const fecha = () => {
        bs.forEach(b => { b.disabled = true; b.className = b.dataset.l === x.g ? 'certa' : b.dataset.l === x.r ? 'errada' : ''; }); $('#cf').hidden = $('#pu').hidden = true; $('#px').hidden = false;
        const ok = x.r === x.g, c = RFB.fgvc[x.p]?.[x.n], av = [velho(x) && MUDOU[x.t.id], P.prel && 'O gabarito desta prova ainda é o preliminar e pode mudar.'].filter(Boolean);
        $('.fb').innerHTML = `<div class="${ok ? 'bom' : 'ruim'}">${ic(ok ? 'circle-check' : 'x')}<div><b>${ok ? 'Isso mesmo.' : `Ainda não. O gabarito é ${x.g}.`}</b>${c ? `<p>${esc(c)}</p>` : ok ? '' : `<p>Volte à questão e ache a palavra que torna a letra ${x.r} errada. Depois confira na aula.</p>`}</div></div>${av.map(m => `<p class="nota">${ic('circle-alert')} ${esc(m)}</p>`).join('')}<p class="nota"><a href="#/tema/${x.t.id}">Rever a aula</a></p>`;
      };
      bs.forEach(b => b.onclick = () => { x.r = b.dataset.l; bs.forEach(c => { c.classList.toggle('sel', c === b); c.setAttribute('aria-pressed', c === b); }); $('#cf').disabled = false; });
      $('#cf').onclick = () => { x.fim = 1; x.ok = x.r === x.g; const o = S.fgv[x.k] || { n: 0 }; S.fgv[x.k] = { n: o.n + 1, ok: +x.ok, d: iso(), t: x.t.id }; conta(); mexeu(); fecha(); $('#px').focus({ preventScroll: true }); };
      $('#px').onclick = $('#pu').onclick = prox; if (x.fim) fecha();
    };
    const fim = () => {
      s.pronto = 1; const f = s.l.filter(x => x.fim), ac = f.filter(x => x.ok).length, g = {}; f.forEach(x => { const y = g[x.t.id] ||= [0, 0]; y[1]++; if (x.ok) y[0]++; });
      app.className = ''; scrollTo(0, 0);
      app.innerHTML = `<div class="fim"><span class="bola">${ic('trophy')}</span><h2>${f.length ? `${ac} de ${f.length} certas` : 'Nenhuma questão respondida'}</h2><p>${!f.length ? 'Quando quiser, recomece o treino.' : ac / f.length >= .7 ? 'Bom ritmo. Amanhã o tema volta nos flashcards.' : 'Ainda não é nota de prova, e é para isso que serve o treino. Reveja as aulas marcadas abaixo.'}</p><div class="linha"><a class="bt" href="#/inicio">Encerrar o dia</a>${s.ch.startsWith('q') ? '' : `<button class="bt sec" id="mz">${ic('plus')} Mais questões</button>`}</div></div>${f.length ? `<div class="rola"><table class="dt"><thead><tr><th>Tema</th><th>Acertos</th><th></th></tr></thead><tbody>${Object.entries(g).map(([id, y]) => `<tr><th scope="row">${esc(por(id).t)}</th><td>${y[0]} de ${y[1]}</td><td>${y[0] < y[1] ? `<a href="#/tema/${id}">Rever aula</a>` : ic('check')}</td></tr>`).join('')}</tbody></table></div>` : ''}`;
      const m = $('#mz'); if (m) m.onclick = vai;
    };
    limpa = teclas(e => { const x = s.l[s.i]; if (s.pronto) return; if (!x.real) return teclaAlt(e); const b = e.key.length === 1 && $$('[data-l]').find(b => b.dataset.l === e.key.toUpperCase()); if (b) b.click(); else if (e.key === 'Enter' && !e.target.closest('button,a') && !x.fim) $('#cf').click(); });
    mostra();
  }
  const ZF = () => Math.round(Math.min(220, Math.max(100, ($('.pdf').clientWidth - 40) / 285 / 96 * 72 * 100)));
  const guiaFgv = () => {
    const G = RFB.estilo, lk = (r, i) => { const [p, n] = r.split(':'); return FG.provas[p].q[n] ? `<a href="#/fgv/q/${r}">Ver exemplo real: questão ${n}</a>` : ''; };
    app.innerHTML = `<a class="volta" href="#/fgv">${ic('arrow-left')} Treino FGV</a>` + topo('Como a FGV pergunta', 'Resumo da leitura das provas da banca, com medidas feitas nos cadernos de 2023 da Receita. Os números são aproximados.') + `<div class="medidas">${G.num.map(n => `<div><b>${n[0]}</b><span>${n[1]}</span></div>`).join('')}</div><h2>Formatos que mais aparecem</h2><div class="lista">${G.tab.map(t => `<article class="nov"><h3>${t[0]}</h3><p>${t[1]}</p><p><b>O que fazer:</b> ${t[2]}</p><p>${lk(t[3])}</p></article>`).join('')}</div><h2>Como a alternativa errada é feita</h2><div class="rola"><table><tbody>${G.iscas.map(t => `<tr><th scope="row">${t[0]}</th><td>${t[1]}</td></tr>`).join('')}</tbody></table></div><h2>Roteiro para cada questão</h2><ol class="rot">${G.roteiro.map(t => `<li>${t}</li>`).join('')}</ol><p><a class="bt" href="#/fgv">${ic('target')} Treinar agora</a></p>`;
  };

  // ---------- Provas oficiais ----------
  ROT.provas = () => {
    app.innerHTML = topo('Prova oficial de 2023', 'Mesmo cargo e mesma banca. Você lê o caderno original em PDF e marca as respostas no cartão.') + `<div class="duas caixas">${RFB.provas.map(p => { const s = S.provas[p.id]; return `<section class="caixa"><h2>${p.n.split('· ')[1]}</h2><p>${p.p.map(x => x[0]).join(', ')}.</p><p class="nota">70 questões${p.g.includes('*') ? `, ${p.g.split('*').length - 1} anuladas` : ''}. Gabarito definitivo, tipo 1.</p>${s?.fim ? `<p class="big">${acertos(p, s)}<small> de 70</small></p>` : ''}<a class="bt" href="#/prova/${p.id}">${ic(s?.fim ? 'eye' : 'play')} ${s?.fim ? 'Ver resultado' : s && Object.keys(s.r).length ? 'Continuar' : 'Começar'}</a></section>`; }).join('')}</div>
      <aside class="alerta">${ic('circle-alert')}<div><b>A lei mudou depois desta prova</b><p>O gabarito é o de 2023. Em Tributário, Legislação Tributária, Aduaneira, Constitucional e Administrativo, algumas respostas podem não valer mais para 2027. Use a prova para treinar o estilo e o ritmo, e confira o tema no guia. Contabilidade era cobrada de manhã; em 2027 será à tarde, com peso 2.</p></div></aside><p>A questão discursiva está na página 18 do caderno da tarde. Escreva à mão, em até 30 linhas.</p><p><a href="${WEB ? RFB.fgvsite + 'gabarito-definitivo-rfb_analista-_0.pdf' : 'provas/gabarito-definitivo-2023.pdf'}" target="_blank">Abrir o gabarito definitivo da FGV ${ic('external-link')}</a></p>`;
  };
  const acertos = (p, s, a = 1, z = 70) => { let n = 0; for (let i = a; i <= z; i++) if (p.g[i - 1] === '*' || s.r[i] === p.g[i - 1]) n++; return n; };
  ROT.prova = id => {
    const p = RFB.provas.find(x => x.id === id); if (!p) return ROT.provas();
    app.className = 'cheia'; const s = S.provas[id] ||= { r: {}, seg: 0 };
    const arq = cad(id === 'm23' ? 'at23-m' : 'at23-t');
    app.innerHTML = `<div class="pv ${WEB ? 'so' : ''}"><div class="pdf">${WEB ? '' : `<iframe src="${p.arq}#view=FitH&navpanes=0" title="Caderno de prova: ${p.n}"></iframe>`}</div><section class="cartao"><div class="linha"><a class="volta" href="#/provas">${ic('arrow-left')} Provas</a><a href="${arq}" target="_blank" rel="noopener">${WEB ? 'Abrir o caderno' : 'Abrir em outra aba'} ${ic('external-link')}</a></div><h1>${p.n}</h1><div class="linha rel"><b id="tp" role="timer"></b><button class="bt sec" id="tb"></button></div><div id="rs"></div><div id="ct"></div><button class="bt" id="cr"></button></section></div>`;
    let rel, on = false, ini, cf = false;
    const agora = () => s.seg + (on ? (Date.now() - ini) / 1000 : 0), mt = () => { const e = $('#tp'); if (e) e.textContent = hms(agora()); };
    const para = () => { if (on) { s.seg = agora(); on = false; clearInterval(rel); salva(); } };
    const bt = () => { $('#tb').innerHTML = ic(on ? 'pause' : 'play') + (on ? ' Pausar' : ' Iniciar tempo'); $('#tb').hidden = !!s.fim; mt(); };
    $('#tb').onclick = () => { if (on) para(); else { ini = Date.now(); on = true; let k = 0; rel = setInterval(() => { mt(); if (++k % 15 === 0) { s.seg = agora(); ini = Date.now(); salva(); } }, 1000); } bt(); };
    const cart = () => {
      $('#ct').innerHTML = p.p.map(([n, a, z]) => `<fieldset><legend>${n}<small>${a} a ${z}</small></legend>${Array.from({ length: z - a + 1 }, (_, j) => { const q = a + j, g = p.g[q - 1], r = s.r[q]; return `<div class="lq" role="group" aria-label="Questão ${q}"><b>${q}</b>${[...LET].map(l => `<button data-q="${q}" data-l="${l}" aria-label="Questão ${q}, letra ${l}" aria-pressed="${r === l}" ${s.fim ? 'disabled' : ''} class="${r === l ? 'sel' : ''} ${s.fim ? (g === l ? 'certa' : r === l && g !== '*' ? 'errada' : '') : ''}">${l}</button>`).join('')}${s.fim ? `<span class="st">${g === '*' ? 'Anulada' : r === g ? ic('check') : r ? ic('x') : 'Em branco'}</span>` : ''}</div>`; }).join('')}</fieldset>`).join('');
      $$('[data-q]').forEach(b => b.onclick = () => { const q = b.dataset.q, l = b.dataset.l; if (s.r[q] === l) delete s.r[q]; else s.r[q] = l; $$(`[data-q="${q}"]`).forEach(c => { const m = s.r[q] === c.dataset.l; c.classList.toggle('sel', m); c.setAttribute('aria-pressed', m); }); cf = false; mexeuProva(); });
      const n = acertos(p, s); $('#rs').innerHTML = s.fim ? `<div class="res-p"><p class="big">${n}<small> de 70 (${Math.round(n / 70 * 100)}%)</small></p><p>Questões anuladas contam como certas.</p></div>${tabDisc(p.p.map(([nm, a, z]) => [nm, acertos(p, s, a, z), z - a + 1]))}` : '';
      mexeuProva();
    };
    const mexeuProva = () => { const n = Object.keys(s.r).length; $('#cr').textContent = s.fim ? (cf ? 'Apagar as respostas e refazer?' : 'Refazer a prova') : cf ? `Faltam ${70 - n}. Corrigir mesmo assim?` : `Corrigir (${n} de 70 marcadas)`; salva(); };
    $('#cr').onclick = () => { if (s.fim) { if (!cf) { cf = true; return mexeuProva(); } s.r = {}; s.seg = 0; delete s.fim; cf = false; cart(); bt(); return; } if (Object.keys(s.r).length < 70 && !cf) { cf = true; return mexeuProva(); } para(); cf = false; s.fim = iso(); mexeu(); cart(); bt(); $('.cartao').scrollTop = 0; scrollTo(0, 0); };
    limpa = para; cart(); bt();
  };
  addEventListener('beforeunload', () => { if (limpa) limpa(); });

  // ---------- Desempenho ----------
  ROT.desempenho = () => {
    const g = {}; Object.keys(D).forEach(k => g[k] = [0, 0]); Object.entries(S.q).forEach(([k, r]) => { const t = por(k.split(':')[0]); if (t) { g[t.d][0] += r.ok; g[t.d][1] += r.n; } });
    const mod = e => { const ks = Object.keys(D).filter(k => !!D[k].esp === e), pr = ks.filter(k => g[k][1] >= 5); return { ks, pr, pts: pr.reduce((a, k) => a + g[k][0] / g[k][1] * D[k].q * D[k].peso, 0) }; }, b = mod(false), e = mod(true);
    const cx = (m, n, tot, min) => `<section class="caixa"><h2>${n}</h2>${m.pr.length === m.ks.length ? `<p class="big">${num(m.pts, 0)}<small> de ${tot} pontos</small></p><p>${m.pts >= min ? ic('circle-check') + ' Acima' : ic('circle-alert') + ' Abaixo'} do mínimo de ${min}.</p>` : `<p>Responda ao menos 5 questões de cada disciplina para ver a projeção.</p><p class="nota">${m.pr.length} de ${m.ks.length} disciplinas prontas.</p>`}</section>`;
    const l = Object.keys(D).filter(k => g[k][1]).map(k => [D[k].n, ...g[k]]).sort((x, y) => x[1] / x[2] - y[1] / y[2]);
    const gf = {}; Object.values(S.fgv).forEach(x => { const t = por(x.t); if (t) { const y = gf[t.d] ||= [0, 0]; y[1]++; y[0] += x.ok; } }); const lf = Object.entries(gf).map(([k, y]) => [D[k].n, ...y]).sort((x, y) => x[1] / x[2] - y[1] / y[2]);
    const h = Array.from({ length: 28 }, (_, i) => mais(iso(), i - 27)), nv = n => !n ? 0 : n < 10 ? 1 : n < 30 ? 2 : 3;
    app.innerHTML = topo('Desempenho', 'Para não ser eliminado: 30 pontos nas básicas, 40 acertos nas específicas (80 pontos), nenhuma disciplina zerada e 15 na discursiva.') + `<div class="duas caixas">${cx(b, 'Projeção das básicas', 60, 30)}${cx(e, 'Projeção das específicas', 160, 80)}</div><p class="nota">Projeção simples, com base nas questões deste app. Refazer questões já vistas infla o resultado.</p>
      <h2>Por disciplina, da mais fraca à mais forte</h2>${l.length ? tabDisc(l) : '<p>Responda algumas questões para ver onde focar.</p>'}
      ${lf.length ? `<h2>Só nas questões reais da FGV</h2>${tabDisc(lf)}<p class="nota">Vale a última resposta de cada questão. É o seu termômetro mais fiel.</p>` : ''}
      <h2>Últimos 28 dias</h2><div class="cal" role="img" aria-label="Atividade nos últimos 28 dias">${h.map(d => `<i class="n${nv(S.dias[d])}" title="${dm(d)}: ${S.dias[d] || 0} atividades"></i>`).join('')}</div><p class="nota">Cada quadrado é um dia. Quanto mais escuro, mais atividades.</p>
      ${S.sims.length ? `<h2>Simulados</h2><div class="rola"><table class="dt"><thead><tr><th>Data</th><th>Módulo</th><th>Acertos</th></tr></thead><tbody>${[...S.sims].reverse().slice(0, 12).map(s => `<tr><td>${dm(s.d)}</td><td>${s.m === 'manha' ? 'Básicas' : 'Específicas'}</td><td>${s.a} de ${s.n}</td></tr>`).join('')}</tbody></table></div>` : ''}
      <h2>Cópia do progresso</h2>${WEB ? `<p class="sy">${sy}</p><p>Já estudou em outra versão? Baixe a cópia lá e restaure aqui. Baixe uma cópia daqui de vez em quando.</p>` : '<p>O progresso fica só neste navegador. Baixe uma cópia de vez em quando, ou para levar a outro computador.</p>'}<div class="linha esq"><button class="bt sec" id="bx">${ic('download')} Baixar cópia</button><button class="bt sec" id="bu">${ic('upload')} Restaurar cópia</button><input type="file" id="ar" accept=".json" hidden></div>
      <h2>Versão on-line</h2><p>Quando a internet voltar, copie o progresso daqui e cole na versão on-line, em Desempenho. Para trazer o da conta para cá, faça o caminho inverso.</p><div class="linha esq"><button class="bt sec" id="cpp">Copiar meu progresso</button></div><p><label for="cola">Cole aqui o progresso copiado da outra versão. Nada do que já está aqui é apagado.</label></p><textarea id="cola" rows="3" autocomplete="off" spellcheck="false" style="width:100%;font-size:16px;padding:10px;border:1px solid var(--ln);border-radius:10px;background:var(--sup);color:var(--tx)"></textarea><div class="linha esq"><button class="bt" id="jt">Juntar progresso</button></div>`;
    $('#bx').onclick = async () => { const arqv = new File([JSON.stringify(S)], `progresso-rfb-${iso()}.json`, { type: 'application/json' }); if (navigator.maxTouchPoints && navigator.canShare?.({ files: [arqv] })) { try { await navigator.share({ files: [arqv] }); return; } catch (e) { if (e.name === 'AbortError') return; } } const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = `progresso-rfb-${iso()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2e3); };
    $('#cpp').onclick = async () => { if (await copiaProg()) toast('Progresso copiado. Agora cole na outra versão.'); };
    $('#jt').onclick = () => { try { const n = JSON.parse($('#cola').value); if (!n || !n.q || typeof n.q !== 'object' || !n.feito || typeof n.feito !== 'object') throw 0; uniao(n); toast('Progresso juntado.'); vai(); } catch { toast('O texto colado não é um progresso completo. Copie de novo e cole aqui.'); } };
    $('#bu').onclick = () => $('#ar').click();
    $('#ar').onchange = async ev => { try { const n = JSON.parse(await ev.target.files[0].text()); if (!n || typeof n.q !== 'object' || typeof n.feito !== 'object') throw 0; S = { ...VAZIO, ...n }; salva(); aplicaTema(); toast('Progresso restaurado.'); vai(); } catch { toast('Este arquivo não é uma cópia do progresso. Nada foi alterado.'); } };
  };

  // ---------- Leis novas ----------
  const NOV = [
    ['CBS e Imposto Seletivo adiados', 'A cobrança passou para 1º/03/2027 por decisão individual no STF, em 21/12/2026. PIS, Cofins e IPI seguem até 28/02. Falta o Plenário confirmar.', 'leg7', 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm', 'LC 214/2025'],
    ['CTN reformado', 'Teto para multas, denúncia espontânea sem multa de mora, arbitragem e mediação tributária, novas causas de suspensão e de interrupção da prescrição.', 'trib4 trib5', 'https://www.planalto.gov.br/ccivil_03/LEIS/LCP/lcp236.htm', 'LC 236/2026'],
    ['Código de Defesa do Contribuinte', 'Direitos, deveres, devedor contumaz e programas Confia, Sintonia e OEA.', 'trib6', 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp225.htm', 'LC 225/2026'],
    ['Processo fiscal em dias úteis', 'Impugnação e recurso voluntário em 20 dias úteis. Também mudou regras da importação por conta e ordem e do AFRMM.', 'trib6', 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp227.htm', 'LC 227/2026'],
    ['Imposto de renda', 'Isenção efetiva até R$ 5 mil por mês, dividendos com 10% na fonte acima de R$ 50 mil e tributação mínima para rendas altas.', 'leg1', 'https://planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm', 'Lei 15.270/2025'],
    ['Constituição', 'EC 138: professor acumula com qualquer cargo. EC 141: jornada de 40 horas. EC 142: segurança pública. EC 143: transparência e regras fiscais.', 'const1 const2 const3 const4', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', 'Constituição Federal'],
    ['IA na Receita Federal', 'A decisão é sempre do agente público; só ferramentas autorizadas; cuidado com dados sigilosos. Resumo feito a partir de notícias: leia o texto oficial antes da prova.', 'dados3', 'https://okai.com.br/documento/2026-02-05/portaria-rfb-n%C2%BA-647-de-5-de-fevereiro-de-2026', 'Portaria RFB 647/2026'],
    ['Remessas de até US$ 50', 'Alíquota zero do Imposto de Importação para pessoa física no Remessa Conforme. O ICMS continua.', 'adu8', '', '']
  ];
  ROT.novidades = () => { app.innerHTML = topo('Leis novas que podem cair', 'Situação em 24/12/2026. Apostilas antigas não trazem estes pontos.') + `<div class="lista">${NOV.map(n => `<article class="nov"><h2>${n[0]}</h2><p>${n[1]}</p><p>${n[2].split(" ").map(i => `<a href="#/tema/${i}">${esc(por(i).t)}</a>`).join("")}${n[3] ? `<a href="${n[3]}" target="_blank" rel="noopener">${n[4]} ${ic('external-link')}</a>` : ''}</p></article>`).join('')}</div><aside class="alerta">${ic('calendar-days')}<div><b>Confira de novo em março</b><p>Tabela do INSS de 2027, início da CBS, conversão da MP 1.399/2026 e eventuais retificações do edital.</p></div><a href="https://conhecimento.fgv.br/concursos/rfb26" target="_blank" rel="noopener">Página do concurso</a></aside>`; };

  history.scrollRestoration = 'manual';
  aplicaTema(); montaNav(); addEventListener('hashchange', vai); vai(); conecta();

  // ---------- Versão offline: aviso para enviar o progresso quando a internet volta ----------
  const ENV = CH + 'env', CONTA = 'https://claude.ai/artifact/Bnev3k1FwiYqGvajzWe59A#desempenho';
  const avisa = () => {
    document.getElementById('env')?.remove();
    let ult = null; try { ult = localStorage.getItem(ENV); } catch { }
    if (!navigator.onLine || !Object.keys(S.dias).length || ult === JSON.stringify(limpo())) return;
    const e = document.createElement('div'); e.id = 'env'; e.setAttribute('role', 'status');
    e.innerHTML = `<p><b>Você está com internet.</b> Envie o progresso deste aparelho: toque no botão, cole em Desempenho e toque em Juntar progresso.</p><div class="linha esq"><button class="bt" id="ev">Enviar para a conta</button><button class="bt sec" id="en">Agora não</button></div>`;
    document.body.append(e);
    document.getElementById('en').onclick = () => e.remove();
    document.getElementById('ev').onclick = async () => {
      if (!await copiaProg()) return;
      try { localStorage.setItem(ENV, JSON.stringify(limpo())); } catch { }
      e.innerHTML = `<p><b>Progresso copiado.</b> Abra a versão on-line, vá em Desempenho, cole e toque em Juntar progresso.</p><div class="linha esq"><a class="bt" href="${CONTA}" target="_blank" rel="noopener">Abrir a versão on-line</a><button class="bt sec" id="en">Fechar</button></div>`;
      document.getElementById('en').onclick = () => e.remove();
    };
  };
  addEventListener('online', avisa); addEventListener('offline', avisa); avisa();
})();
