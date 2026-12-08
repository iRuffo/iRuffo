# Bíblia Cronológica

App para ler a Bíblia inteira **em ordem cronológica** e marcar, capítulo por capítulo, o que já foi lido.

## Como usar

Abra o `index.html` num navegador (ou publique a pasta no GitHub Pages). No celular, use "Adicionar à tela inicial" para ele funcionar como app, inclusive offline.

- **Plano**: as 14 épocas da história bíblica, divididas em 176 leituras. Toque num capítulo para marcá-lo como lido, ou em **✓ Tudo** para marcar a leitura inteira. **Ler ↗** abre o próximo capítulo não lido no bible.com.
- **Continuar de onde parou** leva até o primeiro capítulo ainda não lido.
- **Por livro**: o mesmo progresso visto na ordem tradicional dos livros.
- **Ajustes**: vários leitores (cada um com seu progresso), meta de leitura (90 dias, 6 meses, 1 ou 2 anos), versão da Bíblia para o botão "Ler" e backup (exportar e importar).

O progresso fica salvo no próprio aparelho (`localStorage`). Para usar em outro aparelho, exporte e importe o backup.

## Como a ordem foi montada

Os 1.189 capítulos (versificação de Almeida) aparecem exatamente uma vez. Para conferir: `node scripts/validar.js`.

- **Jó** é lido depois de Gênesis 11, por pertencer à era dos patriarcas.
- Os **salmos** são lidos junto do episódio em que foram compostos, segundo os títulos (Sl 51 após Bate-Seba, Sl 3 na fuga de Absalão, Sl 34 e 56 em Gate, Sl 90 com Moisés…). Os de Davi sem episódio definido ficam no fim do seu reinado; os do templo, na dedicação feita por Salomão; os do exílio e do retorno, nessas épocas.
- **Samuel, Reis e Crônicas** são intercalados, relato por relato.
- Os **profetas** são lidos no reinado em que profetizaram. **Jeremias** e **Daniel** são reordenados pelas datas e reis citados no próprio texto.
- **Provérbios** é dividido entre Salomão (1–24) e Ezequias (25–31, cf. Pv 25.1). **Ester** fica entre Esdras 6 e 7.
- Os **evangelhos** são harmonizados capítulo a capítulo, e as **cartas** são lidas no ponto de Atos em que foram escritas.

Algumas datas (Jó, Obadias, Joel) são debatidas; foi seguida a posição mais comum nos planos cronológicos.

## Ordem completa

### 1. Origens e Patriarcas (Criação – c. 1800 a.C.)

Da criação ao Egito. Jó é lido aqui porque viveu na era patriarcal (sem lei, sem templo, sacrifícios feitos pelo chefe da família, vida de mais de 140 anos).

- **Criação, queda, dilúvio e Babel** — Gn 1–11
- **Jó: a fé provada** — Jó 1–42
- **Abraão** — Gn 12–25
- **Isaque, Jacó e Esaú** — Gn 26–36
- **José no Egito** — Gn 37–50

### 2. Êxodo e Deserto (c. 1446 – 1406 a.C.)

A saída do Egito, a aliança e a Lei no Sinai, e os 40 anos no deserto. O Salmo 90 é a oração de Moisés, lido após a rebelião de Cades.

- **Escravidão, Moisés e as pragas; a saída do Egito** — Êx 1–18
- **A aliança e a Lei no Sinai** — Êx 19–24
- **O Tabernáculo e o bezerro de ouro** — Êx 25–40
- **Sacrifícios, sacerdócio e santidade** — Lv 1–27
- **Censo e organização do acampamento** — Nm 1–10
- **Murmurações e os doze espias** — Nm 11–14
- **Oração de Moisés** — Sl 90, 91
- **Os anos no deserto até as campinas de Moabe** — Nm 15–36
- **Discursos finais e morte de Moisés** — Dt 1–34

### 3. Conquista e Juízes (c. 1406 – 1050 a.C.)

A entrada em Canaã com Josué, os ciclos de apostasia e livramento dos juízes, e Rute, que viveu "nos dias em que os juízes julgavam".

- **Conquista de Canaã** — Js 1–12
- **Partilha da terra e despedida de Josué** — Js 13–24
- **Os juízes: Otniel a Gideão** — Jz 1–8
- **Abimeleque a Sansão** — Jz 9–16
- **Não havia rei em Israel** — Jz 17–21
- **Rute** — Rt 1–4

### 4. Samuel e Saul (c. 1105 – 1010 a.C.)

O último juiz e o primeiro rei. Os salmos de Davi escritos quando fugia de Saul são lidos junto de cada episódio (conforme os títulos dos salmos).

- **Samuel** — 1Sm 1–8
- **Saul é feito rei e rejeitado** — 1Sm 9–15
- **Davi ungido; Golias; amizade com Jônatas** — 1Sm 16–18
- **Saul manda vigiar a casa de Davi** — 1Sm 19; Sl 59
- **Davi foge; aliança com Jônatas** — 1Sm 20; Sl 11
- **Davi em Nobe e em Gate** — 1Sm 21; Sl 34, 56
- **A caverna de Adulão; Doegue** — 1Sm 22; Sl 52, 57, 142
- **Os zifeus; o deserto de Judá** — 1Sm 23; Sl 54, 63
- **Davi poupa Saul em En-Gedi** — 1Sm 24; Sl 7, 17, 31, 35
- **Nabal, Abigail e os filisteus** — 1Sm 25–27; Sl 64, 140, 141
- **A médium de En-Dor e a morte de Saul** — 1Sm 28–31
- **Genealogias de Adão a Saul; morte de Saul** — 1Cr 1–10

### 5. O Reinado de Davi (c. 1010 – 970 a.C.)

Os relatos de Samuel e Crônicas são intercalados, com os salmos ligados a cada episódio. Os demais salmos de Davi (e dos músicos Asafe e Hemã) são lidos no fim do seu reinado, quando ele organiza o culto.

- **Davi rei em Hebrom** — 2Sm 1–4
- **Jerusalém, a capital; os valentes de Davi** — 2Sm 5; 1Cr 11–12
- **A arca vai para Jerusalém** — 2Sm 6; 1Cr 13–16
- **Salmos de louvor da arca** — Sl 15, 24, 68, 95, 96, 104, 105, 106
- **A aliança com Davi** — 2Sm 7; 1Cr 17; Sl 2, 110
- **Vitórias de Davi** — 2Sm 8–10; 1Cr 18–19; Sl 20, 21, 60, 108
- **Bate-Seba e o arrependimento** — 2Sm 11–12; Sl 51, 32, 33; 1Cr 20
- **Amnom e Absalão; Davi foge** — 2Sm 13–15; Sl 3, 4, 41, 55
- **Simei, Aitofel e Husai** — 2Sm 16–17; Sl 61, 62, 143
- **Morte de Absalão; volta de Davi** — 2Sm 18–21
- **Cântico de livramento** — 2Sm 22; Sl 18
- **O censo e o local do templo** — 2Sm 23–24; 1Cr 21–22; Sl 30
- **Salmos de Davi (1)** — Sl 1, 5, 6, 8, 9, 10, 12, 13, 14, 16, 19
- **Organização dos levitas** — 1Cr 23–24
- **Salmos de Davi (2)** — Sl 22, 23, 25, 26, 27, 28, 29, 36, 37, 38
- **Cantores e porteiros** — 1Cr 25–26
- **Salmos de Asafe e Hemã** — Sl 50, 73, 77, 78, 81, 88
- **Salmos de Davi (3)** — Sl 39, 40, 53, 58, 65, 69, 70, 71, 86, 101
- **Oficiais do reino** — 1Cr 27
- **Salmos de Davi (4)** — Sl 103, 109, 122, 124, 131, 133, 138, 139, 144, 145
- **Salomão ungido; morte de Davi** — 1Rs 1; 1Cr 28–29; 1Rs 2

### 6. Salomão (c. 970 – 930 a.C.)

A sabedoria, o templo e a queda de Salomão, com os livros que ele escreveu (Cânticos, Provérbios e Eclesiastes, este na velhice) e os salmos ligados ao templo.

- **Salomão pede sabedoria** — 2Cr 1; 1Rs 3–4; Sl 72
- **Cântico dos Cânticos** — Ct 1–8; Sl 45
- **Provérbios de Salomão** — Pv 1–9; Sl 49
- **Provérbios de Salomão (cont.)** — Pv 10–24
- **Construção do templo** — 1Rs 5–6; 2Cr 2–3; Sl 127
- **Palácio e utensílios do templo** — 1Rs 7; 2Cr 4
- **Dedicação do templo** — 1Rs 8; 2Cr 5–7
- **Salmos do templo** — Sl 67, 84, 87, 92, 93, 94, 97, 98, 99, 100, 132, 135, 136
- **Glória de Salomão; a rainha de Sabá** — 1Rs 9; 2Cr 8; 1Rs 10; 2Cr 9
- **A apostasia de Salomão; Eclesiastes** — 1Rs 11; Ec 1–12

### 7. O Reino Dividido (c. 930 – 722 a.C.)

Israel (norte) e Judá (sul) lado a lado, com Elias e Eliseu. Os profetas são lidos no reinado em que profetizaram: Obadias (Jeorão), Joel (Joás), Jonas (Jeroboão II), Amós e Oseias (Uzias e Jeroboão II), Isaías e Miqueias (Uzias a Ezequias).

- **O reino se divide** — 1Rs 12; 2Cr 10–11
- **Jeroboão e Roboão** — 1Rs 13–14; 2Cr 12
- **Abias e Asa** — 1Rs 15; 2Cr 13–16
- **Acabe e Elias; o Carmelo** — 1Rs 16–19
- **Acabe e Josafá** — 1Rs 20–22; 2Cr 17–18
- **Reformas e vitória de Josafá** — 2Cr 19; Sl 82; 2Cr 20; Sl 83
- **Elias é arrebatado; milagres de Eliseu** — 2Rs 1–4
- **Naamã; o cerco de Samaria** — 2Rs 5–8
- **Jeorão de Judá; Obadias contra Edom** — 2Cr 21; Obadias
- **Jeú e Atalia** — 2Cr 22; 2Rs 9–11; 2Cr 23
- **Joás; o profeta Joel** — 2Rs 12; 2Cr 24; Jl 1–3
- **Amazias e Jeroboão II** — 2Rs 13–14; 2Cr 25
- **Jonas em Nínive** — Jn 1–4
- **Uzias** — 2Cr 26; 2Rs 15
- **Amós** — Am 1–9
- **Oseias** — Os 1–14
- **Isaías: a visão no ano da morte de Uzias** — Is 1–6
- **Jotão e Acaz** — 2Cr 27; 2Rs 16; 2Cr 28
- **Emanuel** — Is 7–12
- **Oráculos contra as nações** — Is 13–27
- **Miqueias** — Mq 1–7
- **Queda de Samaria (722 a.C.)** — 2Rs 17; Sl 80

### 8. Judá até o Exílio (722 – 586 a.C.)

De Ezequias à destruição de Jerusalém. Jeremias não está em ordem no livro: aqui seus capítulos são reorganizados pelos reis citados no texto (Josias, Jeoaquim, Zedequias) e pela queda da cidade. Ezequiel e Daniel começam no exílio.

- **A reforma de Ezequias** — 2Rs 18; 2Cr 29–31
- **Provérbios copiados pelos homens de Ezequias** — Pv 25–31
- **Isaías: ais e esperança** — Is 28–35
- **Senaqueribe e o livramento de Jerusalém** — 2Rs 19; Is 36–37; Sl 46, 47, 48, 66, 75, 76
- **Doença de Ezequias** — 2Rs 20; Is 38–39; 2Cr 32
- **Isaías: "Consolai o meu povo"** — Is 40–48
- **Isaías: o Servo do Senhor** — Is 49–57
- **Isaías: novos céus e nova terra** — Is 58–66
- **Manassés e Amom** — 2Rs 21; 2Cr 33
- **Naum: a queda de Nínive** — Na 1–3
- **Josias encontra o livro da Lei** — 2Rs 22; 2Cr 34
- **Sofonias** — Sf 1–3
- **O chamado de Jeremias (Josias)** — Jr 1–6; Jr 11–12
- **Páscoa e morte de Josias** — 2Rs 23; 2Cr 35
- **O sermão do templo (Jeoaquim)** — Jr 7–10; Jr 26
- **Habacuque** — Hc 1–3
- **O cinto, o oleiro e o tronco** — Jr 13–20
- **Contra os reis; os 70 anos; o rolo queimado** — Jr 22–23; Jr 25; Jr 35–36; Jr 45
- **Oráculos contra as nações** — Jr 46–49
- **Primeiras deportações; Daniel na Babilônia** — 2Rs 24; Dn 1–3
- **Zedequias; carta aos exilados; contra Babilônia** — Jr 24; Jr 29; Jr 27–28; Jr 50–51
- **Ezequiel: a visão e o juízo de Jerusalém** — Ez 1–12
- **Ezequiel: falsos profetas e o cerco** — Ez 13–24
- **O cerco; a nova aliança** — Jr 21; Jr 34; Jr 37–38; Jr 30–33
- **Queda de Jerusalém (586 a.C.)** — Jr 39; 2Rs 25; 2Cr 36; Jr 52
- **Lamentos sobre Jerusalém** — Lm 1–5; Sl 74, 79, 137

### 9. Exílio na Babilônia (586 – 538 a.C.)

O remanescente foge para o Egito, Ezequiel anuncia a restauração e Daniel vê a sucessão dos impérios até a queda da Babilônia (Daniel 4, 7–8, 5, 6 e 9 estão em ordem de datas).

- **Gedalias e a fuga para o Egito** — Jr 40–44
- **Salmos do exílio** — Sl 42, 43, 44, 89, 102
- **Ezequiel: oráculos contra as nações** — Ez 25–32
- **Ezequiel: o vale de ossos secos** — Ez 33–39
- **Ezequiel: o novo templo** — Ez 40–48
- **Daniel: a loucura de Nabucodonosor** — Dn 4
- **Daniel: visões no reinado de Belsazar** — Dn 7–8
- **Daniel: a escrita na parede e a cova dos leões** — Dn 5–6
- **Daniel: as setenta semanas** — Dn 9

### 10. Retorno e Restauração (538 – c. 430 a.C.)

O decreto de Ciro, a reconstrução do templo (com Ageu e Zacarias), Ester na Pérsia, e as reformas de Esdras e Neemias. Malaquias fecha o Antigo Testamento.

- **O retorno sob Zorobabel; Cânticos de romagem** — Ed 1–3; Sl 85, 107, 120, 121, 123, 125, 126, 128, 129, 130, 134
- **Daniel: a última visão (3º ano de Ciro)** — Dn 10–12
- **Oposição à reconstrução** — Ed 4
- **Ageu** — Ag 1–2
- **Zacarias** — Zc 1–8
- **Zacarias: o Rei que vem** — Zc 9–14
- **O templo concluído; a Páscoa** — Ed 5–6; Sl 111, 112, 113, 114, 115, 116, 117, 118
- **Ester** — Et 1–10
- **Esdras volta a Jerusalém** — Ed 7–10
- **Neemias reconstrói os muros** — Ne 1–7
- **A leitura da Lei** — Ne 8–10; Sl 119
- **Dedicação dos muros** — Ne 11–12; Sl 146, 147, 148, 149, 150
- **As últimas reformas** — Ne 13
- **Malaquias** — Ml 1–4

### 11. A Vida de Jesus (c. 6 a.C. – 30 d.C.)

Os quatro evangelhos harmonizados capítulo a capítulo: cada capítulo é lido quando a maior parte de seu conteúdo acontece.

- **Nascimento e infância** — Lc 1; Mt 1; Lc 2; Mt 2
- **João Batista; o batismo; os primeiros discípulos** — Mt 3; Lc 3; Jo 1
- **Caná, Nicodemos e a samaritana** — Jo 2–4
- **Início do ministério na Galileia** — Mt 4; Mc 1; Lc 4–5; Mc 2
- **Betesda; a escolha dos doze** — Jo 5; Mc 3; Lc 6
- **O Sermão do Monte** — Mt 5–7
- **Curas e o envio dos doze** — Mt 8; Lc 7; Mt 9–12
- **Parábolas do Reino** — Mc 4; Mt 13; Lc 8; Mc 5
- **A multiplicação dos pães** — Mc 6; Mt 14; Lc 9; Jo 6
- **A confissão de Pedro e a transfiguração** — Mt 15; Mc 7; Mt 16; Mc 8; Mt 17; Mc 9; Mt 18
- **Na festa dos Tabernáculos** — Jo 7–9
- **Rumo a Jerusalém; o Bom Pastor** — Lc 10–13; Jo 10
- **Parábolas do perdido; Lázaro** — Lc 14–17; Jo 11
- **A última viagem; Zaqueu; a unção em Betânia** — Lc 18; Mt 19; Mc 10; Mt 20; Lc 19; Jo 12
- **Entrada em Jerusalém e controvérsias** — Mt 21; Mc 11; Mt 22; Mc 12; Lc 20
- **O sermão profético** — Mt 23–25; Mc 13; Lc 21
- **A última ceia** — Mt 26; Mc 14; Lc 22; Jo 13–17
- **Prisão, julgamento e crucificação** — Jo 18; Mt 27; Mc 15; Lc 23; Jo 19
- **A ressurreição** — Mt 28; Mc 16; Lc 24; Jo 20–21

### 12. A Igreja Primitiva (c. 30 – 52 d.C.)

Do Pentecostes à segunda viagem de Paulo. Tiago é provavelmente a carta mais antiga; Gálatas foi escrita após a 1ª viagem, e 1 e 2 Tessalonicenses em Corinto.

- **Pentecostes e a igreja em Jerusalém** — At 1–7
- **Samaria, a conversão de Paulo e Cornélio** — At 8–12
- **Tiago** — Tg 1–5
- **1ª viagem missionária** — At 13–14
- **Gálatas** — Gl 1–6
- **O concílio de Jerusalém** — At 15
- **2ª viagem: Filipos, Tessalônica, Atenas e Corinto** — At 16–18
- **1 e 2 Tessalonicenses** — 1Ts 1–5; 2Ts 1–3

### 13. Paulo: 3ª Viagem e Prisão (c. 53 – 62 d.C.)

Éfeso (onde escreveu 1 Coríntios), Macedônia (2 Coríntios), Corinto (Romanos), a prisão em Jerusalém e a viagem a Roma, onde escreveu as cartas da prisão.

- **Éfeso** — At 19
- **1 Coríntios** — 1Co 1–16
- **2 Coríntios** — 2Co 1–13
- **Romanos** — Rm 1–16
- **Rumo a Jerusalém; prisão e julgamentos** — At 20–26
- **Naufrágio e chegada a Roma** — At 27–28
- **Cartas da prisão** — Ef 1–6; Cl 1–4; Filemom; Fp 1–4

### 14. Os Últimos Escritos (c. 62 – 95 d.C.)

As cartas pastorais, Pedro, Hebreus e Judas antes da queda do templo (70 d.C.), e os escritos de João no fim do século.

- **1 Timóteo e Tito** — 1Tm 1–6; Tt 1–3
- **1 Pedro** — 1Pe 1–5
- **2 Timóteo: a última carta de Paulo** — 2Tm 1–4
- **2 Pedro** — 2Pe 1–3
- **Hebreus** — Hb 1–13
- **Judas** — Judas
- **Cartas de João** — 1Jo 1–5; 2 João; 3 João
- **Apocalipse** — Ap 1–22
