// Itens do edital que faltavam nas quatro específicas.
// Tudo entra no fim de cada tema, para não mexer nas respostas já salvas.
(function () {
  const mais = (id, titulo, texto, vis, f, q) => {
    const t = RFB.topicos.find(x => x.id === id), i = t.s.length;
    t.s.push([titulo, texto]); if (vis) t.v[i] = vis; t.f.push(...f); t.q.push(...q);
  };

  // ===== Tributário e Previdenciário =====
  mais('trib1', 'Os impostos de cada ente', `- **União**: II, IE, IR, IPI, IOF, ITR, **grandes fortunas** (ainda não criado), **Imposto Seletivo**, além dos residuais e do extraordinário de guerra.
- **Estados e DF**: **ITCMD** (herança e doação), **ICMS** e **IPVA**.
- **Municípios e DF**: **IPTU**, **ITBI** (venda de imóvel entre vivos) e **ISS**.
- **Compartilhado**: **IBS**, que substitui ICMS e ISS aos poucos. Os dois convivem com ele até o fim de **2032**.
O **DF** acumula os impostos estaduais e municipais.
**Novidades da EC 132/2023**: ITCMD obrigatoriamente **progressivo**, e IPVA também sobre veículos **aquáticos e aéreos**, com exceções.
**Classificações**:
- **Direto**: quem paga suporta o peso (IR). **Indireto**: o peso passa ao preço (IPI).
- **Real**: olha a coisa (IPTU). **Pessoal**: olha a pessoa (IR).
- **Fiscal**: arrecadar. **Extrafiscal**: influenciar condutas (II, IOF).`,
    { k: 'sort', t: 'De quem é este imposto?', b: ['União', 'Estados', 'Municípios'], i: [['ITR', 0], ['ITCMD', 1], ['ITBI', 2], ['IOF', 0], ['IPVA', 1], ['ISS', 2], ['Imposto Seletivo', 0]] },
    [['ITBI x ITCMD?', 'ITBI: transmissão onerosa de imóvel entre vivos, municipal. ITCMD: herança e doação, estadual.'], ['Quais impostos o IBS substitui?', 'ICMS e ISS, com transição até o fim de 2032.'], ['Imposto direto x indireto?', 'No direto, quem paga suporta o peso. No indireto, o peso é repassado no preço.']],
    [['Pai doa um apartamento ao filho, sem qualquer pagamento. Sobre a transmissão incide', ['ITCMD, de competência estadual.', 'ITBI, de competência municipal.', 'ITR, de competência federal.', 'IPTU, de competência municipal.', 'IOF, de competência federal.'], 'Doação é gratuita: ITCMD (CF, art. 155, I). O ITBI exige ato oneroso.'],
    ['Sobre a competência para instituir impostos, é correto afirmar que', ['o Distrito Federal pode instituir ICMS e IPTU.', 'o IPVA é imposto municipal.', 'o ITR é imposto estadual.', 'o imposto sobre grandes fortunas é dos estados.', 'o ISS pertence à União.'], 'O DF acumula as competências estadual e municipal.']]);

  mais('trib3', 'Fato gerador e substituição tributária', `**Quando ocorre o fato gerador** (CTN, art. 116):
- **Situação de fato**: quando acontecem as circunstâncias materiais (a mercadoria sai).
- **Situação jurídica**: quando está **definitivamente constituída** (registro da venda do imóvel).
**Negócio com condição** (art. 117):
- **Suspensiva**: o fato gerador ocorre quando a condição **se cumpre**.
- **Resolutória**: ocorre já na **prática do ato**.
A validade do ato não importa para tributar (art. 118).
**Substituição tributária**: a lei põe outra pessoa, ligada ao fato gerador, no lugar do contribuinte (art. 128).
- **Para trás (regressiva)**: o fato já ocorreu e o pagamento é **adiado**. A indústria paga pelo produtor de leite.
- **Para frente (progressiva)**: paga-se **antes**, sobre um valor presumido. A montadora paga pela concessionária.
- **Fato presumido não ocorreu**: restituição **imediata e preferencial** (CF, art. 150, §7º).
- **Vendeu por menos que o presumido**: também se restitui a **diferença** (STF, Tema 201).`,
    { k: 'flow', t: 'Substituição para frente: siga o tributo', n: [['factory', 'Fabricante', 'É o substituto. Recolhe o próprio tributo e o das vendas seguintes, sobre um preço presumido.'], ['truck', 'Distribuidor', 'É substituído. Compra com o tributo já pago.'], ['store', 'Loja', 'Também é substituída. Vende sem recolher de novo.'], ['wallet', 'Preço real', 'Se a venda sair por menos que o presumido, cabe restituir a diferença.']] },
    [['Substituição para trás x para frente?', 'Para trás: pagamento adiado de fato já ocorrido. Para frente: pagamento antecipado de fato futuro presumido.'], ['Condição suspensiva: quando ocorre o fato gerador?', 'No implemento da condição.'], ['Condição resolutória: quando ocorre?', 'Na prática do ato, desde logo.'], ['Vendeu abaixo da base presumida na substituição para frente. E agora?', 'Cabe restituição da diferença (STF, Tema 201).']],
    [['João promete doar um imóvel à sobrinha quando ela se casar. Tratando-se de condição suspensiva, o fato gerador ocorre', ['com o casamento.', 'na data da promessa.', 'no registro da promessa.', 'no fim do exercício.', 'na data do lançamento.'], 'CTN, art. 117, I: condição suspensiva, fato gerador no implemento.'],
    ['Uma indústria recolheu, por substituição para frente, tributo calculado sobre preço presumido de R$ 100. O varejista vendeu por R$ 80. Conforme o STF,', ['é devida a restituição da diferença.', 'nada se restitui, pois a presunção é absoluta.', 'só se restitui se a venda não ocorrer.', 'o varejista deve recolher novo tributo.', 'a substituição para frente é inconstitucional.'], 'Tema 201 da repercussão geral: restitui-se quando a base efetiva é menor que a presumida.']]);

  mais('trib4', 'Quando o lançamento pode mudar', `Depois da **notificação**, o lançamento só muda por (CTN, art. 145):
- **Impugnação** do contribuinte.
- **Recurso de ofício**.
- **Iniciativa da própria autoridade**, nos casos do art. 149.
**Art. 149, casos mais cobrados**: declaração não entregue, falsa ou com erro; dolo, fraude ou simulação; **fato novo** ou não provado antes; falta funcional ou omissão da autoridade no lançamento anterior.
**Limite**: a revisão só pode começar **antes da decadência**.
**Erro de fato x mudança de critério**:
- **Erro de fato** (a área do imóvel estava errada): permite rever.
- **Novo critério jurídico** (o fisco mudou de interpretação): só vale para fatos geradores **posteriores**, para o mesmo contribuinte (art. 146). A LC 236/2026 incluiu a mudança vinda de **sentença arbitral**.`,
    { k: 'sort', t: 'O fisco pode rever o lançamento?', b: ['Pode rever', 'Só para o futuro'], i: [['Descobriu que a área declarada era falsa', 0], ['Mudou a interpretação da lei', 1], ['Provou simulação', 0], ['Passou a classificar o produto de outro modo, com os mesmos dados', 1], ['Surgiu fato não conhecido antes', 0]] },
    [['Três causas de alteração do lançamento notificado?', 'Impugnação, recurso de ofício e iniciativa de ofício nos casos do art. 149.'], ['Mudança de critério jurídico alcança fatos passados?', 'Não. Vale para fatos geradores posteriores, quanto ao mesmo sujeito passivo (art. 146).'], ['Até quando o fisco pode rever o lançamento?', 'Enquanto não extinto o direito de lançar, isto é, antes da decadência.']],
    [['Após lançar o IPI, a fiscalização adotou nova interpretação sobre a classificação do mesmo produto, sem fato novo. O novo critério', ['aplica-se a fatos geradores posteriores.', 'autoriza rever todos os lançamentos.', 'retroage por ser mais correto.', 'depende de lei complementar.', 'só vale se o contribuinte concordar.'], 'CTN, art. 146: proteção da confiança contra mudança de critério jurídico.']]);

  mais('trib5', 'Pagou a mais: restituir ou compensar', `**Pagamento indevido**: há direito à devolução, mesmo **sem protesto prévio** (CTN, art. 165).
**Tributo indireto** (art. 166): quem pede precisa provar que **suportou o encargo** ou que tem **autorização** de quem suportou.
A devolução traz junto, na mesma proporção, **juros e multas**, menos a multa **formal** não afetada pelo erro (art. 167).
**Compensação**:
- Depende de **lei** que a autorize (art. 170).
- O crédito do contribuinte deve ser **líquido e certo**, vencido ou a vencer.
- Tributo discutido na Justiça só se compensa **depois do trânsito em julgado** (art. 170-A).
**Prazo**: 5 anos do pagamento. Na homologação, contam do **pagamento antecipado** (LC 118/2005).`,
    { k: 'cmp', t: 'Restituição x compensação', h: ['', 'Restituição', 'Compensação'], r: [['O que acontece', 'O dinheiro volta', 'O crédito abate outro débito'], ['Precisa de lei autorizando?', 'Não, o CTN já garante', 'Sim, lei específica do ente'], ['Discussão judicial', 'Paga-se após decisão definitiva', 'Só após o trânsito em julgado']] },
    [['Quem pode pedir devolução de tributo indireto?', 'Quem provar que suportou o encargo ou tiver autorização de quem o suportou (art. 166).'], ['Compensar tributo contestado em juízo: quando?', 'Só depois do trânsito em julgado (art. 170-A).'], ['Homologação: de quando conta o prazo para pedir restituição?', 'Do pagamento antecipado, 5 anos (LC 118/2005).']],
    [['Empresa discute em juízo a cobrança de uma contribuição e obteve sentença favorável, ainda sujeita a recurso. Quanto à compensação,', ['deve aguardar o trânsito em julgado.', 'pode fazê-la com a sentença.', 'pode fazê-la com caução.', 'é vedada em qualquer hipótese.', 'independe de lei autorizativa.'], 'CTN, art. 170-A.'],
    ['Comerciante recolheu a maior um tributo cujo encargo repassou ao consumidor. Para obter a restituição, ele precisa', ['de autorização de quem suportou o encargo.', 'de protesto feito no momento do pagamento.', 'de lei específica do ente que recebeu o valor.', 'da anuência do fabricante.', 'de certidão negativa.'], 'CTN, art. 166. O protesto prévio é dispensado pelo art. 165.']]);

  mais('trib6', 'Garantias do crédito e dívida ativa', `**Todos os bens** do devedor respondem pela dívida, mesmo com hipoteca ou cláusula de impenhorabilidade. Escapam só os que a **lei** declara absolutamente impenhoráveis (CTN, art. 184).
**Fraude presumida (art. 185)**: vender ou onerar bens **depois da inscrição em dívida ativa**. Não há fraude se o devedor **reservou bens suficientes** para pagar.
**Indisponibilidade (art. 185-A)**: o juiz bloqueia bens quando o devedor foi **citado**, **não pagou** nem ofereceu bens e **nada penhorável** foi achado. Limita-se ao **valor da dívida**.
**Inscrição em dívida ativa (art. 202)** precisa trazer: devedor e corresponsáveis, valor e forma de calcular juros, origem e **fundamento legal**, data e número do processo.
- Faltou algo? É **nula**, mas a certidão pode ser **substituída até a decisão de primeira instância**, com novo prazo de defesa.
A lista de garantias do CTN **não é fechada**: outra lei pode criar mais (art. 183).`,
    { k: 'tl', t: 'Vendeu o carro: quando se presume fraude?', n: [['1', 'Lançamento', 'Venda aqui não gera a presunção do art. 185.'], ['2', 'Inscrição em dívida ativa', 'A partir daqui, a venda é presumida fraudulenta.'], ['3', 'Execução e citação', 'Sem pagamento nem bens, o juiz pode decretar a indisponibilidade.']] },
    [['Marco da fraude à execução fiscal?', 'Inscrição em dívida ativa (art. 185), salvo reserva de bens suficientes.'], ['Até quando se troca a certidão de dívida ativa nula?', 'Até a decisão de primeira instância, com novo prazo de defesa.'], ['Requisitos da indisponibilidade do art. 185-A?', 'Devedor citado, sem pagar nem indicar bens, e nenhum bem penhorável encontrado.'], ['Imóvel com hipoteca responde pela dívida tributária?', 'Sim. Só escapam os bens que a lei declara absolutamente impenhoráveis.']],
    [['Empresário com débito regularmente inscrito em dívida ativa doou seu único imóvel disponível, sem reservar outros bens. A doação', ['presume-se fraudulenta.', 'é válida até a citação.', 'exige prova de má-fé do donatário.', 'só é ineficaz após a penhora.', 'depende de ação penal prévia.'], 'CTN, art. 185: a presunção nasce com a inscrição.'],
    ['A certidão de dívida ativa omitiu o fundamento legal do crédito. A nulidade', ['pode ser sanada até a decisão de primeira instância.', 'é insanável.', 'extingue o crédito tributário.', 'pode ser sanada até o julgamento no Supremo Tribunal Federal.', 'só atinge os juros.'], 'CTN, art. 203.']]);

  mais('trib7', 'Os regimes de previdência', `- **Regime Geral (RGPS)**: trabalhadores em geral. Obrigatório, contributivo, gerido pelo INSS.
- **Regime Próprio (RPPS)**: servidor de **cargo efetivo**. Contributivo e **solidário**: contribuem o ente, ativos, aposentados e pensionistas (CF, art. 40). Desde a **EC 103/2019**, é vedado **criar** novos regimes próprios.
- **Complementar**: **facultativa**, contratual, autônoma, com reservas (CF, art. 202). **Aberta**: qualquer pessoa. **Fechada**: grupos ligados a uma empresa ou ente, os fundos de pensão.
- **Militares**: sistema de proteção social próprio.
**Fora do Regime Geral**: servidor efetivo e militar **amparados por regime próprio**. Se também trabalharem na iniciativa privada, são segurados obrigatórios **por essa atividade**.
**Dentro do Regime Geral**: comissionado **sem** cargo efetivo, temporário, empregado público e quem exerce mandato eletivo sem vínculo com regime próprio.
**Empresa**: quem assume risco de atividade econômica, **com ou sem lucro**, e também **órgãos públicos**. Equiparam-se: contribuinte individual com segurado a seu serviço, cooperativa, associação, missão diplomática e dono de obra. **Empregador doméstico**: pessoa ou **família**, sem fim lucrativo.`,
    { k: 'sort', t: 'Em que regime a pessoa fica?', b: ['Regime Geral', 'Regime Próprio', 'Complementar'], i: [['Comissionado sem cargo efetivo', 0], ['Analista da Receita, cargo efetivo', 1], ['Plano privado contratado no banco', 2], ['Empregado de empresa pública', 0], ['Fundo de pensão dos funcionários de uma empresa', 2], ['Motorista de aplicativo', 0]] },
    [['Servidor só comissionado: qual regime?', 'Regime Geral.'], ['Previdência complementar: três marcas?', 'Facultativa, autônoma e baseada em reservas (CF, art. 202).'], ['Órgão público pode ser "empresa" para a previdência?', 'Sim (Lei 8.212, art. 15).'], ['Podem ser criados novos regimes próprios?', 'Não, desde a EC 103/2019.']],
    [['Servidora federal ocupante de cargo efetivo dá aulas, como empregada, em faculdade particular. Pela atividade docente, ela é', ['segurada obrigatória do Regime Geral.', 'excluída do Regime Geral.', 'segurada facultativa.', 'vinculada só ao regime próprio.', 'dispensada de contribuir.'], 'Lei 8.212, art. 13, §1º: segurada obrigatória em relação a essa atividade.'],
    ['Associação sem fins lucrativos contrata dois empregados. Para a legislação previdenciária, ela', ['equipara-se a empresa.', 'é empregadora doméstica.', 'não tem obrigações, por não ter lucro.', 'é segurada especial.', 'só contribui se tiver lucro.'], 'Lei 8.212, art. 15, parágrafo único.']]);

  mais('trib7', 'Lei no tempo e o CNPS', `**Princípio central**: aplica-se a lei **em vigor quando o direito nasce** (*tempus regit actum*).
- **Pensão por morte**: lei da data do **óbito** (Súmula 340 do STJ).
- **Direito adquirido**: quem **cumpriu todos os requisitos** pode usar a regra antiga, mesmo pedindo depois.
- **Expectativa de direito**: ainda faltava requisito. Segue a lei nova, com **regras de transição**, se houver.
- Para os tribunais, **não há direito adquirido a regime jurídico**.
**Conselho Nacional de Previdência Social (CNPS)**, Lei 8.213, arts. 3º e 4º: órgão superior de **deliberação colegiada**.
- **15 membros**: **6** do governo e **9** da sociedade (3 aposentados e pensionistas, 3 trabalhadores ativos, 3 empregadores).
- Titulares da sociedade: mandato de **2 anos**, com **uma** recondução. Nomeação pelo Presidente da República.
- Fixa **diretrizes**, aprova planos e a **proposta orçamentária** da Previdência e acompanha a gestão.
**Relação jurídica**: são duas. **Custeio**: o segurado e a empresa devem, a União cobra. **Benefício**: o segurado é credor, o INSS deve.`,
    { k: 'cmp', t: 'Direito adquirido x expectativa', h: ['', 'Direito adquirido', 'Expectativa'], r: [['Requisitos', 'Todos cumpridos', 'Falta pelo menos um'], ['Mudou a lei', 'Pode usar a antiga', 'Usa a nova'], ['Regra de transição', 'Não precisa', 'Aplica-se, se houver']] },
    [['Composição do CNPS?', '6 do governo e 9 da sociedade: 3 aposentados e pensionistas, 3 trabalhadores e 3 empregadores.'], ['Que lei rege a pensão por morte?', 'A vigente na data do óbito.'], ['Cumpriu todos os requisitos, mas não pediu antes da reforma. Perde?', 'Não. Há direito adquirido à regra antiga.']],
    [['Maria completou todos os requisitos para se aposentar em 2018, mas só fez o pedido em 2021, após mudança das regras. Ela', ['pode se aposentar pela regra anterior.', 'segue apenas a regra nova.', 'tem mera expectativa de direito.', 'deve usar regra de transição.', 'perdeu o direito por não pedir.'], 'Requisitos completos antes da mudança: direito adquirido.'],
    ['O Conselho Nacional de Previdência Social é órgão', ['de deliberação colegiada, com maioria da sociedade civil.', 'consultivo, composto apenas por servidores públicos federais.', 'do Poder Legislativo.', 'que julga recursos de segurados.', 'com mandato vitalício de seus membros.'], 'Lei 8.213, art. 3º: 6 do governo e 9 da sociedade.']]);

  mais('trib8', 'Limites, obrigações e parcelamento', `**Salário de contribuição, detalhes**:
- **Proporcional** aos dias trabalhados se houver admissão, dispensa, afastamento ou falta no mês.
- **Reajuste**: na mesma época e com os mesmos índices dos **benefícios**.
- **Salário-base**: tabela antiga por classes, usada por autônomos e facultativos. A Lei 9.876/1999 começou a extinção e a **Lei 10.666/2003** acabou com ela. Hoje vale a remuneração real ou o valor **declarado** pelo facultativo.
**Receitas da seguridade** (Lei 8.212, art. 11): da **União**, das **contribuições sociais** e de **outras fontes** (multas, doações, 40% do leilão de bens apreendidos pela Receita).
**Obrigações da empresa** (art. 32): folha de pagamento, contabilidade **separada** por contribuição, informações à Receita e **declaração**, que vale como **confissão de dívida**. Sem ela, não sai certidão. Declara-se mesmo **sem movimento**.
**Parcelamento e perdão** (CF, art. 195, §11), nas contribuições sobre a **folha** e nas do **segurado**:
- Parcelamento e moratória em **no máximo 60 meses**.
- Remissão e anistia **vedadas**, na forma de lei complementar.
- O que foi **descontado** do trabalhador não pode ser parcelado (Lei 10.522, art. 14).`,
    { k: 'cmp', t: 'Contribuição previdenciária: o que pode?', h: ['Situação', 'Pode?', 'Por quê'], r: [['Parcelar a parte patronal em 60 meses', '✓ Sim', 'É o limite da Constituição'], ['Parcelar a parte patronal em 120 meses', '✗ Não', 'Passa de 60 meses'], ['Parcelar o que foi descontado do empregado', '✗ Não', 'Lei 10.522, art. 14'], ['Não declarar porque não houve movimento', '✗ Não', 'Declara-se mesmo assim']] },
    [['Prazo máximo para parcelar contribuição sobre a folha?', '60 meses (CF, art. 195, §11).'], ['O que foi o salário-base?', 'Escala antiga de contribuição de autônomos e facultativos, extinta pela Lei 10.666/2003.'], ['Quando se reajusta o teto do salário de contribuição?', 'Na mesma data e com os mesmos índices dos benefícios.'], ['Declaração previdenciária da empresa tem que efeito?', 'Confissão de dívida, suficiente para exigir o crédito.']],
    [['Empregado foi admitido no dia 16 de um mês de 30 dias. Naquele mês, seu salário de contribuição será', ['proporcional aos dias trabalhados.', 'o salário mensal integral.', 'o salário mínimo integral.', 'o teto do regime.', 'zero, por não completar o mês.'], 'Lei 8.212, art. 28, §1º.'],
    ['Lei ordinária permitiu parcelar em 120 meses a contribuição patronal sobre a folha. Essa lei', ['viola o limite constitucional de 60 meses.', 'é válida, pois o tema é livre.', 'é válida se houver garantia.', 'só seria inválida se fosse estadual.', 'é válida para pequenas empresas em geral.'], 'CF, art. 195, §11, na redação da EC 103/2019.']]);

  // ===== Legislação Tributária =====
  mais('leg2', 'Bases correntes e dinheiro no exterior', `**Sistema de bases correntes**: o imposto é pago **durante o ano**, conforme a renda aparece, e não só na declaração. Funciona por:
- **Retenção na fonte** (salário).
- **Carnê-leão** (recebido de pessoa física ou do exterior).
- **Complementação mensal**, chamada mensalão: **opcional**, para quem tem mais de uma fonte.
O **ajuste anual** confere a conta no fim.
**Aplicações e empresas no exterior** (Lei 14.754/2023):
- Rendimentos declarados **em separado**, com alíquota única de **15%** ao ano, **sem deduções**.
- **Entidade controlada** no exterior, nas hipóteses da lei: o lucro é tributado em **31 de dezembro**, mesmo **sem distribuição**.
- Controle: mais de **50%** do capital ou poder de decidir, sozinho ou com pessoas vinculadas.`,
    { k: 'flow', t: 'O ano do imposto de renda', n: [['calendar-days', 'Todo mês', 'Fonte retém ou a pessoa paga o carnê-leão.'], ['wallet', 'Mensalão', 'Quem tem várias fontes pode antecipar mais, por opção.'], ['calculator', '31 de dezembro', 'Completa-se o fato gerador anual.'], ['file-text', 'Declaração', 'Ajuste: paga a diferença ou recebe restituição.']] },
    [['O que é o sistema de bases correntes?', 'Pagar o imposto ao longo do ano, conforme os rendimentos são recebidos.'], ['Carnê-leão x mensalão?', 'Carnê-leão é obrigatório; mensalão é complementação opcional.'], ['Alíquota anual das aplicações no exterior da pessoa física?', '15%, sem deduções (Lei 14.754/2023).']],
    [['Residente no Brasil tem aplicação financeira no exterior que rendeu R$ 20 mil no ano. Conforme a Lei 14.754/2023, o rendimento', ['é tributado a 15%, sem deduções.', 'entra na tabela progressiva, com deduções.', 'é isento até ser trazido ao país.', 'é tributado a 27,5% na fonte.', 'paga carnê-leão mensal.'], 'Lei 14.754/2023, art. 2º, §1º: 15% no ajuste anual, declarado em separado.']]);

  mais('leg3', 'Lucro no exterior e preços de transferência', `**Lucros no exterior** (Lei 12.973/2014):
- **Controlada**: o lucro entra na base do IRPJ e da CSLL da controladora em **31 de dezembro**, na proporção da participação, **mesmo sem distribuição**.
- **Coligada**: em regra, quando o lucro é **disponibilizado**, atendidas as condições da lei.
- **Imposto pago lá fora** pode ser abatido até o **limite** do que seria devido aqui sobre o mesmo lucro.
- **Prejuízo** no exterior **não** reduz o lucro apurado no Brasil.
**Preços de transferência** (Lei 14.596/2023): empresas **relacionadas** devem contratar como fariam partes independentes. É o princípio ***arm's length***. Evita mandar lucro para país de imposto baixo.
**Métodos**: usa-se o **mais apropriado**:
- **PIC**: preço independente comparável.
- **PRL**: preço de revenda menos lucro.
- **MCL**: custo mais lucro.
- **MLT**: margem líquida da transação.
- **MDL**: divisão do lucro.
- Outros, se nenhum desses servir.`,
    { k: 'bars', t: 'Venda à empresa irmã no exterior: preço de mercado R$ 100', n: [['Preço de mercado', 100, 'R$ 100'], ['Preço praticado', 60, 'R$ 60'], ['Ajuste na base', 40, 'R$ 40']] },
    [['Lucro de controlada no exterior: quando se tributa?', 'Em 31 de dezembro do ano da apuração, mesmo sem distribuição.'], ['O que é arm\'s length?', 'Preço que partes não relacionadas praticariam em condições comparáveis.'], ['Métodos de preços de transferência?', 'PIC, PRL, MCL, MLT, MDL e outros, escolhendo o mais apropriado.'], ['Prejuízo de filial no exterior abate lucro no Brasil?', 'Não.']],
    [['Companhia brasileira vende à sua controlada no exterior por R$ 60 um produto que venderia a terceiros por R$ 100. Para o IRPJ,', ['ajusta-se a base ao preço entre independentes.', 'aceita-se o preço contratado, por ser livre a negociação.', 'a venda é nula.', 'aplica-se o lucro arbitrado.', 'o ajuste depende de ordem judicial.'], 'Lei 14.596/2023, art. 2º: termos de partes não relacionadas em transações comparáveis.'],
    ['Controladora brasileira tem 80% de controlada no exterior, que lucrou e nada distribuiu. O lucro correspondente', ['é tributado no Brasil em 31 de dezembro.', 'só é tributado quando distribuído.', 'é isento por ser do exterior.', 'é tributado apenas pela CSLL.', 'só é tributado se remetido em moeda.'], 'Lei 12.973/2014, art. 77.']]);

  mais('leg3', 'Coligadas, ágio e reorganizações', `**Equivalência patrimonial (MEP)**: o investimento em **controlada ou coligada** acompanha o patrimônio líquido da investida.
- **Coligada**: há **influência significativa**, presumida com **20%** ou mais dos votos, sem controle.
- No lucro real, o ganho de equivalência é **excluído** e a perda é **adicionada**: não mexe no imposto.
- **Dividendo recebido** reduz o investimento.
**Custo na compra** divide-se em: valor patrimonial, **mais-valia** (valor justo dos bens) e ***goodwill*** (rentabilidade futura).
***Goodwill***: depois de incorporação, fusão ou cisão, pode ser excluído do lucro real em no máximo **1/60 por mês**, se a compra foi entre partes **independentes**.
**Reorganizações** (Lei 6.404):
- **Incorporação**: uma empresa **absorve** outra, que se extingue.
- **Fusão**: duas ou mais se unem e formam empresa **nova**.
- **Cisão**: transfere patrimônio a outra. **Total** extingue; **parcial** só reduz.
**Efeitos fiscais**: a extinta levanta balanço e entrega declaração até o **último dia útil do mês seguinte**. A sucessora **não aproveita o prejuízo fiscal** da sucedida. Na cisão **parcial**, a cindida mantém o prejuízo na proporção do patrimônio que ficou.`,
    { k: 'sort', t: 'Que reorganização é essa?', b: ['Incorporação', 'Fusão', 'Cisão'], i: [['A absorve B, e B desaparece', 0], ['A e B desaparecem e nasce C', 1], ['A separa uma fábrica e entrega a B', 2], ['A divide todo o patrimônio entre B e C e se extingue', 2], ['Banco compra e absorve corretora', 0]] },
    [['Fusão x incorporação?', 'Fusão cria empresa nova; na incorporação, uma absorve a outra.'], ['Sucessora aproveita prejuízo fiscal da incorporada?', 'Não.'], ['Ganho de equivalência patrimonial no lucro real?', 'É excluído. A perda é adicionada.'], ['Ritmo máximo de aproveitamento fiscal do goodwill?', '1/60 por mês, após a reorganização e em compra entre partes independentes.']],
    [['A empresa Alfa, com lucro, incorporou a Beta, que tinha prejuízo fiscal acumulado. Esse prejuízo', ['não pode ser compensado por Alfa.', 'pode ser compensado sem limite.', 'pode ser compensado até 30%.', 'pode ser vendido a terceiros.', 'vira crédito de PIS e Cofins.'], 'Decreto-Lei 2.341/1987, art. 33: a sucessora não compensa prejuízo da sucedida.'],
    ['Companhia reconheceu R$ 50 mil de resultado positivo de equivalência patrimonial. Na apuração do lucro real, o valor é', ['excluído do lucro líquido.', 'adicionado ao lucro líquido.', 'tributado à alíquota de 15%.', 'compensado até 30%.', 'tratado como receita financeira.'], 'O ganho de equivalência é ajuste contábil e não compõe o lucro real.']]);

  mais('leg7', 'Apurar, atrasar e receber de volta', `**Apuração da CBS** (LC 214/2025, arts. 42 a 46):
- **Mensal** e **consolidada**: soma todos os estabelecimentos.
- Pagamento e pedido de ressarcimento em **um único** estabelecimento.
- **Apuração assistida**: a Receita pode apresentar o cálculo pronto, com base nas notas eletrônicas. O contribuinte **ajusta** sobre ele.
**Pagou atrasado** (art. 29): **juros** pela Selic e **multa de mora** por dia de atraso, limitada a **20%**.
**Pagou a mais** (art. 38): restituição só se a operação **não gerou crédito** para o comprador e se respeitado o art. 166 do CTN (quem suportou o encargo).
**Saldo credor: ressarcimento** (art. 39). Prazo para o fisco decidir:
- **30 dias**: contribuinte em programa de conformidade.
- **60 dias**: pedido dentro dos parâmetros da lei.
- **180 dias**: os demais.
Passou o prazo sem resposta: o crédito é pago em **15 dias**. Ressarcir não impede fiscalizar depois.`,
    { k: 'bars', t: 'Prazo para decidir o ressarcimento da CBS', n: [['Programa de conformidade', 30, '30 dias'], ['Dentro dos parâmetros', 60, '60 dias'], ['Demais casos', 180, '180 dias']] },
    [['Período de apuração da CBS?', 'Mensal, consolidando todos os estabelecimentos.'], ['Prazos para decidir o ressarcimento?', '30, 60 ou 180 dias, conforme o caso.'], ['Fisco não respondeu ao pedido no prazo. E agora?', 'O crédito é ressarcido nos 15 dias seguintes.'], ['Limite da multa de mora da CBS?', '20%.']],
    [['Contribuinte pagou CBS a maior em venda a outra empresa, que se creditou do valor. A restituição ao vendedor', ['não é devida, pois houve crédito do adquirente.', 'é sempre devida em dobro.', 'independe de quem suportou o encargo.', 'depende só do pagamento em atraso.', 'deve ser feita ao adquirente em dinheiro.'], 'LC 214/2025, art. 38, I.'],
    ['Uma rede tem 12 lojas da mesma pessoa jurídica no regime regular. A apuração da CBS será', ['consolidada, com pagamento centralizado.', 'separada por loja.', 'separada por estado.', 'anual, por estabelecimento.', 'feita só pela maior loja, sem as demais.'], 'LC 214/2025, art. 42.']]);

  mais('leg8', 'Abrir, fechar, declarar e repassar', `**Abertura**: processo **único**, simplificado e de preferência eletrônico, sem exigir **certidão de quitação** de tributos.
**Baixa** (LC 123, art. 9º): pode ser feita **mesmo com débitos** ou declarações pendentes. As dívidas **não somem**: podem ser cobradas depois, com responsabilidade **solidária** de titulares, sócios e administradores do período.
**Recolhimento**: guia única (**DAS**). A **matriz** recolhe pelas filiais.
**Repasse** (art. 22): o Comitê Gestor do Simples define como o dinheiro chega a cada dono: ISS ao município, ICMS ao estado, contribuição patronal à previdência, IBS ao comitê gestor do IBS.
**Obrigações acessórias**:
- Emitir **nota** e guardar documentos.
- Declarar à Receita: a declaração é **confissão de dívida**.
- Manter **livro-caixa**. O MEI comprova a receita de forma simplificada.
**Créditos**: a optante, em regra, **não toma** crédito dos tributos do Simples. Quem **compra** dela pode ter crédito de ICMS, limitado ao que ela efetivamente pagou.`,
    { k: 'sort', t: 'Verdadeiro ou falso no Simples', b: ['Verdadeiro', 'Falso'], i: [['Dá para baixar a empresa com dívida', 0], ['A baixa perdoa os débitos', 1], ['A matriz recolhe pelas filiais', 0], ['A declaração é confissão de dívida', 0], ['Cada filial emite sua própria guia', 1]] },
    [['Pode dar baixa em ME com tributo atrasado?', 'Sim. O débito continua e os sócios respondem solidariamente.'], ['Quem recolhe o DAS de empresa com filiais?', 'A matriz.'], ['Declaração do Simples tem que efeito?', 'Confissão de dívida, suficiente para cobrar.']],
    [['Sócios pediram a baixa de microempresa com tributos em atraso. Conforme a LC 123/2006, a baixa', ['é possível, e os débitos podem ser cobrados depois.', 'depende de quitação prévia de todos os débitos com a Fazenda.', 'extingue os débitos.', 'exige autorização judicial.', 'só cabe após cinco anos.'], 'LC 123, art. 9º, caput e §§4º e 5º.']]);

  mais('leg8', 'Omissão de receita e cobrança', `**Omissão de receita** (LC 123, art. 34): valem no Simples **todas as presunções** das leis de cada tributo. Exemplo: **depósito bancário sem origem comprovada** (Lei 9.430, art. 42).
- Se a empresa atua com ICMS **e** ISS e não se sabe a origem, usa-se a **maior alíquota** da lei (art. 39, §2º).
**Sinais que excluem de ofício** (art. 29):
- **Despesas** mais de **20%** acima do dinheiro que entrou.
- **Compras** acima de **80%** dos ingressos, salvo aumento de estoque justificado.
**Autorregularização**: o fisco pode avisar antes. O aviso **não** inicia fiscalização.
**Atraso e multa** (art. 35): seguem as regras de juros e multa do **imposto de renda**, até para ICMS e ISS.
**Processo administrativo** (art. 39): julga o órgão de **quem lançou**, indeferiu a opção ou excluiu. No IBS, atuam estados e municípios por meio do comitê gestor.
**Justiça** (art. 41): a ação corre contra a **União**, pela **PGFN**. Exceção: mandado de segurança contra autoridade estadual ou municipal, entre outras.`,
    { k: 'cmp', t: 'Quem julga e quem responde?', h: ['Situação', 'Quem'], r: [['Exclusão feita pela Receita', 'Julgadores da União'], ['Lançamento de ISS pelo município', 'Órgão julgador do município'], ['Ação judicial sobre o Simples, em regra', 'União, pela PGFN'], ['Mandado de segurança contra auditor estadual', 'O estado']] },
    [['Compras acima de quanto dos ingressos excluem do Simples?', '80%, salvo aumento de estoque justificado.'], ['Omissão de receita de origem desconhecida, com ICMS e ISS?', 'Autua-se pela maior alíquota da lei.'], ['Aviso para autorregularização inicia fiscalização?', 'Não.']],
    [['Uma optante recebeu depósitos bancários cuja origem não comprovou, mesmo intimada. Os valores', ['presumem-se receita omitida.', 'são ignorados no Simples.', 'só importam para o ICMS.', 'dependem de confissão da empresa.', 'são tributados como ganho de capital.'], 'LC 123, art. 34, combinado com a Lei 9.430/1996, art. 42.'],
    ['Empresa quer discutir na Justiça tributos do Simples lançados pela Receita Federal. Em regra, a ação é proposta contra', ['a União.', 'o Comitê Gestor.', 'o município da sede.', 'o estado e o município juntos.', 'o INSS.'], 'LC 123, art. 41.']]);

  // ===== Aduaneira =====
  mais('adu1', 'Cooperação entre os órgãos', `**Precedência da aduana** (Regulamento Aduaneiro, art. 17): em portos, aeroportos, fronteiras e recintos alfandegados, a autoridade aduaneira vem **antes** das demais. Isso significa:
- Os outros órgãos **auxiliam de imediato**, com pessoas, equipamentos ou instalações, quando ela pede.
- Ela disciplina entrada, permanência e saída de pessoas, veículos e mercadorias, no que interessa à Fazenda.
**Não confunda**: precedência não é tirar a competência alheia. Anvisa, Vigiagro e outros **continuam decidindo** sobre saúde e agropecuária.
**Acesso livre** (art. 24): a autoridade entra em qualquer dependência do porto, embarcação ou local com mercadoria estrangeira, e pode pedir **força pública**.
**Como coordenam na prática**: **janela única** (Portal Único), dados compartilhados e inspeção **conjunta** quando possível.
**Só por local alfandegado** entram e saem mercadorias. Exceções: **dutos e linhas de transmissão** ligados ao exterior e outros casos previstos.`,
    { k: 'flow', t: 'Uma carga de queijo chega ao porto', n: [['ship', 'Chegada', 'O transportador informa a carga nos sistemas.'], ['building-2', 'Vigiagro', 'Decide sobre a parte agropecuária.'], ['shield-check', 'Receita Federal', 'Tem precedência no recinto e controla a mercadoria e os tributos.'], ['circle-check', 'Liberação', 'Só sai com o controle aduaneiro concluído e a anuência exigida.']] },
    [['O que é a precedência da autoridade aduaneira?', 'Atuar antes das demais na zona controlada, com auxílio imediato dos outros órgãos.'], ['Gás por duto precisa entrar por ponto alfandegado?', 'Não. Dutos e linhas de transmissão são exceção, sob controle da Receita.']],
    [['Em um porto alfandegado, a autoridade aduaneira requisitou apoio de outro órgão para uma ação fiscal. O órgão', ['deve prestar auxílio imediato.', 'pode recusar por falta de hierarquia.', 'só ajuda com ordem judicial.', 'perde sua competência legal.', 'deve esperar autorização da Camex.'], 'Regulamento Aduaneiro, art. 17, §1º, I.']]);

  mais('adu2', 'Quem atua no despacho: despachante e perito', `**Atividades ligadas ao despacho** (Regulamento, art. 808): preparar e apresentar documentos, assiná-los, receber intimações, acompanhar a conferência e a retirada de amostras, receber a mercadoria liberada.
**Quem pode representar o importador ou exportador** (art. 809):
- **Dirigente ou empregado** com vínculo **exclusivo** e procuração.
- **Servidor designado**, para órgão público.
- O **próprio interessado**, se pessoa física.
- **Despachante aduaneiro**, em qualquer caso.
**Despachante** (art. 810): **pessoa física** inscrita na Receita. Exige **2 anos** como ajudante registrado, ensino médio, maioridade, ausência de condenação a pena de prisão e aprovação em **exame**. Combina **livremente** os honorários e não tem vínculo funcional com a administração.
**Assinar termo de responsabilidade** pelo cliente pede **cláusula expressa** na procuração.
**Outros serviços**:
- **Transporte multimodal** internacional: habilitação por **10 anos**, prorrogável.
- **Unitização** de carga em recinto alfandegado: agente **credenciado**.
- **Perícia**: laboratórios da Receita, órgãos públicos ou técnicos credenciados. O interessado pode ter **assistente técnico** próprio.`,
    { k: 'sort', t: 'Requisito para ser despachante?', b: ['Exigido', 'Não exigido'], i: [['Dois anos como ajudante registrado', 0], ['Curso superior em Direito', 1], ['Aprovação em exame técnico', 0], ['Ensino médio', 0], ['Ser servidor da Receita', 1]] },
    [['Despachante aduaneiro pode ser empresa?', 'Não. O registro é de pessoa física.'], ['Tempo mínimo como ajudante para virar despachante?', '2 anos de registro.'], ['Quem faz perícia de mercadoria?', 'Laboratórios da Receita, órgãos públicos ou técnicos credenciados.'], ['Procuração comum basta para assinar termo de responsabilidade?', 'Não. Precisa de cláusula expressa.']],
    [['Sobre o despachante aduaneiro, é correto afirmar que', ['é pessoa física inscrita em registro da Receita.', 'deve ser servidor público lotado na unidade aduaneira.', 'tem honorários fixados pelo fisco.', 'precisa de curso superior.', 'é sempre obrigatório no despacho.'], 'Regulamento Aduaneiro, art. 810. O próprio interessado ou seu empregado também pode atuar.']]);

  mais('adu3', 'Mercadorias com regra especial', `O Regulamento separa **casos especiais** (a partir do art. 597), nos quais o despacho segue também outra lei:
- **Entorpecentes** e químicos que servem para fabricá-los.
- **Fumo**: regras próprias para cigarros.
- **Marca falsificada**: pode ser **retida**, de ofício ou a pedido do titular da marca.
- **Livros, fonogramas e obras audiovisuais**: proteção ao direito autoral.
- **Réplicas e simulacros de armas** que se confundam com as verdadeiras: **importação vedada**, com exceções legais.
- **Bens sensíveis**: uso militar, nuclear, químico ou biológico.
- **Medicamentos, agrotóxicos, transgênicos, animais e biodiesel**: autorização do órgão da área.
- **Patrimônio cultural**: objeto arqueológico, obras de arte produzidas até o fim da **monarquia** e livros antigos têm **saída controlada ou proibida**.
- **Diamante bruto**: exige certificado do **Processo de Kimberley**.
**Remessa postal**: também passa por controle aduaneiro.`,
    { k: 'cmp', t: 'Qual é o cuidado?', h: ['Mercadoria', 'Regra'], r: [['Tênis com marca falsa', 'Retenção, de ofício ou a pedido do titular'], ['Pistola de brinquedo idêntica à real', 'Importação vedada, com exceções'], ['Diamante bruto', 'Certificado de Kimberley'], ['Quadro brasileiro do Império', 'Saída do país proibida, com exceções']] },
    [['Quem pode provocar a retenção de produto com marca falsificada?', 'A própria aduana, de ofício, ou o titular da marca, a pedido.'], ['Que certificado acompanha o diamante bruto?', 'O do Processo de Kimberley.']],
    [['Na conferência de tênis importados, há indício de marca falsificada. A autoridade aduaneira', ['pode reter a mercadoria de ofício.', 'só age a pedido do titular.', 'deve liberar e avisar a polícia.', 'depende de sentença penal.', 'aplica só multa de mora.'], 'Regulamento Aduaneiro, art. 605: retenção de ofício ou a requerimento do interessado.']]);

  mais('adu5', 'CBS na importação: isenção, suspensão e remessas', `**Isentos** (LC 214/2025, art. 94):
- **Bagagem** de viajantes e tripulantes.
- **Remessa** isenta de II, entre **pessoas físicas** e **sem plataforma digital**.
**Remessa por plataforma**: a **plataforma**, mesmo estrangeira, é **responsável** pelo pagamento. Se ela **não pagar**, o **destinatário** responde junto (art. 97).
**Suspensão**: enquanto o bem estiver em regime aduaneiro especial:
- **Trânsito** (art. 84).
- **Depósito** (art. 85).
- **Permanência temporária** (art. 88).
- **Aperfeiçoamento** (art. 90).
**ZPE** (art. 99): máquinas e equipamentos para o ativo imobilizado têm **suspensão**.
**Bens de capital** (art. 109): ato conjunto pode suspender. Incorporado ao imobilizado, vira **alíquota zero**. Se não for, paga-se tudo, com multa e juros.
**Pagamento** (art. 76): **até a entrega** do bem. O importador pode **antecipar** para o registro da declaração.
**Exportação**: imune, com manutenção dos créditos.`,
    { k: 'sort', t: 'CBS na entrada: isento, suspenso ou paga?', b: ['Isento', 'Suspenso', 'Paga'], i: [['Mala do viajante', 0], ['Carga em trânsito aduaneiro', 1], ['Compra em plataforma estrangeira', 2], ['Máquina para empresa em ZPE', 1], ['Presente de tia para sobrinho, isento de II, sem plataforma', 0], ['Importação comum para revenda', 2]] },
    [['Quem responde pela CBS em compra por plataforma estrangeira?', 'A plataforma digital, ainda que domiciliada no exterior.'], ['CBS em regime aduaneiro especial?', 'Fica suspensa enquanto o bem estiver no regime.'], ['Suspensão sobre bem de capital vira o quê?', 'Alíquota zero, após a incorporação ao ativo imobilizado.']],
    [['Empresa importa uma máquina sob admissão temporária. Enquanto o regime durar, a CBS da importação', ['fica suspensa.', 'é paga em dobro.', 'é isenta de modo definitivo.', 'é cobrada no registro.', 'é substituída pelo Imposto Seletivo.'], 'LC 214/2025, art. 88.']]);

  mais('adu9', 'Autorregularização e OEA na LC 225', `**Autorregularização aduaneira** (LC 225/2026, art. 39): a Receita avisa que há **divergência** nos dados, e o interveniente **corrige** antes de ser autuado.
- O aviso **não** inicia fiscalização **nem tira a espontaneidade**.
- É **proibida** se houver **dolo**.
**Denúncia espontânea x autorregularização**: na primeira, a iniciativa é **do contribuinte**. Na segunda, a **Receita aponta** o problema e dá a chance de corrigir.
**OEA na lei** (arts. 33 a 38). Critérios:
- Histórico de cumprimento.
- Controle interno dos registros.
- Solvência e regularidade fiscal.
- Segurança da cadeia de suprimentos e gestão de riscos.
**Devedor contumaz** não entra.
**Pagamento diferido**: benefício que adia, em regra até o **dia 20 do mês seguinte**, tributos como II, IPI, CIDE e taxa Siscomex. A Receita pode estender ao AFRMM.`,
    { k: 'cmp', t: 'Duas formas de se corrigir', h: ['', 'Denúncia espontânea', 'Autorregularização'], r: [['Quem começa', 'O contribuinte', 'A Receita, com um aviso'], ['Momento', 'Antes da fiscalização', 'Antes da autuação'], ['Se houver dolo', 'Segue as regras do CTN', 'Vedada']] },
    [['O aviso de autorregularização tira a espontaneidade?', 'Não, nem inicia procedimento fiscal (LC 225/2026, art. 39).'], ['Devedor contumaz pode ser OEA?', 'Não. A LC 225/2026 veda.'], ['O que é o pagamento diferido do OEA?', 'Adiar tributos da importação, em regra até o dia 20 do mês seguinte.']],
    [['Importador recebeu comunicação da Receita sobre divergência em suas declarações, passível de correção. Essa comunicação', ['não caracteriza início de procedimento fiscal.', 'equivale a auto de infração.', 'afasta a espontaneidade.', 'aplica a pena de perdimento.', 'vale como resposta mesmo em caso de fraude comprovada.'], 'LC 225/2026, art. 39, §§2º e 3º.']]);

  // ===== Contabilidade =====
  mais('cont4', 'Exaustão, amortização e mudança de estimativa', `**Exaustão**: recurso natural que se esgota. Calcula-se pela **quantidade extraída**.
- Mina que custou R$ 1.000.000, com 500 mil toneladas. Extraiu 50 mil no ano: 10%. Exaustão: **R$ 100.000**.
**Amortização**: intangível de vida definida. Usa o **menor** prazo entre o contrato e a vida econômica.
- Licença de R$ 60.000 por 5 anos: **R$ 12.000** por ano.
**Vida útil mudou no meio do caminho**: recalcula **para frente**.
- Máquina de R$ 100.000, sem residual, 10 anos. Após 4 anos, valor contábil de R$ 60.000.
- Nova estimativa: restam só 3 anos. Nova cota: 60.000 ÷ 3 = **R$ 20.000** por ano.
**Lançamento**: débito em despesa (ou custo), crédito em depreciação, amortização ou exaustão **acumulada**, que é retificadora do ativo.
**Primeiro ano**: conte só os **meses** em que o bem esteve disponível.`,
    { k: 'bars', t: 'A máquina ano a ano: valor contábil', n: [['Compra', 100, 'R$ 100 mil'], ['Fim do ano 4', 60, 'R$ 60 mil'], ['Fim do ano 5', 40, 'R$ 40 mil'], ['Fim do ano 6', 20, 'R$ 20 mil'], ['Fim do ano 7', 0, 'R$ 0']] },
    [['Exaustão se calcula com base em quê?', 'Na quantidade extraída sobre a quantidade total do recurso.'], ['Mudou a vida útil: corrige o passado?', 'Não. Divide-se o valor contábil atual pela vida restante.']],
    [['Equipamento de R$ 120.000, sem valor residual, é depreciado em 10 anos pelo método linear. Após 5 anos, estima-se que restem 3 anos de uso. A nova despesa anual será de', ['R$ 20.000.', 'R$ 12.000.', 'R$ 40.000.', 'R$ 15.000.', 'R$ 24.000.'], 'Valor contábil: 120.000 − 60.000 = 60.000. Dividido por 3 anos: 20.000.'],
    ['Uma mina custou R$ 800.000 e tem 400 mil toneladas. No ano, extraíram-se 30 mil. A exaustão é de', ['R$ 60.000.', 'R$ 30.000.', 'R$ 80.000.', 'R$ 53.333.', 'R$ 24.000.'], '30 ÷ 400 = 7,5%. E 7,5% de 800.000 = 60.000.']]);

  mais('cont8', 'Quanto vale cada item e quem deve apresentar', `**Ativo** (Lei 6.404, art. 183):
- **Instrumento financeiro para negociar ou vender**: **valor justo**.
- **Demais aplicações e créditos**: custo atualizado, reduzido ao **valor provável de realização**, se menor.
- **Estoques**: custo, ou valor de mercado **se menor**.
- **Participações sem equivalência**: custo menos perda **permanente**.
- **Imobilizado**: custo menos depreciação, amortização ou exaustão.
- **Intangível**: custo menos amortização.
- **Longo prazo**: ajuste a **valor presente**; no curto, se relevante.
**Passivo** (art. 184): valor **atualizado até o balanço**. Dívida em moeda estrangeira: câmbio **da data do balanço**. Não circulante: **valor presente**.
**Obrigatórias pela Lei 6.404** (art. 176): balanço, DLPA, DRE e **DFC**. A **DVA**, só para companhia **aberta**. A DLPA pode vir dentro da **DMPL**.
**DRA e DMPL**: exigidas pelas **normas contábeis** (NBC TG 26).
As demonstrações trazem os valores do **ano anterior**, lado a lado.`,
    { k: 'sort', t: 'Por qual valor entra no balanço?', b: ['Valor justo', 'Custo ajustado', 'Valor presente'], i: [['Ações compradas para negociar', 0], ['Terreno da fábrica', 1], ['Conta a receber em 3 anos', 2], ['Software com vida definida', 1], ['Financiamento de longo prazo', 2], ['Derivativo', 0]] },
    [['Dívida em dólar: qual câmbio no balanço?', 'O da data do balanço (Lei 6.404, art. 184, II).'], ['Demonstrações obrigatórias pela Lei 6.404?', 'Balanço, DLPA, DRE e DFC. A DVA, se companhia aberta.'], ['Ações para negociação: qual critério?', 'Valor justo.'], ['DRA é exigida por quem?', 'Pelas normas contábeis (NBC TG 26), e não pela Lei 6.404.']],
    [['Empresa deve US$ 10.000. O dólar estava a R$ 5,00 na contratação e a R$ 5,40 na data do balanço. O passivo será apresentado por', ['R$ 54.000.', 'R$ 50.000.', 'R$ 52.000.', 'R$ 4.000.', 'R$ 58.000.'], 'Converte-se pela taxa da data do balanço: 10.000 × 5,40.'],
    ['Conforme a Lei 6.404/1976, só a companhia aberta é obrigada a elaborar a', ['demonstração do valor adicionado.', 'demonstração dos fluxos de caixa.', 'demonstração do resultado.', 'demonstração de lucros acumulados.', 'demonstração do balanço patrimonial.'], 'Lei 6.404, art. 176, V.']]);
})();
