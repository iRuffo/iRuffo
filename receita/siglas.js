// Siglas: tocar numa sigla mostra o nome por extenso e o que ela é.
// Para acrescentar uma, ponha uma linha na lista: SIGLA | nome por extenso | explicação.
(function () {
  const LISTA = `
CBS|Contribuição sobre Bens e Serviços|Tributo federal novo, da reforma tributária. Entra no lugar do PIS e da Cofins e incide sobre o consumo.
IBS|Imposto sobre Bens e Serviços|Imposto novo de estados e municípios, da reforma tributária. Vai substituir, aos poucos, o ICMS e o ISS.
IS|Imposto Seletivo|Imposto federal novo sobre produtos que fazem mal à saúde ou ao meio ambiente, como cigarro e bebida alcoólica. É o "imposto do pecado".
IVA|Imposto sobre Valor Agregado|Modelo de imposto sobre o consumo em que cada empresa paga só sobre o valor que acrescentou. No Brasil, ele é duplo: CBS e IBS.
CSLL|Contribuição Social sobre o Lucro Líquido|Contribuição federal que a empresa paga sobre o lucro, junto com o IRPJ. O dinheiro vai para a seguridade social.
CSL|Contribuição Social sobre o Lucro|É a mesma CSLL: contribuição federal sobre o lucro das empresas.
PIS|Programa de Integração Social|Contribuição federal sobre a receita das empresas. Financia o seguro-desemprego e o abono salarial. Será substituída pela CBS.
Pasep|Programa de Formação do Patrimônio do Servidor Público|É o "irmão" do PIS no setor público. Por isso aparecem juntos: PIS/Pasep.
Cofins|Contribuição para o Financiamento da Seguridade Social|Contribuição federal sobre a receita das empresas, para saúde, previdência e assistência social. Será substituída pela CBS.
CIDE|Contribuição de Intervenção no Domínio Econômico|Tributo federal usado para intervir em um setor da economia. O exemplo mais comum é a CIDE dos combustíveis.
II|Imposto de Importação|Imposto federal pago quando um produto estrangeiro entra no Brasil.
IE|Imposto de Exportação|Imposto federal sobre a saída de produtos do Brasil. Poucos produtos pagam.
IPI|Imposto sobre Produtos Industrializados|Imposto federal cobrado quando o produto sai da fábrica ou é importado.
IOF|Imposto sobre Operações Financeiras|Imposto federal sobre crédito, câmbio, seguro e títulos. Aparece em empréstimos e em compras no exterior.
IR|Imposto de Renda|Imposto federal sobre o que pessoas e empresas ganham.
IRPF|Imposto de Renda da Pessoa Física|O imposto de renda que as pessoas pagam sobre salário e outros ganhos.
IRPJ|Imposto de Renda da Pessoa Jurídica|O imposto de renda que as empresas pagam sobre o lucro.
ITR|Imposto sobre a Propriedade Territorial Rural|Imposto federal pago por quem tem terra na zona rural.
ICMS|Imposto sobre Circulação de Mercadorias e Serviços|Imposto estadual sobre venda de mercadorias, transporte entre cidades ou estados e comunicação.
ITCMD|Imposto sobre Transmissão Causa Mortis e Doação|Imposto estadual pago ao receber herança ou doação.
IPVA|Imposto sobre a Propriedade de Veículos Automotores|Imposto estadual que o dono do veículo paga todo ano.
ISS|Imposto sobre Serviços|Imposto municipal sobre serviços, como salão de beleza, oficina e consultoria.
IPTU|Imposto sobre a Propriedade Predial e Territorial Urbana|Imposto municipal pago por quem tem imóvel na cidade.
ITBI|Imposto sobre a Transmissão de Bens Imóveis|Imposto municipal pago na compra de um imóvel.
AFRMM|Adicional ao Frete para Renovação da Marinha Mercante|Contribuição federal cobrada sobre o frete do transporte por navio.
RAT|Riscos Ambientais do Trabalho|Contribuição da empresa para custear benefícios por acidente de trabalho: 1%, 2% ou 3%, conforme o risco da atividade.
GILRAT|Grau de Incidência de Incapacidade Laborativa decorrente dos Riscos Ambientais do Trabalho|É o nome completo do RAT: contribuição da empresa conforme o risco de acidente.
FAP|Fator Acidentário de Prevenção|Número de 0,5 a 2 que multiplica o RAT. Empresa com menos acidentes paga menos.
DAS|Documento de Arrecadação do Simples Nacional|Guia única em que a empresa do Simples paga vários tributos de uma vez.
JCP|Juros sobre o Capital Próprio|Forma de a empresa remunerar os sócios, parecida com dividendo, mas que pode reduzir o lucro tributado.
RFB|Receita Federal do Brasil|Órgão que cobra e fiscaliza os tributos federais e controla a aduana. É o órgão do seu concurso.
PGFN|Procuradoria-Geral da Fazenda Nacional|Os advogados da União na área fiscal. Cobram a dívida ativa.
CARF|Conselho Administrativo de Recursos Fiscais|Julga, fora da Justiça, os recursos de quem discorda de uma cobrança da Receita. É a segunda instância.
DRJ|Delegacia de Julgamento da Receita Federal|Primeira instância que julga a defesa (impugnação) contra uma cobrança da Receita.
CSRF|Câmara Superior de Recursos Fiscais|Última instância dentro do CARF. Resolve quando as turmas decidem de forma diferente.
PAF|Processo Administrativo Fiscal|O processo em que o contribuinte discute uma cobrança com a própria Receita, sem ir à Justiça.
CDA|Certidão de Dívida Ativa|Documento que comprova a dívida com o governo e permite cobrar na Justiça.
CTN|Código Tributário Nacional|A lei com as regras gerais dos tributos (Lei 5.172/1966).
CF|Constituição Federal|A lei mais importante do país, de 1988. Nenhuma outra pode contrariá-la.
EC|Emenda Constitucional|Mudança feita no texto da Constituição.
LC|Lei Complementar|Lei que exige maioria absoluta no Congresso e trata de temas que a Constituição reserva a ela.
MP|Medida Provisória|Norma do Presidente que vale na hora como lei, mas precisa ser aprovada pelo Congresso para continuar.
CP|Código Penal|Lei que define os crimes e as penas.
SV|Súmula Vinculante|Entendimento do STF que os outros juízes e a Administração são obrigados a seguir.
STF|Supremo Tribunal Federal|Tribunal mais alto do país. Guarda a Constituição.
STJ|Superior Tribunal de Justiça|Tribunal que dá a palavra final sobre as leis federais.
TCU|Tribunal de Contas da União|Fiscaliza o uso do dinheiro público federal e auxilia o Congresso.
PGR|Procurador-Geral da República|Chefe do Ministério Público da União.
OAB|Ordem dos Advogados do Brasil|Entidade que representa e fiscaliza os advogados.
ADI|Ação Direta de Inconstitucionalidade|Ação no STF para derrubar lei federal ou estadual que contraria a Constituição.
ADC|Ação Declaratória de Constitucionalidade|Ação no STF para confirmar que uma lei federal está de acordo com a Constituição.
ADO|Ação Direta de Inconstitucionalidade por Omissão|Ação no STF quando falta uma norma que a Constituição mandou criar.
ADPF|Arguição de Descumprimento de Preceito Fundamental|Ação no STF usada quando as outras não servem. Alcança lei municipal e lei anterior à Constituição.
DF|Distrito Federal|Onde fica Brasília. Cobra impostos de estado e de município.
LAI|Lei de Acesso à Informação|Lei 12.527/2011. Garante a qualquer pessoa pedir informações aos órgãos públicos.
LGPD|Lei Geral de Proteção de Dados|Lei 13.709/2018. Diz como empresas e governo podem usar dados pessoais.
ANPD|Autoridade Nacional de Proteção de Dados|Órgão que fiscaliza o cumprimento da LGPD.
PAD|Processo Administrativo Disciplinar|Processo que apura falta cometida por servidor público.
OS|Organização Social|Entidade privada sem fins lucrativos que faz contrato de gestão com o governo.
OSCIP|Organização da Sociedade Civil de Interesse Público|Entidade privada sem fins lucrativos que faz termo de parceria com o governo.
ONG|Organização Não Governamental|Entidade privada sem fins lucrativos, com finalidade social.
PATI|Presunção de legitimidade, Autoexecutoriedade, Tipicidade e Imperatividade|Macete para lembrar os atributos do ato administrativo.
NoRex|Normativos, Recursos e competência Exclusiva|Macete para lembrar o que não pode ser delegado.
INSS|Instituto Nacional do Seguro Social|Autarquia que paga aposentadorias, pensões e auxílios.
RGPS|Regime Geral de Previdência Social|A previdência dos trabalhadores em geral, paga pelo INSS.
RPPS|Regime Próprio de Previdência Social|A previdência dos servidores públicos de cargo efetivo.
CNPS|Conselho Nacional de Previdência Social|Órgão com governo, aposentados, trabalhadores e empresas, que delibera sobre a previdência.
LOPS|Lei Orgânica da Previdência Social|Lei de 1960 que unificou as regras da previdência.
FGTS|Fundo de Garantia do Tempo de Serviço|Depósito mensal que o empregador faz em nome do empregado. É despesa da empresa.
PGBL|Plano Gerador de Benefício Livre|Previdência privada que pode ser descontada do imposto de renda, até 12% da renda tributável.
MEI|Microempreendedor Individual|Pessoa que trabalha por conta própria e tem empresa simplificada, com receita de até R$ 81 mil por ano.
ME|Microempresa|Empresa com receita de até R$ 360 mil por ano.
EPP|Empresa de Pequeno Porte|Empresa com receita acima de R$ 360 mil e até R$ 4,8 milhões por ano.
CPF|Cadastro de Pessoas Físicas|Número que identifica cada pessoa na Receita.
CNPJ|Cadastro Nacional da Pessoa Jurídica|Número que identifica cada empresa na Receita.
CNAE|Classificação Nacional de Atividades Econômicas|Código que diz qual é a atividade da empresa.
Siscomex|Sistema Integrado de Comércio Exterior|Sistema do governo em que se registram importações e exportações. Há uma taxa pelo uso na importação.
Camex|Câmara de Comércio Exterior|Órgão que define a política de comércio exterior e as alíquotas do II e do IE.
Secex|Secretaria de Comércio Exterior|Órgão que cuida das licenças de importação e exportação e do drawback.
Mercosul|Mercado Comum do Sul|Bloco de países da América do Sul, como Brasil, Argentina, Uruguai e Paraguai.
TEC|Tarifa Externa Comum|Tabela de alíquotas de importação que os países do Mercosul usam para produtos de fora do bloco.
OMC|Organização Mundial do Comércio|Entidade internacional que cuida das regras do comércio entre países.
OMA|Organização Mundial das Aduanas|Entidade internacional que padroniza os procedimentos das alfândegas.
GATT|Acordo Geral sobre Tarifas e Comércio|Acordo internacional que deu origem à OMC. Dele vêm as regras do valor aduaneiro.
AFC|Acordo sobre a Facilitação do Comércio|Acordo da OMC para reduzir a burocracia nas fronteiras.
OEA|Operador Econômico Autorizado|Empresa certificada pela Receita como confiável. Tem menos fiscalização e mais rapidez na aduana.
ZFM|Zona Franca de Manaus|Área com incentivos fiscais para desenvolver a região amazônica.
ZPE|Zona de Processamento de Exportação|Área para empresas voltadas à exportação, com suspensão de tributos.
RTE|Regime de Tributação Especial|Regime da bagagem de viajante: 50% sobre o que passar da cota.
RTS|Regime de Tributação Simplificada|Regime das remessas internacionais, como compras que chegam pelos Correios.
RTU|Regime de Tributação Unificada|Regime para microempresas que trazem mercadoria do Paraguai por terra.
Recof|Regime de Entreposto Industrial sob Controle Informatizado|A indústria importa insumos com tributos suspensos para fabricar e, em boa parte, exportar.
Repetro|Regime aduaneiro especial do setor de petróleo e gás|Permite importar ou usar equipamentos de petróleo e gás com benefício nos tributos.
DU-E|Declaração Única de Exportação|Documento eletrônico em que se registra a exportação.
Duimp|Declaração Única de Importação|Documento eletrônico novo da importação. Substitui a DI e a DSI, por etapas.
DI|Declaração de Importação|Documento em que se registra a importação. Está sendo trocado pela Duimp.
DSI|Declaração Simplificada de Importação|Versão mais simples da DI. Também está sendo trocada pela Duimp.
RE|Registro de Exportação|Documento antigo da exportação, substituído pela DU-E.
DE|Declaração de Exportação|Documento antigo da exportação, substituído pela DU-E.
LPCO|Licenças, Permissões, Certificados e Outros documentos|Módulo do Portal Único onde se pedem as autorizações dos órgãos.
CCT|Controle de Carga e Trânsito|Módulo do Portal Único que acompanha onde a carga está.
BL|Bill of Lading|Conhecimento de carga do transporte por navio. Prova o transporte e, em regra, de quem é a mercadoria.
AWB|Air Waybill|Conhecimento de carga do transporte aéreo.
CRT|Conhecimento de Transporte Internacional por Rodovia|Conhecimento de carga do transporte por caminhão.
FOB|Free on Board (livre a bordo)|Preço da mercadoria sem o frete e o seguro internacionais.
ADA|Ato Declaratório Ambiental|Documento do Ibama que informa as áreas de preservação do imóvel rural, usadas no cálculo do ITR.
PIC|Preço Independente Comparável|Método de preço de transferência: compara com o preço entre empresas sem ligação.
PRL|Preço de Revenda menos Lucro|Método de preço de transferência: parte do preço de revenda e tira a margem de lucro.
MCL|Método do Custo mais Lucro|Método de preço de transferência: parte do custo e soma a margem de lucro.
MLT|Método da Margem Líquida da Transação|Método de preço de transferência: compara a margem líquida de lucro.
MDL|Método da Divisão do Lucro|Método de preço de transferência: divide o lucro entre as empresas do grupo.
PL|Patrimônio Líquido|O que sobra para os donos da empresa: ativo menos passivo.
CMV|Custo das Mercadorias Vendidas|Quanto custaram para a empresa os produtos que ela vendeu.
RCM|Resultado com Mercadorias|O mesmo que lucro bruto: vendas líquidas menos o CMV.
PEPS|Primeiro que Entra, Primeiro que Sai|Forma de avaliar o estoque: o produto mais antigo é considerado vendido primeiro.
UEPS|Último que Entra, Primeiro que Sai|Forma de avaliar o estoque em que o mais novo sai primeiro. É proibida no Brasil.
VRL|Valor Realizável Líquido|Preço de venda estimado, menos os gastos para concluir e vender.
AVP|Ajuste a Valor Presente|Separa os juros embutidos em uma venda ou compra a prazo.
MEP|Método da Equivalência Patrimonial|O valor do investimento acompanha o patrimônio líquido da empresa investida.
NBC|Normas Brasileiras de Contabilidade|Regras que os contadores devem seguir no Brasil.
TG|Técnica Geral|Tipo de norma contábil. "NBC TG 26" é a norma geral de número 26.
IFRS|International Financial Reporting Standards|Normas internacionais de contabilidade.
DRE|Demonstração do Resultado do Exercício|Relatório que mostra se a empresa teve lucro ou prejuízo no período.
DRA|Demonstração do Resultado Abrangente|Soma o resultado do período com ganhos e perdas que vão direto ao PL.
ORA|Outros Resultados Abrangentes|Ganhos e perdas que vão direto ao PL, sem passar pela DRE.
DFC|Demonstração dos Fluxos de Caixa|Mostra de onde o dinheiro veio e para onde foi.
DVA|Demonstração do Valor Adicionado|Mostra a riqueza que a empresa criou e com quem dividiu.
DLPA|Demonstração de Lucros ou Prejuízos Acumulados|Mostra o que foi feito com o lucro acumulado.
DMPL|Demonstração das Mutações do Patrimônio Líquido|Mostra tudo o que mudou no patrimônio líquido no período.
DEAP|Debenturistas, Empregados, Administradores e Partes beneficiárias|Macete para a ordem das participações sobre o lucro.
SPED|Sistema Público de Escrituração Digital|Sistema em que as empresas entregam livros contábeis e fiscais pela internet.
ECD|Escrituração Contábil Digital|Versão digital dos livros contábeis, como o Diário e o Razão.
ECF|Escrituração Contábil Fiscal|Declaração digital em que a empresa mostra como calculou o IRPJ e a CSLL.
LALUR|Livro de Apuração do Lucro Real|Livro em que o lucro contábil é ajustado para calcular o imposto de renda.
Selic|Sistema Especial de Liquidação e de Custódia|Dá nome à taxa básica de juros do país. Corrige os tributos em atraso.
PPA|Plano Plurianual|Lei de 4 anos com as diretrizes, os objetivos e as metas do governo.
LDO|Lei de Diretrizes Orçamentárias|Lei anual com as metas e prioridades. Orienta a LOA.
LOA|Lei Orçamentária Anual|O orçamento do ano: quanto o governo prevê receber e gastar.
DASP|Departamento Administrativo do Serviço Público|Órgão dos anos 1930 que trouxe o modelo burocrático para o governo brasileiro.
PODC|Planejar, Organizar, Dirigir e Controlar|As quatro funções da administração.
PDCA|Plan, Do, Check, Act|Ciclo de melhoria contínua: planejar, fazer, verificar e agir.
SWOT|Strengths, Weaknesses, Opportunities, Threats|Análise de forças, fraquezas, oportunidades e ameaças. Também se chama FOFA.
BSC|Balanced Scorecard|Acompanha a estratégia por quatro lados: financeiro, clientes, processos internos e aprendizado.
OKR|Objectives and Key Results|Objetivo e resultados-chave: aonde chegar e como medir.
SMART|Specific, Measurable, Achievable, Relevant, Time-bound|Boa meta: específica, mensurável, alcançável, relevante e com prazo.
CHA|Conhecimento, Habilidade e Atitude|O que forma uma competência: saber, saber fazer e querer fazer.
EAP|Estrutura Analítica do Projeto|Divide o trabalho do projeto em partes menores.
BPM|Business Process Management|Gestão de processos: mapear, melhorar e acompanhar como o trabalho é feito.
BPMN|Business Process Model and Notation|Conjunto de símbolos para desenhar processos.
FGV|Fundação Getulio Vargas|A banca que faz a prova do seu concurso.
RLM|Raciocínio Lógico-Matemático|Uma das disciplinas da prova.
MDC|Máximo Divisor Comum|O maior número que divide dois ou mais números sem sobrar resto.
IA|Inteligência Artificial|Programas que fazem tarefas que parecem exigir inteligência humana.
LLM|Large Language Model|Modelo de linguagem de grande porte: a IA que escreve textos, como o Claude.
RAG|Retrieval-Augmented Generation|A IA busca documentos antes e responde com base neles.
PLN|Processamento de Linguagem Natural|Área da IA que trabalha com textos e fala.
SQL|Structured Query Language|Linguagem usada para consultar e alterar bancos de dados.
NoSQL|Not Only SQL|Bancos de dados que não usam só tabelas.
DDL|Data Definition Language|Comandos SQL que criam e mudam a estrutura das tabelas.
DML|Data Manipulation Language|Comandos SQL que incluem, alteram e apagam dados.
DQL|Data Query Language|Comando SQL de consulta: o SELECT.
DCL|Data Control Language|Comandos SQL que dão ou tiram permissões.
TCL|Transaction Control Language|Comandos SQL que confirmam ou desfazem uma transação.
SGBD|Sistema Gerenciador de Banco de Dados|Programa que guarda e organiza os dados, como Oracle e PostgreSQL.
ACID|Atomicidade, Consistência, Isolamento e Durabilidade|As quatro garantias de uma transação em banco de dados.
BASE|Basically Available, Soft state, Eventual consistency|Modelo de bancos NoSQL: sempre disponível, e os dados se acertam depois.
CAP|Consistency, Availability, Partition tolerance|Teorema: em falha de rede, é preciso escolher entre consistência e disponibilidade.
OLAP|Online Analytical Processing|Análise de grandes volumes de dados por vários ângulos.
BI|Business Intelligence|Uso de dados e painéis para apoiar decisões.
ETL|Extract, Transform, Load|Extrair, transformar e só depois carregar os dados.
ELT|Extract, Load, Transform|Extrair, carregar e só depois transformar os dados.
CRISP-DM|Cross-Industry Standard Process for Data Mining|Roteiro em etapas para projetos de ciência de dados.
JSON|JavaScript Object Notation|Formato de texto para guardar e trocar dados.
XML|Extensible Markup Language|Formato de texto com marcações. É o da nota fiscal eletrônica.
HDFS|Hadoop Distributed File System|Sistema que guarda arquivos divididos em vários computadores.
IaaS|Infrastructure as a Service|Nuvem em que se aluga a máquina virtual.
PaaS|Platform as a Service|Nuvem que entrega a plataforma pronta para programar.
SaaS|Software as a Service|Nuvem que entrega o programa pronto, como um e-mail na internet.
AWS|Amazon Web Services|Serviço de nuvem da Amazon.
TI|Tecnologia da Informação|Área que cuida de computadores, sistemas e dados.
CIDA|Confidencialidade, Integridade, Disponibilidade e Autenticidade|Macete para os pilares da segurança da informação.
MFA|Multi-Factor Authentication|Entrar com dois ou mais tipos de prova, como senha e digital.
RBAC|Role-Based Access Control|Acesso dado conforme a função da pessoa.
AES|Advanced Encryption Standard|Criptografia com uma única chave.
RSA|Rivest, Shamir e Adleman|Criptografia com um par de chaves, pública e privada. Leva o nome dos criadores.
SHA|Secure Hash Algorithm|Gera um "resumo" que mostra se o arquivo foi alterado.
HTTPS|Hypertext Transfer Protocol Secure|Navegação em sites com os dados cifrados. É a do cadeado.
TLS|Transport Layer Security|A proteção que cifra os dados no HTTPS.
VPN|Virtual Private Network|Túnel cifrado para usar uma rede com segurança pela internet.
PIN|Personal Identification Number|Senha curta, em geral só de números.
SMS|Short Message Service|Mensagem de texto do celular.
PDF|Portable Document Format|Formato de arquivo que aparece igual em qualquer aparelho.`;
  const G = new Map(LISTA.trim().split('\n').map(l => { const [s, n, d] = l.split('|'); return [s, { s, n, d }]; }));
  const nomes = [...G.keys()].sort((a, b) => b.length - a.length).join('|');
  const RE = () => new RegExp(`(?<![\\p{L}\\p{N}_])(${nomes})(?=s?(?![\\p{L}\\p{N}_]))(?! NULL)`, 'gu');
  const app = document.getElementById('app');
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };

  // ---------- Marca as siglas no texto ----------
  const FORA = 'a,select,textarea,input,svg,script,style,code,pre,.sg,.bt';
  const cabe = b => b.classList.contains('carta') || b.textContent.replace(RE(), '').replace(/[^\p{L}\p{N}]/gu, '').length >= 15;
  const marca = raiz => {
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT), nos = [], bs = new Map(); let n;
    while (n = w.nextNode()) {
      const p = n.parentElement; if (!p || !RE().test(n.data) || p.closest(FORA)) continue;
      const b = p.closest('button'); if (b) { if (!bs.has(b)) bs.set(b, cabe(b)); if (!bs.get(b)) continue; }
      nos.push([n, !!b]);
    }
    for (const [n, emB] of nos) {
      const f = document.createDocumentFragment(); let i = 0;
      for (const m of n.data.matchAll(RE())) {
        f.append(n.data.slice(i, m.index)); const s = el('abbr', 'sg', m[1]); s.dataset.s = m[1];
        if (!emB) { s.tabIndex = 0; s.setAttribute('role', 'button'); s.setAttribute('aria-haspopup', 'dialog'); }
        f.append(s); i = m.index + m[1].length;
      }
      f.append(n.data.slice(i));
      // Em caixas flexíveis, cada pedaço viraria uma coluna: mantém o texto junto.
      if (/flex|grid/.test(getComputedStyle(n.parentElement).display)) { const j = document.createElement('bdi'); j.append(f); n.replaceWith(j); } else n.replaceWith(f);
    }
  };
  let obs; const passa = () => { obs.disconnect(); marca(app); obs.observe(app, { childList: true, subtree: true, characterData: true }); };
  obs = new MutationObserver(passa);

  // ---------- Janela com o significado ----------
  const dlg = el('dialog', 'sgd'); dlg.setAttribute('aria-labelledby', 'sgt'); document.body.append(dlg);
  const pe = (...b) => { const d = el('div', 'linha esq'); d.append(...b); return d; };
  const bot = (t, c, f) => { const b = el('button', 'bt ' + c, t); b.type = 'button'; b.onclick = f; return b; };
  const abre = () => { if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; };
  const mostra = (s, volta) => {
    const g = G.get(s); if (!g) return; const t = el('h2', '', g.s); t.id = 'sgt';
    dlg.replaceChildren(t, el('p', 'sgn', g.n), el('p', '', g.d), pe(bot('Entendi', '', () => dlg.close()), bot(volta ? 'Voltar à lista' : 'Ver todas as siglas', 'sec', lista))); abre();
  };
  const limpo = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const lista = () => {
    const t = el('h2', '', 'Todas as siglas'), l = el('label', '', 'Procurar'), i = el('input'), u = el('div', 'sgl'); t.id = 'sgt'; i.type = 'search'; i.autocomplete = 'off'; l.append(i);
    const pinta = () => { const q = limpo(i.value.trim()); const r = [...G.values()].filter(g => !q || limpo(g.s + ' ' + g.n).includes(q)).sort((a, b) => a.s.localeCompare(b.s, 'pt-BR')); u.replaceChildren(...(r.length ? r.map(g => { const b = el('button'); b.type = 'button'; b.append(el('b', '', g.s), el('span', '', g.n)); b.onclick = () => mostra(g.s, true); return b; }) : [el('p', '', 'Nenhuma sigla encontrada.')])); };
    i.oninput = pinta; pinta(); dlg.replaceChildren(t, l, u, pe(bot('Fechar', '', () => dlg.close()))); abre();
  };
  // Na captura, para que tocar na sigla não marque a alternativa nem vire o cartão.
  const toca = e => { const s = e.target.closest?.('.sg'); if (!s) return; e.preventDefault(); e.stopImmediatePropagation(); mostra(s.dataset.s); };
  document.addEventListener('click', toca, true);
  document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('sg')) toca(e); }, true);
  // Com a janela aberta, os atalhos de teclado do app não agem.
  dlg.addEventListener('keydown', e => e.stopPropagation());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  addEventListener('hashchange', () => dlg.open && dlg.close());
  passa();
})();
