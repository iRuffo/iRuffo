// Questões autorais no estilo da FGV, para temas com poucas questões reais.
// Entram no treino do dia e no banco; o "1" no fim as mantém fora do passo a passo da aula.
(function () {
  const E = (id, l) => { const t = RFB.topicos.find(x => x.id === id); l.forEach(q => t.q.push([...q, 1])); };
  const AF = ' As afirmativas são, respectivamente,', OK = ' Está correto o que se afirma em';

  E('trib7', [
    ['Helena, sem outra atividade remunerada, foi eleita síndica do condomínio em que mora e passou a receber R$ 2.000,00 mensais pela função. Diante desse cenário, assinale a afirmativa correta.',
      ['Helena é segurada obrigatória, como contribuinte individual, em razão da remuneração recebida.', 'Helena é segurada facultativa, pois a função de síndica decorre de eleição, e não de vínculo de emprego.', 'Helena é segurada empregada, pois o condomínio se equipara a empresa e a ela se subordina.', 'Helena não é segurada do Regime Geral, já que o condomínio não exerce atividade com fins lucrativos.', 'Helena só será segurada obrigatória se o valor recebido superar o limite máximo do salário de contribuição.'],
      'Síndico remunerado é contribuinte individual. A FGV joga com a eleição e com a falta de lucro do condomínio, que não mudam nada: o que gera a filiação é o trabalho remunerado.'],
    ['Acerca dos regimes de previdência no Brasil, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa. ( ) A previdência complementar é facultativa e organizada de forma autônoma em relação ao Regime Geral. ( ) Após a Emenda Constitucional nº 103/2019, é vedada a instituição de novos regimes próprios de previdência. ( ) O ocupante exclusivamente de cargo em comissão vincula-se ao regime próprio do ente que o nomeou.' + AF,
      ['V – V – F.', 'V – V – V.', 'V – F – F.', 'F – V – F.', 'F – F – V.'],
      'A terceira é falsa: quem só tem cargo em comissão vai para o Regime Geral. Regime próprio é do servidor de cargo efetivo.'],
    ['Otávio, segurado do Regime Geral, obteve a guarda judicial de seu neto de 8 anos e pretende saber se o menor poderá ser seu dependente previdenciário. À luz da Lei nº 8.213/1991, em sua redação atual, é correto afirmar que o menor',
      ['equipara-se a filho, se não tiver condições suficientes para o próprio sustento e educação.', 'não pode ser dependente, pois a equiparação a filho alcança apenas o enteado e o menor tutelado.', 'integra a terceira classe de dependentes, devendo comprovar a dependência econômica.', 'equipara-se a filho somente após a adoção ser reconhecida por decisão judicial definitiva.', 'será dependente apenas se os pais biológicos já tiverem falecido na data da guarda.'],
      'A Lei 15.108/2025 devolveu o menor sob guarda judicial ao rol dos equiparados a filho. A alternativa que cita só enteado e tutelado descreve a regra antiga, isca comum em prova de lei recém-alterada.']]);

  E('trib9', [
    ['Bruno, estudante sem atividade remunerada, contribuiu como segurado facultativo por 11 anos sem interrupção e deixou de recolher por falta de recursos. Diante desse cenário, e sem outro fato relevante, Bruno',
      ['manterá a qualidade de segurado por até 6 meses após a cessação das contribuições.', 'manterá a qualidade de segurado por até 12 meses após a cessação das contribuições.', 'manterá a qualidade de segurado por até 24 meses, por contar com mais de 120 contribuições.', 'manterá a qualidade de segurado por até 36 meses, se comprovar que está desempregado.', 'perderá a qualidade de segurado no mês seguinte ao da última contribuição.'],
      'Para o facultativo, o período de graça é de 6 meses. As 132 contribuições foram postas no enunciado para atrair a prorrogação, que vale para quem deixa de exercer atividade remunerada.'],
    ['A sociedade empresária Limpa Tudo Ltda. presta serviços de limpeza, mediante cessão de mão de obra, a uma indústria. Sobre a retenção previdenciária, analise as afirmativas a seguir. I. Cabe à indústria reter 11% do valor bruto da nota fiscal ou fatura. II. O valor retido deve ser recolhido até o dia 20 do mês subsequente ao da emissão da nota. III. O valor retido é custo definitivo da Limpa Tudo Ltda., que não pode compensá-lo com as contribuições sobre sua folha.' + OK,
      ['I e II, apenas.', 'I, apenas.', 'II, apenas.', 'I e III, apenas.', 'I, II e III.'],
      'A retenção é uma antecipação. A prestadora compensa o valor com as contribuições devidas sobre a própria folha, e o saldo pode ser restituído (Lei 8.212, art. 31).'],
    ['O administrador da sociedade empresária Sigma Ltda., para reduzir as contribuições devidas, omitiu da folha de pagamento informada ao Fisco três empregados que trabalhavam regularmente. Nenhum valor foi descontado desses trabalhadores. A conduta configura, em tese, o crime de',
      ['sonegação de contribuição previdenciária.', 'apropriação indébita previdenciária.', 'excesso de exação.', 'estelionato majorado contra a Previdência Social.', 'inserção de dados falsos em sistema de informações.'],
      'Omitir segurado da folha para reduzir contribuição é o art. 337-A do Código Penal. Na apropriação indébita (168-A) há desconto do trabalhador sem repasse, e o enunciado avisa que não houve desconto.'],
    ['Joana, contribuinte individual, recolheu uma única contribuição em dia, já grávida, e deu à luz no mês seguinte. À luz do entendimento do Supremo Tribunal Federal, o salário-maternidade',
      ['é devido, pois foi afastada a exigência de carência nessa hipótese.', 'não é devido, por não ter Joana recolhido dez contribuições mensais.', 'não é devido, pois a gravidez era anterior à filiação ao Regime Geral.', 'é devido somente se Joana for microempreendedora individual.', 'é devido, com redução proporcional ao número de contribuições faltantes.'],
      'Nas ADIs 2.110 e 2.111, o STF derrubou a carência de 10 contribuições que só valia para algumas seguradas, por ferir a isonomia.']]);

  E('leg1', [
    ['Acerca do Imposto sobre a Renda, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa. ( ) A majoração do imposto observa a anterioridade anual, mas não a nonagesimal. ( ) A pessoa física residente no Brasil é tributada apenas pelos rendimentos de fontes situadas no país. ( ) A aquisição da disponibilidade jurídica da renda é suficiente para a ocorrência do fato gerador.' + AF,
      ['V – F – V.', 'V – V – V.', 'F – F – V.', 'V – F – F.', 'F – V – F.'],
      'O residente é tributado pela renda mundial, por isso a segunda é falsa. O CTN fala em disponibilidade econômica ou jurídica: basta uma delas.'],
    ['Paulo, empregado, teve em 2026 como único rendimento tributável o salário mensal de R$ 4.800,00. Considerando a Lei nº 15.270/2025, assinale a afirmativa correta.',
      ['Paulo tem direito à redução que zera o imposto mensal, por receber até R$ 5.000,00 por mês.', 'Paulo paga imposto apenas sobre a parcela que excede dois salários mínimos.', 'Paulo tem redução parcial, pois a redução total alcança rendimentos de até R$ 4.500,00.', 'Paulo é isento somente na declaração anual, devendo sofrer retenção mensal integral.', 'Paulo deve requerer a isenção à Receita Federal, pois ela depende de reconhecimento prévio.'],
      'A redução zera o imposto até R$ 5.000 por mês e diminui aos poucos até R$ 7.350. Ela se aplica no cálculo, sem pedido.'],
    ['Lúcia, residente no Brasil, recebeu em um mesmo mês de 2026 dividendos de R$ 30.000,00 da Alfa S.A. e de R$ 40.000,00 da Beta S.A., empresas sem relação entre si. Quanto à retenção na fonte criada pela Lei nº 15.270/2025, é correto afirmar que',
      ['não cabe retenção, pois o limite mensal é verificado por fonte pagadora.', 'cada empresa deve reter 10%, pois a soma recebida no mês supera R$ 50.000,00.', 'apenas a Beta S.A. deve reter 10%, por ter pago o maior valor no mês.', 'a retenção de 10% incide sobre os R$ 20.000,00 que excedem o limite mensal.', 'a retenção é de 15% e compensável na declaração de ajuste anual.'],
      'O limite de R$ 50 mil olha os pagamentos de uma mesma empresa à mesma pessoa no mês. Somar fontes diferentes é o erro que as alternativas exploram.'],
    ['Renato, servidor aposentado, recebeu, por decisão judicial, indenização por dano moral e pagamento de férias não gozadas por necessidade do serviço. Diante desse cenário, e à luz da jurisprudência do Superior Tribunal de Justiça, o Imposto sobre a Renda',
      ['não incide sobre nenhuma das duas verbas, dada a natureza indenizatória de ambas.', 'incide sobre as duas verbas, pois ambas aumentam o patrimônio de Renato.', 'incide apenas sobre a indenização por dano moral, que não repõe perda material.', 'incide apenas sobre as férias não gozadas, por terem natureza salarial.', 'incide sobre as duas verbas, exclusivamente na fonte, por serem pagas em juízo.'],
      'Súmulas 498 (dano moral) e 125 (férias não gozadas por necessidade do serviço) do STJ.']]);

  E('leg2', [
    ['Em sua declaração de ajuste anual, no modelo completo, Sérgio comprovou os seguintes gastos no ano: plano de saúde próprio, R$ 12.000,00; curso de inglês, R$ 4.000,00; remédios comprados em farmácia, R$ 3.000,00; e pensão alimentícia fixada em acordo homologado judicialmente, R$ 18.000,00. O valor total dedutível da base de cálculo é de',
      ['R$ 30.000,00.', 'R$ 12.000,00.', 'R$ 18.000,00.', 'R$ 33.000,00.', 'R$ 37.000,00.'],
      'Entram saúde (12.000) e pensão por acordo homologado (18.000). Curso de idioma e remédio de farmácia não são dedutíveis; quem soma os remédios chega a R$ 33.000, que está entre as opções.'],
    ['Marina, médica, recebe salário de um hospital privado e aluguel de imóvel locado a uma pessoa física. Diante desse cenário, assinale a afirmativa correta.',
      ['O aluguel sujeita-se ao carnê-leão, e o salário, à retenção na fonte pelo hospital.', 'O aluguel e o salário sujeitam-se ao carnê-leão, por haver mais de uma fonte.', 'O aluguel é tributado de forma definitiva, sem integrar o ajuste anual.', 'O carnê-leão é facultativo, pois Marina já sofre retenção na fonte.', 'Cabe ao inquilino, como fonte pagadora, reter o imposto sobre o aluguel.'],
      'Recebeu de pessoa física: carnê-leão, mensal e obrigatório. Facultativa é a complementação mensal (mensalão). Inquilino pessoa física não retém.'],
    ['Cláudio vendeu, com lucro, o apartamento em que morava e, 120 dias depois, aplicou todo o valor recebido na compra de outro imóvel residencial no Brasil. Foi a primeira vez que usou esse benefício. O ganho de capital apurado é',
      ['isento, por ter sido o valor aplicado em outra residência em 180 dias.', 'tributado, pois a isenção exige que o contribuinte tenha um único imóvel.', 'tributado, pois a isenção só alcança vendas de até R$ 440.000,00.', 'isento apenas em metade, por ter a nova compra ocorrido após 90 dias.', 'tributado na declaração anual, pela tabela progressiva.'],
      'São isenções diferentes, e a FGV mistura os requisitos: a do único imóvel tem teto de R$ 440 mil; a da troca de residência tem prazo de 180 dias e só pode ser usada uma vez a cada 5 anos.']]);

  E('leg3', [
    ['Uma sociedade empresária prestadora de serviços em geral, optante pelo lucro presumido, teve no primeiro trimestre receita bruta de R$ 500.000,00, sem outras receitas. A receita do ano não ultrapassará R$ 5 milhões. O IRPJ devido no trimestre, incluído o adicional, é de',
      ['R$ 34.000,00.', 'R$ 24.000,00.', 'R$ 40.000,00.', 'R$ 75.000,00.', 'R$ 16.000,00.'],
      'Base: 32% de 500.000 = 160.000. Imposto: 15% = 24.000. Adicional: 10% sobre o que passa de 60.000 no trimestre = 10.000. Total: 34.000. Esquecer o adicional leva a 24.000; aplicá-lo sobre toda a base leva a 40.000.'],
    ['Acerca da apuração do lucro real, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa. ( ) A despesa com multa por infração fiscal de natureza punitiva deve ser adicionada ao lucro líquido. ( ) O prejuízo fiscal pode ser compensado até o limite de 30% do lucro líquido ajustado, no prazo de cinco anos. ( ) O resultado positivo da equivalência patrimonial deve ser excluído do lucro líquido.' + AF,
      ['V – F – V.', 'V – V – V.', 'V – V – F.', 'F – F – V.', 'F – V – F.'],
      'A segunda mistura uma parte certa (30%) com uma errada (prazo): não há prazo para compensar. Meia verdade é um dos formatos preferidos da banca.'],
    ['A fiscalização constatou que a escrituração da indústria Ômega Ltda. era imprestável para determinar o lucro real, mas conseguiu apurar com segurança a receita bruta do período. Nesse caso, o lucro arbitrado será calculado mediante',
      ['aplicação, sobre a receita bruta, dos percentuais do lucro presumido acrescidos de 20%.', 'aplicação, sobre a receita bruta, dos mesmos percentuais do lucro presumido, sem acréscimo.', 'aplicação de 50% sobre a receita bruta, qualquer que seja a atividade.', 'média do lucro real dos três exercícios anteriores.', 'aplicação da alíquota de 15% diretamente sobre a receita bruta.'],
      'Com receita conhecida, o arbitramento usa os percentuais do presumido mais 20%. Na indústria, 8% vira 9,6%.'],
    ['A Gama S.A., com prejuízo fiscal acumulado de R$ 1.000.000,00, transferiu 40% de seu patrimônio líquido à Delta S.A., já existente e lucrativa, em operação de cisão parcial. Quanto ao prejuízo fiscal, é correto afirmar que',
      ['a Gama S.A. mantém R$ 600.000,00, e a Delta S.A. nada pode aproveitar.', 'a Gama S.A. mantém R$ 600.000,00, e a Delta S.A. aproveita R$ 400.000,00.', 'a Gama S.A. mantém R$ 1.000.000,00, pois não foi extinta.', 'a Gama S.A. perde todo o saldo, por ter havido reorganização societária.', 'a Delta S.A. aproveita R$ 400.000,00, no limite de 30% de seu lucro.'],
      'Na cisão parcial, a empresa cindida fica com o prejuízo proporcional ao patrimônio que restou (60%). A sucessora nunca aproveita prejuízo da sucedida.']]);

  E('leg4', [
    ['Sobre a Contribuição Social sobre o Lucro Líquido (CSLL), analise as afirmativas a seguir. I. Seu valor não pode ser deduzido na determinação do lucro real. II. A base de cálculo negativa pode ser compensada até o limite de 30% da base ajustada. III. O aumento de sua alíquota somente produz efeitos no exercício financeiro seguinte.' + OK,
      ['I e II, apenas.', 'I, apenas.', 'II, apenas.', 'II e III, apenas.', 'I, II e III.'],
      'Contribuição para a seguridade respeita só a noventena, por isso a III é falsa. Comparar CSLL e IRPJ é assunto que a FGV já cobrou mais de uma vez.'],
    ['Em 2026, a Alfa S.A. creditou R$ 100.000,00 a título de juros sobre capital próprio a acionista pessoa física residente no Brasil, dentro dos limites legais. O imposto de renda retido na fonte é de',
      ['R$ 17.500,00.', 'R$ 10.000,00.', 'R$ 15.000,00.', 'R$ 20.000,00.', 'R$ 27.500,00.'],
      'A alíquota passou de 15% para 17,5% com a LC 224/2025. A alternativa de R$ 15.000 é a resposta de quem estudou por material antigo; a de R$ 10.000 confunde com dividendos.'],
    ['Uma prestadora de serviços em geral, optante pelo lucro presumido, teve receita bruta trimestral de R$ 200.000,00, sem outras receitas e com receita anual inferior a R$ 5 milhões. A CSLL devida no trimestre, à alíquota de 9%, é de',
      ['R$ 5.760,00.', 'R$ 2.160,00.', 'R$ 1.440,00.', 'R$ 9.600,00.', 'R$ 18.000,00.'],
      'Serviços em geral: base de 32% = 64.000; 9% = 5.760. Usar 12%, percentual do comércio, leva a R$ 2.160.'],
    ['Uma loja optante pelo lucro presumido e pelo regime de caixa vendeu, em dezembro, mercadorias por R$ 90.000,00, com recebimento em três parcelas iguais, em dezembro, janeiro e fevereiro. A receita dessa venda a ser considerada em dezembro é de',
      ['R$ 30.000,00.', 'R$ 90.000,00.', 'R$ 60.000,00.', 'R$ 45.000,00.', 'zero.'],
      'No caixa conta o que entrou: R$ 30.000. Pela competência, seriam os R$ 90.000 em dezembro.']]);

  E('leg5', [
    ['Uma indústria de alimentos, no regime não cumulativo, adquire equipamentos de proteção e materiais de higienização exigidos pela vigilância sanitária para a produção. À luz do entendimento do Superior Tribunal de Justiça, tais gastos',
      ['geram crédito, por serem relevantes à produção em razão de imposição legal.', 'não geram crédito, pois os materiais não se integram fisicamente ao produto final.', 'não geram crédito, pois insumo é apenas a matéria-prima consumida na fabricação.', 'geram crédito, como todo gasto dedutível na apuração do IRPJ.', 'geram crédito somente se os bens forem registrados no ativo imobilizado.'],
      'O STJ (Tema 779) rejeitou os dois extremos: nem só matéria-prima, como no IPI, nem toda despesa, como no IRPJ. Vale o critério da essencialidade ou relevância.'],
    ['Uma sociedade empresária do comércio, no regime cumulativo de PIS e Cofins, teve faturamento mensal de R$ 300.000,00, com ICMS destacado nas notas de R$ 54.000,00. À luz da jurisprudência do Supremo Tribunal Federal, o total das duas contribuições é de',
      ['R$ 8.979,00.', 'R$ 10.950,00.', 'R$ 22.755,00.', 'R$ 27.750,00.', 'R$ 7.380,00.'],
      'Exclui-se o ICMS destacado (Tema 69): base de 246.000 × 3,65% = 8.979. Sem excluir, daria 10.950. As opções maiores usam 9,25%, do não cumulativo.'],
    ['Acerca da Contribuição para o PIS/Pasep e da Cofins, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa. ( ) Na incidência monofásica, a cobrança se concentra no fabricante ou importador, e o revendedor aplica alíquota zero. ( ) A receita de exportação é imune, o que obriga o exportador a estornar os créditos. ( ) A mão de obra paga a pessoa física gera crédito no regime não cumulativo.' + AF,
      ['V – F – F.', 'V – V – F.', 'V – F – V.', 'F – V – F.', 'F – F – V.'],
      'O exportador mantém os créditos, e mão de obra paga a pessoa física não gera crédito.']]);

  E('leg6', [
    ['Uma loja com sede em São Paulo vende pela internet um refrigerador a consumidor domiciliado no Rio de Janeiro, com entrega em sua casa de praia, em Recife. Nos termos da Lei Complementar nº 214/2025, considera-se local da operação',
      ['Recife, local de entrega do bem ao destinatário.', 'São Paulo, local do estabelecimento fornecedor.', 'Rio de Janeiro, domicílio do adquirente.', 'São Paulo, até o fim da transição, e Recife após esse período.', 'o local de emissão do documento fiscal eletrônico.'],
      'Bem móvel material: vale o local da entrega. O domicílio no Rio é o dado que distrai.'],
    ['Um fornecedor vendeu mercadoria por R$ 5.000,00, cobrou R$ 300,00 de frete no mesmo documento e ofereceu desconto de R$ 200,00 condicionado ao pagamento antecipado. A base de cálculo da CBS é de',
      ['R$ 5.300,00.', 'R$ 5.100,00.', 'R$ 5.000,00.', 'R$ 4.800,00.', 'R$ 5.500,00.'],
      'O frete cobrado pelo fornecedor entra. Desconto condicional não reduz a base; só o incondicional reduz. Abater os 200 leva a R$ 5.100.'],
    ['Sobre a incidência da Contribuição sobre Bens e Serviços (CBS), analise as afirmativas a seguir. I. Alcança operações onerosas com bens imateriais, inclusive direitos. II. Não alcança a importação feita por pessoa física que não seja contribuinte habitual. III. É cobrada “por fora”, sem integrar sua própria base de cálculo.' + OK,
      ['I e III, apenas.', 'I, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I, II e III.'],
      'A importação é alcançada mesmo quando feita por quem não é contribuinte habitual. A prova de Cuiabá de 2024 cobrou essa mesma ideia para o IBS.'],
    ['Um escritório de arquitetura, sujeito ao regime regular da CBS e que atende aos requisitos da lei para as profissões intelectuais fiscalizadas por conselho, prestou serviço a uma empresa. Considerando a alíquota-padrão de 10,4%, a alíquota aplicável é de',
      ['7,28%.', '4,16%.', '3,12%.', '10,40%.', '0%.'],
      'A redução das profissões intelectuais regulamentadas é de 30%: 10,4% × 0,7 = 7,28%. Reduzir 60%, como em saúde e educação, leva a 4,16%.']]);

  E('leg7', [
    ['Um fabricante vendeu por R$ 1.000,00 produto sujeito a Imposto Seletivo de R$ 100,00. Considerando a alíquota da CBS de 10,4% e desprezando outros valores, a CBS da operação é de',
      ['R$ 114,40.', 'R$ 104,00.', 'R$ 93,60.', 'R$ 110,00.', 'R$ 204,00.'],
      'O Imposto Seletivo integra a base da CBS e do IBS: 1.100 × 10,4% = 114,40. O que ele não integra é a própria base.'],
    ['Acerca dos créditos da CBS no regime regular, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa. ( ) A exportação, embora imune, permite manter os créditos das operações anteriores. ( ) A isenção, em regra, acarreta a anulação dos créditos das operações anteriores. ( ) A saída sujeita a alíquota zero acarreta a anulação dos créditos das operações anteriores.' + AF,
      ['V – V – F.', 'V – V – V.', 'V – F – F.', 'F – V – V.', 'F – F – F.'],
      'Isenção anula, alíquota zero mantém e exportação mantém. A troca entre isenção e alíquota zero é a isca.'],
    ['Uma sociedade empresária do ramo de software comprou vinhos para o consumo particular de seus sócios, com nota fiscal eletrônica e imposto pago na etapa anterior. Quanto à CBS, a aquisição',
      ['não gera crédito, por se tratar de bem de uso ou consumo pessoal.', 'gera crédito integral, pois há documento fiscal idôneo e débito extinto.', 'gera crédito limitado a 50%, por ser gasto alheio à atividade.', 'gera crédito, desde que o valor seja contabilizado como despesa.', 'não gera crédito, pois bebida alcoólica está fora do campo da CBS.'],
      'A nota idônea e o débito extinto são condições gerais, mas a lei afasta o crédito de uso ou consumo pessoal. A última alternativa acerta o resultado e erra o motivo.'],
    ['Contribuinte participante de programa de conformidade da Receita Federal apresentou pedido de ressarcimento de saldo credor da CBS. Nos termos da Lei Complementar nº 214/2025, o pedido deve ser apreciado em até',
      ['30 dias.', '15 dias.', '60 dias.', '90 dias.', '180 dias.'],
      'São três prazos: 30 dias (programa de conformidade), 60 (pedido dentro dos parâmetros da lei) e 180 (demais). Os 15 dias são o prazo de pagamento quando o Fisco não responde.']]);

  E('cont1', [
    ['Uma sociedade empresária apresentava os seguintes saldos: Caixa: R$ 30.000; Clientes: R$ 50.000; Perdas estimadas com clientes: R$ 5.000; Estoques: R$ 40.000; Adiantamento a fornecedores: R$ 10.000; Adiantamento de clientes: R$ 15.000; Fornecedores: R$ 60.000. O patrimônio líquido é de',
      ['R$ 50.000.', 'R$ 55.000.', 'R$ 60.000.', 'R$ 65.000.', 'R$ 80.000.'],
      'Ativo: 30 + 50 − 5 + 40 + 10 = 125 mil. Passivo: 15 + 60 = 75 mil. PL = 50 mil. Quem troca os dois adiantamentos chega a R$ 60.000, e quem esquece as perdas estimadas, a R$ 55.000.'],
    ['Em 10/03, a loja Beta Ltda. assinou contrato com um fornecedor para receber mercadorias em 60 dias e pagá-las 30 dias após a entrega. Nenhum valor foi adiantado. Em 10/03, a loja deve',
      ['não efetuar lançamento, por não haver efeito patrimonial na data.', 'reconhecer estoques e fornecedores pelo valor do contrato.', 'reconhecer adiantamento a fornecedores pelo valor do contrato.', 'reconhecer provisão no passivo, em razão da obrigação assumida.', 'reconhecer despesa antecipada, a ser apropriada até a entrega.'],
      'Assinar contrato, sem entrega nem pagamento, ainda não altera o patrimônio. O registro virá com a entrega.'],
    ['Uma empresa pagou, com atraso, duplicata de R$ 20.000 mais juros de R$ 500, ainda não reconhecidos. Esse fato contábil é',
      ['misto diminutivo, com redução do patrimônio líquido em R$ 500.', 'permutativo, sem efeito no patrimônio líquido.', 'modificativo diminutivo, com redução do patrimônio líquido em R$ 20.500.', 'misto aumentativo, com aumento do patrimônio líquido em R$ 500.', 'modificativo diminutivo, com redução do patrimônio líquido em R$ 20.000.'],
      'A baixa da duplicata só troca caixa por dívida. Os juros são despesa e reduzem o PL. Troca mais variação: fato misto diminutivo.'],
    ['Sobre as contas contábeis, analise as afirmativas a seguir. I. Ações em tesouraria são apresentadas como redução do patrimônio líquido. II. A depreciação acumulada é obrigação e integra o passivo não circulante. III. As contas de receitas e despesas são encerradas ao final do exercício.' + OK,
      ['I e III, apenas.', 'I, apenas.', 'III, apenas.', 'I e II, apenas.', 'I, II e III.'],
      'Depreciação acumulada é retificadora do ativo. Ter saldo credor não faz dela uma obrigação.']]);

  E('cont2', [
    ['Uma sociedade empresária comprou uma máquina por R$ 80.000, pagou R$ 30.000 por transferência bancária e assinou notas promissórias pelo restante. Assinale a opção que indica o lançamento contábil.',
      ['D – Máquinas: R$ 80.000; C – Bancos: R$ 30.000; C – Títulos a pagar: R$ 50.000.', 'D – Máquinas: R$ 30.000; C – Bancos: R$ 30.000.', 'D – Bancos: R$ 30.000; D – Títulos a pagar: R$ 50.000; C – Máquinas: R$ 80.000.', 'D – Máquinas: R$ 80.000; C – Bancos: R$ 30.000; C – Receita a apropriar: R$ 50.000.', 'D – Despesa com máquinas: R$ 80.000; C – Bancos: R$ 30.000; C – Títulos a pagar: R$ 50.000.'],
      'O bem entra pelo valor total. Um débito e dois créditos: 2ª fórmula. A nota promissória assinada é dívida, não receita.'],
    ['Os saldos de uma empresa eram: Bancos: R$ 70.000; Clientes: R$ 40.000; Máquinas: R$ 100.000; Depreciação acumulada: R$ 20.000; Fornecedores: R$ 60.000; Capital: R$ 90.000; Receita de serviços: R$ 75.000; Despesa de salários: R$ 35.000. O total da coluna devedora do balancete é de',
      ['R$ 245.000.', 'R$ 210.000.', 'R$ 225.000.', 'R$ 265.000.', 'R$ 190.000.'],
      'Devedores: 70 + 40 + 100 + 35 = 245 mil. A depreciação acumulada vai na coluna credora: 20 + 60 + 90 + 75 = 245 mil. Abatê-la da devedora leva a 225 mil.'],
    ['Um equipamento comprado à vista por R$ 1.000 foi lançado a débito de despesas de manutenção. Sobre a situação, assinale a afirmativa correta.',
      ['O balancete fecha, e a correção pode ser feita por transferência entre as contas.', 'O balancete não fecha, pois a conta debitada está incorreta.', 'O balancete fecha, e a correção exige rasura do livro Diário com ressalva.', 'O balancete não fecha, e a correção deve ser feita por complementação.', 'O balancete fecha, e nenhuma correção é necessária, por ser o total dos débitos igual ao dos créditos.'],
      'Débito em conta errada, mas de valor igual ao crédito, não aparece no balancete. Corrige-se por transferência.'],
    ['Acerca da escrituração contábil, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa. ( ) O livro Diário registra as operações em ordem cronológica. ( ) O livro Razão organiza os registros por conta. ( ) O lançamento de terceira fórmula tem um débito e vários créditos.' + AF,
      ['V – V – F.', 'V – V – V.', 'V – F – F.', 'F – V – V.', 'F – F – V.'],
      'Um débito e vários créditos é a 2ª fórmula. A 3ª tem vários débitos e um crédito.']]);

  E('adu4', [
    ['Uma importação tem preço de US$ 20.000, frete internacional de US$ 2.000, seguro de US$ 500 e gastos de descarga no território nacional de US$ 300, destacados do frete. Com câmbio de R$ 5,00 na data do registro da declaração e alíquota de 14%, o Imposto de Importação é de',
      ['R$ 15.750,00.', 'R$ 15.960,00.', 'R$ 15.400,00.', 'R$ 14.350,00.', 'R$ 14.000,00.'],
      'Valor aduaneiro: 20.000 + 2.000 + 500 = US$ 22.500, ou R$ 112.500; 14% = 15.750. A descarga em território nacional, destacada, fica fora. Somá-la leva a R$ 15.960.'],
    ['Um hospital importou aparelho com isenção vinculada à qualidade do importador. Três anos após o desembaraço, vendeu o bem a uma clínica que não tem direito a tratamento idêntico. Diante desse cenário, a transferência',
      ['depende do pagamento prévio do imposto, por não terem decorrido cinco anos.', 'é livre, pois a isenção se torna definitiva na data do desembaraço aduaneiro.', 'é livre, pois já decorreram mais de dois anos da importação.', 'é vedada em qualquer hipótese, sujeitando o bem à pena de perdimento.', 'depende somente de comunicação à Receita Federal, sem pagamento.'],
      'Antes de 5 anos, transferir a quem não tem o mesmo benefício exige pagar o imposto. A isenção era do hospital, não do aparelho.'],
    ['Afastados os três primeiros métodos do Acordo sobre a Valoração Aduaneira, o importador pretende que o valor seja determinado pelo custo de produção da mercadoria, e não pelo preço de revenda no país. Nesse caso, é correto afirmar que',
      ['o importador pode pedir a inversão entre o quarto e o quinto métodos.', 'a ordem dos seis métodos é rígida e não admite inversão.', 'cabe apenas à autoridade aduaneira escolher livremente o método aplicável.', 'deve ser aplicado diretamente o sexto método, por ser o residual.', 'pode ser usado o valor mínimo fixado pela autoridade aduaneira.'],
      'A ordem é obrigatória, com uma exceção: o importador pode pedir para aplicar o método computado (5º) antes do dedutivo (4º).']]);

  E('adu5', [
    ['Sobre o Imposto de Exportação, analise as afirmativas a seguir. I. A base de cálculo é o preço normal que a mercadoria alcançaria em condições de livre concorrência no mercado internacional. II. O aumento de alíquota somente produz efeitos no exercício financeiro seguinte. III. O contribuinte é o exportador.' + OK,
      ['I e III, apenas.', 'I, apenas.', 'II, apenas.', 'II e III, apenas.', 'I, II e III.'],
      'É imposto extrafiscal: não respeita a anterioridade anual nem a nonagesimal. A prova de Analista de 2023 cobrou a base de cálculo e o contribuinte.'],
    ['Na importação de um produto industrializado, o valor aduaneiro foi de R$ 50.000,00, a alíquota do Imposto de Importação, de 10%, e os encargos cambiais, de R$ 1.000,00. Com alíquota de 5%, o IPI vinculado à importação é de',
      ['R$ 2.800,00.', 'R$ 2.500,00.', 'R$ 2.550,00.', 'R$ 2.750,00.', 'R$ 3.000,00.'],
      'Base: 50.000 + 5.000 de II + 1.000 de encargos cambiais = 56.000; 5% = 2.800. Esquecer os encargos leva a R$ 2.750.'],
    ['Uma empresa importou, por via marítima de longo curso, mercadorias no valor de R$ 500.000,00, com frete de R$ 40.000,00. Considerando a alíquota de 8%, o Adicional ao Frete para a Renovação da Marinha Mercante (AFRMM) é de',
      ['R$ 3.200,00.', 'R$ 40.000,00.', 'R$ 43.200,00.', 'R$ 36.800,00.', 'R$ 4.000,00.'],
      'O AFRMM incide sobre o frete, não sobre a mercadoria: 8% de 40.000 = 3.200.'],
    ['Carlos comprou produto do exterior por meio de plataforma digital estrangeira, que não recolheu a CBS devida na remessa internacional. Nos termos da Lei Complementar nº 214/2025, é correto afirmar que',
      ['a plataforma é responsável, e Carlos responde se ela não pagar.', 'só Carlos responde, pois a plataforma não tem domicílio no Brasil.', 'só a plataforma responde, ainda que não efetue o pagamento.', 'a CBS não incide, por ser Carlos pessoa física não contribuinte.', 'a responsabilidade é exclusiva da empresa de transporte da remessa.'],
      'A lei alcança a plataforma mesmo sediada no exterior e protege o crédito tributário fazendo o destinatário responder quando ela não paga.']]);

  E('adu7', [
    ['Uma indústria exportou calçados fabricados com couro importado, sobre o qual pagou todos os tributos. Agora deseja importar couro equivalente para repor o estoque, sem novo pagamento. O regime adequado é o',
      ['drawback, na modalidade isenção.', 'drawback, na modalidade suspensão.', 'drawback, na modalidade restituição.', 'entreposto aduaneiro na importação.', 'regime de admissão temporária para aperfeiçoamento ativo.'],
      'Já exportou e quer repor estoque: isenção. Na suspensão, a exportação é um compromisso futuro. A prova de Analista de 2023 trocou esses mesmos conceitos entre as modalidades.'],
    ['Uma fabricante de equipamentos eletrônicos, beneficiária do Recof, decidiu vender no mercado interno parte dos produtos industrializados com insumos importados sob o regime. Diante desse cenário, a venda é',
      ['permitida, com pagamento dos tributos suspensos sobre os insumos.', 'vedada, pois todo o produto industrializado deve ser exportado.', 'permitida, com isenção definitiva dos tributos suspensos.', 'permitida apenas para empresas situadas na Zona Franca de Manaus.', 'vedada, salvo se o regime for convertido em drawback.'],
      'O Recof admite destinar parte da produção ao mercado interno. A suspensão cai para essa parte, e os tributos são pagos.'],
    ['Um fabricante nacional vendeu a empresa sediada no exterior uma estrutura destinada à pesquisa e à lavra de petróleo, que permanecerá no Brasil, em uso por concessionária. No âmbito do Repetro, essa operação',
      ['pode ser tratada como exportação, ainda que o bem não saia do país.', 'não pode ser tratada como exportação, por faltar a saída física do bem.', 'é tratada como importação, por ser estrangeiro o adquirente.', 'só será exportação quando a lavra for encerrada e o bem deixar o país.', 'configura trânsito aduaneiro com suspensão de tributos.'],
      'É a exportação sem saída do território, peça típica do Repetro, em regra combinada com a admissão temporária do bem.'],
    ['Uma empresa pretende estocar, com suspensão de tributos, peças de reposição para máquinas e equipamentos industriais estrangeiros a que presta assistência técnica no país, nos casos admitidos pela legislação. O regime aduaneiro especial próprio é o de',
      ['depósito especial.', 'depósito afiançado.', 'depósito franco.', 'depósito alfandegado certificado.', 'loja franca.'],
      'Peças de reposição e manutenção de máquinas: depósito especial. O afiançado serve a empresas de transporte internacional, para suas aeronaves e embarcações.'],
    ['Acerca do regime aduaneiro especial de loja franca, assinale a afirmativa correta.',
      ['Os tributos ficam suspensos até a venda ao viajante, quando a suspensão se converte em isenção.', 'A mercadoria ingressa já isenta, antes mesmo da venda ao viajante.', 'O regime somente admite a venda de mercadorias estrangeiras.', 'O pagamento deve ser feito exclusivamente em moeda estrangeira.', 'O regime é restrito a portos e aeroportos, vedada sua instalação em fronteira terrestre.'],
      'Suspensão que vira isenção na venda. As demais trazem palavras absolutas (somente, exclusivamente, vedada) que a regra desmente: vende produto nacional, aceita real e existe em cidades gêmeas de fronteira.']]);

  E('adu8', [
    ['Um viajante retornou ao Brasil por via terrestre trazendo, como bagagem acompanhada, bens sujeitos a tributação no valor total de US$ 900. Considerando o regime de tributação especial, o Imposto de Importação devido é de',
      ['US$ 200.', 'US$ 240.', 'US$ 400.', 'US$ 450.', 'zero.'],
      'Por terra, a cota é de US$ 500. Excedente de 400 × 50% = 200. Usar a cota de US$ 1.000, da via aérea, leva a zero; usar 60%, das remessas, leva a 240.'],
    ['Sobre o Regime de Tributação Unificada (RTU), assinale a afirmativa correta.',
      ['Permite a microempresas importar do Paraguai, por terra, com tributação unificada.', 'Aplica-se às remessas postais internacionais destinadas a pessoas físicas.', 'Aplica-se à bagagem do viajante, no que exceder a cota de isenção.', 'Permite importar de qualquer país do Mercosul, por qualquer via de transporte.', 'Dispensa o pagamento de tributos federais, por se tratar de comércio fronteiriço.'],
      'RTU: Paraguai, terra e microempresa. As alternativas trocam os regimes: remessa é RTS, e bagagem é RTE.'],
    ['Uma empresa instalada em Zona de Processamento de Exportação (ZPE) pretende vender no mercado interno metade de sua produção. Considerando a Lei nº 11.508/2007, com as alterações da Lei nº 14.184/2021, essa venda é',
      ['permitida, com o pagamento dos tributos incidentes na operação.', 'vedada, pois ao menos 80% da receita bruta deve decorrer de exportação.', 'permitida, com manutenção da suspensão dos tributos.', 'vedada, pois as ZPE destinam-se exclusivamente à exportação.', 'permitida apenas se destinada à Zona Franca de Manaus.'],
      'A exigência de 80% acabou em 2021, mas ainda aparece no texto do Regulamento Aduaneiro. É o tipo de alteração que a banca usa para separar quem se atualizou.'],
    ['Na descarga de um navio, foram encontrados volumes com indícios externos de violação, e a conferência apurou a falta de parte da mercadoria manifestada. Quanto ao crédito tributário relativo ao extravio, a responsabilidade é, em regra, do',
      ['transportador.', 'depositário.', 'importador, por ser o contribuinte do imposto.', 'operador portuário.', 'despachante aduaneiro.'],
      'O indício de violação foi constatado na descarga, antes da entrega ao depósito: responde o transportador. O depositário responde pelo que falta sob sua guarda.'],
    ['Um produto industrializado na Zona Franca de Manaus, com insumos importados e cumprido o processo produtivo básico, será vendido para São Paulo. Quanto ao Imposto de Importação relativo aos insumos, haverá',
      ['pagamento com redução da alíquota, na forma da legislação.', 'isenção total e definitiva, independentemente do destino.', 'pagamento integral, por sair a mercadoria da área incentivada.', 'suspensão, até a venda ao consumidor final.', 'imunidade, por equivaler a uma exportação.'],
      'A saída da ZFM para o resto do país é a internação. Cumprido o processo produtivo básico, paga-se com redução. O que equivale a exportação é a venda de produto nacional para dentro da ZFM.']]);

  E('adm3', [
    ['Fernanda, aprovada em concurso, foi nomeada para cargo efetivo federal em ato publicado em 2 de março. Sem estar em licença ou afastamento, não compareceu para tomar posse até 10 de abril. À luz da Lei nº 8.112/1990, é correto afirmar que',
      ['o ato de nomeação será tornado sem efeito.', 'Fernanda será exonerada de ofício.', 'Fernanda será demitida por abandono de cargo.', 'o prazo para a posse é prorrogado por mais 30 dias, automaticamente.', 'Fernanda poderá tomar posse até o fim da validade do concurso.'],
      'Não tomou posse em 30 dias: nomeação sem efeito. Exoneração de ofício é para quem tomou posse e não entrou em exercício em 15 dias.'],
    ['Após acidente, Rogério, servidor estável, teve redução de sua capacidade física, verificada em inspeção médica, mas continua apto a exercer cargo de atribuições compatíveis com a limitação. Nesse caso, cabe a',
      ['readaptação.', 'reversão.', 'recondução.', 'reintegração.', 'redistribuição.'],
      'Limitação física ou mental: readaptação. A FGV costuma dar o fato e pedir o nome, com todos os “re” entre as opções.'],
    ['Em 10 de janeiro, a chefia tomou conhecimento de falta disciplinar de um servidor, punível com advertência e que não constitui crime. Nenhuma apuração foi aberta até 20 de agosto do mesmo ano. À luz da Lei nº 8.112/1990, a pretensão punitiva',
      ['está prescrita, por terem decorrido mais de 180 dias do conhecimento do fato.', 'não está prescrita, pois o prazo é de dois anos.', 'não está prescrita, pois o prazo é de cinco anos.', 'está prescrita, por terem decorrido mais de 120 dias do conhecimento do fato.', 'não está prescrita, pois o prazo só corre a partir da abertura da sindicância.'],
      'Advertência: 180 dias; suspensão: 2 anos; demissão: 5 anos, sempre a partir do conhecimento do fato. De 10/01 a 20/08 são mais de 180 dias.']]);

  E('dados3', [
    ['Um modelo foi treinado para apontar declarações com indício de fraude. No teste, houve 36 verdadeiros positivos, 4 falsos positivos e 24 falsos negativos. A precisão e a revocação (recall) do modelo são, respectivamente,',
      ['90% e 60%.', '60% e 90%.', '90% e 40%.', '60% e 40%.', '56% e 90%.'],
      'Precisão: 36 ÷ (36 + 4) = 90%. Revocação: 36 ÷ (36 + 24) = 60%. A opção com os valores invertidos está lá para quem troca as fórmulas.'],
    ['Uma servidora pediu a um assistente de IA generativa jurisprudência sobre certo tema, e a ferramenta citou, com redação convincente, uma súmula que não existe. Sobre a situação, assinale a afirmativa correta.',
      ['Trata-se de alucinação, cujo risco diminui com a busca em base documental (RAG).', 'Trata-se de sobreajuste, corrigido com o aumento do número de épocas de treinamento.', 'Trata-se de alucinação, eliminada por completo com a redução da temperatura do modelo.', 'Trata-se de viés de seleção, corrigido com a escrita de um prompt mais curto.', 'Trata-se de erro de tokenização, decorrente do idioma usado na pergunta.'],
      'O modelo gera texto provável, não consulta a verdade. RAG e temperatura baixa ajudam, mas nada dispensa a conferência. Desconfie do “eliminada por completo”.'],
    ['Para agilizar um parecer, um servidor da Receita Federal pretende copiar trechos de processo protegido por sigilo fiscal para um chatbot público, não homologado pelo órgão. À luz da Portaria RFB nº 647/2026, essa conduta é',
      ['vedada, pois a ferramenta não é autorizada e os dados são sigilosos.', 'permitida, desde que o servidor revise o texto produzido.', 'permitida, desde que o nome do contribuinte seja omitido.', 'vedada apenas se o parecer for publicado.', 'permitida, por se tratar de atividade de apoio, sem decisão autônoma.'],
      'São dois problemas: ferramenta fora das desenvolvidas, contratadas ou homologadas pela RFB e dado sigiloso. Revisar o texto não corrige nenhum deles.'],
    ['Acerca do aprendizado de máquina, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa. ( ) O K-means é exemplo de aprendizado supervisionado, pois exige dados rotulados. ( ) A regressão é usada para prever valores numéricos. ( ) No aprendizado por reforço, o agente aprende a partir de recompensas e punições.' + AF,
      ['F – V – V.', 'V – V – V.', 'F – F – V.', 'V – F – V.', 'F – V – F.'],
      'K-means agrupa sem rótulos: é não supervisionado. Esse algoritmo já apareceu em mais de uma prova da FGV.']]);
})();
