// Estrutura geral: disciplinas, semanas, provas oficiais.
window.RFB = {
  prova: '2027-03-21',
  topicos: [],
  add(lista) { this.topicos.push(...lista); },
  // q = questões na prova; peso; meta = acertos desejados
  disc: {
    trib:  { n: 'Tributário e Previdenciário', c: 'Tributário', q: 20, peso: 2, meta: 13, ic: 'scale', cor: '#4f46e5', esp: 1 },
    leg:   { n: 'Legislação Tributária', c: 'Leg. Tributária', q: 22, peso: 2, meta: 11, ic: 'receipt', cor: '#0f766e', esp: 1 },
    cont:  { n: 'Contabilidade Geral', c: 'Contabilidade', q: 16, peso: 2, meta: 8, ic: 'calculator', cor: '#b45309', esp: 1 },
    adu:   { n: 'Legislação Aduaneira', c: 'Aduaneira', q: 22, peso: 2, meta: 12, ic: 'ship', cor: '#0369a1', esp: 1 },
    port:  { n: 'Língua Portuguesa', c: 'Português', q: 10, peso: 1, meta: 7, ic: 'book-open', cor: '#be185d' },
    ing:   { n: 'Língua Inglesa', c: 'Inglês', q: 8, peso: 1, meta: 5, ic: 'languages', cor: '#7c3aed' },
    rlm:   { n: 'Raciocínio Lógico e Estatística', c: 'RLM e Estatística', q: 8, peso: 1, meta: 4, ic: 'sigma', cor: '#c2410c' },
    const: { n: 'Direito Constitucional', c: 'Constitucional', q: 8, peso: 1, meta: 4, ic: 'landmark', cor: '#15803d' },
    adm:   { n: 'Direito Administrativo', c: 'Administrativo', q: 8, peso: 1, meta: 5, ic: 'gavel', cor: '#a16207' },
    agp:   { n: 'Administração e Finanças Públicas', c: 'Administração', q: 8, peso: 1, meta: 4, ic: 'target', cor: '#9f1239' },
    dados: { n: 'Fluência em Dados', c: 'Dados', q: 10, peso: 1, meta: 5, ic: 'database', cor: '#0e7490' }
  },
  semanas: [
    ['2026-12-28', '2027-01-03'], ['2027-01-04', '2027-01-10'], ['2027-01-11', '2027-01-17'], ['2027-01-18', '2027-01-24'],
    ['2027-01-25', '2027-01-31'], ['2027-02-01', '2027-02-07'], ['2027-02-08', '2027-02-14'], ['2027-02-15', '2027-02-21'],
    ['2027-02-22', '2027-02-28'], ['2027-03-01', '2027-03-07'], ['2027-03-08', '2027-03-14'], ['2027-03-15', '2027-03-21']
  ],
  finais: {
    10: ['Revise uma específica por dia pelo caderno de erros', 'Sexta: revisão das básicas', 'Sábado: descanso', 'Domingo, 07/03: simulado completo nos horários reais'],
    11: ['Segunda: corrija o simulado e liste os 10 temas mais fracos', 'Terça a sexta: estude só esses temas', 'Sábado: descanso', 'Domingo, 14/03: segundo simulado completo'],
    12: ['Segunda, 15/03: veja o local de prova', 'Terça a quinta: caderno de erros e flashcards', 'Sexta: revisão leve de 1h30', 'Sábado: separe caneta transparente, documento e comprovante', 'Domingo, 21/03: prova']
  },
  // Provas oficiais aplicadas pela FGV em 19/03/2023. Gabarito definitivo, tipo 1. * = anulada
  provas: [
    { id: 'm23', n: 'Analista 2023 · Manhã', arq: 'provas/analista-2023-manha-tipo1.pdf', min: 270,
      g: 'CEBDDDDACACBAAEADBECECADBCDABCBCBABAACABBEEDEDCAEBACBEEBEBBC*DADCDCBAD',
      p: [['Língua Portuguesa', 1, 15, 'port'], ['Língua Inglesa', 16, 25, 'ing'], ['RLM e Estatística', 26, 35, 'rlm'], ['Contabilidade Geral', 36, 45, 'cont'], ['Administração Geral e Pública', 46, 55, 'agp'], ['Fluência em Dados', 56, 70, 'dados']] },
    { id: 't23', n: 'Analista 2023 · Tarde', arq: 'provas/analista-2023-tarde-tipo1.pdf', min: 270,
      g: 'DACEEDBBAAEEDDDCABBECACDDEBAEDCBCDEAEBAECBEDAECBEBDBCDAABDACC*EDBACE*A',
      p: [['Direito Constitucional', 1, 14, 'const'], ['Direito Administrativo', 15, 26, 'adm'], ['Tributário e Previdenciário', 27, 42, 'trib'], ['Legislação Tributária', 43, 56, 'leg'], ['Legislação Aduaneira', 57, 70, 'adu']] }
  ]
};
