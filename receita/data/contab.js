RFB.add([
{ id:'cont1', d:'cont', w:1, t:'Patrimônio, equação e contas',
s:[
['Tudo começa na equação', `**Patrimônio** é o conjunto de bens, direitos e obrigações.
- **Ativo (A)**: bens e direitos. Onde o dinheiro está aplicado.
- **Passivo (P)**: obrigações com terceiros.
- **Patrimônio líquido (PL)**: o que sobra para os donos.
**A = P + PL**, sempre. Se A for menor que P, o PL é negativo: é o **passivo a descoberto**.`],
['Contas patrimoniais e de resultado', `- **Patrimoniais**: ativo, passivo e PL. O saldo passa de um ano para o outro.
- **De resultado**: receitas e despesas. São **zeradas** no fim do exercício, e a diferença vai para o PL.
- **Retificadoras**: reduzem o grupo em que estão. No ativo: depreciação acumulada e perdas estimadas. No PL: ações em tesouraria e prejuízos acumulados.
**Cuidado com nomes**: *adiantamento a fornecedor* é ativo (você tem um direito). *Adiantamento de cliente* é passivo (você deve a entrega).`],
['Fatos contábeis', `- **Permutativo**: troca elementos, e o PL não muda. Exemplo: comprar carro à vista.
- **Modificativo**: muda o PL. Aumentativo (receita) ou diminutivo (despesa).
- **Misto**: troca e muda o PL ao mesmo tempo. Exemplo: pagar dívida com juros ou com desconto.
**Ato administrativo** não altera o patrimônio: assinar contrato, por exemplo, só vira fato quando gera efeito.`]],
v:[{k:'calc',id:'equacao'},
{k:'sort',t:'Que tipo de fato é?',b:['Permutativo','Modificativo','Misto'],i:[['Comprar estoque a prazo',0],['Pagar dívida com juros',2],['Reconhecer despesa de salários',1],['Receber duplicata pelo valor exato',0],['Receber cliente com desconto concedido',2],['Prestar serviço à vista',1]]}],
f:[['Equação fundamental?','Ativo = Passivo + Patrimônio líquido.'],['Adiantamento de clientes é ativo ou passivo?','Passivo: a empresa deve entregar o bem ou serviço.'],['O que é passivo a descoberto?','Situação em que o passivo supera o ativo; PL negativo.'],['Pagar dívida com desconto é qual fato?','Misto (ou composto) aumentativo.'],['O que acontece com contas de resultado no fim do ano?','São encerradas, e o saldo vai para o patrimônio líquido.']],
q:[['Uma empresa pagou, com R$ 9.500 em dinheiro, uma dívida de R$ 10.000, obtendo desconto. O fato é',['misto aumentativo, com PL maior em R$ 500.','permutativo, sem alterar o PL.','modificativo diminutivo, com PL menor em R$ 500.','misto diminutivo, com PL menor em R$ 9.500.','permutativo, com ativo menor em R$ 10.000.'],'Ativo cai 9.500 e passivo cai 10.000. A diferença de 500 é receita financeira e aumenta o PL.'],
['Uma empresa tem ativo de R$ 300 mil e passivo de R$ 360 mil. Seu patrimônio líquido é',['negativo em R$ 60 mil (passivo a descoberto).','positivo em R$ 60 mil, pela diferença entre os grupos.','nulo, por ser devedora.','positivo em R$ 660 mil.','negativo em R$ 360 mil.'],'PL = A − P = 300 − 360 = −60 mil.'],
['É conta retificadora do patrimônio líquido:',['ações em tesouraria.','depreciação acumulada.','reserva legal.','perdas estimadas com clientes.','adiantamento de clientes.'],'Ações em tesouraria são deduzidas do PL. Depreciação acumulada e perdas estimadas retificam o ativo.']]},

{ id:'cont2', d:'cont', w:2, t:'Partidas dobradas e balancete',
s:[
['Débito e crédito sem mistério', `Débito não é "ruim", nem crédito é "bom". São só os dois lados da conta.
- **Aumentam a débito**: **ativo** e **despesa**.
- **Aumentam a crédito**: **passivo**, **PL** e **receita**.
**Partidas dobradas**: a soma dos débitos é igual à soma dos créditos.
Exemplo: compra de estoque a prazo por R$ 1.000. Débito em estoque, crédito em fornecedores.`],
['Fórmulas e livros', `**Fórmulas de lançamento**:
- **1ª**: 1 débito e 1 crédito.
- **2ª**: 1 débito e vários créditos.
- **3ª**: vários débitos e 1 crédito.
- **4ª**: vários débitos e vários créditos.
**Livros**: o **Diário** é obrigatório e segue a **ordem cronológica**. O **Razão** organiza por **conta**.
**ECD (SPED Contábil)**: versão digital do Diário, do Razão e dos balancetes.
**Erros** se corrigem por **estorno, transferência ou complementação**, sem rasura.`],
['Balancete', `Lista as contas com seus saldos e testa se **total de devedores = total de credores**.
- **Detecta** erro de valor em um só lado.
- **Não detecta** lançamento esquecido, em dobro, em conta trocada ou com os lados invertidos.
No balancete, somam-se no lado devedor o ativo, as despesas e as **retificadoras** do passivo e do PL. No credor, passivo, PL, receitas e as retificadoras do ativo.`]],
v:[{k:'cmp',t:'A tabela que resolve a prova',h:['Conta','Aumenta','Diminui','Saldo normal'],r:[['Ativo','Débito','Crédito','Devedor'],['Despesa','Débito','Crédito','Devedor'],['Passivo','Crédito','Débito','Credor'],['PL','Crédito','Débito','Credor'],['Receita','Crédito','Débito','Credor']]},
{k:'sort',t:'Para aumentar esta conta, debito ou credito?',b:['Débito','Crédito'],i:[['Caixa',0],['Fornecedores',1],['Despesa de aluguel',0],['Capital social',1],['Receita de vendas',1],['Estoques',0],['Depreciação acumulada',1],['Ações em tesouraria',0]]}],
f:[['Quais contas aumentam a débito?','Ativo e despesa.'],['Lançamento de 3ª fórmula?','Vários débitos e um crédito.'],['Diário x Razão?','Diário: ordem cronológica. Razão: por conta.'],['O balancete fechado prova que não há erro?','Não. Omissão, duplicidade e troca de contas passam despercebidas.'],['Depreciação acumulada tem saldo?','Credor, pois é retificadora do ativo.']],
q:[['A compra de um veículo por R$ 50.000, com R$ 20.000 em dinheiro e o restante financiado, gera lançamento de',['2ª fórmula: débito em veículos e créditos em caixa e financiamentos.','1ª fórmula: débito em veículos e crédito em caixa.','3ª fórmula: débitos em caixa e financiamentos e crédito em veículos.','4ª fórmula: dois débitos e dois créditos.','2ª fórmula: débito em caixa e créditos em veículos e financiamentos.'],'Um débito (veículos, 50.000) e dois créditos (caixa 20.000 e financiamentos 30.000).'],
['O balancete de verificação revela',['débito de R$ 100 lançado sem o crédito correspondente.','venda que deixou de ser registrada.','despesa lançada em conta de outra despesa.','lançamento feito duas vezes.','inversão completa entre conta devedora e credora.'],'Só o primeiro erro quebra a igualdade entre saldos devedores e credores.'],
['Saldos: Caixa 40, Estoques 60, Fornecedores 30, Capital 50, Receitas 45, Despesas 25. O total do lado devedor do balancete é',['125.','100.','80.','75.','250.'],'Devedores: 40 + 60 + 25 = 125. Credores: 30 + 50 + 45 = 125. Fecha.']]},

{ id:'cont3', d:'cont', w:3, t:'Mercadorias, estoques e CMV',
s:[
['A fórmula do CMV', `**CMV = Estoque inicial + Compras líquidas − Estoque final**
- **Compras líquidas**: valor pago − tributos **recuperáveis** + frete e seguro **sobre compras** − devoluções, abatimentos e descontos **incondicionais**.
- **Lucro bruto (RCM)** = Vendas líquidas − CMV.
- **Frete sobre vendas** é despesa, e não custo.
- **Desconto financeiro** obtido por pagar antes é receita financeira; não reduz o custo.`],
['Como medir o que saiu', `- **PEPS**: o primeiro que entra é o primeiro que sai. Estoque final fica com os preços mais **recentes**.
- **Média ponderada móvel**: recalcula a média a cada **compra**.
- **UEPS**: **proibido** pela NBC TG 16 e pelo fisco.
- **Custo específico**: para itens únicos, como imóveis e joias.
**Com preços subindo**: o PEPS dá CMV **menor**, lucro **maior** e estoque final **maior** que a média.`],
['Quanto vale o estoque', `NBC TG 16: vale o **menor** entre **custo** e **valor realizável líquido (VRL)**.
**VRL** = preço de venda estimado − gastos para concluir e vender.
Se o VRL for menor, registra-se a perda: débito em despesa e crédito em **perda estimada** (retificadora do ativo). Se o valor se recuperar, a perda é **revertida**, até o limite do custo.
**Inventário permanente** baixa o custo a cada venda. **Periódico** só apura no fim, contando o estoque.`]],
v:[{k:'calc',id:'estoque'},
{k:'cmp',t:'Preços em alta: PEPS x média',h:['','PEPS','Média'],r:[['CMV','Menor','Maior'],['Lucro bruto','Maior','Menor'],['Estoque final','Maior','Menor']]}],
f:[['Fórmula do CMV?','Estoque inicial + compras líquidas − estoque final.'],['UEPS é aceito?','Não, nem pela norma contábil nem pelo fisco.'],['Como se avalia o estoque?','Pelo menor entre custo e valor realizável líquido.'],['Com inflação, qual método dá lucro maior?','PEPS.'],['Frete sobre compras vai para onde?','Para o custo do estoque.']],
q:[['Estoque inicial R$ 20.000; compras líquidas R$ 80.000; estoque final R$ 30.000; vendas líquidas R$ 120.000. O lucro bruto é de',['R$ 50.000.','R$ 70.000.','R$ 40.000.','R$ 20.000.','R$ 90.000.'],'CMV = 20 + 80 − 30 = 70 mil. Lucro bruto = 120 − 70 = 50 mil.'],
['Compras: 10 unidades a R$ 10 e depois 10 unidades a R$ 14. Venda de 15 unidades. Pelo PEPS, o CMV e o estoque final são, nesta ordem,',['R$ 170 e R$ 70.','R$ 180 e R$ 60.','R$ 190 e R$ 50.','R$ 150 e R$ 90.','R$ 210 e R$ 30.'],'CMV: 10×10 + 5×14 = 170. Estoque: 5×14 = 70. Pela média, seria 15×12 = 180 e 60.'],
['Item com custo de R$ 100, preço de venda estimado de R$ 110 e gastos de venda de R$ 18 deve aparecer no balanço por',['R$ 92.','R$ 100.','R$ 110.','R$ 82.','R$ 128.'],'VRL = 110 − 18 = 92, menor que o custo. Reconhece-se perda de 8.']]},

{ id:'cont4', d:'cont', w:4, t:'Tributos nas operações e depreciação',
s:[
['Tributo recuperável não é custo', `- **Na compra**: tributo que gera crédito vai para o **ativo** (a recuperar). O que não gera crédito **entra no custo**.
- **Na venda**: o tributo reduz a receita ou, quando cobrado por fora como a **CBS**, não é receita da empresa: é passivo.
- **No fim do período**: compara "a recuperar" com "a recolher". A diferença é o valor a pagar ou o saldo credor.
Exemplo clássico: compra de R$ 1.000 com ICMS recuperável de R$ 180 incluído no preço. Estoque: R$ 820. ICMS a recuperar: R$ 180.`],
['Imobilizado e depreciação', `**Custo do imobilizado**: preço, tributos **não** recuperáveis, frete, instalação, testes e estimativa de desmontagem.
**Valor depreciável** = custo − valor residual.
- **Depreciação**: bens físicos. **Amortização**: intangíveis de vida definida. **Exaustão**: recursos naturais.
- **Começa** quando o bem está **disponível para uso**, mesmo parado. **Não cessa** só porque ficou ocioso.
- **Terreno** em regra não deprecia.
- Vida útil e valor residual são **revistos ao menos todo ano**; a mudança vale **para frente**.`],
['Métodos e recuperabilidade', `- **Linear**: cota igual todo ano.
- **Soma dos dígitos**: cotas decrescentes. Vida de 5 anos: soma 15; o 1º ano é 5/15.
- **Unidades produzidas**: conforme o uso.
**Teste de recuperabilidade (*impairment*)**: o ativo não pode valer mais que o **valor recuperável**, que é o **maior** entre **valor em uso** e **valor justo líquido das despesas de venda**. A perda pode ser revertida depois, exceto a do **goodwill**.
**Venda do bem**: ganho ou perda = preço − **valor contábil** (custo − depreciação acumulada − perdas).`]],
v:[{k:'calc',id:'deprec'},
{k:'flow',t:'O ativo está valendo demais?',n:[['search','Valor contábil','Custo − depreciação acumulada. Exemplo: R$ 100.'],['factory','Valor em uso','Fluxos de caixa futuros trazidos a hoje: R$ 85.'],['store','Valor justo − venda','Quanto o mercado pagaria: R$ 80.'],['arrow-up','Valor recuperável','O maior dos dois: R$ 85.'],['trending-down','Perda','100 − 85 = R$ 15, no resultado.']]}],
f:[['Tributo recuperável entra no custo do estoque?','Não. Vai para o ativo, como tributo a recuperar.'],['Quando começa a depreciação?','Quando o ativo está disponível para uso.'],['Valor recuperável é o maior ou o menor?','O maior entre valor em uso e valor justo líquido de despesas de venda.'],['Valor contábil do bem?','Custo menos depreciação acumulada e perdas.'],['Mudança de vida útil retroage?','Não. É mudança de estimativa, com efeito para frente.']],
q:[['Máquina custou R$ 110.000, tem valor residual de R$ 10.000 e vida útil de 10 anos. Vendida após 4 anos por R$ 65.000, pelo método linear, gera',['perda de R$ 5.000.','ganho de R$ 5.000.','perda de R$ 1.000.','ganho de R$ 25.000.','perda de R$ 45.000.'],'Depreciação: 100.000/10 × 4 = 40.000. Valor contábil: 70.000. Venda por 65.000: perda de 5.000.'],
['Empresa comprou mercadorias por R$ 5.000, com tributos recuperáveis de R$ 900 incluídos, e pagou frete de R$ 200 sem crédito. O custo do estoque é de',['R$ 4.300.','R$ 5.200.','R$ 4.100.','R$ 5.000.','R$ 6.100.'],'5.000 − 900 + 200 = 4.300.'],
['Ativo com valor contábil de R$ 500 mil, valor em uso de R$ 430 mil e valor justo líquido de R$ 460 mil. A perda por recuperabilidade é de',['R$ 40 mil.','R$ 70 mil.','R$ 30 mil.','zero.','R$ 110 mil.'],'Valor recuperável é o maior: 460. Perda: 500 − 460 = 40 mil.']]},

{ id:'cont5', d:'cont', w:5, t:'Intangíveis, provisões e contingências',
s:[
['Intangível', `Ativo **não monetário, identificável e sem substância física** (NBC TG 04): software, marca, patente, concessão. Precisa de controle, benefício futuro provável e custo mensurável.
- **Vida definida**: amortiza e testa quando há indício de perda.
- **Vida indefinida**: **não amortiza**; teste de recuperabilidade **todo ano**.
- **Goodwill gerado internamente**: **nunca** é ativo. O adquirido em combinação de negócios é.
- **Marca criada internamente**: não se reconhece.`],
['Pesquisa x desenvolvimento', `- **Pesquisa**: sempre **despesa**.
- **Desenvolvimento**: vira **ativo** se provar viabilidade técnica, intenção e capacidade de concluir e usar ou vender, benefício futuro, recursos disponíveis e medição confiável.
- Se não der para separar as fases, trata-se tudo como pesquisa.
- Gasto já lançado como despesa **não volta** para o ativo.`],
['Provisão e contingência (NBC TG 25)', `**Provisão**: passivo de **prazo ou valor incertos**. Exige três coisas: **obrigação presente** por evento passado, saída de recursos **provável** e **estimativa confiável**.
- **Provável**: **reconhece** a provisão.
- **Possível**: só **divulga** em nota (passivo contingente).
- **Remota**: **nada**.
**Ativo contingente**: nunca se reconhece. Se o ganho for **provável**, divulga. Se for **praticamente certo**, deixa de ser contingente e vira ativo.
**Não se provisiona** perda operacional futura. Reavalia-se a provisão a cada balanço.`]],
v:[{k:'cmp',t:'Processo judicial: o que fazer?',h:['Chance','Se posso perder','Se posso ganhar'],r:[['Praticamente certa','Reconhece','Reconhece o ativo'],['Provável','Reconhece provisão','Só divulga'],['Possível','Só divulga','Nada'],['Remota','Nada','Nada']]},
{k:'sort',t:'Ativo intangível ou despesa?',b:['Intangível','Despesa'],i:[['Software comprado',0],['Gasto com pesquisa',1],['Marca comprada de terceiro',0],['Publicidade',1],['Desenvolvimento com critérios atendidos',0],['Treinamento de pessoal',1]]}],
f:[['Perda possível em processo: faz o quê?','Só divulga em nota explicativa.'],['Ativo contingente provável?','Divulga, mas não reconhece.'],['Gasto com pesquisa?','Sempre despesa.'],['Intangível de vida indefinida amortiza?','Não. Faz teste de recuperabilidade anual.'],['Goodwill gerado internamente é ativo?','Não.']],
q:[['A empresa responde a três ações: A, perda provável de R$ 100 mil; B, possível de R$ 200 mil; C, remota de R$ 300 mil. No balanço, deve',['reconhecer R$ 100 mil e divulgar a ação B.','reconhecer R$ 300 mil e divulgar a C.','reconhecer R$ 100 mil e divulgar B e C.','reconhecer R$ 600 mil.','apenas divulgar as três.'],'Provável: provisão. Possível: nota explicativa. Remota: nada (NBC TG 25).'],
['Quanto à marca desenvolvida pela própria empresa, o gasto deve ser',['reconhecido como despesa quando incorrido.','ativado pelo valor de mercado.','ativado pelo custo e amortizado em 10 anos.','registrado em reserva de capital.','ativado com teste anual de recuperabilidade.'],'NBC TG 04: marcas, títulos e listas de clientes gerados internamente não são reconhecidos como intangíveis.'],
['NÃO é condição para reconhecer uma provisão',['a certeza quanto à data do pagamento.','a obrigação presente por evento passado.','a saída provável de recursos.','a estimativa confiável do valor.','a obrigação legal ou não formalizada.'],'A incerteza de prazo ou valor é justamente a marca da provisão.']]},

{ id:'cont6', d:'cont', w:6, t:'Juros, valor presente, antecipações e folha',
s:[
['Empréstimos e juros', `Os juros são despesa **conforme o tempo passa**, não quando se paga.
Exemplo: empréstimo com R$ 10.000 a devolver e R$ 1.000 de juros antecipados.
- Débito em banco: 9.000. Débito em **juros a transcorrer**: 1.000. Crédito em empréstimos: 10.000.
- **Juros a transcorrer** é **retificadora do passivo**. A cada mês vira despesa.
**Variação monetária e cambial**: dívida em dólar cresce se o real cai: despesa financeira.
**Desconto de duplicatas**: a empresa mantém o risco; o valor recebido é tratado como **empréstimo**, no passivo.`],
['Ajuste a valor presente e antecipações', `**AVP** separa o preço à vista dos juros embutidos na venda ou compra a prazo. É feito no **longo prazo** e, no curto, quando for **relevante**.
- Venda por R$ 1.210 em 2 anos, a 10% ao ano: receita de venda R$ 1.000; os R$ 210 viram **receita financeira** com o tempo.
**Despesa antecipada**: paguei antes de usar (seguro anual). É **ativo** e vira despesa mês a mês.
**Receita antecipada**: recebi antes de entregar. É **passivo** e vira receita com a entrega.`],
['Folha de pagamento', `- **Salário bruto**: despesa da empresa, no mês **trabalhado**.
- **Descontos do empregado** (INSS dele, IR na fonte): **não são despesa nova**. A empresa só retém, e deve ao governo.
- **Encargos da empresa** (INSS patronal, FGTS): **despesa adicional**.
- **Férias e 13º**: apropriam-se **1/12 por mês**, com encargos.
- **Adiantamento de salário**: ativo.
- **Salário-família e salário-maternidade** pagos pela empresa: valor a compensar, e não despesa.`]],
v:[{k:'flow',t:'Folha de R$ 10.000: o que é despesa?',n:[['wallet','Salário bruto','Despesa de R$ 10.000.'],['scissors','INSS e IR do empregado','R$ 1.500 descontados. Não é despesa nova: só muda a quem se deve.'],['hand-coins','Líquido a pagar','R$ 8.500 para o empregado.'],['building-2','INSS patronal e FGTS','20% + 8% = R$ 2.800. Despesa adicional.'],['sigma','Despesa total','R$ 12.800.']]},
{k:'tl',t:'Seguro anual de R$ 1.200 pago em 1º de outubro',n:[['01/10','Pagamento','Ativo: R$ 1.200 de despesa antecipada.'],['31/12','Fim do ano','Despesa: R$ 300. Ativo: R$ 900.'],['30/09','Fim do contrato','Ativo zerado; tudo virou despesa.']]}],
f:[['Juros a transcorrer é qual conta?','Retificadora do passivo.'],['Despesa antecipada é ativo ou passivo?','Ativo.'],['INSS descontado do empregado é despesa extra?','Não. Já está no salário bruto.'],['FGTS é despesa de quem?','Da empresa.'],['Quando aplicar o AVP no curto prazo?','Quando o efeito for relevante.']],
q:[['Folha: salários brutos R$ 50.000; INSS dos empregados R$ 5.000; IR na fonte R$ 3.000; INSS patronal R$ 10.000; FGTS R$ 4.000. A despesa total e o líquido a pagar são',['R$ 64.000 e R$ 42.000.','R$ 72.000 e R$ 42.000.','R$ 50.000 e R$ 42.000.','R$ 64.000 e R$ 50.000.','R$ 58.000 e R$ 36.000.'],'Despesa: 50 + 10 + 4 = 64. Líquido: 50 − 5 − 3 = 42.'],
['Venda a prazo por R$ 12.100, a receber em 2 anos, com juros de 10% ao ano. A receita de venda reconhecida na data é de',['R$ 10.000.','R$ 12.100.','R$ 11.000.','R$ 10.083.','R$ 9.680.'],'12.100 ÷ 1,1² = 10.000. A diferença é receita financeira ao longo do prazo.'],
['Aluguel anual de R$ 24.000 pago em 1º de setembro. No balanço de 31 de dezembro, a despesa antecipada é de',['R$ 16.000.','R$ 8.000.','R$ 24.000.','R$ 18.000.','R$ 6.000.'],'R$ 2.000 por mês; 4 meses usados (8.000). Restam 16.000 no ativo.']]},

{ id:'cont7', d:'cont', w:7, t:'Patrimônio líquido, reservas e dividendos',
s:[
['O que há no PL', `- **Capital social**, menos o capital **a integralizar**.
- **Reservas de capital**: ágio na emissão de ações, bônus de subscrição e partes beneficiárias alienados. **Não passam pelo resultado**.
- **Ajustes de avaliação patrimonial**: variações de valor justo ainda não realizadas.
- **Reservas de lucros**.
- **(−) Ações em tesouraria** e **(−) prejuízos acumulados**.
Na S.A., "lucros acumulados" não aparece com saldo no balanço: todo o lucro precisa ter **destino**.
**Adiantamento para aumento de capital**: vai para o PL só se for **irrevogável** e em quantidade fixa de ações; senão, passivo.`],
['Reservas de lucros', `- **Legal**: **5% do lucro líquido**, obrigatória, até **20% do capital**. Pode parar quando ela, somada às reservas de capital, passar de **30%** do capital. Só serve para compensar prejuízo ou aumentar capital.
- **Estatutária**: prevista no estatuto, com finalidade e limite.
- **Contingências**: perda futura **provável e estimável**. Não é provisão: ainda não há obrigação.
- **Incentivos fiscais**: subvenções para investimento.
- **Retenção de lucros**: com base em orçamento de capital.
- **Lucros a realizar**: dividendo obrigatório maior que o lucro já realizado.
Prejuízo se absorve nesta ordem: **lucros acumulados → reservas de lucros → reserva legal**. Reservas de capital são opcionais, depois.`],
['Dividendos e JCP', `**Dividendo obrigatório**: o que o **estatuto** disser. Se for **omisso**, **50% do lucro líquido ajustado** (lucro − reserva legal − reserva de contingências + reversões). Se o estatuto omisso for alterado para fixar o percentual, mínimo de **25%**.
- O **mínimo obrigatório** é **passivo** no fim do ano. O que passar dele fica no PL até ser aprovado.
**JCP**: remuneração aos sócios, limitada pela lei e **dedutível** no IRPJ. Pode ser imputado ao dividendo obrigatório. IR na fonte: 17,5%.
**Quem recebe dividendo**: se avalia o investimento por equivalência, **reduz o investimento**; se pelo custo ou valor justo, **receita**.`]],
v:[{k:'flow',t:'Para onde vai o lucro de R$ 1.000?',n:[['coins','Lucro líquido','R$ 1.000 (capital R$ 5.000, sem reservas).'],['shield','Reserva legal','5% = R$ 50. Ainda abaixo do teto de R$ 1.000.'],['calculator','Lucro ajustado','R$ 950.'],['hand-coins','Dividendo (estatuto omisso)','50% = R$ 475, no passivo.'],['piggy-bank','Restante','R$ 475: outras reservas ou mais dividendos.']]},
{k:'sort',t:'Reserva de capital ou de lucros?',b:['Capital','Lucros'],i:[['Ágio na emissão de ações',0],['Legal',1],['Estatutária',1],['Bônus de subscrição alienado',0],['Contingências',1],['Incentivos fiscais',1]]}],
f:[['Percentual e teto da reserva legal?','5% do lucro líquido, até 20% do capital social.'],['Dividendo obrigatório se o estatuto for omisso?','50% do lucro líquido ajustado.'],['Ágio na emissão de ações é receita?','Não. É reserva de capital.'],['Ordem de absorção do prejuízo?','Lucros acumulados, reservas de lucros e, por último, a legal.'],['O dividendo mínimo obrigatório fica onde no balanço?','No passivo.']],
q:[['Capital R$ 1.000.000, reserva legal R$ 190.000 e lucro líquido R$ 400.000. A parcela destinada à reserva legal é de',['R$ 10.000.','R$ 20.000.','R$ 40.000.','R$ 0.','R$ 80.000.'],'5% × 400.000 = 20.000, mas o teto de 20% do capital é 200.000: só cabem 10.000.'],
['Estatuto omisso, lucro líquido R$ 200.000, reserva legal R$ 10.000 e reserva de contingências R$ 30.000. O dividendo obrigatório é de',['R$ 80.000.','R$ 100.000.','R$ 40.000.','R$ 95.000.','R$ 47.500.'],'(200 − 10 − 30) × 50% = 80 mil (Lei 6.404/1976, art. 202).'],
['Emissão de 1.000 ações de valor nominal R$ 10 por R$ 12 cada. O registro no PL será de',['R$ 10.000 em capital e R$ 2.000 em reserva de capital.','R$ 12.000 em capital.','R$ 10.000 em capital e R$ 2.000 em receita.','R$ 10.000 em capital e R$ 2.000 em reserva legal.','R$ 12.000 em reserva de capital.'],'O ágio na emissão é reserva de capital e não transita pelo resultado.']]},

{ id:'cont8', d:'cont', w:8, t:'Balanço, DRE, DRA e DMPL',
s:[
['Balanço patrimonial', `**Ativo**, por **liquidez** decrescente:
- **Circulante**: realizável até o fim do **exercício seguinte** (ou do ciclo operacional, se maior).
- **Não circulante**: **realizável a longo prazo, investimentos, imobilizado e intangível**.
**Passivo**, por **exigibilidade**: circulante e não circulante. Depois, o **PL**.
**Pegadinha**: empréstimos a **sócios, diretores e controladas** fora do negócio usual são **longo prazo**, qualquer que seja o vencimento (Lei 6.404, art. 179, II).`],
['DRE', `Mostra o resultado do período, por **competência**:
- Receita bruta − deduções (devoluções, abatimentos, tributos) = **receita líquida**
- − CMV = **lucro bruto**
- − despesas com vendas, administrativas e outras ± equivalência patrimonial = **resultado antes do financeiro**
- ± resultado financeiro = **resultado antes dos tributos**
- − IRPJ e CSLL = **resultado líquido**, depois das participações
Ordem das participações: **debenturistas, empregados, administradores, partes beneficiárias** (DEAP).
Despesa financeira **não** é operacional nas normas contábeis. "Itens extraordinários" são **proibidos**.`],
['DRA e DMPL', `**DRA** = resultado do período + **outros resultados abrangentes (ORA)**. ORA são ganhos e perdas que vão **direto ao PL**, sem passar pela DRE: ajuste de conversão de investida no exterior, certos ativos a valor justo.
**DMPL** mostra as mudanças de **todas** as contas do PL. Contém a DLPA (lucros ou prejuízos acumulados), que a lei exige.
- **Mudam o total do PL**: lucro, prejuízo, aumento de capital em dinheiro, dividendos, compra de ações próprias, ORA.
- **Não mudam o total**: criar reserva com lucro, aumentar capital com reservas, compensar prejuízo com reserva.`]],
v:[{k:'svg',id:'balanco'},
{k:'sort',t:'Muda o total do PL?',b:['Muda','Só troca de lugar'],i:[['Lucro do período',0],['Aumento de capital com reservas',1],['Dividendos propostos',0],['Constituição de reserva legal',1],['Compra de ações próprias',0],['Compensar prejuízo com reserva',1]]}],
f:[['Quatro subgrupos do não circulante?','Realizável a longo prazo, investimentos, imobilizado e intangível.'],['Empréstimo a diretor que vence em 3 meses fica onde?','Realizável a longo prazo.'],['O que é ORA?','Receitas e despesas que vão direto ao PL, sem passar pela DRE.'],['Ordem das participações?','Debenturistas, empregados, administradores e partes beneficiárias.'],['Aumentar capital com reservas altera o PL?','Não o total; só a composição.']],
q:[['Receita bruta 500; devoluções 20; tributos sobre vendas 80; CMV 180; despesas administrativas 60; despesas financeiras 30. O lucro bruto é de',['220.','320.','400.','160.','130.'],'Receita líquida: 500 − 20 − 80 = 400. Lucro bruto: 400 − 180 = 220.'],
['Empréstimo concedido pela companhia ao seu diretor, com vencimento em 60 dias e fora dos negócios usuais, é classificado no',['ativo não circulante, realizável a longo prazo.','ativo circulante.','ativo não circulante, no subgrupo de investimentos.','patrimônio líquido, como dedução.','passivo circulante.'],'Lei 6.404/1976, art. 179, II.'],
['PL inicial de 800. No ano: lucro líquido 200, reserva legal 10, dividendos 70, aumento de capital em dinheiro 100 e aumento de capital com reservas 50. O PL final é de',['1.030.','1.080.','1.040.','1.100.','930.'],'800 + 200 − 70 + 100 = 1.030. Reserva legal e capitalização de reservas só trocam de lugar.']]},

{ id:'cont9', d:'cont', w:9, t:'DFC, DVA e estrutura conceitual',
s:[
['Fluxo de caixa', `Explica a variação de **caixa e equivalentes** (aplicações de curtíssimo prazo, até 3 meses, com risco insignificante).
- **Operacional**: vender, comprar, pagar salários e tributos.
- **Investimento**: comprar e vender imobilizado, intangível e participações.
- **Financiamento**: empréstimos, capital dos sócios, pagamento de dividendos.
**Direto**: lista recebimentos e pagamentos. **Indireto**: parte do **lucro** e ajusta:
- Soma despesas sem caixa (**depreciação**), subtrai ganho na venda de bens.
- **Aumentou ativo** operacional? **Subtrai**. **Aumentou passivo** operacional? **Soma**.
Dispensada para companhia **fechada** com PL abaixo de **R$ 2 milhões**.`],
['Valor adicionado', `**DVA**: riqueza criada e como foi **dividida**. Obrigatória só para **companhia aberta**.
- **Criação**: receitas − **insumos adquiridos de terceiros** (materiais, energia, serviços) − depreciação = valor adicionado líquido; + valor recebido em **transferência** (receita financeira, equivalência).
- **Distribuição**: **pessoal**; **governo** (tributos); **capital de terceiros** (juros e **aluguéis**); **capital próprio** (dividendos, JCP, lucros retidos).
Atenção: aluguel e juros são **distribuição**, e não insumo.`],
['Estrutura conceitual', `Objetivo: informação útil a **investidores e credores**.
**Características fundamentais**:
- **Relevância**: valor preditivo ou confirmatório; inclui a **materialidade**.
- **Representação fidedigna**: **completa, neutra e livre de erros**. A **prudência** apoia a neutralidade.
**De melhoria**: **comparabilidade, verificabilidade, tempestividade e compreensibilidade**.
**Ativo**: recurso econômico **presente**, controlado, por evento passado. **Passivo**: obrigação **presente** de transferir recurso.
**Entidade que reporta** não precisa ser pessoa jurídica: pode ser parte de uma empresa ou um grupo.
**Mensuração**: custo histórico ou valor atual (valor justo, valor em uso, custo corrente).
**De olho**: a norma internacional IFRS 18 muda a forma da DRE a partir de 2027. O edital cita a Lei 6.404 e as NBC; confira se a FGV cobrará algo.`]],
v:[{k:'sort',t:'Qual fluxo de caixa?',b:['Operacional','Investimento','Financiamento'],i:[['Receber de clientes',0],['Comprar máquina',1],['Tomar empréstimo',2],['Pagar salários',0],['Vender um terreno da empresa',1],['Emitir ações',2]]},
{k:'cmp',t:'Características da informação',h:['Fundamentais','De melhoria'],r:[['Relevância','Comparabilidade'],['Representação fidedigna','Verificabilidade'],['','Tempestividade'],['','Compreensibilidade']]}],
f:[['Características fundamentais?','Relevância e representação fidedigna.'],['Quem é obrigado a fazer a DVA pela Lei 6.404?','Companhias abertas.'],['No método indireto, aumento de estoque?','Subtrai do lucro.'],['Depreciação no método indireto?','Soma de volta, pois não saiu dinheiro.'],['Aluguel pago na DVA?','Distribuição, como remuneração de capital de terceiros.']],
q:[['Lucro líquido 100; depreciação 20; aumento de clientes 30; aumento de fornecedores 15; ganho na venda de imobilizado 10. O caixa das operações é de',['95.','75.','115.','135.','105.'],'100 + 20 − 10 − 30 + 15 = 95.'],
['Informação completa, neutra e livre de erros atende à característica da',['representação fidedigna.','materialidade relativa.','comparabilidade temporal.','verificabilidade.','tempestividade.'],'São os três atributos da representação fidedigna.'],
['Na DVA, é tratado como insumo adquirido de terceiros o gasto com',['energia elétrica.','salários.','juros de empréstimos.','aluguel do prédio.','tributos sobre o lucro.'],'Energia, materiais e serviços são insumos. Os demais são distribuição do valor adicionado.']]}
]);
