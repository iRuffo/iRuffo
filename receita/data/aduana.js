RFB.add([
{ id:'adu1', d:'adu', w:1, t:'Território, recintos e quem atua',
s:[
['Onde a aduana manda', `**Território aduaneiro** é **todo o território nacional** (Regulamento Aduaneiro, Decreto 6.759/2009, art. 2º).
- **Zona primária**: áreas demarcadas em **portos, aeroportos e pontos de fronteira alfandegados**. ZPE também é zona primária para controle.
- **Zona secundária**: **todo o resto**, incluindo águas territoriais e espaço aéreo.
- **Zona de vigilância aduaneira**: faixa na orla ou na fronteira, demarcada pelo **Ministro da Fazenda**, com restrições à circulação.`],
['Recintos alfandegados', `**Alfandegar** é autorizar, por ato da Receita, que ali ocorram estacionamento de veículos do exterior, movimentação, armazenagem e **despacho** sob controle.
- Podem ficar na zona **primária ou secundária**.
- **Porto seco**: recinto de uso público, **fora** da área portuária e do aeroporto. Ali não se instala porto seco.
- Mercadoria só entra e sai do país por local alfandegado, com exceções legais.`],
['Quem participa', `**Governo**:
- **Receita Federal**: administra a aduana. A **Fazenda** tem precedência sobre os demais órgãos na zona primária.
- **Secex**: licenças e drawback. **Camex**: política comercial e alíquotas do II e do IE. **Banco Central**: câmbio.
- **Anuentes**: Anvisa, Vigiagro, Ibama, Inmetro, entre outros.
**Particulares (intervenientes)**: importador, exportador, transportador, agente de carga, depositário, **despachante aduaneiro**, operador portuário.
**Importação indireta**:
- **Por conta e ordem**: o dinheiro é do **adquirente**; o importador presta serviço.
- **Por encomenda**: o importador compra com **recursos próprios** e revende ao encomendante certo.
Usar "laranja" para esconder o verdadeiro interessado é **interposição fraudulenta**: perdimento.`]],
v:[{k:'svg',id:'territorio'},
{k:'sort',t:'Zona primária ou secundária?',b:['Primária','Secundária'],i:[['Pátio do porto alfandegado',0],['Porto seco no interior',1],['Pista de aeroporto alfandegado',0],['Centro de São Paulo',1],['Ponto de fronteira alfandegado',0],['Mar territorial',1]]}],
f:[['O que é território aduaneiro?','Todo o território nacional.'],['Porto seco fica em qual zona?','Na secundária.'],['Quem demarca a zona de vigilância aduaneira?','O Ministro da Fazenda.'],['Conta e ordem x encomenda?','Conta e ordem: recursos do adquirente. Encomenda: recursos do importador, com comprador certo.'],['Quem define alíquotas do II e do IE?','A Camex, por delegação do Executivo.']],
q:[['Sobre a jurisdição aduaneira, é correto afirmar que',['a zona secundária abrange o restante do território aduaneiro.','a zona primária abrange todos os municípios situados na faixa de fronteira.','o território aduaneiro se limita aos portos e aeroportos.','recintos alfandegados só existem em zona primária.','o porto seco deve ficar dentro do porto organizado.'],'Regulamento Aduaneiro, arts. 2º e 3º.'],
['Empresa A importa em seu nome mercadoria comprada com recursos da empresa B, que contratou o serviço. Trata-se de importação',['por conta e ordem de terceiro.','por encomenda de terceiro predeterminado.','direta por B.','em consignação.','em admissão temporária.'],'Os recursos são do adquirente. Na encomenda, o importador usa recursos próprios.'],
['O alfandegamento de um recinto significa que nele',['há movimentação e despacho de mercadorias, sob controle aduaneiro.','as mercadorias ficam livres de tributos em definitivo, mesmo após a saída.','não há mais fiscalização.','só podem entrar bens nacionais.','a posse passa à União.'],'Regulamento Aduaneiro, art. 9º.']]},

{ id:'adu2', d:'adu', w:2, t:'Veículos e despacho de importação',
s:[
['A chegada do veículo', `O **transportador** informa à Receita as cargas e a chegada do veículo.
- **Manifesto de carga**: lista tudo o que o veículo traz.
- **Conhecimento de carga** (BL no mar, AWB no aéreo, CRT no rodoviário): prova o transporte e, em regra, a **posse ou propriedade** da mercadoria.
- Embarcação: depois da **entrada formalizada**, o transportador não pode mais fazer denúncia espontânea.
- **Busca aduaneira**: a fiscalização pode revistar o veículo em qualquer momento.`],
['As etapas do despacho', `**Despacho de importação** verifica se o declarado bate com a mercadoria, os documentos e a lei. **Toda** mercadoria importada passa por ele, mesmo sem pagar imposto.
- **Início**: na data do **registro da declaração**.
- **Documentos**: **conhecimento de carga, fatura comercial** e, se exigido, comprovante de tributos e outros.
- **Parametrização**: canal de conferência.
- **Conferência aduaneira**: importador, mercadoria, classificação, quantidade, valor.
- **Desembaraço**: registro da **conclusão da conferência**.
- **Entrega** ao importador.`],
['Canais de conferência', `- **Verde**: desembaraço automático, sem exame.
- **Amarelo**: exame **documental**.
- **Vermelho**: documentos **e** exame **físico** da mercadoria.
- **Cinza**: documentos, exame físico e procedimento especial por **indício de fraude**.
**Revisão aduaneira**: depois do desembaraço, a Receita ainda pode conferir tudo em até **5 anos**.
Exigência pendente **interrompe** o despacho. Sem ação do importador em **60 dias** da interrupção, a mercadoria vai a **abandono**.`]],
v:[{k:'flow',t:'O caminho da mercadoria',n:[['ship','Chegada','Transportador informa manifesto e conhecimento.'],['warehouse','Armazenagem','Recinto alfandegado. Corre o prazo de 90 dias para iniciar o despacho.'],['file-text','Registro da declaração','Início do despacho e data usada no cálculo do II.'],['route','Canal','Verde, amarelo, vermelho ou cinza.'],['search','Conferência','Documentos, mercadoria, valor e classificação.'],['circle-check','Desembaraço','Conferência concluída.'],['truck','Entrega','Mercadoria liberada; ainda cabe revisão em 5 anos.']]},
{k:'cmp',t:'Os quatro canais',h:['Canal','Documentos','Mercadoria','Fraude'],r:[['Verde','—','—','—'],['Amarelo','✔','—','—'],['Vermelho','✔','✔','—'],['Cinza','✔','✔','✔']]}],
f:[['Quando começa o despacho de importação?','No registro da declaração de importação.'],['O que é o desembaraço?','O registro da conclusão da conferência aduaneira.'],['Canal vermelho?','Exame documental e físico.'],['Prazo da revisão aduaneira?','5 anos do registro da declaração.'],['Documentos básicos da declaração?','Conhecimento de carga e fatura comercial.']],
q:[['Declaração selecionada para o canal amarelo passa por',['exame documental, com dispensa da verificação física.','desembaraço automático.','exame documental e verificação física obrigatória da mercadoria.','procedimento especial por suspeita de fraude.','devolução ao exterior.'],'No amarelo confere-se a documentação. O exame físico é próprio do vermelho e do cinza.'],
['Mercadoria importada com alíquota zero do Imposto de Importação',['sujeita-se ao despacho de importação.','dispensa declaração.','é desembaraçada na zona secundária, sempre.','não pode ser parametrizada.','não passa por revisão aduaneira.'],'Regulamento Aduaneiro, art. 543: o despacho é exigido, haja ou não imposto a pagar.'],
['O ato pelo qual se registra a conclusão da conferência aduaneira é',['o desembaraço.','a parametrização.','o registro da declaração.','a entrega.','a revisão aduaneira.'],'Regulamento Aduaneiro, art. 571.']]},

{ id:'adu3', d:'adu', w:3, t:'Exportação, Portal Único e abandono',
s:[
['Despacho de exportação', `Hoje a base é a **DU-E** (Declaração Única de Exportação), registrada no **Portal Único** e ligada à **nota fiscal eletrônica**. Substituiu documentos antigos, como RE e DE, que o Regulamento ainda cita.
- **Desembaraço**: conclui a conferência e **autoriza o embarque** ou a transposição de fronteira.
- **Averbação**: confirma que a mercadoria **saiu**. É a prova da exportação.
- Divergência que não impeça a saída não segura a carga: formaliza-se a exigência depois.`],
['Portal Único e Duimp', `Ideia central: **informar uma vez só** (*single window*).
- **Duimp**: Declaração Única de Importação. Substitui, por etapas, a **DI** e a DSI.
- **Catálogo de Produtos**: descrição padronizada, preenchida antes.
- **LPCO**: licenças, permissões, certificados e outros documentos, válidos para **várias** operações quando possível.
- **CCT**: controle de carga e trânsito.
- Pagamento centralizado e atuação simultânea dos órgãos anuentes.`],
['Abandono e normas especiais', `**Abandono** por decurso de prazo é **dano ao Erário** e leva ao **perdimento**:
- **90 dias** da descarga, em zona primária, sem iniciar o despacho.
- **60 dias** da interrupção do despacho por culpa do importador.
- **45 dias** depois de vencer o prazo no **entreposto** ou em recinto da zona **secundária**.
- Bagagem: 45 dias.
O importador pode **iniciar ou retomar** o despacho antes de aplicado o perdimento, pagando tributos, acréscimos e despesas.
**Mercadorias presumidas idênticas**: a identificação feita em um despacho vale para outros do mesmo contribuinte com descrição igual.
**Importação não autorizada**: mercadoria proibida por razão sanitária, ambiental ou de segurança deve ser **devolvida ou destruída**.`]],
v:[{k:'tl',t:'Quantos dias até o abandono?',n:[['45 dias','Entreposto e zona secundária','Contados do fim do prazo de permanência.'],['60 dias','Despacho interrompido','Por ação ou omissão do importador.'],['90 dias','Zona primária','Da descarga, sem iniciar o despacho.']]},
{k:'cmp',t:'Siglas do Portal Único',h:['Sigla','O que é'],r:[['DU-E','Declaração Única de Exportação'],['Duimp','Declaração Única de Importação'],['LPCO','Licenças, permissões, certificados e outros'],['CCT','Controle de Carga e Trânsito']]}],
f:[['O que é a DU-E?','Declaração Única de Exportação, documento base do despacho de exportação.'],['Abandono em zona primária?','90 dias da descarga sem início do despacho.'],['Despacho interrompido: quantos dias?','60 dias.'],['Averbação serve para quê?','Confirmar a saída efetiva da mercadoria.'],['O que a Duimp substitui?','A DI e a DSI, por etapas.']],
q:[['Mercadoria descarregada em porto alfandegado está há 95 dias armazenada, sem início do despacho. Ela é',['considerada abandonada, sujeita a perdimento.','desembaraçada de ofício.','reexportada automaticamente, às custas do importador.','transferida ao depositário.','considerada em entreposto.'],'Regulamento Aduaneiro, arts. 642, I, e 689, XXI.'],
['Na exportação, o ato que confirma o embarque ou a transposição de fronteira é',['a averbação.','o desembaraço.','a parametrização.','o licenciamento.','o registro da nota fiscal.'],'O desembaraço autoriza a saída; a averbação confirma que ela ocorreu.'],
['O princípio que orienta o Portal Único de Comércio Exterior é',['a prestação única de informações, usadas por todos os órgãos.','a conferência física de todas as cargas, com critério igual para cada órgão.','a dispensa de licenças para importação.','a cobrança de tributos pelo depositário.','a separação dos sistemas por órgão.'],'É o conceito de janela única (single window), previsto no Acordo sobre a Facilitação do Comércio.']]},

{ id:'adu4', d:'adu', w:4, t:'Imposto de Importação e valoração',
s:[
['Quando incide', `Incide sobre **mercadoria estrangeira**, inclusive bagagem, presente e amostra. É **extrafiscal**: alíquota muda por ato do Executivo, sem anterioridade.
- **Fato gerador**: a **entrada** no território aduaneiro. **Para cálculo**: a data do **registro da declaração** para consumo.
- **Volta ao país** de mercadoria exportada: em regra é estrangeira. **Não é** se retornar por consignação não vendida, defeito, regra do outro país, guerra ou calamidade, ou fator alheio à vontade do exportador.
- **Não incide**: erro de expedição com devolução, reposição idêntica por defeito, mercadoria **perdida** e destruída sem ônus para a Fazenda, em trânsito acidentalmente destruída, pescado por empresa brasileira.`],
['Quem paga e sobre quanto', `**Contribuinte**: importador, destinatário de remessa postal, adquirente de mercadoria entrepostada. **Responsáveis**: transportador e depositário, no extravio.
**Base**:
- Alíquota ***ad valorem***: **valor aduaneiro**.
- **Específica**: quantidade.
**Valor aduaneiro** = preço + **frete internacional** + **seguro** + carga e manuseio até a chegada. **Ficam fora** os gastos de descarga no território nacional destacados do transporte (Decreto 11.090/2022).
**Câmbio**: do dia do **registro da declaração**.`],
['Seis métodos de valoração', `Acordo do GATT. Aplicam-se **em ordem**:
- **1º** Valor da **transação** (preço pago ou a pagar).
- **2º** Mercadoria **idêntica**.
- **3º** Mercadoria **similar**.
- **4º** **Dedutivo**: preço de revenda menos margens.
- **5º** **Computado**: custo de produção mais lucro.
- **6º** **Último recurso**: critérios razoáveis.
O importador pode pedir a **inversão do 4º com o 5º**. É proibido usar valor mínimo, arbitrário ou fictício.
**Isenção vinculada à qualidade do importador**: transferir o bem antes de **5 anos** exige pagar o imposto, salvo transferência a quem tenha o mesmo benefício. **Mercosul**: TEC, a tarifa externa comum.`]],
v:[{k:'flow',t:'Métodos de valoração em ordem',n:[['handshake','1. Transação','Preço efetivamente pago ou a pagar.'],['copy','2. Idêntica','Mesma mercadoria, mesmo país e época próxima.'],['layers','3. Similar','Características e uso parecidos.'],['minus','4. Dedutivo','Preço de revenda no Brasil menos margens e tributos.'],['plus','5. Computado','Custo de produção mais lucro e despesas.'],['scale','6. Último recurso','Critérios razoáveis, sem valor fictício.']]},
{k:'sort',t:'Compõe o valor aduaneiro?',b:['Compõe','Não compõe'],i:[['Preço da mercadoria',0],['Frete internacional',0],['Seguro internacional',0],['Frete do porto até a fábrica',1],['Descarga no Brasil destacada',1],['Armazenagem no porto brasileiro',1]]}],
f:[['Fato gerador do II para cálculo?','Data do registro da declaração de importação para consumo.'],['Base de cálculo da alíquota ad valorem?','Valor aduaneiro.'],['Primeiro método de valoração?','Valor de transação.'],['Quais métodos podem ser invertidos?','O 4º (dedutivo) e o 5º (computado), a pedido do importador.'],['Mercadoria nacional exportada que volta paga II?','Em regra sim, com exceções como defeito técnico ou consignação não vendida.']],
q:[['Mercadoria de US$ 10.000, frete internacional US$ 1.000 e seguro US$ 200. Dólar a R$ 5,00 no embarque e R$ 5,50 no registro da declaração. Com II de 10%, o imposto é de',['R$ 6.160.','R$ 5.600.','R$ 5.500.','R$ 6.050.','R$ 5.000.'],'Valor aduaneiro: 11.200 × 5,50 = 61.600. II: 6.160. Vale o câmbio da data do fato gerador.'],
['Máquina brasileira exportada retorna ao país para reparo de defeito técnico. Quanto ao Imposto de Importação,',['não incide, pois não se considera estrangeira nesse caso.','incide, pois toda mercadoria que retorna é estrangeira.','incide pela metade.','fica suspenso por 5 anos.','incide, mas o exportador é isento.'],'Regulamento Aduaneiro, art. 70, II.'],
['Afastado o valor de transação, a autoridade deve usar em seguida',['o valor de mercadoria idêntica.','o valor de mercadoria similar.','o método dedutivo.','o custo de produção.','o valor mínimo de pauta.'],'Os métodos são sucessivos: idêntica, depois similar, e assim por diante.']]},

{ id:'adu5', d:'adu', w:5, t:'Exportação e demais tributos do comércio exterior',
s:[
['Imposto de Exportação', `Incide sobre mercadoria **nacional ou nacionalizada** destinada ao exterior. A regra é **não cobrar**; a **Camex** lista o que paga.
- **Fato gerador**: a **saída**. Para cálculo, a data do **registro da exportação** no sistema.
- **Base**: **preço normal** em livre concorrência no mercado internacional. Não pode ser menor que o custo mais tributos e 15% de lucro.
- **Alíquota**: **30%**, que o Executivo pode reduzir ou aumentar, até **150%**.
- **Contribuinte**: o exportador.
- A exportação é **imune** a IPI, CBS, IBS e Imposto Seletivo.`],
['Na importação: a cascata', `Cada tributo entra na base do seguinte:
- **II**: valor aduaneiro.
- **IPI-importação**: valor aduaneiro **+ II + encargos cambiais**. Fato gerador: **desembaraço**.
- **Imposto Seletivo**: valor aduaneiro **+ II**, se a alíquota for percentual. Isentos: bagagem em tributação especial e remessas em tributação simplificada.
- **CBS**: valor aduaneiro **+ II + IS + taxa Siscomex + AFRMM + CIDE + direitos antidumping** e outros. Ficam fora o IPI, o ICMS, o ISS e os próprios CBS e IBS.
A CBS deve ser paga **até a entrega** da mercadoria. Quem está no regime regular **se credita**. Aplica-se a mesma alíquota do produto no mercado interno.`],
['CIDE, AFRMM e taxas', `- **CIDE-Combustíveis**: na importação, paga no **registro da declaração**. Alíquota específica.
- **AFRMM**: adicional ao **frete** para a marinha mercante. Base: remuneração do transporte **aquaviário**. No longo curso, **8%**. Fato gerador no longo curso: **registro da declaração de importação** (LC 227/2026). Contribuinte: **consignatário** do conhecimento.
- **Taxa Siscomex**: pelo registro da declaração. É taxa de **poder de polícia**.
- **Taxa Mercante**: pelo uso do sistema que controla o AFRMM.
**Pagamento a maior**: restituição ou compensação.`]],
v:[{k:'calc',id:'importa'},
{k:'cmp',t:'Fato gerador para cálculo',h:['Tributo','Momento'],r:[['II','Registro da declaração de importação'],['IPI-importação','Desembaraço aduaneiro'],['IE','Registro da exportação'],['AFRMM no longo curso','Registro da declaração de importação'],['CIDE-importação','Registro da declaração']]}],
f:[['Base do IPI na importação?','Valor aduaneiro + II + encargos cambiais.'],['O II entra na base da CBS-importação?','Sim (LC 214/2025, art. 69).'],['Alíquota-base e teto do IE?','30%, podendo chegar a 150%.'],['Contribuinte do AFRMM?','O consignatário do conhecimento de embarque.'],['Quando pagar a CBS na importação?','Até a entrega dos bens; pode antecipar para o registro da declaração.']],
q:[['Valor aduaneiro R$ 100.000, II de 20%, sem encargos cambiais, IPI de 10%. O IPI-importação é de',['R$ 12.000.','R$ 10.000.','R$ 2.000.','R$ 12.200.','R$ 30.000.'],'(100.000 + 20.000) × 10% = 12.000.'],
['Compõem a base da CBS na importação de bens, além do valor aduaneiro, entre outros,',['o II, a taxa Siscomex e o AFRMM.','o ICMS e o ISS incidentes na operação.','a própria CBS.','o IPI.','o IBS.'],'LC 214/2025, art. 69 e seu §2º.'],
['O Imposto de Exportação',['tem por base o preço normal no mercado internacional.','incide sobre toda exportação, sem exceção.','exige lei para alterar alíquota dentro dos limites legais.','tem como contribuinte o importador estrangeiro.','respeita a anterioridade anual.'],'Regulamento Aduaneiro, art. 214. A Camex relaciona os produtos sujeitos ao imposto.']]},

{ id:'adu6', d:'adu', w:6, t:'Trânsito, admissão, exportação temporária e entreposto',
s:[
['A lógica dos regimes especiais', `Todos **suspendem** tributos enquanto a mercadoria cumpre um objetivo. Prazo geral de até **1 ano**, prorrogável até **5**, salvo regra própria. As obrigações ficam em **termo de responsabilidade**. Descumpriu? Cobra-se tudo, com multa e juros.
**Trânsito aduaneiro**: transportar mercadoria **de um ponto a outro do território aduaneiro**, sob controle, com suspensão. Vai da unidade de **origem** à de **destino**. O transportador responde se a carga não chegar. Rota desviada sem motivo: **perdimento**.`],
['Entrar e sair temporariamente', `**Admissão temporária**: o bem **fica por prazo certo** e volta.
- **Suspensão total**: feiras, exposições, competições, bens de turista.
- **Utilização econômica**: paga tributos **proporcionais ao tempo**, à razão de **1% por mês**, até **100 meses**.
- **Extinção**: reexportação, destruição, entrega à Fazenda, transferência de regime ou despacho para consumo.
**Exportação temporária**: sai e **retorna no mesmo estado**, com suspensão do IE.
**Aperfeiçoamento passivo**: sai para ser **industrializado ou consertado** fora e volta, pagando tributos só sobre o **valor agregado**.
**Aperfeiçoamento ativo**: entra para ser industrializado ou consertado aqui e volta.`],
['Entreposto aduaneiro', `**Armazena** mercadoria em recinto alfandegado, com tributos suspensos.
- **Na importação**: até **1 ano**, prorrogável até **2**; em casos especiais, **3**. Admite mercadoria **em consignação**.
- Vencido o prazo, **45 dias** para dar destino: consumo, reexportação, exportação ou outro regime.
- **Na exportação**, modalidade **comum** (recinto de uso público) ou **extraordinária** (uso privativo, por empresa comercial exportadora).`]],
v:[{k:'cmp',t:'Qual regime usar?',h:['Situação','Regime'],r:[['Levar carga do porto ao porto seco','Trânsito aduaneiro'],['Carro de corrida para uma etapa no Brasil','Admissão temporária total'],['Máquina alugada para obra por 2 anos','Admissão com utilização econômica'],['Obra de arte brasileira para mostra em Paris','Exportação temporária'],['Turbina enviada para conserto fora','Aperfeiçoamento passivo'],['Estoque aguardando comprador','Entreposto na importação']]},
{k:'bars',t:'Prazo máximo (meses)',n:[['Entreposto: regra',24,'2 anos'],['Entreposto: especial',36,'3 anos'],['Regra geral dos regimes',60,'5 anos'],['Utilização econômica',100,'100 meses']]}],
f:[['Trânsito aduaneiro serve para quê?','Transportar mercadoria sob controle entre pontos do território aduaneiro, com tributos suspensos.'],['Admissão com utilização econômica paga quanto?','Proporcional ao tempo: 1% dos tributos por mês.'],['Prazo máximo da utilização econômica?','100 meses.'],['Exportação temporária x aperfeiçoamento passivo?','Na primeira volta igual; na segunda volta industrializado ou consertado.'],['Prazo do entreposto na importação?','Até 1 ano, prorrogável até 2; em situações especiais, 3.']],
q:[['Equipamento estrangeiro entrou por 20 meses para prestar serviço no Brasil. Os tributos suspensíveis somariam R$ 300.000. Em utilização econômica, paga-se',['R$ 60.000.','R$ 300.000.','R$ 15.000.','R$ 3.000.','nada.'],'1% por mês: 20% de 300.000 = 60.000. O restante fica suspenso.'],
['Uma empresa enviou aeronave brasileira ao exterior para manutenção, com retorno previsto. O regime adequado é',['exportação temporária para aperfeiçoamento passivo.','admissão temporária para aperfeiçoamento ativo dos bens.','drawback suspensão.','trânsito aduaneiro.','depósito afiançado.'],'O bem sai para conserto e volta; tributa-se o valor agregado no exterior.'],
['No regime de trânsito aduaneiro,',['a mercadoria circula sob controle aduaneiro com suspensão de tributos.','a mercadoria circula livremente, após o pagamento antecipado do imposto.','só se transporta mercadoria estrangeira.','o ponto de destino deve ficar no exterior.','não há responsabilidade do transportador.'],'Regulamento Aduaneiro, arts. 315 e 318. O regime também alcança mercadoria nacional destinada à exportação.']]},

{ id:'adu7', d:'adu', w:7, t:'Depósitos, loja franca, drawback, Recof e Repetro',
s:[
['Quatro depósitos parecidos', `- **Depósito especial**: estoca **peças de reposição e manutenção** de máquinas e veículos, com suspensão.
- **Depósito afiançado**: materiais para **manutenção de aeronaves e embarcações** de empresa de **transporte internacional**.
- **Depósito alfandegado certificado**: mercadoria **nacional já vendida** ao exterior, mas ainda aqui; **considera-se exportada** para todos os efeitos.
- **Depósito franco**: guarda carga de **países vizinhos**, prevista em acordo internacional. Exemplo: Paraguai em Paranaguá.`],
['Loja franca (free shop)', `Vende mercadoria nacional ou estrangeira a **viajante**, em zona primária de porto ou aeroporto, com pagamento em moeda nacional ou estrangeira. Há também lojas em **cidades gêmeas** de fronteira terrestre.
- A mercadoria fica com tributos **suspensos** até a venda, quando vira **isenção**.
- Também atende tripulantes, missões diplomáticas e companhias aéreas ou marítimas para consumo a bordo.`],
['Regimes de quem produz', `**Drawback**: incentivo à **exportação**.
- **Suspensão**: compra insumo sem pagar, com **compromisso de exportar**. Ato concessório da **Secex**. É a modalidade do edital.
- **Isenção**: repõe estoque de insumo já usado em produto exportado.
- **Restituição**: devolve o tributo pago.
**Recof**: importar e comprar insumos com suspensão, **sob controle informatizado**. Permite vender **parte no mercado interno**, pagando os tributos. Gestão da Receita Federal.
**Repetro**: bens para **pesquisa e lavra de petróleo e gás**. Inclui a exportação **sem saída** do território e admissão temporária.
**Entreposto Industrial da ZFM**: armazena com suspensão bens a industrializar ou vender em Manaus.`]],
v:[{k:'sort',t:'Que regime é este?',b:['Drawback','Recof','Repetro','Depósito franco'],i:[['Insumo com compromisso de exportar',0],['Controle informatizado da indústria',1],['Plataforma de petróleo',2],['Carga do Paraguai no porto brasileiro',3],['Ato concessório da Secex',0],['Parte pode ir ao mercado interno',1]]},
{k:'cmp',t:'Depósitos sem confusão',h:['Regime','Palavra-chave'],r:[['Especial','Peças de reposição'],['Afiançado','Transporte internacional'],['Alfandegado certificado','Nacional, já considerada exportada'],['Franco','País vizinho, por acordo']]}],
f:[['Quem concede o drawback suspensão?','A Secex, por ato concessório.'],['Depósito alfandegado certificado: efeito?','A mercadoria nacional é considerada exportada.'],['Depósito franco atende a quem?','Ao fluxo comercial de países limítrofes com terceiros países.'],['Repetro serve a qual setor?','Pesquisa e lavra de petróleo e gás natural.'],['Recof permite vender no mercado interno?','Sim, parte da mercadoria, com pagamento dos tributos.']],
q:[['Fabricante quer importar insumos sem recolher tributos, comprometendo-se a exportar o produto final. Deve pedir',['drawback, modalidade suspensão, à Secex.','drawback, modalidade isenção, à Receita Federal.','admissão temporária, à Camex.','entreposto na exportação, ao Banco Central.','loja franca, à Receita Federal.'],'Regulamento Aduaneiro, arts. 383 e 386.'],
['Mercadoria nacional vendida a comprador estrangeiro, com contrato de entrega no território nacional à sua ordem, é considerada exportada no regime de',['depósito alfandegado certificado.','depósito franco.','depósito especial.','depósito afiançado.','entreposto aduaneiro na importação.'],'Regulamento Aduaneiro, art. 493.'],
['Companhia aérea que faz voos internacionais quer estocar peças importadas para reparar suas aeronaves, com suspensão. O regime próprio é o',['depósito afiançado.','depósito franco.','Repetro.','Recof.','trânsito aduaneiro.'],'Regulamento Aduaneiro, art. 488: manutenção e reparo de aeronave ou embarcação do transporte comercial internacional.']]},

{ id:'adu8', d:'adu', w:8, t:'Zona Franca, ZPE, tributação diferenciada e extravio',
s:[
['Áreas especiais', `**Zona Franca de Manaus**: área de livre comércio e incentivos, garantida pela Constituição até **2073**.
- Importação para consumo, industrialização ou reexportação: **isenção** de II e IPI, com entrada controlada pela **Suframa**. Fora: armas, fumo, bebidas alcoólicas, automóveis de passageiros e perfumes, em regra.
- **Venda de nacional para a ZFM** equivale a **exportação**.
- **Internação** (sair da ZFM para o resto do país): produto industrializado paga II com **redução**, em regra de **88%**, cumprido o processo produtivo básico.
**Áreas de Livre Comércio**: desenvolvem fronteiras da **Região Norte** (Tabatinga, Guajará-Mirim, Macapá e Santana, Boa Vista e Bonfim, Brasileia e Cruzeiro do Sul).
**ZPE**: área para empresas voltadas à **exportação**, com suspensão de tributos. A Lei 14.184/2021 **acabou** com a exigência de exportar 80% da receita, que o Regulamento ainda menciona. Venda interna paga os tributos.`],
['Tributação do viajante e das remessas', `- **RTE (especial)**: **bagagem**. Alíquota de **50%** sobre o que passar da cota. Cota: **US$ 1.000** por via aérea ou marítima e **US$ 500** por via terrestre.
- **RTS (simplificada)**: **remessas** postais e expressas de até **US$ 3.000**. Alíquota geral de **60%**.
- **Remessa Conforme**: a pessoa física que compra em site certificado tem **alíquota zero** de II até **US$ 50** desde maio de 2026. O ICMS continua. A alíquota é definida por ato do Ministro da Fazenda: confira antes da prova.
- **RTU (unificada)**: microempresas que trazem mercadoria do **Paraguai** por via **terrestre**. Alíquota única de **25%**, soma dos federais.
- **Mercadoria não identificada**: **35% de II e 35% de IPI** (LC 214/2025).`],
['Extravio e acréscimo', `**Extravio**: **faltou** mercadoria. **Acréscimo**: **sobrou** em relação ao declarado.
No extravio, presume-se que a mercadoria **entrou** e cobram-se os tributos do **responsável**:
- **Transportador**: volume com indício de violação, peso menor na descarga ou substituição após o embarque.
- **Depositário**: extravio sob sua custódia. Presume-se culpa se recebeu **sem ressalva**.
**Caso fortuito ou força maior** exclui a responsabilidade, com prova de quem alega.
Se o importador **assumir** espontaneamente o pagamento, não se apura o extravio.`]],
v:[{k:'cmp',t:'RTE, RTS e RTU',h:['','RTE','RTS','RTU'],r:[['Para','Bagagem','Remessa internacional','Microempresa, Paraguai'],['Alíquota','50% sobre o excesso','60% em geral','25% unificada'],['Limite','Cota do viajante','US$ 3.000','Limite anual de compras']]},
{k:'sort',t:'Quem responde pelo extravio?',b:['Transportador','Depositário'],i:[['Volume chegou violado, com ressalva',0],['Sumiu de dentro do armazém',1],['Peso menor na descarga',0],['Recebeu sem ressalva e faltou depois',1]]}],
f:[['Alíquota do RTE?','50% sobre o valor que exceder a cota de isenção.'],['Cota de bagagem aérea e terrestre?','US$ 1.000 e US$ 500.'],['RTU: qual país e alíquota?','Paraguai, por via terrestre; 25%.'],['Quem responde por extravio no armazém?','O depositário.'],['Venda de mercadoria nacional para a ZFM equivale a quê?','A exportação para o exterior.'],['ZPE ainda exige 80% de exportação?','Não. A Lei 14.184/2021 retirou a exigência.']],
q:[['Viajante volta de avião com bens tributáveis no total de US$ 1.600. O imposto no regime de tributação especial é de',['US$ 300.','US$ 800.','US$ 360.','US$ 550.','US$ 960.'],'Excesso: 1.600 − 1.000 = 600. Imposto: 50% × 600 = 300.'],
['Depositário recebeu volumes sem ressalva, e depois se constatou a falta de mercadoria. Quanto aos tributos,',['presume-se a responsabilidade do depositário.','responde sempre o transportador.','não há cobrança, pois a mercadoria não existe.','responde o importador, por ser proprietário.','responde o despachante.'],'Regulamento Aduaneiro, art. 662, parágrafo único.'],
['A remessa de mercadoria nacional para industrialização na Zona Franca de Manaus',['equivale, para efeitos fiscais, a uma exportação.','é tributada como importação feita pela Zona Franca.','é operação interna comum.','exige admissão temporária.','é vedada para insumos.'],'Decreto-Lei 288/1967, art. 4º, e Regulamento Aduaneiro, art. 506.']]},

{ id:'adu9', d:'adu', w:9, t:'Infrações, perdimento, OEA e facilitação',
s:[
['Infração e penalidades', `Infração é toda ação ou omissão, **voluntária ou não**, que descumpra a norma. A responsabilidade **independe da intenção**, salvo regra em contrário.
**Penalidades**: **perdimento** (veículo, mercadoria ou moeda), **multa** e **sanção administrativa**.
- **Sanções ao interveniente**: advertência, suspensão, cancelamento ou cassação.
- **Multas**: **100%** da diferença de preço no subfaturamento, sem prejuízo dos tributos; **75%** de ofício, maior se houver fraude.
- A multa de **1%** por erro de classificação foi **revogada** pela LC 227/2026.
**Denúncia espontânea**: afasta multas tributárias e administrativas, mas **não o perdimento**. Não vale **durante o despacho** nem depois de iniciada a fiscalização.
**Relevação**: o Ministro da Fazenda pode perdoar a penalidade se **não faltou tributo** e houve erro escusável ou equidade.`],
['Perdimento e seu processo', `**Dano ao Erário** gera perdimento da mercadoria: oculta ou em fundo falso, documento **falsificado**, sem manifesto, **abandonada**, remessa fracionada para burlar tributo, **interposição fraudulenta**, rota de trânsito desviada.
- **Já consumida ou não localizada**: converte-se em **multa igual ao valor aduaneiro**.
- **Moeda em espécie**: a **Lei 14.286/2021** fixou o limite em **US$ 10 mil**; o texto do Regulamento ainda fala em R$ 10 mil. O perdimento atinge o **excedente** não declarado.
- **Processo**: auto de infração com **termo de apreensão**. Impugnação em **20 dias** e, desde a Lei 14.651/2023, **recurso** a uma segunda instância.
- **Transporte rodoviário** de mercadoria sujeita a perdimento: **multa** ao transportador e **retenção do veículo** até pagar.
**Salvaguarda** protege a produção nacional de **surto de importações**, sem prática desleal. **Antidumping** e **compensatórios** combatem preço desleal e subsídio.`],
['Conformidade e facilitação', `**OEA (Operador Econômico Autorizado)**: certificação **voluntária** de parceiro confiável, com menos conferência e prioridade. Modalidades **Segurança** e **Conformidade**. Permite acordos de **reconhecimento mútuo** com outros países.
**Remessa Conforme**: certificação **voluntária** de empresas de comércio eletrônico, com informação e tributo antecipados e liberação mais rápida.
**Acordo sobre a Facilitação do Comércio (OMC)**: transparência, **decisões antecipadas**, processamento antes da chegada, gestão de risco, **janela única**, tratamento a operadores autorizados.
**Convenção de Quioto Revisada (OMA)**: procedimentos **simples e harmonizados**, uso de tecnologia, gestão de risco e auditoria posterior. Brasil: Decreto 10.276/2020.`]],
v:[{k:'sort',t:'Perdimento ou não?',b:['Perdimento','Outra consequência'],i:[['Fundo falso no caminhão',0],['Preço declarado abaixo do real, sem documento falso',1],['Fatura falsificada',0],['Atraso contumaz no trânsito',1],['Importador laranja',0],['Mercadoria abandonada',0]]},
{k:'cmp',t:'AFC x Quioto',h:['','AFC','Quioto Revisada'],r:[['Organização','OMC (comércio)','OMA (aduanas)'],['Foco','Reduzir burocracia no comércio','Harmonizar procedimentos'],['Palavras-chave','Janela única, decisão antecipada','Simplificação, gestão de risco']]}],
f:[['Denúncia espontânea evita o perdimento?','Não.'],['Mercadoria sujeita a perdimento já consumida?','Multa equivalente ao valor aduaneiro.'],['Limite de moeda em espécie na Lei 14.286/2021?','US$ 10 mil ou equivalente.'],['A certificação OEA é obrigatória?','Não. É voluntária.'],['Salvaguarda exige prática desleal?','Não. Basta surto de importações com prejuízo grave ou ameaça.'],['AFC é de qual organização? E Quioto?','AFC: OMC. Quioto Revisada: OMA.']],
q:[['Constatada interposição fraudulenta, verificou-se que a mercadoria já foi revendida e não foi localizada. Aplica-se',['multa equivalente ao valor aduaneiro.','perdimento do estabelecimento.','advertência.','apenas a cobrança dos tributos.','nenhuma penalidade, por perda do objeto.'],'Decreto-Lei 1.455/1976, art. 23, §3º, e Regulamento Aduaneiro, art. 689, §1º.'],
['Durante a conferência aduaneira, o importador percebe erro que reduziu o imposto e o comunica à fiscalização. A denúncia',['não é espontânea, pois o despacho está em curso.','é espontânea e afasta a multa, por anteceder o desembaraço.','é espontânea e afasta o tributo.','converte a multa em advertência.','só vale se houver depósito do valor.'],'Regulamento Aduaneiro, art. 683, §1º, I.'],
['O Operador Econômico Autorizado é',['interveniente certificado de forma voluntária, por seu baixo risco.','servidor credenciado para o desembaraço.','órgão anuente do Portal Único.','empresa obrigada a destinar ao exterior 80% de sua produção anual.','depositário nomeado pela Justiça.'],'O programa concede benefícios de facilitação a operadores que atendem aos requisitos de segurança e conformidade.']]}
]);
