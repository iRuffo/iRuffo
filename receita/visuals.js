// Esquemas ilustrados e interativos. Cada função monta um bloco dentro de "el".
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const inl = s => esc(s).replace(/\*\*\*(.+?)\*\*\*/g, '<b><i>$1</i></b>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(\S[^*]*?)\*/g, '<i>$1</i>');
  const md = t => {
    let h = '', ul = false;
    t.split('\n').forEach(l => {
      l = l.trim(); if (!l) return;
      if (l.startsWith('- ')) { if (!ul) { h += '<ul>'; ul = true; } h += '<li>' + inl(l.slice(2)) + '</li>'; }
      else { if (ul) { h += '</ul>'; ul = false; } h += '<p>' + inl(l) + '</p>'; }
    });
    return h + (ul ? '</ul>' : '');
  };
  const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[n] || ''}</svg>`;
  const brl = (v, d = 2) => 'R$ ' + (Math.abs(v) < 0.005 ? 0 : v).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const num = (v, d = 2) => v.toLocaleString('pt-BR', { maximumFractionDigits: d });
  const $$ = (el, s) => [...el.querySelectorAll(s)];

  const K = {};

  K.flow = (el, v) => {
    el.innerHTML = `<div class="flow" role="tablist">${v.n.map((n, i) => `<button class="no" role="tab" data-i="${i}"><span class="bola">${ic(n[0])}</span><span class="rot">${esc(n[1])}</span></button>`).join('')}</div>
      <div class="flowtxt" aria-live="polite"></div><div class="linha"><button class="bt sec" data-p>${ic('arrow-left')} Anterior</button><button class="bt" data-n>Próxima etapa ${ic('arrow-right')}</button></div>`;
    let i = 0; const nos = $$(el, '.no'), tx = el.querySelector('.flowtxt');
    const ir = k => {
      i = k; nos.forEach((b, j) => { b.classList.toggle('on', j === i); b.classList.toggle('feito', j < i); b.setAttribute('aria-selected', j === i); });
      tx.innerHTML = `<b>${esc(v.n[i][1])}</b><p>${esc(v.n[i][2])}</p>`;
      el.querySelector('[data-p]').disabled = i === 0; el.querySelector('[data-n]').disabled = i === v.n.length - 1;
    };
    nos.forEach((b, j) => b.onclick = () => ir(j));
    el.querySelector('[data-p]').onclick = () => ir(i - 1); el.querySelector('[data-n]').onclick = () => ir(i + 1); ir(0);
  };

  K.tree = (el, v) => {
    el.innerHTML = `<div class="arv"><div class="raiz">${esc(v.root)}</div><div class="ramos">${v.n.map(n => `<div class="ramo"><span class="bola">${ic(n[0])}</span><b>${esc(n[1])}</b>${n[2].map(x => `<span>${esc(x)}</span>`).join('')}</div>`).join('')}</div></div>`;
  };

  K.sort = (el, v) => {
    let ordem, k, ac;
    const ini = () => { ordem = v.i.map((_, i) => i).sort(() => Math.random() - .5); k = 0; ac = 0; el.innerHTML = `<div class="sortq" aria-live="polite"></div><div class="baldes">${v.b.map((b, i) => `<button class="balde" data-b="${i}"><b>${esc(b)}</b><span class="itens"></span></button>`).join('')}</div>`; $$(el, '.balde').forEach(b => b.onclick = () => joga(b)); mostra(); };
    const mostra = () => {
      const q = el.querySelector('.sortq');
      if (k < ordem.length) q.innerHTML = `<small>${k + 1} de ${ordem.length}</small><span class="ficha">${esc(v.i[ordem[k]][0])}</span>`;
      else { q.innerHTML = `<span class="ficha fim">${ac} de ${ordem.length} de primeira</span><button class="bt sec">${ic('rotate-ccw')} Jogar de novo</button>`; q.querySelector('button').onclick = ini; }
    };
    const joga = b => {
      if (k >= ordem.length) return;
      const [t, certo] = v.i[ordem[k]], ok = +b.dataset.b === certo; if (ok) ac++;
      const alvo = el.querySelector(`[data-b="${certo}"]`);
      alvo.querySelector('.itens').insertAdjacentHTML('beforeend', `<i class="${ok ? 'ok' : 'no-ok'}">${ic(ok ? 'check' : 'x')}${esc(t)}</i>`);
      b.classList.add(ok ? 'pulsa' : 'treme'); setTimeout(() => b.classList.remove('pulsa', 'treme'), 420); k++; mostra();
    };
    ini();
  };

  K.cmp = (el, v) => {
    el.innerHTML = `<div class="rola"><table><thead><tr>${v.h.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${v.r.map(r => `<tr>${r.map((c, j) => j ? `<td data-c>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div><button class="bt sec" data-t>${ic('eye-off')} Testar minha memória</button>`;
    const bt = el.querySelector('[data-t]'); let on = false;
    const cel = $$(el, '[data-c]');
    bt.onclick = () => { on = !on; cel.forEach(c => { c.classList.toggle('cob', on); c.tabIndex = on ? 0 : -1; }); bt.innerHTML = on ? ic('eye') + ' Mostrar tudo' : ic('eye-off') + ' Testar minha memória'; };
    cel.forEach(c => { c.onclick = () => c.classList.remove('cob'); c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.classList.remove('cob'); } }; });
  };

  K.bars = (el, v) => {
    const m = Math.max(...v.n.map(n => n[1])) || 1;
    el.innerHTML = `<div class="barras">${v.n.map(n => `<div class="ln" title="${esc(n[0])}: ${esc(n[2])}"><span>${esc(n[0])}</span><div class="tr"><i style="--w:${n[1] / m * 100}%"></i></div><b>${esc(n[2])}</b></div>`).join('')}</div>`;
  };

  K.tl = (el, v) => {
    el.innerHTML = `<ol class="tl">${v.n.map(n => `<li><time>${esc(n[0])}</time><b>${esc(n[1])}</b><span>${esc(n[2])}</span></li>`).join('')}</ol>`;
  };

  // ---------- Simuladores ----------
  const campo = (id, rot, val, extra = '') => `<label>${rot}<input type="number" inputmode="decimal" data-f="${id}" value="${val}" min="0" ${extra}></label>`;
  const sel = (id, rot, ops) => `<label>${rot}<select data-f="${id}">${ops.map(o => `<option value="${o[0]}">${o[1]}</option>`).join('')}</select></label>`;
  const sim = (el, tit, form, calc, nota) => {
    el.innerHTML = `<div class="sim"><div class="form">${form}</div><div class="res" aria-live="polite"></div></div>${nota ? `<p class="nota">${nota}</p>` : ''}`;
    const f = () => { const g = {}; $$(el, '[data-f]').forEach(i => g[i.dataset.f] = i.type === 'number' ? Math.max(0, +i.value || 0) : i.value); el.querySelector('.res').innerHTML = calc(g); };
    $$(el, '[data-f]').forEach(i => i.oninput = f); f(); return tit;
  };
  const lin = (a, b, f = '') => `<div class="rl ${f}"><span>${a}</span><b>${b}</b></div>`;
  const C = {
    inss: ['Simulador: contribuição do empregado', el => sim(el, '', campo('s', 'Salário mensal (R$)', 5000, 'step="100"'), g => {
      const fx = [[1621, .075], [2902.84, .09], [4354.27, .12], [8475.55, .14]]; let a = 0, t = 0, h = '';
      fx.forEach(([l, q], i) => { const b = Math.max(0, Math.min(g.s, l) - a); t += b * q; h += lin(`Faixa ${i + 1}: ${brl(b)} × ${num(q * 100, 1)}%`, brl(b * q)); a = l; });
      return h + lin('Total descontado', brl(t), 'tot') + lin('Alíquota efetiva', g.s ? num(t / g.s * 100) + '%' : '—');
    }, 'Tabela de 2026. Acima de R$ 8.475,55 o desconto não aumenta. Os valores de 2027 ainda não saíram.')],
    irpj: ['Simulador: lucro presumido no trimestre', el => sim(el, '', campo('r', 'Receita bruta do trimestre (R$)', 1000000, 'step="10000"') + sel('a', 'Atividade', [['c', 'Comércio ou indústria'], ['s', 'Serviços em geral']]), g => {
      const p = g.a === 'c' ? .08 : .32, pc = g.a === 'c' ? .12 : .32, b = g.r * p, ad = Math.max(0, b - 60000) * .1, cs = g.r * pc * .09;
      return lin(`Base do IRPJ (${p * 100}%)`, brl(b)) + lin('IRPJ de 15%', brl(b * .15)) + lin('Adicional de 10% sobre o que passa de R$ 60 mil', brl(ad)) + lin(`CSLL: ${pc * 100}% × 9%`, brl(cs)) + lin('Total', brl(b * .15 + ad + cs), 'tot');
    }, 'Não inclui o acréscimo da LC 224/2025 sobre a receita anual acima de R$ 5 milhões.')],
    cbs: ['Simulador: CBS por fora, com crédito', el => sim(el, '', campo('v', 'Preço da venda sem tributo (R$)', 1000) + campo('c', 'Compras com crédito (R$)', 600) + campo('a', 'Alíquota (%)', 10.4, 'step="0.1"'), g => {
      const d = g.v * g.a / 100, c = g.c * g.a / 100, s = d - c;
      return lin('Débito na venda', brl(d)) + lin('Crédito das compras', '− ' + brl(c)) + lin(s >= 0 ? 'CBS a pagar' : 'Saldo credor', brl(Math.abs(s)), 'tot') + lin('Cliente paga', brl(g.v + d));
    }, 'Repare: a empresa só paga sobre o valor que acrescentou.')],
    simples: ['Simulador: alíquota efetiva do Simples (Anexo I)', el => sim(el, '', campo('r', 'Receita dos últimos 12 meses (R$)', 400000, 'step="10000"') + campo('m', 'Receita do mês (R$)', 35000, 'step="1000"'), g => {
      if (g.r > 4800000) return lin('Acima de R$ 4,8 milhões', 'Fora do Simples', 'tot');
      const t = [[180000, 4, 0], [360000, 7.3, 5940], [720000, 9.5, 13860], [1800000, 10.7, 22500], [3600000, 14.3, 87300], [4800000, 19, 378000]], i = t.findIndex(x => g.r <= x[0]), f = t[i], e = g.r ? (g.r * f[1] / 100 - f[2]) / g.r : .04;
      return lin('Faixa', `${i + 1}ª`) + lin('Alíquota nominal', num(f[1]) + '%') + lin('Parcela a deduzir', brl(f[2])) + lin('Alíquota efetiva', num(e * 100) + '%', 'tot') + lin('DAS do mês', brl(g.m * e));
    }, 'Tabela do Anexo I da LC 123/2006 (comércio).')],
    equacao: ['Laboratório: a equação que nunca quebra', el => {
      let A, P; const op = [['Sócios colocam R$ 500', 500, 0], ['Compra estoque a prazo: R$ 300', 300, 300], ['Compra carro à vista: R$ 200', 0, 0], ['Presta serviço à vista: R$ 250', 250, 0], ['Paga dívida: R$ 150', -150, -150], ['Despesa a pagar: R$ 100', 0, 100]];
      el.innerHTML = `<div class="ops">${op.map((o, i) => `<button class="bt sec" data-o="${i}">${o[0]}</button>`).join('')}<button class="bt txt" data-z>${ic('rotate-ccw')} Zerar</button></div><div class="eq"></div><p class="nota" aria-live="polite"></p>`;
      const d = msg => { const L = A - P, m = Math.max(A, P + Math.max(L, 0), 1); el.querySelector('.eq').innerHTML = `<div class="col"><i style="height:${A / m * 150}px"></i><b>${brl(A, 0)}</b><span>Ativo</span></div><em>=</em><div class="col p"><i style="height:${P / m * 150}px"></i><b>${brl(P, 0)}</b><span>Passivo</span></div><em>+</em><div class="col l"><i style="height:${Math.max(L, 0) / m * 150}px"></i><b>${brl(L, 0)}</b><span>PL</span></div>`; el.querySelector('.nota').textContent = msg; };
      const z = () => { A = 1000; P = 400; d('Toque em um fato e preveja o que muda antes de olhar.'); };
      $$(el, '[data-o]').forEach(b => b.onclick = () => { const o = op[b.dataset.o]; if (P + o[2] < 0 || A + o[1] < 0) return d('Não há dívida suficiente para pagar.'); const pl = o[1] - o[2]; A += o[1]; P += o[2]; d(pl ? `O PL ${pl > 0 ? 'aumentou' : 'diminuiu'} ${brl(Math.abs(pl), 0)}.` : 'Fato permutativo: o PL não mudou.'); });
      el.querySelector('[data-z]').onclick = z; z();
    }],
    estoque: ['Simulador: PEPS x média', el => sim(el, '', campo('q1', '1ª compra: unidades', 10) + campo('p1', '1ª compra: preço (R$)', 10) + campo('q2', '2ª compra: unidades', 10) + campo('p2', '2ª compra: preço (R$)', 14) + campo('v', 'Unidades vendidas', 15), g => {
      const q = g.q1 + g.q2, v = Math.min(g.v, q), tot = g.q1 * g.p1 + g.q2 * g.p2, a = Math.min(v, g.q1), pe = a * g.p1 + (v - a) * g.p2, me = q ? v * tot / q : 0;
      return `<table class="mini"><tr><th></th><th>PEPS</th><th>Média</th></tr><tr><th>CMV</th><td>${brl(pe)}</td><td>${brl(me)}</td></tr><tr><th>Estoque final</th><td>${brl(tot - pe)}</td><td>${brl(tot - me)}</td></tr></table>` + lin('Custo médio', brl(q ? tot / q : 0));
    }, 'Aumente o preço da 2ª compra e veja o CMV do PEPS ficar menor que o da média.')],
    deprec: ['Simulador: depreciação', el => sim(el, '', campo('c', 'Custo (R$)', 110000, 'step="1000"') + campo('r', 'Valor residual (R$)', 10000, 'step="1000"') + campo('n', 'Vida útil (anos)', 5, 'max="15"') + sel('m', 'Método', [['l', 'Linear'], ['s', 'Soma dos dígitos']]), g => {
      const n = Math.max(1, Math.min(15, Math.round(g.n))), b = Math.max(0, g.c - g.r), s = n * (n + 1) / 2; let vc = g.c, h = '<table class="mini"><tr><th>Ano</th><th>Despesa</th><th>Valor contábil</th></tr>';
      for (let i = 1; i <= n; i++) { const d = g.m === 'l' ? b / n : b * (n - i + 1) / s; vc -= d; h += `<tr><th>${i}</th><td>${brl(d, 0)}</td><td>${brl(vc, 0)}</td></tr>`; }
      return h + '</table>';
    })],
    importa: ['Simulador: a cascata da importação', el => sim(el, '', campo('v', 'Valor aduaneiro (R$)', 100000, 'step="1000"') + campo('i', 'II (%)', 20) + campo('p', 'IPI (%)', 0) + campo('o', 'Siscomex, AFRMM e outros (R$)', 1000) + campo('c', 'CBS (%)', 10.4, 'step="0.1"'), g => {
      const ii = g.v * g.i / 100, ip = (g.v + ii) * g.p / 100, b = g.v + ii + g.o, cb = b * g.c / 100;
      return lin('II', brl(ii)) + lin('IPI sobre valor aduaneiro + II', brl(ip)) + lin('Base da CBS (sem IPI)', brl(b)) + lin('CBS', brl(cb)) + lin('Tributos e encargos', brl(ii + ip + cb + g.o), 'tot');
    }, 'Não inclui ICMS, IBS nem Imposto Seletivo.')],
    tv: ['Laboratório: tabela-verdade', el => {
      const op = [['e', 'P e Q', (p, q) => p && q], ['ou', 'P ou Q', (p, q) => p || q], ['xor', 'Ou P ou Q', (p, q) => p !== q], ['se', 'Se P, então Q', (p, q) => !p || q], ['sse', 'P se e somente se Q', (p, q) => p === q]];
      el.innerHTML = `<div class="ops">${op.map((o, i) => `<button class="bt sec" data-o="${i}">${o[1]}</button>`).join('')}</div><p class="nota">Antes de tocar em cada "?", diga o resultado em voz alta.</p><div class="alvo"></div>`;
      const ir = k => { $$(el, '[data-o]').forEach((b, i) => b.classList.toggle('ativo', i === k)); el.querySelector('.alvo').innerHTML = `<table class="mini"><tr><th>P</th><th>Q</th><th>${op[k][1]}</th></tr>${[[1, 1], [1, 0], [0, 1], [0, 0]].map(([p, q]) => { const r = op[k][2](!!p, !!q); return `<tr><td>${p ? 'V' : 'F'}</td><td>${q ? 'V' : 'F'}</td><td><button class="rev" data-r="${r ? 'V' : 'F'}" aria-label="Revelar resultado">?</button></td></tr>`; }).join('')}</table>`; $$(el, '.rev').forEach(b => b.onclick = () => { b.textContent = b.dataset.r; b.classList.add(b.dataset.r === 'V' ? 'vv' : 'ff'); }); };
      $$(el, '[data-o]').forEach((b, i) => b.onclick = () => ir(i)); ir(3);
    }],
    stats: ['Laboratório: mexa nos dados', el => {
      el.innerHTML = `<label class="larga">Dados separados por espaço<input type="text" data-d value="2 3 3 4 5 6 19"></label><div class="res" aria-live="polite"></div><p class="nota">Troque o 19 por 6: a média despenca e a mediana quase não se move.</p>`;
      const i = el.querySelector('[data-d]'), f = () => {
        const x = i.value.replace(/,/g, '.').split(/[\s;]+/).filter(Boolean).map(Number).filter(Number.isFinite).sort((a, b) => a - b), n = x.length, r = el.querySelector('.res'); if (n < 2) { r.innerHTML = lin('Digite ao menos dois números', '—'); return; }
        const m = x.reduce((a, b) => a + b, 0) / n, md = n % 2 ? x[(n - 1) / 2] : (x[n / 2 - 1] + x[n / 2]) / 2, sd = Math.sqrt(x.reduce((a, b) => a + (b - m) ** 2, 0) / (n - 1)), ct = {}; x.forEach(v => ct[v] = (ct[v] || 0) + 1); const mx = Math.max(...Object.values(ct)), mo = mx > 1 ? Object.keys(ct).filter(k => ct[k] === mx).map(Number).sort((a, b) => a - b) : [];
        const mi = x[0], am = x[n - 1] - mi || 1, X = v => 20 + (v - mi) / am * 460, pil = {};
        r.innerHTML = `<svg viewBox="0 0 500 104" role="img" aria-label="Pontos dos dados com média e mediana"><line x1="10" x2="490" y1="72" y2="72" class="eixo"/>${x.map(v => { pil[v] = (pil[v] || 0) + 1; return `<circle cx="${X(v)}" cy="${72 - pil[v] * 12 + 4}" r="5" class="pt"><title>${num(v)}</title></circle>`; }).join('')}<path d="M${X(m)} 74l-6 11h12z" class="mar"/><path d="M${X(md)} 74v12" class="med"/><text x="20" y="101">▲ média</text><text x="100" y="101">| mediana</text></svg>` + lin('Média', num(m)) + lin('Mediana', num(md)) + lin('Moda', mo.length ? mo.map(v => num(v)).join(' e ') : 'não há') + lin('Desvio padrão amostral', num(sd));
      }; i.oninput = f; f();
    }]
  };

  // ---------- Desenhos ----------
  const S = {
    cadeia: ['A CBS ao longo da cadeia', el => {
      const e = [['factory', 'Matéria-prima', 100, 0], ['store', 'Indústria', 200, 100], ['wallet', 'Loja', 300, 200]]; let tot = 0;
      el.innerHTML = `<div class="cadeia">${e.map(x => { const d = x[2] * .104, c = x[3] * .104; tot += d - c; return `<div><span class="bola">${ic(x[0])}</span><b>${x[1]}</b><span>Vende por ${brl(x[2], 0)}</span><span>Débito ${brl(d)}</span><span>Crédito ${brl(c)}</span><strong>Paga ${brl(d - c)}</strong></div>`; }).join(`<span class="seta">${ic('arrow-right')}</span>`)}</div><p class="nota">Soma paga na cadeia: <b>${brl(tot)}</b>, igual a 10,4% do preço final de R$ 300. Quem suporta o tributo é o consumidor.</p>`;
    }],
    balanco: ['O balanço em um desenho', el => {
      const g = { ac: ['Ativo circulante', 'Caixa, clientes, estoques, despesas antecipadas. Vira dinheiro até o fim do próximo exercício.'], anc: ['Ativo não circulante', 'Realizável a longo prazo, investimentos, imobilizado e intangível.'], pc: ['Passivo circulante', 'Fornecedores, salários, tributos e dividendos a pagar, com vencimento até o fim do próximo exercício.'], pnc: ['Passivo não circulante', 'Financiamentos e provisões de longo prazo.'], pl: ['Patrimônio líquido', 'Capital, reservas, ajustes de avaliação, ações em tesouraria (−) e prejuízos (−).'] };
      el.innerHTML = `<div class="bal"><div><small>Aplicações: onde está o dinheiro</small><button data-k="ac" style="flex:2">Ativo circulante</button><button data-k="anc" style="flex:3">Ativo não circulante</button></div><div><small>Origens: de onde veio</small><button data-k="pc" style="flex:1.5">Passivo circulante</button><button data-k="pnc" style="flex:1.5">Passivo não circulante</button><button data-k="pl" style="flex:2">Patrimônio líquido</button></div></div><div class="flowtxt" aria-live="polite"></div>`;
      const ir = k => { $$(el, '[data-k]').forEach(b => b.classList.toggle('on', b.dataset.k === k)); el.querySelector('.flowtxt').innerHTML = `<b>${g[k][0]}</b><p>${g[k][1]}</p>`; };
      $$(el, '[data-k]').forEach(b => b.onclick = () => ir(b.dataset.k)); ir('ac');
    }],
    territorio: ['Mapa: toque em cada lugar', el => {
      const g = { mar: ['Mar territorial', 'Zona secundária. Também é território aduaneiro.'], porto: ['Porto alfandegado', 'Zona primária: área terrestre ou aquática demarcada.'], aero: ['Aeroporto alfandegado', 'Zona primária: área terrestre demarcada.'], fron: ['Ponto de fronteira alfandegado', 'Zona primária: área terrestre demarcada.'], seco: ['Porto seco', 'Zona secundária. É recinto alfandegado fora do porto e do aeroporto.'], int: ['Interior do país', 'Zona secundária: todo o resto do território.'] };
      const p = (k, x, y, i, pr) => `<g class="lugar ${pr ? 'prim' : ''}" data-k="${k}" tabindex="0" role="button" aria-label="${g[k][0]}" transform="translate(${x} ${y})"><circle r="25"/><g transform="translate(-12 -12)" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONES[i]}</g></g>`;
      el.innerHTML = `<svg class="mapa" viewBox="0 0 640 270" role="group" aria-label="Mapa esquemático do território aduaneiro"><rect width="640" height="270" rx="14" class="agua"/><path d="M0 14Q0 0 14 0H430q26 40 6 78t22 74-14 118H14q-14 0-14-14z" class="terra"/><path d="M58 0q14 60-4 130t10 140" class="front"/><text x="78" y="28">Fronteira</text><text x="520" y="30">Mar</text>${p('fron', 56, 96, 'truck', 1)}${p('aero', 196, 84, 'plane', 1)}${p('seco', 266, 196, 'warehouse')}${p('int', 336, 84, 'building-2')}${p('porto', 420, 150, 'anchor', 1)}${p('mar', 566, 118, 'ship')}</svg><div class="leg"><span><i class="q1"></i>Zona primária</span><span><i class="q2"></i>Zona secundária</span></div><div class="flowtxt" aria-live="polite"></div>`;
      const ir = k => { $$(el, '.lugar').forEach(b => b.classList.toggle('on', b.dataset.k === k)); el.querySelector('.flowtxt').innerHTML = `<b>${g[k][0]}</b><p>${g[k][1]}</p>`; };
      $$(el, '.lugar').forEach(b => { b.onclick = () => ir(b.dataset.k); b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(b.dataset.k); } }; }); ir('porto');
    }],
    normal: ['A curva normal', el => {
      const X = z => 250 + z * 62, Y = z => 168 - Math.exp(-z * z / 2) * 140, c = (a, b) => { let d = ''; for (let z = a; z <= b + .001; z += .1) d += `L${X(z).toFixed(1)} ${Y(z).toFixed(1)}`; return d; };
      el.innerHTML = `<div class="ops">${[1, 2, 3].map(k => `<button class="bt sec" data-z="${k}">${k} desvio${k > 1 ? 's' : ''}</button>`).join('')}</div><svg viewBox="0 0 500 200" role="img" aria-label="Curva normal com área central destacada"><path class="area"/><path d="M${X(-3.6)} ${Y(-3.6)}${c(-3.6, 3.6)}" class="curva"/><line x1="20" x2="480" y1="168" y2="168" class="eixo"/>${[-3, -2, -1, 0, 1, 2, 3].map(z => `<text x="${X(z)}" y="188" text-anchor="middle">${z ? (z > 0 ? '+' : '−') + Math.abs(z) + 'σ' : 'μ'}</text>`).join('')}<text class="pct" x="250" y="112" text-anchor="middle"></text></svg><p class="nota" aria-live="polite"></p>`;
      const ir = k => { $$(el, '[data-z]').forEach(b => b.classList.toggle('ativo', +b.dataset.z === k)); el.querySelector('.area').setAttribute('d', `M${X(-k)} 168${c(-k, k)}L${X(k)} 168Z`); const p = { 1: '68%', 2: '95%', 3: '99,7%' }[k]; el.querySelector('.pct').textContent = p; el.querySelector('.nota').textContent = `Cerca de ${p} dos valores ficam a até ${k} desvio${k > 1 ? 's' : ''} da média.`; };
      $$(el, '[data-z]').forEach(b => b.onclick = () => ir(+b.dataset.z)); ir(1);
    }],
    joins: ['Os JOINs em círculos', el => {
      const j = { INNER: [0, 1, 0, 'Só os clientes que têm pedido.'], LEFT: [1, 1, 0, 'Todos os clientes, com ou sem pedido.'], RIGHT: [0, 1, 1, 'Todos os pedidos, com ou sem cliente.'], FULL: [1, 1, 1, 'Tudo dos dois lados, com nulos onde falta par.'] };
      el.innerHTML = `<div class="ops">${Object.keys(j).map(k => `<button class="bt sec" data-j="${k}">${k} JOIN</button>`).join('')}</div><svg viewBox="0 0 400 180" role="img" aria-label="Diagrama de conjuntos do JOIN"><path data-s="0" d="M200 34a75 75 0 1 0 0 112a75 75 0 0 1 0-112z"/><path data-s="2" d="M200 34a75 75 0 1 1 0 112a75 75 0 0 0 0-112z"/><path data-s="1" d="M200 34a75 75 0 0 1 0 112a75 75 0 0 1 0-112z"/><text x="118" y="95" text-anchor="middle">Clientes</text><text x="282" y="95" text-anchor="middle">Pedidos</text></svg><p class="nota" aria-live="polite"></p>`;
      const ir = k => { $$(el, '[data-j]').forEach(b => b.classList.toggle('ativo', b.dataset.j === k)); $$(el, '[data-s]').forEach(p => p.classList.toggle('on', !!j[k][p.dataset.s])); el.querySelector('.nota').textContent = j[k][3]; };
      $$(el, '[data-j]').forEach(b => b.onclick = () => ir(b.dataset.j)); ir('LEFT');
    }]
  };

  const DICA = { flow: 'Toque nas etapas', sort: 'Jogo de classificar', cmp: 'Tabela com teste de memória', calc: 'Mude os valores', svg: 'Toque e explore', tree: 'Mapa mental', bars: 'Comparação', tl: 'Linha do tempo' };
  window.VIS = {
    esc, md, ic, brl, num,
    render(host, v) {
      const src = v.k === 'calc' ? C[v.id] : v.k === 'svg' ? S[v.id] : null;
      host.innerHTML = `<figure class="vis v-${v.k}"><figcaption><small>${v.id === 'cadeia' ? 'Exemplo com números' : DICA[v.k]}</small><h3>${esc(v.t || src[0])}</h3></figcaption><div class="corpo"></div></figure>`;
      const c = host.querySelector('.corpo'); src ? src[1](c) : K[v.k](c, v);
    }
  };
})();
