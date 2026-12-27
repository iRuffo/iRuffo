RFB.add([
{ id:'leg1', d:'leg', w:1, t:'Imposto de renda: base e IRPF',
s:[
['O que a Constituição exige', `O IR segue três critérios (CF, art. 153, §2º):
- **Generalidade**: atinge todas as pessoas.
- **Universalidade**: atinge todas as rendas.
- **Progressividade**: quanto maior a renda, maior a alíquota.
Respeita a anterioridade anual, mas não a noventena.`],
['Fato gerador: acréscimo patrimonial', `CTN, art. 43: aquisição da **disponibilidade econômica ou jurídica** de:
- **Renda**: produto do capital, do trabalho ou de ambos.
- **Proventos de qualquer natureza**: os demais acréscimos patrimoniais.
**Disponibilidade econômica** é o dinheiro no bolso. **Jurídica** é o direito já adquirido de receber.
**Indenização** que só repõe perda não é renda: dano moral (Súmula 498 do STJ) e férias não gozadas por necessidade do serviço (Súmula 125) não pagam IR.`],
['Pessoa física: quem paga e sobre o quê', `**Contribuinte**: residente no Brasil, sobre renda de **qualquer lugar do mundo**. Não residente, só sobre renda de fonte no Brasil.
O IRPF é devido **mensalmente**, conforme os rendimentos são recebidos (**regime de caixa**), com **ajuste anual**. O fato gerador anual se completa em 31 de dezembro.
**Novidade da Lei 15.270/2025, desde janeiro de 2026**:
- Redução que **zera** o imposto de quem tem rendimento tributável de até **R$ 5.000 por mês**, diminuindo até sumir em **R$ 7.350**.
- **Lucros e dividendos** acima de **R$ 50 mil no mês**, da mesma empresa para a mesma pessoa física, têm **10% na fonte**.
- **Tributação mínima** para renda anual acima de **R$ 600 mil**, chegando a 10% a partir de R$ 1,2 milhão.`]],
v:[{k:'sort',t:'Sofre imposto de renda?',b:['Tributável','Não é renda ou é isento'],i:[['Salário',0],['Indenização por dano moral',1],['Aluguel recebido',0],['Reembolso de despesa do empregador',1],['Honorários de autônomo',0],['Rendimento da poupança (pessoa física)',1]]},
{k:'bars',t:'Quem é alcançado pela Lei 15.270/2025 (renda mensal)',n:[['Zera o imposto',5000,'até R$ 5.000'],['Redução parcial',7350,'até R$ 7.350'],['Dividendos com 10%',50000,'acima de R$ 50 mil']]}],
f:[['Três critérios constitucionais do IR?','Generalidade, universalidade e progressividade.'],['Fato gerador do IR?','Aquisição da disponibilidade econômica ou jurídica de renda ou proventos.'],['Dano moral paga IR?','Não (Súmula 498 do STJ).'],['Dividendos pagos à pessoa física após a Lei 15.270/2025?','10% na fonte quando a mesma empresa pagar mais de R$ 50 mil no mês à mesma pessoa.'],['Residente no Brasil paga IR sobre renda do exterior?','Sim. Vale a renda mundial.']],
q:[['O critério segundo o qual o IR deve alcançar todas as rendas e proventos, qualquer que seja a denominação, é o da',['universalidade.','generalidade.','progressividade.','seletividade.','não cumulatividade.'],'Universalidade refere-se ao objeto (todas as rendas). Generalidade, às pessoas.'],
['Uma companhia pagou, em um mesmo mês de 2026, R$ 80 mil de dividendos a um acionista pessoa física residente no Brasil. Conforme a Lei 15.270/2025, a retenção na fonte é de',['10% sobre o total pago no mês.','10% apenas sobre os R$ 30 mil excedentes.','15% sobre o total.','zero, pois dividendos são isentos.','27,5% sobre o excedente.'],'Superado o limite mensal de R$ 50 mil da mesma fonte, os 10% incidem sobre o total pago no mês, não só sobre o excesso. Há regra de transição para lucros apurados até 2025.'],
['Quanto às verbas recebidas por ex-empregado, NÃO está sujeita ao IR a',['indenização por dano moral.','gratificação de desempenho.','remuneração por horas extras.','comissão sobre vendas.','remuneração de aviso prévio trabalhado.'],'Súmula 498 do STJ. As demais remuneram trabalho e representam acréscimo.'],
['A renda auferida por pessoa física em janeiro, mas depositada em fevereiro, é tributada no IRPF, em regra, em',['fevereiro, pelo regime de caixa.','janeiro, pelo regime de competência.','janeiro e fevereiro, proporcionalmente.','dezembro, somente no ajuste.','qualquer dos meses, à escolha do contribuinte.'],'Para a pessoa física vale o regime de caixa: conta o recebimento.']]},

{ id:'leg2', d:'leg', w:2, t:'IRPF: deduções, carnê-leão e ajuste',
s:[
['Quatro formas de tributar a pessoa física', `- **Sujeito ao ajuste**: entra na declaração e na tabela progressiva (salário, aluguel).
- **Exclusiva na fonte**: a fonte retém e acabou (13º salário, juros sobre capital próprio, prêmios).
- **Definitiva**: o próprio contribuinte paga em separado (ganho de capital na venda de imóvel, renda variável).
- **Isento**: não paga, mas pode ter de declarar.
Tabela progressiva: 0%, 7,5%, 15%, 22,5% e **27,5%**.`],
['Deduções e carnê-leão', `**Reduzem a base**: previdência oficial, dependentes, pensão alimentícia por decisão judicial, acordo homologado ou escritura pública, instrução (com limite), **saúde (sem limite)**, previdência privada PGBL (até 12% da renda tributável) e livro-caixa do autônomo.
**Não são dedutíveis**: academia, curso de idioma, remédio comprado na farmácia, pensão paga por acordo informal.
**Desconto simplificado**: troca todas as deduções por 20% da renda tributável, com limite.
**Carnê-leão**: pagamento **mensal obrigatório** feito pela pessoa física que recebe de **outra pessoa física ou do exterior**. Vence no **último dia útil do mês seguinte**. Se a fonte for empresa brasileira, quem retém é ela.`],
['Ganho de capital e ajuste anual', `**Ganho de capital**: diferença entre venda e custo. Alíquotas de **15% a 22,5%**, crescentes. Paga-se até o último dia útil do mês seguinte.
- **Isenções**: bens de pequeno valor (até R$ 35 mil no mês); venda do **único imóvel** por até R$ 440 mil, sem outra venda em 5 anos; e uso do dinheiro da venda de imóvel residencial para comprar outro em **180 dias**.
**Ajuste anual**: soma os rendimentos do ano, subtrai deduções, aplica a tabela e compara com o que já foi pago. O resultado é imposto a pagar ou a **restituir**.`]],
v:[{k:'flow',t:'Recebi um aluguel. Quem paga o imposto e quando?',n:[['user','Inquilino é pessoa física?','Então o dono do imóvel paga carnê-leão.'],['building-2','Inquilino é empresa?','Então ela retém na fonte.'],['calendar-days','Prazo do carnê-leão','Último dia útil do mês seguinte ao recebimento.'],['file-check','Declaração anual','Tudo entra no ajuste; o que já foi pago é descontado.']]},
{k:'sort',t:'Dedutível no IRPF?',b:['Dedutível','Não dedutível'],i:[['Consulta médica',0],['Academia',1],['Faculdade do dependente',0],['Curso de inglês',1],['Pensão judicial',0],['Remédio de farmácia',1]]}],
f:[['Quando se paga carnê-leão?','Ao receber de pessoa física ou do exterior. Vence no último dia útil do mês seguinte.'],['13º salário entra no ajuste anual?','Não. É tributado exclusivamente na fonte.'],['Despesa médica tem limite de dedução?','Não.'],['Limite de dedução do PGBL?','12% dos rendimentos tributáveis.'],['Alíquotas do ganho de capital da pessoa física?','15% a 22,5%, progressivas.']],
q:[['Psicóloga autônoma atende apenas pacientes pessoas físicas. Sobre os honorários, ela deve',['recolher o carnê-leão até o último dia útil do mês seguinte.','aguardar a declaração de ajuste anual, sem antecipação mensal do imposto.','exigir retenção de 1,5% dos pacientes.','recolher imposto definitivo de 15%.','recolher por estimativa trimestral.'],'Rendimento recebido de pessoa física sujeita-se ao recolhimento mensal obrigatório.'],
['É tributado exclusivamente na fonte, sem integrar o ajuste anual, o rendimento de',['13º salário.','aluguel pago por empresa.','salário mensal.','honorários pagos por pessoa jurídica.','pro labore.'],'O 13º tem tributação exclusiva. Nos demais, a retenção é antecipação do devido no ajuste.'],
['Contribuinte vendeu seu único imóvel por R$ 400 mil, sem ter vendido outro nos últimos 5 anos, com lucro de R$ 150 mil. O ganho de capital é',['isento.','tributado a 15%.','tributado pela tabela progressiva.','tributado apenas se não comprar outro imóvel em 180 dias.','tributado exclusivamente na fonte.'],'Isenção da alienação do único imóvel por até R$ 440 mil, sem outra alienação nos últimos 5 anos (Lei 9.250, art. 23).'],
['O desconto simplificado na declaração anual',['substitui todas as deduções legais, dispensada a comprovação.','soma-se às despesas médicas.','só é permitido a quem não tem dependentes.','reduz o imposto devido em 20%.','é obrigatório para quem recebe até o limite de isenção.'],'É alternativo às deduções: 20% dos rendimentos tributáveis, com limite legal, sem comprovação.']]},

{ id:'leg3', d:'leg', w:3, t:'IRPJ: lucro real, presumido e arbitrado',
s:[
['Três jeitos de achar o lucro', `Alíquota do IRPJ: **15%**, mais **adicional de 10%** sobre o que passar de **R$ 20 mil por mês** (R$ 60 mil no trimestre, R$ 240 mil no ano).
- **Lucro real**: lucro contábil **ajustado** por adições, exclusões e compensações. É o mais preciso.
- **Lucro presumido**: aplica um percentual sobre a receita. É opção.
- **Lucro arbitrado**: usado quando a escrituração não presta ou não existe.`],
['Lucro real', `**Obrigatório** para quem faturou mais de **R$ 78 milhões** no ano anterior, bancos e afins, factoring, quem tem lucro do exterior ou usa benefício fiscal de isenção ou redução.
- **Adições**: despesas **indedutíveis**, como multas por infração, brindes e provisões em geral (exceto férias, 13º e técnicas).
- **Exclusões**: receitas não tributáveis, como dividendos recebidos e resultado positivo da equivalência patrimonial.
- **Compensação** de prejuízo fiscal: até **30%** do lucro ajustado, **sem prazo** para usar o saldo.
- **Despesa dedutível**: necessária, usual e normal à atividade.
- **Apuração**: trimestral, ou **anual com estimativas mensais**.
- Controle no **LALUR**, hoje dentro da ECF.`],
['Presumido, arbitrado e exterior', `**Presumido**: opção para receita de até R$ 78 milhões, com apuração **trimestral**. Percentuais: **8%** comércio e indústria; **32%** serviços; **16%** transporte de passageiros; **1,6%** revenda de combustível. Somam-se ganhos de capital e receitas financeiras. Permite regime de **caixa** ou competência.
**Novidade (LC 224/2025)**: a parte da receita acima de **R$ 5 milhões por ano** tem os percentuais aumentados em **10%** (32% vira 35,2%).
**Arbitrado**: com receita conhecida, usa os percentuais do presumido **mais 20%** (8% vira 9,6%).
**Noção rápida**: **preços de transferência** seguem o princípio ***arm's length***, isto é, o preço que partes independentes praticariam (Lei 14.596/2023).`]],
v:[{k:'flow',t:'Do lucro contábil ao lucro real',n:[['book-open','Lucro contábil','Resultado da DRE antes do IRPJ.'],['plus','Adições','Despesas que a lei não aceita: multas, brindes.'],['minus','Exclusões','Receitas não tributadas: dividendos, equivalência positiva.'],['arrow-down-to-line','Compensação','Prejuízo fiscal, até 30% do lucro ajustado.'],['target','Lucro real','15% + 10% de adicional sobre o excesso.']]},
{k:'calc',id:'irpj'},
{k:'cmp',t:'Comparação rápida',h:['','Real','Presumido','Arbitrado'],r:[['Base','Lucro ajustado','% da receita','% da receita + 20%'],['Quem usa','Obrigados ou por opção','Opção até R$ 78 milhões','Escrita imprestável'],['Período','Trimestral ou anual','Trimestral','Trimestral']]}],
f:[['Alíquota e adicional do IRPJ?','15% mais 10% sobre o lucro que passar de R$ 20 mil por mês.'],['Limite de compensação de prejuízo fiscal?','30% do lucro ajustado, sem prazo de validade.'],['Limite de receita do lucro presumido?','R$ 78 milhões no ano anterior.'],['Presunção do IRPJ para comércio e para serviços em geral?','8% e 32%.'],['O que é adição no lucro real?','Despesa contabilizada, mas indedutível, como multa por infração.'],['O que mudou no presumido com a LC 224/2025?','Acréscimo de 10% nos percentuais sobre a receita acima de R$ 5 milhões por ano.']],
q:[['Empresa no lucro real apurou lucro antes do IRPJ de R$ 500 mil, com R$ 40 mil de multas por infração e R$ 60 mil de dividendos recebidos de empresa nacional. Há prejuízo fiscal anterior de R$ 300 mil. O lucro real após a compensação máxima é de',['R$ 336 mil.','R$ 180 mil.','R$ 350 mil.','R$ 480 mil.','R$ 364 mil.'],'Lucro ajustado: 500 + 40 − 60 = 480. Limite de 30%: 144. Lucro real: 480 − 144 = 336 mil.'],
['No 1º trimestre, comércio optante pelo presumido teve receita bruta de R$ 1.000.000, sem outras receitas. O IRPJ devido é de',['R$ 14.000.','R$ 12.000.','R$ 20.000.','R$ 48.000.','R$ 8.000.'],'Base: 8% × 1.000.000 = 80.000. Imposto: 15% × 80.000 = 12.000. Adicional: 10% × (80.000 − 60.000) = 2.000. Total: 14.000.'],
['Deve ser adicionada ao lucro líquido na apuração do lucro real a despesa com',['multa por infração fiscal de natureza punitiva.','salários dos empregados.','provisão para 13º salário.','depreciação de máquina usada na produção.','aluguel do estabelecimento industrial.'],'Multas por infração são, em regra, indedutíveis. As provisões para férias e 13º são admitidas pela Lei 9.249/1995.'],
['O arbitramento do lucro cabe quando',['a escrituração for imprestável para determinar o lucro real.','a receita for inferior ao ano anterior.','houver prejuízo por dois anos seguidos.','a empresa tiver mais de um sócio estrangeiro.','o contribuinte optar por ele no início do ano, em qualquer caso.'],'O arbitramento é medida para falta ou imprestabilidade da escrituração e situações semelhantes previstas em lei.']]},

{ id:'leg4', d:'leg', w:4, t:'CSLL, retenção na fonte e regimes',
s:[
['CSLL: a irmã do IRPJ', `Contribuição da seguridade sobre o **lucro líquido**. Segue, no geral, as regras de apuração do IRPJ: se a empresa está no presumido para um, está para o outro.
- **Alíquota geral: 9%**. Instituições financeiras pagam mais.
- Só respeita a **noventena**.
- **Não é dedutível** da base do IRPJ nem da própria base.
- **Base negativa**: compensa até **30%**, como o prejuízo fiscal.
- **Presumido**: **12%** para comércio e indústria; **32%** para serviços em geral.`],
['Retenção na fonte', `A fonte pagadora desconta e recolhe. Ela é **responsável**; quem recebe é o contribuinte.
- **Antecipação**: o valor é descontado do imposto final (salário, serviços entre empresas).
- **Exclusiva**: encerra a tributação.
**Retenções comuns**: serviços profissionais prestados por empresa, **1,5%** de IR; CSLL, PIS e Cofins sobre certos serviços, **4,65%** somados (com a mudança para a CBS, confira o que sobrou).
**Juros sobre capital próprio (JCP)**: a alíquota na fonte passou de 15% para **17,5%** (LC 224/2025). São dedutíveis para a empresa, dentro dos limites da lei.`],
['Caixa x competência', `**Competência**: registra quando o fato **acontece**, tenha ou não havido pagamento. É a regra do lucro real.
**Caixa**: registra quando o dinheiro **entra**. É a regra da pessoa física e opção no presumido e no Simples.
- Exemplo: venda em dezembro, recebida em janeiro. Na competência, receita de dezembro. No caixa, de janeiro.
**Apuração anual do IRPJ e da CSLL**: a empresa paga **estimativas mensais** e ajusta em 31 de dezembro. Pode **suspender ou reduzir** a estimativa se provar por balancete que já pagou o suficiente.`]],
v:[{k:'cmp',t:'IRPJ e CSLL lado a lado',h:['','IRPJ','CSLL'],r:[['Natureza','Imposto','Contribuição social'],['Alíquota geral','15% + 10%','9%'],['Anterioridade','Anual','90 dias'],['Presumido: comércio','8%','12%'],['Presumido: serviços','32%','32%'],['Compensação','Prejuízo fiscal até 30%','Base negativa até 30%']]},
{k:'tl',t:'Venda a prazo: quando reconhecer?',n:[['20/12','Entrega da mercadoria','Competência: receita aqui.'],['31/12','Fecha o ano','No caixa, nada entrou.'],['15/01','Cliente paga','Caixa: receita aqui.']]}],
f:[['Alíquota geral da CSLL?','9%.'],['Presunção da CSLL para comércio?','12% (no IRPJ é 8%).'],['A CSLL é dedutível do IRPJ?','Não.'],['Alíquota do IR na fonte sobre JCP?','17,5%, após a LC 224/2025.'],['A fonte pagadora é contribuinte ou responsável?','Responsável tributária.']],
q:[['Comércio no lucro presumido teve receita bruta trimestral de R$ 500 mil, sem outras receitas. A CSLL devida é de',['R$ 5.400.','R$ 3.600.','R$ 14.400.','R$ 45.000.','R$ 6.000.'],'Base: 12% × 500.000 = 60.000. CSLL: 9% × 60.000 = 5.400.'],
['Pelo regime de competência, o serviço prestado em novembro, faturado em dezembro e recebido em janeiro gera receita em',['novembro.','dezembro.','janeiro.','dezembro e janeiro, metade em cada.','qualquer mês, por opção.'],'A receita nasce com a prestação do serviço, e não com a nota ou o recebimento.'],
['Sobre a CSLL, é correto afirmar que',['seu valor não pode ser deduzido na determinação do lucro real.','está sujeita às anterioridades anual e nonagesimal, como o IRPJ.','sua base negativa compensa-se sem limite percentual.','tem alíquota única para todas as empresas.','não admite apuração pelo resultado presumido.'],'Lei 9.316/1996, art. 1º: a CSLL não é dedutível para o lucro real nem para sua própria base.'],
['Empresa no lucro real anual constatou por balancete que o imposto já pago no ano supera o devido até o mês. Ela pode',['suspender o pagamento da estimativa do mês.','mudar para o lucro presumido no mesmo ano.','exigir restituição imediata em dinheiro.','deixar de entregar as obrigações acessórias.','compensar com contribuição de terceiros.'],'Lei 8.981/1995, art. 35: suspensão ou redução com base em balanço ou balancete. A opção pelo regime é definitiva para o ano.']]},

{ id:'leg5', d:'leg', w:5, t:'PIS/Pasep e Cofins',
s:[
['O retrato clássico', `Contribuições sobre a **receita ou faturamento** das empresas. Estão no edital, mesmo com a chegada da CBS.
- **Cumulativo** (Lei 9.718/1998): **0,65% + 3% = 3,65%**, **sem créditos**. Regra para o lucro presumido.
- **Não cumulativo** (Leis 10.637/2002 e 10.833/2003): **1,65% + 7,6% = 9,25%**, **com créditos**. Regra para o lucro real.
Fato gerador: **auferir receita**, qualquer que seja a denominação contábil no não cumulativo.
O **ICMS destacado** na nota **não integra** a base (STF, Tema 69).`],
['Créditos do regime não cumulativo', `**Geram crédito**: bens para revenda, **insumos**, energia elétrica, aluguel pago a pessoa jurídica, depreciação de máquinas usadas na produção, frete na venda pago pelo vendedor.
**Não geram**: **mão de obra paga a pessoa física**, compras não sujeitas às contribuições.
**Insumo**, para o STJ (Tema 779), se mede pela **essencialidade ou relevância** para a atividade.
**Exportação**: receita **imune**, e o exportador mantém os créditos.
**Monofásico**: a cobrança se concentra no fabricante ou importador, com alíquota maior; quem revende paga zero.
Importação: PIS e Cofins-Importação, no registro da declaração.`],
['A saída de cena', `PIS e Cofins são substituídos pela **CBS**. A lei previa a troca em 1º de janeiro de 2027.
**Atenção ao calendário**: em 21/12/2026, uma decisão individual no STF homologou o acordo que adia a cobrança da CBS e do Imposto Seletivo para **1º de março de 2027**. PIS, Cofins e IPI seguem até **28 de fevereiro**. O Plenário ainda precisa confirmar: **confira antes da prova**.
O que estudar com prioridade: diferença entre os regimes, créditos, conceito de insumo e exclusão do ICMS.`]],
v:[{k:'cmp',t:'Dois regimes',h:['','Cumulativo','Não cumulativo'],r:[['PIS','0,65%','1,65%'],['Cofins','3%','7,6%'],['Soma','3,65%','9,25%'],['Créditos','Não','Sim'],['Típico do','Lucro presumido','Lucro real']]},
{k:'sort',t:'Gera crédito no não cumulativo?',b:['Gera crédito','Não gera'],i:[['Matéria-prima',0],['Salário de empregado',1],['Energia elétrica',0],['Aluguel pago a empresa',0],['Serviço pago a pessoa física',1],['Mercadoria para revenda',0]]}],
f:[['Alíquotas do regime cumulativo?','PIS 0,65% e Cofins 3%.'],['Alíquotas do não cumulativo?','PIS 1,65% e Cofins 7,6%.'],['Critério de insumo para o STJ?','Essencialidade ou relevância para a atividade (Tema 779).'],['ICMS entra na base do PIS e da Cofins?','Não. Exclui-se o ICMS destacado na nota (STF, Tema 69).'],['Receita de exportação paga PIS e Cofins?','Não. É imune (CF, art. 149, §2º, I).']],
q:[['Empresa no não cumulativo teve receita tributável de R$ 200 mil e compras de insumos com direito a crédito de R$ 120 mil. O total de PIS e Cofins a pagar é de',['R$ 7.400.','R$ 18.500.','R$ 7.300.','R$ 2.920.','R$ 11.100.'],'9,25% × 200.000 = 18.500. Crédito: 9,25% × 120.000 = 11.100. A pagar: 7.400.'],
['Para fins de crédito de PIS e Cofins, o STJ definiu insumo com base',['na essencialidade ou relevância do item para a atividade.','apenas no desgaste físico do bem em contato com o produto fabricado.','em qualquer despesa dedutível do IRPJ.','na lista taxativa de instrução normativa.','no valor do bem adquirido.'],'Tema 779. A posição fica entre a restritiva, da legislação do IPI, e a ampla, do IRPJ.'],
['NÃO gera crédito no regime não cumulativo o gasto com',['mão de obra paga a pessoa física.','energia elétrica consumida no estabelecimento.','bens adquiridos para revenda.','aluguel de prédio pago a pessoa jurídica.','insumo adquirido de pessoa jurídica tributada.'],'Vedação expressa do art. 3º, §2º, I, das Leis 10.637/2002 e 10.833/2003.'],
['Um lojista optante pelo lucro presumido, em regra, apura PIS e Cofins',['pelo regime cumulativo, a 3,65%, sem créditos.','pelo não cumulativo, com créditos.','pelo regime cumulativo, à alíquota somada de 9,25%.','apenas sobre o lucro.','somente sobre a folha de salários.'],'Pessoas jurídicas no lucro presumido permanecem, em regra, no regime cumulativo.']]},

{ id:'leg6', d:'leg', w:6, t:'CBS: incidência, fato gerador e base',
s:[
['A CBS em uma frase', `A **Contribuição Social sobre Bens e Serviços** é o tributo **federal** do novo IVA dual. O par dela é o **IBS**, de estados, DF e municípios. As regras estão na **EC 132/2023** e na **LC 214/2025**.
- Administrada pela **Receita Federal**.
- Incide sobre operações **onerosas** com **bens, inclusive direitos, e serviços**, e sobre **importações**.
- Cobrada **"por fora"**: não entra na própria base.
- Substitui PIS e Cofins. **Alíquota-padrão de 2027: 10,4%** (referência de 10,5% fixada pelo Senado, menos 0,1 ponto).
- Contribuição social: respeita só a **noventena**.`],
['Não incide, é imune ou tem alíquota menor', `**Não incide** (art. 6º): trabalho do **empregado**; transferência entre estabelecimentos do **mesmo contribuinte**; venda de participação societária; fusão, cisão e incorporação; **rendimentos financeiros** e dividendos, com ressalvas.
**Imune**: **exportações**, livros, entidades religiosas, partidos e as demais hipóteses do art. 9º da lei.
**Alíquota zero**: **Cesta Básica Nacional** e medicamentos listados.
**Redução de 60%**: saúde, educação, dispositivos médicos, produtos agropecuários in natura, entre outros. **Redução de 30%**: profissões intelectuais regulamentadas.
**Cashback**: devolução a famílias do CadÚnico com renda de até meio salário mínimo por pessoa.`],
['Quando, onde e sobre quanto', `**Fato gerador** (art. 10): momento do **fornecimento**. No transporte iniciado no país, o **início**. Nos demais serviços, o **término**.
**Local da operação**, princípio do **destino**:
- Bem móvel: onde é **entregue** ou disponibilizado ao destinatário.
- Imóvel e serviço ligado a ele: onde o imóvel está.
- Serviço prestado fisicamente sobre a pessoa: onde é prestado.
- Regra geral dos demais: **domicílio do destinatário ou adquirente**, conforme o caso.
**Base** (art. 12): **valor da operação**, com frete cobrado pelo fornecedor, juros, multas e **descontos condicionais**. **Fora**: o próprio IBS e CBS, IPI, **descontos incondicionais** e, na transição, ICMS, ISS, PIS e Cofins.
**Contribuinte**: quem fornece no exercício de atividade econômica, de forma habitual ou em volume que a caracterize, ou de forma profissional, e o importador. Plataformas digitais podem ser responsáveis.`]],
v:[{k:'calc',id:'cbs'},
{k:'sort',t:'Entra na base de cálculo da CBS?',b:['Entra na base','Fica fora'],i:[['Frete cobrado pelo vendedor',0],['A própria CBS',1],['Juros e multa',0],['Desconto incondicional',1],['Desconto condicional',0],['IPI',1]]}],
f:[['Qual o fato gerador da CBS?','O fornecimento oneroso de bens ou serviços (LC 214/2025, arts. 4º e 10).'],['Alíquota-padrão da CBS em 2027?','10,4%: referência de 10,5% menos 0,1 ponto percentual.'],['A CBS integra a própria base?','Não. É cobrada por fora.'],['Transferência entre filiais paga CBS?','Não (art. 6º, II).'],['Princípio do local da operação?','Destino.'],['Quem administra a CBS?','A Receita Federal.']],
q:[['Uma loja vendeu mercadoria por R$ 1.000, com frete próprio de R$ 100, desconto incondicional de R$ 50 e IPI de R$ 30 em separado. A base de cálculo da CBS é de',['R$ 1.050.','R$ 1.000.','R$ 1.080.','R$ 950.','R$ 1.100.'],'1.000 + 100 de frete − 50 de desconto incondicional = 1.050. O IPI não integra a base (art. 12, §2º, II).'],
['NÃO há incidência de CBS',['na transferência entre estabelecimentos do mesmo contribuinte.','na importação de serviço por empresa.','na locação onerosa de bem móvel por empresa.','na venda de mercadoria a consumidor final não contribuinte do tributo.','no licenciamento oneroso de software.'],'LC 214/2025, art. 6º, II. Ainda assim, exige-se a emissão de documento fiscal.'],
['Em contrato de consultoria prestada por empresa, concluída em 10 de maio e paga em 5 de junho, o fato gerador da CBS ocorre, em regra,',['no término do fornecimento, em 10 de maio.','no pagamento, em 5 de junho.','na assinatura do contrato.','na emissão da nota, qualquer que seja a data.','no último dia do ano.'],'Art. 10, §1º, III: nos demais serviços, no término do fornecimento.'],
['A CBS caracteriza-se por',['ser cobrada por fora e seguir o princípio do destino.','ser cobrada por dentro e seguir o princípio da origem.','incidir sobre exportações.','ser administrada pelos Estados.','substituir o ICMS e o ISS.'],'ICMS e ISS serão substituídos pelo IBS. As exportações são imunes.']]},

{ id:'leg7', d:'leg', w:7, t:'CBS: créditos e split payment; Imposto Seletivo',
s:[
['Não cumulatividade plena', `O contribuinte do regime regular desconta o que foi **cobrado nas etapas anteriores**.
- O crédito nasce quando o débito do fornecedor é **extinto**, por qualquer modalidade, e com **documento fiscal eletrônico idôneo** (art. 47).
- **Só não gera crédito** a compra de **uso ou consumo pessoal** e as hipóteses previstas na lei.
- **Crédito de CBS só paga CBS; crédito de IBS só paga IBS.**
- Compra de empresa do **Simples** também gera crédito, no valor efetivamente cobrado.
- **Isenção e imunidade**, em regra, não geram crédito para a etapa seguinte e **anulam** o das anteriores. **Exportação mantém** os créditos. **Alíquota zero** também mantém.`],
['Como o débito se extingue', `**Cinco modalidades** (art. 27):
- **Compensação** com créditos.
- **Pagamento** pelo contribuinte.
- ***Split payment***: o tributo é separado na **liquidação financeira** e vai direto ao governo.
- **Recolhimento pelo adquirente**.
- Pagamento pelo **responsável**.
Sobrou crédito? Pede **ressarcimento** ou usa nos períodos seguintes. **Pagamento a maior** gera crédito ou restituição, com cuidado para quem já repassou o valor ao comprador.
**Devolução ou cancelamento** da operação: estorna o débito do fornecedor e o crédito do comprador.
**Uso ou consumo pessoal**: joias, bebidas alcoólicas, armas, bens de recreação e itens dados a sócios ou empregados, salvo se necessários à atividade.`],
['Imposto Seletivo', `Incide sobre bens e serviços **prejudiciais à saúde ou ao meio ambiente** (LC 214/2025, art. 409): **veículos, embarcações e aeronaves, fumo, bebidas alcoólicas, bebidas açucaradas, bens minerais, apostas e *fantasy sport***.
- Incide **uma única vez** e **não gera crédito**.
- **Não incide** sobre **exportações**, energia elétrica e telecomunicações.
- **Integra a base** da CBS e do IBS, mas não a própria base.
- Administração da **Receita Federal**; processo pelo Decreto 70.235.
- Fato gerador: primeiro fornecimento, arrematação, importação, extração, consumo pelo fabricante, entre outros.
- Alíquotas na **MP 1.399/2026**, que depende do Congresso. A cobrança, prevista para o começo de 2027, foi adiada para **1º de março** pelo mesmo acordo da CBS no STF: confira.`]],
v:[{k:'svg',id:'cadeia'},
{k:'cmp',t:'CBS x Imposto Seletivo',h:['','CBS','Imposto Seletivo'],r:[['Natureza','Contribuição social','Imposto'],['Objetivo','Arrecadar para a seguridade','Desestimular o consumo'],['Quantas vezes incide','Em cada etapa, com crédito','Uma só vez'],['Gera crédito?','Sim','Não']]}],
f:[['O que é split payment?','Recolhimento do tributo na própria liquidação financeira da operação.'],['Crédito de CBS paga IBS?','Não. Cada um só compensa com o seu.'],['Qual compra não gera crédito de CBS?','A de uso ou consumo pessoal, além das exceções da lei.'],['O Imposto Seletivo gera crédito?','Não. Incide uma única vez, sem créditos.'],['O Imposto Seletivo integra a base da CBS?','Sim. Entra na base da CBS e do IBS.'],['Exportador mantém créditos da CBS?','Sim.']],
q:[['Indústria vende a uma loja por R$ 100 e a loja revende por R$ 150. Considerando só a CBS à alíquota de 10,4% e crédito integral, a loja deve recolher',['R$ 5,20.','R$ 15,60.','R$ 10,40.','R$ 26,00.','R$ 0,00.'],'Débito: 15,60. Crédito: 10,40. A pagar: 5,20, ou seja, 10,4% do valor agregado de 50.'],
['O Imposto Seletivo NÃO incide sobre',['operações com energia elétrica.','bebidas açucaradas.','produtos fumígenos.','concursos de prognósticos.','extração de bens minerais.'],'LC 214/2025, art. 413, II.'],
['A apropriação de crédito de CBS pelo adquirente condiciona-se, em regra, a',['extinção do débito anterior e documento fiscal eletrônico idôneo.','pagamento em dinheiro ao fornecedor.','autorização prévia da Receita Federal para cada operação de aquisição.','uso do bem diretamente na produção.','opção do fornecedor pelo lucro real.'],'Art. 47, caput e §1º, II. Não se exige vínculo físico com a produção, como em regimes antigos.'],
['Um contribuinte tem saldo credor de CBS e débito de IBS no mesmo período. Ele',['não pode compensar um com o outro.','pode compensar até 30%.','pode compensar integralmente.','pode compensar apenas na exportação.','deve estornar o crédito.'],'Art. 47, §1º, I: vedada, em qualquer hipótese, a compensação cruzada entre IBS e CBS.']]},

{ id:'leg8', d:'leg', w:8, t:'Simples Nacional',
s:[
['Quem é pequeno', `- **Microempresa (ME)**: receita bruta anual de até **R$ 360 mil**.
- **Empresa de pequeno porte (EPP)**: acima de R$ 360 mil e até **R$ 4,8 milhões**.
- **MEI**: até **R$ 81 mil** por ano, em valores fixos mensais.
- No ano de abertura, o limite é **proporcional** aos meses.
- **Sublimite** de **R$ 3,6 milhões** para recolher ICMS e ISS (e IBS) dentro do regime.
A opção é **irretratável** para todo o ano-calendário. A reforma mudou calendário e regras da opção para 2027: confira no Portal do Simples.`],
['O que entra na guia única', `O DAS reúne: **IRPJ, CSLL, contribuição patronal previdenciária, IPI, PIS/Cofins (CBS), ICMS e ISS (IBS)**.
**Ficam de fora**: IOF, II, IE, ITR, FGTS, imposto sobre ganho de capital, contribuição do empregado e tributos na importação.
Com a reforma, a empresa pode **continuar no Simples** e optar por recolher **CBS e IBS pelo regime regular**, para transferir crédito integral aos clientes.
**Alíquota efetiva** = (receita dos últimos 12 meses × alíquota nominal − parcela a deduzir) ÷ receita dos últimos 12 meses.
**Anexos**: I comércio, II indústria, III a V serviços.`],
['Quem não pode e quem sai', `**Vedados**: sócio domiciliado no **exterior**; empresa com **pessoa jurídica no capital** ou que participe de outra; filial de empresa estrangeira; **S.A.**; bancos e factoring; **débito** com fisco ou INSS sem exigibilidade suspensa; cessão de mão de obra, com exceções.
**Exclusão por excesso de receita**:
- Passou em **mais de 20%**: sai no **mês seguinte**.
- Passou em **até 20%**: sai em **1º de janeiro** do ano seguinte.
**Exclusão de ofício**: embaraço à fiscalização, interpostas pessoas, falta de livro-caixa, contrabando ou descaminho, prática reiterada de infração.
Débito: 90 dias da ciência para regularizar e ficar.
**Fiscalizam**: Receita Federal, estados e municípios. O **processo administrativo** é do ente que autuou. Na Justiça, em regra a **União** responde, pela PGFN.`]],
v:[{k:'bars',t:'Limites de receita anual (R$ mil)',n:[['MEI',81,'R$ 81 mil'],['ME',360,'R$ 360 mil'],['Sublimite',3600,'R$ 3,6 milhões'],['EPP',4800,'R$ 4,8 milhões']]},
{k:'calc',id:'simples'},
{k:'sort',t:'Está dentro do DAS?',b:['Dentro','Fora'],i:[['CSLL',0],['IOF',1],['ICMS',0],['Imposto de Importação',1],['Contribuição patronal',0],['FGTS',1],['IPI',0],['ITR',1]]}],
f:[['Limite da EPP?','Acima de R$ 360 mil até R$ 4,8 milhões por ano.'],['Limite do MEI?','R$ 81 mil por ano (LC 123, art. 18-A).'],['Passou do limite em mais de 20%: quando sai?','A partir do mês seguinte ao do excesso.'],['Passou em até 20%?','Sai em 1º de janeiro do ano seguinte.'],['Sociedade anônima pode ser do Simples?','Não.'],['O Simples inclui IOF?','Não.']],
q:[['Empresa optante, em atividade há 5 anos, acumulou R$ 6 milhões de receita até setembro. Os efeitos da exclusão começam',['em outubro do mesmo ano.','em 1º de janeiro do ano seguinte.','retroativamente a 1º de janeiro do mesmo ano.','após decisão administrativa definitiva.','em setembro, no dia do excesso.'],'O excesso supera 20% do limite (4,8 × 1,2 = 5,76 milhões). Exclusão no mês subsequente (LC 123, art. 31, V, "a").'],
['Pode optar pelo Simples Nacional a sociedade que',['tenha dois sócios pessoas físicas e receita de R$ 2 milhões.','tenha sócio domiciliado no exterior.','seja constituída como sociedade por ações.','participe do capital de outra pessoa jurídica, com qualquer percentual.','explore atividade de factoring.'],'As demais são vedações do art. 3º, §4º, ou do art. 17 da LC 123/2006.'],
['Receita dos últimos 12 meses de R$ 400.000, alíquota nominal de 9,5% e parcela a deduzir de R$ 13.860. A alíquota efetiva é de aproximadamente',['6,04%.','9,50%.','3,47%.','5,40%.','7,30%.'],'(400.000 × 9,5% − 13.860) ÷ 400.000 = 24.140 ÷ 400.000 = 6,035%.'],
['A exclusão de ofício do Simples Nacional cabe quando a empresa',['oferecer embaraço à fiscalização.','mudar de endereço no mesmo município.','contratar empregado.','reduzir sua receita.','abrir filial em outro estado.'],'LC 123/2006, art. 29, II.']]},

{ id:'leg9', d:'leg', w:9, t:'IPI, IOF, ITR e CIDE-Combustíveis',
s:[
['IPI', `Imposto **seletivo** (conforme a essencialidade), **não cumulativo** e **extrafiscal**. O Executivo altera alíquotas por **decreto**. Respeita só os 90 dias.
- **Fatos geradores**: **desembaraço** do importado, **saída** do estabelecimento industrial ou equiparado, **arrematação** em leilão.
- **Industrialização**: transformação, beneficiamento, montagem, acondicionamento e renovação.
- **Importador** é equiparado a industrial: paga no desembaraço e na revenda (STF, Tema 906).
- **Exportação**: imune.
- **Com a reforma**: alíquota **zero** para quase tudo, mantido para produtos com industrialização incentivada na **Zona Franca de Manaus**. A data segue o calendário da CBS.`],
['IOF e ITR', `**IOF**: crédito, câmbio, seguro e títulos. Regulatório: alíquota por **decreto**, sem nenhuma anterioridade.
- **Crédito**: fato gerador na **entrega** do valor. Ouro como ativo financeiro: só IOF, na operação de origem.
- **Contribuinte**: tomador do crédito, comprador da moeda, segurado. O banco é **responsável**.
**ITR**: propriedade, domínio útil ou posse de imóvel **fora da zona urbana**, em **1º de janeiro**. Homologação.
- Progressivo para desestimular a **terra improdutiva**: depende da **área** e do **grau de utilização**. Vai de 0,03% a 20%.
- Base: **Valor da Terra Nua Tributável**, sem construções nem plantações.
- Imune a **pequena gleba** de quem não tem outro imóvel.
- **Município** fica com 50%, ou **100%** se optar por fiscalizar e cobrar, sem reduzir o imposto.`],
['CIDE-Combustíveis', `Contribuição de intervenção da União sobre **importação e venda no mercado interno** de petróleo, gás e derivados e álcool combustível (Lei 10.336/2001).
- **Contribuintes**: **produtor, formulador e importador**.
- **Alíquota específica**: valor fixo por metro cúbico ou tonelada, e não percentual.
- O **Executivo** pode reduzir e restabelecer a alíquota **sem anterioridade anual**, respeitando os 90 dias quando aumenta.
- **Destino vinculado**: subsídios a combustíveis, projetos ambientais, infraestrutura de transportes e, desde a EC 132/2023, subsídio a **tarifas de transporte público**.
- **Não incide** na exportação.`]],
v:[{k:'cmp',t:'Quatro tributos em uma tela',h:['','IPI','IOF','ITR','CIDE'],r:[['Fato gerador','Desembaraço, saída, arrematação','Crédito, câmbio, seguro, títulos','Imóvel rural em 1º/01','Importar ou vender combustível'],['Muda por decreto?','Sim','Sim','Não','Sim, nos limites'],['Anterioridade','90 dias','Nenhuma','As duas','90 dias'],['Destaque','Seletivo','Regulatório','Terra improdutiva','Alíquota específica']]},
{k:'sort',t:'De quem é a característica?',b:['IPI','IOF','ITR'],i:[['Valor da Terra Nua',2],['Desembaraço aduaneiro',0],['Câmbio',1],['Grau de utilização',2],['Seletividade',0],['Seguro',1]]}],
f:[['Três fatos geradores do IPI?','Desembaraço, saída do estabelecimento e arrematação em leilão.'],['Data do fato gerador do ITR?','1º de janeiro de cada ano.'],['Quando o município fica com 100% do ITR?','Quando opta por fiscalizar e cobrar, sem reduzir o imposto.'],['Contribuintes da CIDE-Combustíveis?','Produtor, formulador e importador.'],['Quem é contribuinte do IOF-crédito?','O tomador. A instituição financeira é responsável.'],['Base de cálculo do ITR?','Valor da Terra Nua Tributável.']],
q:[['Importador trouxe produto acabado e pagou IPI no desembaraço. Ao revendê-lo no mercado interno, sem industrializar, segundo o STF,',['incide IPI na saída, com direito ao crédito do pago na importação.','não incide IPI, por configurar bitributação.','incide IPI apenas se houver nova industrialização do produto no país.','incide IOF no lugar do IPI.','incide IPI sem direito a crédito.'],'STF, Tema 906: é constitucional a incidência no desembaraço e na saída. O importador é equiparado a industrial.'],
['Decreto presidencial publicado hoje aumentou o IOF sobre operações de crédito, dentro dos limites legais. O aumento vale',['imediatamente.','após 90 dias.','em 1º de janeiro seguinte.','após aprovação do Congresso.','após 30 dias.'],'O IOF é exceção à legalidade estrita na alíquota e às duas anterioridades (CF, arts. 153, §1º, e 150, §1º).'],
['Sobre o ITR, é correto afirmar que',['pode ser fiscalizado e cobrado pelo município que assim optar.','tem como base o valor de mercado, incluídas as benfeitorias do imóvel.','tem alíquota única nacional.','é lançado de ofício pela União.','incide apenas sobre imóvel improdutivo.'],'CF, arts. 153, §4º, III, e 158, II.'],
['A alíquota da CIDE-Combustíveis é',['específica, em valor fixo por unidade de medida.','ad valorem, sobre o preço ao consumidor.','progressiva conforme a receita do produtor.','definida por cada estado.','a mesma do IPI.'],'Lei 10.336/2001, art. 5º: valores em reais por m³ ou tonelada.']]}
]);
