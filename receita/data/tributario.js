// Questões: a PRIMEIRA alternativa é sempre a correta; o app embaralha na hora.
RFB.add([
{ id:'trib1', d:'trib', w:1, t:'Tributo, espécies e competência',
s:[
['O que é tributo', `O art. 3º do CTN tem cinco peças. Se faltar uma, não é tributo.
- **Prestação pecuniária compulsória**: paga em dinheiro, sem depender da vontade.
- **Em moeda ou cujo valor nela se possa exprimir**.
- **Que não constitua sanção de ato ilícito**: multa não é tributo.
- **Instituída em lei**.
- **Cobrada por atividade administrativa plenamente vinculada**: o fiscal não escolhe se cobra.
A renda obtida com crime pode ser tributada: o fato gerador é auferir renda, não o crime. É o princípio *pecunia non olet*.`],
['As cinco espécies', `O STF adota a teoria **pentapartida**: impostos, taxas, contribuições de melhoria, empréstimos compulsórios e contribuições especiais.
- **Imposto**: não vinculado a atividade estatal específica.
- **Taxa**: poder de polícia, ou serviço público **específico e divisível**, usado ou posto à disposição.
- **Contribuição de melhoria**: obra pública **que valoriza imóvel**.
- **Empréstimo compulsório**: só a União, por **lei complementar**, com receita vinculada à causa.
- **Contribuições especiais**: definidas pela **finalidade** (seguridade, CIDE, categorias profissionais).`],
['Quem pode criar', `**Competência tributária** é o poder de criar o tributo por lei. É **indelegável**. Já a **capacidade tributária ativa** (arrecadar e fiscalizar) pode ser delegada a outra pessoa de direito público.
- Não usar a competência **não** a transfere a outro ente.
- **Competência residual**: a União cria novos impostos por lei complementar, não cumulativos e com fato gerador e base diferentes dos já previstos na Constituição.
- **Extraordinário de guerra**: só a União, mesmo sobre fatos de outros entes.
- **Depois da EC 132/2023**: a União ganhou a **CBS** e o **Imposto Seletivo**; estados, DF e municípios **compartilham** o IBS.`]],
v:[{k:'tree',t:'Pergunta-chave: o Estado faz algo específico por você?',root:'Tributo',n:[['circle-off','Não: imposto',['IR, IPI, ITR, ICMS, IPTU']],['badge-check','Sim: serviço ou polícia → taxa',['Específico e divisível']],['construction','Sim: obra que valoriza → contribuição de melhoria',['Limite: valorização e custo']],['piggy-bank','Será devolvido → empréstimo compulsório',['Lei complementar da União']],['target','Tem finalidade → contribuição especial',['CBS, CSLL, CIDE']]]},
{k:'sort',t:'Coloque cada cobrança na espécie certa',b:['Imposto','Taxa','Contribuição especial'],i:[['ITR',0],['Coleta domiciliar de lixo',1],['CSLL',2],['Imposto Seletivo',0],['Fiscalização de estabelecimento',1],['CBS',2]]}],
f:[['Multa é tributo?','Não. Tributo não pode ser sanção de ato ilícito (CTN, art. 3º).'],['Competência tributária pode ser delegada?','Não. Só a capacidade ativa (arrecadar e fiscalizar) pode ser delegada.'],['Requisitos do imposto residual da União?','Lei complementar, não cumulatividade e fato gerador e base de cálculo diferentes dos impostos já previstos na Constituição.'],['Serviço que justifica taxa?','Específico e divisível, prestado ou posto à disposição do contribuinte.'],['Quem institui empréstimo compulsório e como?','Só a União, por lei complementar, com receita vinculada à despesa que o fundamentou.']],
q:[['Uma lei federal criou cobrança para custear o serviço de iluminação das ruas, chamando-a de "taxa". Segundo o STF, a cobrança é',['inválida, pois o serviço de iluminação pública não é específico e divisível.','válida, pois todo serviço público pode ser remunerado por taxa.','válida, desde que a receita seja destinada ao serviço.','inválida, pois taxas só podem ter como fato gerador o exercício do poder de polícia.','válida, se instituída por lei complementar.'],'Súmula Vinculante 41: o serviço de iluminação pública não pode ser remunerado mediante taxa. O custeio se faz pela contribuição prevista no art. 149-A da Constituição.'],
['Um município nunca instituiu o ISS. Diante da omissão, o Estado criou lei cobrando o imposto naquele território. A conduta do Estado é',['inconstitucional, pois a omissão não transfere a competência.','constitucional, enquanto durar a omissão do ente competente.','constitucional, se houver convênio posterior.','inconstitucional, apenas porque faltou lei complementar.','constitucional, por ser competência concorrente plena.'],'CTN, art. 8º: o não exercício da competência não a defere a pessoa jurídica diversa. A competência é indelegável e incaducável.'],
['Sobre o rendimento obtido com jogo ilegal, o imposto de renda',['incide, pois o fato gerador abstrai a validade dos atos praticados.','não incide, porque o tributo não pode constituir sanção de ato ilícito.','incide como penalidade, com alíquota majorada.','não incide, salvo condenação criminal definitiva.','incide só se o contribuinte declarar espontaneamente a origem.'],'CTN, art. 118. O fato tributado é auferir renda; a ilicitude da origem não importa. Não se trata de punição.'],
['São características do empréstimo compulsório:',['competência da União, lei complementar e recursos vinculados.','competência comum, lei ordinária e receita livre.','competência da União, medida provisória e receita vinculada à saúde.','competência dos Estados, lei complementar e dispensa de devolução.','competência da União, lei ordinária e receita vinculada.'],'CF, art. 148. Como exige lei complementar, não cabe medida provisória.']]},

{ id:'trib2', d:'trib', w:2, t:'Princípios e imunidades',
s:[
['Legalidade e anterioridade', `**Legalidade**: criar ou aumentar tributo exige lei. Atualizar a base pelo índice oficial de inflação não é aumento.
**Anterioridade anual**: não se cobra no mesmo ano da publicação da lei. **Nonagesimal**: não se cobra antes de 90 dias. Em regra, as duas valem juntas.
- **Não respeitam nenhuma**: II, IE, IOF, imposto de guerra e empréstimo compulsório de guerra ou calamidade.
- **Só 90 dias**: IPI e contribuições da seguridade social (inclusive a CBS).
- **Só a anual**: imposto de renda e a **base de cálculo** do IPTU e do IPVA.`],
['Os outros princípios', `- **Irretroatividade**: a lei não alcança fatos anteriores a ela.
- **Isonomia**: tratar igual quem está em situação equivalente.
- **Não confisco**: vale para tributos e também para multas.
- **Uniformidade geográfica**: tributo federal igual em todo o país, salvo incentivo para equilibrar regiões.
- **Liberdade de tráfego**: tributo não pode barrar pessoas ou bens; pedágio é admitido.
- **Depois da EC 132/2023**: o sistema deve observar **simplicidade, transparência, justiça tributária, cooperação e defesa do meio ambiente**.`],
['Imunidade não é isenção', `**Imunidade** está na **Constituição** e impede a própria competência. **Isenção** está na **lei** e dispensa o pagamento.
- **Recíproca**: entes não cobram **impostos** uns dos outros sobre patrimônio, renda e serviços. Vale para autarquias e fundações públicas nas finalidades essenciais.
- **Religiosa**: entidades religiosas e templos de qualquer culto, **inclusive suas organizações assistenciais e beneficentes**.
- **Partidos, sindicatos de trabalhadores, educação e assistência social sem fins lucrativos**, atendidos os requisitos da lei.
- **Livros, jornais, periódicos e o papel de impressão**, incluindo o livro digital (SV 57).
- **Fonogramas e videofonogramas musicais brasileiros**.
Essas imunidades do art. 150, VI, são só para **impostos**, não para taxas.`]],
v:[{k:'cmp',t:'Exceções à anterioridade',h:['Tributo','Espera o ano seguinte?','Espera 90 dias?'],r:[['Regra geral','✔ Sim','✔ Sim'],['II, IE, IOF','✖ Não','✖ Não'],['IPI','✖ Não','✔ Sim'],['CBS, CSLL e demais da seguridade','✖ Não','✔ Sim'],['Imposto de renda','✔ Sim','✖ Não'],['Base do IPTU e do IPVA','✔ Sim','✖ Não']]},
{k:'sort',t:'Imunidade ou isenção?',b:['Imunidade','Isenção'],i:[['Está na Constituição',0],['Está em lei do ente',1],['IPTU de templo próprio',0],['Dispensa de pagamento por lei a taxista',1],['Imposto sobre livro digital',0],['Exclui o crédito tributário',1]]}],
f:[['Quais tributos fogem das duas anterioridades?','II, IE, IOF, imposto extraordinário de guerra e empréstimo compulsório de guerra ou calamidade.'],['IPI e anterioridade?','Dispensa a anual, mas respeita os 90 dias.'],['Imposto de renda e anterioridade?','Respeita a anual, mas não os 90 dias.'],['Imunidade recíproca alcança taxas?','Não. Só impostos sobre patrimônio, renda ou serviços.'],['Livro digital é imune?','Sim, inclusive o suporte exclusivo para fixá-lo (Súmula Vinculante 57).']],
q:[['Lei publicada em 20/11/2026 majorou a alíquota do imposto de renda da pessoa jurídica. Quanto à anterioridade, a majoração pode alcançar fatos geradores a partir de',['1º/01/2027, pois o imposto não se sujeita à noventena.','18/02/2027, após 90 dias.','20/11/2026, pois se trata de imposto de natureza extrafiscal.','1º/01/2028, em razão das duas anterioridades.','20/11/2027, um ano após a publicação.'],'O IR respeita a anterioridade anual, mas é exceção à nonagesimal (CF, art. 150, §1º).'],
['Um município cobrou de uma autarquia federal a taxa de coleta domiciliar de lixo de prédio usado em suas finalidades. A cobrança é',['possível, pois a imunidade recíproca abrange apenas impostos.','vedada, pois a imunidade recíproca alcança todos os tributos.','vedada, pois autarquias não são contribuintes.','possível, pois autarquias não têm imunidade alguma.','vedada, salvo se houver convênio com a União.'],'CF, art. 150, VI, "a": a vedação é de instituir impostos. A SV 19 admite a taxa de coleta domiciliar de lixo.'],
['Decreto municipal atualizou a base de cálculo do IPTU pelo índice oficial de inflação. O ato é',['válido, pois atualização monetária não equivale a majoração.','inválido, pois qualquer mudança na base exige lei.','válido, desde que a atualização seja superior à inflação do período.','inválido, por violar a anterioridade nonagesimal.','válido somente se aprovado por lei complementar.'],'CTN, art. 97, §2º, e Súmula 160 do STJ: por decreto, até o índice oficial. Acima dele, só por lei. A EC 132/2023 permitiu ainda atualizar a base por decreto conforme critérios previstos em lei municipal.'],
['Imóvel de um templo está alugado, e a renda é aplicada nas atividades essenciais da entidade. Quanto ao IPTU, o imóvel',['permanece imune, pois a renda é aplicada nas finalidades essenciais.','perde a imunidade, por estar em uso por terceiro.','é isento, dependendo de lei municipal.','é imune apenas se o locatário também for entidade religiosa.','perde a imunidade só na proporção do aluguel.'],'Mesma lógica da Súmula Vinculante 52: imóvel alugado continua imune se o aluguel for aplicado nas atividades essenciais.']]},

{ id:'trib3', d:'trib', w:3, t:'Legislação, obrigação e sujeitos',
s:[
['Quando a norma começa e a quem se aplica', `**Legislação tributária** inclui leis, tratados, decretos e normas complementares (atos normativos, decisões com eficácia normativa, práticas reiteradas e convênios).
Quando a norma complementar não diz a data (CTN, art. 103):
- **Atos normativos**: na publicação.
- **Decisões administrativas com eficácia normativa**: 30 dias após a publicação.
- **Convênios**: na data neles prevista.
**Retroage** (art. 106): a lei **expressamente interpretativa**, sem punir a infração ao dispositivo interpretado; e a lei **mais benéfica sobre infração**, se o ato não estiver definitivamente julgado. Lei que só reduz o **tributo** não retroage.`],
['Interpretar e integrar', `Na falta de regra expressa, siga a ordem do art. 108: **analogia → princípios gerais de direito tributário → princípios gerais de direito público → equidade**.
- Analogia não cria tributo; equidade não dispensa tributo devido.
- Interpretação **literal** (art. 111): suspensão ou exclusão do crédito, isenção e dispensa de obrigação acessória.
- Na **dúvida sobre infração**, interpreta-se a favor do acusado (art. 112).`],
['Obrigação e quem responde por ela', `**Principal**: pagar tributo **ou multa**. Nasce da **lei**. **Acessória**: fazer ou não fazer (declarar, emitir nota). Decorre da **legislação**. Descumprida, converte-se em principal quanto à multa.
- **Contribuinte**: relação pessoal e direta com o fato gerador.
- **Responsável**: obrigado por lei, sem ser contribuinte.
- **Contrato particular** não muda o sujeito passivo perante o fisco, salvo lei (art. 123).
- **Capacidade tributária passiva** não depende de capacidade civil, nem de a empresa estar regularmente constituída.
- **Solidariedade**: sem benefício de ordem. O pagamento de um aproveita aos demais; a interrupção da prescrição atinge todos.
- **Domicílio**: o contribuinte elege, mas o fisco pode recusar se dificultar a fiscalização. A **LC 236/2026** pôs no CTN as intimações por **Domicílio Tributário Eletrônico**.`]],
v:[{k:'flow',t:'Do texto da lei até a cobrança (toque em cada etapa)',n:[['file-text','Hipótese de incidência','Descrição abstrata na lei: "auferir renda".'],['zap','Fato gerador','O fato acontece no mundo real: Maria recebe salário.'],['link','Obrigação tributária','Nasce automaticamente. Ainda não dá para cobrar.'],['stamp','Lançamento','A autoridade formaliza o valor e o devedor.'],['coins','Crédito tributário','Agora é exigível.']]},
{k:'flow',t:'Ordem da integração (art. 108)',n:[['copy','1. Analogia','Não pode resultar em cobrança de tributo não previsto em lei.'],['scale','2. Princípios de direito tributário','Os específicos do ramo.'],['landmark','3. Princípios de direito público','Os mais gerais.'],['heart-handshake','4. Equidade','Não pode dispensar tributo devido.']]}],
f:[['Quando a lei tributária retroage?','Se for expressamente interpretativa, ou se for mais benéfica quanto a infração em ato não definitivamente julgado (CTN, art. 106).'],['Lei que reduz alíquota retroage?','Não. A retroatividade benigna vale para penalidades, não para o tributo.'],['Contrato que transfere o IPTU ao inquilino vale contra o fisco?','Não, salvo disposição de lei em contrário (CTN, art. 123).'],['O que gera a obrigação acessória?','A legislação tributária, e não só a lei em sentido estrito.'],['Menor de idade pode ser contribuinte?','Sim. A capacidade tributária independe da capacidade civil (CTN, art. 126).']],
q:[['Auto de infração em discussão administrativa aplicou multa de 75%. Sobreveio lei reduzindo a multa para 50% e a alíquota do tributo de 15% para 10%. Ao caso aplica-se',['a multa de 50% e a alíquota de 15%.','a multa de 50% e a alíquota de 10%.','a multa de 75% e a alíquota de 15%.','a multa de 75% e a alíquota de 10%.','a multa de 50%, extinguindo-se o tributo.'],'A penalidade menos severa retroage enquanto o ato não estiver definitivamente julgado (art. 106, II, "c"). O tributo segue a lei da data do fato gerador (art. 144).'],
['João e Pedro são coproprietários de imóvel e devedores solidários do ITR. A lei concedeu remissão pessoal a João. Nesse caso,',['a solidariedade subsiste quanto a Pedro pelo saldo.','a dívida se extingue para ambos.','Pedro deve responder pela totalidade, sem desconto.','a remissão é ineficaz, por violar a isonomia.','o fisco deve cobrar primeiro os bens de João.'],'CTN, art. 125, II: isenção ou remissão exonera todos, salvo se outorgada pessoalmente a um deles, caso em que a solidariedade permanece quanto aos demais pelo saldo.'],
['Deve ser interpretada literalmente a legislação tributária que disponha sobre',['outorga de isenção.','definição de fato gerador.','responsabilidade dos sucessores.','lançamento por homologação.','domicílio tributário.'],'CTN, art. 111: suspensão ou exclusão do crédito, outorga de isenção e dispensa do cumprimento de obrigações acessórias.'],
['Uma sociedade funciona sem registro na Junta Comercial. Quanto à capacidade tributária passiva, ela',['a possui, bastando configurar unidade econômica ou profissional.','não a possui, até regularizar o registro na Junta Comercial e no CNPJ.','só a possui se tiver CNPJ ativo.','a transfere integralmente ao contador.','só a possui para obrigações acessórias.'],'CTN, art. 126, III: a capacidade independe de a pessoa jurídica estar regularmente constituída.']]},

{ id:'trib4', d:'trib', w:4, t:'Responsabilidade, lançamento e multas',
s:[
['Responsabilidade dos sucessores', `- **Compra de imóvel**: o comprador responde pelos tributos do imóvel, salvo se a **prova de quitação** constar do título. Em **hasta pública**, a dívida recai sobre o preço.
- **Morte**: respondem o espólio e, depois, os herdeiros, até o limite do quinhão.
- **Fusão, incorporação, transformação e cisão**: a empresa resultante responde, inclusive pelas **multas** (Súmula 554 do STJ).
- **Compra de estabelecimento** (art. 133), se continuar a mesma atividade: responde **integralmente** se o vendedor parar; **subsidiariamente** se ele continuar ou voltar a atuar em até **6 meses**. Exceção: compra em falência ou recuperação judicial, salvo fraude ou parentesco.`],
['Terceiros, infrações e denúncia espontânea', `- **Art. 134**: pais, tutores, inventariantes, sócios em liquidação de sociedade de pessoas respondem quando for impossível cobrar do contribuinte. Alcança multas **de mora**.
- **Art. 135**: administradores respondem **pessoalmente** por excesso de poderes ou infração à lei, contrato ou estatuto. Só **não pagar** não basta (Súmula 430); **dissolução irregular** basta (Súmula 435).
- **Art. 136**: a responsabilidade por infração independe da intenção, salvo lei em contrário.
**Denúncia espontânea (art. 138)**: confessar e pagar o tributo com juros antes da fiscalização afasta a multa. A **LC 236/2026** deixou expresso que afasta **também a multa de mora**. Para o STJ (Súmula 360), não vale para tributo já declarado e pago com atraso.`],
['Lançamento e limites da multa', `Lançar é ato **privativo** da autoridade administrativa, vinculado e obrigatório. Aplica-se a lei **da data do fato gerador**, mas novos poderes de fiscalização valem de imediato.
- **De ofício**: o fisco faz tudo (IPTU, auto de infração).
- **Por declaração**: o contribuinte informa e o fisco calcula.
- **Por homologação**: o contribuinte calcula e paga antes; o fisco confere (IR, CBS, IPI).
**Novos tetos de multa no CTN (art. 113-A, LC 236/2026)**: **75%** em geral, **100%** com fraude, sonegação ou conluio dolosos, **150%** na reincidência.
**Descontos (art. 142, §5º)**: 50% pagando no prazo da impugnação, 40% parcelando nesse prazo; depois e antes da dívida ativa, 30% e 20%. Devedor contumaz não tem redução.`]],
v:[{k:'cmp',t:'Tipos de lançamento',h:['','Quem calcula','Exemplo'],r:[['De ofício','O fisco','IPTU, auto de infração'],['Por declaração','Contribuinte informa, fisco calcula','ITCMD em alguns estados'],['Por homologação','Contribuinte calcula e paga','IR, IPI, CBS']]},
{k:'bars',t:'Teto das multas no CTN (LC 236/2026)',n:[['Regra geral',75,'75%'],['Fraude dolosa',100,'100%'],['Reincidência',150,'150%']]},
{k:'flow',t:'Comprei uma empresa: respondo pelas dívidas?',n:[['store','Continuou a mesma atividade?','Se não continuou, em regra não responde pelo art. 133.'],['door-closed','O vendedor parou de vez?','Então você responde integralmente.'],['refresh-cw','Ele continuou ou voltou em 6 meses?','Então você responde subsidiariamente: primeiro cobram dele.'],['shield-check','Comprou em falência ou recuperação?','Em regra não há sucessão, salvo fraude, sócio ou parente.']]}],
f:[['Denúncia espontânea afasta a multa de mora?','Sim. O art. 138 do CTN, na redação da LC 236/2026, diz isso expressamente.'],['Teto geral das multas no CTN?','75%; 100% com fraude, sonegação ou conluio dolosos; 150% na reincidência (art. 113-A).'],['Só não pagar tributo responsabiliza o sócio-gerente?','Não (Súmula 430 do STJ). Dissolução irregular, sim (Súmula 435).'],['Que lei rege o lançamento?','A vigente na data do fato gerador, mesmo que revogada depois (art. 144).'],['Prazo da responsabilidade subsidiária na compra de estabelecimento?','Se o alienante continuar ou retomar atividade em até 6 meses (art. 133).']],
q:[['Após incorporação, a incorporadora foi autuada por infração cometida pela incorporada antes da operação. Segundo o STJ, a incorporadora responde',['pelos tributos e também pelas multas dos fatos ocorridos até a sucessão.','apenas pelos tributos, pois a pena não pode passar da pessoa do infrator.','apenas pelas multas de mora.','somente se a autuação for anterior à incorporação.','subsidiariamente, após os antigos sócios.'],'Súmula 554 do STJ: na sucessão empresarial, a responsabilidade abrange tributos e multas moratórias ou punitivas de fatos geradores até a data da sucessão.'],
['Antes de qualquer procedimento fiscal, a empresa confessou tributo que nunca havia declarado e pagou o valor com juros de mora. À luz do CTN vigente,',['ficam excluídas as penalidades, inclusive a multa de mora.','fica excluída apenas a multa de ofício, sendo devida a de mora.','são devidas as duas multas, com desconto de 50%.','a exclusão depende de homologação judicial.','fica extinta também a obrigação de pagar juros.'],'Art. 138 do CTN com a redação da LC 236/2026: a responsabilidade é excluída "inclusive em relação à multa de mora". Os juros continuam devidos.'],
['O auditor constatou fraude dolosa, sem reincidência. Conforme o art. 113-A do CTN, a multa sobre o tributo lançado não pode passar de',['100%.','75%.','150%.','50%.','225%.'],'LC 236/2026: 75% em geral, 100% com prática dolosa de fraude, sonegação ou conluio, 150% na reincidência.'],
['Lei posterior ao fato gerador ampliou os poderes de investigação da fiscalização. Quanto ao lançamento desse fato, a lei nova',['aplica-se, pois rege critérios de apuração e fiscalização.','não se aplica, pois vale sempre a lei do fato gerador.','aplica-se apenas se reduzir o tributo.','não se aplica, por violar a anterioridade.','aplica-se inclusive para atribuir responsabilidade a terceiros.'],'CTN, art. 144, §1º: aplica-se a legislação posterior que institua novos critérios de apuração ou fiscalização, exceto para atribuir responsabilidade tributária a terceiros.']]},

{ id:'trib5', d:'trib', w:5, t:'Suspensão, extinção e exclusão do crédito',
s:[
['Suspender: a cobrança pausa', `Enquanto suspenso, o fisco não cobra, mas a obrigação acessória continua. O CTN (art. 151) foi ampliado pela **LC 236/2026**:
- Clássicas: **moratória, depósito integral em dinheiro, impugnações e recursos, liminar em mandado de segurança, liminar ou tutela provisória em outras ações, parcelamento**.
- Novas: **instituição da arbitragem tributária, proposta de transação aceita, acordo de mediação** e **seguro garantia ou fiança bancária aceitos na execução fiscal**.
- É **vedado exigir garantia** para impugnar ou recorrer.`],
['Extinguir: o crédito acaba', `Art. 156: **pagamento, compensação, transação, remissão, prescrição e decadência, conversão de depósito em renda, pagamento antecipado com homologação, consignação em pagamento, decisão administrativa irreformável, decisão judicial transitada em julgado e dação em pagamento de imóveis**.
A LC 236/2026 somou a **sentença arbitral favorável ao contribuinte transitada em julgado** e o **cumprimento do acordo de mediação**.
**Excluir** é só: **isenção** (dispensa o tributo) e **anistia** (perdoa a infração). A anistia vale para infrações **anteriores** à lei. Remissão perdoa crédito já constituído e **extingue**.`],
['Decadência e prescrição', `**Decadência**: 5 anos para **lançar**. **Prescrição**: 5 anos para **cobrar**, a partir da constituição definitiva.
- **Regra geral (art. 173, I)**: conta do **1º dia do exercício seguinte** àquele em que se podia lançar.
- **Homologação com pagamento, ainda que parcial (art. 150, §§4º e 6º)**: conta do **fato gerador**.
- **Dolo, fraude ou simulação**: volta ao 1º dia do exercício seguinte.
- **Anulado por vício formal**: novos 5 anos a partir da decisão definitiva.
**Interrompem a prescrição**: despacho que ordena a citação, **protesto da certidão de dívida ativa**, confissão do débito e, desde a LC 236/2026, início da mediação e instituição da arbitragem, entre outros.
**Restituição**: 5 anos para pedir (art. 168). Negada na via administrativa, 2 anos para a ação anulatória (art. 169).`]],
v:[{k:'tl',t:'Fato gerador em 10/03/2021: até quando lançar?',n:[['10/03/2021','Fato gerador','Tributo por homologação.'],['01/01/2022','Início da regra geral','Sem pagamento ou com fraude: conta daqui.'],['10/03/2026','Decai se houve pagamento','5 anos do fato gerador (art. 150, §4º).'],['31/12/2026','Último dia da regra geral','Em 01/01/2027 a decadência já ocorreu (art. 173, I).']]},
{k:'sort',t:'Suspende, extingue ou exclui?',b:['Suspende','Extingue','Exclui'],i:[['Parcelamento',0],['Remissão',1],['Anistia',2],['Isenção',2],['Transação cumprida',1],['Depósito integral',0],['Decadência',1],['Moratória',0]]}],
f:[['Quais são as causas de exclusão do crédito?','Só duas: isenção e anistia.'],['Remissão x anistia?','Remissão perdoa o crédito e o extingue. Anistia perdoa a infração e exclui o crédito da multa.'],['Decadência na homologação com pagamento parcial?','5 anos do fato gerador (CTN, art. 150, §§4º e 6º).'],['Sem pagamento ou com fraude, de quando conta?','Do 1º dia do exercício seguinte (CTN, art. 173, I).'],['Protesto da CDA interrompe a prescrição?','Sim. O art. 174, II, na redação da LC 236/2026, prevê o protesto extrajudicial da certidão de dívida ativa.'],['Prazo para pedir restituição?','5 anos da extinção do crédito; 2 anos para ação contra decisão administrativa que negou.']],
q:[['Contribuinte apurou IPI (por homologação) de fato gerador de 15/06/2021 e pagou só metade, sem fraude. O fisco pode lançar a diferença até',['15/06/2026.','31/12/2026.','01/01/2027.','15/06/2031.','31/12/2031.'],'Houve pagamento parcial sem dolo: 5 anos do fato gerador (CTN, art. 150, §§4º e 6º).'],
['Tributo sujeito a homologação, com fato gerador em maio de 2021, não foi declarado nem pago. O direito de lançar se extingue ao fim de',['31/12/2026.','31/05/2026.','31/12/2025.','31/05/2027.','31/12/2031.'],'Sem pagamento, aplica-se o art. 173, I: a contagem começa em 01/01/2022 e os 5 anos terminam em 31/12/2026 (Súmula 555 do STJ).'],
['NÃO suspende a exigibilidade do crédito tributário:',['a consignação em pagamento.','a moratória.','a manifestação de inconformidade.','a concessão de tutela provisória em ação judicial.','a proposta de transação aceita pela administração.'],'A consignação, julgada procedente, extingue o crédito (art. 156, VIII). As demais estão no art. 151, já com a LC 236/2026.'],
['Lei concedeu perdão das multas por infrações cometidas até o dia anterior à sua vigência, com créditos ainda não lançados. Trata-se de',['anistia, causa de exclusão do crédito.','remissão, causa de extinção do crédito.','isenção, causa de exclusão do crédito.','moratória, causa de suspensão.','transação, causa de extinção.'],'Anistia (arts. 180 a 182 do CTN) perdoa infrações anteriores à vigência da lei e exclui o crédito correspondente.']]},

{ id:'trib6', d:'trib', w:6, t:'Administração tributária, Código do Contribuinte e PAF',
s:[
['Fiscalização, sigilo e certidões', `- **Sigilo fiscal (art. 198)**: em regra, a Fazenda não divulga a situação do contribuinte. **Pode divulgar**: representação fiscal para fins penais, inscrição em dívida ativa, parcelamento ou moratória e incentivos fiscais de pessoa jurídica. Atende também requisição judicial.
- **Início da fiscalização (art. 196, LC 236/2026)**: precisa de documento com autoridades, objeto, período, documentos pedidos, forma de confirmar a autenticidade e **prazo de duração**.
- **Dívida ativa**: presunção **relativa** de certeza e liquidez.
- **Certidão positiva com efeito de negativa (art. 206)**: crédito não vencido, em execução com penhora ou com exigibilidade suspensa.
- **Preferência**: o crédito tributário só perde para o trabalhista e o de acidente do trabalho. Na **falência**, ficam à frente também os extraconcursais, as restituições e a garantia real até o valor do bem.`],
['Código de Defesa do Contribuinte (LC 225/2026)', `Vale para **União, estados, DF e municípios**. Presume a **boa-fé** e manda reduzir litígios.
- **Direitos**: linguagem clara, vista dos autos, recorrer **ao menos uma vez**, não entregar documento que o fisco já tem, decisão em prazo razoável, sigilo.
- **Deveres**: diligência, boa-fé, guardar documentos, prestar informações, pagar em dia.
- **Devedor contumaz**: inadimplência **substancial, reiterada e injustificada**. No âmbito federal, substancial é dívida irregular de **R$ 15 milhões ou mais** e **acima de 100% do patrimônio conhecido**. Reiterada: **4** períodos seguidos ou **6** alternados em 12 meses.
- Há **notificação prévia** e **30 dias** para regularizar ou se defender.
- **Consequências**: sem benefícios fiscais, sem licitação, sem recuperação judicial, inscrição inapta.
- **Programas de conformidade**: **Confia**, **Sintonia** e **OEA**.`],
['Processo Administrativo Fiscal (Decreto 70.235)', `A **LC 227/2026** trocou os 30 dias corridos por **20 dias úteis**.
- **Impugnação**: 20 dias úteis da ciência. Instaura o litígio e suspende a cobrança. Julga a **DRJ**.
- **Recurso voluntário**: 20 dias úteis, ao **CARF**, com efeito suspensivo.
- **Recurso de ofício**: a própria autoridade recorre quando exonera valor acima do limite.
- **Recurso especial**: à **CSRF**, por divergência de interpretação.
- **Prazos suspensos de 20/12 a 20/01**. Ação judicial com o mesmo objeto é **renúncia** à via administrativa.
- **Não impugnou**: revelia e cobrança amigável por 30 dias.
- O julgador administrativo não afasta lei por inconstitucionalidade, salvo se já declarada pelo STF.`]],
v:[{k:'flow',t:'O caminho de um auto de infração',n:[['file-warning','Auto de infração','Lavrado por servidor competente, com fato, dispositivo legal, penalidade e intimação.'],['message-square-warning','Impugnação','20 dias úteis. Suspende a exigibilidade.'],['users','DRJ','Primeira instância. Se exonerar valor alto, há recurso de ofício.'],['arrow-up-right','Recurso voluntário','20 dias úteis, ao CARF.'],['landmark','CARF e CSRF','Recurso especial só por divergência de interpretação.'],['file-check','Decisão final','Favorável ao contribuinte: extingue. Contrária: cobrança e dívida ativa.']]},
{k:'cmp',t:'Devedor contumaz: os três requisitos federais',h:['Requisito','Critério'],r:[['Substancial','R$ 15 milhões ou mais e mais de 100% do patrimônio conhecido'],['Reiterada','4 períodos consecutivos ou 6 alternados em 12 meses'],['Injustificada','Sem motivo objetivo, como calamidade reconhecida']]}],
f:[['Prazo atual da impugnação no PAF federal?','20 dias úteis (Decreto 70.235, art. 15, redação da LC 227/2026).'],['Prazo do recurso voluntário ao CARF?','20 dias úteis (art. 33).'],['Quando os prazos do PAF ficam suspensos?','De 20 de dezembro a 20 de janeiro, inclusive (CTN, art. 208-D, §5º).'],['Valor da dívida substancial do devedor contumaz federal?','R$ 15 milhões ou mais e superior a 100% do patrimônio conhecido.'],['Três programas de conformidade da LC 225/2026?','Confia, Sintonia e OEA.'],['O que o fisco pode divulgar sem violar sigilo?','Representação para fins penais, dívida ativa, parcelamento ou moratória e incentivos de pessoa jurídica (art. 198, §3º).']],
q:[['Intimada de auto de infração federal, a empresa quer contestar. Conforme o Decreto 70.235/1972 em sua redação atual, o prazo de impugnação é de',['20 dias úteis, com suspensão da exigibilidade.','30 dias corridos, sem efeito suspensivo.','30 dias úteis, com efeito suspensivo.','15 dias úteis, mediante depósito de 30% do valor.','20 dias corridos, mediante garantia.'],'Art. 15 com redação da LC 227/2026. A impugnação suspende a exigibilidade (CTN, art. 151, III), e é vedado exigir garantia.'],
['Uma empresa tem R$ 20 milhões em créditos federais irregulares há 5 períodos consecutivos, patrimônio conhecido de R$ 50 milhões e nenhuma justificativa. Pelo critério da LC 225/2026, ela',['não é devedora contumaz, pois a dívida não supera seu patrimônio conhecido.','é devedora contumaz, pois a dívida supera R$ 15 milhões.','é devedora contumaz, pois houve mais de 4 períodos.','não é devedora contumaz, pois são necessários 6 períodos consecutivos.','é devedora contumaz, dispensada a notificação prévia.'],'Os requisitos do art. 11 são cumulativos. Falta a dívida equivaler a mais de 100% do patrimônio conhecido.'],
['Não viola o sigilo fiscal a divulgação, pela Receita Federal, de informações sobre',['inscrição do contribuinte em dívida ativa.','a renda declarada por servidor público.','a carteira de clientes de pessoa jurídica.','o faturamento mensal de concorrente.','os bens declarados por candidato a cargo eletivo.'],'CTN, art. 198, §3º, II.'],
['Durante recurso no CARF, a empresa ajuizou ação com o mesmo objeto. Quanto ao processo administrativo, isso implica',['renúncia à via administrativa e desistência do recurso.','suspensão até a sentença judicial.','julgamento conjunto obrigatório.','nenhum efeito, pelas instâncias independentes.','remessa do processo à Procuradoria para parecer vinculante.'],'CTN, art. 208-E, parágrafo único, incluído pela LC 236/2026, que confirmou regra já aplicada (Súmula CARF nº 1).']]},

{ id:'trib7', d:'trib', w:7, t:'Previdenciário: seguridade, segurados e dependentes',
s:[
['Seguridade: saúde, previdência e assistência', `- **Saúde**: para **todos**, sem contribuição.
- **Assistência**: para **quem precisar**, sem contribuição.
- **Previdência**: para **quem contribui**, com filiação obrigatória.
**Princípios (CF, art. 194)**: universalidade da cobertura e do atendimento; uniformidade entre urbanos e rurais; **seletividade e distributividade**; irredutibilidade do valor; equidade no custeio; diversidade da base de financiamento; gestão **quadripartite** (trabalhadores, empregadores, aposentados e governo).
**Marcos**: Lei Eloy Chaves (1923), LOPS (1960), CF/1988, criação do INSS (1990), EC 103/2019.
Nenhum benefício pode ser criado ou aumentado **sem fonte de custeio total**.`],
['Quem é segurado', `**Obrigatórios**:
- **Empregado**: subordinado, com remuneração, inclusive temporário e comissionado sem cargo efetivo.
- **Doméstico**: mais de 2 dias por semana, em residência, sem fim lucrativo.
- **Avulso**: presta serviço a várias empresas com intermediação de **sindicato ou órgão gestor de mão de obra**.
- **Contribuinte individual**: autônomo, empresário, **MEI**, ministro religioso, síndico remunerado.
- **Segurado especial**: produtor rural ou pescador artesanal em **economia familiar**, sem empregados permanentes; área de até **4 módulos fiscais** para o agropecuarista.
**Facultativo**: a partir de **16 anos**, sem atividade obrigatória (dona de casa, estudante). Quem já está em regime próprio **não** pode ser facultativo.`],
['Filiação, inscrição e dependentes', `**Filiação** é o vínculo. Para o obrigatório, nasce **automaticamente com o trabalho remunerado**. Para o facultativo, com a inscrição e o **primeiro pagamento** sem atraso. **Inscrição** é o cadastro.
**Dependentes**, em três classes. A classe de cima **exclui** as de baixo:
- **1ª**: cônjuge, companheiro e filho não emancipado menor de 21 ou inválido ou com deficiência. Dependência **presumida**.
- **2ª**: pais. Precisam **provar** dependência econômica.
- **3ª**: irmão nas mesmas condições do filho. Precisa **provar**.
Enteado, menor tutelado e **menor sob guarda judicial** equiparam-se a filho, sem condições suficientes para o próprio sustento (Lei 15.108/2025).`]],
v:[{k:'cmp',t:'Os três pilares',h:['','Para quem','Precisa contribuir?'],r:[['Saúde','Todos','Não'],['Assistência','Quem necessitar','Não'],['Previdência','Segurados e dependentes','Sim']]},
{k:'sort',t:'Que tipo de segurado é?',b:['Empregado','Contribuinte individual','Avulso','Facultativo'],i:[['MEI',1],['Estudante de 17 anos sem trabalho',3],['Estivador via órgão gestor',2],['Comissionado sem cargo efetivo',0],['Motorista autônomo',1],['Trabalhador temporário',0]]}],
f:[['Idade mínima do segurado facultativo?','16 anos.'],['O que define o trabalhador avulso?','A intermediação obrigatória de sindicato ou órgão gestor de mão de obra.'],['Quais dependentes têm dependência presumida?','Os da 1ª classe: cônjuge, companheiro e filhos.'],['Filiação do segurado obrigatório ocorre quando?','Automaticamente, com o exercício de atividade remunerada.'],['Gestão quadripartite reúne quem?','Trabalhadores, empregadores, aposentados e governo.'],['MEI é qual tipo de segurado?','Contribuinte individual.']],
q:[['Segurado falecido deixou companheira, um filho de 10 anos e a mãe, que dependia dele. Têm direito à pensão por morte',['a companheira e o filho, em partes iguais.','a companheira, o filho e a mãe, em partes iguais.','apenas o filho, por ser menor.','a mãe e o filho, excluída a companheira.','apenas a companheira, que administra a parte do filho.'],'A existência de dependentes da 1ª classe exclui os das demais (Lei 8.213, art. 16, §1º). Dentro da classe, divide-se em partes iguais.'],
['Servidor efetivo de município com regime próprio, sem outra atividade, quer contribuir ao RGPS como facultativo. Isso é',['vedado, por ser participante de regime próprio.','permitido, mediante contribuição de 20%.','permitido, se já tiver 10 anos de serviço.','obrigatório, pela universalidade.','permitido, desde que o município autorize.'],'CF, art. 201, §5º: é vedada a filiação ao RGPS, como facultativo, de pessoa participante de regime próprio.'],
['Escolher quais riscos cobrir e direcionar benefícios a quem mais precisa expressa o princípio da',['seletividade e distributividade.','universalidade do atendimento.','equidade no custeio.','irredutibilidade dos benefícios.','diversidade da base de financiamento.'],'Seletividade escolhe os riscos; distributividade dirige a proteção aos mais necessitados.'],
['Pessoa que trabalha 2 dias por semana como faxineira em uma mesma residência, sem vínculo de emprego, é',['contribuinte individual.','empregada doméstica.','trabalhadora avulsa.','segurada especial.','segurada facultativa.'],'O vínculo doméstico exige mais de 2 dias por semana (LC 150/2015). Abaixo disso, é diarista: contribuinte individual.']]},

{ id:'trib8', d:'trib', w:8, t:'Custeio da seguridade e salário de contribuição',
s:[
['Quem paga a conta', `A seguridade é financiada por **toda a sociedade**: orçamentos públicos e contribuições sociais.
**CF, art. 195**: empregador (folha, receita, lucro), trabalhador, concursos de prognósticos, importador e, desde a EC 132/2023, **CBS** sobre bens e serviços.
- **Noventena**: contribuição nova ou maior só vale após 90 dias. Não precisa esperar o ano seguinte.
- **Empresa em débito** com a seguridade não contrata com o Poder Público nem recebe benefícios fiscais.
- A União cobre eventual insuficiência financeira para pagar benefícios.`],
['As alíquotas principais', `- **Empregado, doméstico e avulso**: progressivas, **7,5%, 9%, 12% e 14%**, cada uma sobre a sua faixa.
- **Contribuinte individual e facultativo**: 20%. No plano simplificado, 11% do salário mínimo; MEI e facultativo de baixa renda, 5%.
- **Empresa**: **20%** da remuneração de empregados, avulsos e contribuintes individuais, **sem teto**.
- **Risco do trabalho (RAT)**: 1%, 2% ou 3%, ajustado pelo FAP (de 0,5 a 2).
- **Empregador doméstico**: 8% mais 0,8% para acidente.
- **Clube de futebol profissional**: 5% da receita bruta dos espetáculos e patrocínios, no lugar da parte patronal sobre a folha dos empregados.
- **Produtor rural pessoa física e segurado especial**: sobre a receita da comercialização.
A base do **trabalhador** tem teto; em 2026, R$ 8.475,55. O valor de 2027 costuma sair em janeiro: confira.`],
['Salário de contribuição e recolhimento', `É a base de cálculo da contribuição do segurado. Mínimo: salário mínimo ou piso da categoria. Máximo: teto do RGPS.
**Integram**: salário, horas extras, adicionais, **13º**, gorjetas, comissões, férias gozadas.
**Não integram**: férias indenizadas e seu terço, diárias, **vale-transporte** na forma da lei, alimentação que não seja paga em dinheiro, participação nos lucros conforme a lei, ajuda de custo, prêmios e abonos, bolsa de estágio.
Salário-maternidade: não sofre contribuição **patronal** (STF, Tema 72).
**Prazos**: empresa e empregador doméstico, até o **dia 20** do mês seguinte (a empresa antecipa se não houver expediente). Contribuinte individual por conta própria e facultativo, até o **dia 15**.
A empresa **retém e recolhe** a parte do empregado; se não descontar, a falha é dela.`]],
v:[{k:'calc',id:'inss'},
{k:'sort',t:'Entra no salário de contribuição?',b:['Integra','Não integra'],i:[['Hora extra',0],['Vale-transporte legal',1],['13º salário',0],['Férias indenizadas',1],['Comissões',0],['Participação nos lucros legal',1],['Adicional noturno',0],['Diárias de viagem',1]]}],
f:[['Contribuição patronal básica sobre a folha?','20% sobre o total das remunerações, sem teto.'],['Alíquotas do empregado?','7,5%, 9%, 12% e 14%, progressivas por faixa.'],['RAT e FAP?','RAT de 1%, 2% ou 3% conforme o risco; o FAP varia de 0,5 a 2.'],['Vencimento da contribuição da empresa?','Dia 20 do mês seguinte, antecipando se não houver expediente bancário.'],['13º integra o salário de contribuição?','Sim, mas não entra no cálculo do salário de benefício.'],['Contribuição social nova respeita qual anterioridade?','Só a de 90 dias (CF, art. 195, §6º).']],
q:[['Empresa paga a empregado salário de R$ 20.000. Sobre a contribuição patronal básica de 20%, é correto afirmar que incide sobre',['a remuneração total, sem limite.','a remuneração até o teto do RGPS.','o salário mínimo.','a parcela que ultrapassa o teto.','a remuneração líquida do empregado.'],'O teto limita a contribuição do segurado, não a da empresa (Lei 8.212, art. 22, I).'],
['Integra o salário de contribuição a verba paga a título de',['adicional de periculosidade.','férias indenizadas com o terço constitucional.','vale-transporte na forma da legislação.','participação nos lucros conforme lei específica.','bolsa de complementação educacional de estagiário.'],'Adicionais remuneram o trabalho e integram a base. As demais são exclusões do art. 28, §9º, da Lei 8.212.'],
['Lei publicada em 10/03 majorou contribuição social sobre o lucro. A nova alíquota pode ser exigida',['após 90 dias da publicação, no mesmo exercício.','somente em 1º de janeiro seguinte.','na data da publicação.','em 1º de janeiro seguinte, observados também 90 dias.','após 180 dias.'],'CF, art. 195, §6º: aplica-se apenas a anterioridade nonagesimal.'],
['Um clube de futebol profissional organizado como associação substitui a contribuição patronal sobre a folha de seus empregados por contribuição de',['5% da receita bruta dos espetáculos esportivos e de patrocínios.','20% do lucro líquido.','2,5% da folha dos atletas.','8% da receita de transferência de atletas.','15% da nota fiscal de serviços prestados por cooperativas ao clube.'],'Lei 8.212, art. 22, §§6º a 9º.']]},

{ id:'trib9', d:'trib', w:9, t:'Carência, período de graça, solidariedade e crimes',
s:[
['Carência e qualidade de segurado', `**Carência**: número mínimo de contribuições mensais.
- **12**: auxílio por incapacidade temporária e aposentadoria por incapacidade permanente.
- **24**: auxílio-reclusão.
- **180**: aposentadoria programada.
- **Sem carência**: pensão por morte, salário-família, auxílio-acidente, incapacidade por **acidente** ou doença grave listada, e salário-maternidade de empregada, avulsa e doméstica. Para as demais seguradas, o STF afastou em 2024 a exigência de 10 contribuições (ADIs 2.110 e 2.111).
Perdeu a qualidade de segurado e voltou? Precisa de **metade** da carência nos benefícios por incapacidade, maternidade e reclusão (Lei 8.213, art. 27-A).`],
['Período de graça', `Tempo em que a pessoa **mantém os direitos sem contribuir**:
- **Sem limite**: quem recebe benefício, exceto auxílio-acidente.
- **12 meses**: após parar de contribuir. **+12** se tiver mais de **120 contribuições** sem interrupção que cause perda da qualidade. **+12** se provar **desemprego**. Máximo: **36**.
- **12 meses**: após segregação compulsória ou livramento.
- **3 meses**: após licenciamento das Forças Armadas.
- **6 meses**: facultativo.
A perda só ocorre no dia seguinte ao fim do prazo para recolher a contribuição do mês **posterior** ao fim do período.`],
['Solidariedade, isenção e crimes', `- **Construção civil**: proprietário, incorporador e dono da obra respondem solidariamente com o construtor.
- **Grupo econômico**: as empresas respondem solidariamente pelas contribuições previdenciárias.
- **Cessão de mão de obra**: a contratante **retém 11%** do valor bruto da nota e recolhe até o dia 20 do mês seguinte.
- **Decadência e prescrição**: **5 anos** cada. Os 10 anos da Lei 8.212 caíram (Súmula Vinculante 8).
- **Entidade beneficente certificada** (LC 187/2021): imune às contribuições, mantendo os requisitos.
**Crimes no Código Penal**:
- **Apropriação indébita previdenciária (168-A)**: **descontar** do trabalhador e **não repassar**.
- **Sonegação previdenciária (337-A)**: **omitir** fatos para suprimir ou reduzir contribuição.`]],
v:[{k:'bars',t:'Período de graça: até quanto pode chegar (meses)',n:[['Facultativo',6,'6'],['Regra geral',12,'12'],['+120 contribuições',24,'24'],['+ desemprego',36,'36']]},
{k:'cmp',t:'Dois crimes que a banca troca',h:['','Apropriação indébita (168-A)','Sonegação (337-A)'],r:[['Conduta','Desconta e não repassa','Omite ou frauda para pagar menos'],['Pista no enunciado','"Reteve do salário"','"Deixou de registrar na folha"'],['Fraude','Não exige','É a essência']]}],
f:[['Carência da aposentadoria por incapacidade em regra?','12 contribuições; dispensada em acidente ou doença grave da lista.'],['Período de graça máximo do empregado?','36 meses: 12 + 12 (mais de 120 contribuições) + 12 (desemprego).'],['Período de graça do facultativo?','6 meses.'],['Prazo de decadência das contribuições previdenciárias?','5 anos (Súmula Vinculante 8).'],['Descontou do empregado e não repassou: qual crime?','Apropriação indébita previdenciária (CP, art. 168-A).'],['Retenção na cessão de mão de obra?','11% do valor bruto da nota fiscal.']],
q:[['Segurado com 150 contribuições ininterruptas foi demitido e comprovou desemprego. Seu período de graça é de',['36 meses.','12 meses.','24 meses.','6 meses.','prazo indeterminado.'],'12 meses, mais 12 por ter mais de 120 contribuições, mais 12 pelo desemprego (Lei 8.213, art. 15).'],
['Com um mês de contribuição, um empregado sofreu acidente fora do trabalho e ficou temporariamente incapaz. O auxílio por incapacidade temporária',['é devido, pois acidente de qualquer natureza dispensa carência.','é indevido, por faltar a carência de 12 contribuições mensais exigida.','é devido apenas se o acidente for de trabalho.','é devido após completar 6 contribuições.','é indevido, por faltar qualidade de segurado.'],'Lei 8.213, art. 26, II: independe de carência em acidente de qualquer natureza.'],
['O sócio administrador descontou a contribuição do salário dos empregados e usou o dinheiro para pagar fornecedores. A conduta configura, em tese,',['apropriação indébita previdenciária.','sonegação de contribuição previdenciária.','mero inadimplemento sem repercussão penal.','estelionato previdenciário.','descaminho.'],'CP, art. 168-A: deixar de repassar à previdência as contribuições recolhidas dos contribuintes. Não se exige fraude.'],
['Sobre a contratação de serviços mediante cessão de mão de obra, a contratante deve',['reter 11% do valor bruto da nota fiscal.','reter 20% do valor da folha de salários da cedente.','recolher 11% sobre o lucro da cedente.','responder apenas se a cedente falir.','reter 5% e devolver após 30 dias.'],'Lei 8.212, art. 31. O valor retido é compensável pela cedente.']]}
]);
