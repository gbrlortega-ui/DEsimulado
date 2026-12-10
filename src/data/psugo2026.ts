import { Question } from '../types';

// PSU-GO 2026 (Processo Seletivo Unificado de Goiás) — 100 questões, 4 alternativas. Gabarito oficial.
export const PSUGO_2026_QUESTIONS: Question[] = [
  {
    "id": "psugo2026-1",
    "topography": "11",
    "topic": "Obesidade infantil",
    "module": "Pediatria",
    "text": "Menino, 12 anos de idade, comparece em consulta de rotina. Na avaliação clínica, a pressão arterial encontrada foi de 135/90 mmHg em três ocasiões distintas, utilizando método auscultatório adequado. Ele apresenta histórico de baixo peso ao nascer, transtorno do déficit de atenção e atualmente está acima do percentil 95 para Índice de massa corporal. Não há relato de cefaleia, convulsões ou alterações visuais. De acordo com o caso clínico relatado, qual é o fator modificável que pode ser abordado nessa situação?",
    "options": [
      "(A) Baixo peso ao nascer.",
      "(B) Transtorno do déficit de atenção.",
      "(C) Obesidade.",
      "(D) Estirão do crescimento."
    ],
    "correctAnswer": 2,
    "explanation": "Adolescente de 12 anos com PA ≥ 130/80 mmHg em três ocasiões (a partir de 13 anos ou pelos critérios atuais, hipertensão estágio 1) e IMC acima do percentil 95. Entre os fatores citados, o único modificável é a obesidade: perda de peso, atividade física e dieta (DASH, menos sódio) são a base do tratamento.",
    "commentary": "Baixo peso ao nascer (A): é fator de risco, mas não pode ser modificado.\n\nTDAH (B): o fator relacionado seria o uso de psicoestimulantes, não citado; o transtorno em si não é o alvo.\n\nEstirão de crescimento (D): é fisiológico e não modificável.",
    "reference": "SBP — Hipertensão arterial na infância e adolescência, 2019; AAP Clinical Practice Guideline, 2017",
    "tags": [
      "hipertensão arterial na infância",
      "obesidade infantil",
      "fatores de risco"
    ]
  },
  {
    "id": "psugo2026-2",
    "topography": "11",
    "topic": "ITU pediátrica",
    "module": "Pediatria",
    "text": "Criança, 8 meses de idade, sexo feminino, é levada ao pronto-socorro por febre há 2 dias, irritabilidade e recusa alimentar. Não há sintomas respiratórios. Ao exame físico, apresenta temperatura de 38,8 °C, sem sinais de meningismo. O exame de urina mostra piúria e bacteriúria significativa. A ultrassonografia das vias urinárias evidencia dilatação pielocalicial moderada à direita. De acordo com o caso clínico relatado, qual é a conduta a ser adotada?",
    "options": [
      "(A) Tratar com antibiótico oral ambulatorial, sem necessidade de investigação complementar.",
      "(B) Indicar antibioticoterapia e investigar refluxo vesicoureteral.",
      "(C) Prescrever antipirético e observar em domicílio.",
      "(D) Coletar material para urocultura e aguardar resultado para tratamento."
    ],
    "correctAnswer": 1,
    "explanation": "Lactente de 8 meses com ITU febril (provável pielonefrite) e dilatação pielocalicial moderada à ultrassonografia: deve-se coletar urocultura, iniciar antibiótico e investigar refluxo vesicoureteral (uretrocistografia miccional), pois a ultrassonografia alterada indica possível anomalia do trato urinário.",
    "commentary": "Tratar sem investigar (A): ultrassonografia alterada após ITU febril indica investigação.\n\nSó antitérmico (C): ITU febril no lactente exige antibiótico.\n\nAguardar a urocultura (D): coleta-se a urocultura, mas o antibiótico começa empiricamente, para reduzir o risco de cicatriz renal.",
    "reference": "SBP — Infecção do trato urinário, 2021; AAP UTI Guideline, 2011/2016",
    "tags": [
      "infecção do trato urinário",
      "refluxo vesicoureteral",
      "lactente"
    ]
  },
  {
    "id": "psugo2026-3",
    "topography": "4.1",
    "topic": "Síndrome nefrótica",
    "module": "Pediatria",
    "text": "Menino, 5 anos de idade, apresenta edema generalizado, principalmente em face e membros inferiores, associado a ganho ponderal rápido nas últimas duas semanas. Exames laboratoriais mostram proteinúria maciça, hipoalbuminemia e dislipidemia. Ele não apresenta hematúria macroscópica nem hipertensão arterial. De acordo com o caso clínico relatado, além da dieta hipossódica, qual é a conduta a ser adotada?",
    "options": [
      "(A) Iniciar prednisona 2 mg/kg/dia.",
      "(B) Iniciar levamisole 2 mg/kg/dia.",
      "(C) Iniciar ciclofosfamida 2 mg/kg/dia.",
      "(D) Iniciar ciclosporina 6 mg/kg/dia."
    ],
    "correctAnswer": 0,
    "explanation": "Criança de 5 anos com edema, proteinúria maciça, hipoalbuminemia e dislipidemia, sem hematúria ou hipertensão: síndrome nefrótica idiopática, provavelmente por lesão mínima, que responde a corticoide na maioria dos casos. O tratamento inicial é prednisona 2 mg/kg/dia (máximo 60 mg) por 4 a 6 semanas, seguida de dias alternados.",
    "commentary": "Levamisol (B), ciclofosfamida (C) e ciclosporina (D): são poupadores de corticoide, reservados a recidivas frequentes, corticodependência ou corticorresistência.",
    "reference": "SBP — Síndrome nefrótica idiopática; KDIGO Glomerular Diseases Guideline, 2021",
    "tags": [
      "síndrome nefrótica",
      "prednisona",
      "lesão mínima"
    ]
  },
  {
    "id": "psugo2026-4",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "Considerando o processo de crescimento físico na adolescência, em especial o estirão de crescimento puberal, quais são as características em cada sexo, as diferenças entre eles e o impacto deste processo na estatura final dos adolescentes?",
    "options": [
      "(A) no sexo masculino geralmente se inicia e culmina em pico de velocidade de crescimento antes do feminino, resultando em uma estatura final média maior, devido a uma fase de crescimento mais prolongada e intensa impulsionada primariamente por androgênios.",
      "(B) no sexo feminino, embora de menor magnitude total em termos de ganho de altura, tende a ter uma duração mais prolongada do que o masculino, contribuindo para a maturação esquelética precoce e o fechamento epifisário mais gradual.",
      "(C) Ambos os sexos atingem o pico de velocidade de crescimento aproximadamente na mesma idade cronológica, mas no sexo masculino é de maior intensidade e duração, impulsionado, predominantemente por estrogênios e hormônio do crescimento o que explica a maior estatura final.",
      "(D) no sexo feminino ocorre mais cedo, em média, 2 anos antes que no masculino, e é tipicamente de menor magnitude total de ganho em altura, mas com um pico de velocidade acentuado; o estirão masculino é mais tardio, de maior magnitude e duração, e a maior estatura final dos homens é atribuída não apenas ao estirão mais intenso, mas também a um período mais longo de crescimento."
    ],
    "correctAnswer": 3,
    "explanation": "O estirão puberal feminino começa cerca de 2 anos antes do masculino (no estágio M2–M3 de Tanner), com pico de velocidade menor (cerca de 8 cm/ano x 9–10 cm/ano no menino). Como o menino cresce mais tempo antes do estirão e tem pico mais intenso, a estatura final masculina é, em média, 12–13 cm maior.",
    "commentary": "Alternativa A: o estirão masculino começa depois do feminino.\n\nAlternativa B: o estirão feminino não é mais prolongado; é mais precoce e de menor magnitude.\n\nAlternativa C: os sexos não atingem o pico na mesma idade.",
    "reference": "SBP — Crescimento e desenvolvimento na adolescência; Tanner JM",
    "tags": [
      "estirão puberal",
      "crescimento",
      "adolescência"
    ]
  },
  {
    "id": "psugo2026-5",
    "topography": "15",
    "module": "Pediatria",
    "text": "A violência na adolescência representa um complexo desafio de saúde pública, com múltiplas camadas de determinantes que interagem de forma sinérgica. Considerando este cenário, qual combinação de elementos contextuais e psicossociais, frequentemente abordada no modelo ecológico da violência, é considerada um dos mais potentes preditores de risco para a participação, seja como perpetrador, vítima ou ambos, em comportamentos violentos entre adolescentes, exigindo uma abordagem multifacetada e intersetorial de prevenção e intervenção?",
    "options": [
      "(A) Histórico de exposição a modelos parentais de agressão verbal e física na primeira infância, associado à privação socioeconômica persistente e à falta de acesso a serviços de saúde mental adequados, que impactam diretamente o desenvolvimento de habilidades de coping e regulação emocional.",
      "(B) Participação em grupos de pares desviantes com normas antissociais, caracterizados pela desvalorização de regras e autoridades, e acesso facilitado a conteúdo online que glorificam a violência, o extremismo e a autoagressão, reforçando comportamentos de risco e dessensibilização.",
      "(C) Residência em comunidades com elevada desorganização social, como a ausência de instituições de apoio, a baixa coesão social e infraestrutura precária, coexistência de normas sociais que toleram ou até legitimam a agressão como forma de resolução de conflitos, e alta prevalência de acesso a meios letais, como armas de fogo, criando um ambiente propício para a escalada da violência.",
      "(D) Déficits significativos em habilidades de resolução de conflitos e regulação emocional, agravados por uma história de transtornos de conduta não tratados negligenciados na infância e adolescência, e a presença de comorbidades psiquiátricas como depressão ou transtorno de estresse pós-traumático (PTSD), que aumentam a impulsividade e a reatividade."
    ],
    "correctAnswer": 0,
    "explanation": "No modelo ecológico da violência, a combinação mais potente de risco envolve a exposição precoce à violência no lar (modelos parentais agressivos) somada à privação socioeconômica persistente e à falta de acesso a serviços: fatores individuais, relacionais e comunitários que se reforçam.",
    "commentary": "Pares desviantes e mídia violenta (B), desorganização comunitária (C) e déficits de regulação emocional (D): são fatores de risco reais, mas cada um representa um nível isolado do modelo; a banca considerou a exposição precoce à violência familiar com privação como o preditor mais potente.",
    "reference": "OMS — Relatório mundial sobre violência e saúde, 2002; Ministério da Saúde — Linha de cuidado para atenção integral à saúde de crianças, adolescentes e suas famílias em situação de violências",
    "tags": [
      "violência",
      "adolescência",
      "modelo ecológico"
    ]
  },
  {
    "id": "psugo2026-6",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Pediatria",
    "text": "No espectro da mortalidade pediátrica e adolescente, a faixa etária da adolescência de 10 a 14 anos, apresenta um perfil epidemiológico distinto, marcado por uma transição nas principais causas de óbito. Este grupo etário começa a experimentar a emergência de riscos comportamentais, ao mesmo tempo em que ainda pode ser afetado por vulnerabilidades médicas da infância. Neste contexto, qual conjunto de causas de óbito é consistentemente reportado como o mais significativo para este grupo etário em nível global, refletindo essa complexa interação de fatores?",
    "options": [
      "(A) Suicídio, predominantemente por enforcamento, intoxicação ou armas de fogo, e homicídio, frequentemente associado a brigas entre pares, violência de gangues ou conflitos comunitários.",
      "(B) Lesões não intencionais, incluindo acidentes de trânsito, afogamento e quedas, em conjunto, condições médicas crônicas e agudas como malignidades pediátricas e certas malformações congênitas ou doenças genéticas refletindo a continuidade de desafios de saúde da infância.",
      "(C) Acidentes de veículos motorizados, seja como condutor de motocicletas ou automóveis e complicações decorrentes do uso precoce e abusivo de substâncias psicoativas, refletindo comportamentos de risco impulsivos.",
      "(D) Infecções respiratórias agudas graves e doenças diarreicas com desidratação severa, que, embora em declínio globalmente ainda representam causas significativas de mortalidade em adolescentes. em contextos de baixa e média renda."
    ],
    "correctAnswer": 1,
    "explanation": "Entre 10 e 14 anos, as principais causas de óbito no mundo são as lesões não intencionais (trânsito, afogamento, quedas), seguidas de condições médicas como neoplasias e doenças infecciosas. Violência autoprovocada e homicídios ganham peso na adolescência tardia (15 a 19 anos).",
    "commentary": "Suicídio e homicídio (A) e trânsito com uso de substâncias (C): predominam na adolescência tardia.\n\nInfecções respiratórias e diarreia (D): são mais importantes em menores de 5 anos.",
    "reference": "OMS — Global Accelerated Action for the Health of Adolescents (AA-HA!), 2023",
    "tags": [
      "mortalidade na adolescência",
      "causas externas",
      "epidemiologia"
    ]
  },
  {
    "id": "psugo2026-7",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "A doença mão-pé-boca é uma infecção viral frequente na faixa etária pediátrica, principalmente em menores de cinco anos. Os principais agentes causais são os Enterovírus, como o Coxsackie A6 e o Enterovírus A71, sendo este último o responsável pela maior gravidade de sintomas. No manejo desta doença é importante saber que",
    "options": [
      "(A) a criança deve ser afastada das atividades sociais como creche e escola, enquanto persistir a febre que, habitualmente, dura de 48 a 72 horas.",
      "(B) o aciclovir deve ser prescrito de forma precoce, nas primeiras 48 horas, para a redução do tempo de doença e de complicações e mantido por cinco dias.",
      "(C) a família deve ser orientada sobre a possibilidade de eliminação prolongada do vírus pelas fezes, que pode durar mais de quatro semanas.",
      "(D) a presença de lesões em nádegas, joelhos ou cotovelos exclui o diagnóstico desta doença demandando a ampliação da investigação diagnóstica."
    ],
    "correctAnswer": 2,
    "explanation": "Na doença mão-pé-boca, o enterovírus é eliminado nas fezes por várias semanas (mais de 4) após a melhora clínica. A família deve ser orientada sobre lavagem das mãos e higiene após trocar fraldas, mesmo depois da volta à creche.",
    "commentary": "Afastamento só durante a febre (A): o afastamento costuma ser recomendado enquanto houver febre e lesões ativas (vesículas), não só febre.\n\nAciclovir (B): não age sobre enterovírus; o tratamento é sintomático.\n\nLesões em nádegas, joelhos e cotovelos (D): são comuns, sobretudo com o Coxsackie A6, e não excluem o diagnóstico.",
    "reference": "SBP — Doença mão-pé-boca, 2018; CDC",
    "tags": [
      "doença mão-pé-boca",
      "enterovírus",
      "doenças exantemáticas"
    ]
  },
  {
    "id": "psugo2026-8",
    "topography": "11",
    "module": "Pediatria",
    "text": "A febre representa uma das queixas mais frequentes nos atendimentos pediátricos. Estima-se que 20 % a 30 % das consultas pediátricas têm a febre como sintoma principal. No plantão da unidade de pronto atendimento, ao atender uma criança de 10 meses apresentando febre há dois dias (única queixa dos pais), o médico realiza exame físico completo buscando por sinais que possam ser utilizados para prever o grau de risco da doença. Nesta avaliação deve ser considerado como sinal de alerta, a presença de",
    "options": [
      "(A) exantema maculopapular em tronco.",
      "(B) irritabilidade excessiva.",
      "(C) frequência respiratória de 44 IRPM.",
      "(D) frequência cardíaca de 148 bpm."
    ],
    "correctAnswer": 1,
    "explanation": "Pelo sistema de semáforo do NICE para febre em menores de 5 anos, irritabilidade excessiva (ou criança que não sorri, só acorda com estímulo prolongado) é sinal de risco intermediário a alto. FR 44 irpm e FC 148 bpm aos 10 meses estão dentro do esperado para lactente febril, e exantema maculopapular sem petéquias não é sinal de alerta.",
    "commentary": "Exantema maculopapular (A): o sinal de alerta é o exantema que não desaparece à pressão (petéquias, púrpura).\n\nFR 44 irpm (C): o ponto de corte do NICE de 6 a 12 meses é FR > 50 irpm.\n\nFC 148 bpm (D): o alerta é FC > 160 bpm em menores de 1 ano.",
    "reference": "NICE NG143 — Fever in under 5s, 2019/2021; SBP — Febre sem sinais localizatórios",
    "tags": [
      "febre",
      "lactente",
      "sinais de alerta"
    ]
  },
  {
    "id": "psugo2026-9",
    "topography": "14",
    "topic": "Emergências pediátricas",
    "module": "Pediatria",
    "text": "A obstrução das vias aéreas por corpo estranho (OVACE) é causa frequente de morbidade e mortalidade, especialmente em menores de três anos, neste contexto, qual é o procedimento mais correto para lidar com esta emergência médica?",
    "options": [
      "(A) A maneira de lidar com OVACE engasgo por líquidos é posicionar a criança sentada ou semissentada; retirar o excesso de líquidos da boca, com a ajuda de um lenço ou algo semelhante; a criança tosse e/ou vomita, e logo volta a respirar normalmente: ajude-a e observe.",
      "(B) Realizar tomografia computadorizada do tórax com contraste para identificar o corpo estranho, delinear o tipo de objeto, seu tamanho e localização com precisão, garantindo a melhor abordagem para a remoção.",
      "(C) A varredura às cegas da boca e da orofaringe, nas obstruções parciais, quando a criança consegue falar ou tossir, deve ser realizada o mais rapidamente possível para evitar o deslocamento do corpo estranho, que pode causar obstrução completa.",
      "(D) A manobra de Heimlich, em crianças menores de um ano, deve ser realizada com o socorrista posicionado de pé, atrás da vítima, circundando sua cintura, de modo a manter uma das mãos fechadas e a outra espalmada sobre ela, centralmente no abdômen, entre o umbigo e o apêndice xifoide."
    ],
    "correctAnswer": 0,
    "explanation": "No engasgo por líquido (leite, regurgitação), posiciona-se a criança sentada ou semissentada (ou lateralizada), retira-se o excesso da boca com pano ou gaze e estimula-se a tosse; geralmente o quadro se resolve sem manobras de desobstrução.",
    "commentary": "Tomografia (B): na obstrução aguda, a prioridade é desobstruir; imagem não antecede o atendimento.\n\nVarredura às cegas (C): é contraindicada; só se retira o objeto se estiver visível.\n\nHeimlich em menores de 1 ano (D): nessa idade usam-se 5 golpes nas costas alternados com 5 compressões torácicas; Heimlich é para maiores de 1 ano.",
    "reference": "SBP — Obstrução de vias aéreas por corpo estranho; AHA Guidelines, 2020",
    "tags": [
      "OVACE",
      "engasgo",
      "primeiros socorros"
    ]
  },
  {
    "id": "psugo2026-10",
    "topography": "11",
    "module": "Pediatria",
    "text": "O mecanismo de ação de todos os antitérmicos é o mesmo: inibem a ação das enzimas ciclo-oxigenases COX1 e COX2 de modo não seletivo. Com isso reduzem a produção da prostaglandina (PGE2) responsável pela elevação da temperatura no termostato hipotalâmico. Considerando as recomendações atuais para a prescrição deste grupo de fármacos para crianças, sabe-se que:",
    "options": [
      "(A) O paracetamol apresenta ação analgésica e antitérmica, sem ação anti-inflamatória e é o único antitérmico recomendado para febre em menores de um mês, sendo sua dose ajustada segundo a idade gestacional.",
      "(B) A dipirona é o antitérmico mais indicado para profilaxia de convulsões febris, devendo ser prescrita para crianças com histórico de convulsões em vigência de febre a cada seis horas nas primeiras 48 horas da doença.",
      "(C) A alternância de antitérmicos é recomendada quando a temperatura persistir acima de 39 °C após uma hora da administração do primeiro antitérmico; prefere-se alternância entre dipirona e paracetamol.",
      "(D) O paracetamol é recomendado de forma profilática, administrado uma hora antes de aplicação de vacinas, principalmente no primeiro ano de vida, pois as evidências indicam que este fármaco pode favorecer a imunogenicidade."
    ],
    "correctAnswer": 0,
    "explanation": "O paracetamol tem ação analgésica e antitérmica, praticamente sem efeito anti-inflamatório, e é o antitérmico recomendado para recém-nascidos (abaixo de 1 mês), com dose ajustada à idade gestacional.",
    "commentary": "Dipirona na profilaxia de convulsão febril (B): antitérmicos não previnem convulsões febris.\n\nAlternância de antitérmicos (C): não é recomendada, pelo risco de erro de dose e de toxicidade.\n\nParacetamol antes da vacina (D): não é recomendado, pois pode reduzir a resposta imune.",
    "reference": "SBP — Manejo da febre aguda, Documento científico, 2021",
    "tags": [
      "antitérmicos",
      "paracetamol",
      "febre"
    ]
  },
  {
    "id": "psugo2026-11",
    "topography": "11",
    "topic": "Púrpura de Henoch-Schönlein",
    "module": "Pediatria",
    "text": "Criança, 6 anos de idade, é levada ao pronto atendimento com história de dor abdominal difusa há 10 dias, artralgia em joelhos e exantema purpúrico palpável em membros inferiores. Ao exame físico, apresenta lesões purpúricas simétricas em região glútea e pernas. Realizado hemograma completo sem alterações. De acordo com o relato do caso clínico, qual é o diagnóstico mais provável e a principal complicação a longo prazo associada a essa condição?",
    "options": [
      "(A) Púrpura trombocitopênica idiopática; hemorragia intracraniana.",
      "(B) Lúpus eritematoso sistêmico juvenil; nefrite lúpica.",
      "(C) Vasculite por IgA; nefropatia por IgA.",
      "(D) Doença de Kawasaki; aneurisma de artéria coronária."
    ],
    "correctAnswer": 2,
    "explanation": "Púrpura palpável simétrica em membros inferiores e glúteos, artralgia e dor abdominal, com plaquetas normais: vasculite por IgA (púrpura de Henoch-Schönlein). A principal complicação de longo prazo é a nefrite (nefropatia por IgA), que exige acompanhamento com urina e pressão arterial por pelo menos 6 meses.",
    "commentary": "PTI (A): a púrpura não é palpável e há plaquetopenia.\n\nLES juvenil (B): não costuma ter púrpura palpável em membros inferiores como manifestação principal.\n\nKawasaki (D): febre prolongada, conjuntivite, alterações de mucosas e extremidades.",
    "reference": "SBP — Vasculite por IgA; EULAR/PRINTO/PRES criteria",
    "tags": [
      "vasculite por IgA",
      "púrpura de Henoch-Schönlein",
      "nefropatia por IgA"
    ]
  },
  {
    "id": "psugo2026-12",
    "topography": "11",
    "topic": "Doença de Kawasaki",
    "module": "Pediatria",
    "text": "Lactente, 10 meses de idade, apresenta febre há 6 dias, conjuntivite bilateral não purulenta, exantema polimórfico, alterações orais com lingua em framboesa e eritema de mãos e pés. Exames laboratoriais mostram leucocitose, anemia normocítica e plaquetose. O ecocardiograma realizado no 7º dia de doença é normal. Neste caso, qual deve ser a conduta imediata?",
    "options": [
      "(A) Conduta expectante.",
      "(B) Início de imunoglobulina intravenosa associada a ácido acetilsalicílico.",
      "(C) Início de corticoterapia isolada como primeira linha de tratamento.",
      "(D) Anticoagulação plena devido ao risco de trombose coronariana."
    ],
    "correctAnswer": 1,
    "explanation": "Lactente com febre há 6 dias e 4 critérios clínicos (conjuntivite, exantema, alterações orais e de extremidades): doença de Kawasaki. O tratamento é imunoglobulina intravenosa (2 g/kg) associada a ácido acetilsalicílico, idealmente nos primeiros 10 dias de doença, mesmo com ecocardiograma normal.",
    "commentary": "Conduta expectante (A): o tratamento precoce reduz o risco de aneurismas coronarianos.\n\nCorticoide isolado (C): pode ser associado em casos de alto risco, mas não substitui a imunoglobulina.\n\nAnticoagulação plena (D): indicada só em aneurismas gigantes.",
    "reference": "AHA Scientific Statement — Kawasaki Disease, 2017; SBP",
    "tags": [
      "doença de Kawasaki",
      "imunoglobulina intravenosa",
      "ácido acetilsalicílico"
    ]
  },
  {
    "id": "psugo2026-13",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Pediatria",
    "text": "Segundo o Ministério da Saúde, no Brasil, as causas externas de morbimortalidade em crianças e adolescentes de 1 a 19 anos incluem acidentes (lesões não intencionais) e violências intencionais. De acordo com dados do DATASUS apenas os acidentes foram responsáveis por 6.381 óbitos nessa faixa etária, sendo que cerca de 90% poderiam ter sido evitados. Considerando crianças de 1 a 4 anos, qual foi a principal causa de morte por acidentes evitáveis?",
    "options": [
      "(A) Quedas.",
      "(B) Afogamento.",
      "(C) Acidentes de trânsito.",
      "(D) Intoxicação."
    ],
    "correctAnswer": 1,
    "explanation": "Segundo os dados do Ministério da Saúde citados pela banca, o afogamento é a principal causa de morte acidental evitável em crianças de 1 a 4 anos, frequentemente em baldes, piscinas e reservatórios domésticos.",
    "commentary": "Quedas (A), trânsito (C) e intoxicação (D): são causas importantes, mas menos frequentes nessa faixa; o trânsito predomina em idades maiores.",
    "reference": "Ministério da Saúde — DATASUS/SIM; Criança Segura Brasil",
    "tags": [
      "acidentes na infância",
      "afogamento",
      "causas externas"
    ]
  },
  {
    "id": "psugo2026-14",
    "topography": "2.2",
    "topic": "Endocardite infecciosa",
    "module": "Pediatria",
    "text": "Lactente, 14 meses de idade, retorna ao pronto-socorro 48 horas após alta hospitalar. Esteve internado por 10 dias para tratamento de pneumonia, necessitando de oxigenoterapia por 72 horas e em uso de ampicilina por cateter venoso central. Atualmente apresenta febre (39°C), aspecto toxemiado, taquicardia (FC: 156 bpm), sopro sistólico 4+/6+, hepatomegalia (fígado 4 cm abaixo do RCD), saturação de O₂ 94% e ausculta pulmonar sem alterações. Além da radiografia de tórax, qual exame de imagem é fundamental para esclarecer a hipótese diagnóstica?",
    "options": [
      "(A) Eletrocardiograma.",
      "(B) Ressonância pulmonar.",
      "(C) Ecocardiograma.",
      "(D) Tomografia pulmonar."
    ],
    "correctAnswer": 2,
    "explanation": "Lactente com cateter venoso central recente, febre, aspecto toxemiado, sopro sistólico novo e hepatomegalia: suspeita de endocardite infecciosa. O ecocardiograma é o exame de imagem fundamental para identificar vegetações (junto com hemoculturas seriadas).",
    "commentary": "Eletrocardiograma (A): não identifica vegetações e não é exame de imagem.\n\nRessonância (B) e tomografia pulmonar (D): a ausculta pulmonar é normal e o quadro aponta para o coração.",
    "reference": "AHA — Infective Endocarditis in Childhood, 2015; Critérios de Duke modificados (ISCVID 2023)",
    "tags": [
      "endocardite infecciosa",
      "cateter venoso central",
      "ecocardiograma"
    ]
  },
  {
    "id": "psugo2026-15",
    "topography": "6.1",
    "topic": "Osteomielite",
    "module": "Pediatria",
    "text": "A Pseudomonas aeruginosa é uma bactéria causadora de infecções graves em pediatria, como exemplo, a osteomielite que se segue a um ferimento puntiforme nos pés quando o objeto perfurante atravessa um calçado emborrachado antes de penetrar no calcâneo. Qual das cefalosporinas possui a melhor cobertura para este patógeno?",
    "options": [
      "(A) Cefdinir.",
      "(B) Cefepime.",
      "(C) Ceftaroline.",
      "(D) Cefotaxime."
    ],
    "correctAnswer": 1,
    "explanation": "Entre as cefalosporinas listadas, a cefepima (4ª geração) tem atividade antipseudomonas, assim como a ceftazidima (3ª geração).",
    "commentary": "Cefdinir (A): cefalosporina oral de 3ª geração sem ação sobre Pseudomonas.\n\nCeftarolina (C): 5ª geração, ativa contra MRSA, sem ação confiável sobre Pseudomonas.\n\nCefotaxima (D): 3ª geração sem cobertura antipseudomonas.",
    "reference": "SBP — Osteomielite; Red Book (AAP), 2024",
    "tags": [
      "infecção por pseudomonas",
      "cefepima",
      "osteomielite"
    ]
  },
  {
    "id": "psugo2026-16",
    "topography": "11",
    "module": "Pediatria",
    "text": "Leia as informações a seguir. As doenças exantemáticas podem apresentar diagnósticos enigmáticos em pediatria. Entretanto, alguns achados clínicos podem ser patognomônicos ou sugestivos para elas. Com relação a estas doenças, associe os sinais ou achados clínicos (1, 2, 3, 4) apresentados na coluna I às doenças (a, b, c, d) apresentadas na coluna II.\n\nColuna I — sinais/achados clínicos:\n• 1. Sinal de Nagayama\n• 2. Sinal de Pastia\n• 3. Linha de Beau\n• 4. Onicomadese\n\nColuna II — doenças:\n• a. Doença mão-pé-boca\n• b. Doença de Kawasaki\n• c. Exantema súbito\n• d. Escarlatina\n\nDe acordo com as informações apresentadas, a associação entre sinal/achado com a doença correspondente é:",
    "options": [
      "(A) 1 com b; 2 com d; 3 com c; 4 com a.",
      "(B) 1 com b; 2 com a; 3 com c; 4 com d.",
      "(C) 1 com c; 2 com d; 3 com b; 4 com a.",
      "(D) 1 com c; 2 com d; 3 com a; 4 com b."
    ],
    "correctAnswer": 2,
    "explanation": "Sinal de Nagayama (pápulas vermelhas no palato mole e úvula) → exantema súbito. Sinal de Pastia (linhas petequiais nas dobras flexoras) → escarlatina. Linhas de Beau (sulcos transversais nas unhas) → doença de Kawasaki, na convalescença. Onicomadese (descolamento da unha) → doença mão-pé-boca, semanas depois.",
    "commentary": "Alternativas A, B e D: trocam pelo menos um dos pares. Linhas de Beau e onicomadese aparecem em ambas as doenças em fase tardia, mas a associação clássica é Beau–Kawasaki e onicomadese–mão-pé-boca.",
    "reference": "SBP — Doenças exantemáticas; Tratado de Pediatria SBP, 5ª ed.",
    "tags": [
      "doenças exantemáticas",
      "escarlatina",
      "exantema súbito",
      "doença de Kawasaki"
    ]
  },
  {
    "id": "psugo2026-17",
    "topography": "10",
    "module": "Pediatria",
    "text": "Os Stafilococcus aureus são agentes de doenças graves, principalmente em lactentes. O tratamento de infecções, entretanto, requer muitos dias de terapia endovenosa e, em alguns casos, a necessidade de um catéter venoso central. Qual dos novos antimicrobianos pode facilitar o uso terapêutico por permitir a administração de uma dose semanal no tratamento deste agente?",
    "options": [
      "(A) Linezolide.",
      "(B) Daptomicina.",
      "(C) Ceftaroline.",
      "(D) Dalbavancina."
    ],
    "correctAnswer": 3,
    "explanation": "A dalbavancina é um lipoglicopeptídeo de meia-vida muito longa, que permite dose única semanal (ou dose única/duas doses), ativa contra S. aureus inclusive resistente à meticilina; reduz a necessidade de acesso venoso prolongado.",
    "commentary": "Linezolida (A): dose a cada 8–12 h (há apresentação oral).\n\nDaptomicina (B): dose diária.\n\nCeftarolina (C): dose a cada 8–12 h.",
    "reference": "Red Book (AAP), 2024; IDSA MRSA Guidelines",
    "tags": [
      "infecção estafilocócica",
      "dalbavancina",
      "antimicrobianos"
    ]
  },
  {
    "id": "psugo2026-18",
    "topography": "3.2",
    "topic": "Ascite",
    "module": "Pediatria",
    "text": "Paciente, 12 anos de idade, emagrecido, procura a unidade pediátrica com queixa de aumento de volume abdominal, sugestiva de ascite (macicez móvel positiva). Realizado exames que evidenciou Gradiente Albumina Soro-Ascite (GASA) aumentado (> 1.1 gr/dL). Qual o provável diagnóstico do caso relatado?",
    "options": [
      "(A) Ascite quilosa.",
      "(B) Infarto intestinal.",
      "(C) Síndrome Budd-Chiari.",
      "(D) Peritonite tuberculosa."
    ],
    "correctAnswer": 2,
    "explanation": "GASA ≥ 1,1 g/dL indica ascite por hipertensão portal. Das opções, a síndrome de Budd-Chiari (obstrução da drenagem venosa hepática) é a que causa hipertensão portal.",
    "commentary": "Ascite quilosa (A), peritonite tuberculosa (D) e infarto intestinal (B): cursam com GASA < 1,1 g/dL (causas peritoneais ou não relacionadas à hipertensão portal).",
    "reference": "AASLD — Ascites Guidance, 2021; SBP",
    "tags": [
      "ascite",
      "GASA",
      "síndrome de Budd-Chiari",
      "hipertensão portal"
    ]
  },
  {
    "id": "psugo2026-19",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "Criança, sexo masculino, nove anos de idade é admitida para internação com quadro de dispneia e tosse. Foi feito o diagnóstico e tratamento de pneumonia. Ao exame, observa-se que o paciente apresenta estatura de 110 cm. Utilizando o gráfico de estatura para idade da caderneta da criança (passaporte da cidadania, MS, 2024) mostrado a seguir, qual é o diagnóstico de crescimento?",
    "options": [
      "(A) altura apontando para desnutrição grave.",
      "(B) altura adequada para idade.",
      "(C) baixa estatura para a idade.",
      "(D) muito baixa estatura para a idade."
    ],
    "correctAnswer": 3,
    "explanation": "No gráfico de estatura para idade (OMS) da Caderneta, aos 9 anos o escore z −3 fica em torno de 113 cm. Estatura de 110 cm está abaixo do escore z −3: muito baixa estatura para a idade.",
    "commentary": "Desnutrição grave (A): estatura para idade avalia crescimento linear, não desnutrição aguda (peso para estatura ou IMC).\n\nAdequada (B) e baixa estatura (C): baixa estatura corresponde a escore z entre −3 e −2.",
    "reference": "Ministério da Saúde — Caderneta da Criança, 2024; OMS — Curvas de crescimento",
    "tags": [
      "curva de crescimento",
      "baixa estatura",
      "escore z"
    ],
    "image": "/images/psugo2026-19.webp"
  },
  {
    "id": "psugo2026-20",
    "topography": "10",
    "topic": "Dengue",
    "module": "Pediatria",
    "text": "Criança, 8 anos de idade, previamente hígida, apresenta febre alta há 3 dias, cefaleia, exantema, dor abdominal intensa e contínua. No exame físico, encontra-se em bom estado geral, hidratada, com pressão arterial normal, mas com prova do laço positiva. Hemograma revela: hematócrito 42% (valor basal conhecido: 35%), plaquetas 110.000/mm³, leucocitos 3.500/mm³. De acordo com o relato do caso clínico e, segundo as recomendações do Ministério da Saúde para o manejo de dengue, qual é o diagnóstico e a conduta indicados para esta criança?",
    "options": [
      "(A) Dengue grupo D, pois trombocitopenia isolada já caracteriza esse diagnóstico pelo potencial de causar hemorragia com indicação de internação em UTI.",
      "(B) Dengue grupo C, extravasamento plasmático devido ao aumento de 20% do hematócrito, plaquetopenia e dor abdominal indicando a necessidade de internação hospitalar.",
      "(C) Dengue grupo B, o tratamento de escolha em crianças é o uso precoce de paracetamol para controle da febre e prevenção de complicações.",
      "(D) Dengue grupo A, a prova do laço positiva tem baixa relevância diagnóstica e, isoladamente, é suficiente para confirmar este caso, não sendo necessariamente sinal de sangramento; sem necessidade de internação."
    ],
    "correctAnswer": 1,
    "explanation": "Dengue com dor abdominal intensa e contínua (sinal de alarme) e aumento de 20% do hematócrito (35 → 42%): grupo C. A conduta é internação, hidratação venosa (10 mL/kg na primeira hora, com reavaliação) e monitorização.",
    "commentary": "Grupo D (A): exige choque, sangramento grave ou disfunção de órgão; plaquetopenia isolada não define.\n\nGrupo B com paracetamol para prevenir complicações (C): há sinal de alarme; antitérmico não previne complicações.\n\nGrupo A (D): a prova do laço positiva classificaria pelo menos como B, e aqui há sinal de alarme.",
    "reference": "Ministério da Saúde — Dengue: diagnóstico e manejo clínico, adulto e criança, 6ª ed., 2024",
    "tags": [
      "dengue",
      "sinais de alarme",
      "hemoconcentração"
    ]
  },
  {
    "id": "psugo2026-21",
    "topography": "5.1",
    "topic": "Mioma uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Durante investigação de sangramento uterino anormal em paciente de 42 anos de idade, a ultrassonografia transvaginal com histerossalpingografia revelou nódulo miomatoso de 3,8 cm, localizado predominantemente na cavidade uterina, mas com aproximadamente 40% do diâmetro em contato com o miométrio. Segundo a classificação da FIGO (2011/2018) para leiomiomas, este achado corresponde ao",
    "options": [
      "(A) tipo 0-Mioma totalmente intracavitário, pediculado.",
      "(B) tipo 1 - Mioma submucoso com menos de 50% intramural.",
      "(C) tipo 2 - Mioma submucoso com 50% ou mais intramural.",
      "(D) tipo 3-Mioma intramural sem deformar a cavidade endometrial."
    ],
    "correctAnswer": 1,
    "explanation": "Na classificação FIGO dos miomas, o tipo 1 é submucoso com menos de 50% de componente intramural; o mioma descrito tem cerca de 40% do diâmetro em contato com o miométrio, portanto tipo 1.",
    "commentary": "Tipo 0 (A): totalmente intracavitário, pediculado.\n\nTipo 2 (C): 50% ou mais intramural.\n\nTipo 3 (D): intramural que toca o endométrio sem componente intracavitário.",
    "reference": "FIGO PALM-COEIN, 2011/2018; FEBRASGO — Miomatose uterina",
    "tags": [
      "miomatose uterina",
      "classificação FIGO",
      "sangramento uterino anormal"
    ]
  },
  {
    "id": "psugo2026-22",
    "topography": "5.1",
    "topic": "Infertilidade",
    "module": "Ginecologia e Obstetrícia",
    "text": "Casal procura atendimento após 18 meses de tentativa de gestação sem sucesso. Mulher, 31 anos de idade, ciclos menstruais regulares de 28 dias, sem antecedentes de infecções pélvicas ou cirurgias. Homem, 34 anos de idade, sem comorbidades, sem uso de medicamentos ou drogas ilícitas. Exame ginecológico da paciente normal. Considerando a investigação inicial do casal infértil, qual procedimento deve ser adotado?",
    "options": [
      "(A) Solicitar espermograma apenas após a exclusão de causas femininas de infertilidade, visto que a investigação deve priorizar inicialmente a mulher.",
      "(B) Realizar a histerossalpingografia, é exame de primeira linha para investigação da cavidade uterina e tubas, e deve ser realizada antes mesmo da dosagem hormonal básica.",
      "(C) Avaliar a ovulação por meio da dosagem de progesterona sérica na fase lútea, preferencialmente em torno do 21º dia do ciclo.",
      "(D) Solicitar a dosagem de FSH e estradiol no 21º dia do ciclo menstrual para avaliação da reserva ovariana."
    ],
    "correctAnswer": 2,
    "explanation": "Na investigação básica do casal infértil, avalia-se a ovulação pela progesterona sérica na fase lútea média (cerca do 21º dia em ciclo de 28 dias); valor > 3 ng/mL indica ovulação. A investigação é simultânea no casal.",
    "commentary": "Espermograma só depois (A): o fator masculino responde por cerca de metade dos casos; o espermograma é pedido logo no início.\n\nHSG antes da dosagem hormonal (B): faz parte da avaliação tubária, mas não precisa preceder a avaliação hormonal.\n\nFSH e estradiol no 21º dia (D): a reserva ovariana é avaliada no início da fase folicular (2º–5º dia) ou pelo AMH.",
    "reference": "FEBRASGO — Investigação do casal infértil; ASRM Committee Opinion, 2015",
    "tags": [
      "infertilidade",
      "progesterona",
      "ovulação"
    ]
  },
  {
    "id": "psugo2026-23",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, 29 anos de idade, G1P1, procura atendimento para iniciar método contraceptivo. Relata intolerância a hormônios, com história prévia de trombose venosa profunda aos 25 anos. Deseja um método eficaz, reversível e de longa duração. Exame físico normal, exames laboratoriais dentro da normalidade. Nega alergias conhecidas. Sobre os métodos contraceptivos não hormonais, o profissional deve esclarecer à paciente que",
    "options": [
      "(A) o DIU de cobre, apesar de altamente eficaz, está contraindicado em nulíparas devido ao risco aumentado de perfuração uterina e infertilidade futura.",
      "(B) a taxa de falha dos métodos de barreira, como preservativo masculino, é menor que a do DIU de cobre, sendo por isso mais recomendados em pacientes com contraindicação a hormônios.",
      "(C) a laqueadura tubária é um método definitivo, e pode ser revertida em situações especiais, com altas taxas de sucesso, sem necessidade de aconselhamento prévio sobre irreversibilidade.",
      "(D) o DIU de cobre pode aumentar o fluxo menstrual e a dismenorreia, mas não apresenta restrição quanto ao histórico de trombose e é considerado altamente eficaz e seguro em mulheres jovens."
    ],
    "correctAnswer": 3,
    "explanation": "Para mulher com antecedente de trombose e intolerância a hormônios, o DIU de cobre é método LARC altamente eficaz, reversível e sem restrição pelo histórico trombótico (critério 1 da OMS). Seus principais efeitos adversos são aumento do fluxo menstrual e da dismenorreia.",
    "commentary": "Contraindicado em nulíparas (A): pode ser usado em nulíparas (categoria 2 da OMS só pela idade < 20 anos).\n\nPreservativo com menor falha (B): a falha do preservativo no uso típico é muito maior que a do DIU.\n\nLaqueadura sem aconselhamento (C): é considerada definitiva; a reversão tem sucesso limitado, e a lei exige aconselhamento.",
    "reference": "OMS — Critérios médicos de elegibilidade para uso de métodos anticoncepcionais, 5ª ed.; FEBRASGO",
    "tags": [
      "DIU de cobre",
      "contracepção",
      "trombose venosa profunda"
    ]
  },
  {
    "id": "psugo2026-24",
    "topography": "5.1",
    "topic": "Doença inflamatória pélvica",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, 23 anos de idade, previamente hígida, apresenta dor pélvica difusa há 3 dias, associada a corrimento purulento e febre de 38,5 °C. Ao exame físico: dor à palpação hipogástrica, dor à mobilização do colo uterino e à palpação anexial bilateral. Exame laboratorial revela leucocitose e PCR elevada. Teste de gravidez negativo. Com base nos relatos deste caso, sabe-se que",
    "options": [
      "(A) o diagnóstico definitivo depende de laparoscopia, sendo este exame sempre necessário para iniciar antibioticoterapia.",
      "(B) o tratamento ambulatorial deve incluir cobertura obrigatória para Chlamydia trachomatis, Neisseria gonor-rhoeae e anaeróbios, geralmente com ceftriaxona, doxiciclina e metronidazol.",
      "(C) a hospitalização está indicada apenas em casos de falha terapêutica após 72h de tratamento ambulatorial.",
      "(D) a principal complicação a longo prazo da DIP é a síndrome de Asherman, decorrente de fibrose intrauterina pós-infecção."
    ],
    "correctAnswer": 1,
    "explanation": "Dor pélvica com dor à mobilização do colo e à palpação anexial, corrimento purulento e febre: doença inflamatória pélvica. O esquema ambulatorial cobre gonococo, clamídia e anaeróbios: ceftriaxona 500 mg IM dose única + doxiciclina 100 mg 12/12 h por 14 dias + metronidazol 500 mg 12/12 h por 14 dias.",
    "commentary": "Laparoscopia obrigatória (A): o diagnóstico é clínico; a laparoscopia é reservada a dúvidas ou falha terapêutica.\n\nInternação só após falha (C): também se interna em caso de abscesso tubo-ovariano, gestação, doença grave, intolerância oral ou dúvida diagnóstica.\n\nSíndrome de Asherman (D): as complicações tardias são infertilidade tubária, gravidez ectópica e dor pélvica crônica.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST, 2022",
    "tags": [
      "doença inflamatória pélvica",
      "IST",
      "ceftriaxona"
    ]
  },
  {
    "id": "psugo2026-25",
    "topography": "10",
    "topic": "Infecções sexualmente transmissíveis",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, 27 anos de idade, procura atendimento por apresentar úlcera genital única, dolorosa, de bordas irregulares e fundo purulento, associada a linfonodomegalia inguinal unilateral dolorosa e flutuante. Refere início dos sintomas há 7 dias. Com base nesse relato, o quadro desta paciente é",
    "options": [
      "(A) compatível com sífilis primária, cujo diagnóstico deve ser confirmado pelo VDRL reagente e tratamento deve ser feito com penicilina benzatina.",
      "(B) típico de linfogranuloma venéreo, causado pelo Treponema pallidum, com necessidade de tratamento com ceftriaxona intramuscular.",
      "(C) característico de herpes genital, que cursa com lesões múltiplas vesiculosas, e deve ser tratado com penicilina procaína.",
      "(D) provavelmente de cancro mole, cujo agente é Haemophilus ducreyi, e o tratamento pode ser feito com azitromicina em dose única oral."
    ],
    "correctAnswer": 3,
    "explanation": "Úlcera genital única, dolorosa, de bordas irregulares e fundo purulento, com bubão inguinal doloroso e flutuante: cancro mole (Haemophilus ducreyi). Pode ser tratado com azitromicina 1 g VO em dose única (ou ceftriaxona IM).",
    "commentary": "Sífilis primária (A): o cancro duro é indolor, de bordas endurecidas e fundo limpo.\n\nLinfogranuloma venéreo (B): é causado por Chlamydia trachomatis L1–L3, não por Treponema.\n\nHerpes (C): vesículas múltiplas e dolorosas, tratado com aciclovir, não com penicilina.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST, 2022",
    "tags": [
      "cancro mole",
      "úlcera genital",
      "IST"
    ]
  },
  {
    "id": "psugo2026-26",
    "topography": "5.1",
    "topic": "Câncer de ovário",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, 32 anos de idade, nuligesta, apresenta dor pélvica intermitente há 3 meses. Ao exame físico, nota-se massa pélvica móvel, de limites bem definidos. A ultrassonografia transvaginal evidencia imagem ovariana unilateral, de aspecto cístico, com conteúdo hiperecogênico e sombra acústica posterior. Com base nesse quadro, o diagnóstico provável é:",
    "options": [
      "(A) Cistoadenoma seroso, caracterizado por conteúdo anecogênico e paredes finas, sem áreas sólidas.",
      "(B) Teratoma cístico maduro (dermoide), com possível complicação de torção ovariana.",
      "(C) Cistoadenoma mucinoso, que geralmente apresenta imagem cística multiloculada e conteúdo homogêneo.",
      "(D) Fibroma ovariano, caracterizado por hipovascularização e associação frequente com ascite e derrame pleural (síndrome de Meigs)."
    ],
    "correctAnswer": 1,
    "explanation": "Massa ovariana cística unilateral em mulher jovem, com conteúdo hiperecogênico e sombra acústica posterior (gordura, cabelo, calcificações): teratoma cístico maduro (cisto dermoide). Sua complicação mais comum é a torção ovariana.",
    "commentary": "Cistoadenoma seroso (A) e mucinoso (C): não têm sombra acústica posterior; o mucinoso costuma ser grande e multiloculado.\n\nFibroma (D): é tumor sólido, não cístico.",
    "reference": "FEBRASGO — Tumores anexiais; IOTA Simple Rules",
    "tags": [
      "teratoma cístico maduro",
      "massa anexial",
      "torção ovariana"
    ]
  },
  {
    "id": "psugo2026-27",
    "topography": "5.1",
    "topic": "Vaginose bacteriana",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, 30 anos de idade, apresenta queixa de odor vaginal desagradável após a menstruação e após o coito. Ao exame especular observa-se corrimento bolhoso de cor perolada, com paredes vaginais íntegras. À adição de hidróxido de potássio a 10% a este corrimento percebe-se odor fétido semelhante a peixe podre. Este corrimento é compatível com:",
    "options": [
      "(A) candidíase vaginal.",
      "(B) vaginose bacteriana.",
      "(C) gonorréia.",
      "(D) tricomoníase."
    ],
    "correctAnswer": 1,
    "explanation": "Odor de peixe após o coito e a menstruação (o pH alcalino libera aminas), corrimento acinzentado/perolado bolhoso e teste das aminas (KOH 10%) positivo: vaginose bacteriana.",
    "commentary": "Candidíase (A): corrimento grumoso, prurido e hiperemia, sem odor.\n\nGonorreia (C): causa principalmente cervicite, com secreção endocervical.\n\nTricomoníase (D): corrimento amarelo-esverdeado bolhoso com colpite (colo em framboesa); o teste das aminas pode ser positivo, mas o quadro descrito, sem inflamação, é de vaginose.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST, 2022; FEBRASGO",
    "tags": [
      "vaginose bacteriana",
      "corrimento vaginal",
      "teste das aminas"
    ]
  },
  {
    "id": "psugo2026-28",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 36 anos de idade, G2P2, apresenta citologia oncótica com lesão intraepitelial escamosa de alto grau (HSIL). A colposcopia revelou zona de transformação totalmente visível com epitélio acetobranco espesso, mosaico grosseiro e vasos atípicos. Biópsia dirigida confirmou carcinoma in situ (NIC III). Com base nas recomendações atuais para o manejo do câncer do colo uterino, sabe-se que",
    "options": [
      "(A) a histerectomia total é obrigatória em todos os casos de carcinoma in situ, independentemente do desejo reprodutivo da paciente.",
      "(B) a presença de zona de transformação totalmente visível e biópsia positiva dispensa a necessidade de colposcopia de controle após o tratamento.",
      "(C) o rastreamento do câncer do colo uterino deve iniciar-se aos 18 anos em mulheres sexualmente ativas e ser anual até os 64 anos.",
      "(D) o tratamento de escolha é conização diagnóstica e terapêutica, com margens livres, especialmente em mulheres que desejam manter a fertilidade."
    ],
    "correctAnswer": 3,
    "explanation": "NIC III (carcinoma in situ) com zona de transformação visível: o tratamento é a exérese da zona de transformação (EZT/conização), que é diagnóstica e terapêutica e preserva a fertilidade, buscando margens livres.",
    "commentary": "Histerectomia obrigatória (A): não é o tratamento padrão da NIC III.\n\nDispensar controle (B): o seguimento pós-tratamento com citologia (e colposcopia) é obrigatório.\n\nRastreio aos 18 anos anual (C): no Brasil, o rastreio citológico vai de 25 a 64 anos, a cada 3 anos após dois exames anuais normais (com DNA-HPV, a cada 5 anos).",
    "reference": "INCA — Diretrizes brasileiras para o rastreamento do câncer do colo do útero, 2016; Ministério da Saúde — Diretrizes com DNA-HPV, 2025",
    "tags": [
      "NIC III",
      "conização",
      "câncer do colo do útero"
    ]
  },
  {
    "id": "psugo2026-29",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante, 24 anos de idade, G1P0, em trabalho de parto de evolução espontânea, encontra-se em fase ativa com dilatação cervical de 5 cm. O partograma mostra que a curva de dilatação cruzou a linha de alerta em direção à linha de ação. A dinâmica uterina é de 2 contrações em 10 minutos, e a ausculta fetal está dentro da normalidade. Considerando o caso clínico relatado e, com base nas recomendações da OMS para o uso do partograma, sabe-se que:",
    "options": [
      "(A) a linha de alerta representa o limite máximo aceitável de dilatação, devendo-se indicar imediatamente cesariana quando ultrapassada.",
      "(B) a presença de dinâmica uterina hipossistólica (menos de 3 contrações em 10 minutos) não influencia a interpretação do partograma, pois este avalia apenas a dilatação cervical.",
      "(C) o cruzamento da linha de alerta indica falha de progressão obrigatória, sendo necessário administrar ocitocina imediatamente, independentemente da dinâmica uterina.",
      "(D) a linha de ação situa-se 4 horas à direita da linha de alerta, e seu cruzamento indica necessidade de intervenção ativa, como avaliação para cesariana ou uso de ocitocina."
    ],
    "correctAnswer": 3,
    "explanation": "No partograma da OMS, a linha de alerta parte do início da fase ativa (1 cm/h) e a linha de ação fica 4 horas à direita dela. Cruzar a linha de alerta pede atenção; cruzar a linha de ação indica intervenção (amniotomia, ocitocina ou avaliação para cesárea). Aqui há hipossistolia (2 contrações/10 min), que justifica correção com ocitocina.",
    "commentary": "Cesárea ao cruzar a linha de alerta (A): a linha de alerta não indica cesárea.\n\nDinâmica não influencia (B): a dinâmica uterina faz parte do partograma e orienta a conduta.\n\nOcitocina imediata independentemente da dinâmica (C): cruzar a linha de alerta não é falha de progressão.",
    "reference": "OMS — Partograma; Ministério da Saúde — Diretrizes nacionais de assistência ao parto normal, 2017",
    "tags": [
      "partograma",
      "linha de ação",
      "trabalho de parto"
    ]
  },
  {
    "id": "psugo2026-30",
    "topography": "5.2",
    "topic": "Abortamento",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante, 10 semanas de gestação, G2P0A1, comparece ao pronto atendimento com queixa de sangramento vaginal moderado e cólica pélvica. Ao exame: colo uterino entreaberto, sangramento ativo, restos ovulares visíveis no orifício cervical. Ultrassonografia mostra conteúdo intrauterino irregular, sem batimentos cardíacos fetais, com espessamento endometrial. De acordo com o relato deste caso clínico, o quadro é de abortamento",
    "options": [
      "(A) inevitável, caracterizado por sangramento e dilatação cervical, mas sem eliminação de restos ovulares.",
      "(B) completo, confirmado pela ausência de restos intrauterinos à ultrassonografia.",
      "(C) em curso (incompleto), e a conduta pode incluir aspiração manual intrauterina (AMIU) ou curetagem uterina, conforme condições clínicas.",
      "(D) retido, caracterizado por ausência de sangramento e colo uterino fechado, com morte embrionária confirmada ao ultrassom."
    ],
    "correctAnswer": 2,
    "explanation": "Sangramento com colo entreaberto, restos ovulares no orifício cervical e conteúdo intrauterino irregular: abortamento incompleto (em curso). Com 10 semanas, o esvaziamento pode ser feito por AMIU (preferencial até 12 semanas), curetagem ou misoprostol, conforme o caso.",
    "commentary": "Inevitável sem eliminação de restos (A): aqui já há restos no colo.\n\nCompleto (B): haveria útero vazio e colo fechado.\n\nRetido (D): sem sangramento e com colo fechado.",
    "reference": "Ministério da Saúde — Atenção humanizada ao abortamento, 2011; FEBRASGO",
    "tags": [
      "abortamento incompleto",
      "AMIU",
      "sangramento na gestação"
    ]
  },
  {
    "id": "psugo2026-31",
    "topography": "5.2",
    "topic": "Abortamento",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante, 11 semanas de gestação, G1P0, apresenta vômitos persistentes há 3 semanas, incapacidade de manter dieta oral, perda de 6% do peso corporal pré-gestacional e sinais de desidratação. Exame físico: PA 90/60 mmHg, taquicardia 112 bpm, mucosas secas. Exames laboratoriais: hipocalemia, aumento discreto de transaminases e cetonuria positiva. Com base no quadro clínico apresentado, sabe-se que",
    "options": [
      "(A) A condição está associada a níveis elevados de gonadotrofina coriônica (hCG), sendo mais frequente em gestações múltiplas e mola hidatiforme.",
      "(B) o diagnóstico exige a presença de vômitos intensos no 1º trimestre, associados a hipertensão e proteinúria, refletindo maior gravidade da doença.",
      "(C) o tratamento de primeira linha deve incluir hidratação venosa, restrição hídrica e antibioticoterapia profilática.",
      "(D) o uso de antieméticos está contraindicado, sendo a conduta apenas de suporte até a melhora espontâea do quadro."
    ],
    "correctAnswer": 0,
    "explanation": "Vômitos persistentes no 1º trimestre com perda de peso > 5%, desidratação, cetonúria e distúrbios eletrolíticos: hiperêmese gravídica. Está associada a níveis altos de hCG, sendo mais frequente em gestação múltipla e mola hidatiforme.",
    "commentary": "Hipertensão e proteinúria (B): fazem parte da pré-eclâmpsia, não da hiperêmese.\n\nRestrição hídrica e antibiótico (C): o tratamento é hidratação venosa, reposição de eletrólitos e tiamina, e antieméticos.\n\nAntieméticos contraindicados (D): são parte do tratamento (ondansetrona, metoclopramida, dimenidrinato).",
    "reference": "FEBRASGO — Hiperêmese gravídica; RCOG Green-top Guideline 69",
    "tags": [
      "hiperêmese gravídica",
      "hCG",
      "primeiro trimestre"
    ]
  },
  {
    "id": "psugo2026-32",
    "topography": "5.2",
    "topic": "Placenta prévia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante, 30 semanas de gestação, 32 anos de idade, G3P2, procura pronto atendimento por episódio súbito de sangramento vaginal vermelho vivo, indolor, de moderada intensidade. Nega dor abdominal ou contrações. Exame físico: PA 110/70 mmHg, FC 96 bpm, altura uterina 29 cm, BCF presente e regular. Toque vaginal não realizado. Ultrassonografia obstétrica mostra placenta inserida no segmento inferior, recobrindo parcialmente o orifício cervical interno. Com base no quadro clínico apresentado, sabe-se que",
    "options": [
      "(A) o toque vaginal deve ser realizado com cuidado para confirmar a origem do sangramento e avaliar a dilatação cervical.",
      "(B) a placenta prévia geralmente cursa com dor abdominal intensa e hipertonia uterina, diferindo do descolamento prematuro de placenta.",
      "(C) o diagnóstico é confirmado, preferencialmente, por ultrassonografia transvaginal, que é segura e mais acurada do que a via abdominal.",
      "(D) o tratamento definitivo da placenta prévia é o parto cesáreo, devendo ser realizado imediatamente após o primeiro episódio de sangramento, independentemente da idade gestacional."
    ],
    "correctAnswer": 2,
    "explanation": "Sangramento vermelho vivo, indolor, de repetição no 3º trimestre, com placenta recobrindo o orifício interno: placenta prévia. O diagnóstico é confirmado preferencialmente por ultrassonografia transvaginal, segura e mais acurada que a abdominal.",
    "commentary": "Toque vaginal (A): é contraindicado até excluir placenta prévia.\n\nDor e hipertonia (B): são características do descolamento prematuro de placenta.\n\nCesárea imediata no primeiro sangramento (D): com 30 semanas e estabilidade, a conduta é expectante (corticoide, internação); a cesárea é programada por volta de 36–37 semanas.",
    "reference": "FEBRASGO — Placenta prévia; RCOG Green-top Guideline 27a",
    "tags": [
      "placenta prévia",
      "sangramento no terceiro trimestre",
      "ultrassonografia transvaginal"
    ]
  },
  {
    "id": "psugo2026-33",
    "topography": "5.2",
    "topic": "Assistência ao parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante, 38 anos de idade, G3P2, com antecedente de cesariana segmentar transversal há 3 anos, em trabalho de parto com 39 semanas, apresenta súbita dor abdominal intensa, sangramento vaginal discreto e perda da contratilidade uterina. Ao exame: abdome doloroso difusamente, palpação fácil de partes fetais, BCF inaudível. PA = 80/50 mmHg, FC = 128 bpm. Com base no quadro clínico apresentado, sabe-se que",
    "options": [
      "(A) o principal fator de risco é cicatriz uterina prévia, especialmente cesariana clássica ou longitudinal.",
      "(B) a rotura uterina completa pode ser manejada clinicamente com ocitocina e analgesia, se a paciente estiver hemodinamicamente estável.",
      "(C) o diagnóstico definitivo exige ultrassonografia transabdominal, devido a insensibilidade do exame clínico.",
      "(D) o tratamento de escolha é expectante até estabilização espontânea, pois a maioria das pacientes evolui bem com suporte clínico."
    ],
    "correctAnswer": 0,
    "explanation": "Dor súbita intensa, parada das contrações, partes fetais facilmente palpáveis, BCF ausente e choque em paciente com cesárea anterior: rotura uterina. O principal fator de risco é a cicatriz uterina, sobretudo de incisão clássica (longitudinal corporal).",
    "commentary": "Manejo clínico com ocitocina (B) e expectante (D): a rotura uterina é emergência cirúrgica (laparotomia).\n\nUltrassonografia obrigatória (C): o diagnóstico é clínico, e não se deve atrasar a cirurgia.",
    "reference": "FEBRASGO — Rotura uterina; Zugaib Obstetrícia",
    "tags": [
      "rotura uterina",
      "cesárea anterior",
      "emergência obstétrica"
    ]
  },
  {
    "id": "psugo2026-34",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante, 39 semanas de gestação, em trabalho de parto, encontra-se em fase ativa. Durante a cardiotocografia, observa-se bradicardia fetal sustentada (FCF = 90 bpm) há mais de 10 minutos, não responsiva a medidas iniciais como mudança de decúbito materno, oxigênio e suspensão de ocitocina. Ao exame vaginal, colo dilatado em 6 cm, bolsa íntegra, apresentação cefálica alta. Com base no quadro clínico apresentado, tem-se que",
    "options": [
      "(A) a conduta adequada é manter a gestação sob observação, já que a dilatação cervical ainda é insuficiente para parto vaginal e não há indicação de intervenção imediata.",
      "(B) o diagnóstico de sofrimento fetal agudo só pode ser confirmado por pH de sangue de couro cabeludo < 7,20, sendo este exame obrigatório antes de qualquer conduta.",
      "(C) o sofrimento fetal agudo cursa tipicamente com taquicardia fetal isolada (> 160 bpm), sendo a bradicardia sustentada um achado inespecífico.",
      "(D) a bradicardia fetal prolongada é sinal clássico de sofrimento fetal agudo e, diante da falha das medidas iniciais, indica resolução imediata da gestação."
    ],
    "correctAnswer": 3,
    "explanation": "Bradicardia fetal sustentada (90 bpm por mais de 10 minutos), sem resposta às medidas de reanimação intraútero, é padrão categoria III e indica resolução imediata da gestação — com 6 cm e apresentação alta, por cesárea.",
    "commentary": "Manter a observação (A): a bradicardia prolongada não responsiva exige intervenção.\n\npH de couro cabeludo obrigatório (B): não é exigido e atrasaria a conduta.\n\nTaquicardia isolada (C): a bradicardia sustentada é o sinal mais grave.",
    "reference": "FEBRASGO — Avaliação fetal intraparto; ACOG Practice Bulletin 106",
    "tags": [
      "sofrimento fetal agudo",
      "bradicardia fetal",
      "cardiotocografia"
    ]
  },
  {
    "id": "psugo2026-35",
    "topography": "5.2",
    "topic": "Isoimunização Rh",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante, 28 anos de idade, G2P1, com antecedente de recém-nascido que necessitou de exsanguineotrans-fusão por anemia hemolítica grave, realiza pré-natal atual com tipagem sanguínea materna O Rh negativo e parceiro O Rh positivo. O Coombs indireto realizado no início da gestação apresentou título de 1:64. Ultrassonografia obstétrica de 28 semanas revela sinais de ascite fetal discreta. Com base nessa história, sabe-se que",
    "options": [
      "(A) a profilaxia com imunoglobulina anti-D está indicada nesta gestante, uma vez que apresenta alto risco de aloimunização.",
      "(B) o título crítico do Coombs indireto geralmente é considerado ≥ 1:16, e sua elevação indica necessidade de monitorização da vitalidade fetal por doppler da artéria cerebral média.",
      "(C) a ascite fetal é sinal precoce e leve da doença, sem risco imediato, sendo indicada apenas vigilância ultrassonográfica mensal.",
      "(D) a conduta diante de hidropsia fetal secundária à isoimunização é o parto imediato, independentemente da idade gestacional."
    ],
    "correctAnswer": 1,
    "explanation": "Gestante já aloimunizada (Coombs indireto 1:64, filho anterior com exsanguineotransfusão): o título crítico costuma ser ≥ 1:16. Acima dele, faz-se a vigilância da anemia fetal pelo Doppler da artéria cerebral média (pico de velocidade sistólica), que orienta a cordocentese e a transfusão intrauterina.",
    "commentary": "Imunoglobulina anti-D (A): só serve para prevenir a sensibilização; não tem papel em gestante já aloimunizada.\n\nAscite como sinal leve (C): é sinal de hidropisia e anemia fetal grave.\n\nParto imediato (D): na hidropisia longe do termo, a conduta é transfusão intrauterina.",
    "reference": "FEBRASGO — Aloimunização Rh; Ministério da Saúde — Gestação de alto risco, 2022",
    "tags": [
      "aloimunização Rh",
      "doppler da artéria cerebral média",
      "anemia fetal"
    ]
  },
  {
    "id": "psugo2026-36",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 35 anos de idade, assintomática, em rastreamento mamográfico, apresenta mama densa, sem lesões suspeitas. Durante a consulta, pergunta ao médico sobre a anatomia normal da mama e sua correlação com exames de imagem. Com base na anatomia mamária, e para responder ao questionamento da paciente, o profissional relata que",
    "options": [
      "(A) a drenagem linfática da mama é predominantemente para os linfonodos supraclaviculares e paraesternais, sendo rara a drenagem axilar.",
      "(B) a unidade ductolobular terminal (UDLT) é a principal estrutura funcional da mama e o local mais comum de origem dos carcinomas mamários.",
      "(C) o ligamento de Cooper é uma estrutura vascular responsável pela irrigação da mama, formada por ramos da artéria torácica interna.",
      "(D) cada mama possui, em média, 5 a 7 ductos principais, que convergem para o mamilo, responsáveis pela drenagem do parênquima glandular."
    ],
    "correctAnswer": 1,
    "explanation": "A unidade ductolobular terminal (UDLT) é a unidade funcional da mama e o local de origem da maioria dos carcinomas (ductais e lobulares).",
    "commentary": "Drenagem para supraclaviculares (A): cerca de 75% da linfa vai para a axila.\n\nLigamento de Cooper vascular (C): são feixes de tecido conjuntivo que sustentam a mama.\n\n5 a 7 ductos (D): a mama tem cerca de 15 a 20 lobos e ductos principais (estudos recentes mostram menos orifícios funcionais, mas a resposta clássica não é 5–7).",
    "reference": "Bland & Copeland — The Breast; FEBRASGO — Mastologia",
    "tags": [
      "anatomia da mama",
      "unidade ductolobular terminal",
      "câncer de mama"
    ]
  },
  {
    "id": "psugo2026-37",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 58 anos de idade, menopausa aos 55 anos menarca aos 10 anos, nulípara, com história familiar de câncer de mama em irmã aos 42 anos. Relata uso de terapia de reposição hormonal combinada por 7 anos após menopausa. Exame físico atual sem alterações. Considerando os fatores de risco para câncer de mama, sabe-se que",
    "options": [
      "(A) menarca precoce, menopausa tardia, nuliparidade e uso prolongado de terapia hormonal estão associados a maior exposição estrogênica cumulativa, elevando o risco de câncer de mama.",
      "(B) A história familiar de câncer de mama em parente de primeiro grau é sem relevância clínica, a não ser que o diagnóstico tenha ocorrido após os 60 anos.",
      "(C) A nuliparidade reduz o risco de câncer de mama por evitar o estresse proliferativo da lactação nos ductos mamários.",
      "(D) A terapia de reposição hormonal isolada com estrogênio é a que mais aumenta o risco de câncer de mama, sendo maior que o da terapia combinada estrogênio-progestagênio."
    ],
    "correctAnswer": 0,
    "explanation": "Menarca precoce, menopausa tardia, nuliparidade e terapia hormonal combinada prolongada aumentam a exposição estrogênica cumulativa e o risco de câncer de mama.",
    "commentary": "História familiar irrelevante (B): câncer de mama em parente de 1º grau aumenta o risco, sobretudo se diagnosticado antes da menopausa.\n\nNuliparidade protetora (C): a nuliparidade aumenta o risco; a gestação e a lactação são protetoras.\n\nEstrogênio isolado com mais risco (D): o maior risco é com a terapia combinada estrogênio + progestagênio.",
    "reference": "INCA — Câncer de mama: fatores de risco; WHI Study",
    "tags": [
      "câncer de mama",
      "fatores de risco",
      "terapia hormonal"
    ]
  },
  {
    "id": "psugo2026-38",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 55 anos de idade, apresenta nódulo endurecido em mama esquerda, medindo 2,3 cm, sem linfonodos palpáveis. Biópsia mostra neoplasia maligna de mama. O patologista descreve carcinoma invasivo com padrão mais comum de crescimento, mas ressalta que existem outros subtipos histológicos menos frequentes, com prognósticos diferentes, a saber:",
    "options": [
      "(A) O carcinoma mucinoso e o carcinoma medular são variantes de mau prognóstico, associados a elevada taxa de metástases à distância.",
      "(B) O carcinoma lobular invasivo é o subtipo mais comum e geralmente apresenta microcalcificações evidentes à mamografia, sendo facilmente diagnosticado.",
      "(C) O carcinoma tubular, apesar de raro, possui comportamento biológico agressivo e prognóstico pior que o carcinoma ductal invasivo.",
      "(D) O carcinoma ductal invasivo (não especial) é o subtipo mais frequente, correspondendo a aproximadamente 70-80% dos casos de câncer de mama."
    ],
    "correctAnswer": 3,
    "explanation": "O carcinoma invasivo de tipo não especial (ductal invasivo) é o subtipo histológico mais comum, correspondendo a cerca de 70–80% dos casos.",
    "commentary": "Mucinoso e medular de mau prognóstico (A): o mucinoso puro tem bom prognóstico; o medular clássico também tem prognóstico relativamente bom.\n\nLobular mais comum (B): corresponde a cerca de 10–15%, e caracteristicamente não forma microcalcificações, sendo de difícil diagnóstico.\n\nTubular agressivo (C): é subtipo de excelente prognóstico.",
    "reference": "OMS — Classification of Tumours: Breast Tumours, 5ª ed.; INCA",
    "tags": [
      "câncer de mama",
      "tipos histológicos",
      "carcinoma ductal invasivo"
    ]
  },
  {
    "id": "psugo2026-39",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, 49 anos de idade, diagnosticada com carcinoma invasivo de mama. Imunohistoquímica: receptores de estrogênio (RE) fortemente positivos, receptores de progesterona (RP) positivos, HER2 negativo, Ki-67 = 8%. Considerando os subtipos moleculares do câncer de mama, sabe-se que",
    "options": [
      "(A) o perfil descrito corresponde ao subtipo luminal A, caracterizado por RE e/ou RP positivos, baixo índice proliferativo (Ki-67 baixo) e HER2 negativo, geralmente associado a melhor prognóstico.",
      "(B) o subtipo luminal B apresenta sempre RE negativos e HER2 positivos, sendo de pior prognóstico que o triplo-negativo.",
      "(C) o câncer de mama HER2-enriquecido caracteriza-se por RE e RP positivos, HER2 negativo e alto índice proliferativo.",
      "(D) o subtipo triplo-negativo é definido por RE, RP e HER2 positivos, e está associado a melhor resposta à hormonoterapia."
    ],
    "correctAnswer": 0,
    "explanation": "RE e RP positivos, HER2 negativo e Ki-67 baixo (8%): subtipo luminal A, de melhor prognóstico, tratado basicamente com hormonoterapia.",
    "commentary": "Luminal B sempre RE negativo (B): o luminal B é RE positivo, com Ki-67 alto e/ou RP baixo e/ou HER2 positivo.\n\nHER2-enriquecido com receptores positivos (C): é RE e RP negativos e HER2 positivo.\n\nTriplo-negativo com receptores positivos (D): é RE, RP e HER2 negativos, sem resposta à hormonoterapia.",
    "reference": "St. Gallen Consensus; SBM — Subtipos moleculares do câncer de mama",
    "tags": [
      "câncer de mama",
      "luminal A",
      "subtipos moleculares"
    ]
  },
  {
    "id": "psugo2026-40",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, 51 anos de idade, é diagnosticada com carcinoma invasivo de mama. Imuno-histoquímica: receptores de estrogênio (RE) positivos, receptores de progesterona (RP) baixos, HER2 positivo, Ki-67 = 28%. Considerando os subtipos moleculares do câncer de mama, sabe-se que",
    "options": [
      "(A) o perfil descrito corresponde ao subtipo luminal A, que tem melhor prognóstico e excelente resposta á hormonoterapia isolada.",
      "(B) o subtipo luminal B pode ser HER2 positivo ou negativo, mas é caracterizado por RE positivos e Ki-67 elevado, apresentando pior prognóstico que o luminal A.",
      "(C) o subtipo HER2-enriquecido apresenta RE e RP positivos, HER2 positivo e Ki-67 baixo, sendo classicamente tratado apenas com hormonoterapia.",
      "(D) o subtipo triplo-negativo caracteriza-se por RE, RP e HER2 negativos, tendo como principal tratamento a hormonoterapia e terapia-alvo com trastuzumabe."
    ],
    "correctAnswer": 1,
    "explanation": "RE positivo, RP baixo, HER2 positivo e Ki-67 de 28%: luminal B (HER2 positivo). O luminal B é RE positivo com proliferação alta, podendo ser HER2 positivo ou negativo, e tem prognóstico pior que o luminal A.",
    "commentary": "Luminal A (A): exige Ki-67 baixo e HER2 negativo.\n\nHER2-enriquecido com receptores positivos (C): é RE e RP negativos, e trata-se com terapia anti-HER2.\n\nTriplo-negativo tratado com hormonoterapia e trastuzumabe (D): não tem alvo para nenhuma das duas; o tratamento é quimioterapia (e imunoterapia em casos selecionados).",
    "reference": "St. Gallen Consensus; SBM — Subtipos moleculares do câncer de mama",
    "tags": [
      "câncer de mama",
      "luminal B",
      "HER2"
    ]
  },
  {
    "id": "psugo2026-41",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "Leia as informações do texto e o nomograma de Fagan a seguir. Mulher, 24 anos de idade previamente higida, procura a UBS há 2 dias por disúria, polaciúria, dor no flanco, dor abdominal baixa e dor lombar. Está afebril, sem hematúria e com sinal de Giordano negativo. A paciente relata corrimento e prurido vaginal; ao exame físico urogenital, observa-se leucorreia. Ao incorporar esses últimos achados, associados à Likelihood Ratio positivo (LR+) abaixo de 1 para infecção do trato urinário (ITU), a probabilidade passou a ser da ordem de ≈ 14%. Considera-se para o exame de urina (fita reagente): LR+ 4,2 quando pelo menos um, entre esterase leucocitária ou nitrito, está positivo; e LR-0,3 quando ambos, esterase leucocitária e nitrito, estão negativos. Diante da probabilidade atual ~ 14% para ITU e do desempenho do exame de urina (LR+ 4,2; LR-0,3), qual conduta, com a justificativa bayesiana, é adequada para este momento?",
    "options": [
      "(A) Solicitar exame de urina, pois, em pré-teste baixo, um resultado negativo (LR-0,3) deixaria a probabilidade em torno de 10%, o que permitiria afastar ITU.",
      "(B) Prosseguir com propedeutica ginecológica, pois a probabilidade pré-teste é baixa e, mesmo com exame de urina negativo (LR-0,3), a probabilidade pós-teste seria de cerca de 1%, não eliminando totalmente o risco de ITU.",
      "(C) Prosseguir com propedeutica ginecológica, pois, com probabilidade pré-teste de 14%, mesmo um exame de urina positivo (LR+ 4,2) elevaria a probabilidade para ≈ 40%, mantendo-a em faixa intermediária e sem confirmar ITU.",
      "(D) Solicitar exame de urina, pois, em pré-teste baixo, um resultado positivo (LR+ 4,2) modularia a probabilidade para a casa de 40%, o que permitiria tratar ITU."
    ],
    "correctAnswer": 2,
    "explanation": "Com probabilidade pré-teste de 14% (chance ≈ 0,16): exame de urina positivo (LR+ 4,2) leva a chance ≈ 0,68, ou seja, probabilidade pós-teste ≈ 40%; negativo (LR− 0,3) leva a ≈ 5%. Mesmo positivo, o exame deixaria a ITU em faixa intermediária, sem confirmá-la. Como o corrimento e o prurido apontam para vulvovaginite, o mais adequado é seguir com a propedêutica ginecológica.",
    "commentary": "Negativo levaria a ~10% (A): o cálculo dá cerca de 5%.\n\nNegativo levaria a ~1% (B): o valor real é cerca de 5%.\n\nPositivo permitiria tratar (D): 40% não ultrapassa o limiar de tratamento.",
    "reference": "Fletcher — Epidemiologia Clínica, 5ª ed.; Bent S et al., JAMA 2002 (diagnóstico de ITU em mulheres)",
    "tags": [
      "nomograma de Fagan",
      "razão de verossimilhança",
      "teorema de Bayes",
      "infecção do trato urinário"
    ],
    "image": "/images/psugo2026-41.webp"
  },
  {
    "id": "psugo2026-42",
    "topography": "15",
    "topic": "Ética médica",
    "module": "Saúde Coletiva",
    "text": "Uma Unidade Básica de Saúde em Goiás iniciou projeto-embrionário com um \"copiloto clínico\" de inteligência artificial generativa, hospedado em nuvem, para apoio à decisão clínica, Durante o atendimento de um homem de 52 anos de idade, com tosse crônica e perda ponderal, a ferramenta sugere hipóteses e links para artigos. Os termos de uso, da IA em questão, não mencionam contrato de proteção de dados com o prestador, como os acordos específicos para tratamento de dados e os acordos exigidos por leis estrangeiras de privacidade em saúde para parceiros que acessam dados de pacientes. Ademais, o prontuário permite exportar sumários do caso contendo identificadores. O médico pretende usar a ferramenta para revisar condutas ao final da consulta. Considerando os princípios éticos consagrados na prática médica, a Lei Geral de Proteção de Dados (LGPD) e as boas práticas reconhecidas para o uso de inteligência artificial em saúde, qual é a forma apropriada de uso dessa ferramenta específica?",
    "options": [
      "(A) Adotar as sugestões da ferramenta como protocolo local, seguindo o plano indicado por se tratar de solução corporativa integrada ao prontuário.",
      "(B) Suspender a interação com a ferramenta até existir norma federal específica, restringindo se a outras fontes e interrompendo o uso pelo tempo necessário.",
      "(C) Usar a ferramenta para apoiar busca e síntese de evidências, validar criticamente e verificar fontes, com anonimização de dados e registro do raciocínio do clínico.",
      "(D) Exportar prontuário e exames com identificadores para a plataforma em nuvem do fornecedor, a fim de obter um plano detalhado e automatizar prescrição e atestado."
    ],
    "correctAnswer": 2,
    "explanation": "Ferramentas de IA generativa podem apoiar a busca e a síntese de evidências, desde que o médico valide criticamente o que é sugerido, confira as fontes, não envie dados identificáveis (anonimização, conforme a LGPD, já que não há acordo de proteção de dados) e registre o próprio raciocínio clínico. A responsabilidade pela decisão é do médico.",
    "commentary": "Adotar as sugestões como protocolo (A): transfere a decisão para a ferramenta sem validação.\n\nSuspender até haver lei federal (B): não há proibição; o uso responsável já é possível com salvaguardas.\n\nExportar o prontuário com identificadores (D): viola a LGPD e o sigilo médico.",
    "reference": "Lei nº 13.709/2018 (LGPD); Código de Ética Médica (Resolução CFM nº 2.217/2018); OMS — Ethics and governance of AI for health, 2021/2024",
    "tags": [
      "inteligência artificial",
      "LGPD",
      "ética médica"
    ]
  },
  {
    "id": "psugo2026-43",
    "topography": "15",
    "topic": "Bioestatística",
    "module": "Saúde Coletiva",
    "text": "Em uma Unidade Básica de Saúde de Goiás, um ensaio pragmático testou um probiótico como adjuvante no cuidado habitual da hipertensão. O desfecho primário avaliado foi variação da pressão arterial sistólica em 12 semanas. Os resultados são mostrados a seguir. Diferença média de -3,1 mmHg (IC95% -6,1 a -0,1), p=0,04. A equipe lembra que a plausibilidade biológica desse efeito era considerada baixa na fase de planejamento. De acordo com as informações apresentadas, qual é a interpretação metodológica acerca dos resultados?",
    "options": [
      "(A) Inferência de que p=0,04 representa o erro tipo I do estudo, indicando 4% de chance de este resultado ser um falso-positivo.",
      "(B) Aplicabilidade populacional inferida a partir do IC 95%, entendendo que 95% dos pacientes terão redução da PAS dentro do intervalo estimado, confirmando eficácia clínica.",
      "(C) Acurácia assegurada por p<0,05, inferindo inexistência de viés, confusão e erro de medida na amostra estudada, concluindo validade interna do estudo.",
      "(D) Inferência de que p baixo é insuficiente para validar o estudo, pois expressa dados extremos sob a hipótese nula e pode persistir mesmo com erros graves ou manipulação."
    ],
    "correctAnswer": 3,
    "explanation": "O valor de p é a probabilidade de observar dados tão extremos quanto os obtidos se a hipótese nula fosse verdadeira. Um p baixo não garante que o resultado seja verdadeiro nem que o estudo seja válido: vieses, confusão, erros de medida, múltiplas comparações ou manipulação podem produzi-lo, especialmente quando a plausibilidade prévia é baixa.",
    "commentary": "p = 4% de chance de falso-positivo (A): o p não é a probabilidade de a hipótese nula ser verdadeira nem de o achado ser falso.\n\n95% dos pacientes no intervalo (B): o IC95% se refere à estimativa do efeito médio, não à resposta individual.\n\np < 0,05 garante ausência de viés (C): significância estatística não assegura validade interna.",
    "reference": "ASA Statement on p-values, 2016; Fletcher — Epidemiologia Clínica",
    "tags": [
      "valor de p",
      "intervalo de confiança",
      "bioestatística"
    ]
  },
  {
    "id": "psugo2026-44",
    "topography": "15",
    "topic": "Saúde do idoso",
    "module": "Saúde Coletiva",
    "text": "J.C.S., 66 anos de idade, em acompanhamento na Atenção Primária à Saúde. Refere “ter emagrecido” há alguns meses mesmo sem dieta. Não há pesagens recentes no prontuário. Sem queixas sistêmicas relevantes. Frente a situações como essa, a abordagem do Médico de Família e Comunidade deve considerar que a perda de peso não intencional",
    "options": [
      "(A) é esperada em idosos, desde que não ultrapasse a perda fisiológica de 3 kg por ano.",
      "(B) em até 50% dos casos não é confirmada por registros prévios, familiares ou ajuste das roupas.",
      "(C) na maioria das vezes é causada por etiologia neoplásica maligna.",
      "(D) é um dado da história que, por si só, antecipa o rastreamento de neoplasias malignas por idade."
    ],
    "correctAnswer": 1,
    "explanation": "A perda de peso relatada pelo idoso frequentemente não se confirma: em até metade dos casos, registros prévios, familiares ou ajuste das roupas não comprovam a perda. Por isso, o primeiro passo é objetivá-la (perda ≥ 5% em 6–12 meses é clinicamente relevante).",
    "commentary": "Perda fisiológica de 3 kg/ano (A): não há perda fisiológica desse porte; perda involuntária significativa sempre merece avaliação.\n\nNeoplasia na maioria dos casos (C): o câncer responde por cerca de um terço; causas não malignas (depressão, doenças gastrointestinais, endócrinas, medicamentos) são frequentes.\n\nAntecipar rastreamentos (D): a investigação é direcionada pela clínica, não pela antecipação dos rastreamentos.",
    "reference": "Gusso — Tratado de Medicina de Família e Comunidade, 2ª ed.; AAFP — Unintentional weight loss in older adults",
    "tags": [
      "perda de peso involuntária",
      "idoso",
      "atenção primária"
    ]
  },
  {
    "id": "psugo2026-45",
    "topography": "6.1",
    "topic": "Fibromialgia",
    "module": "Clínica Médica",
    "text": "Leia o relato do caso clínico a seguir. Paciente, C.M.S., feminina, 59 anos de idade, auxiliar de serviços gerais, casada, sedentária, hipertensa controlada em monoterapia, nega demais comorbidades, nega alergia a medicamentos, nega etilismo, nega tabagismo e nega consumo de outras drogas. Faz terapia cognitivo comportamental (TCC) uma vez por semana. S1. Paciente refere dor em todas as \"juntas”. Relata que dor multifocal iniciou há 2 anos, forte intensidade (10/10) e ocorre com piora vespertina, fadiga acentuada e sono não reparador. Negou alteração dermatológica, exceto por ter apresentado, recentemente, episódio de celulite periorbital à esquerda, quando a \"maçã do rosto\" ficou extremamente eritemada e edemaciada; tratou com amoxicilina e clavulanato, apresentando melhora dentro de alguns dias. Índice de Dor Difusa (Widespread Pain Index): 6. Escala de Severidade dos Sintomas (Symptom Severity Score): 10. STOP-BANG = 6 pontos. 01. PA 138/86 mmHg; sem sinovite no momento; hipersensibilidade difusa à palpação; IMC 36 kg/m². Exames (há 3 dias): VHS/PCR 1,5× o limite superior da normalidade; TSH normal; hemograma sem alterações; ferritina normal; FAN (ANA) negativo. Com base no registro clínico SOAP apresentado, qual é o complemento de “A” e de “P”?",
    "options": [
      "(A) A1. Fibromialgia. A2. Alto risco de Síndrome da Apneia Obstrutiva do Sono (SAOS). P1. Educação, exercício gradual e TCC; iniciar duloxetina 30 mg/dia, com titulação até 60 mg/dia; evitar opioides (não demonstraram benefício na fibromialgia). P2. Solicita-se estudo domiciliar do sono (polissonografia tipo II/III); se negativo ou não conclusivo, deve-se prosseguir com polissonografia tipo I (laboratorial).",
      "(B) A1. Dor crônica multifocal em investigação. A2. Alto risco de Síndrome da Apneia Obstrutiva do Sono (SAOS). P1. Amplia-se investigação autoimune (anti-dsDNA, anti-Sm, C3/C4) diante de marcadores inflamatórios elevados; se negativos, pode-se considerar fibromialgia (diagnóstico de exclusão); pode-se considerar tramadol em dor intensa 50-100 mg até 4 vezes ao dia, máximo 400 mg/dia. P2. Solicita-se estudo domiciliar do sono (tipo II/III); se não conclusivo ou negativo, deve-se prosseguir com polissonografia tipo I.",
      "(C) A1. Fibromialgia. A2. Alto risco de Síndrome da Apneia Obstrutiva do Sono (SAOS). P1. Educação, exercício gradual e TCC; iniciar pregabalina 75 mg a cada 12 horas (titulação até 450 mg/dia); pode-se considerar tramadol 50-100 mg até 4 vezes ao dia, máximo 400 mg/dia. P2. Solicita-se estudo domiciliar do sono (tipo II/III); se negativo, pode-se encerrar a investigação de SAOS e atribuir a fadiga à fibromialgia.",
      "(D) A1. Dor crônica multifocal em investigação. A2. Alto risco de Síndrome da Apneia Obstrutiva do Sono (SAOS). P1. Amplia-se investigação autoimune (anti-dsDNA, anti-Sm, C3/C4) diante de marcadores inflamatórios elevados; se negativos, pode-se considerar fibromialgia (diagnóstico de exclusão); evitar opioides (não demonstraram benefício na dor crônica difusa). P2. Solicita-se estudo domiciliar do sono (tipo II/III); se negativo, pode-se encerrar a investigação de SAOS e atribuir a fadiga ao quadro de dor crônica em investigação."
    ],
    "correctAnswer": 0,
    "explanation": "Dor difusa há mais de 3 meses, fadiga, sono não reparador, WPI 6 com SSS 10 (critérios do ACR 2016 preenchidos), FAN negativo e provas inflamatórias pouco alteradas (VHS/PCR 1,5× podem refletir a obesidade): fibromialgia. O STOP-Bang de 6 indica alto risco de apneia do sono. Plano: educação, exercício gradual e TCC; duloxetina é opção farmacológica; opioides devem ser evitados; e pede-se a polissonografia.",
    "commentary": "Dor em investigação com painel autoimune (B e D): FAN negativo e ausência de sinais objetivos não justificam ampliar a investigação; o eritema malar foi celulite, tratada com antibiótico.\n\nPregabalina com tramadol (C): opioides, inclusive tramadol, não são recomendados na fibromialgia nas diretrizes mais recentes.",
    "reference": "ACR 2016 Fibromyalgia criteria; EULAR 2017 — Recomendações para fibromialgia; SBR",
    "tags": [
      "fibromialgia",
      "apneia obstrutiva do sono",
      "dor crônica"
    ]
  },
  {
    "id": "psugo2026-46",
    "topography": "12",
    "topic": "Demências",
    "module": "Saúde Coletiva",
    "text": "Os idosos são importantes usuários da Atenção Primária a Saúde, seja na saúde suplementar ou pública, e possuem peculiaridades que devem ser levadas em conta na investigação de sinais e sintomas. Uma dessas particularidades é a de que",
    "options": [
      "(A) a anemia mais provável que os acomete é por deficiência de ferro.",
      "(B) o score PHQ-9 é o mais adequado para avaliação da depressão.",
      "(C) o critério de Beers pode auxiliar no diagnóstico de dispepsia no idoso.",
      "(D) o uso crônico de biguanidas é fator de risco para demência reversível."
    ],
    "correctAnswer": 3,
    "explanation": "O uso crônico de metformina (biguanida) reduz a absorção de vitamina B12; a deficiência de B12 é causa clássica de demência potencialmente reversível no idoso, devendo-se dosar periodicamente a vitamina em quem usa o fármaco.",
    "commentary": "Ferropriva mais provável (A): no idoso, a anemia de doença crônica é a mais comum.\n\nPHQ-9 o mais adequado (B): no idoso, a escala recomendada é a GDS (Escala de Depressão Geriátrica).\n\nCritérios de Beers para dispepsia (C): servem para identificar medicamentos potencialmente inapropriados em idosos, não para diagnosticar dispepsia.",
    "reference": "Ministério da Saúde — Envelhecimento e saúde da pessoa idosa, Cadernos de Atenção Básica nº 19; ADA Standards of Care 2025",
    "tags": [
      "metformina",
      "vitamina B12",
      "demência reversível",
      "idoso"
    ]
  },
  {
    "id": "psugo2026-47",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Saúde Coletiva",
    "text": "A Diretriz Brasileira de Hipertensão Arterial (2025) trouxe relevantes atualizações na abordagem à uma das doenças mais prevalentes no ambiente da Atenção Primária à Saúde. Dentre os exames de análises clínicas, qual foi adicionado, em relação à diretriz anterior (2020), ao rol dos recomendados rotineiramente – pelo menos anualmente - no seguimento do paciente hipertenso?",
    "options": [
      "(A) Estimativa da TFGe pelo CKD-EPI.",
      "(B) Relação albuminúria/creatininúria.",
      "(C) Quantificação do sódio sérico.",
      "(D) Dosagem sérica do peptídeo natriurético tipo B."
    ],
    "correctAnswer": 1,
    "explanation": "A Diretriz Brasileira de Hipertensão Arterial 2025 passou a recomendar a relação albumina/creatinina urinária em amostra isolada nos exames de rotina do hipertenso, por detectar lesão renal precoce e estratificar o risco cardiovascular.",
    "commentary": "TFGe pelo CKD-EPI (A): já constava na diretriz de 2020.\n\nSódio sérico (C): não foi incluído; o potássio já fazia parte da rotina.\n\nBNP (D): não é exame de rotina do hipertenso.",
    "reference": "SBC/SBH/SBN — Diretriz Brasileira de Hipertensão Arterial, 2025",
    "tags": [
      "hipertensão arterial",
      "albuminúria",
      "diretriz de hipertensão 2025"
    ]
  },
  {
    "id": "psugo2026-48",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Saúde Coletiva",
    "text": "Seguindo a nova orientação da Diretriz Brasileira de Hipertensão Arterial (2025), deve-se",
    "options": [
      "(A) adotar medidas não medicamentosas nos pré-hipertensos como dieta DASH e prática regular de atividade física; após 12 meses, iniciar tratamento com anti-hipertensivos em pacientes com pressão arterial persistente entre 120-139/80-89 mmHg e alto risco cardiovascular (CV).",
      "(B) incluir como medida não medicamentosa, resguardando pacientes em risco para hipercalemia – como renais crônicos –, a redução de consumo de sódio e aumento da ingestão de potássio (p.ex., através dos substitutos do sal tradicional, enriquecidos com potássio).",
      "(C) objetivar a meta de PA < 130/80 mmHg para os pacientes em geral, adotando para a maioria dos idosos meta menos rigorosa. Neste grupo, ressalta-se que há preferência valores mais altos como meta, devido ao risco deste público apresentar baixa tolerância à redução pressórica.",
      "(D) medir inicialmente a pressão arterial nos dois braços, adotando o de maior valor para as medidas seguintes; realizar, com esfigmomanômetro automático ou semiautomático (técnica oscilométrica), no mínimo três medidas com intervalo de 1 minuto, registrando como valor final a última aferição."
    ],
    "correctAnswer": 1,
    "explanation": "A diretriz de 2025 recomenda reduzir o sódio e aumentar o potássio da dieta (por exemplo, com substitutos do sal enriquecidos com potássio), ressalvando os pacientes com risco de hipercalemia, como renais crônicos e usuários de medicamentos que retêm potássio.",
    "commentary": "Alternativa A: na pré-hipertensão, o tratamento medicamentoso após 3 meses de mudança de estilo de vida é considerado para alto risco cardiovascular; o prazo e o critério descritos não correspondem à diretriz.\n\nAlternativa C: a meta < 130/80 mmHg vale também para a maioria dos idosos sem fragilidade.\n\nAlternativa D: os detalhes técnicos descritos para a medida não correspondem ao recomendado (o texto mistura etapas da aferição).",
    "reference": "SBC/SBH/SBN — Diretriz Brasileira de Hipertensão Arterial, 2025",
    "tags": [
      "hipertensão arterial",
      "sódio e potássio",
      "diretriz de hipertensão 2025"
    ]
  },
  {
    "id": "psugo2026-49",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Uma gestora municipal da Atenção Primária à Saúde (APS) prepara o planejamento financeiro anual. Ela sabe que, segundo a Portaria GM/MS n. 7.799/2025, o cofinanciamento federal do Piso da APS inclui, entre outras frentes, um conjunto chamado componentes, formado por três repasses específicos. Antes de orientar a equipe, a gestora deseja confirmar a nomenclatura oficial desses três repasses. Conforme a Portaria GM/MS n. 7.799/2025, o repasse que, juntamente com \"Vínculo e Acompanhamento Territorial\" e \"Qualidade\", integra os componentes do cofinanciamento federal da APS?",
    "options": [
      "(A) Componente fixo.",
      "(B) Universalidade.",
      "(C) Equidade.",
      "(D) Desempenho."
    ],
    "correctAnswer": 2,
    "explanation": "A Portaria GM/MS nº 7.799/2025 reorganizou o cofinanciamento federal do Piso da APS; os componentes são três: Equidade, Vínculo e Acompanhamento Territorial, e Qualidade.",
    "commentary": "Componente fixo (A): nomenclatura do modelo anterior (Portaria nº 3.493/2024), substituída pelo componente de equidade.\n\nUniversalidade (B): é princípio do SUS, não componente de financiamento.\n\nDesempenho (D): era termo do Previne Brasil, substituído por Qualidade.",
    "reference": "Portaria GM/MS nº 7.799/2025",
    "tags": [
      "financiamento da APS",
      "atenção primária",
      "equidade"
    ]
  },
  {
    "id": "psugo2026-50",
    "topography": "15",
    "module": "Saúde Coletiva",
    "text": "S.A.O., 8 anos de idade, sexo feminino, sem comorbidades prévias, apresenta quadro de humor deprimido e anedonia há 1 mês. Além disso, apresenta insônia, agitação e sentimento de culpa. Tudo isso tem conferido sofrimento clinicamente significativo à paciente. A avó, que a trouxe para consulta, relata que o episódio iniciou após o pai ter se envolvido em um crime e, por isso, estar sob custódia do Estado, privado do convívio familiar diário. A crise no ciclo vital familiar, de Carter & McGoldrick/Duvall, e a conduta médica segundo DSM-5-TR (Manual Diagnóstico e Estatístico de Transtornos Mentais - 5ª Edição, Texto Revisado) são, respectivamente,",
    "options": [
      "(A) crise paranormativa; comunicar o diagnóstico de transtorno depressivo maior devido ao tempo de sintomas superior a duas semanas.",
      "(B) crise normativa; manejar o quadro sem, contudo, afirmar o diagnóstico de transtorno depressivo maior devido ao tempo de sintomas inferior a 2 meses.",
      "(C) crise normativa; comunicar o diagnóstico de transtorno depressivo maior devido ao tempo de sintomas superior a duas semanas.",
      "(D) crise paranormativa; manejar o quadro sem, contudo, afirmar o diagnóstico de transtorno depressivo maior devido ao tempo de sintomas inferior a 2 meses."
    ],
    "correctAnswer": 0,
    "explanation": "A prisão do pai é um evento inesperado, fora das etapas previsíveis do ciclo de vida: crise paranormativa (acidental). O quadro preenche critérios de episódio depressivo maior (≥ 5 sintomas por ≥ 2 semanas com sofrimento), e o DSM-5-TR não exclui o diagnóstico quando há um estressor; portanto, pode-se comunicá-lo.",
    "commentary": "Manejar sem diagnosticar por tempo < 2 meses (B e D): o critério temporal do episódio depressivo maior é de 2 semanas; 2 meses é referência do luto no DSM-IV.\n\nCrise normativa (B e C): crises normativas são esperadas no ciclo vital (nascimento, entrada na escola, adolescência).",
    "reference": "DSM-5-TR, 2022; Carter & McGoldrick — As mudanças no ciclo de vida familiar",
    "tags": [
      "ciclo de vida familiar",
      "depressão na infância",
      "DSM-5-TR"
    ]
  },
  {
    "id": "psugo2026-51",
    "topography": "12",
    "topic": "Cuidados paliativos",
    "module": "Saúde Coletiva",
    "text": "Homem, 62 anos de idade, portador de adenocarcinoma de pâncreas metastático, encontra-se em seguimento domiciliar em cuidados paliativos com seu médico de família. Relata dor abdominal intensa em queimação, em faixa na região epigástrica, associada a hipoestesia e alodínia ao toque. Faz uso de morfina oral em dose otimizada, mas persiste com dor limitante. O paciente está lúcido, deseja permanecer em casa e conta com suporte familiar. Qual é a conduta para o controle da dor nesse paciente?",
    "options": [
      "(A) Aumentar progressivamente a dose da morfina oral até atingir analgesia completa, orientando paciente sobre necessidade de uso de laxantes para constipação.",
      "(B) Realizar rotação de opioides, substituindo a morfina por oxicodona, e associar anti inflamatório não esteroidal ao tratamento farmacológico para ampliar o controle da dor.",
      "(C) Manter o uso de morfina na dose atual e associar adjuvante específico para dor neuropática, como gabapentina ou duloxetina, visando controle do componente refratário.",
      "(D) Interromper temporariamente o manejo domiciliar e considerar a realização de bloqueio de plexo celíaco para analgesia mais duradoura em neoplasia pancreática."
    ],
    "correctAnswer": 2,
    "explanation": "Dor em queimação com hipoestesia e alodínia indica componente neuropático (infiltração do plexo celíaco), que responde mal ao opioide isolado. Mantém-se a morfina em dose otimizada e associa-se adjuvante para dor neuropática (gabapentinoide ou antidepressivo como duloxetina), respeitando o desejo do paciente de ficar em casa.",
    "commentary": "Aumentar a morfina até analgesia completa (A): aumenta a toxicidade sem tratar o componente neuropático.\n\nRotação para oxicodona com AINE (B): não aborda o mecanismo neuropático.\n\nInterromper o cuidado domiciliar para bloqueio celíaco (D): o bloqueio é opção válida na dor pancreática refratária, mas a banca priorizou o adjuvante, que é menos invasivo e respeita a vontade do paciente.",
    "reference": "OMS — Cancer pain relief; ANCP — Manual de Cuidados Paliativos, 2ª ed.; ESMO Cancer Pain Guideline, 2018",
    "tags": [
      "cuidados paliativos",
      "dor neuropática",
      "câncer de pâncreas"
    ]
  },
  {
    "id": "psugo2026-52",
    "topography": "6.2",
    "module": "Saúde Coletiva",
    "text": "Homem, 42 anos de idade, apresenta dor no membro superior direito há cerca de 2 meses, associada a episódios noturnos frequentes e parestesias intermitentes. Refere piora em determinadas posições do pescoço e em atividades repetitivas com a mão. Ao exame físico, observa-se discreta redução da força de preensão manual e alteração da sensibilidade em dedos da mão direita. Mediante a manobra de elevação da mão sobre a cabeça, paciente referiu piora do dolorimento. Com base no quadro clínico descrito, qual é o diagnóstico provável e suas características?",
    "options": [
      "(A) Radiculopatia cervical, caracterizada por dor irradiada conforme dermátomos cervicais, podendo cursar com parestesias e déficit motor, geralmente agravada por movimentos do pescoço.",
      "(B) Síndrome do túnel do carpo, caracterizada por compressão do nervo mediano no punho e perda progressiva de força de pinça, cujos testes clínicos de provocação apresentam acurácia limitada quando isolados.",
      "(C) Tenossinovite de De Quervain, caracterizada por inflamação dos tendões do primeiro compartimento extensor, com dor sobre o estiloide radial exacerbada pela manobra de Finkelstein, em geral sem sintomas sensitivos.",
      "(D) Epicondilite lateral, caracterizada por tendinopatia com dor localizada no epicôndilo lateral do úmero, pior à extensão do punho contra resistência, tipicamente sem manifestações sensitivas."
    ],
    "correctAnswer": 0,
    "explanation": "Dor no membro superior com parestesias, piora com movimentos do pescoço, redução da força de preensão e alteração sensitiva nos dedos: radiculopatia cervical, com sintomas no dermátomo da raiz comprimida.",
    "commentary": "Túnel do carpo (B): não piora com movimentos do pescoço; os sintomas se limitam ao território do mediano.\n\nDe Quervain (C) e epicondilite lateral (D): são tendinopatias locais, sem parestesias.",
    "reference": "Gusso — Tratado de Medicina de Família e Comunidade; NASS — Cervical Radiculopathy Guideline, 2010",
    "tags": [
      "radiculopatia cervical",
      "parestesia",
      "dor no membro superior"
    ]
  },
  {
    "id": "psugo2026-53",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "O domínio de técnicas de entrevista clínica é essencial para o médico de família e comunidade na construção de uma relação terapêutica efetiva. Dentre os princípios envolvidos nesse processo está",
    "options": [
      "(A) a negociação, que faz parte da prática clínica e pode fortalecer a aliança terapêutica; individualizar o plano de cuidados, sem desconsiderar o significado dos sintomas e estabelecer acordos claros, tende a favorecer a adesão e melhores resultados em saúde.",
      "(B) a comunicação efetiva, que ocorre quando o médico apresenta informações técnicas de forma minuciosa, explicações longas aumentam a chance de o paciente compreender melhor seu problema e seguir corretamente as orientações.",
      "(C) o vínculo terapêutico, que depende tanto da postura relacional quanto da competência técnica; habitualmente, observa-se que o domínio técnico-científico especializado costuma ser o elemento mais determinante para o sucesso das intervenções.",
      "(D) o domínio do tempo, que deve ser obtido já no início da consulta ao promover perguntas fechadas para evitar relatos longos e dispersos; nesse contexto, a empatia corresponde a compartilhar de forma intensa o sofrimento do paciente e gerir o tempo de cada consulta."
    ],
    "correctAnswer": 0,
    "explanation": "A negociação faz parte do método clínico centrado na pessoa: individualizar o plano, considerar o significado que os sintomas têm para o paciente e estabelecer acordos claros fortalece a aliança terapêutica.",
    "commentary": "Explicações longas e técnicas (B): a comunicação efetiva usa linguagem acessível, informação em blocos e checagem do entendimento.\n\nDomínio técnico como elemento mais determinante (C): o vínculo depende sobretudo da postura relacional.\n\nPerguntas fechadas desde o início (D): a consulta começa com perguntas abertas; empatia é compreender a experiência do outro, não compartilhar suas emoções.",
    "reference": "Stewart M — Medicina centrada na pessoa, 3ª ed.; Gusso — Tratado de MFC",
    "tags": [
      "entrevista clínica",
      "método clínico centrado na pessoa",
      "relação médico-paciente"
    ]
  },
  {
    "id": "psugo2026-54",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "Homem, 72 anos de idade, portador de insuficiência cardíaca (IC) com fração de ejeção de ventrículo esquerdo (FEVE) de 25%, classe funcional NYHA III, está em acompanhamento ambulatorial com seu médico de família. Em uso de nebivolol e furosemida, em doses otimizadas. Relata dispneia aos esforços leves, fadiga persistente e episódios de ansiedade, tendo iniciado uso de escitalopram e trazodona após última internação. Teve duas hospitalizações no último ano por descompensação da IC. O paciente deambula e então comparece ao consultório. Refere também que a esposa é presente e tem ajudado no tratamento. Nesse momento, a conduta deve ser:",
    "options": [
      "(A) intensificar o uso de diuréticos de alça e considerar a associação de tiazídicos para maior controle da congestão, associando encaminhamento para cuidados paliativos especializados conjuntos para o manejo de sintomas.",
      "(B) ponderar a suspensão do nebivolol para evitar polifarmácia, considerando que não é o beta bloqueador com maior evidência para remodelamento cardíaco, e propor suporte psicoterápico para ansiedade.",
      "(C) acrescentar sacubitril-valsartana e dapaglifozina ao tratamento cardíaco, propor realização de diretrizes antecipadas de vontade, associando precocemente cuidados paliativos para controle de sintomas e planejamento de cuidados.",
      "(D) criar rede de apoio e seguimento conjunto com cardiologista, além de início de antagonista de aldosterona, visto que a introdução desse fármaco modifica o curso da doença, podendo adiar discussões sobre cuidados paliativos."
    ],
    "correctAnswer": 2,
    "explanation": "ICFEr (FEVE 25%), NYHA III, com duas internações no último ano, em uso apenas de betabloqueador e diurético: faltam os pilares do tratamento. Acrescentam-se sacubitril-valsartana e iSGLT2 (dapagliflozina) — e também antagonista mineralocorticoide — e, pela gravidade, introduz-se precocemente o cuidado paliativo e as diretivas antecipadas de vontade.",
    "commentary": "Intensificar diuréticos (A): alivia a congestão, mas não muda o prognóstico.\n\nSuspender o nebivolol (B): o nebivolol tem evidência na ICFEr e não deve ser retirado.\n\nAntagonista da aldosterona adiando o cuidado paliativo (D): o tratamento modificador e o paliativo são concomitantes; não se adia a conversa sobre cuidados.",
    "reference": "SBC — Diretriz Brasileira de Insuficiência Cardíaca, 2018 e atualização 2021; ESC Heart Failure Guidelines, 2021/2023",
    "tags": [
      "insuficiência cardíaca",
      "sacubitril-valsartana",
      "cuidados paliativos"
    ]
  },
  {
    "id": "psugo2026-55",
    "topography": "15",
    "topic": "Saúde da mulher",
    "module": "Saúde Coletiva",
    "text": "Uma mãe comparece ao consultório de seu médico de família, relatando tristeza persistente, perda de interesse pelas atividades, isolamento social e redução da diligência no cuidado de casa há 2 meses. Ela chora e diz sentir-se culpada, acreditando ter falhado como mãe. Ao final da consulta solicita ao médico informações sobre a doença. Cabe ao médico orientar que:",
    "options": [
      "(A) o tratamento eficaz da depressão em mães está associado à melhora clínica e funcional nos filhos em longo prazo, com reforço no impacto intergeracional do manejo adequado.",
      "(B) após tratamento, a recorrência de sintomas ocorre em torno de 15 a 20% dos pacientes ao longo da vida, e geralmente há dissociação entre a duração do primeiro episódio e o prognóstico futuro.",
      "(C) o curso do transtorno depressivo maior é variável, sendo que a maior parte dos pacientes submetidos a terapia cognitivo-comportamental apresenta remissão em até 12 meses, tornando a intervenção medicamentosa opcional.",
      "(D) a investigação de ideação suicida deve ser realizada de forma clara e direta em pacientes sem psicose, reservando a estes últimos abordar esse tema após início de farmacoterapia."
    ],
    "correctAnswer": 0,
    "explanation": "O tratamento eficaz da depressão materna está associado à melhora de sintomas e do funcionamento dos filhos a longo prazo, reforçando o impacto intergeracional do cuidado.",
    "commentary": "Recorrência de 15–20% (B): a recorrência após o primeiro episódio é de cerca de 50% (e maior após episódios subsequentes).\n\nRemissão em 12 meses com TCC tornando o remédio dispensável (C): a resposta é variável; o antidepressivo é indicado em quadros moderados a graves.\n\nInvestigar ideação suicida só em quem não é psicótico (D): deve-se perguntar diretamente a todos, inclusive aos pacientes com psicose.",
    "reference": "Weissman MM et al., JAMA 2006 (STAR*D-Child); Gusso — Tratado de MFC",
    "tags": [
      "depressão",
      "saúde da mulher",
      "impacto intergeracional"
    ]
  },
  {
    "id": "psugo2026-56",
    "topography": "15",
    "module": "Saúde Coletiva",
    "text": "J.B., mulher trans de 29 anos, em terapia hormonal com estradiol há 4 anos, procura a unidade de saúde relatando dor, prurido e secreção esbranquiçada em genitália há 1 semana. Refere parceiro fixo, sem histórico de infecções sexualmente transmissíveis (IST) conhecidas. Ao exame: presença de prepúcio e glande com eritema difuso, secreção esbranquiçada aderida e odor fétido, sem úlceras ou vesículas. Ausência de linfadenomegalias inguinais ou lesões de pele regionais. De acordo com o relato, sabe-se que",
    "options": [
      "(A) a balanopostite é uma IST com fatores de risco como fimose, má higiene ou higiene excessiva e diabetes mellitus; as terapias hormonais de afirmação contribuem para o aparecimento de sintomas, como no caso.",
      "(B) a Política Nacional de Saúde Integral LGBTQIA+ prioriza a prevenção de IST/HIV/AIDS como eixo central de atuação; também contempla ações em saúde mental, atenção básica e acompanhamento de pessoas trans em processo de hormonização.",
      "(C) no método clínico centrado na pessoa, a elaboração conjunta do plano de manejo deve transcorrer após afastar diagnósticos diferenciais e minimizar fatores sociais, como experiências de preconceito, que poderiam enviesar a decisão do paciente.",
      "(D) o manejo inclui hidrocortisona tópica, além de orientação sobre higiene íntima adequada com substitutos do sabonete e emolientes, evitando irritantes e alérgenos comuns; recomenda-se o uso de roupas íntimas de algodão branco."
    ],
    "correctAnswer": 3,
    "explanation": "Balanopostite (provavelmente por cândida ou irritativa) em mulher trans sem cirurgia genital: o manejo inclui corticoide tópico de baixa potência (associado a antifúngico se houver candidíase), higiene adequada com substitutos do sabonete e emolientes, evitar irritantes e usar roupas íntimas de algodão.",
    "commentary": "Balanopostite como IST (A): não é considerada IST; fatores de risco incluem fimose, má higiene e diabetes.\n\nPolítica LGBT centrada em IST (B): a política nacional busca atenção integral e combate à discriminação, não tem a prevenção de IST como eixo central.\n\nAfastar diferenciais e minimizar fatores sociais antes do plano (C): o método centrado na pessoa considera o contexto, incluindo o preconceito vivido.",
    "reference": "Ministério da Saúde — Política Nacional de Saúde Integral LGBT, 2013; BASHH — Balanoposthitis Guideline, 2015",
    "tags": [
      "balanopostite",
      "saúde da população trans",
      "atenção primária"
    ]
  },
  {
    "id": "psugo2026-57",
    "topography": "15",
    "topic": "Imunização",
    "module": "Clínica Médica",
    "text": "F.G, homem de 64 anos, hipertenso controlado, procura atendimento médico por dor intensa em queimação no hemitórax direito há 3 dias, acompanhada do aparecimento de lesões vesiculares agrupadas sobre base eritematosa, restritas ao dermátomo torácico T6, sem ultrapassar a linha média. Refere dificuldade para dormir devido à dor. O médico de família diagnostica herpes-zóster agudo. Sobre o tratamento deste caso e prevenção geral dessa condição, sabe-se que:",
    "options": [
      "(A) o uso de antivirais tópicos está indicado, pois pode reduzir a formação de novas lesões e a intensidade da dor, sendo mais efetivos quando iniciados até 72 horas após o surgimento do exantema.",
      "(B) A neuralgia pós-herpética não deve ser negligenciada mediante seu potencial de forte intensidade, podendo ser manejada com opioides leves como primeira linha, reservando antidepressivos tricíclicos para casos crônicos.",
      "(C) O uso de corticosteroides sistêmicos são medicamentos de evidência para acometimentos oculares em pacientes idosos com dor intensa, preferencialmente em monoterapia.",
      "(D) A vacinação é medida preventiva eficaz, sendo a vacina recombinante não viral administrada por via intramuscular em duas doses, com intervalo de 2 a 6 meses, e apresentando maior eficácia que a vacina de vírus vivo atenuado."
    ],
    "correctAnswer": 3,
    "explanation": "A vacina recombinante adjuvada (não viva) contra herpes-zóster é aplicada por via intramuscular em duas doses, com intervalo de 2 a 6 meses, e tem eficácia superior a 90%, maior que a da vacina atenuada.",
    "commentary": "Antiviral tópico (A): o tratamento é antiviral sistêmico (aciclovir, valaciclovir), idealmente até 72 h.\n\nOpioide como primeira linha na neuralgia pós-herpética (B): a primeira linha é gabapentinoide, tricíclico ou lidocaína tópica.\n\nCorticoide em monoterapia (C): o corticoide é adjuvante e nunca substitui o antiviral.",
    "reference": "SBIm — Calendário de vacinação do idoso, 2025; Ministério da Saúde — Herpes-zóster",
    "tags": [
      "herpes-zóster",
      "vacina recombinante",
      "neuralgia pós-herpética"
    ]
  },
  {
    "id": "psugo2026-58",
    "topography": "10",
    "topic": "Dengue",
    "module": "Saúde Coletiva",
    "text": "J.D.S., cacique, homem de 55 anos de idade, residente em aldeia indígena, procura atendimento com quadro de febre alta há 3 dias, cefaleia intensa, dor retrorbitária, mialgia difusa e exantema discreto. Relata que outros membros da comunidade apresentam sintomas semelhantes. Ao exame, encontra-se em bom estado geral, hidratado, sem sinais de sangramento. O médico de família e comunidade considera o diagnóstico de arbovirose. Sobre a atenção em saúde, neste contexto,",
    "options": [
      "(A) o tratamento deve ser centrado no manejo clínico da arbovirose, e a escuta atenta sobre concepções culturais da doença e o diálogo com lideranças comunitárias devem ter equivalência às orientações médicas para aumento de adesão.",
      "(B) a base da organização da saúde indígena são os Distritos Sanitários Especiais Indígenas (DSEI), devendo garantir ações integrais por meio da articulação entre práticas tradicionais e saberes biomédicos, e sua atuação não substitui a responsabilidade municipal pela atenção primária.",
      "(C) a sorologia IgM apresenta maior razão de verossimilhança positiva para dengue nos primeiros dias da doença; sinais como o exantema e a dor retrorbitária possuem maior especificidade, enquanto a prova do laço positiva apresenta baixa sensibilidade.",
      "(D) a hidratação deve ser iniciada, caso se apresente lipotimia, por via venosa com solução cristalóide, em regime inicial de 20 mL/kg em até 2 horas, seguida de reavaliação clínica e laboratorial para ajuste do ritmo de infusão conforme resposta."
    ],
    "correctAnswer": 3,
    "explanation": "Lipotimia (hipotensão postural) é sinal de alarme da dengue e indica hidratação venosa com cristaloide e reavaliação clínica e laboratorial. A banca aceitou 20 mL/kg em 2 horas (esquema do grupo C nas edições anteriores do manual); a edição de 2024 do Ministério da Saúde recomenda 10 mL/kg na primeira hora, repetindo conforme a reavaliação.",
    "commentary": "Equivalência entre orientação médica e concepções culturais (A): o diálogo intercultural é essencial, mas não pode colocar em risco o manejo que salva vidas.\n\nDSEI articulando práticas tradicionais (B): a banca considerou que a descrição da organização do subsistema estava imprecisa.\n\nIgM nos primeiros dias (C): a IgM só se torna positiva a partir do 5º–6º dia; nos primeiros dias, usa-se NS1 ou RT-PCR.",
    "reference": "Ministério da Saúde — Dengue: diagnóstico e manejo clínico, 6ª ed., 2024; Política Nacional de Atenção à Saúde dos Povos Indígenas",
    "tags": [
      "dengue",
      "saúde indígena",
      "hidratação venosa"
    ],
    "alert": "O manual de dengue de 2024 recomenda 10 mL/kg na primeira hora para o grupo C; o volume da alternativa D segue o esquema antigo."
  },
  {
    "id": "psugo2026-59",
    "topography": "2.1",
    "topic": "Tabagismo",
    "module": "Saúde Coletiva",
    "text": "Homem, 52 anos de idade, tabagista desde os 18 anos, procura atendimento por estar interessado em parar de fumar. Refere fumar em média 10 cigarros/dia, sendo o primeiro cigarro 2 horas após acordar. Refere não ter horário preferido para fumar nem ter dificuldades de se abster quando frequenta ambientes fechados ou quando está muito doente. Relata tentativas prévias de cessação, sem sucesso, todas sem auxílio profissional. No momento, diz estar motivado a tentar novamente. Qual conduta pode ser adotada pelo médico de família?",
    "options": [
      "(A) Iniciar terapia com reposição de nicotina com adesivo transdérmico com doses crescentes, reforçando a motivação por meio da técnica da balança decisional para a fase de ação do ciclo de Prochaska.",
      "(B) Iniciar terapia com vareniclina por 12 semanas, reforçando a autoeficácia e programando a data de cessação do hábito de fumar em ocasião significativa para o paciente para a fase de ação do ciclo de Prochaska.",
      "(C) Iniciar terapia de reposição de nicotina com adesivo transdérmico associado a bupropiona, reforçando enfrentamento e planejamento de estratégias para evitar situações de risco para a fase de preparação do ciclo de Prochaska.",
      "(D) Iniciar terapia com bupropiona 7 a 14 dias antes de parar de fumar, associada a psicoeducação voltada para aumentar a percepção dos malefícios do tabaco para a fase de pré-contemplação do ciclo de Prochaska."
    ],
    "correctAnswer": 2,
    "explanation": "Paciente motivado, com tentativas prévias, está na fase de preparação de Prochaska e DiClemente: o foco é planejar a data e as estratégias para situações de risco. Uma opção é a terapia combinada (adesivo de nicotina com bupropiona).",
    "commentary": "Balança decisional na ação (A): a balança decisional é ferramenta da contemplação.\n\nData de cessação na ação (B): marcar a data é tarefa da preparação.\n\nPré-contemplação (D): o paciente já está motivado.",
    "reference": "INCA — Protocolo clínico e diretrizes terapêuticas do tabagismo, 2020",
    "tags": [
      "tabagismo",
      "ciclo de Prochaska",
      "bupropiona"
    ]
  },
  {
    "id": "psugo2026-60",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "No contexto dos níveis de letramento em saúde, sabe-se que o letramento crítico",
    "options": [
      "(A) corresponde à habilidade de compreender informações básicas, como interpretar um rótulo de medicamento ou seguir orientações simples.",
      "(B) é limitado à decodificação de textos, não envolvendo habilidades sociais ou capacidade de aplicar informações em situações práticas.",
      "(C) envolve analisar informações de forma reflexiva, avaliar sua confiabilidade e participar ativamente de decisões em saúde.",
      "(D) é determinado pelo grau de escolaridade, sendo suficiente para prever a capacidade de autocuidado do indivíduo."
    ],
    "correctAnswer": 2,
    "explanation": "O letramento em saúde tem três níveis (Nutbeam): funcional (ler e entender informações básicas), interativo/comunicativo (extrair e aplicar informações) e crítico (analisar a informação de forma reflexiva, avaliar a confiabilidade e participar ativamente das decisões).",
    "commentary": "Compreender informações básicas (A): é o letramento funcional.\n\nRestrito à decodificação (B): descreve o letramento funcional de forma limitada.\n\nDeterminado pela escolaridade (D): a escolaridade influencia, mas não determina nem prevê sozinha o letramento.",
    "reference": "Nutbeam D — Health literacy as a public health goal, 2000; OMS",
    "tags": [
      "letramento em saúde",
      "promoção da saúde",
      "educação em saúde"
    ]
  },
  {
    "id": "psugo2026-61",
    "topography": "3.1",
    "topic": "Síndrome do intestino irritável",
    "module": "Clínica Médica",
    "text": "Paciente, 22 anos de idade, sexo feminino, apresenta quadro de dor abdominal recorrente há mais de 1 ano, desencadeada, muitas vezes, por períodos de tensão na faculdade, associada a episódios esporádicos de diarreia e outros períodos de constipação intestinal; nega sangramento nas fezes, nega perda de peso. Os exames complementares revelaram hemograma normal, parasitológico de fezes negativo em 3 amostras e USG de abdome normal. De acordo com o relato do caso clínico apresentado, qual é o diagnóstico provável?",
    "options": [
      "(A) Síndrome do intestino irritável.",
      "(B) Retocolite ulcerativa.",
      "(C) Doença de Crohn.",
      "(D) Supercrescimento bacteriano do intestino delgado."
    ],
    "correctAnswer": 0,
    "explanation": "Dor abdominal recorrente há mais de 1 ano, relacionada ao estresse e associada à alternância entre diarreia e constipação, sem sinais de alarme e com exames normais: síndrome do intestino irritável (critérios de Roma IV).",
    "commentary": "Retocolite (B) e Crohn (C): costumam ter sangramento, perda de peso, anemia ou marcadores inflamatórios alterados.\n\nSupercrescimento bacteriano (D): causa distensão e diarreia; não tem relação com o estresse.",
    "reference": "Roma IV, 2016; FBG — Consenso sobre SII",
    "tags": [
      "síndrome do intestino irritável",
      "critérios de Roma IV",
      "dor abdominal"
    ]
  },
  {
    "id": "psugo2026-62",
    "topography": "3.1",
    "topic": "Úlcera péptica",
    "module": "Clínica Médica",
    "text": "Paciente com sintomas dispépticos de longa data, realizou endoscopia digestiva alta que revelou gastrite erosiva leve com anatomopatológico de mucosa gástrica, indicando presença de Helicobacter pylori. Realizou tratamento com IBP, amoxicilina e claritromicina por 14 dias, sem melhora dos sintomas. Após 3 meses, realizou nova endoscopia e biópsia, com manutenção da infecção pelo H. pylori. De acordo com o caso clínico deste paciente e, segundo o IV Consenso Brasileiro sobre Infecção por H. pylori, qual é a melhor alternativa terapêutica associada ao IBP?",
    "options": [
      "(A) Amoxicilina e levofloxacino por 10 dias.",
      "(B) Metronidazol e bismuto por 14 dias.",
      "(C) Metronidazol e levofloxacino por 10 dias.",
      "(D) Amoxicilina e metronidazol por 14 dias."
    ],
    "correctAnswer": 0,
    "explanation": "Após falha do tratamento com claritromicina, o IV Consenso Brasileiro recomenda como segunda linha IBP + amoxicilina + levofloxacino por 10 a 14 dias.",
    "commentary": "Metronidazol e bismuto (B): faltam tetraciclina e IBP no esquema quádruplo.\n\nMetronidazol e levofloxacino (C): não é esquema recomendado.\n\nAmoxicilina e metronidazol (D): não é a recomendação de segunda linha do consenso.",
    "reference": "IV Consenso Brasileiro sobre Infecção por Helicobacter pylori (FBG), 2018",
    "tags": [
      "infecção por H. pylori",
      "levofloxacino",
      "terapia de resgate"
    ]
  },
  {
    "id": "psugo2026-63",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Clínica Médica",
    "text": "A aferição da pressão arterial utilizando técnica oscilométrica e equipamentos automáticos ou semiautomáticos",
    "options": [
      "(A) dispensa a validação dos equipamentos para populações especiais, tais como crianças, gestantes e idosos, desde que já tenham sido validados para adultos.",
      "(B) necessita de avaliação da calibração dos equipamentos, que deve ser realizada, regularmente, duas vezes ao ano.",
      "(C) apresenta vantagens em relação à técnica auscultatória, dentre outras, por afastar ou diminuir os erros sistemáticos de aproximação de valores.",
      "(D) dispensa a validação, por protocolos específicos, dos equipamentos e os manguitos de diferentes dimensões devem ser do mesmo fabricante e modelo do equipamento."
    ],
    "correctAnswer": 2,
    "explanation": "A medida oscilométrica com aparelhos automáticos validados reduz erros do observador, como a preferência por dígitos terminais (arredondar para 0 ou 5) e erros de aproximação.",
    "commentary": "Dispensar validação para crianças, gestantes e idosos (A): essas populações exigem validação específica.\n\nCalibração duas vezes ao ano (B): a diretriz recomenda verificação anual (ou conforme o INMETRO).\n\nDispensar validação (D): os equipamentos devem ser validados por protocolos específicos.",
    "reference": "SBC/SBH/SBN — Diretriz Brasileira de Hipertensão Arterial, 2025",
    "tags": [
      "medida da pressão arterial",
      "técnica oscilométrica",
      "hipertensão arterial"
    ]
  },
  {
    "id": "psugo2026-64",
    "topography": "2.2",
    "topic": "Infarto agudo do miocárdio",
    "module": "Clínica Médica",
    "text": "Em relação ao infarto agudo do miocárdio (IAM), sabe-se que",
    "options": [
      "(A) a maioria das mortes ocorre após as primeiras 24 horas do início do quadro.",
      "(B) a mortalidade hospitalar permaneceu estável, sem redução, ao longo das últimas décadas.",
      "(C) a maioria das mortes ocorre fora do ambiente hospitalar e, geralmente, sem assistência médica.",
      "(D) a dificuldade de logística em um país de dimensão continental como o Brasil, torna o atendimento pré-hospitalar irrelevante."
    ],
    "correctAnswer": 2,
    "explanation": "A maioria das mortes por IAM ocorre nas primeiras horas, fora do hospital e sem assistência médica, principalmente por arritmias (fibrilação ventricular). Isso justifica o atendimento pré-hospitalar e o acesso à desfibrilação.",
    "commentary": "Mortes após 24 h (A): a maioria ocorre nas primeiras horas.\n\nMortalidade estável (B): a mortalidade hospitalar caiu com a reperfusão e a unidade coronariana.\n\nAtendimento pré-hospitalar irrelevante (D): é decisivo para reduzir a mortalidade.",
    "reference": "SBC — Diretriz sobre IAM com supradesnível do ST, 2015; Braunwald",
    "tags": [
      "infarto agudo do miocárdio",
      "atendimento pré-hospitalar",
      "mortalidade"
    ]
  },
  {
    "id": "psugo2026-65",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "Qual fármaco reduz a morbimortalidade no portador de insuficiência cardíaca?",
    "options": [
      "(A) Espironolactona.",
      "(B) Furosemida.",
      "(C) Indapamida.",
      "(D) Hidroclorotiazida."
    ],
    "correctAnswer": 0,
    "explanation": "A espironolactona (antagonista mineralocorticoide) reduz mortalidade e hospitalização na ICFEr (estudo RALES), sendo um dos pilares do tratamento.",
    "commentary": "Furosemida (B), indapamida (C) e hidroclorotiazida (D): diuréticos melhoram a congestão e os sintomas, mas não reduzem a mortalidade.",
    "reference": "SBC — Diretriz Brasileira de Insuficiência Cardíaca, 2018/2021",
    "tags": [
      "insuficiência cardíaca",
      "espironolactona",
      "antagonista mineralocorticoide"
    ]
  },
  {
    "id": "psugo2026-66",
    "topography": "4.1",
    "topic": "Nefropatia diabética",
    "module": "Clínica Médica",
    "text": "Na doença renal do diabetes, quais são os medicamentos indicados como medida de renoproteção?",
    "options": [
      "(A) Inibidores do SGLT2, bloqueador do sistema renina-angiotensina e antagonista do receptor mineralocorticoide.",
      "(B) Bloqueador de canal de cálcio, sulfonilureia e bloqueador do sistema renina-angiotensina.",
      "(C) Betabloqueador seletivo, diurético de alça e Inibidores do SGLT2.",
      "(D) Agonista do GLP 1, agonista alfa 2 adrenérgico de ação central e diurético tiazídico."
    ],
    "correctAnswer": 0,
    "explanation": "Na doença renal do diabetes, a renoproteção se apoia em quatro pilares: iSGLT2, bloqueio do sistema renina-angiotensina (IECA ou BRA), antagonista mineralocorticoide não esteroidal (finerenona) e, em diretrizes mais recentes, agonista do GLP-1.",
    "commentary": "Bloqueador de canal de cálcio e sulfonilureia (B), betabloqueador e diurético de alça (C), alfa-2 agonista e tiazídico (D): não têm efeito renoprotetor comprovado.",
    "reference": "SBD — Diretriz 2024: Doença renal do diabetes; KDIGO Diabetes in CKD, 2022",
    "tags": [
      "doença renal do diabetes",
      "iSGLT2",
      "finerenona"
    ]
  },
  {
    "id": "psugo2026-67",
    "topography": "9",
    "topic": "Mieloma múltiplo",
    "module": "Clínica Médica",
    "text": "Paciente, masculino, 56 anos de idade, queixando de fraqueza e dor lombar há 6 meses, vem a consulta médica com exames que mostram lesões líticas em coluna e quadril, anemia, plaquetopenia, hipercalcemia onde é internado. Creatinina na admissão é de 0,9 mg/dL e evolui em 48 horas para 3,9 mg/dL e diurese de 150 mL nas últimas 24 horas. Neste caso específico, as principais hipóteses diagnósticas são:",
    "options": [
      "(A) IRA KDIGO 1 e microangiopatia trombótica.",
      "(B) IRA KDIGO 2 e vasculite renal.",
      "(C) IRA KDIGO 3 e mieloma múltiplo.",
      "(D) DRC e hiperparatireoidismo secundário."
    ],
    "correctAnswer": 2,
    "explanation": "Lesões líticas, anemia, hipercalcemia e insuficiência renal: mieloma múltiplo (critérios CRAB). A creatinina subiu de 0,9 para 3,9 mg/dL (mais de 3 vezes o valor inicial) com diurese de 150 mL/24 h (oligúria grave): lesão renal aguda KDIGO 3.",
    "commentary": "KDIGO 1 com microangiopatia (A) e KDIGO 2 com vasculite (B): o estágio está subestimado e o quadro não sugere essas doenças.\n\nDRC com hiperparatireoidismo (D): a creatinina era normal na admissão; a alteração é aguda.",
    "reference": "KDIGO Acute Kidney Injury Guideline, 2012; IMWG — Critérios de mieloma múltiplo, 2014",
    "tags": [
      "mieloma múltiplo",
      "lesão renal aguda",
      "KDIGO"
    ]
  },
  {
    "id": "psugo2026-68",
    "topography": "2.1",
    "topic": "Tabagismo",
    "module": "Clínica Médica",
    "text": "Paciente, sexo feminino, 46 anos de idade, tabagista há 31 anos, 20 cigarros por dia, compareceu à consulta médica e relata dispneia, náusea, cefaleia de intensidade 4 em escala de 0 a 10, tremor, irritabilidade, dificuldade de concentração e insônia há 4 dias. Está em tratamento de tabagismo e parou de fumar há 5 dias. Ela relata que rejeitou a medicação prescrita. Os sinais vitais da paciente estão normais e ao exame físico não foram encontradas alterações clinicamente significativas. Qual é o diagnóstico e qual a conduta médica apropriada nesta situação clínica?",
    "options": [
      "(A) Abstinência da nicotina; reposição de nicotina.",
      "(B) DPOC exacerbada; broncodilatador.",
      "(C) Crise de ansiedade; benzodiazepínico.",
      "(D) Episódio de pânico; antipsicótico."
    ],
    "correctAnswer": 0,
    "explanation": "Irritabilidade, ansiedade, dificuldade de concentração, insônia, cefaleia e tremor poucos dias após parar de fumar: síndrome de abstinência da nicotina (pico na primeira semana). A conduta é oferecer terapia de reposição de nicotina e reforçar a abordagem comportamental.",
    "commentary": "DPOC exacerbada (B): não há tosse, aumento de secreção nem alteração do exame.\n\nAnsiedade com benzodiazepínico (C) e pânico com antipsicótico (D): os sintomas são explicados pela abstinência, e essas classes não são indicadas.",
    "reference": "INCA — Protocolo clínico e diretrizes terapêuticas do tabagismo, 2020",
    "tags": [
      "abstinência de nicotina",
      "tabagismo",
      "reposição de nicotina"
    ]
  },
  {
    "id": "psugo2026-69",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Clínica Médica",
    "text": "Paciente, sexo masculino, 35 anos de idade, trabalhador da construção civil, tabagista e, emagrecido, está em tratamento de tuberculose pulmonar há 2 meses. No entanto, não compareceu a consulta agendada no mês anterior e a equipe multidisciplinar informou que ele não retirou a medicação na farmácia. Paciente relata tosse seca ocasional, nega outros sintomas e confirmou que não usa o tratamento da tuberculose há 1 mês. Diante dessa situação clínica, qual é a conduta a ser adotada?",
    "options": [
      "(A) Solicitar TRM-TB e prescrever o esquema RH.",
      "(B) Solicitar pesquisa de fungo, cultura de escarro para Mycobacterium tuberculosis com teste de sensibilidade e prescrever o esquema RH.",
      "(C) Solicita de BAAR no escarro e prescrever esquema RIPE.",
      "(D) Solicitar pesquisa de BAAR no escarro, TRM-TB, cultura de escarro para Mycobacterium tuberculosis com teste de sensibilidade e prescrever o esquema RIPE."
    ],
    "correctAnswer": 3,
    "explanation": "Paciente com 1 mês sem tomar o tratamento após 2 meses de uso (retorno após interrupção): deve-se colher BAAR, TRM-TB, cultura com teste de sensibilidade e reiniciar o esquema básico completo (RIPE), aguardando a cultura para avaliar resistência.",
    "commentary": "Esquema RH (A e B): seria só a fase de manutenção; após interrupção prolongada, reinicia-se o RIPE.\n\nSó BAAR (C): é preciso TRM-TB e cultura com teste de sensibilidade em todo retratamento.",
    "reference": "Ministério da Saúde — Manual de recomendações para o controle da tuberculose no Brasil, 2ª ed. atualizada, 2019",
    "tags": [
      "tuberculose",
      "abandono de tratamento",
      "retratamento"
    ]
  },
  {
    "id": "psugo2026-70",
    "topography": "1.1",
    "topic": "AVC",
    "module": "Clínica Médica",
    "text": "Paciente, 60 anos de idade, com história de hipertensão arterial sistêmica, é admitido no pronto-socorro com quadro de instalação súbita de paralisia facial periférica à esquerda e hemiparesia com predomínio braquial à direita há 5 horas. Ao exame neurológico, o paciente apresenta reflexo corneano ausente à esquerda e desvio do olhar para a direita. Não há alterações na sensibilidade. A tomografia computadorizada de crânio é normal. O principal diagnóstico sindrômico topográfico a ser considerado neste caso é:",
    "options": [
      "(A) Síndrome de Wallenberg, com lesão no bulbo lateral.",
      "(B) Síndrome de Weber, com lesão no mesencéfalo.",
      "(C) Síndrome de Millard-Gubler, com lesão na ponte.",
      "(D) Síndrome de Benedikt, com lesão no mesencéfalo."
    ],
    "correctAnswer": 2,
    "explanation": "Paralisia facial periférica e perda do reflexo corneano à esquerda com hemiparesia à direita (síndrome alterna) e desvio do olhar para o lado da hemiparesia (paralisia do olhar conjugado pontina): lesão na ponte — síndrome de Millard-Gubler (VI e VII nervos com o trato corticoespinhal).",
    "commentary": "Wallenberg (A): bulbo lateral, com alterações de sensibilidade cruzadas, Horner e ataxia, sem hemiparesia.\n\nWeber (B) e Benedikt (D): mesencéfalo, com paralisia do III nervo.",
    "reference": "Machado — Neuroanatomia funcional; Adams and Victor's Principles of Neurology",
    "tags": [
      "síndrome de Millard-Gubler",
      "síndromes alternas",
      "AVC de tronco"
    ]
  },
  {
    "id": "psugo2026-71",
    "topography": "1.1",
    "topic": "Epilepsia",
    "module": "Clínica Médica",
    "text": "Homem, 20 anos de idade, é levado ao pronto-socorro por amigos que presenciaram um episódio de perda de consciência súbita, com movimentos tônico-clônicos generalizados, de curta duração. O paciente chega à unidade em estado confusional e sonolento, mas já reativo ao chamado. É o primeiro episódio que ele e a família têm conhecimento. No exame físico e neurológico, não são encontradas lesões traumáticas ou déficits focais. A conduta imediata para o caso é:",
    "options": [
      "(A) Iniciar fenitoína endovenosa em dose de impregnação (hidantalização) e solicitar ressonância magnética de crânio de urgência.",
      "(B) Aplicar diazepam endovenoso em bolus, mantendo tratamento oral com clobazam e agendar eletroencefalograma.",
      "(C) Realizar glicemia capilar (HGT), coletar história clínica detalhada e exames laboratoriais básicos e encaminhar para avaliação ambulatorial.",
      "(D) Manter o paciente em observação por 24 horas com monitoramento de vídeo-EEG e solicitar exames laboratoriais."
    ],
    "correctAnswer": 2,
    "explanation": "Primeira crise tônico-clônica generalizada, já recuperando a consciência, sem déficits: deve-se checar a glicemia capilar, colher história detalhada (fatores precipitantes, sono, drogas) e exames básicos (eletrólitos, função renal, toxicológico) e encaminhar para avaliação ambulatorial com EEG e neuroimagem.",
    "commentary": "Hidantalização (A): não há estado de mal; a primeira crise isolada não exige anticonvulsivante de rotina.\n\nDiazepam com clobazam (B): a crise já cessou.\n\nVídeo-EEG por 24 h (D): não é necessário na primeira crise com recuperação.",
    "reference": "ILAE — Definição prática de epilepsia, 2014; AAN/AES Guideline — First unprovoked seizure, 2015",
    "tags": [
      "primeira crise convulsiva",
      "epilepsia",
      "glicemia capilar"
    ]
  },
  {
    "id": "psugo2026-72",
    "topography": "1.1",
    "topic": "Cefaleias",
    "module": "Clínica Médica",
    "text": "Para a avaliação de cefaleias primárias e secundárias, existem sinais de perigo que representam um aviso para que se possa investigar uma causa secundária. Estes sinais são denominados red flags, e podem ser caracterizados por:",
    "options": [
      "(A) Recorrência de uma mesma cefaleia ocorrida na infância de mesmo caráter e intensidade.",
      "(B) Alguns dias livres de cefaleia durante todo episódio com agudizações entre os ciclos.",
      "(C) Histórico de que familiares muito próximos do paciente com o mesmo tipo de cefaleia.",
      "(D) Dor ocular associada a sinais autonômicos em um episódio de cefaleia já conhecida."
    ],
    "correctAnswer": 3,
    "explanation": "A banca considerou sinal de alerta a dor ocular com sinais autonômicos numa cefaleia já conhecida: mudança de padrão ou sintomas novos em cefaleia antiga merecem investigação (glaucoma agudo, dissecção carotídea, lesões do seio cavernoso podem simular cefaleia trigeminoautonômica).",
    "commentary": "Mesma cefaleia desde a infância (A): padrão estável sugere cefaleia primária.\n\nDias livres entre crises (B): é típico de cefaleias primárias episódicas.\n\nFamiliares com a mesma cefaleia (C): a história familiar sugere enxaqueca.",
    "reference": "SNNOOP10 — Do TP et al., Neurology 2019; SBCe",
    "tags": [
      "cefaleia",
      "sinais de alerta",
      "SNOOP"
    ],
    "alert": "Dor ocular com sinais autonômicos é típica de cefaleias primárias (trigeminoautonômicas); a alternativa é aceitável só se entendida como mudança de padrão de uma cefaleia antiga."
  },
  {
    "id": "psugo2026-73",
    "topography": "13",
    "module": "Clínica Médica",
    "text": "A Síndrome de Gilles de la Tourette é uma doença complexa da infância que compromete a qualidade de vida da pessoa com a doença e tem, quase sempre, comorbidades associadas. Uma dessas comorbidades é:",
    "options": [
      "(A) Deficiência visual.",
      "(B) TDAH.",
      "(C) Epilepsia refratária.",
      "(D) Desenvolvimento psicomotor atrasado."
    ],
    "correctAnswer": 1,
    "explanation": "A síndrome de Tourette (tiques motores e vocais por mais de 1 ano, com início antes dos 18 anos) tem como comorbidades mais frequentes o TDAH (cerca de 50%) e o transtorno obsessivo-compulsivo.",
    "commentary": "Deficiência visual (A), epilepsia refratária (C) e atraso psicomotor (D): não são associações características.",
    "reference": "DSM-5-TR; ABN — Síndrome de Tourette",
    "tags": [
      "síndrome de Tourette",
      "TDAH",
      "tiques"
    ]
  },
  {
    "id": "psugo2026-74",
    "topography": "9",
    "topic": "Coagulopatias",
    "module": "Clínica Médica",
    "text": "Paciente, 18 anos de idade, com quadro de sangramento persistente após extração dentária, sem antecedentes de sangramento prévio. Exames mostram Hemograma: Hb: 14,0 g/dL, Leucocitos: 10.000/uL, contagem diferencial: normal, Plaquetas: 152.000/uL, Tempo de Protrombina: atividade: 75%, RNI: 1,25, TTPa: relação p/n: 1,2, Agregação Plaquetária: hipoagregação com ristocetina; Dosagem de Fator VIII: 70%. De acordo com o caso clínico relatado, qual é a hipótese diagnóstica?",
    "options": [
      "(A) Hemofilia A Leve.",
      "(B) Doença de von Willebrand tipo A.",
      "(C) Insuficiência hepática.",
      "(D) Trombastenia de Glasmman."
    ],
    "correctAnswer": 1,
    "explanation": "Sangramento mucoso após extração dentária, plaquetas e fator VIII normais (70%), TTPa no limite e hipoagregação com ristocetina: doença de von Willebrand (a alternativa diz \"tipo A\", provavelmente por \"tipo 1\", a forma quantitativa parcial e mais comum).",
    "commentary": "Hemofilia A leve (A): exigiria fator VIII entre 5 e 40%; a agregação com ristocetina é normal.\n\nInsuficiência hepática (C): o TP estaria alargado.\n\nTrombastenia de Glanzmann (D): a agregação é ausente com ADP, colágeno e epinefrina, e normal com ristocetina.",
    "reference": "Ministério da Saúde — Manual de diagnóstico e tratamento da doença de von Willebrand, 2008; ASH/ISTH/NHF/WFH 2021",
    "tags": [
      "doença de von Willebrand",
      "ristocetina",
      "distúrbios da hemostasia"
    ]
  },
  {
    "id": "psugo2026-75",
    "topography": "7.1",
    "topic": "Trombose venosa profunda",
    "module": "Clínica Médica",
    "text": "Paciente, sexo feminino, 35 anos de idade, com quadro de trombose arterial em membro inferior esquerdo, de aparecimento súbito, sendo submetida a embolectomia. Exame Físico: apenas cicatriz cirúrgica em membro inferior. Ecocardiograma transesofágico normal. Hemograma com plaquetopenia leve. Qual é a trombofilia mais provável?",
    "options": [
      "(A) Fator V Leiden.",
      "(B) Deficiência de Proteína C.",
      "(C) Variante do Gene da Protrombina.",
      "(D) Síndrome do anticorpo antifosfolipide."
    ],
    "correctAnswer": 3,
    "explanation": "Trombose arterial em mulher jovem, sem fonte embólica (eco transesofágico normal), com plaquetopenia leve: síndrome do anticorpo antifosfolípide, a trombofilia que causa tanto trombose venosa quanto arterial.",
    "commentary": "Fator V Leiden (A), deficiência de proteína C (B) e mutação da protrombina (C): predispõem quase exclusivamente a trombose venosa e não causam plaquetopenia.",
    "reference": "Critérios ACR/EULAR para SAF, 2023; SBR",
    "tags": [
      "síndrome do anticorpo antifosfolípide",
      "trombose arterial",
      "trombofilia"
    ]
  },
  {
    "id": "psugo2026-76",
    "topography": "1.5",
    "topic": "Hipertireoidismo",
    "module": "Clínica Médica",
    "text": "Paciente, 70 anos de idade, faz uso de amiodarona 200 mg para tratamento de taquicardia ventricular. Comparece à consulta de rotina com os seguintes exames: TSH 0,01 uIU/ml (VR 0,4 a 4,5), T4 livre 2,3 ng/dl (VR: 0,76 a 1,46 ng/dl), T3 90 ng/dl (VR 60 a 180 ng/dl). Dentre as disfunções tireoideanas induzidas por amiodarona, sabe-se que:",
    "options": [
      "(A) O hipotireoidismo induzido por amiodarona é mais frequente em áreas com deficiência de iodo.",
      "(B) A tireotoxicose tipo 2, induzida por amiodarona, resulta do aumento da síntese dos hormônios tireoideanos pelo tireócito.",
      "(C) A amiodarona inibe a desidionase tipo 2, resultando em menores níveis de T3.",
      "(D) A cintilografia da tireoide convencional com pertecnetato ou radioiodo, é capaz de diferenciar entre tireotoxicose induzida por amiodarona tipo 1 de tireotoxicose tipo 2 na maioria dos casos, dispensando a realização de outros exames."
    ],
    "correctAnswer": 2,
    "explanation": "A amiodarona inibe as desiodases (tipo 1 periférica e tipo 2), reduzindo a conversão de T4 em T3: por isso o T4 livre pode subir com T3 normal ou baixo, como no caso.",
    "commentary": "Hipotireoidismo mais comum em áreas com deficiência de iodo (A): é mais comum em áreas suficientes em iodo; a tireotoxicose predomina nas deficientes.\n\nTipo 2 por aumento de síntese (B): o tipo 2 é tireoidite destrutiva; o aumento de síntese define o tipo 1.\n\nCintilografia diferenciando os tipos (D): a captação costuma ser baixa nos dois pela sobrecarga de iodo; usa-se Doppler e outros dados.",
    "reference": "ATA/AACE Hyperthyroidism Guidelines, 2016; SBEM",
    "tags": [
      "amiodarona",
      "tireotoxicose",
      "desiodase"
    ]
  },
  {
    "id": "psugo2026-77",
    "topography": "6.1",
    "topic": "Lúpus eritematoso sistêmico",
    "module": "Clínica Médica",
    "text": "Mulher, 20 anos de idade, procura atendimento médico por dores articulares interfalangeanas próximas das mãos, punhos e joelhos, a associado a edema. Refere febre aferida de 38 °C, fadiga, mal estar e queda de cabelo. Nega queixas respiratórias ou cardiovasculares. Relata uma gestação sem intercorrências. Ao exame físico observa-se úlcera oral, artrite em segundas e terceiras interfalangeanas proximais, livedo reticular e edema ++ em membros inferiores. Os resultados dos exames laboratoriais são apresentados no quadro a seguir. • Hemoglobina: 9,8 g/dL (VR: 11,7–14,9)\n• Hematócrito: 30,0% (VR: 31,5–44,1)\n• Leucócitos: 3.300/mm³ (VR: 3.470–8.290)\n• Plaquetas: 90.000/mm³ (VR: 160.000–340.000)\n• VHS: 50 mm/1ª hora (VR: até 20)\n• Proteína C reativa: 12 mg/dL (VR: < 5)\n• Proteinúria de 24 h: 1.930 mg (VR: < 300)\n• Urina: hemácias 30.000/mL (VR: até 8.000); proteína ++/4+ (VR: ausente)\n\nCom base no relato do caso clínico e nos resultados dos exames e, considerando o diagnóstico mais provável, qual exame deve ser solicitado?",
    "options": [
      "(A) Fator antinuclear.",
      "(B) ANCA.",
      "(C) Fator reumatoide.",
      "(D) Antifosfolípides."
    ],
    "correctAnswer": 0,
    "explanation": "Mulher jovem com artrite, febre, úlcera oral, alopecia, livedo, edema, pancitopenia (anemia, leucopenia, plaquetopenia) e proteinúria de 1,9 g/24 h com hematúria: lúpus eritematoso sistêmico com nefrite. O exame de entrada dos critérios EULAR/ACR 2019 é o FAN (≥ 1:80).",
    "commentary": "ANCA (B): investiga vasculites de pequenos vasos.\n\nFator reumatoide (C): artrite reumatoide não explica citopenias, úlceras e proteinúria.\n\nAntifosfolípides (D): o livedo sugere sua pesquisa, mas o exame inicial para o diagnóstico de LES é o FAN.",
    "reference": "EULAR/ACR 2019 — Critérios de classificação do LES; SBR",
    "tags": [
      "lúpus eritematoso sistêmico",
      "FAN",
      "nefrite lúpica"
    ]
  },
  {
    "id": "psugo2026-78",
    "topography": "10",
    "topic": "Sífilis",
    "module": "Clínica Médica",
    "text": "Homem, 35 anos de idade, relata dor e edema em punhos, tornozelos e segundas e terceiras interfalangeanas proximais e distais há 2 meses, acompanhada de febre, fadiga e manchas avermelhadas no tronco, nas palmas das mãos e plantas dos pés. Relata que há 4 meses apresentou pápula hiperemiada seguido de ulceração em base peniana. Os resultados dos exames são mostrados a seguir.\n\n(A tabela de exames não consta no caderno.) Qual é o diagnóstico mais provável e o exame que o confirma?",
    "options": [
      "(A) Artrite reumatoide; anti-CCP.",
      "(B) Artrite sifilítica; anti-treponema.",
      "(C) Artrite reativa; anti-clamídia.",
      "(D) Artrite psoriásica; anti-RNP."
    ],
    "correctAnswer": 1,
    "explanation": "Úlcera peniana há 4 meses, seguida de febre, exantema com acometimento de palmas e plantas e poliartrite: sífilis secundária com artrite. Confirma-se com teste treponêmico (e não treponêmico).",
    "commentary": "Artrite reumatoide (A): não explica a lesão genital e o exantema palmoplantar.\n\nArtrite reativa (C): pode seguir uretrite por clamídia, mas a úlcera e o exantema palmoplantar apontam para sífilis.\n\nArtrite psoriásica (D): o anti-RNP não tem relação; seria doença mista do tecido conjuntivo.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST, 2022",
    "tags": [
      "sífilis secundária",
      "artrite",
      "IST"
    ],
    "alert": "O caderno não traz a tabela de exames citada nem o comando da questão; pelas alternativas, pede-se o diagnóstico e o exame para confirmá-lo."
  },
  {
    "id": "psugo2026-79",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "A molécula tirzepatida, considerada como agonista duplo de GLP-1 (peptídeo semelhante ao glucagon-1) e GIP (polipeptídeo inibitório gástrico) é a mais potente droga antiobesidade e antidiabética com aprovação pela Agência Nacional de Vigilância Sanitária (ANVISA). Neste contexto, uma função fisiológica do GIP é:",
    "options": [
      "(A) Diminuir os níveis de glucagon.",
      "(B) Aumentar a sensação de náusea.",
      "(C) Aumentar a secreção de insulina de forma mais potente que o GLP-1.",
      "(D) Diminuir a capacidade de tamponamento lipídico."
    ],
    "correctAnswer": 0,
    "explanation": "A banca considerou a redução do glucagon uma função do GIP, no contexto do efeito incretínico e dos coagonistas como a tirzepatida, que reduzem o glucagon pós-prandial.",
    "commentary": "Aumentar a náusea (B): a náusea está ligada ao GLP-1; o GIP parece ter efeito antiemético.\n\nSecreção de insulina mais potente que o GLP-1 (C): a banca não aceitou, embora em pessoas saudáveis o GIP responda pela maior parte do efeito incretínico.\n\nDiminuir o tamponamento lipídico (D): o GIP aumenta a captação e o armazenamento de lipídios no tecido adiposo.",
    "reference": "Nauck MA, Müller TD — Incretin hormones and type 2 diabetes, Diabetologia 2023; SBD",
    "tags": [
      "tirzepatida",
      "GIP",
      "incretinas"
    ],
    "alert": "Gabarito discutível: fisiologicamente, o GIP estimula a secreção de glucagon (sobretudo em glicemias baixas), e quem reduz o glucagon é o GLP-1."
  },
  {
    "id": "psugo2026-80",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Clínica Médica",
    "text": "A tuberculose é um problema de saúde pública e o diagnóstico e o tratamento dos doentes são essenciais para evitar sua disseminação. Entre as estratégias de controle, independente do resultado da prova tuberculínica (PT) ou do teste de liberação de interferon-gama (IGRA), o tratamento da infecção latente pelo Mycobacterium tuberculosis (ILTB) é recomendado para",
    "options": [
      "(A) pessoas vivendo com HIV com contagem de células CD4 > 350 células/µL.",
      "(B) pacientes em uso de inibidores do fator de necrose tumoral alfa (TNF-alfa).",
      "(C) recém-nascidos coabitantes de caso fonte confirmado por critério laboratorial.",
      "(D) indivíduos em pré-transplante ou terapia imunossupressora."
    ],
    "correctAnswer": 2,
    "explanation": "Recém-nascido coabitante de caso de tuberculose pulmonar confirmado laboratorialmente recebe quimioprofilaxia primária (isoniazida ou rifampicina) sem PT ou IGRA prévios; ao final, faz-se a PT para decidir se vira tratamento da ILTB.",
    "commentary": "PVHIV com CD4 > 350 (A): tratam sem teste só se CD4 ≤ 350 ou com cicatriz radiológica ou contato; acima disso, precisam de PT/IGRA.\n\nUsuários de anti-TNF (B) e pré-transplante/imunossupressão (D): tratam se PT ≥ 5 mm ou IGRA positivo.",
    "reference": "Ministério da Saúde — Manual de recomendações para o controle da tuberculose, 2019; Protocolo de vigilância da ILTB, 2022",
    "tags": [
      "infecção latente por tuberculose",
      "quimioprofilaxia",
      "recém-nascido"
    ]
  },
  {
    "id": "psugo2026-81",
    "topography": "7.1",
    "topic": "Doença arterial periférica",
    "module": "Cirurgia",
    "text": "Paciente, sexo masculino, 36 anos de idade, tabagista há 15 anos, procura atendimento médico para avaliação do quadro de dor em repouso e úlceras nos pés. Angiografia de membros inferiores demonstrou oclusões segmentares e presença de colaterais em saca-rolhas. Esses sinais arteriográficos se correlacionam a qual doença?",
    "options": [
      "(A) Doença arterial oclusiva periférica.",
      "(B) Doença de Raynaud.",
      "(C) Tromboangeíte obliterante.",
      "(D) Arterite de Takayasu."
    ],
    "correctAnswer": 2,
    "explanation": "Homem jovem, tabagista, com dor isquêmica em repouso e úlceras, oclusões segmentares distais e colaterais em saca-rolhas (sinal de Martorell): tromboangeíte obliterante (doença de Buerger). O tratamento essencial é parar de fumar.",
    "commentary": "DAOP aterosclerótica (A): mais em idosos, com lesões proximais e irregulares.\n\nRaynaud (B): fenômeno vasoespástico, sem oclusões fixas.\n\nTakayasu (D): acomete aorta e ramos principais, em mulheres jovens.",
    "reference": "SBACV — Tromboangeíte obliterante; Rutherford's Vascular Surgery",
    "tags": [
      "tromboangeíte obliterante",
      "doença de Buerger",
      "tabagismo"
    ]
  },
  {
    "id": "psugo2026-82",
    "topography": "7.1",
    "module": "Cirurgia",
    "text": "Durante uma cirurgia de urgência para reparo vascular na região inguinal, o cirurgião realiza a exposição da artéria femoral comum e percebe que a dissecção da artéria exige atenção redobrada para não lesar a veia femoral adjacente. Qual é a posição anatômica da veia femoral comum em relação à artéria femoral comum nessa região?",
    "options": [
      "(A) Lateral",
      "(B) Medial",
      "(C) Posterior",
      "(D) Anterolateral"
    ],
    "correctAnswer": 1,
    "explanation": "No trígono femoral, de lateral para medial: nervo, artéria, veia e linfáticos (mnemônico NAVeL). A veia femoral comum fica medial à artéria.",
    "commentary": "Lateral (A): é a posição do nervo femoral.\n\nPosterior (C) e anterolateral (D): não correspondem à anatomia na região inguinal.",
    "reference": "Netter — Atlas de Anatomia Humana; Moore — Anatomia orientada para a clínica",
    "tags": [
      "anatomia vascular",
      "trígono femoral",
      "veia femoral"
    ]
  },
  {
    "id": "psugo2026-83",
    "topography": "1.1",
    "module": "Cirurgia",
    "text": "Homem, 54 anos de idade, é investigado por episódios de vertigem, diplopia e ataxia desencadeados por movimentos cervicais de rotação, compatível com síndrome de insuficiência vértebro-basilar. Com base na anatomia da artéria vertebral, qual é a descrição de seu trajeto e subdivisão em segmentos?",
    "options": [
      "(A) Origina-se da artéria carótida comum, percorre os forames transversários, entra no crânio pelo forame magno e divide-se em quatro segmentos.",
      "(B) Origina-se da artéria subclávia, percorre os forames transversários, penetra no forame magno e divide-se em quatro segmentos.",
      "(C) Origina-se da aorta, percorre os forames transversários, penetra no forame magno, sem subdivisão em segmentos.",
      "(D) Origina-se da artéria basilar, percorre os forames transversários, emite ramos espinhais, sem subdivisão em segmentos."
    ],
    "correctAnswer": 1,
    "explanation": "A artéria vertebral nasce da artéria subclávia, sobe pelos forames transversários de C6 a C1, entra no crânio pelo forame magno e se une à contralateral para formar a basilar. Divide-se em quatro segmentos (V1 pré-foraminal, V2 foraminal, V3 atlântico, V4 intracraniano).",
    "commentary": "Origem na carótida comum (A), na aorta (C) ou na basilar (D): estão erradas; e a artéria tem divisão segmentar.",
    "reference": "Netter — Atlas de Anatomia Humana; Moore — Anatomia orientada para a clínica",
    "tags": [
      "artéria vertebral",
      "insuficiência vertebrobasilar",
      "anatomia vascular"
    ]
  },
  {
    "id": "psugo2026-84",
    "topography": "16",
    "topic": "Trauma abdominal",
    "module": "Cirurgia",
    "text": "Criança, 5 anos de idade, sofre colisão automobilística de alta energia e chega ao pronto-socorro hemodinamicamente estável. Tomografia de abdome com contraste demonsta lobo direito do fígado com laceração de 4,5 cm de profundidade; hematoma subcapsular superior a 50% da superfície hepática, sem extravasamento ativo de contraste. De acordo com a classificação da American Association for the Surgery of Trauma, qual é o grau da lesão hepática descrita?",
    "options": [
      "(A) Grau III",
      "(B) Grau IV",
      "(C) Grau V",
      "(D) Grau VI"
    ],
    "correctAnswer": 0,
    "explanation": "Pela AAST (revisão de 2018), laceração do parênquima com profundidade > 3 cm e hematoma subcapsular > 50% da superfície são lesões de grau III. Sem extravasamento ativo e com estabilidade hemodinâmica, o tratamento é não operatório.",
    "commentary": "Grau IV (B): ruptura de 25–75% de um lobo ou lesão vascular com sangramento ativo intraperitoneal.\n\nGrau V (C): ruptura > 75% do lobo ou lesão venosa justa-hepática.\n\nGrau VI (D): não existe na revisão de 2018 (a avulsão hepática foi retirada).",
    "reference": "AAST Organ Injury Scale — Liver, 2018; ATLS 10ª ed.",
    "tags": [
      "trauma hepático",
      "classificação AAST",
      "trauma pediátrico"
    ]
  },
  {
    "id": "psugo2026-85",
    "topography": "9",
    "topic": "Coagulopatias",
    "module": "Cirurgia",
    "text": "Paciente, sexo feminino, portador de fibrilação atrial crônica, dá entrada no pronto-socorro após queda da própria altura. Tomografia Computadorizada de crânio indica hematoma subdural agudo extenso. A paciente faz uso regular de rivaroxabana 20 mg/dia. Considerando os recursos atuais para reversão de anticoagulação, qual é o antídoto específico indicado para este paciente?",
    "options": [
      "(A) Plasma fresco congelado.",
      "(B) Idarucizumabe.",
      "(C) Protamina.",
      "(D) Andexanet alfa."
    ],
    "correctAnswer": 3,
    "explanation": "O andexanet alfa é o antídoto específico dos inibidores do fator Xa (rivaroxabana, apixabana). Na falta dele, usa-se concentrado de complexo protrombínico.",
    "commentary": "Plasma fresco (A): não reverte bem os inibidores do Xa.\n\nIdarucizumabe (B): é o antídoto da dabigatrana.\n\nProtamina (C): reverte heparina.",
    "reference": "SBC — Diretriz de anticoagulantes, 2023; AHA/ASA ICH Guideline, 2022",
    "tags": [
      "rivaroxabana",
      "andexanet alfa",
      "reversão de anticoagulação"
    ]
  },
  {
    "id": "psugo2026-86",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "O canal anal cirúrgico é a porção que",
    "options": [
      "(A) compreende da margem anal até a linha pectínea.",
      "(B) é revestida por epitélio estratificado pavimentoso.",
      "(C) compreende da borda anal até o anel anorretal.",
      "(D) é inervada pelo sistema nervoso somático."
    ],
    "correctAnswer": 0,
    "explanation": "O gabarito oficial é A: da margem anal até a linha pectínea. Essa, porém, é a definição do canal anal anatômico (cerca de 2 cm). O canal anal cirúrgico vai da margem anal até o anel anorretal (cerca de 4 cm, borda superior do puborretal).",
    "commentary": "Epitélio estratificado pavimentoso (B): só abaixo da linha pectínea; acima, há epitélio colunar e zona de transição.\n\nDa borda anal ao anel anorretal (C): é a definição de canal cirúrgico; também é aceita aqui.\n\nInervação somática (D): só abaixo da linha pectínea; acima, a inervação é autonômica.",
    "reference": "Sabiston Textbook of Surgery, 21ª ed.; SBCP",
    "tags": [
      "canal anal",
      "anatomia anorretal",
      "linha pectínea"
    ],
    "alert": "Gabarito oficial discutível: a alternativa A define o canal anal anatômico. O canal cirúrgico vai até o anel anorretal (alternativa C), que também é aceita aqui.",
    "alsoAccepted": [
      2
    ]
  },
  {
    "id": "psugo2026-87",
    "topography": "3.1",
    "topic": "Doença inflamatória intestinal",
    "module": "Cirurgia",
    "text": "Qual droga está incorporada nos consensos de indução de remissão no tratamento da doença de Crohn?",
    "options": [
      "(A) Anti-inflamatórios não hormonais.",
      "(B) Tiopurinas.",
      "(C) Corticosteroides.",
      "(D) Anti-folatos (Metotrexato)."
    ],
    "correctAnswer": 2,
    "explanation": "Os corticosteroides (prednisona, budesonida para doença ileocecal leve a moderada) são usados para induzir a remissão na doença de Crohn, mas não para mantê-la.",
    "commentary": "AINE (A): podem precipitar crises de doença inflamatória intestinal.\n\nTiopurinas (B) e metotrexato (D): são usados para manter a remissão e poupar corticoide, por ação lenta.",
    "reference": "GEDIIB — Consenso de doença de Crohn, 2023; ECCO Guidelines, 2024",
    "tags": [
      "doença de Crohn",
      "corticosteroides",
      "indução de remissão"
    ]
  },
  {
    "id": "psugo2026-88",
    "topography": "16",
    "module": "Cirurgia",
    "text": "Na videolaparoscopia a colocação dos portais de trabalho do cirurgião, considerando o alvo operatório, formam uma triangulação, cujo ângulo ideal entre eles, também chamado ângulo de manipulação, é de:",
    "options": [
      "(A) 45°",
      "(B) 60°",
      "(C) 85°",
      "(D) 90°"
    ],
    "correctAnswer": 1,
    "explanation": "Na videolaparoscopia, o ângulo ideal de manipulação entre as pinças (triangulação) é de cerca de 60° (faixa de 45° a 75°), com a óptica entre os portais e o alvo a cerca de 15–20 cm.",
    "commentary": "45° (A), 85° (C) e 90° (D): são limites ou valores fora do ideal; ângulos muito abertos ou fechados prejudicam a ergonomia.",
    "reference": "Hanna GB et al. — Ergonomics in laparoscopic surgery; SOBRACIL",
    "tags": [
      "videolaparoscopia",
      "triangulação",
      "ergonomia cirúrgica"
    ]
  },
  {
    "id": "psugo2026-89",
    "topography": "3.3",
    "topic": "Colecistite aguda",
    "module": "Cirurgia",
    "text": "Na colecistectomia videolaparoscópica a visão crítica de segurança descrita por Strasberg é representada pela visualização de:",
    "options": [
      "(A) Ducto cístico e artéria cística.",
      "(B) Ducto cístico e ducto colédoco.",
      "(C) Ducto colédoco e artéria hepática.",
      "(D) Ducto colédoco e triângulo de Calot."
    ],
    "correctAnswer": 0,
    "explanation": "A visão crítica de segurança de Strasberg exige: dissecção do triângulo hepatocístico, separação do terço inferior da vesícula do leito hepático, e apenas duas estruturas entrando na vesícula — o ducto cístico e a artéria cística.",
    "commentary": "Cístico e colédoco (B), colédoco e hepática (C), colédoco e triângulo de Calot (D): a visão crítica não exige dissecar o colédoco, o que aumentaria o risco de lesão.",
    "reference": "Strasberg SM — Critical view of safety, 1995; SAGES Safe Cholecystectomy Program",
    "tags": [
      "colecistectomia videolaparoscópica",
      "visão crítica de segurança",
      "lesão de via biliar"
    ]
  },
  {
    "id": "psugo2026-90",
    "topography": "3.3",
    "topic": "Colangiocarcinoma",
    "module": "Cirurgia",
    "text": "Um colangiocarcinoma peri-hilar, que envolve o ducto hepático comum e o ducto hepático direito, de acordo com Bismut-Corlette, é classificado como tipo:",
    "options": [
      "(A) I",
      "(B) II",
      "(C) IIIa",
      "(D) IIIb"
    ],
    "correctAnswer": 2,
    "explanation": "Na classificação de Bismuth-Corlette: I = ducto hepático comum; II = confluência; IIIa = confluência e ducto hepático direito; IIIb = confluência e ducto hepático esquerdo; IV = ambos os ductos ou multifocal. Envolver o hepático comum e o direito = IIIa.",
    "commentary": "Tipo I (A) e tipo II (B): não incluem os ductos de 2ª ordem.\n\nTipo IIIb (D): envolve o ducto hepático esquerdo.",
    "reference": "Bismuth H, Corlette MB, 1975; Sabiston",
    "tags": [
      "colangiocarcinoma",
      "Bismuth-Corlette",
      "tumor de Klatskin"
    ]
  },
  {
    "id": "psugo2026-91",
    "topography": "8",
    "topic": "Obesidade",
    "module": "Cirurgia",
    "text": "De acordo com o Conselho Federal de Medicina do Brasil, é elegível para cirurgia bariátrica as pessoas que tenham",
    "options": [
      "(A) IMC de 30 a 35 com diabetes tipo 2.",
      "(B) IMC entre 35 e 40 sem comorbidades.",
      "(C) IMC > 40, apenas com comorbidades",
      "(D) IMC entre 35 e 40 em idade a partir de 14 anos."
    ],
    "correctAnswer": 0,
    "explanation": "A Resolução CFM nº 2.172/2017 permite a cirurgia metabólica para pacientes com IMC de 30 a 34,9 kg/m² e diabetes tipo 2 sem controle clínico (idade de 30 a 70 anos, diagnóstico há menos de 10 anos).",
    "commentary": "IMC 35–40 sem comorbidades (B): precisa de comorbidade; sem ela, só com IMC ≥ 40.\n\nIMC > 40 apenas com comorbidade (C): IMC ≥ 40 tem indicação mesmo sem comorbidade.\n\nA partir de 14 anos (D): em menores de 18 anos, há critérios especiais (a partir de 16 anos, com avaliação específica).",
    "reference": "Resolução CFM nº 2.131/2015 e nº 2.172/2017",
    "tags": [
      "cirurgia bariátrica",
      "cirurgia metabólica",
      "diabetes tipo 2"
    ]
  },
  {
    "id": "psugo2026-92",
    "topography": "16",
    "topic": "Perfuração de víscera oca",
    "module": "Cirurgia",
    "text": "Paciente, 30 anos, tabagista, usuário de drogas, chega ao pronto-socorro com quadro de vômitos incoercíveis, dor retrosternal, disfagia e hematêmese de pequeno volume, iniciados há 24 horas. No momento, apresenta-se com mal-estar, temperatura axilar de 38,5 °C, dor retrosternal e torácica, além de taquicardia, taquipneia e sudorese. Considerando o quadro clínico descrito, qual é o diagnóstico?",
    "options": [
      "(A) laceração de Mallory-Weiss.",
      "(B) perfuração de úlcera gástrica na junção esofagogástrica.",
      "(C) síndrome de Boerhaave.",
      "(D) infarto agudo do miocárdio (IAM) em paciente jovem."
    ],
    "correctAnswer": 2,
    "explanation": "Vômitos incoercíveis seguidos de dor retrosternal, febre, taquicardia, taquipneia e sinais de sepse: perfuração esofágica espontânea (síndrome de Boerhaave). A hematêmese é pequena; o predomínio é de mediastinite.",
    "commentary": "Mallory-Weiss (A): laceração da mucosa com hematêmese, sem perfuração nem sepse.\n\nÚlcera perfurada na junção (B): dá peritonite com dor abdominal.\n\nIAM (D): não explica os vômitos com febre e sepse.",
    "reference": "Sabiston Textbook of Surgery, 21ª ed.",
    "tags": [
      "síndrome de Boerhaave",
      "perfuração esofágica",
      "mediastinite"
    ]
  },
  {
    "id": "psugo2026-93",
    "topography": "3.4",
    "topic": "Câncer de pâncreas",
    "module": "Cirurgia",
    "text": "Qual é o sinal clínico que apresenta aumento indolor da vesícula biliar em paciente com icterícia obstrutiva?",
    "options": [
      "(A) Murphy",
      "(B) Courvoisier",
      "(C) Rovsing",
      "(D) Gersuny"
    ],
    "correctAnswer": 1,
    "explanation": "Sinal de Courvoisier-Terrier: vesícula palpável e indolor em paciente ictérico sugere obstrução maligna distal (câncer de cabeça de pâncreas, periampular).",
    "commentary": "Murphy (A): dor que interrompe a inspiração na colecistite.\n\nRovsing (C): dor na fossa ilíaca direita à palpação da esquerda (apendicite).\n\nGersuny (D): sinal do fecaloma (descolamento da mucosa ao comprimir).",
    "reference": "Sabiston Textbook of Surgery, 21ª ed.",
    "tags": [
      "sinal de Courvoisier",
      "icterícia obstrutiva",
      "semiologia"
    ]
  },
  {
    "id": "psugo2026-94",
    "topography": "16",
    "topic": "Trauma abdominal",
    "module": "Cirurgia",
    "text": "Qual é a manobra cirúrgica que consiste em realizar mobilização visceral medial esquerda, com liberação de cólon esquerdo, com objetivo de acessar retroperitôneo, possibilitando acesso a estruturas vasculares e hilo renal?",
    "options": [
      "(A) Manobra de Kocher.",
      "(B) Manobra de Cattel.",
      "(C) Manobra de Mattox.",
      "(D) Manobra de Pringle."
    ],
    "correctAnswer": 2,
    "explanation": "A manobra de Mattox é a rotação visceral medial esquerda (cólon esquerdo, baço, pâncreas e, se preciso, rim esquerdo), que expõe a aorta e seus ramos e o hilo renal esquerdo.",
    "commentary": "Kocher (A): mobiliza duodeno e cabeça do pâncreas.\n\nCattell (B): rotação visceral medial direita (Cattell-Braasch), expondo cava e retroperitônio direito.\n\nPringle (D): clampeamento do ligamento hepatoduodenal.",
    "reference": "ATLS 10ª ed.; Sabiston",
    "tags": [
      "manobra de Mattox",
      "trauma abdominal",
      "retroperitônio"
    ]
  },
  {
    "id": "psugo2026-95",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Paciente, 67 anos de idade, apresenta câncer gástrico com metástase. Ao exame físico notou-se linfadenopatia em região umbilical. Esse sinal clínico denomina-se",
    "options": [
      "(A) linfonodo de Irish.",
      "(B) linfonodo de Virchow.",
      "(C) prateleira de Plummer.",
      "(D) linfonodo de Irmã Maria José."
    ],
    "correctAnswer": 3,
    "explanation": "O linfonodo periumbilical metastático de neoplasias abdominais e pélvicas (sobretudo gástrica) é o nódulo da Irmã Maria José.",
    "commentary": "Irish (A): linfonodo axilar esquerdo.\n\nVirchow (B): supraclavicular esquerdo.\n\nPrateleira de Blumer (C): implante no fundo de saco palpável ao toque retal (a alternativa cita \"Plummer\").",
    "reference": "INCA — Câncer gástrico; Sabiston",
    "tags": [
      "câncer gástrico",
      "nódulo da Irmã Maria José",
      "metástase"
    ]
  },
  {
    "id": "psugo2026-96",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Paciente com adenocarcinoma gástrico com estadiamento cT4a cN1 M0 está em programação para realizar quimioterapia neoadjuvante com esquema FLOT-4. De acordo com o II Consenso Brasileiro em Câncer Gástrico, qual procedimento recomenda-se realizar antes do início da quimioterapia?",
    "options": [
      "(A) Cintilografia gástrica.",
      "(B) PET-SCAN com Gálio-68.",
      "(C) Laparoscopia.",
      "(D) Lavagem gástrica."
    ],
    "correctAnswer": 2,
    "explanation": "No câncer gástrico localmente avançado (cT3–T4 ou N+), o II Consenso Brasileiro recomenda laparoscopia diagnóstica (com lavado peritoneal para citologia) antes da quimioterapia neoadjuvante, para detectar metástases peritoneais ocultas.",
    "commentary": "Cintilografia gástrica (A): avalia esvaziamento, não estadiamento.\n\nPET com gálio-68 (B): é usado em tumores neuroendócrinos.\n\nLavagem gástrica (D): não é procedimento de estadiamento (o lavado é peritoneal).",
    "reference": "II Consenso Brasileiro de Câncer Gástrico (ABCG), 2020",
    "tags": [
      "câncer gástrico",
      "laparoscopia diagnóstica",
      "FLOT"
    ]
  },
  {
    "id": "psugo2026-97",
    "topography": "4.2",
    "topic": "Hiperplasia prostática benigna",
    "module": "Cirurgia",
    "text": "Paciente, sexo masculino, 68 anos de idade, apresenta polaciúria, nictúria, urge-incontinência, jato fraco, fino, associados a prejuízo na qualidade de vida. Paciente respondeu ao questionário de IPSS com pontuação que o classificou como portador de sintomas moderados do trato urinário inferior. Nesta situação, qual teste é recomendado rotineiramente na avaliação inicial?",
    "options": [
      "(A) Cistoscopia.",
      "(B) Tomografia de vias urinárias.",
      "(C) Urodinâmica invasiva.",
      "(D) Fluxometria urinária."
    ],
    "correctAnswer": 3,
    "explanation": "Na avaliação inicial dos sintomas do trato urinário inferior moderados, além de anamnese, IPSS, exame físico, urina e PSA, recomenda-se a fluxometria (com resíduo pós-miccional) como teste não invasivo.",
    "commentary": "Cistoscopia (A): reservada a hematúria, suspeita de estenose ou antes de cirurgia.\n\nTomografia (B): não faz parte da avaliação inicial.\n\nUrodinâmica invasiva (C): indicada em casos selecionados, antes de cirurgia ou com diagnóstico incerto.",
    "reference": "EAU Guidelines on Non-neurogenic Male LUTS, 2024; SBU",
    "tags": [
      "hiperplasia prostática benigna",
      "fluxometria",
      "sintomas do trato urinário inferior"
    ]
  },
  {
    "id": "psugo2026-98",
    "topography": "4.2",
    "module": "Cirurgia",
    "text": "Paciente, sexo masculino, 18 meses de idade, é encaminhado ao urologista para avaliação genital. Ao exame físico não é possível palpar o testículo esquerdo na bolsa testicular nem nas imediações. De acordo com o relato, o caso deve ser conduzido com",
    "options": [
      "(A) ultrassonografia transabdominal, preferencialmente.",
      "(B) tratamento cirúrgico após 2 anos de idade para maximizar segurança anestésica.",
      "(C) ressalva de que exames de imagens não conseguem garantir a presença ou ausência de um testículo intra-abdominal.",
      "(D) retardamento do tratamento até a puberdade."
    ],
    "correctAnswer": 2,
    "explanation": "No testículo não palpável, nenhum exame de imagem garante a presença ou ausência de testículo intra-abdominal; a ultrassonografia não é recomendada de rotina. A conduta é a laparoscopia diagnóstica e terapêutica, idealmente entre 6 e 18 meses de idade.",
    "commentary": "Ultrassonografia preferencial (A): tem baixa sensibilidade e atrasa o tratamento.\n\nCirurgia após 2 anos (B) e na puberdade (D): o atraso aumenta o risco de infertilidade e de malignização.",
    "reference": "AUA Cryptorchidism Guideline, 2014; EAU Paediatric Urology Guidelines, 2024",
    "tags": [
      "criptorquidia",
      "testículo não palpável",
      "laparoscopia"
    ]
  },
  {
    "id": "psugo2026-99",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Considerando os enxertos de pele, sabe-se que",
    "options": [
      "(A) o enxerto total apresenta maior taxa de pega inicial quando comparado ao enxerto parcial.",
      "(B) o leito receptor ideal para um enxerto é tecido ósseo cortical sem periósteo, devido a sua baixa vascularização.",
      "(C) o principal mecanismo de sobrevivência inicial do enxerto é a plasmática por embebição, seguida pela inosculação e revascularização.",
      "(D) o enxerto parcial retrai menos após a cicatrização do que o enxerto total."
    ],
    "correctAnswer": 2,
    "explanation": "A pega do enxerto de pele ocorre em três fases: embebição plasmática (primeiras 24–48 h), inosculação (anastomose de vasos do leito com os do enxerto) e revascularização.",
    "commentary": "Enxerto total com mais pega (A): o enxerto parcial tem maior taxa de pega.\n\nOsso cortical sem periósteo como leito ideal (B): não sustenta enxerto, por ser avascular.\n\nParcial retrai menos (D): o enxerto parcial retrai mais (contração secundária).",
    "reference": "Grabb and Smith's Plastic Surgery; SBCP",
    "tags": [
      "enxerto de pele",
      "embebição plasmática",
      "cirurgia plástica"
    ]
  },
  {
    "id": "psugo2026-100",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Uma das vantagens do uso de expansores cutâneos é:",
    "options": [
      "(A) Substituir completamente a necessidade de enxertos de pele em grandes áreas.",
      "(B) Fornecer pele com características semelhantes à área receptora, com sensibilidade e anexos.",
      "(C) Impedir qualquer tipo de necrose cutânea.",
      "(D) Reconstrução cirúrgica pode ser terminada rapidamente."
    ],
    "correctAnswer": 1,
    "explanation": "O expansor cutâneo gera pele vizinha com cor, textura, sensibilidade e anexos semelhantes aos da área a reconstruir, com mínima morbidade na área doadora.",
    "commentary": "Substituir totalmente os enxertos (A): não é sempre possível.\n\nImpedir necrose (C): há risco de complicações, inclusive necrose e extrusão.\n\nReconstrução rápida (D): a expansão leva semanas a meses e exige mais de um tempo cirúrgico.",
    "reference": "Grabb and Smith's Plastic Surgery; SBCP",
    "tags": [
      "expansor cutâneo",
      "reconstrução",
      "cirurgia plástica"
    ]
  }
];
