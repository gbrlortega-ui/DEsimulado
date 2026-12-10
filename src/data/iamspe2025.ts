import { Question } from '../types';

// IAMSPE 2025 (SP) — residência médica. 100 questões, 5 alternativas.
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
export const IAMSPE_2025_QUESTIONS: Question[] = [
  {
    "id": "iamspe2025-1",
    "topography": "2.1",
    "topic": "Asma",
    "module": "Clínica Médica",
    "text": "Um paciente de 28 anos procura atendimento com queixas de dispneia aos esforços, sibilos e tosse seca. Ao exame físico, não há alterações relevantes. Qual o exame complementar mais indicado para confirmar o diagnóstico de asma nesse caso?",
    "options": [
      "Radiografia de tórax.",
      "Tomografia computadorizada de tórax.",
      "Teste de broncoprovocação com metacolina.",
      "Ecocardiograma.",
      "Espirometria com prova broncodilatadora."
    ],
    "correctAnswer": 4,
    "explanation": "Quadro típico de asma (dispneia, sibilos e tosse seca) com exame físico normal fora da crise. O diagnóstico exige demonstrar limitação variável ao fluxo aéreo: a espirometria com prova broncodilatadora mostra obstrução (VEF1/CVF reduzida) e resposta significativa ao broncodilatador (aumento do VEF1 ≥ 12% e ≥ 200 mL).\n\nÉ o exame inicial recomendado por GINA e SBPT para confirmar asma.",
    "commentary": "Radiografia de tórax (A): costuma ser normal na asma; serve para afastar diagnósticos alternativos, não para confirmar.\n\nTomografia de tórax (B): sem papel na confirmação; reservada para complicações ou diagnósticos diferenciais.\n\nBroncoprovocação com metacolina (C): é segunda linha, usada quando a espirometria é normal e a suspeita persiste.\n\nEcocardiograma (D): avalia causa cardíaca de dispneia, não confirma asma.",
    "tip": "Suspeita de asma → espirometria com broncodilatador; normal e suspeita mantida → broncoprovocação.",
    "reference": "GINA 2024. SBPT — Recomendações para o manejo da asma, 2020.",
    "tags": [
      "asma",
      "espirometria",
      "prova broncodilatadora",
      "diagnóstico"
    ]
  },
  {
    "id": "iamspe2025-2",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Clínica Médica",
    "text": "Qual das seguintes afirmações descreve corretamente o Sinal de Fox e sua relevância no exame físico para diagnóstico diferencial em emergência?",
    "options": [
      "O Sinal de Fox é caracterizado por equimoses na região inguinal, indicando pancreatite aguda com possível complicação de hemorragia retroperitoneal.",
      "O Sinal de Fox é caracterizado por dor intensa à palpação do quadrante inferior direito do abdômen, sugerindo apendicite aguda.",
      "O Sinal de Fox é identificado como uma alteração na pupila, indicando lesão cerebral ou aumento da pressão intracraniana.",
      "O Sinal de Fox é uma descoloração azulada ao redor do umbigo, associada a gravidez ectópica rota.",
      "O Sinal de Fox é caracterizado por dor ao levantamento do braço contra resistência, sugerindo tendinite do manguito rotador."
    ],
    "correctAnswer": 0,
    "explanation": "O sinal de Fox é a equimose na base do pênis/região inguinal ou na face superior da coxa, por dissecção de sangue retroperitoneal ao longo do ligamento inguinal. Aparece em pancreatite aguda grave (necro-hemorrágica) e em outras hemorragias retroperitoneais.\n\nFaz parte da tríade de sinais cutâneos da pancreatite hemorrágica, com Cullen (periumbilical) e Grey-Turner (flancos).",
    "commentary": "Dor no quadrante inferior direito (B): descreve pontos/sinais de apendicite, como McBurney e Blumberg.\n\nAlteração pupilar (C): não existe sinal de Fox pupilar; anisocoria sugere herniação/HIC.\n\nEquimose periumbilical (D): é o sinal de Cullen, que pode ocorrer em pancreatite e gravidez ectópica rota.\n\nDor ao elevar o braço contra resistência (E): são testes do manguito (Jobe, Neer), não sinal de Fox.",
    "tip": "Fox = inguinal; Cullen = umbigo; Grey-Turner = flancos — todos hemorragia retroperitoneal.",
    "reference": "Sabiston Textbook of Surgery, 21ª ed. — Pancreatite aguda.",
    "tags": [
      "sinal de Fox",
      "pancreatite aguda",
      "semiologia",
      "hemorragia retroperitoneal"
    ]
  },
  {
    "id": "iamspe2025-3",
    "topography": "14",
    "topic": "Parada cardiorrespiratória",
    "module": "Clínica Médica",
    "text": "Um homem de 55 anos sofre uma parada cardiorrespiratória durante esforço físico. Após o atendimento inicial, o eletrocardiograma mostra fibrilação ventricular como ritmo inicial. Qual é a causa cardíaca mais provável dessa parada cardiorrespiratória?",
    "options": [
      "Miocardite viral, frequentemente associada a bloqueios cardíacos completos.",
      "Infarto agudo do miocárdio, levando a isquemia miocárdica severa e arritmias malignas.",
      "Taponamento cardíaco, causando colapso hemodinâmico por compressão do coração.",
      "Dissecção aguda de aorta, resultando em tamponamento e colapso circulatório.",
      "Síndrome do QT longo, predispondo à taquiarritmia polimórfica."
    ],
    "correctAnswer": 1,
    "explanation": "Em adulto de meia-idade com parada súbita durante esforço e ritmo inicial de fibrilação ventricular, a causa mais provável é a doença arterial coronariana — isquemia aguda/infarto, que gera instabilidade elétrica e arritmias ventriculares malignas.\n\nA doença coronariana responde pela maioria das mortes súbitas cardíacas acima dos 35 anos.",
    "commentary": "Miocardite viral (A): causa morte súbita sobretudo em jovens; bloqueio total não leva a FV como mecanismo típico.\n\nTamponamento (C): costuma causar AESP, não FV.\n\nDissecção de aorta (D): também evolui com AESP/choque, e é bem menos frequente.\n\nQT longo (E): causa torsades em jovens, geralmente com história familiar; menos provável aos 55 anos.",
    "tip": "Morte súbita com FV acima dos 35 anos = coronária até prova em contrário.",
    "reference": "Diretriz da SBC sobre morte súbita / Atualização da Diretriz de RCP e ACE da SBC, 2019.",
    "tags": [
      "parada cardiorrespiratória",
      "fibrilação ventricular",
      "morte súbita",
      "infarto agudo do miocárdio"
    ]
  },
  {
    "id": "iamspe2025-4",
    "module": "Ciências Básicas",
    "text": "O propofol é um dos agentes anestésicos intravenosos mais utilizados atualmente. Qual o principal mecanismo de ação do propofol que explica seu efeito hipnótico?",
    "options": [
      "O propofol atua como agonista dos receptores NMDA, promovendo a inibição da transmissão sináptica.",
      "O propofol inibe a liberação de acetilcolina nos terminais sinápticos, diminuindo a excitabilidade neuronal.",
      "O propofol bloqueia os canais de sódio voltagem-dependentes, impedindo a despolarização das membranas neuronais.",
      "O propofol facilita a ligação do GABA aos seus receptores, aumentando a condutância de íons cloreto e hiperpolarizando a membrana celular.",
      "O propofol reduz a atividade da adenilciclase, diminuindo a concentração intracelular de AMPc e a atividade neuronal."
    ],
    "correctAnswer": 3,
    "explanation": "O propofol é um modulador positivo do receptor GABA-A: aumenta a afinidade e o tempo de abertura do canal de cloreto, hiperpolarizando o neurônio e produzindo hipnose. Em doses maiores ativa o canal diretamente.",
    "commentary": "Agonista NMDA (A): o NMDA é alvo da cetamina, e como antagonista, não agonista.\n\nInibição da liberação de acetilcolina (B): mecanismo da toxina botulínica, não de hipnóticos.\n\nBloqueio de canais de sódio (C): mecanismo dos anestésicos locais.\n\nRedução de AMPc (E): é via de receptores acoplados a Gi (ex.: α2-agonistas, opioides), não do propofol.",
    "tip": "Propofol, benzodiazepínicos, barbitúricos e etomidato → GABA-A; cetamina → antagonista NMDA.",
    "reference": "Miller's Anesthesia, 9ª ed. — Anestésicos intravenosos.",
    "tags": [
      "propofol",
      "GABA",
      "anestesia",
      "farmacologia"
    ]
  },
  {
    "id": "iamspe2025-5",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "O BNP é um biomarcador amplamente utilizado na prática clínica para o diagnóstico e manejo da insuficiência cardíaca. Qual das seguintes afirmações sobre o uso do BNP é correta?",
    "options": [
      "Níveis de BNP inferiores a 100 pg/mL praticamente excluem o diagnóstico de insuficiência cardíaca em pacientes com dispneia aguda.",
      "O BNP é um marcador exclusivo para insuficiência cardíaca, não sendo relevante em outras condições cardiovasculares.",
      "Níveis elevados de BNP não têm correlação com a gravidade da insuficiência cardíaca ou com desfechos clínicos.",
      "O BNP deve ser utilizado isoladamente para o diagnóstico da insuficiência cardíaca, sem considerar outros exames clínicos.",
      "A dosagem de BNP é irrelevante para o acompanhamento da resposta ao tratamento em pacientes com insuficiência cardíaca."
    ],
    "correctAnswer": 0,
    "explanation": "O BNP tem alto valor preditivo negativo: valores < 100 pg/mL (ou NT-proBNP < 300 pg/mL) no paciente com dispneia aguda tornam a insuficiência cardíaca muito improvável.\n\nAlém disso, o BNP se correlaciona com gravidade e prognóstico e ajuda a acompanhar o tratamento.",
    "commentary": "Exclusivo da IC (B): eleva-se também em síndrome coronariana, TEP, fibrilação atrial, doença renal e sepse.\n\nSem relação com gravidade (C): quanto maior o BNP, pior o prognóstico.\n\nUso isolado (D): sempre interpretar com clínica, ECG e ecocardiograma.\n\nIrrelevante no seguimento (E): a queda do BNP na alta se associa a melhor desfecho.",
    "tip": "BNP < 100 (ou NT-proBNP < 300) exclui IC aguda; obesidade reduz o BNP, insuficiência renal eleva.",
    "reference": "Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda (SBC, 2018) e atualização 2021.",
    "tags": [
      "BNP",
      "insuficiência cardíaca",
      "biomarcadores",
      "dispneia"
    ]
  },
  {
    "id": "iamspe2025-6",
    "topography": "2.2",
    "module": "Ciências Básicas",
    "text": "O mecanismo de ação da nitroglicerina como vasodilatador em doenças vasculares, incluindo sua aplicação clínica, é descrito corretamente por:",
    "options": [
      "A nitroglicerina é um antagonista dos receptores de angiotensina II, reduzindo a resistência vascular periférica e a pressão arterial.",
      "A nitroglicerina atua como um bloqueador dos canais de cálcio, diminuindo a entrada de cálcio nas células musculares lisas e causando vasodilatação.",
      "A nitroglicerina é um inibidor da enzima fosfodiesterase-5 (PDE-5), aumentando os níveis de GMPc e promovendo a vasodilatação nas artérias coronárias.",
      "A nitroglicerina é um doador de óxido nítrico (NO), que estimula a produção de GMPc nas células musculares lisas, levando à relaxação e vasodilatação dos vasos sanguíneos.",
      "A nitroglicerina atua como um bloqueador dos receptores beta-adrenérgicos, reduzindo a frequência cardíaca e promovendo a vasodilatação."
    ],
    "correctAnswer": 3,
    "explanation": "A nitroglicerina é um doador de óxido nítrico: o NO ativa a guanilato ciclase solúvel, aumenta o GMPc e leva ao relaxamento da musculatura lisa, sobretudo venosa (redução de pré-carga) e também coronariana. Por isso é usada na angina e no edema agudo de pulmão.",
    "commentary": "Antagonista de angiotensina II (A): mecanismo dos BRA (losartana).\n\nBloqueador de canais de cálcio (B): mecanismo de anlodipino, verapamil e diltiazem.\n\nInibidor de PDE-5 (C): sildenafila; aliás, a associação com nitrato é contraindicada por hipotensão grave.\n\nBetabloqueador (E): reduz frequência, mas não é o mecanismo dos nitratos.",
    "tip": "Nitrato + sildenafila = hipotensão grave (ambos elevam GMPc).",
    "reference": "Goodman & Gilman — As Bases Farmacológicas da Terapêutica, 13ª ed.",
    "tags": [
      "nitroglicerina",
      "óxido nítrico",
      "GMPc",
      "farmacologia"
    ]
  },
  {
    "id": "iamspe2025-7",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Ciências Básicas",
    "text": "O efeito anti-hipertensivo da Candesartana é mediado por:",
    "options": [
      "Inibição da enzima conversora de angiotensina.",
      "Bloqueio competitivo dos receptores AT1.",
      "Estimulação dos receptores de bradicinina.",
      "Redução da expressão do gene da proteína Gq/11.",
      "Aumento da atividade da enzima vasopeptidase."
    ],
    "correctAnswer": 1,
    "explanation": "A candesartana é um bloqueador do receptor AT1 da angiotensina II (BRA): bloqueia de forma competitiva (e insurmontável) a ação vasoconstritora e de liberação de aldosterona da angiotensina II.",
    "commentary": "Inibição da ECA (A): mecanismo de captopril e enalapril.\n\nEstimulação de bradicinina (C): o acúmulo de bradicinina é efeito dos IECA (e explica a tosse), não dos BRA.\n\nRedução da expressão de Gq/11 (D): BRA não alteram expressão gênica da proteína G.\n\nAumento da vasopeptidase (E): os fármacos dessa classe inibem neprilisina (sacubitril), não a ativam.",
    "tip": "Sufixo \"-sartana\" = bloqueio do AT1; sem tosse por bradicinina.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial, 2020.",
    "tags": [
      "candesartana",
      "bloqueador do receptor de angiotensina",
      "hipertensão",
      "farmacologia"
    ]
  },
  {
    "id": "iamspe2025-8",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Na fisiopatogenia do Diabetes Tipo 2, qual das seguintes afirmações descreve corretamente os mecanismos que levam à resistência à insulina?",
    "options": [
      "A resistência à insulina no Diabetes Tipo 2 é mediada pela inflamação crônica e aumento dos níveis de citocinas inflamatórias, como TNF-α e IL-6, que interferem na sinalização da insulina nos tecidos periféricos.",
      "A resistência à insulina é primariamente causada por uma mutação genética no receptor de insulina, resultando em uma resposta imune que destrói as células β pancreáticas.",
      "A resistência à insulina é um processo autoimune onde os anticorpos atacam diretamente as células produtoras de insulina, levando à deficiência absoluta de insulina.",
      "O aumento da síntese de glicose hepática devido à hiperatividade da via de gluconeogênese é o único fator contribuinte para a resistência à insulina no Diabetes Tipo 2.",
      "A resistência à insulina é exclusivamente resultado de uma deficiência na secreção de insulina pelas células β pancreáticas, sem influência de fatores periféricos."
    ],
    "correctAnswer": 0,
    "explanation": "No diabetes tipo 2, a obesidade visceral gera inflamação crônica de baixo grau: o tecido adiposo libera TNF-α, IL-6 e ácidos graxos livres, que ativam quinases (JNK, IKK) e fosforilam o IRS-1 em serina, bloqueando a sinalização da insulina no músculo, fígado e tecido adiposo.",
    "commentary": "Mutação no receptor com destruição de células β (B): mistura conceitos; destruição autoimune é do DM1.\n\nProcesso autoimune (C): descreve o DM1.\n\nGliconeogênese como único fator (D): é consequência e componente, mas não o único fator.\n\nExclusivamente deficiência secretória (E): o DM2 combina resistência periférica e falência progressiva da célula β.",
    "tip": "DM2 = resistência insulínica (inflamação/lipotoxicidade) + falência progressiva da célula β.",
    "reference": "Diretriz da Sociedade Brasileira de Diabetes, 2024.",
    "tags": [
      "diabetes tipo 2",
      "resistência à insulina",
      "fisiopatologia",
      "inflamação"
    ]
  },
  {
    "id": "iamspe2025-9",
    "topography": "2.1",
    "topic": "DPOC",
    "module": "Clínica Médica",
    "text": "No diagnóstico da Doença Pulmonar Obstrutiva Crônica (DPOC), a espirometria é considerada o exame padrão-ouro porque:",
    "options": [
      "Identifica o grau de hiperinsuflação pulmonar pela medida da capacidade residual funcional.",
      "Diferencia o padrão obstrutivo do padrão restritivo, com base no comportamento dos volumes.",
      "Avalia a capacidade vital forçada (CVF) e o volume expiratório forçado no 1º segundo (VEF1).",
      "Mensura a resistência das vias aéreas e a complacência pulmonar, característicos da DPOC.",
      "Quantifica a reversibilidade do distúrbio ventilatório após broncodilatador, confirmando o diagnóstico."
    ],
    "correctAnswer": 2,
    "explanation": "A espirometria é padrão-ouro para DPOC porque mede o VEF1 e a CVF, permitindo calcular a relação VEF1/CVF: valor < 0,70 após broncodilatador confirma limitação persistente ao fluxo aéreo, e o VEF1 classifica a gravidade (GOLD 1–4).",
    "commentary": "Capacidade residual funcional (A): a espirometria não mede volumes residuais; isso exige pletismografia ou diluição de gases.\n\nDiferenciar obstrutivo de restritivo pelos volumes (B): a restrição se confirma pela capacidade pulmonar total, não pela espirometria.\n\nResistência e complacência (D): medidas de pletismografia/mecânica respiratória.\n\nReversibilidade confirmando o diagnóstico (E): na DPOC a obstrução é persistente; a reversibilidade não confirma o diagnóstico.",
    "tip": "DPOC = VEF1/CVF < 0,70 pós-broncodilatador.",
    "reference": "GOLD 2024. SBPT — Diretrizes de DPOC, 2021.",
    "tags": [
      "DPOC",
      "espirometria",
      "VEF1",
      "diagnóstico"
    ]
  },
  {
    "id": "iamspe2025-10",
    "topography": "2.1",
    "module": "Clínica Médica",
    "text": "Paciente de 50 anos, com histórico de dispneia progressiva aos esforços, apresenta pressão arterial pulmonar média de 35 mmHg em repouso, medida por cateterismo cardíaco direito. Após investigação, é diagnosticada com Hipertensão Arterial Pulmonar (HAP) idiopática. Qual dos seguintes mecanismos fisiopatológicos é o principal responsável pela elevação da pressão arterial pulmonar na HAP?",
    "options": [
      "Aumento da pressão venosa pulmonar por disfunção ventricular esquerda.",
      "Aumento do débito cardíaco por shunt intracardíaco esquerda-direita.",
      "Obstrução mecânica da vasculatura pulmonar por êmbolos.",
      "Hipoventilação alveolar com hipoxemia crônica.",
      "Vasoconstrição e remodelamento vascular pulmonar."
    ],
    "correctAnswer": 4,
    "explanation": "A hipertensão arterial pulmonar (grupo 1) é uma vasculopatia pré-capilar: disfunção endotelial (menos NO e prostaciclina, mais endotelina) gera vasoconstrição, proliferação da íntima e da média e trombose in situ, aumentando a resistência vascular pulmonar.\n\nPor isso o tratamento usa vasodilatadores específicos (antagonistas de endotelina, inibidores de PDE-5, prostanoides).",
    "commentary": "Aumento da pressão venosa por disfunção de VE (A): é HP do grupo 2 (pós-capilar).\n\nShunt esquerda-direita (B): HAP associada a cardiopatia congênita, não idiopática.\n\nÊmbolos (C): HP tromboembólica crônica (grupo 4).\n\nHipoventilação com hipóxia (D): HP por doença pulmonar/hipóxia (grupo 3).",
    "tip": "HAP idiopática = vasoconstrição + remodelamento; PAPm > 20 mmHg com POAP ≤ 15 e RVP > 2 UW.",
    "reference": "Diretrizes ESC/ERS de Hipertensão Pulmonar, 2022.",
    "tags": [
      "hipertensão arterial pulmonar",
      "fisiopatologia",
      "endotelina",
      "remodelamento vascular"
    ]
  },
  {
    "id": "iamspe2025-11",
    "topography": "2.1",
    "topic": "Pneumonia comunitária",
    "module": "Clínica Médica",
    "text": "Paciente masculino, 45 anos, portador de pneumonia adquirida na comunidade com isolamento de Streptococcus pneumoniae resistente à penicilina (MIC >2μg/mL) em hemocultura, inicia tratamento com levofloxacino 750mg/dia. Após 72 horas, evolui com piora clínica e nova hemocultura evidencia aumento da MIC para levofloxacino de 0,5 para 4μg/mL. Na análise dos mecanismos moleculares de resistência às fluoroquinolonas e suas implicações terapêuticas, selecione a afirmativa correta:",
    "options": [
      "A mutação isolada no gene parC da topoisomerase IV confere resistência de alto nível à levofloxacino por ser seu alvo primário em gram-positivos, mantendo sensibilidade à delafloxacino.",
      "O desenvolvimento de resistência durante terapia sugere seleção de subpopulação com mutação prévia em gyrA, sendo improvável mutação de novo em parC no período de 72 horas.",
      "A presença de bomba de efluxo PmrA aumenta a CIM em 4 vezes quando associada à mutação em parC, mantendo atividade bactericida da moxifloxacino pela maior afinidade à DNA girase.",
      "O mecanismo stepwise de resistência inicia com mutação em gyrA seguida de parC em gram-positivos, exigindo dupla mutação para CIM >4μg/mL em isolados selvagens.",
      "A resistência por proteína Qnr plasmidial protege tanto a topoisomerase IV quanto a DNA girase, conferindo resistência cruzada a todas as quinolonas independente da geração."
    ],
    "correctAnswer": 3,
    "explanation": "No pneumococo, a resistência às fluoroquinolonas surge em degraus (stepwise): uma primeira mutação em um dos alvos (topoisomerase IV — parC — ou DNA girase — gyrA) eleva pouco a CIM, e a segunda mutação no outro alvo leva à resistência de alto nível. A dupla mutação explica CIM de 4 µg/mL ao levofloxacino.\n\nA alternativa D foi a do gabarito, embora descreva gyrA como primeiro passo; para levofloxacino no pneumococo o alvo primário costuma ser a topoisomerase IV (parC). O conceito central — necessidade de duas mutações para alto nível — é o que torna a alternativa a melhor.",
    "commentary": "Mutação isolada em parC com alto nível (A): uma mutação isolada confere apenas baixo nível de resistência.\n\nImprovável mutação de novo em 72 h (B): resistência emergente durante o tratamento por seleção de mutantes é possível nesse intervalo.\n\nMoxifloxacino preservado (C): com mutações em gyrA e parC há resistência cruzada às quinolonas respiratórias.\n\nQnr com resistência a todas as gerações (E): Qnr confere apenas baixo nível de resistência e é típico de gram-negativos.",
    "alert": "Gabarito discutível: a ordem das mutações na alternativa D (gyrA antes de parC) não é a habitual para levofloxacino no pneumococo; o gabarito valoriza a exigência de dupla mutação.",
    "tip": "Pneumococo + quinolona: 1 mutação = baixo nível; 2 mutações (parC + gyrA) = alto nível.",
    "reference": "Mandell, Douglas and Bennett's Principles and Practice of Infectious Diseases, 9ª ed. — Quinolonas.",
    "tags": [
      "pneumococo",
      "fluoroquinolonas",
      "resistência bacteriana",
      "levofloxacino"
    ]
  },
  {
    "id": "iamspe2025-12",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "No tratamento de infecção do trato urinário em gestantes, o antibiótico de escolha é considerado seguro em boa parte da gestação, mas deve ser evitado próximo ao termo devido ao risco de anemia hemolítica neonatal é:",
    "options": [
      "Cefalexina.",
      "Ciprofloxacino.",
      "Sulfametoxazol-trimetoprima.",
      "Doxiciclina.",
      "Nitrofurantoína."
    ],
    "correctAnswer": 4,
    "explanation": "A nitrofurantoína é uma das opções de primeira escolha para cistite e bacteriúria assintomática na gestação, mas deve ser evitada no termo (após 37–38 semanas) e no parto, porque pode causar anemia hemolítica no recém-nascido com deficiência de G6PD (imaturidade enzimática).",
    "commentary": "Cefalexina (A): segura durante toda a gestação, sem restrição no termo.\n\nCiprofloxacino (B): quinolonas são evitadas em toda a gestação (cartilagem).\n\nSulfametoxazol-trimetoprima (C): evita-se no 1º trimestre (antifolato) e no termo por kernicterus — o risco no termo é hiperbilirrubinemia, não \"considerado seguro em boa parte\" como opção de escolha.\n\nDoxiciclina (D): contraindicada (dentes e ossos fetais).",
    "tip": "Nitrofurantoína no termo = hemólise neonatal; sulfa no termo = kernicterus.",
    "reference": "FEBRASGO — Infecção urinária na gestação (Protocolo, 2021). Ministério da Saúde — Manual de Gestação de Alto Risco, 2022.",
    "tags": [
      "infecção urinária",
      "gestação",
      "nitrofurantoína",
      "antibióticos na gravidez"
    ]
  },
  {
    "id": "iamspe2025-13",
    "topography": "10",
    "topic": "Infecções sexualmente transmissíveis",
    "module": "Clínica Médica",
    "text": "Na abordagem clínica da gonorreia em adultos jovens, preencha corretamente as lacunas com os métodos diagnósticos e tratamentos indicados: _____ 1: O diagnóstico da infecção por Neisseria gonorrhoeae é confirmado principalmente pelo método laboratorial que utiliza amplificação de ácidos nucleicos. ______ 2: O tratamento de primeira linha para gonorreia não complicada é realizado com o uso de um antibiótico de terceira geração, administrado por via intramuscular em dose única. As lacunas são corretamente preenchidas, respectivamente, por:",
    "options": [
      "PCR, Ceftriaxona.",
      "Cultura bacteriana, Azitromicina.",
      "Teste rápido imunocromatográfico, Doxiciclina.",
      "PCR, Amoxicilina.",
      "Cultura bacteriana, Cefixima."
    ],
    "correctAnswer": 0,
    "explanation": "O diagnóstico de gonorreia é feito preferencialmente por teste de amplificação de ácidos nucleicos (NAAT/PCR), mais sensível que a cultura. O tratamento da forma não complicada é ceftriaxona intramuscular em dose única (cefalosporina de 3ª geração); no Brasil, o PCDT IST associa azitromicina 1 g para cobrir clamídia.",
    "commentary": "Cultura e azitromicina (B): cultura não é o método por amplificação, e azitromicina isolada não trata gonorreia.\n\nTeste rápido e doxiciclina (C): não há teste rápido de referência, e doxiciclina trata clamídia.\n\nPCR e amoxicilina (D): o gonococo é amplamente resistente às penicilinas.\n\nCultura e cefixima (E): cefixima é oral, e o método por amplificação é a PCR.",
    "tip": "Gonorreia: NAAT para diagnosticar; ceftriaxona IM dose única para tratar.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST, 2022.",
    "tags": [
      "gonorreia",
      "gonococo",
      "ceftriaxona",
      "IST"
    ]
  },
  {
    "id": "iamspe2025-14",
    "topography": "13",
    "topic": "Depressão maior",
    "module": "Clínica Médica",
    "text": "Paciente feminina, 25 anos, com diagnóstico de Transtorno Depressivo Maior, inicia tratamento com Fluoxetina 20mg/dia. Qual o principal mecanismo de ação da Fluoxetina na melhora dos sintomas depressivos?",
    "options": [
      "Inibição da recaptação de serotonina na fenda sináptica, aumentando sua disponibilidade.",
      "Bloqueio dos receptores dopaminérgicos D2, reduzindo a atividade dopaminérgica.",
      "Aumento da liberação de noradrenalina na fenda sináptica, promovendo efeito estimulante.",
      "Inibição da enzima monoaminoxidase (MAO), aumentando a disponibilidade de neurotransmissores.",
      "Potencialização da ação do GABA, principal neurotransmissor inibitório do sistema nervoso central."
    ],
    "correctAnswer": 0,
    "explanation": "A fluoxetina é um inibidor seletivo da recaptação de serotonina (ISRS): bloqueia o transportador de serotonina (SERT) no neurônio pré-sináptico, aumentando a serotonina disponível na fenda. O efeito antidepressivo depende de adaptações que levam de 2 a 4 semanas.",
    "commentary": "Bloqueio D2 (B): mecanismo dos antipsicóticos.\n\nAumento da liberação de noradrenalina (C): é mecanismo de anfetaminas/bupropiona (dopamina e noradrenalina) ou mirtazapina, não da fluoxetina.\n\nInibição da MAO (D): mecanismo dos IMAO (tranilcipromina).\n\nPotencialização do GABA (E): benzodiazepínicos.",
    "tip": "ISRS: resposta em 2–4 semanas; manter 6–12 meses após remissão.",
    "reference": "CANMAT 2023 — Diretrizes para transtorno depressivo maior.",
    "tags": [
      "fluoxetina",
      "ISRS",
      "depressão",
      "farmacologia"
    ]
  },
  {
    "id": "iamspe2025-15",
    "topography": "6.1",
    "topic": "Gota",
    "module": "Ciências Básicas",
    "text": "Preencha corretamente as lacunas com os nomes dos fármacos associados às seguintes descrições: _____ 1: Este medicamento é um potente inibidor da ciclooxigenase-1 (COX-1), reduzindo a síntese de prostaglandinas, sendo especialmente indicado em crises agudas de gota devido à sua ação anti-inflamatória de rápida resposta. ______ 2: Este fármaco inibe ambas as isoformas da ciclooxigenase (COX-1 e COX-2) de forma não seletiva, possuindo uma longa meia-vida que o torna ideal para condições inflamatórias crônicas como artrite reumatoide e osteoartrite. As lacunas são corretamente preenchidas, respectivamente, por:",
    "options": [
      "Piroxicam, Indometacina.",
      "Celecoxibe, Indometacina.",
      "Naproxeno, Piroxicam.",
      "Indometacina, Piroxicam.",
      "Diclofenaco, Naproxeno."
    ],
    "correctAnswer": 3,
    "explanation": "A indometacina é um AINE potente, de ação rápida, classicamente usado na crise aguda de gota (inibe fortemente a COX-1, além da COX-2). O piroxicam é um AINE não seletivo do grupo oxicam com meia-vida longa (cerca de 50 horas), permitindo dose única diária em doenças inflamatórias crônicas como artrite reumatoide e osteoartrite.",
    "commentary": "Piroxicam, indometacina (A): ordem invertida.\n\nCelecoxibe, indometacina (B): celecoxibe é seletivo para COX-2, não potente inibidor de COX-1.\n\nNaproxeno, piroxicam (C): o naproxeno é usado na gota, mas a descrição de \"potente inibidor de COX-1\" de uso clássico na crise é a da indometacina.\n\nDiclofenaco, naproxeno (E): naproxeno tem meia-vida intermediária (~14 h), não a mais longa.",
    "tip": "Oxicans (piroxicam, meloxicam) = meia-vida longa, dose única diária.",
    "reference": "Goodman & Gilman — As Bases Farmacológicas da Terapêutica, 13ª ed. — AINEs.",
    "tags": [
      "AINE",
      "indometacina",
      "piroxicam",
      "gota"
    ]
  },
  {
    "id": "iamspe2025-16",
    "topography": "3.2",
    "topic": "Insuficiência hepática aguda",
    "module": "Clínica Médica",
    "text": "No diagnóstico de insuficiência hepática aguda, o exame laboratorial que fornece uma medida direta da capacidade sintética do fígado e é fundamental para avaliar o prognóstico é:",
    "options": [
      "Dosagem do tempo de protrombina (TP) e cálculo do INR.",
      "Dosagem de bilirrubina direta e indireta.",
      "Níveis séricos de aspartato aminotransferase (AST) e alanina aminotransferase (ALT).",
      "Albumina sérica.",
      "Ultrassonografia abdominal com Doppler de vasos hepáticos."
    ],
    "correctAnswer": 0,
    "explanation": "O tempo de protrombina/INR mede fatores da coagulação produzidos pelo fígado com meia-vida curta (fator VII, horas). Por isso é o melhor marcador da função sintética na insuficiência hepática aguda e entra nos critérios prognósticos (King's College) e na definição (INR ≥ 1,5 com encefalopatia).",
    "commentary": "Bilirrubinas (B): refletem excreção/colestase, não síntese.\n\nAST/ALT (C): marcam lesão hepatocelular, não função; podem até cair na necrose maciça.\n\nAlbumina (D): mede síntese, mas tem meia-vida de ~20 dias e não muda no quadro agudo.\n\nUltrassom com Doppler (E): exame de imagem, não mede capacidade sintética.",
    "tip": "Função hepática aguda = INR; crônica = albumina.",
    "reference": "AASLD/EASL — Acute Liver Failure Guidelines, 2017.",
    "tags": [
      "insuficiência hepática aguda",
      "INR",
      "tempo de protrombina",
      "função hepática"
    ]
  },
  {
    "id": "iamspe2025-17",
    "topography": "3.1",
    "topic": "Gastrite",
    "module": "Clínica Médica",
    "text": "O paciente de 35 anos apresenta gastrite crônica associada à infecção por Helicobacter pylori. Qual é o regime terapêutico recomendado?",
    "options": [
      "Claritromicina 500mg + Metronidazol 500mg + Lansoprazol 30mg, durante 10 dias.",
      "Amoxicilina 1g + Metronidazol 500mg + Pantoprazol 40mg, durante 14 dias.",
      "Levofloxacino 500mg + Amoxicilina 1g + Esomeprazol 40mg, durante 10 dias.",
      "Claritromicina 500mg + Amoxicilina 1g + Omeprazol 20mg, durante 7 dias.",
      "Amoxicilina 1g + Claritromicina 500mg + Omeprazol 20mg, durante 14 dias."
    ],
    "correctAnswer": 4,
    "explanation": "O esquema de primeira linha no Brasil para H. pylori é a terapia tripla padrão com IBP + amoxicilina 1 g + claritromicina 500 mg, duas vezes ao dia, por 14 dias. Os 14 dias aumentam a taxa de erradicação em relação a 7 ou 10 dias.",
    "commentary": "Claritromicina + metronidazol + lansoprazol por 10 dias (A): não é o esquema inicial recomendado, e a duração é menor que a ideal.\n\nAmoxicilina + metronidazol (B): alternativa em alergia/ resistência, não primeira linha.\n\nLevofloxacino (C): reservado para resgate após falha.\n\nMesmo esquema por 7 dias (D): duração curta, com menor taxa de erradicação.",
    "tip": "H. pylori no Brasil: IBP + amoxicilina + claritromicina por 14 dias.",
    "reference": "IV Consenso Brasileiro sobre a Infecção pelo Helicobacter pylori (FBG, 2018).",
    "tags": [
      "H. pylori",
      "gastrite",
      "erradicação",
      "terapia tripla"
    ]
  },
  {
    "id": "iamspe2025-18",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Na administração de insulina Lantus (glargina) em pacientes com Diabetes Tipo 1, qual das seguintes afirmações descreve corretamente seu mecanismo de ação e aplicação clínica?",
    "options": [
      "A insulina Lantus é uma insulina de ação rápida que atinge seu pico de ação em 30 minutos, sendo ideal para controle glicêmico pós-prandial imediato.",
      "A insulina Lantus é uma insulina basal de ação prolongada que fornece níveis constantes de insulina por aproximadamente 24 horas, sem picos pronunciados, auxiliando no controle glicêmico basal.",
      "A insulina Lantus é uma insulina de ação intermediária que deve ser administrada duas vezes ao dia para manter o controle glicêmico basal.",
      "A insulina Lantus é um análogo de insulina que deve ser misturado com insulina de ação rápida para alcançar um efeito prolongado e um controle glicêmico pós-prandial.",
      "A insulina Lantus é uma insulina de ação ultra-rápida que atinge seu pico de ação em menos de 15 minutos, sendo ideal para correção rápida de hiperglicemia."
    ],
    "correctAnswer": 1,
    "explanation": "A glargina (Lantus) é um análogo de insulina basal de ação prolongada: precipita no tecido subcutâneo e é liberada lentamente, com ação de cerca de 24 horas e perfil praticamente sem pico. No DM1 é a insulina basal do esquema basal-bolus, aplicada uma vez ao dia.",
    "commentary": "Ação rápida com pico em 30 min (A): descreve análogos rápidos (lispro, asparte).\n\nIntermediária duas vezes ao dia (C): descreve a NPH.\n\nMisturar com rápida (D): a glargina não deve ser misturada na mesma seringa (pH ácido).\n\nUltrarrápida (E): descreve faster-asparte.",
    "tip": "Glargina: basal, sem pico, 1x/dia, não misturar com outras insulinas.",
    "reference": "Diretriz da Sociedade Brasileira de Diabetes, 2024 — Insulinoterapia no DM1.",
    "tags": [
      "insulina glargina",
      "diabetes tipo 1",
      "insulinoterapia",
      "insulina basal"
    ]
  },
  {
    "id": "iamspe2025-19",
    "topography": "4.1",
    "topic": "Doença renal crônica",
    "module": "Clínica Médica",
    "text": "Na avaliação clínica de um paciente com doença renal crônica, a presença de anemia está associada à/ao:",
    "options": [
      "Déficit de ferro decorrente de perda sanguínea oculta.",
      "Elevação dos níveis de ureia e creatinina séricos.",
      "Redução da produção de eritropoietina pelo rim.",
      "Distúrbios eletrolíticos, como hipercalemia e hiponatremia.",
      "Aumento da pressão arterial sistêmica e risco cardiovascular."
    ],
    "correctAnswer": 2,
    "explanation": "A anemia da doença renal crônica é normocítica e normocrômica e decorre principalmente da produção inadequada de eritropoietina pelos fibroblastos peritubulares renais. Contribuem também deficiência de ferro, inflamação (hepcidina) e menor sobrevida das hemácias.",
    "commentary": "Perda sanguínea oculta com déficit de ferro (A): contribui, mas não é o mecanismo principal.\n\nElevação de ureia e creatinina (B): marcam a perda de função, mas não causam a anemia diretamente.\n\nDistúrbios eletrolíticos (D): não causam anemia.\n\nPressão arterial e risco cardiovascular (E): a anemia piora o risco cardiovascular, não o contrário.",
    "tip": "Anemia da DRC: corrigir ferro antes de iniciar eritropoietina; alvo de Hb 10–11,5 g/dL.",
    "reference": "KDIGO Clinical Practice Guideline for Anemia in CKD, 2012.",
    "tags": [
      "doença renal crônica",
      "anemia",
      "eritropoietina",
      "nefrologia"
    ]
  },
  {
    "id": "iamspe2025-20",
    "topography": "2.1",
    "topic": "Asma",
    "module": "Clínica Médica",
    "text": "Na fisiopatogenia da asma brônquica, diversos mecanismos imunológicos e inflamatórios contribuem para a obstrução das vias aéreas. Qual das seguintes afirmações melhor descreve um dos principais mecanismos envolvidos na resposta asmática?",
    "options": [
      "A ativação de linfócitos T CD4+ do tipo Th1 é predominante e leva à produção de citocinas inflamatórias que causam broncoconstrição.",
      "A liberação de mediadores inflamatórios pelos mastócitos, como histamina e leucotrienos, resulta em broncoconstrição e aumento da permeabilidade vascular.",
      "A presença de neutrófilos é a principal característica da inflamação nas vias aéreas, contribuindo para a remodelação crônica das mesmas.",
      "A produção de IgG em resposta a alérgenos é o principal fator que desencadeia a hiperresponsividade brônquica.",
      "O aumento da secreção de muco é exclusivamente causado pela ativação de linfócitos T CD4+ do tipo Th17."
    ],
    "correctAnswer": 1,
    "explanation": "Na asma alérgica, a IgE ligada aos mastócitos reconhece o alérgeno e provoca degranulação imediata, com liberação de histamina, leucotrienos (C4, D4, E4) e prostaglandina D2. Esses mediadores causam broncoconstrição, edema por aumento da permeabilidade vascular e hipersecreção de muco.",
    "commentary": "Predomínio Th1 (A): a asma clássica é Th2 (IL-4, IL-5, IL-13).\n\nNeutrófilos como marca principal (C): a inflamação típica é eosinofílica; a neutrofílica é um fenótipo minoritário.\n\nIgG (D): o anticorpo da hipersensibilidade imediata é a IgE.\n\nMuco exclusivamente por Th17 (E): a hipersecreção depende sobretudo de IL-13 (Th2).",
    "tip": "Asma alérgica = Th2 + IgE + mastócitos + eosinófilos.",
    "reference": "GINA 2024. Abbas — Imunologia Celular e Molecular, 10ª ed.",
    "tags": [
      "asma",
      "mastócitos",
      "leucotrienos",
      "imunologia"
    ]
  },
  {
    "id": "iamspe2025-21",
    "topography": "3.3",
    "topic": "Coledocolitíase",
    "module": "Cirurgia",
    "text": "Uma paciente de 73 anos apresentou dor abdominal no hipocôndrio direito há seis dias, associada a mudança no padrão alimentar e perda de peso. Ao dar entrada no pronto-socorro, os exames laboratoriais mostraram os seguintes resultados: Hemoglobina 12,3 g/dL, leucócitos 12.630/mm³, bilirrubina total 1,3 mg/dL, bilirrubina direta 0,94 mg/dL, INR 1,0, fosfatase alcalina 215 U/L, GGT 748 U/L, amilase 97 U/L, ALT (TGP) 676 U/L, AST (TGO) 349 U/L, PCR 13,7 mg/L (VR<1,0), ureia 50 mg/dL e creatinina 1,25 mg/dL. Foi submetida à colecistectomia videolaparoscópica e optou-se por realizar uma colangiografia intraoperatória que resultou na imagem a seguir. Assinale a alternativa que corresponde ao diagnóstico encontrado:",
    "options": [
      "Tumor de papila.",
      "Lesão de via biliar.",
      "Coledocolitíase.",
      "Sem alterações.",
      "Colangite."
    ],
    "correctAnswer": 2,
    "image": "/images/iamspe2025-21.webp",
    "explanation": "Quadro de dor em hipocôndrio direito com padrão colestático (GGT 748, FA elevada, bilirrubina direta predominante) e elevação de transaminases sugere passagem/impactação de cálculo no colédoco. A colangiografia intraoperatória mostra falha de enchimento no colédoco distal, com dificuldade de passagem do contraste ao duodeno: coledocolitíase.",
    "commentary": "Tumor de papila (A): causaria icterícia progressiva, sem dor aguda, com estenose fixa e não imagem de cálculo.\n\nLesão de via biliar (B): apareceria como extravasamento de contraste ou interrupção da via.\n\nSem alterações (D): a imagem mostra falha de enchimento.\n\nColangite (E): é diagnóstico clínico (febre, icterícia, dor), não um achado de colangiografia.",
    "tip": "Falha de enchimento no colédoco na colangiografia = cálculo.",
    "reference": "ASGE Guideline on the management of choledocholithiasis, 2019. Sabiston, 21ª ed. — Vias biliares.",
    "tags": [
      "coledocolitíase",
      "colangiografia intraoperatória",
      "colecistectomia",
      "vias biliares"
    ]
  },
  {
    "id": "iamspe2025-22",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Conhecimento da anatomia da região inguinal é crucial para a realização de uma cirurgia segura e efetiva. Reconhecer e evitar lesão de estruturas nervosas no canal inguinal é a chave para evitar as chamadas inguinodínias. Qual nervo que, após cruzar o músculo oblíquo interno, passa pelo canal inguinal ao lado do cordão emergindo normalmente pelo orifício interno e terminando no orifício externo onde distribui fibras para inervação sensorial de raiz do pênis e escroto no homem e grandes lábios nas mulheres?",
    "options": [
      "Nervo íleo hipogástrico.",
      "Ramo genital do genitofemoral.",
      "Nervo íleo inguinal.",
      "Ramo femoral do genitofemoral.",
      "Nervo cutâneo lateral da coxa."
    ],
    "correctAnswer": 2,
    "explanation": "O nervo ilioinguinal perfura o oblíquo interno, entra no canal inguinal e corre junto ao cordão espermático (ou ligamento redondo), saindo pelo anel inguinal superficial para inervar a raiz do pênis, a parte anterior do escroto/grandes lábios e a face medial da coxa. É o nervo mais lesado nas herniorrafias, causa frequente de inguinodínia.",
    "commentary": "Ílio-hipogástrico (A): corre acima do canal, entre oblíquo interno e externo, e inerva a pele suprapúbica.\n\nRamo genital do genitofemoral (B): entra pelo anel interno junto ao cordão e inerva o cremaster, mas não \"cruza o oblíquo interno\".\n\nRamo femoral do genitofemoral (D): passa sob o ligamento inguinal e inerva a pele do trígono femoral.\n\nCutâneo lateral da coxa (E): inerva a face lateral da coxa (meralgia parestésica).",
    "alert": "O enunciado mistura características: \"emergindo pelo orifício interno\" lembra o ramo genital do genitofemoral, mas \"após cruzar o oblíquo interno\" e a inervação descrita indicam o ilioinguinal, que foi o gabarito.",
    "tip": "Ilioinguinal: dentro do canal, sobre o cordão — preservá-lo na herniorrafia.",
    "reference": "Netter — Atlas de Anatomia Humana. Sabiston, 21ª ed. — Hérnias.",
    "tags": [
      "anatomia inguinal",
      "nervo ilioinguinal",
      "hérnia inguinal",
      "inguinodínia"
    ]
  },
  {
    "id": "iamspe2025-23",
    "topography": "1.1",
    "topic": "TCE",
    "module": "Cirurgia",
    "text": "Paciente masculino, 88 anos, portador de hipertensão e diabetes, com histórico de cateterismo e colocação de stent há 2 anos, em uso de anticoagulante oral, foi trazido pelo cuidador após queda da própria altura em casa. Não apresentou perda de consciência desde a queda até a chegada ao hospital. Ao exame físico, apresenta hematoma subgaleal frontal à esquerda, sem alterações no exame respiratório e sem dor abdominal. Qual deve ser a conduta inicial?",
    "options": [
      "Observação do paciente internado por 48 horas para monitoramento de sinais neurológicos e verificar possível intervalo lúcido.",
      "Solicitar tomografia computadorizada de crânio para avaliação de lesões intracranianas.",
      "Encaminhar para ressonância magnética de crânio para melhor avaliação de possíveis hematomas subdurais crônicos.",
      "Iniciar profilaxia de anticonvulsivante devido ao risco aumentado de convulsões pela queda.",
      "Observação ambulatorial, com orientação para retornar caso apresente sintomas neurológicos ou piora clínica."
    ],
    "correctAnswer": 1,
    "explanation": "Idoso de 88 anos em uso de anticoagulante, com trauma craniano (hematoma subgaleal) após queda, tem indicação de tomografia de crânio mesmo com Glasgow 15 e sem perda de consciência: idade > 65 anos e anticoagulação são critérios de alto risco para hemorragia intracraniana (Canadian CT Head Rule e diretrizes de TCE leve).",
    "commentary": "Observação por 48 h sem imagem (A): atrasa o diagnóstico de hematoma; a imagem vem antes.\n\nRessonância (C): menos disponível e mais lenta; a TC é o exame inicial no trauma agudo.\n\nAnticonvulsivante profilático (D): não indicado sem lesão estrutural documentada.\n\nAlta com orientações (E): inadequada em idoso anticoagulado.",
    "tip": "TCE leve + anticoagulante ou idade ≥ 65 anos → TC de crânio.",
    "reference": "ATLS, 10ª ed. — Trauma cranioencefálico. Canadian CT Head Rule.",
    "tags": [
      "trauma cranioencefálico",
      "idoso",
      "anticoagulação",
      "tomografia de crânio"
    ]
  },
  {
    "id": "iamspe2025-24",
    "topography": "3.3",
    "topic": "Coledocolitíase",
    "module": "Cirurgia",
    "text": "Um paciente masculino de 85 anos deu entrada no pronto atendimento com queixa de icterícia há cerca de 5 dias e queda do estado geral. Relata perda ponderal de 1 kg na última semana, nega alteração das fezes, mas refere urina mais escura. Ao exame físico, o paciente está lúcido, orientado, ictérico (2+/4+), desidratado (1+/4+), com frequência cardíaca de 64 bpm. O abdome é globoso, flácido e indolor à palpação profunda, e o sinal de Murphy é negativo. Os exames laboratoriais mostraram os seguintes resultados: hemoglobina 15,1 g/dL, leucócitos 6040/mm³, plaquetas 175000/mm³, GGT 225 U/L, amilase 61 U/L, TGP 252 U/L, TGO 147 U/L, bilirrubina total 10,01 mg/dL, bilirrubina direta 7,68 mg/dL, bilirrubina indireta 2,33 mg/dL, PCR 0,9 mg/dL, ureia 36 mg/dL, potássio 4,2 mEq/L, creatinina 0,91 mg/dL e fosatase alcalina 189 U/L. A ultrassonografia abdominal revelou vesícula biliar de forma e dimensões normais, paredes finas e regulares, com imagens calculosas em seu interior, móveis a mudança de decúbito medindo 0,6 a 0,9cm e discreta dilatação da vias biliares intra-hepáticas, sem visualização do fator obstrutivo. Com base nas informações acima, qual exame de imagem deve ser solicitado na sequência para melhor avaliação do quadro clínico do paciente?",
    "options": [
      "Tomografia Computadorizada Abdominal com contraste.",
      "Colangiorressonância magnética.",
      "Radiografia de abdome simples.",
      "Cintilografia hepatobiliar.",
      "Novo ultrassom realizado por outro profissional."
    ],
    "correctAnswer": 1,
    "explanation": "Idoso com icterícia colestática (BD predominante, GGT e FA elevadas), colelitíase e dilatação discreta das vias intra-hepáticas sem fator obstrutivo visível ao ultrassom. O próximo passo é a colangiorressonância, exame não invasivo com alta acurácia para coledocolitíase e para avaliar outras causas de obstrução (neoplasia periampular, estenoses).",
    "commentary": "TC com contraste (A): menos sensível para cálculos no colédoco; útil se a suspeita principal fosse neoplasia.\n\nRadiografia simples (C): não avalia vias biliares.\n\nCintilografia (D): serve para colecistite aguda, não para obstrução biliar.\n\nNovo ultrassom (E): não acrescenta informação.",
    "tip": "Risco intermediário de coledocolitíase → colangiorressonância ou ecoendoscopia; alto risco → CPRE.",
    "reference": "ASGE Guideline on the management of choledocholithiasis, 2019.",
    "tags": [
      "icterícia obstrutiva",
      "colangiorressonância",
      "coledocolitíase",
      "vias biliares"
    ]
  },
  {
    "id": "iamspe2025-25",
    "topography": "16",
    "topic": "Nutrição cirúrgica",
    "module": "Cirurgia",
    "text": "Paciente feminino de 72 anos com queixa de perda ponderal de 7% do seu peso em 2 meses sem mudança do padrão alimentar, dor abdominal, adinamia, deu entrada no pronto atendimento com quadro obstrutivo agudo e foi diagnosticada com tumor de sigmóide. Foi submetida a retossigmoidectomia na urgência com anastomose primária e durante pós operatório evoluiu com quadro de íleo mais prolongado. Considerando a doença de base, o porte da cirurgia e o quadro atual, assinale a alternativa incorreta:",
    "options": [
      "Pelo NRS-2002 a paciente apresenta alto risco nutricional e deve receber intervenção nutricional precoce.",
      "Para melhora do íleo pós operatório deve-se hidratar paciente com parcimônia, não passando de 30ml/kg.",
      "Pelo NRS-2002 a paciente apresenta baixo risco nutricional e deve ser reavaliada semanalmente.",
      "Para melhora do íleo pós operatório deve-se iniciar deambulação precoce, o que também auxilia na prevenção de TVP.",
      "Para melhora do íleo pós operatório deve-se diminuir o uso de opiáceos."
    ],
    "correctAnswer": 2,
    "explanation": "A alternativa incorreta é a C. Pelo NRS-2002, a paciente tem perda de 7% do peso em 2 meses (>5% em 2 meses = 2 pontos), doença grave/cirurgia de grande porte e idade ≥ 70 anos (+1): soma ≥ 3, portanto risco nutricional, com indicação de terapia nutricional precoce.\n\nAs demais alternativas estão corretas e seguem o protocolo ERAS para íleo pós-operatório: hidratação restritiva, deambulação precoce e menos opioides.",
    "commentary": "Alto risco nutricional com intervenção precoce (A): correta.\n\nHidratação parcimoniosa (B): correta; sobrecarga hídrica causa edema de alça e prolonga o íleo.\n\nDeambulação precoce (D): correta; reduz íleo e TVP.\n\nReduzir opioides (E): correta; analgesia multimodal poupadora de opioide.",
    "tip": "NRS-2002 ≥ 3 = risco nutricional → iniciar terapia nutricional.",
    "reference": "ESPEN Guideline: Clinical nutrition in surgery, 2021. ERAS Society — Colorectal guidelines, 2018.",
    "tags": [
      "NRS-2002",
      "terapia nutricional",
      "íleo pós-operatório",
      "ERAS"
    ]
  },
  {
    "id": "iamspe2025-26",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Cirurgia",
    "text": "Paciente masculino, 54 anos, apresenta dor abdominal intensa irradiada para o tórax e dorso, com intensidade 10/10, associada a náuseas, porém sem vômitos. Ao exame físico, encontra-se afebril, anictérico, com PA 166x121 mmHg, FC 78 bpm, abdome globoso, tenso, doloroso difusamente, com ruídos hidroaéreos diminuídos. Exames laboratoriais: Hb19,4 g/dL, leucócitos 21.930/mm³, creatinina 2,81 mg/dL, ureia 92 mg/dL; bilirrubina total 1,45 mg/dL, bilirrubina direta 0,38 mg/dL, fosfatase alcalina 49 U/L, GGT 37 U/L, amilase 2234 U/L, lipase 2984 U/L, PCR 44 mg/L (VR<1,0). Aferida pressão intrabdominal 17mmHg. Realizada tomografia computadorizada para diagnóstico diferencial e obtida a imagem abaixo:\n\nConsiderando o diagnóstico do paciente, a conduta imediata deve ser:",
    "options": [
      "Drenagem percutânea.",
      "Expansão volêmica e transferência para UTI.",
      "Drenagem cirúrgica videolaparoscópica.",
      "Descompressão cirúrgica por laparotomia.",
      "Nenhuma das anteriores."
    ],
    "correctAnswer": 1,
    "image": "/images/iamspe2025-26.webp",
    "explanation": "Pancreatite aguda (amilase e lipase > 3x o normal) grave — hemoconcentração (Hb 19,4), leucocitose, insuficiência renal — com pressão intra-abdominal de 17 mmHg (hipertensão intra-abdominal grau II). A conduta imediata é ressuscitação volêmica guiada por metas e internação em UTI para monitorização da pressão intra-abdominal e das disfunções orgânicas.\n\nDescompressão cirúrgica só é considerada na síndrome compartimental refratária (PIA > 20 mmHg com nova disfunção que não responde a medidas clínicas).",
    "commentary": "Drenagem percutânea (A): indicada para coleções infectadas ou ascite volumosa, não no momento inicial.\n\nDrenagem videolaparoscópica (C): sem coleção a drenar nem infecção da necrose.\n\nLaparotomia descompressiva (D): reservada para síndrome compartimental abdominal refratária.\n\nNenhuma (E): há conduta adequada (B).",
    "tip": "PIA 12–20 mmHg = hipertensão intra-abdominal: tratar clinicamente; > 20 com disfunção nova = síndrome compartimental.",
    "reference": "Revised Atlanta Classification, 2012. WSES Guidelines for severe acute pancreatitis, 2019. WSACS 2013.",
    "tags": [
      "pancreatite aguda grave",
      "hipertensão intra-abdominal",
      "síndrome compartimental abdominal",
      "UTI"
    ]
  },
  {
    "id": "iamspe2025-27",
    "topography": "16",
    "topic": "Perfuração de víscera oca",
    "module": "Cirurgia",
    "text": "Paciente masculino, 68 anos, chega ao pronto-socorro com dor abdominal epigástrica intensa e súbita, associada a distensão abdominal há 1 dia. Relata um episódio de vômito, mas nega sangramentos, febre ou perda ponderal. Relata histórico de AVC hemorrágico há 10 anos e hipertensão, em uso de losartana. Ao exame físico apresentava abdome distendido, doloroso difusamente, DB positivo. Exames laboratoriais: Hemoglobina: 10,7 g/dL, Leucócitos: 8.880/mm³, Plaquetas: 197.000/mm³, Creatinina: 1,9 mg/dL, Ureia: 64 mg/dL, Sódio: 134 mEq/L, Potássio: 3,7 mEq/L, TGO: 28 U/L, TGP: 29 U/L, Amilase: 96 U/L, PCR: 13,4 mg/L (VR<1,0), Magnésio: 1,7 mg/dL. Realizou RX de abdome agudo com a imagem abaixo:\n\nQual deve ser a conduta imediata?",
    "options": [
      "Solicitar tomografia computadorizada de abdome para confirmação diagnóstica e avaliar a extensão da lesão.",
      "Iniciar antibioticoterapia de largo espectro e hidratação venosa, internação e observação.",
      "Laparotomia exploradora ou abordagem laparoscópica de urgência, devido à suspeita de perfuração.",
      "Manter jejum, realizar estabilização hemodinâmica e iniciar passagem de sonda nasogástrica para descompressão gástrica.",
      "Encaminhar para endoscopia digestiva alta de urgência para investigar a origem da dor abdominal."
    ],
    "correctAnswer": 2,
    "image": "/images/iamspe2025-27.webp",
    "explanation": "Idoso com dor epigástrica súbita e intensa, distensão e descompressão brusca positiva (peritonite). A radiografia mostra pneumoperitônio (ar livre sob o diafragma), indicando perfuração de víscera oca, provavelmente úlcera péptica. A conduta é cirúrgica de urgência (laparotomia ou laparoscopia), após estabilização inicial e antibiótico.",
    "commentary": "TC para confirmar (A): o diagnóstico já está feito; a TC atrasaria o tratamento.\n\nAntibiótico e observação (B): tratamento conservador é exceção (perfuração tamponada, paciente estável, sem peritonite).\n\nApenas jejum, estabilização e sonda (D): medidas de suporte, mas não substituem a cirurgia.\n\nEndoscopia (E): contraindicada na suspeita de perfuração (insuflação piora o pneumoperitônio).",
    "tip": "Pneumoperitônio + peritonite = cirurgia; endoscopia é contraindicada.",
    "reference": "WSES Guidelines on perforated peptic ulcer, 2020.",
    "tags": [
      "pneumoperitônio",
      "úlcera péptica perfurada",
      "abdome agudo perfurativo",
      "laparotomia"
    ]
  },
  {
    "id": "iamspe2025-28",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Durante uma hemicolectomia direita, existe a demanda por ligadura vascular, anastomose intestinal, e fechamento da aponeurose da parede abdominal. Aponte a alternativa que contém os fios de sutura mais adequados para esses tempos cirúrgicos, respectivamente:",
    "options": [
      "Poliamida, Algodão, Poliéster.",
      "Poliamida, Categute, Poliglecaprone.",
      "Algodão, Polietileno, Polidioxanona.",
      "Algodão, Poliéster, Poliglatina.",
      "Poliglatina, Poliamida, Polidioxanona."
    ],
    "correctAnswer": 4,
    "explanation": "Na hemicolectomia direita: ligadura vascular com fio absorvível sintético multifilamentar, como poliglactina (Vicryl), ou ligadura mecânica; anastomose intestinal com fio que mantém tensão adequada, como a poliamida (ou absorvível de longa duração); fechamento da aponeurose com fio monofilamentar absorvível de absorção lenta, a polidioxanona (PDS), que é o padrão atual para parede abdominal.",
    "commentary": "Poliamida, algodão, poliéster (A): algodão não é usado em anastomose.\n\nPoliamida, categute, poliglecaprone (B): categute perde força rápido demais e poliglecaprone não é para aponeurose.\n\nAlgodão, polietileno, polidioxanona (C): polietileno não é fio de anastomose.\n\nAlgodão, poliéster, poliglactina (D): poliglactina se absorve rápido demais para aponeurose.",
    "tip": "Aponeurose: PDS em sutura contínua, relação fio:ferida 4:1 (pequenos pontos).",
    "reference": "European Hernia Society Guidelines on the closure of abdominal wall incisions, 2015. Sabiston, 21ª ed.",
    "tags": [
      "fios de sutura",
      "hemicolectomia",
      "anastomose intestinal",
      "fechamento da parede abdominal"
    ]
  },
  {
    "id": "iamspe2025-29",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "Paciente feminina, 18 anos, procurou atendimento em UPA com queixa de dor abdominal em baixo ventre há 2 dias e recebeu antibioticoterapia com ciprofloxacina para infecção do trato urinário. Sem melhora dos sintomas após 3 dias de tratamento, procurou um hospital de referência apresentando piora da dor abdominal, além de náuseas e vômitos. Ao exame físico, a paciente estava descorada (1+/4+), desidratada (2+/4+), afebril ao toque, com abdome tenso e doloroso à palpação em flanco e fossa ilíaca direita, com sinal de Giordano negativo. Exames laboratoriais: Hemoglobina: 12,6 g/dL, Leucócitos: 16.260/mm³, Plaquetas: 260.000/mm³, Creatinina: 1,01 mg/dL, Ureia: 21,8 mg/dL, INR: 1,15, PCR: 23,9 mg/L (VR<1,0). Realizou tomografia computadorizada de abdome com contraste venoso para investigação que apresentou o seguinte achado. Dentre os diagnósticos diferenciais para esse caso, qual dos seguintes é o mais provável?",
    "options": [
      "Diverticulite de ceco.",
      "Doença inflamatória pélvica (DIP).",
      "Torção de cisto ovariano.",
      "Apendicite aguda.",
      "Infecção urinária complicada com pielonefrite."
    ],
    "correctAnswer": 3,
    "image": "/images/iamspe2025-29.webp",
    "explanation": "Jovem com dor em fossa ilíaca direita há vários dias, leucocitose, PCR elevada e falha do tratamento de \"infecção urinária\" (diagnóstico errado). A tomografia com contraste mostra apêndice espessado com densificação da gordura periapendicular, achados de apendicite aguda — a hipótese mais provável.",
    "commentary": "Diverticulite de ceco (A): rara em jovens e com divertículo identificável na TC.\n\nDIP (B): dor pélvica bilateral, corrimento, dor à mobilização do colo; a TC não mostra apêndice inflamado.\n\nTorção de cisto ovariano (C): dor súbita, ovário aumentado com cisto.\n\nPielonefrite (E): Giordano negativo e TC sem alteração renal.",
    "tip": "Dor em FID que \"não melhora com antibiótico para ITU\" — pense em apendicite.",
    "reference": "WSES Jerusalem Guidelines for acute appendicitis, 2020.",
    "tags": [
      "apendicite aguda",
      "tomografia de abdome",
      "dor em fossa ilíaca direita",
      "diagnóstico diferencial"
    ]
  },
  {
    "id": "iamspe2025-30",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Paciente feminina, 21 anos, após confraternização de fim de ano, apresenta sensação de alimento preso na garganta, odinofagia, sialorréia, regurgitação e náuseas (sem vômito). Compareceu ao pronto socorro onde realizou exames laboratoriais e de imagem. Exames laboratoriais: Hemoglobina 11,1 g/dL, Leucócitos 6.730/mm³, Plaquetas 151.000/mm³, PCR 1,23 mg/L (VR<1,0), Creatinina 0,65 mg/dL, Ureia 24 mg/dL, Sódio 139 mEq/L, Potássio 4,0 mEq/L, Bilirrubina Total 0,23 mg/dL, Amilase 62 U/L, INR 1,14. Endoscopia laudava esôfago com mucosa conservada até 20cm da ADS com laceração profunda onde encontra-se corpo estranho impactado. Retirado com auxílio de Roth Net sem intercorrências. Realizada também tomografia computadorizada de pescoço. Vide imagens abaixo. Qual deve ser a conduta imediata?",
    "options": [
      "NPO (nada por via oral), hidratação venosa, antibioticoterapia endovenosa, internação e avaliação para reintervenção endoscópica ou cirúrgica conforme evolução.",
      "Realizar esofagograma com contraste hidrossolúvel imediatamente para avaliar a extensão da lesão.",
      "Passagem de sonda nasogástrica e lavagem com soro fisiológico para limpar o esôfago.",
      "Alta com analgesia e antibiótico, com orientação de retorno caso haja piora dos sintomas.",
      "Encaminhar imediatamente para cirurgia para reparo esofágico primário, considerando o risco de mediastinite."
    ],
    "correctAnswer": 0,
    "image": "/images/iamspe2025-30.webp",
    "explanation": "Após retirada endoscópica de corpo estranho impactado com laceração profunda da mucosa esofágica, existe risco de perfuração/mediastinite. Sem sinais de perfuração franca, a conduta é jejum, hidratação venosa, antibiótico endovenoso, internação e vigilância, com reavaliação endoscópica ou cirúrgica conforme a evolução.",
    "commentary": "Esofagograma imediato (B): pode ser feito para pesquisar fístula, mas não é a conduta imediata isolada e a TC já foi realizada.\n\nSonda nasogástrica com lavagem (C): passagem às cegas pode ampliar a lesão.\n\nAlta (D): inadequada com laceração profunda.\n\nCirurgia imediata (E): reservada para perfuração com contaminação mediastinal ou falha do tratamento conservador.",
    "tip": "Laceração esofágica profunda sem perfuração franca → jejum, antibiótico e observação.",
    "reference": "ESGE Guideline — Removal of foreign bodies in the upper GI tract in adults, 2016.",
    "tags": [
      "corpo estranho",
      "esôfago",
      "laceração esofágica",
      "endoscopia"
    ]
  },
  {
    "id": "iamspe2025-31",
    "topography": "16",
    "topic": "Abdome agudo",
    "module": "Cirurgia",
    "text": "Homem, 47 anos, se apresenta ao Pronto Socorro com dor em fossa ilíaca esquerda há 1 dia sem febre ou demais sintomas. Nega episódios semelhantes ou cirurgias prévias. No exame físico, está em bom estado geral, normocárdico, afebril, abdome flácido, com dor localizada em fossa ilíaca esquerda, sem dor à descompressão brusca. Hemoglobina 14,8 g/dL (normal 12-16g/dL), Leucócitos 8750 s/ desvio (normal 6-10 mil), Proteína C Reativa 9 mg/L (normal até 5 mg/L). Realizada Tomografia, que observou a seguinte imagem. Aponte o tratamento mais adequado:",
    "options": [
      "internação para antibioticoterapia venosa.",
      "internação para procedimento cirúrgico de urgência.",
      "alta com antibioticoterapia oral.",
      "alta com sintomáticos por via oral.",
      "alta com tamoxifeno por via oral."
    ],
    "correctAnswer": 3,
    "image": "/images/iamspe2025-31.webp",
    "explanation": "Dor localizada em fossa ilíaca esquerda, bom estado geral, sem febre e sem leucocitose, com PCR pouco elevada. A tomografia mostra lesão ovalada com densidade de gordura e halo hiperdenso junto ao cólon (sinal do anel), típica de apendicite epiploica. É uma condição autolimitada: tratamento ambulatorial com analgésicos/anti-inflamatórios.",
    "commentary": "Antibiótico venoso (A): não há infecção bacteriana.\n\nCirurgia (B): não indicada; a regressão é espontânea em 1–2 semanas.\n\nAntibiótico oral (C): desnecessário.\n\nTamoxifeno (E): sem relação com a doença.",
    "tip": "Apendicite epiploica = sinal do anel na TC; trata com AINE e alta.",
    "reference": "Sabiston Textbook of Surgery, 21ª ed. — Cólon. Radiology: \"Epiploic appendagitis\" (Singh et al., 2005).",
    "tags": [
      "apendicite epiploica",
      "tomografia de abdome",
      "dor em fossa ilíaca esquerda",
      "tratamento conservador"
    ]
  },
  {
    "id": "iamspe2025-32",
    "topography": "7.1",
    "topic": "Trombose venosa profunda",
    "module": "Cirurgia",
    "text": "Mulher, 67 anos, deu entrada no Pronto Socorro com dor e edema de membro inferior direito associada a leve dispnéia. Tem antecedente de histerectomia com salpingo-ooforectomia bilateral videolaparoscópica por neoplasia de ovário há 6 dias, com alta hospitalar há 3 com medicação sintomática. À admissão, estava eupneica em ar ambiente, Sat O2 97%, PA 130 x 80 mmHg, Pulso 82 bpm. Ausculta pulmonar e cardíaca limpas. Abdome flácido, indolor, cicatrizes de bom aspecto. Edema de perna direita com dor à palpação dessa panturrilha, sem outras peculiaridades. Qual a primeira medida mais adequada para realização ainda no Pronto Socorro?",
    "options": [
      "Doppler Venoso de Membro Inferior direito.",
      "Dosagem de D-Dímero.",
      "Anticoagulação plena.",
      "Angiotomografia de Tórax.",
      "Gasometria venosa."
    ],
    "correctAnswer": 2,
    "explanation": "Pós-operatório recente de cirurgia oncológica pélvica, com dor e edema unilateral da panturrilha: probabilidade clínica alta de TVP (Wells ≥ 2). Quando a suspeita é alta e não há contraindicação, inicia-se anticoagulação plena enquanto se aguarda o Doppler, para não atrasar o tratamento. A dispneia leve com estabilidade não muda a conduta inicial.",
    "commentary": "Doppler (A): confirma o diagnóstico, mas não deve atrasar a anticoagulação na alta probabilidade.\n\nD-dímero (B): inútil no pós-operatório e em alta probabilidade (sempre elevado).\n\nAngiotomografia (D): pode ser indicada para TEP, mas a primeira medida é anticoagular.\n\nGasometria (E): não define conduta.",
    "alert": "Há debate sobre o momento: com Doppler disponível rapidamente, muitos serviços confirmam antes de anticoagular, sobretudo em pós-operatório de 6 dias (risco de sangramento). O gabarito seguiu a regra de anticoagular empiricamente na alta probabilidade.",
    "tip": "Alta probabilidade de TVP/TEP: anticoagular antes do exame confirmatório, se não houver contraindicação.",
    "reference": "CHEST Guideline — Antithrombotic therapy for VTE disease, 2021. ASH 2020.",
    "tags": [
      "trombose venosa profunda",
      "anticoagulação",
      "pós-operatório",
      "escore de Wells"
    ]
  },
  {
    "id": "iamspe2025-33",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Mulher, 52 anos, com dor abdominal e tumefação epigástrica há 4 horas, associada a náusea sem vômitos. Histórico de histerectomia laparotômica, herniorrafias umbilical e incisional suprapúbica. Ao exame físico, Regular estado geral, normocárdica, normotensa, desidratada 2+/4+. Abdome pouco distendido, com nodulação subcutânea dolorosa à meia distância entre cicatriz umbilical e apêndice xifóide, sem edema ou hiperemia, com alguma mobilidade sobre seu eixo em linha média da parede abdominal, compatível com hérnia não redutível. Com tal achado, assinale o tipo da hérnia referida, a complicação apresentada por sua clínica e sua respectiva conduta no Pronto Socorro:",
    "options": [
      "hérnia de Spiegel encarcerada; passagem de sonda nasogástrica e analgesia.",
      "hérnia supraumbilical estrangulada; herniorrafia de urgência.",
      "hérnia incisional encarcerada; tomografia de abdome.",
      "hérnia epigástrica encarcerada; herniorrafia de urgência.",
      "hérnia epigástrica encarcerada; tomografia de abdome."
    ],
    "correctAnswer": 3,
    "explanation": "Abaulamento doloroso na linha média entre umbigo e xifoide, irredutível, há 4 horas: hérnia epigástrica (defeito na linha alba) encarcerada. Sem sinais de estrangulamento, mas com dor e irredutibilidade, a conduta indicada pelo gabarito é a herniorrafia de urgência, pois hérnias pequenas da linha alba costumam conter gordura pré-peritoneal ou alça e o risco de sofrimento é alto.",
    "commentary": "Spiegel (A): ocorre na linha semilunar, lateral ao reto, não na linha média.\n\nSupraumbilical estrangulada (B): não há sinais de estrangulamento (hiperemia, toxemia, sinais sistêmicos).\n\nIncisional (C): a cicatriz descrita é suprapúbica e umbilical, não epigástrica.\n\nEpigástrica com TC (E): exame dispensável quando o diagnóstico clínico é claro.",
    "tip": "Linha alba entre umbigo e xifoide = hérnia epigástrica.",
    "reference": "Sabiston Textbook of Surgery, 21ª ed. — Hérnias da parede abdominal.",
    "tags": [
      "hérnia epigástrica",
      "hérnia encarcerada",
      "herniorrafia",
      "parede abdominal"
    ]
  },
  {
    "id": "iamspe2025-34",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Sobre as herniorrafias inguinais não-laparoscópicas, assinale a alternativa que aponte a técnica cirúrgica com seu respectivo nome:",
    "options": [
      "McVay – aproximação do tendão do m. transverso ao ligamento pectíneo.",
      "Shouldice – colocação de plug de tela em forma de cone no anel inguinal interno.",
      "Lichtenstein – colocação de tela sem tensão sob o trato iliopúbico e ligamento inguinal.",
      "Gilbert – sutura dos arcos musculoaponeuróticos do transverso abdominal e oblíquo interno ou tendão conjunto (quando presente) ao ligamento inguinal.",
      "Bassini - reparo imbricado multicamada da parede posterior do canal inguinal."
    ],
    "correctAnswer": 0,
    "explanation": "A técnica de McVay sutura o tendão conjunto/arco do transverso ao ligamento pectíneo (de Cooper), sendo útil também para hérnias femorais.",
    "commentary": "Shouldice com plug (B): Shouldice é reparo sem tela em 4 camadas imbricadas; plug é a técnica de Rutkow/Gilbert.\n\nLichtenstein sob o trato iliopúbico (C): a tela é fixada ao ligamento inguinal e ao tendão conjunto, sobre o assoalho, não sob o trato.\n\nGilbert com sutura dos arcos ao ligamento inguinal (D): descreve Bassini.\n\nBassini imbricado multicamada (E): descreve Shouldice.",
    "tip": "McVay = ligamento de Cooper; Bassini = ligamento inguinal; Shouldice = 4 camadas imbricadas.",
    "reference": "HerniaSurge — International guidelines for groin hernia management, 2018. Sabiston, 21ª ed.",
    "tags": [
      "hérnia inguinal",
      "herniorrafia",
      "técnica de McVay",
      "ligamento de Cooper"
    ]
  },
  {
    "id": "iamspe2025-35",
    "topography": "3.3",
    "topic": "Colecistite aguda",
    "module": "Cirurgia",
    "text": "Sexo feminino, 86 anos, hipertensa, diabética insulinodependente e com histórico de coronariopatia, é admitida no Pronto Socorro com história de dor em hipocôndrio direito há 4 dias, com piora progressiva associada a febre. À entrada, estava anictérica, hidratada, contactuante, plastrão doloroso em hipocôndrio direito, sinal de Murphy positivo. Ultrassonografia mostrou vesícula hiperdistendida, com cálculo impactado no infundíbulo e paredes delaminadas, e líquido pericolecístico, sem coleções ou dilatação de vias biliares. Exames laboratoriais com 21 mil leucócitos sem desvio, Plaquetas 95 mil, Proteína C Reativa 40mg/dL (VR<1,0). Bilirrubinas totais 1,5, Creatinina 1,8 mg/dL. Aponte o fator mais importante para considerar como Colecistite Aguda Grave segundo critérios de Tokyo 2018, e a conduta preconizada neste caso:",
    "options": [
      "Idade superior a 75 anos; Antibioticoterapia e Colangiopancreatografia Retrógrada Endoscópica em até 24 horas.",
      "Vesícula com paredes delaminadas; colecistectomia Laparotômica.",
      "Leucocitose acima de 18 mil; antibioticoterapia, com colecistectomia após 4 semanas.",
      "Proteína C Reativa > 100 mg/L (ou 10mg/dL); colecistectomia videolaparoscópica de urgência.",
      "Plaquetas < 100 mil; colecistostomia por punção."
    ],
    "correctAnswer": 4,
    "explanation": "Pelo Tokyo 2018, a colecistite é grave (grau III) quando há disfunção orgânica: plaquetas < 100.000 (hematológica), creatinina > 2,0 (renal), hipotensão, rebaixamento, PaO₂/FiO₂ < 300 ou INR > 1,5. A paciente tem plaquetas de 95 mil.\n\nIdosa com comorbidades graves (alto risco cirúrgico) e grau III: a conduta é antibiótico e drenagem da vesícula por colecistostomia percutânea, com colecistectomia eletiva depois, se possível.",
    "commentary": "Idade > 75 anos com CPRE (A): idade entra no escore de risco, não define gravidade; CPRE é para coledocolitíase/colangite.\n\nParedes delaminadas (B): é achado local de grau II, e laparotomia não é a conduta.\n\nLeucocitose > 18 mil (C): critério de grau II (moderada).\n\nPCR elevada (D): não é critério de Tokyo.",
    "tip": "Tokyo III = disfunção orgânica; alto risco → drenagem percutânea.",
    "reference": "Tokyo Guidelines 2018 (TG18) — Acute cholecystitis.",
    "tags": [
      "colecistite aguda",
      "critérios de Tóquio",
      "colecistostomia",
      "idoso"
    ]
  },
  {
    "id": "iamspe2025-36",
    "topography": "3.1",
    "topic": "Hemorragia digestiva alta",
    "module": "Cirurgia",
    "text": "A respeito das hemorragias gastrintestinais, aponte a alternativa correta:",
    "options": [
      "O ponto anatômico que separa as hemorragias altas das baixas é a válvula ileocecal.",
      "A etiologia de cerca de 60% das hemorragias digestivas é a doença ulcerosa péptica.",
      "A hemorragia digestiva baixa tende a ser mais grave que a alta.",
      "Dentre as doenças inflamatórias intestinais, a Doença de Crohn causa proporcionalmente mais hemorragia digestiva baixa do que a Retocolite Ulcerativa.",
      "Nos casos de sangramento de maior monta com instabilidade hemodinâmica, uma colonoscopia deve ser realizada dentro de até 6 horas da entrada."
    ],
    "correctAnswer": 1,
    "explanation": "A úlcera péptica é a principal causa de hemorragia digestiva alta, respondendo por cerca de metade a 60% dos casos. Foi a alternativa considerada correta.",
    "commentary": "Válvula ileocecal (A): o marco que separa HDA de HDB é o ângulo de Treitz.\n\nHDB mais grave (C): a HDA é mais frequentemente grave; a HDB costuma cessar espontaneamente.\n\nCrohn sangra mais que retocolite (D): a retocolite ulcerativa causa mais sangramento (acomete mucosa do reto contínua).\n\nColonoscopia em até 6 h na instabilidade (E): na HDB grave instável, primeiro se exclui fonte alta (EDA) e se considera angiotomografia; a colonoscopia é feita em até 24 h após preparo.",
    "alert": "A alternativa B fala em \"hemorragias digestivas\" em geral; o dado de ~50–60% vale para as hemorragias altas.",
    "tip": "Treitz separa alta de baixa; úlcera péptica é a principal causa de HDA.",
    "reference": "ACG Clinical Guideline — Upper GI and ulcer bleeding, 2021. ACG — Lower GI bleeding, 2023.",
    "tags": [
      "hemorragia digestiva",
      "úlcera péptica",
      "ângulo de Treitz",
      "endoscopia"
    ]
  },
  {
    "id": "iamspe2025-37",
    "topography": "16",
    "topic": "Trauma torácico",
    "module": "Cirurgia",
    "text": "Mulher de 87 anos é trazida por cuidadora à UPA onde você está de plantão após escorregar em tapete e cair com sua bengala sobre mesa de centro da sala de sua casa. A profissional nega trauma de crânio, porém a paciente tem dor intensa sobre parede torácica direita à inspiração. Ao exame físico, ela se apresenta em bom estado geral, fascies dolorosa, eupneica em ar ambiente, acianótica, PA 130 x 90 mmHg, pulso 82 bpm, frequência respiratória 14 incursões/minuto, Sat O2 94%. Inspeção do tórax mostra hematoma em linha axilar anterior direita, à altura do 6º arco costal, com mobilização adequada do arcabouço aos movimentos respiratórios; palpando, a paciente tem dor intensa e crepitação nesse osso. Ausculta pulmonar sem alterações. Diante do quadro apresentado, aponte a alternativa mais adequada no momento:",
    "options": [
      "Os dados apontados são suficientes para indicar internação em UTI para monitorização.",
      "Pela altura e lateralidade do hematoma, lesões traumáticas hepáticas devem ser afastadas.",
      "Ultrassonografia Point-of-Care neste caso pode ter utilidade devido às boas sensibilidade e especificidade para detecção das alterações esperadas.",
      "Devido à possibilidade de lesão óssea, o acionamento do médico Ortopedista de plantão é necessário.",
      "O manejo adequado da dor melhora a tolerância do paciente à respiração profunda e à tosse, porém não há redução do risco de pneumonia."
    ],
    "correctAnswer": 2,
    "explanation": "Idosa com trauma torácico fechado, dor e crepitação no 6º arco costal (provável fratura isolada), estável. O ultrassom point-of-care tem boa sensibilidade e especificidade para pneumotórax, hemotórax e até para a fratura costal, sendo útil na avaliação à beira-leito.",
    "commentary": "UTI (A): fratura costal única em paciente estável não exige UTI (indicações: ≥ 3 fraturas em idoso, tórax instável, piora respiratória).\n\nLesão hepática (B): o 6º arco anterior está acima do fígado; lesões hepáticas associam-se a fraturas dos arcos inferiores (9º–12º).\n\nOrtopedista (D): fratura de costela é manejada clinicamente.\n\nAnalgesia sem reduzir pneumonia (E): a boa analgesia reduz pneumonia, pois permite tossir e respirar fundo.",
    "tip": "Fratura de costela no idoso: analgesia é tratamento — previne pneumonia.",
    "reference": "ATLS, 10ª ed. — Trauma torácico. EAST Practice Management Guideline — Rib fractures, 2017.",
    "tags": [
      "fratura de costela",
      "trauma torácico",
      "idoso",
      "ultrassonografia point-of-care"
    ]
  },
  {
    "id": "iamspe2025-38",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Eviscerações e eventrações são complicações potencialmente graves de procedimentos cirúrgicos por via laparotômica. Assinale a alternativa correta sobre esses eventos:",
    "options": [
      "Na evisceração, a cobertura das vísceras com compressas úmidas até a reabordagem está atualmente contraindicada por aumento de lesões de delgado na manipulação.",
      "As complicações de sítio cirúrgico profundo têm associação com idade avançada, uso de anti inflamatórios não esteroidais e doença pulmonar subjacente.",
      "Ao diagnóstico de deiscência de aponeurose, sua correção deve ser realizada imediatamente.",
      "A deiscência de aponeurose abdominal é diagnosticada inicialmente por saída de secreção purulenta pela ferida operatória.",
      "O uso de cintas abdominais não interfere na incidência de eventrações e eviscerações, estando indicado para conforto e sensação de segurança do paciente no pós-operatório."
    ],
    "correctAnswer": 4,
    "explanation": "A literatura não mostra que cintas abdominais previnam eventração ou evisceração; seu uso no pós-operatório se justifica por conforto e sensação de segurança. Foi a alternativa considerada correta.",
    "commentary": "Compressas úmidas contraindicadas (A): cobrir as vísceras com compressas úmidas estéreis é a conduta até a reoperação.\n\nAINEs e infecção profunda (B): os fatores clássicos são obesidade, diabetes, desnutrição, tabagismo, corticoide; AINE não é fator estabelecido.\n\nCorreção imediata de toda deiscência (C): a deiscência sem evisceração pode ser manejada de forma eletiva (hérnia incisional).\n\nSaída de pus como sinal inicial (D): o sinal clássico de deiscência é a saída de líquido sero-hemático (\"água de carne\").",
    "tip": "Deiscência de aponeurose: saída de líquido sero-hemático pela ferida por volta do 5º–8º dia.",
    "reference": "Sabiston Textbook of Surgery, 21ª ed. — Complicações cirúrgicas. EHS Guidelines on abdominal wall closure, 2015.",
    "tags": [
      "evisceração",
      "eventração",
      "deiscência",
      "complicações pós-operatórias"
    ]
  },
  {
    "id": "iamspe2025-39",
    "topography": "4.1",
    "topic": "Nefrolitíase",
    "module": "Cirurgia",
    "text": "Homem, 42 anos, queixa de dor em fossa ilíaca direita de forte intensidade de início súbito associada a náusea sem vômitos há 2 horas, com irradiação para região inguinal ipsilateral, sem fatores de piora ou melhora. Ao exame físico, abdome flácido, leve desconforto à palpação de fossa ilíaca direita, sem plastrão palpável ou tumefações subcutâneas. Sinais de Blumberg e Giordano negativos. Foi medicado e apresentou alívio da dor. Hemograma com Hb 14,3 g/dL, Leucócitos 9580 s/ desvio. Proteína C Reativa 1,2 g/dL (normal <1,0). Urina I com hemácias 12 mil (normal <10 mil) e leucócitos 11 mil (normal < 10 mil), sem outros achados. Após ver a tomografia e confirmar a hipótese diagnóstica mais provável para este caso, cite o próximo passo para o tratamento:",
    "options": [
      "Antibioticoterapia com quinolona via oral e reavaliação em 48 horas.",
      "Videolaparoscopia diagnóstica com provável apendicectomia.",
      "Arteriografia armada para endoprótese de artéria ilíaca.",
      "Litotripsia extracorpórea.",
      "Alfa-bloqueador, anti-espasmódico + analgésicos, corticoides."
    ],
    "correctAnswer": 4,
    "image": "/images/iamspe2025-39.webp",
    "explanation": "Dor súbita e intensa em fossa ilíaca direita com irradiação para região inguinal, sem peritonite, Giordano negativo e hematúria discreta: cólica renal por cálculo ureteral. A TC confirma cálculo. O tratamento inicial é clínico: analgesia (AINE), antiespasmódico e alfa-bloqueador (tansulosina) como terapia expulsiva; o gabarito incluiu corticoide no esquema.",
    "commentary": "Quinolona oral (A): não há infecção urinária complicada.\n\nLaparoscopia com apendicectomia (B): o quadro e a TC não são de apendicite.\n\nEndoprótese ilíaca (C): sem aneurisma ou dissecção.\n\nLitotripsia extracorpórea (D): reservada para cálculos que não eliminam após terapia expulsiva ou maiores.",
    "alert": "O corticoide não é recomendado de rotina na terapia expulsiva pelas diretrizes atuais; a alternativa E foi considerada correta pelo conjunto (alfa-bloqueador + analgesia).",
    "tip": "Cálculo ureteral < 10 mm sem infecção: AINE + tansulosina e reavaliação.",
    "reference": "EAU Guidelines on Urolithiasis, 2024. AUA Surgical Management of Stones, 2016.",
    "tags": [
      "cólica renal",
      "urolitíase",
      "terapia médica expulsiva",
      "tansulosina"
    ]
  },
  {
    "id": "iamspe2025-40",
    "topography": "3.1",
    "topic": "Diverticulose/diverticulite",
    "module": "Cirurgia",
    "text": "Paciente masculino de 56 anos, sabidamente portador de doença diverticular dos cólons, apresenta dor abdominal tipo cólica há 5 dias, com diminuição do apetite e procurou atendimento para investigação. Ao exame físico apresentava dor à palpação profunda em fossa ilíaca esquerda, sem massas palpáveis, com DB negativo. Foram realizados exames laboratoriais: Hemoglobina: 12,6 g/dL, Leucócitos: 16.260/mm³, Plaquetas: 260.000/mm³, Creatinina: 1,2 mg/dL, Ureia: 21,8 mg/dL, PCR: 23,9 mg/L (VR: <1,0 mg/L). Realizada tomografia computadorizada de abdome com contraste, mostrando imagem de coleção de 5,6cm de tamanho justa-cólico, sem pneumoperitônio livre, conforme imagem abaixo: Qual deve ser a conduta inicial para esse paciente?",
    "options": [
      "Drenagem percutânea da coleção guiada por imagem, antibioticoterapia de amplo espectro e observação hospitalar.",
      "Antibioticoterapia ambulatorial e orientação para retorno ao hospital se houver piora dos sintomas.",
      "Laparotomia exploradora de urgência para drenagem cirúrgica e ressecção segmentar do cólon acometido.",
      "Observação hospitalar com hidratação venosa e controle de dor, sem necessidade de drenagem inicial.",
      "Realização de colonoscopia imediata para avaliar a extensão da doença diverticular e excluir outras causas de infecção."
    ],
    "correctAnswer": 0,
    "image": "/images/iamspe2025-40.webp",
    "explanation": "Diverticulite aguda complicada com abscesso pericólico de 5,6 cm, sem pneumoperitônio livre (Hinchey Ib/II). Abscessos maiores que 3–4 cm devem ser drenados por via percutânea guiada por imagem, associando antibiótico de amplo espectro e internação.",
    "commentary": "Antibiótico ambulatorial (B): adequado apenas para diverticulite não complicada.\n\nLaparotomia de urgência (C): indicada em peritonite purulenta/fecal (Hinchey III–IV) ou falha da drenagem.\n\nObservação sem drenagem (D): abscesso grande não resolve só com antibiótico.\n\nColonoscopia imediata (E): contraindicada na fase aguda (risco de perfuração); faz-se após 6–8 semanas.",
    "tip": "Abscesso diverticular > 4 cm → drenagem percutânea + antibiótico.",
    "reference": "WSES Guidelines for left colon acute diverticulitis, 2020. ASCRS Clinical Practice Guidelines, 2020.",
    "tags": [
      "diverticulite aguda",
      "abscesso",
      "drenagem percutânea",
      "classificação de Hinchey"
    ]
  },
  {
    "id": "iamspe2025-41",
    "topography": "5.1",
    "topic": "Mioma uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 34 anos, nuligesta com desejo reprodutivo, apresenta sangramento uterino anormal há 3 anos, refratário ao tratamento clínico medicamentoso. Realizou ressonância nuclear magnética de pelve e histeroscopia diagnóstica evidenciando: útero pouco aumentado de volume, com mioma submucoso classificação da FIGO tipo 1, medindo 3,5cm, manto externo até a serosa com 1,5cm de espessura. A base do nódulo ocupa 2/3 da cavidade endometrial e está localizada na parede fúndica anterior. Segundo a classificação proposta por Lasmar conhecida como STEP - W (Size, Topography, Extension, Penetration - lateral Wall), qual é a melhor conduta para essa paciente:",
    "options": [
      "Inserção de DIU medicado com progesterona.",
      "Miomectomia histeroscópica em tempo único, pois trata-se de miomectomia com baixa complexidade.",
      "Miomectomia histeroscópica precedida de preparo com análogo do GnRH e/ou cirurgia em 2 tempos, trata-se de miomectomia complexa.",
      "Miomectomia por via não histeroscópica.",
      "Histerectomia total abdominal, não sendo possível tratamento conservador."
    ],
    "correctAnswer": 2,
    "explanation": "Pela classificação STEP-W de Lasmar, cada parâmetro recebe pontos: tamanho 3,5 cm (> 2–5 cm = 1), topografia (terço inferior/médio/superior), extensão da base 2/3 da parede (= 1), penetração FIGO 1 (≤ 50% intramural = 1) e parede lateral. A soma neste caso fica entre 5 e 6, o que define miomectomia histeroscópica complexa: indica-se preparo com análogo do GnRH e/ou cirurgia em dois tempos.",
    "commentary": "DIU hormonal (A): sangramento refratário com mioma submucoso de 3,5 cm em paciente com desejo reprodutivo pede ressecção.\n\nTempo único de baixa complexidade (B): seria para escore 0–4.\n\nVia não histeroscópica (D): indicada para escore ≥ 7.\n\nHisterectomia (E): contraria o desejo reprodutivo e há opção conservadora.",
    "tip": "STEP-W: 0–4 histeroscopia simples; 5–6 complexa (GnRH/dois tempos); ≥ 7 outra via.",
    "reference": "Lasmar RB et al. — Submucous myomas: a new presurgical classification (STEPW), 2005. FEBRASGO — Miomatose uterina, 2021.",
    "tags": [
      "mioma submucoso",
      "histeroscopia",
      "classificação STEP-W",
      "sangramento uterino anormal"
    ]
  },
  {
    "id": "iamspe2025-42",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 16 anos apresenta caracteres sexuais secundários externos normais associados à amenorréia primária. Realizou RNM de pelve que demonstra agenesia do terço superior da vagina e ausência da imagem do útero, ovários sem alterações. Qual a principal hipótese diagnóstica?",
    "options": [
      "Síndrome de Mayer-Rokitansky-Kuster-Hauser.",
      "Síndrome de Turner (45,X).",
      "Síndrome de Morris.",
      "Síndrome de Swyer.",
      "Disgenesia gonadal completa (46,XY)."
    ],
    "correctAnswer": 0,
    "explanation": "Adolescente com caracteres sexuais secundários normais (ovários funcionantes), amenorreia primária, ausência de útero e agenesia dos dois terços superiores da vagina: síndrome de Mayer-Rokitansky-Küster-Hauser (agenesia mülleriana), cariótipo 46,XX.",
    "commentary": "Turner (B): hipogonadismo hipergonadotrófico, com ausência de caracteres sexuais e útero presente.\n\nMorris (C): insensibilidade androgênica — mamas presentes, mas pelos pubianos escassos, testículos e cariótipo 46,XY.\n\nSwyer (D): disgenesia gonadal 46,XY com útero presente e sem desenvolvimento puberal.\n\nDisgenesia gonadal completa 46,XY (E): é o próprio Swyer.",
    "tip": "Sem útero + mamas + pelos normais = Rokitansky; sem útero + mamas + sem pelos = Morris.",
    "reference": "FEBRASGO — Amenorreia primária. Speroff — Endocrinologia Ginecológica Clínica e Infertilidade, 9ª ed.",
    "tags": [
      "amenorreia primária",
      "síndrome de Mayer-Rokitansky-Küster-Hauser",
      "agenesia mülleriana",
      "ginecologia"
    ]
  },
  {
    "id": "iamspe2025-43",
    "topography": "5.1",
    "topic": "Vaginose bacteriana",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente com queixa de corrimento vaginal amarelado, de odor fétido e prurido vaginal. Referia ainda que o odor piorava após manter relações sexuais. O exame bacterioscópico do conteúdo vaginal revelou a presença de “clue cells”. Qual o provável agente etiológico desta vaginite?",
    "options": [
      "Candida albicans.",
      "Trichomonas vaginalis.",
      "Gardnerella vaginalis.",
      "HPV.",
      "E. coli."
    ],
    "correctAnswer": 2,
    "explanation": "Corrimento com odor fétido que piora após a relação sexual (liberação de aminas pelo pH alcalino do sêmen) e clue cells na bacterioscopia: vaginose bacteriana, associada à Gardnerella vaginalis.",
    "commentary": "Candida (A): corrimento grumoso, sem odor, prurido intenso.\n\nTrichomonas (B): corrimento amarelo-esverdeado bolhoso, colo em framboesa; protozoário móvel no exame a fresco.\n\nHPV (D): causa verrugas e lesões precursoras, não vaginite.\n\nE. coli (E): não é agente de vaginite habitual.",
    "tip": "Clue cells + teste das aminas positivo + pH > 4,5 = vaginose bacteriana (critérios de Amsel).",
    "reference": "Ministério da Saúde — PCDT IST, 2022. FEBRASGO — Vulvovaginites, 2021.",
    "tags": [
      "vaginose bacteriana",
      "gardnerella",
      "clue cells",
      "corrimento vaginal"
    ]
  },
  {
    "id": "iamspe2025-44",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 43 anos com 3 filhos vivos foi submetida a colposcopia e biópsia de colo uterino por colpocitologia oncótica NIC 3. A biópsia revelou carcinoma epidermóide in situ. O exame ginecológico era normal e os paramétrios livres. Foi submetida a histerectomia total abdominal. O exame anatomopatológico revelou corpo uterino normal e colo com carcinoma epidermóide invasivo com mais de 5mm de profundidade. Pode-se concluir que:",
    "options": [
      "A conduta foi correta e a paciente deve ser considerada curada.",
      "A conduta foi correta e a paciente deve receber radioterapia pélvica adjuvante.",
      "A conduta foi inadequada, deveria ter sido feito cirurgia de Wertheim Meigs, visto que a biópsia da colposcopia já mostrava carcinoma “in situ”.",
      "A conduta foi inadequada, deveria ter sido feito conização de colo uterino para definição diagnóstica e melhor escolha terapêutica.",
      "A conduta foi inadequada, pois carcinoma epidermóide “in situ” tem ótima resposta ao tratamento radioterápico exclusivo."
    ],
    "correctAnswer": 3,
    "explanation": "Biópsia dirigida mostrando carcinoma in situ não afasta invasão. Antes de definir o tratamento, a conização é obrigatória para excluir doença invasora. A histerectomia simples feita sem conização deixou a paciente com carcinoma invasivo (> 5 mm, estádio IB1 ou maior) tratado de forma inadequada (sem paramétrios e linfonodos).",
    "commentary": "Curada (A): carcinoma invasor com > 5 mm exige tratamento complementar.\n\nConduta correta com radioterapia (B): a conduta foi errada, embora a radioterapia adjuvante possa ser necessária agora.\n\nWertheim-Meigs pelo in situ (C): carcinoma in situ não justifica cirurgia radical.\n\nRadioterapia para in situ (E): o in situ é tratado com conização/ excisão.",
    "tip": "NIC 3 ou in situ na biópsia → conização antes de qualquer histerectomia.",
    "reference": "INCA — Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero, 2016. FIGO 2018.",
    "tags": [
      "câncer de colo do útero",
      "carcinoma in situ",
      "conização",
      "NIC 3"
    ]
  },
  {
    "id": "iamspe2025-45",
    "topography": "5.1",
    "topic": "Câncer de endométrio",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 58 anos, apresentou sangramento pós menopausa e procurou seu ginecologista. Ao exame clínico foi observado pequeno sangramento escuro exteriorizando-se pelo orifício externo do colo, sem outras alterações. Qual a principal hipótese diagnóstica e qual exame complementar deve ser solicitado?",
    "options": [
      "Hiperplasia endometrial, ultrassonografia pélvica transvaginal.",
      "Câncer de endométrio, histeroscopia diagnóstica com biópsia.",
      "Endometrite crônica, cultura de secreção vaginal.",
      "Câncer de colo uterino, colposcopia com biópsia.",
      "Atrofia endometrial, ultrassonografia pélvica transvaginal."
    ],
    "correctAnswer": 4,
    "explanation": "Sangramento pós-menopausa: a causa mais frequente é a atrofia endometrial, e o primeiro exame é a ultrassonografia transvaginal para medir a espessura endometrial (≤ 4 mm torna câncer improvável; > 4 mm indica biópsia/histeroscopia).\n\nO gabarito priorizou a causa mais comum e o exame inicial.",
    "commentary": "Hiperplasia com USG (A): é causa possível, mas menos frequente que atrofia.\n\nCâncer de endométrio com histeroscopia (B): é a hipótese que se deve excluir, mas o primeiro passo é a USG.\n\nEndometrite com cultura (C): rara após a menopausa.\n\nCâncer de colo com colposcopia (D): o sangue sai pelo orifício externo e o colo é normal; a origem é endometrial.",
    "alert": "Alguns serviços consideram o câncer de endométrio a hipótese principal a afastar em todo sangramento pós-menopausa; o gabarito valorizou a causa mais frequente (atrofia).",
    "tip": "Sangramento pós-menopausa: USG transvaginal; endométrio > 4 mm → biópsia.",
    "reference": "ACOG Committee Opinion 734 — Postmenopausal bleeding, 2018. FEBRASGO — Sangramento pós-menopausa.",
    "tags": [
      "sangramento pós-menopausa",
      "atrofia endometrial",
      "ultrassonografia transvaginal",
      "câncer de endométrio"
    ]
  },
  {
    "id": "iamspe2025-46",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma mulher de 55 anos, assintomática, sem histórico familiar de câncer de mama e sem outros fatores de risco, procura atendimento para realizar seu check-up anual. Sobre o rastreamento mamográfico no Brasil, segundo o protocolo do Ministério da Saúde, assinale a alternativa correta:",
    "options": [
      "O Ministério da Saúde recomenda mamografia anual para todas as mulheres a partir dos 40 anos.",
      "O rastreamento mamográfico deve ser iniciado aos 50 anos, com periodicidade bienal, para mulheres de risco habitual.",
      "Mulheres com histórico familiar de câncer de mama devem realizar mamografia de rastreamento anualmente, independentemente da idade.",
      "O Ministério da Saúde recomenda rastreamento mamográfico para mulheres acima de 70 anos, mesmo aquelas saudáveis.",
      "A realização de mamografia de rastreamento deve ser feita somente em mulheres que apresentam sinais ou sintomas suspeitos de câncer de mama."
    ],
    "correctAnswer": 1,
    "explanation": "O Ministério da Saúde/INCA recomenda mamografia de rastreamento para mulheres de risco habitual dos 50 aos 69 anos, a cada dois anos. A paciente, com 55 anos e sem fatores de risco, se enquadra nesse grupo.",
    "commentary": "Anual a partir dos 40 (A): é recomendação de sociedades (SBM, FEBRASGO, CBR), não do Ministério da Saúde.\n\nHistórico familiar anual independentemente da idade (C): mulheres de alto risco têm rastreamento individualizado, mas não \"em qualquer idade\" pelo protocolo do MS.\n\nAcima de 70 anos (D): o MS não recomenda rastreamento rotineiro após os 69 anos.\n\nSó com sintomas (E): isso é diagnóstico, não rastreamento.",
    "tip": "MS: mamografia bienal dos 50 aos 69 anos; sociedades: anual a partir dos 40.",
    "reference": "INCA — Diretrizes para a Detecção Precoce do Câncer de Mama no Brasil, 2015.",
    "tags": [
      "rastreamento",
      "câncer de mama",
      "mamografia",
      "MS"
    ]
  },
  {
    "id": "iamspe2025-47",
    "topography": "5.1",
    "topic": "Câncer de ovário",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 46 anos previamente hígida procura assistência médica devido à aumento do volume abdominal, associado à dor e constipação há 1 mês. Nega febre ou outros sintomas. Ao exame físico apresenta abdômen distendido, endurecido, doloroso à palpação difusa, sinal de piparote positivo. USG transvaginal com complementação abdominal evidenciando grande quantidade de líquido livre na cavidade, tumorações complexas bilateralmente em região de anexos, medindo 7cm à direita e 11cm à esquerda, septos grosseiros com vascularização com baixo índice de resistência, exibindo vegetações parietais no seu interior, útero de tamanho e morfologia dentro da normalidade. Traz exames de rotina ginecológica realizada 6 meses antes, sem alterações. Qual a hipótese diagnóstica e a conduta mais adequada?",
    "options": [
      "Cisto ovariano hemorrágico roto / Ooforoplastia bilateral videolaparoscópica.",
      "Câncer de ovário / videolaparoscopia diagnóstica com biópsia de congelação (ovariana ou de implantes peritoniais). Se biópsia positiva para malignidade, avaliar citorredução máxima R0 (“debulking”). Caso não seja tecnicamente possível, indicado quimioterapia neoadjuvente.",
      "Câncer de ovário / laparotomia exploradora para histerectomia total com salpingooforectomia bilateral. Aguardar resultado de biópsia de parafina para definição de adjuvância.",
      "Endometriose profunda com endometriomas bilaterais / Ooforoplastia bilateral videolaparoscópica com ressecção cirúrgica de focos de endometriose e inserção de DIU medicado com progesterona para bloqueio da menstruação e controle de sintomas.",
      "Cistadenoma mucinoso de ovário roto / Ooforectomia bilateral laparotômica, com lavagem exaustiva da cavidade. Risco de choque tireotóxico devido à mucina ter comportamento biológico semelhante ao hormônio tireoidiano."
    ],
    "correctAnswer": 1,
    "explanation": "Massas anexiais bilaterais, complexas, com septos grosseiros, vegetações vascularizadas de baixa resistência e ascite volumosa: câncer de ovário até prova em contrário. A abordagem atual é a laparoscopia diagnóstica com biópsia de congelação, que confirma a malignidade e avalia a ressecabilidade (escore de Fagotti). Se for possível citorredução completa (R0), opera-se; caso contrário, faz-se quimioterapia neoadjuvante seguida de cirurgia de intervalo.",
    "commentary": "Cisto hemorrágico roto (A): não explica vegetações vascularizadas, bilateralidade e ascite volumosa.\n\nHisterectomia com anexectomia e aguardar parafina (C): o estadiamento cirúrgico do câncer de ovário exige omentectomia, linfadenectomia e citorredução, decididas pela congelação no mesmo ato.\n\nEndometriose (D): endometriomas têm conteúdo homogêneo em vidro fosco, sem vegetações vascularizadas nem ascite.\n\nCistadenoma mucinoso roto com choque tireotóxico (E): a ruptura causa pseudomixoma; tireotoxicose ocorre no struma ovarii.",
    "tip": "Ascite + massa complexa bilateral com vegetações = câncer de ovário; avaliar ressecabilidade antes de operar.",
    "reference": "NCCN Guidelines — Ovarian Cancer, 2024. FEBRASGO — Câncer de ovário.",
    "tags": [
      "câncer de ovário",
      "massa anexial",
      "citorredução",
      "quimioterapia neoadjuvante"
    ]
  },
  {
    "id": "iamspe2025-48",
    "topography": "15",
    "topic": "Imunização",
    "module": "Pediatria",
    "text": "O câncer do colo do útero é o segundo tipo de câncer mais frequente em mulheres que vivem em regiões em desenvolvimento. Como prevenção a Organização Mundial de Saúde (OMS) recomenda a prática sexual segura, incluindo educação para jovens e promoção do uso e fornecimento de preservativos para pessoas que já iniciaram atividade sexual. Contudo, a prevenção mais eficaz eficiente – indicada pela OMS – é a vacinação contra o HPV. A recomendação do Programa Nacional de Imunizações é:",
    "options": [
      "para meninos e meninas de 9 a 14 anos - 3 doses da vacina, 2ª dose dois meses após a primeira e 3ª dose seis meses após a primeira.",
      "para meninos e meninas de 9 a 14 anos - 2 doses da vacina, 2ª dose dois meses após a primeira.",
      "para meninos e meninas de 9 a 14 anos - dose única da vacina.",
      "para meninos e meninas de 9 a 14 anos - somente tomar a vacina em caso de violência sexual.",
      "pessoas de 15 a 19 anos devem receber 2 doses da vacina, 2ª dose dois meses após a primeira."
    ],
    "correctAnswer": 2,
    "explanation": "Desde abril de 2024 (Nota Técnica nº 41/2024), o PNI adotou a dose única da vacina HPV quadrivalente para meninas e meninos de 9 a 14 anos, seguindo a recomendação da OMS. Imunossuprimidos (HIV, transplantados, oncológicos) de 9 a 45 anos mantêm três doses (0, 2 e 6 meses).",
    "commentary": "Três doses (A): esquema reservado aos imunossuprimidos.\n\nDuas doses com intervalo de 2 meses (B): o antigo esquema de 2 doses tinha intervalo de 6 meses e foi substituído pela dose única.\n\nSó após violência sexual (D): vítimas de violência sexual têm indicação ampliada, mas a vacina é rotina para todos de 9 a 14 anos.\n\nDuas doses dos 15 aos 19 anos (E): o resgate de 15 a 19 anos não vacinados foi feito com dose única.",
    "tip": "HPV no PNI: dose única de 9 a 14 anos; 3 doses em imunossuprimidos até 45 anos.",
    "reference": "Ministério da Saúde — Nota Técnica nº 41/2024-CGICI/DPNI/SVSA.",
    "tags": [
      "vacina HPV",
      "PNI",
      "câncer de colo do útero",
      "imunização"
    ]
  },
  {
    "id": "iamspe2025-49",
    "topography": "5.2",
    "topic": "Diabetes gestacional",
    "module": "Ginecologia e Obstetrícia",
    "text": "Qual dos exames abaixo não faz parte da rotina de exames laboratoriais solicitados na primeira consulta, realizada no primeiro trimestre do pré natal?",
    "options": [
      "Colpocitologia oncótica.",
      "Elisa anti-HIV.",
      "HbsAg.",
      "Teste oral de tolerância à glicose com 75 gramas de glicose.",
      "Coombs indireto em pacientes Rh negativas com fator de risco para doença hemolítica perinatal."
    ],
    "correctAnswer": 3,
    "explanation": "O teste oral de tolerância à glicose com 75 g é feito entre 24 e 28 semanas nas gestantes sem diagnóstico prévio (glicemia de jejum < 92 mg/dL no início do pré-natal). Na primeira consulta, pede-se glicemia de jejum, não o TOTG.",
    "commentary": "Colpocitologia (A): realizada no pré-natal se estiver em atraso pelo rastreamento.\n\nAnti-HIV (B): rotina na primeira consulta e no 3º trimestre.\n\nHBsAg (C): rotina na primeira consulta.\n\nCoombs indireto em Rh negativo (E): rotina na primeira consulta.",
    "tip": "1º trimestre: glicemia de jejum; 24–28 semanas: TOTG 75 g.",
    "reference": "Ministério da Saúde — Caderno de Atenção ao Pré-Natal de Baixo Risco. OPAS/MS/FEBRASGO/SBD — Rastreamento e diagnóstico de DMG no Brasil, 2016.",
    "tags": [
      "pré-natal",
      "exames de rotina",
      "TOTG",
      "diabetes gestacional"
    ]
  },
  {
    "id": "iamspe2025-50",
    "topography": "5.1",
    "topic": "Endometriose",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 33 anos com dor pélvica cíclica limitante, associada à dispareunia de profundidade, tentando engravidar há 2 anos sem sucesso. Investigação de infertilidade do parceiro sem alterações. Procurou o ginecologista que solicitou RNM de pelve evidenciando sinais de endometriose profunda em ligamentos útero sacros e fundo de saco posterior, aderências fixas entre útero e ovários na face posterior da pelve (“kissing ovaries”), além de imagens sugestivas de hidrossalpinge bilateralmente. Histerossalpingografia com teste de Cottè negativo. Dosagens hormonais dentro da normalidade, sugerindo manutenção da ovulação. A melhor conduta no caso seria:",
    "options": [
      "Estimulação ovariana seguida de punção para captação e congelamento de óvulos, cirurgia para ressecção de focos de endometriose e salpingectomia bilateral, pois assim, além de melhora dos sintomas, aumentaria a chance de sucesso de uma fertilização “in vitro” (FIV).",
      "Fertilização “in vitro” (FIV) como medida isolada, visto que as tubas já se encontram obstruídas e a possibilidade de gestação espontânea não existe, não havendo benefício com tratamento cirúrgico.",
      "Cirurgia para tratamento da endometriose com ressecção de todos os focos, drenagem tubária bilateral e tentativa de gestação espontânea posteriormente.",
      "Análogo do GnRH seguida de fertilização “in vitro” (FIV) após 3 meses. Dessa forma é possível controle dos sintomas, além de maior taxa de sucesso da FIV.",
      "Preparo endometrial com estrogênio isolado para aumentar a chance de implantação embrionária, visto que os exames hormonais se encontram sem alterações e a investigação do parceiro não evidenciou sinais de infertilidade."
    ],
    "correctAnswer": 0,
    "explanation": "Paciente com endometriose profunda sintomática, infertilidade de 2 anos e hidrossalpinge bilateral com tubas obstruídas. A gestação espontânea é improvável, então o caminho é a FIV. A hidrossalpinge reduz pela metade a taxa de sucesso da FIV (líquido embriotóxico), por isso a salpingectomia é recomendada antes da transferência. Preservar óvulos antes da cirurgia protege a reserva ovariana, e a ressecção dos focos trata a dor.",
    "commentary": "FIV isolada (B): a hidrossalpinge não tratada reduz a implantação; a cirurgia traz benefício.\n\nCirurgia com drenagem tubária e tentativa espontânea (C): tubas com hidrossalpinge bilateral têm prognóstico ruim para gestação natural.\n\nAnálogo de GnRH e FIV (D): não trata a hidrossalpinge nem a dor de forma definitiva.\n\nEstrogênio isolado (E): sem fundamento; não corrige o fator tubário.",
    "tip": "Hidrossalpinge + FIV: salpingectomia (ou ligadura proximal) antes da transferência.",
    "reference": "ESHRE Guideline — Endometriosis, 2022. ASRM — Role of tubal surgery in the era of ART, 2021.",
    "tags": [
      "endometriose",
      "infertilidade",
      "hidrossalpinge",
      "fertilização in vitro"
    ]
  },
  {
    "id": "iamspe2025-51",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "A síndrome de transfusão feto-fetal é evento raro em gestações gemelares e pode ser letal para ambos os fetos, tanto para o dito receptor, como para o chamado de doador. Essa condição pode ocorrer:",
    "options": [
      "devido a alteração cromossômica fetal e pode ser diagnosticada por cariótipo.",
      "devido à deficiência materna de ácido fólico pré gestacional.",
      "como consequência de hipertensão gestacional mal controlada.",
      "em qualquer gestação gemelar após 17 semanas de gravidez.",
      "somente em gestações monocoriônicas."
    ],
    "correctAnswer": 4,
    "explanation": "A síndrome de transfusão feto-fetal ocorre apenas em gestações monocoriônicas (placenta compartilhada), por anastomoses vasculares arteriovenosas desequilibradas, com fluxo do doador (oligoâmnio, restrição) para o receptor (polidrâmnio, sobrecarga). Atinge 10–15% das monocoriônicas diamnióticas, geralmente entre 16 e 26 semanas.",
    "commentary": "Alteração cromossômica (A): é uma doença da angioarquitetura placentária.\n\nDeficiência de folato (B): sem relação.\n\nHipertensão gestacional (C): sem relação.\n\nQualquer gemelar (D): as dicoriônicas não têm anastomoses e não desenvolvem a síndrome.",
    "tip": "Gemelar monocoriônica: USG a cada 2 semanas a partir de 16 semanas para rastrear transfusão feto-fetal.",
    "reference": "ISUOG Practice Guidelines — Role of ultrasound in twin pregnancy, 2016. Zugaib — Obstetrícia, 4ª ed.",
    "tags": [
      "síndrome de transfusão feto-fetal",
      "gestação gemelar",
      "monocorionicidade",
      "medicina fetal"
    ]
  },
  {
    "id": "iamspe2025-52",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Sobre a estática fetal, assinale a alternativa verdadeira:",
    "options": [
      "Na apresentação cefálica fletida, o ponto de referência fetal é o bregma, sendo favorável ao parto vaginal.",
      "Na apresentação cefálica defletida de 2º grau ou fronte, a referência fetal é a glabela, sendo indicação absoluta de cesárea.",
      "No assinclitismo posterior a sutura sagital do feto está próxima ao sacro.",
      "Na variedade de posição córmica, a referência fetal é o sacro.",
      "Na apresentação cefálica defletida de 3º grau, o ponto de referência fetal é o lambda, sendo impossível o parto normal."
    ],
    "correctAnswer": 1,
    "explanation": "Na apresentação de fronte (defletida de 2º grau), o ponto de referência é a glabela/raiz do nariz e o maior diâmetro (occipitomentoniano, ~13,5 cm) não passa pela pelve de tamanho normal: se persistir, é indicação de cesárea.",
    "commentary": "Fletida com referência no bregma (A): na fletida o ponto de referência é o lambda; o bregma é da defletida de 1º grau.\n\nAssinclitismo posterior (C): no posterior (de Litzmann) o parietal posterior desce primeiro e a sutura sagital fica próxima à sínfise púbica, não ao sacro.\n\nCórmica com referência no sacro (D): na córmica a referência é o acrômio; o sacro é da pélvica.\n\nDefletida de 3º grau com lambda (E): na de face a referência é o mento; o parto vaginal é possível em mento anterior.",
    "tip": "Fletida = lambda; bregmática = bregma; fronte = glabela/nariz; face = mento; pélvica = sacro; córmica = acrômio.",
    "reference": "Zugaib — Obstetrícia, 4ª ed. — Estática fetal. Rezende — Obstetrícia Fundamental, 14ª ed.",
    "tags": [
      "estática fetal",
      "apresentação de fronte",
      "assinclitismo",
      "mecanismo de parto"
    ]
  },
  {
    "id": "iamspe2025-53",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Não é considerado fator de risco para trabalho de parto prematuro:",
    "options": [
      "Tabagismo e uso de álcool durante a gravidez.",
      "Infecção de trato urinário.",
      "Hipertensão gestacional.",
      "Multiparidade.",
      "Diabetes Mellitus."
    ],
    "correctAnswer": 3,
    "explanation": "Multiparidade por si não é fator de risco para trabalho de parto prematuro. Os fatores clássicos incluem prematuridade prévia, colo curto, gestação múltipla, infecções (ITU, vaginose), tabagismo e drogas, doenças maternas (hipertensão, diabetes), polidrâmnio e extremos de idade.",
    "commentary": "Tabagismo e álcool (A): fatores de risco estabelecidos.\n\nInfecção urinária (B): associa-se a parto prematuro, inclusive a bacteriúria assintomática.\n\nHipertensão gestacional (C): causa prematuridade espontânea e eletiva.\n\nDiabetes (E): associa-se a polidrâmnio e parto prematuro.",
    "tip": "Melhor preditor de parto prematuro: prematuridade prévia + colo curto (< 25 mm).",
    "reference": "FEBRASGO — Prematuridade, 2021. Zugaib — Obstetrícia, 4ª ed.",
    "tags": [
      "parto prematuro",
      "fatores de risco",
      "pré-natal",
      "prematuridade"
    ]
  },
  {
    "id": "iamspe2025-54",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Em relação à sífilis na gestação, está correto afirmar:",
    "options": [
      "A possibilidade de uma reação alérgica à penicilina é alta, sendo indicado teste de sensibilidade para gestantes antes de iniciar tratamento.",
      "Quando se tem um teste não treponêmico positivo, deve-se aguardar o teste treponêmico específico para iniciar o tratamento.",
      "A transmissão vertical não acontece intraútero, apenas pode ocorrer durante a passagem do feto pelo canal do parto, se houver a presença de lesão ativa.",
      "A benzilpenicilina é a única opção segura e eficaz para o tratamento adequado em gestantes.",
      "Se o teste rápido do parceiro for negativo, ele deve realizar teste treponêmico antes de receber penicilina benzatina."
    ],
    "correctAnswer": 3,
    "explanation": "A benzilpenicilina benzatina é o único tratamento considerado adequado para sífilis na gestação, pois é a única droga que atravessa a placenta e trata o feto. Gestante alérgica deve ser dessensibilizada.",
    "commentary": "Teste de sensibilidade antes (A): anafilaxia é rara (0,002%), e o MS não exige teste prévio.\n\nEsperar teste treponêmico (B): na gestação, um teste reagente já indica tratamento imediato.\n\nTransmissão só no parto (C): a transmissão é predominantemente transplacentária, em qualquer fase.\n\nParceiro negativo precisa de outro teste (E): o parceiro sexual recebe ao menos uma dose de benzatina, mesmo com teste negativo, e segue a investigação.",
    "tip": "Sífilis na gestação: só penicilina benzatina é adequada; tratar com um teste reagente.",
    "reference": "Ministério da Saúde — PCDT para Prevenção da Transmissão Vertical de HIV, Sífilis e Hepatites Virais, 2022.",
    "tags": [
      "sífilis",
      "gestação",
      "penicilina benzatina",
      "transmissão vertical"
    ]
  },
  {
    "id": "iamspe2025-55",
    "topography": "5.2",
    "topic": "Restrição de crescimento fetal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Qual das associações abaixo caracteriza melhor o fenômeno da centralização no feto à dopplervelocimetria?",
    "options": [
      "Aumento da relação sístole/diástole nas artérias uterinas e normalidade nas artérias umbilicais.",
      "Aumento da relação sístole/diástole nas uterinas e diminuição da relação sístole/diástole na artéria cerebral média.",
      "Diminuição da relação sístole/diástole nas umbilicais e diminuição da relação sístole/diástole na artéria cerebral média.",
      "Aumento da relação sístole/diástole tanto nas umbilicais como na cerebral média.",
      "Aumento da relação sístole/diástole nas umbilicais e diminuição da relação sístole/diástole na cerebral média."
    ],
    "correctAnswer": 4,
    "explanation": "Na centralização fetal, a insuficiência placentária aumenta a resistência na artéria umbilical (relação S/D aumentada) e o feto vasodilata a circulação cerebral para proteger o cérebro, reduzindo a resistência na artéria cerebral média (S/D diminuída). A relação cérebro-placentária fica < 1.",
    "commentary": "Uterinas alteradas com umbilicais normais (A): indica risco materno (pré-eclâmpsia), não centralização.\n\nUterinas aumentadas e ACM diminuída (B): a centralização é definida pela comparação umbilical × cerebral.\n\nUmbilical diminuída (C): a resistência umbilical aumenta na insuficiência placentária.\n\nAmbas aumentadas (D): na centralização a ACM tem resistência reduzida.",
    "tip": "Centralização: umbilical ↑ resistência, cerebral média ↓ resistência (relação cérebro-placentária < 1).",
    "reference": "Zugaib — Obstetrícia, 4ª ed. — Dopplervelocimetria. ISUOG Practice Guidelines, 2020.",
    "tags": [
      "centralização fetal",
      "dopplervelocimetria",
      "insuficiência placentária",
      "restrição de crescimento fetal"
    ]
  },
  {
    "id": "iamspe2025-56",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "O partograma abaixo evidencia:",
    "options": [
      "Trabalho de parto eutócico.",
      "Parada secundária da dilatação.",
      "Parada secundária da descida.",
      "Apresentação cefálica defletida de 2º grau.",
      "Fase de latência prolongada."
    ],
    "correctAnswer": 4,
    "image": "/images/iamspe2025-56.webp",
    "explanation": "O gabarito considerou fase de latência prolongada, interpretando que o registro começa abaixo de 4 cm e que a paciente demora a entrar na fase ativa.\n\nNa leitura do traçado, porém, a dilatação (triângulos) progride de 3 para 10 cm à esquerda da linha de alerta, e a apresentação (círculos e símbolos da variedade de posição) desce até o plano 0 e permanece aí por três horas com dilatação completa — padrão clássico de parada secundária da descida.",
    "commentary": "Eutócico (A): há anormalidade na descida.\n\nParada secundária da dilatação (B): a dilatação não fica parada; chega a 10 cm.\n\nParada secundária da descida (C): é a leitura mais coerente com o gráfico (dilatação completa e apresentação estacionada por ≥ 1 h); aceita aqui como correta.\n\nDefletida de 2º grau (D): o partograma não informa o grau de flexão.",
    "alert": "Gabarito discutível: o oficial é E (fase de latência prolongada), mas o traçado mostra apresentação parada no plano 0 com dilatação completa, compatível com parada secundária da descida (C), que também é aceita.",
    "alsoAccepted": [
      2
    ],
    "tip": "Dilatação completa + apresentação parada ≥ 1 h = parada secundária da descida.",
    "reference": "Ministério da Saúde — Diretrizes Nacionais de Assistência ao Parto Normal, 2017. Zugaib — Obstetrícia, 4ª ed. — Partograma.",
    "tags": [
      "partograma",
      "distocia",
      "parada secundária da descida",
      "trabalho de parto"
    ]
  },
  {
    "id": "iamspe2025-57",
    "topography": "5.1",
    "topic": "Doença inflamatória pélvica",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 23 anos, dá entrada no PS de Ginecologia com quadro de dor em baixo ventre de forte intensidade associada a um pico febril de 38,5˚ hoje. Última menstruação há 2 semanas, não utiliza método anticoncepcional no momento, vida sexual ativa. Sinais vitais normais na admissão, ao exame físico apresenta no toque bimanual dor à mobilização de colo uterino e ao especular cervicite mucopurulenta. USG transvaginal assim como exames laboratoriais realizados não mostraram alterações significativas, exceto leucocitúria de 30.000 na urina tipo 1. Qual a principal hipótese diagnóstica e a melhor conduta nesse caso?",
    "options": [
      "Doença inflamatória aguda - internação para antibioticoterapia de amplo espectro e drenagem de abcesso tubo ovariano por videolaparoscopia.",
      "Vaginose bacteriana - tratamento com creme vaginal (metronidazol) por 7 noites, abstinência sexual no período.",
      "Endometrite aguda - antibiótico de amplo espectro (ceftriaxone 250mg IM dose única + doxiciclina 100mg via oral de 12/12 horas por 14 dias). Retorno se piora ou manutenção da febre por mais de 48-72h para reavaliação.",
      "Infecção do trato urinário inferior - nitrofurantoína 100mg via oral de 6/6h por 7 dias. Colher urocultura antes de iniciar tratamento.",
      "Apendicite aguda - tomografia para confirmação diagnóstica. Caso confirmado indicado apendicectomia videolaparoscópica."
    ],
    "correctAnswer": 2,
    "explanation": "Jovem sexualmente ativa com dor pélvica, febre, dor à mobilização do colo e cervicite mucopurulenta preenche critérios de doença inflamatória pélvica, na fase de endometrite (sem abscesso ao ultrassom e com sinais vitais estáveis). O tratamento é ambulatorial com ceftriaxona IM dose única + doxiciclina por 14 dias (o MS associa metronidazol), com reavaliação em 48–72 h.",
    "commentary": "DIP com drenagem de abscesso (A): o ultrassom não mostra abscesso tubo-ovariano.\n\nVaginose bacteriana (B): não causa febre nem dor à mobilização do colo.\n\nITU baixa (D): a leucocitúria pode ser contaminação; dor à mobilização do colo e cervicite apontam DIP.\n\nApendicite (E): o exame ginecológico explica o quadro.",
    "tip": "Dor à mobilização do colo + cervicite + dor pélvica = DIP; ambulatorial se estável e sem abscesso.",
    "reference": "Ministério da Saúde — PCDT IST, 2022 (DIP). CDC STI Treatment Guidelines, 2021.",
    "tags": [
      "doença inflamatória pélvica",
      "endometrite",
      "cervicite",
      "antibioticoterapia"
    ]
  },
  {
    "id": "iamspe2025-58",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Sobre a cardiotocografia ante parto abaixo, pode-se afirmar:",
    "options": [
      "Apresenta taquicardia fetal, compatível com sofrimento fetal agudo.",
      "Trata-se de padrão não reativo, repetir após administração de soro glicosado.",
      "Trata-se padrão sinusoidal, alto risco para óbito fetal.",
      "Apresenta desacelerações tardias repetidas, mudar o decúbito materno, possível compressão de cordão umbilical.",
      "Indica boa vitalidade fetal."
    ],
    "correctAnswer": 2,
    "image": "/images/iamspe2025-58.webp",
    "explanation": "O traçado mostra oscilação regular e ondulada, com amplitude e frequência constantes (como uma onda senoidal), sem variabilidade normal e sem acelerações: padrão sinusoidal. Associa-se a anemia fetal grave (aloimunização, transfusão feto-materna) ou hipóxia grave e indica alto risco de óbito.",
    "commentary": "Taquicardia (A): a linha de base não está acima de 160 bpm.\n\nNão reativo, repetir com glicose (B): o padrão é sinusoidal, e glicose materna não é estímulo recomendado.\n\nDesacelerações tardias por compressão de cordão (D): não há desacelerações, e compressão de cordão gera desacelerações variáveis.\n\nBoa vitalidade (E): o padrão sinusoidal é preocupante.",
    "tip": "Padrão sinusoidal = pensar em anemia fetal grave.",
    "reference": "FEBRASGO — Avaliação da vitalidade fetal. FIGO Consensus Guidelines on Intrapartum Fetal Monitoring, 2015.",
    "tags": [
      "cardiotocografia",
      "padrão sinusoidal",
      "anemia fetal",
      "vitalidade fetal"
    ]
  },
  {
    "id": "iamspe2025-59",
    "topography": "5.2",
    "topic": "Hemorragia pós-parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "A ligadura bilateral de artéria hipogástrica é um método seguro e eficaz para controlar hemorragias em pacientes com alto risco de sangramento obstétrico, podendo ser definitiva não só para a preservação uterina, mas também para controle efetivo de sangramento em pacientes já histerectomizadas. Sua realização deve ser feita 2cm abaixo da bifurcação das artérias ilíacas comuns, com o objetivo de preservar 3 ramos posteriores importantes desses vasos. Quais são esses ramos?",
    "options": [
      "Sacral lateral, circunflexa e obturatória.",
      "Sacral média, sacral lateral e pudenda.",
      "Glútea superior, iliolombar e sacral lateral.",
      "Iliolombar, sacral medial e circunflexa.",
      "Obturatória, glútea superior e sacral lateral."
    ],
    "correctAnswer": 2,
    "explanation": "A artéria ilíaca interna (hipogástrica) se divide em tronco posterior e anterior. Ligar 2 a 3 cm abaixo da bifurcação da ilíaca comum preserva os ramos do tronco posterior — iliolombar, sacral lateral e glútea superior — mantendo a irrigação da musculatura glútea e reduzindo isquemia.",
    "commentary": "Circunflexa e obturatória (A): a obturatória é do tronco anterior e a circunflexa ilíaca vem da ilíaca externa.\n\nSacral média (B): ramo direto da aorta; a pudenda é do tronco anterior.\n\nSacral medial e circunflexa (D): não são ramos posteriores da ilíaca interna.\n\nObturatória (E): ramo do tronco anterior.",
    "tip": "Tronco posterior da hipogástrica: \"ILS\" — iliolombar, lateral sacral, glútea superior.",
    "reference": "Netter — Atlas de Anatomia Humana. FEBRASGO — Hemorragia pós-parto.",
    "tags": [
      "ligadura de artéria hipogástrica",
      "hemorragia pós-parto",
      "anatomia pélvica",
      "artéria ilíaca interna"
    ]
  },
  {
    "id": "iamspe2025-60",
    "topography": "5.2",
    "topic": "Diabetes gestacional",
    "module": "Ginecologia e Obstetrícia",
    "text": "As recentes diretrizes da Organização Mundial da Saúde (OMS) e dos principais protocolos de manejo de Diabetes Mellitus (DM) recomendam que a hiperglicemia inicialmente detectada em qualquer momento da gravidez deve ser categorizada e diferenciada em DM diagnosticado na gestação (do inglês Overt Diabetes) ou em Diabetes Mellitus Gestacional. Assinale a alternativa correta:",
    "options": [
      "Diabetes Mellitus Gestacional (DMG): mulher com hiperglicemia detectada pela primeira vez durante a gravidez, com níveis glicêmicos sanguíneos de jejum superiores a 126mg/dl.",
      "Diabetes Mellitus diagnosticado na gestação (Overt Diabetes): mulher sem diagnóstico prévio de DM, com hiperglicemia detectada na gravidez e com níveis glicêmicos sanguíneos que atingem os critérios da OMS para a DM na ausência de gestação.",
      "Considera-se que o teste com melhor sensibilidade e especificidade para o diagnóstico de DMG é a glicemia de jejum, e deve ser realizado no primeiro trimestre da gravidez.",
      "Glicemia de jejum igual ou maior que 110mg/dl faz diagnóstico de DM em qualquer período da gravidez.",
      "Todas as gestantes com glicemia de jejum acima de 92 mg/dL devem realizar o TOTG com 75g de glicose de 24 a 28 semanas."
    ],
    "correctAnswer": 1,
    "explanation": "Overt diabetes (DM diagnosticado na gestação) é a hiperglicemia detectada na gravidez que atinge os critérios de diabetes fora da gestação: jejum ≥ 126 mg/dL, glicemia de 2 h no TOTG ≥ 200 mg/dL ou HbA1c ≥ 6,5%. Já o DMG tem valores intermediários (jejum 92–125; TOTG 1 h ≥ 180 ou 2 h 153–199).",
    "commentary": "DMG com jejum > 126 (A): esse valor define overt diabetes.\n\nJejum como melhor teste (C): o TOTG 75 g entre 24 e 28 semanas tem maior sensibilidade.\n\nJejum ≥ 110 faz DM (D): o corte para DM é 126 mg/dL.\n\nJejum > 92 deve fazer TOTG (E): jejum ≥ 92 já confirma DMG, dispensando o TOTG.",
    "tip": "Jejum na gestação: < 92 normal; 92–125 DMG; ≥ 126 overt diabetes.",
    "reference": "OPAS/MS/FEBRASGO/SBD — Rastreamento e diagnóstico de DMG no Brasil, 2016.",
    "tags": [
      "diabetes gestacional",
      "overt diabetes",
      "glicemia de jejum",
      "TOTG"
    ]
  },
  {
    "id": "iamspe2025-61",
    "topography": "11",
    "topic": "Desenvolvimento neuropsicomotor",
    "module": "Pediatria",
    "text": "O reflexo de Moro é avaliado rotineiramente no exame neurológico do recém-nascido. Qual achado observado durante a avaliação desse reflexo sugere anormalidade neurológica?",
    "options": [
      "Abertura simétrica dos braços seguida de flexão dos cotovelos.",
      "Resposta ausente unilateralmente, com movimento normal do membro contralateral.",
      "Presença do reflexo até os 4 meses de idade, com resposta simétrica.",
      "Resposta exagerada, com movimentos amplos e prolongados.",
      "Ausência bilateral do reflexo imediatamente após o nascimento."
    ],
    "correctAnswer": 4,
    "explanation": "A ausência bilateral do reflexo de Moro ao nascimento sugere depressão grave do sistema nervoso central (encefalopatia hipóxico-isquêmica, hemorragia, sedação). É o achado de maior gravidade neurológica entre as opções.",
    "commentary": "Abertura simétrica com flexão (A): é a resposta normal.\n\nAusência unilateral (B): também é anormal, mas sugere lesão periférica (plexo braquial, fratura de clavícula ou úmero), não do SNC.\n\nPresente até 4 meses (C): normal; desaparece entre 4 e 6 meses.\n\nResposta exagerada (D): pode ocorrer em hiperexcitabilidade, mas é menos específica.",
    "alert": "A ausência unilateral (B) também é anormal; o gabarito priorizou a ausência bilateral por indicar comprometimento central.",
    "tip": "Moro ausente bilateral = SNC; assimétrico = plexo braquial ou fratura.",
    "reference": "Sociedade Brasileira de Pediatria — Tratado de Pediatria, 5ª ed. — Exame neurológico do RN.",
    "tags": [
      "reflexo de Moro",
      "recém-nascido",
      "exame neurológico",
      "reflexos primitivos"
    ]
  },
  {
    "id": "iamspe2025-62",
    "topography": "11",
    "module": "Pediatria",
    "text": "Em relação ao uso de ambroxol em pediatria, a indicação clínica mais fundamentada pelo seu mecanismo de ação é:",
    "options": [
      "Alívio imediato de crises asmáticas devido à sua ação broncodilatadora direta.",
      "Redução da viscosidade do muco em doenças respiratórias com hipersecreção, facilitando a expectoração.",
      "Prevenção de infecções respiratórias virais devido à sua ação imunomoduladora nas vias aéreas.",
      "Controle da inflamação em bronquiolites através da inibição de mediadores inflamatórios.",
      "Tratamento de tosse seca crônica por sua ação antitussígena no sistema nervoso central."
    ],
    "correctAnswer": 1,
    "explanation": "O ambroxol é mucolítico/mucocinético: despolimeriza mucopolissacarídeos, estimula a produção de surfactante e o batimento ciliar, reduzindo a viscosidade do muco e facilitando a expectoração em doenças com hipersecreção. Ainda assim, mucolíticos não são recomendados de rotina em menores de 2 anos.",
    "commentary": "Broncodilatador na asma (A): não tem ação broncodilatadora relevante.\n\nPrevenção viral por imunomodulação (C): sem evidência clínica.\n\nBronquiolite (D): não há benefício comprovado e não é recomendado.\n\nAntitussígeno central (E): não age no centro da tosse.",
    "tip": "Mucolíticos não têm indicação em menores de 2 anos (risco de obstrução por secreção).",
    "reference": "Sociedade Brasileira de Pediatria — Documento científico sobre tosse na criança, 2021.",
    "tags": [
      "ambroxol",
      "mucolítico",
      "tosse",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2025-63",
    "topography": "1.3",
    "topic": "Rinite alérgica",
    "module": "Pediatria",
    "text": "A característica que justifica a escolha da técnica de lavagem nasal com baixo volume e alta pressão em crianças está relacionada a/à:",
    "options": [
      "Melhoria da permeabilidade nasal pela remoção eficaz de secreções e partículas acumuladas.",
      "Aumento da drenagem dos seios paranasais por pressão negativa induzida na cavidade nasal.",
      "Redução da produção de muco nasal por inibição direta das células caliciformes.",
      "Alívio imediato da obstrução nasal por estimulação de receptores vasoconstritores locais.",
      "Substituição de tratamentos farmacológicos em casos de infecções respiratórias virais graves."
    ],
    "correctAnswer": 0,
    "explanation": "A lavagem nasal com baixo volume e alta pressão (seringa ou frasco com jato) remove secreções, crostas, alérgenos e partículas de forma mais eficaz que gotas ou spray, melhorando a permeabilidade nasal e o clearance mucociliar.",
    "commentary": "Pressão negativa nos seios (B): a técnica usa pressão positiva.\n\nInibição de células caliciformes (C): soro fisiológico não tem esse efeito farmacológico.\n\nEstímulo de receptores vasoconstritores (D): o soro não é vasoconstritor.\n\nSubstitui fármacos em infecções graves (E): é medida adjuvante.",
    "tip": "Lavagem nasal: volume e pressão aumentam a remoção de secreção — útil em rinite e rinossinusite.",
    "reference": "Associação Brasileira de Otorrinolaringologia — Consenso sobre irrigação nasal com soluções salinas, 2021.",
    "tags": [
      "lavagem nasal",
      "soro fisiológico",
      "obstrução nasal",
      "rinite"
    ]
  },
  {
    "id": "iamspe2025-64",
    "topography": "11",
    "topic": "Calendário vacinal",
    "module": "Pediatria",
    "text": "No Brasil, a vacina contra o rotavírus faz parte do Programa Nacional de Imunizações (PNI). Considerando as diretrizes do Ministério da Saúde, qual das seguintes afirmações sobre a vacinação contra o rotavírus em crianças está CORRETA?",
    "options": [
      "A vacina contra o rotavírus é administrada em duas doses, aos 2 e 4 meses de idade, com intervalo mínimo de 30 dias entre as doses.",
      "A vacina contra o rotavírus deve ser administrada por via intramuscular, preferencialmente na região deltoide.",
      "A vacina contra o rotavírus é contraindicada para crianças com histórico de invaginação intestinal ou alergia a qualquer componente da vacina.",
      "A primeira dose da vacina contra o rotavírus deve ser administrada a partir dos 6 meses de idade, juntamente com a vacina contra a poliomielite.",
      "Em caso de atraso na administração de uma dose da vacina contra o rotavírus, não é necessário reiniciar o esquema vacinal, devendo-se administrar a dose em atraso o mais breve possível."
    ],
    "correctAnswer": 2,
    "explanation": "A vacina rotavírus (oral) é contraindicada em crianças com história de invaginação intestinal, malformação do trato gastrointestinal não corrigida, imunodeficiência grave (inclusive SCID) e alergia grave a componente da vacina.",
    "commentary": "Duas doses aos 2 e 4 meses com intervalo mínimo de 30 dias (A): o esquema descrito está de acordo com o PNI, por isso também foi aceita.\n\nIntramuscular no deltoide (B): é vacina oral.\n\nPrimeira dose aos 6 meses (D): a 1ª dose é aos 2 meses, com idade máxima de 3 meses e 15 dias.\n\nAtraso sem limite (E): há idade máxima para cada dose (1ª até 3m15d; 2ª até 7m29d); fora dela a dose não é feita.",
    "alert": "Gabarito discutível: a alternativa A também descreve corretamente o esquema do PNI (2 e 4 meses, intervalo mínimo de 30 dias); aqui ela é aceita junto com a oficial (C).",
    "alsoAccepted": [
      0
    ],
    "tip": "Rotavírus: oral, 2 e 4 meses; limite da 1ª dose 3m15d e da 2ª 7m29d.",
    "reference": "Ministério da Saúde — Manual de Normas e Procedimentos para Vacinação, 2024. Calendário Nacional de Vacinação.",
    "tags": [
      "vacina rotavírus",
      "PNI",
      "invaginação intestinal",
      "imunização"
    ]
  },
  {
    "id": "iamspe2025-65",
    "topography": "11",
    "module": "Pediatria",
    "text": "No contexto do diagnóstico de sarampo em pediatria, a característica que melhor descreve os sinais de Koplik é:",
    "options": [
      "Lesões maculopapulares eritematosas difusas, presentes principalmente no tronco e membros.",
      "Manchas descamativas hipercrômicas presentes nas regiões de flexura e dobras cutâneas.",
      "Vesículas esparsas na mucosa oral, associadas a úlceras dolorosas e edema subjacente.",
      "Pequenas áreas hipopigmentadas na mucosa oral, com bordas irregulares e inflamação subjacente.",
      "Pápulas esbranquiçadas com halo eritematoso localizadas na mucosa oral, próximas aos molares."
    ],
    "correctAnswer": 4,
    "explanation": "As manchas de Koplik são pequenas pápulas esbranquiçadas (como grãos de sal) com halo eritematoso na mucosa jugal, na altura dos molares. Surgem 1–2 dias antes do exantema e são patognomônicas do sarampo.",
    "commentary": "Maculopápulas no tronco (A): descreve o exantema, que começa na face/retroauricular e desce.\n\nManchas descamativas em dobras (B): não fazem parte do sarampo.\n\nVesículas com úlceras dolorosas (C): lembram herpangina ou gengivoestomatite herpética.\n\nÁreas hipopigmentadas (D): não descreve Koplik.",
    "tip": "Koplik = \"grão de sal\" na mucosa jugal, antes do exantema, patognomônico de sarampo.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde, 2023 — Sarampo.",
    "tags": [
      "sarampo",
      "manchas de Koplik",
      "doenças exantemáticas",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2025-66",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "O vírus sincicial respiratório (VSR) é uma causa frequente de infecções respiratórias em crianças, especialmente nos primeiros anos de vida. Considerando as características clínicas e epidemiológicas da infecção pelo VSR em pediatria, qual das seguintes afirmações está INCORRETA?",
    "options": [
      "A infecção pelo VSR geralmente se manifesta com sintomas leves, como coriza, tosse e febre baixa, assemelhando-se a um resfriado comum.",
      "Em lactentes, a infecção pelo VSR pode evoluir para quadros mais graves, como bronquiolite e pneumonia, com necessidade de hospitalização.",
      "A transmissão do VSR ocorre principalmente por contato direto com secreções respiratórias infectadas, como saliva e muco.",
      "A maioria das crianças é infectada pelo VSR pelo menos uma vez até os 2 anos de idade, sendo a primoinfecção geralmente mais grave.",
      "A infecção pelo VSR confere imunidade permanente, sendo incomum a reinfecção em crianças mais velhas e adultos."
    ],
    "correctAnswer": 4,
    "explanation": "A afirmativa incorreta é a E. A infecção pelo VSR não confere imunidade duradoura: reinfecções são comuns ao longo da vida, geralmente mais leves (resfriado) em crianças maiores e adultos, mas graves em idosos e imunossuprimidos.",
    "commentary": "Sintomas leves como resfriado (A): correta; é a apresentação mais comum.\n\nBronquiolite e pneumonia em lactentes (B): correta; é a principal causa de internação por bronquiolite.\n\nTransmissão por secreções e contato (C): correta; também por fômites.\n\nQuase todos infectados até 2 anos, primoinfecção mais grave (D): correta.",
    "tip": "VSR: reinfecção ao longo da vida; profilaxia com nirsevimabe/palivizumabe em grupos de risco.",
    "reference": "Sociedade Brasileira de Pediatria — Diretrizes para o manejo da infecção causada pelo VSR, 2017/2024.",
    "tags": [
      "vírus sincicial respiratório",
      "bronquiolite",
      "reinfecção",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2025-67",
    "topography": "11",
    "module": "Pediatria",
    "text": "A característica clínica dos guinchos respiratórios (\"whoop\") na coqueluche em crianças está relacionada:",
    "options": [
      "A contrações espasmódicas da musculatura diafragmática durante o esforço respiratório prolongado.",
      "A episódios de tosse paroxística seguidos de inspiração ruidosa devido à obstrução parcial das vias aéreas superiores.",
      "Ao broncoespasmo associado a hipersecreção mucosa, resultando em sons estridentes contínuos durante a expiração.",
      "A alterações estruturais das vias aéreas inferiores com colapso dinâmico durante o ciclo respiratório.",
      "A presença de edema laríngeo intenso associado a epiglotite bacteriana concomitante."
    ],
    "correctAnswer": 1,
    "explanation": "O guincho da coqueluche é a inspiração forçada e ruidosa que ocorre após o paroxismo de tosse: a glote fica parcialmente fechada enquanto a criança puxa o ar de forma abrupta. Lactentes pequenos podem não ter guincho e apresentar apneia e cianose.",
    "commentary": "Espasmo diafragmático (A): não é o mecanismo.\n\nBroncoespasmo expiratório (C): o guincho é inspiratório.\n\nColapso de vias aéreas inferiores (D): não explica o som inspiratório.\n\nEpiglotite (E): não é complicação da coqueluche.",
    "tip": "Coqueluche: tosse paroxística + guincho inspiratório + vômito pós-tosse; linfocitose.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde, 2023 — Coqueluche.",
    "tags": [
      "coqueluche",
      "coqueluche (bordetella pertussis)",
      "tosse paroxística",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2025-68",
    "topography": "7.2",
    "topic": "Escabiose",
    "module": "Pediatria",
    "text": "A escabiose é uma infestação cutânea causada pelo ácaro Sarcoptes scabiei, que pode acometer pessoas de todas as idades, incluindo crianças. Em relação ao tratamento da escabiose em crianças menores de 6 meses, qual das seguintes alternativas está CORRETA, de acordo com as recomendações do Ministério da Saúde do Brasil?",
    "options": [
      "O tratamento de escolha para crianças menores de 6 meses é a permetrina 5% creme, aplicada em todo o corpo, inclusive na cabeça e no couro cabeludo, devendo ser repetida após 7 dias.",
      "A ivermectina oral é uma opção segura e eficaz para o tratamento da escabiose em crianças menores de 6 meses, sendo a dose calculada de acordo com o peso da criança.",
      "O lindano loção a 1% é recomendado para crianças menores de 6 meses, aplicado em todo o corpo, com exceção da face, e removido com banho após 6 horas.",
      "O enxofre precipitado a 6% em vaselina pode ser utilizado em crianças menores de 6 meses, aplicado em todo o corpo, exceto na face, durante 3 noites consecutivas, com banho após cada aplicação.",
      "Em crianças menores de 6 meses, o tratamento da escabiose deve ser iniciado somente após a confirmação do diagnóstico por exame microscópico de raspado de pele."
    ],
    "correctAnswer": 3,
    "explanation": "Em menores de 6 meses (e gestantes), o MS indica enxofre precipitado a 5–10% em vaselina ou pasta d'água, aplicado no corpo todo por três noites seguidas, com banho após cada aplicação. Permetrina e ivermectina não são liberadas nessa faixa etária pelo protocolo.",
    "commentary": "Permetrina 5% (A): no protocolo do MS não é indicada para menores de 6 meses (embora usada a partir de 2 meses em outros países).\n\nIvermectina (B): contraindicada abaixo de 15 kg/5 anos.\n\nLindano (C): neurotóxico, proibido em crianças.\n\nSó após microscopia (E): o diagnóstico é clínico.",
    "tip": "Escabiose em < 6 meses e gestantes: enxofre precipitado em vaselina.",
    "reference": "Ministério da Saúde — Guia de Vigilância Epidemiológica / Dermatologia na Atenção Básica — Escabiose.",
    "tags": [
      "escabiose",
      "enxofre precipitado",
      "lactente",
      "dermatologia"
    ]
  },
  {
    "id": "iamspe2025-69",
    "topography": "9",
    "topic": "Leucemias",
    "module": "Pediatria",
    "text": "A leucemia linfoide aguda (LLA) é a neoplasia maligna mais comum na infância. Qual dos seguintes achados clínicos NÃO é frequentemente encontrado em crianças com LLA na fase inicial da doença?",
    "options": [
      "Palidez cutâneo-mucosa.",
      "Hepatoesplenomegalia.",
      "Petéquias e equimoses.",
      "Linfonodomegalia generalizada.",
      "Dor abdominal intensa e persistente."
    ],
    "correctAnswer": 4,
    "explanation": "As manifestações iniciais da LLA decorrem da infiltração medular e de órgãos linfoides: palidez (anemia), petéquias e equimoses (plaquetopenia), febre/infecções, dor óssea, hepatoesplenomegalia e linfonodomegalia. Dor abdominal intensa e persistente não é achado típico da fase inicial.",
    "commentary": "Palidez (A): muito frequente.\n\nHepatoesplenomegalia (B): presente em mais da metade.\n\nPetéquias e equimoses (C): frequentes pela plaquetopenia.\n\nLinfonodomegalia (D): frequente.",
    "tip": "Criança com dor óssea, palidez e sangramento: hemograma — LLA.",
    "reference": "Sociedade Brasileira de Pediatria — Tratado de Pediatria, 5ª ed. — Leucemias. INCA.",
    "tags": [
      "leucemia linfoide aguda",
      "oncologia pediátrica",
      "hepatoesplenomegalia",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2025-70",
    "topography": "11",
    "topic": "Aleitamento materno",
    "module": "Pediatria",
    "text": "O Ministério da Saúde do Brasil preconiza o aleitamento materno exclusivo até os seis meses de idade. Considerando as recomendações do Ministério da Saúde sobre amamentação, qual das seguintes afirmações está INCORRETA?",
    "options": [
      "O aleitamento materno deve ser iniciado na primeira hora após o nascimento, mesmo em casos de parto cesáreo ou prematuridade.",
      "A amamentação deve ser em livre demanda, ou seja, sem restrições de horários e frequência, de acordo com a necessidade do bebê.",
      "É recomendado o uso de chupetas e mamadeiras nos primeiros meses de vida, para acalmar o bebê e complementar a amamentação.",
      "A mãe deve ser orientada sobre a pega e o posicionamento corretos durante a amamentação, para garantir a efetividade da sucção e prevenir lesões mamilares.",
      "O leite materno é o alimento ideal para o bebê, fornecendo todos os nutrientes necessários para seu crescimento e desenvolvimento saudável nos primeiros seis meses de vida."
    ],
    "correctAnswer": 2,
    "explanation": "A afirmativa incorreta é a C. O Ministério da Saúde contraindica chupetas e mamadeiras: causam confusão de bicos, reduzem a frequência de mamadas e a produção de leite, aumentam o desmame precoce e o risco de infecções.",
    "commentary": "Primeira hora de vida (A): correta, inclusive em cesáreas e prematuros estáveis.\n\nLivre demanda (B): correta.\n\nOrientação de pega e posição (D): correta.\n\nLeite materno como alimento ideal até 6 meses (E): correta.",
    "tip": "Os \"10 passos\" do Hospital Amigo da Criança proíbem chupetas e mamadeiras.",
    "reference": "Ministério da Saúde — Guia Alimentar para Crianças Brasileiras Menores de 2 Anos, 2019.",
    "tags": [
      "aleitamento materno",
      "chupeta",
      "amamentação",
      "MS"
    ]
  },
  {
    "id": "iamspe2025-71",
    "topography": "11",
    "topic": "Desenvolvimento neuropsicomotor",
    "module": "Pediatria",
    "text": "Entre os marcos do desenvolvimento infantil até os 6 meses de idade, qual característica é esperada e indicativa de desenvolvimento neuropsicomotor adequado?",
    "options": [
      "Resposta ao som com localização auditiva precisa em direção à fonte sonora.",
      "Capacidade de sustentar o peso corporal nas pernas ao ser colocado em posição de pé.",
      "Realização de movimentos amplos e coordenados ao alcançar objetos próximos.",
      "Controle cefálico completo ao ser colocado em posição sentada, com pouca oscilação da cabeça.",
      "Emissão de vocalizações simples e resposta a estímulos visuais com seguimento ocular."
    ],
    "correctAnswer": 4,
    "explanation": "Até os 6 meses, espera-se que o lactente vocalize (lalação, sons simples), siga objetos com o olhar e responda a estímulos visuais e sociais. É o marco mais característico entre as opções.",
    "commentary": "Localização auditiva precisa (A): a localização mais precisa do som se completa por volta de 6–9 meses.\n\nSustentar o peso nas pernas (B): pode ocorrer, mas a sustentação firme é mais tardia.\n\nMovimentos amplos e coordenados ao alcançar (C): o alcance ainda é pouco coordenado.\n\nControle cefálico completo sentado (D): é marco dos 4 meses, mas a opção E é a mais característica pelo gabarito.",
    "alert": "O controle cefálico (D) também costuma estar presente antes dos 6 meses; o gabarito escolheu vocalizações e seguimento visual como marco esperado.",
    "tip": "Marcos até 6 meses: sorriso social (2m), controle cefálico (3–4m), rolar (5–6m), lalação.",
    "reference": "Ministério da Saúde — Caderneta da Criança, 2024. SBP — Tratado de Pediatria.",
    "tags": [
      "desenvolvimento neuropsicomotor",
      "marcos do desenvolvimento",
      "lactente",
      "puericultura"
    ]
  },
  {
    "id": "iamspe2025-72",
    "topography": "11",
    "topic": "Cardiopatias congênitas",
    "module": "Pediatria",
    "text": "Sopros cardíacos são frequentemente auscultados em crianças, sendo a maioria deles inocentes (funcionais). Qual das seguintes características NÃO é típica de um sopro inocente em crianças?",
    "options": [
      "Sopro sistólico de baixa intensidade (grau I-II/VI).",
      "Sopro melhor audível na borda esternal esquerda inferior ou na base do coração.",
      "Sopro que varia com a posição da criança (mais intenso em decúbito dorsal).",
      "Sopro acompanhado de outros sinais e sintomas, como cianose, dispneia ou retardo no crescimento.",
      "Sopro musical ou vibratório, com timbre suave."
    ],
    "correctAnswer": 3,
    "explanation": "Sopro inocente é assintomático e o exame é normal. Sopro acompanhado de cianose, dispneia, cansaço às mamadas ou baixo ganho de peso sugere cardiopatia estrutural e exige investigação.",
    "commentary": "Baixa intensidade (A): típica do inocente (≤ 2/6).\n\nBorda esternal esquerda ou base (B): localização usual (sopro de Still, sopro pulmonar).\n\nVaria com a posição (C): característica do inocente.\n\nMusical ou vibratório (E): o sopro de Still é musical.",
    "tip": "Sopro inocente: os \"7 S\" — sensível (varia), curto, sistólico, suave, pequeno, sozinho, sem sintomas.",
    "reference": "Sociedade Brasileira de Pediatria — Tratado de Pediatria, 5ª ed. — Cardiologia.",
    "tags": [
      "sopro inocente",
      "sopro cardíaco",
      "cardiopatia congênita",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2025-73",
    "topography": "11",
    "topic": "Asma infantil",
    "module": "Pediatria",
    "text": "A síndrome do lactente chiador é uma condição comum em crianças pequenas, caracterizada por episódios recorrentes de sibilância. A avaliação radiológica pode auxiliar no diagnóstico diferencial e no manejo dessa síndrome. Qual das seguintes afirmações sobre o papel da radiografia de tórax na síndrome do lactente chiador está CORRETA?",
    "options": [
      "A radiografia de tórax é essencial para o diagnóstico da síndrome do lactente chiador, sendo necessária em todos os casos para confirmar o diagnóstico.",
      "A radiografia de tórax é útil para diferenciar a asma de outras causas de sibilância, como a aspiração de corpo estranho e a malformação congênita das vias aéreas.",
      "A presença de hiperinsuflação pulmonar e infiltrado intersticial difuso na radiografia de tórax é característica da bronquiolite viral aguda, principal causa da síndrome do lactente chiador.",
      "A radiografia de tórax normal exclui o diagnóstico de asma, sendo indicativa de outras causas de sibilância, como refluxo gastroesofágico ou infecções respiratórias.",
      "A radiografia de tórax deve ser realizada rotineiramente durante as crises de sibilância, para monitorar a resposta ao tratamento e identificar possíveis complicações."
    ],
    "correctAnswer": 1,
    "explanation": "A radiografia de tórax não é rotina no lactente sibilante, mas ajuda a investigar diagnósticos diferenciais quando há sinais de alerta: corpo estranho (hiperinsuflação unilateral), malformações (anel vascular, sequestro), cardiopatias e infecções.",
    "commentary": "Essencial em todos os casos (A): o diagnóstico é clínico.\n\nHiperinsuflação com infiltrado como característica (C): são achados inespecíficos, e a radiografia não é indicada de rotina na bronquiolite.\n\nRadiografia normal exclui asma (D): na asma a radiografia costuma ser normal.\n\nRotina nas crises (E): só se houver suspeita de complicação.",
    "tip": "Lactente sibilante: raio X quando atípico, grave, persistente ou com suspeita de corpo estranho.",
    "reference": "Sociedade Brasileira de Pediatria — Sibilância recorrente do lactente e pré-escolar, 2017.",
    "tags": [
      "lactente sibilante",
      "radiografia de tórax",
      "sibilância",
      "diagnóstico diferencial"
    ]
  },
  {
    "id": "iamspe2025-74",
    "topography": "11",
    "topic": "Cardiopatias congênitas",
    "module": "Pediatria",
    "text": "Os achados semiológicos característicos na síndrome do bebê azul em neonatos estão associados principalmente à/ao:",
    "options": [
      "Cianose central persistente agravada pelo choro, sem melhora com administração de oxigênio suplementar.",
      "Palidez cutânea generalizada associada à taquicardia e hiperpnéia em repouso.",
      "Rubor facial evidente durante o choro, com melhora após elevação da cabeça.",
      "Cianose periférica transitória em extremidades, com pulsos femorais amplos e simétricos.",
      "Icterícia generalizada com discreta coloração azulada em leitos ungueais e mucosas."
    ],
    "correctAnswer": 0,
    "explanation": "A \"síndrome do bebê azul\" é a cianose central das cardiopatias congênitas cianogênicas (shunt direita-esquerda). A cianose é persistente, piora com choro/esforço e não melhora com oxigênio — base do teste da hiperóxia.",
    "commentary": "Palidez com taquicardia (B): sugere choque ou anemia.\n\nRubor facial (C): não é cianose.\n\nCianose periférica com pulsos amplos (D): acrocianose é benigna no RN.\n\nIcterícia (E): não caracteriza a síndrome.",
    "tip": "Cianose que não melhora com O₂ (PaO₂ < 150 mmHg no teste da hiperóxia) = cardiopatia cianogênica.",
    "reference": "Sociedade Brasileira de Pediatria — Teste do coraçãozinho e cardiopatias congênitas críticas, 2022.",
    "tags": [
      "cianose central",
      "cardiopatia congênita cianogênica",
      "teste da hiperóxia",
      "neonatologia"
    ]
  },
  {
    "id": "iamspe2025-75",
    "topography": "11",
    "topic": "Anemia ferropriva",
    "module": "Pediatria",
    "text": "Entre os achados laboratoriais no hemograma sugestivos de anemia ferropriva em crianças, qual é característico dessa condição?",
    "options": [
      "Microcitose, hipocromia e aumento da contagem de reticulócitos.",
      "Normocitose, normocromia e leucocitose reativa.",
      "Microcitose, hipocromia e aumento do RDW (red cell distribution width).",
      "Macrocitose, hipocromia e aumento do VCM (volume corpuscular médio).",
      "Normocitose, hipocromia e plaquetopenia leve."
    ],
    "correctAnswer": 2,
    "explanation": "A anemia ferropriva é microcítica e hipocrômica, com RDW aumentado (anisocitose) já nas fases iniciais. Reticulócitos estão baixos ou normais (produção comprometida).",
    "commentary": "Reticulócitos aumentados (A): a reticulocitose indica hemólise ou sangramento agudo.\n\nNormocítica normocrômica (B): padrão de doença crônica ou perda aguda.\n\nMacrocitose (D): sugere deficiência de B12/folato.\n\nNormocitose com plaquetopenia (E): não é o padrão; a ferropenia costuma causar trombocitose.",
    "tip": "Ferropriva: VCM ↓, HCM ↓, RDW ↑, ferritina ↓; talassemia minor: RDW normal.",
    "reference": "Sociedade Brasileira de Pediatria — Consenso sobre anemia ferropriva, 2021.",
    "tags": [
      "anemia ferropriva",
      "RDW",
      "microcitose",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2025-76",
    "topography": "11",
    "module": "Pediatria",
    "text": "Entre as indicações para o uso de ibuprofeno em pediatria, aquela respaldada por sua ação farmacológica é:",
    "options": [
      "Redução da febre e alívio da dor leve a moderada em infecções virais e bacterianas.",
      "Prevenção de crises asmáticas em crianças com hiper-responsividade brônquica.",
      "Controle de convulsões febris em crianças suscetíveis, como terapia de manutenção.",
      "Tratamento de infecções bacterianas do trato respiratório superior com dor associada.",
      "Alívio de náuseas e vômitos em doenças gastrointestinais autolimitadas."
    ],
    "correctAnswer": 0,
    "explanation": "O ibuprofeno é um AINE com ação antipirética, analgésica e anti-inflamatória (inibe a COX e a síntese de prostaglandinas). Em pediatria, sua indicação respaldada é o controle de febre e de dor leve a moderada, qualquer que seja a causa.",
    "commentary": "Prevenção de crises de asma (B): AINEs não previnem asma e podem até precipitar broncoespasmo em sensíveis.\n\nProfilaxia de convulsão febril (C): antitérmicos não previnem convulsões febris.\n\nTratamento de infecção bacteriana (D): não tem ação antimicrobiana; só alivia sintomas.\n\nNáuseas e vômitos (E): não é antiemético e pode irritar a mucosa gástrica.",
    "tip": "Antitérmico não previne convulsão febril — trata o desconforto da criança.",
    "reference": "Sociedade Brasileira de Pediatria — Documento científico: febre na criança, 2021.",
    "tags": [
      "ibuprofeno",
      "febre",
      "analgesia",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2025-77",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Pediatria",
    "text": "O tratamento da tuberculose pulmonar em crianças apresenta particularidades em relação ao tratamento em adultos. Considerando as diretrizes do Ministério da Saúde do Brasil, qual das seguintes afirmações sobre o tratamento da tuberculose pulmonar em crianças está INCORRETA?",
    "options": [
      "O esquema básico de tratamento para crianças com tuberculose pulmonar sensível aos fármacos é composto por quatro medicamentos: rifampicina, isoniazida, pirazinamida e etambutol.",
      "A rifampicina, um dos medicamentos do esquema básico, pode causar coloração alaranjada da urina, suor e lágrimas, o que deve ser informado aos pais ou responsáveis pela criança.",
      "A isoniazida, outro medicamento do esquema básico, pode causar neuropatia periférica como efeito adverso, sendo necessária a suplementação com piridoxina (vitamina B6) para prevenir essa complicação.",
      "A duração do tratamento da tuberculose pulmonar em crianças é geralmente mais curta do que em adultos, variando de 4 a 6 meses, dependendo da forma clínica da doença.",
      "Em caso de tuberculose pulmonar resistente aos fármacos, o tratamento é mais complexo e prolongado, podendo envolver a combinação de diferentes medicamentos e a hospitalização da criança."
    ],
    "correctAnswer": 0,
    "explanation": "A afirmativa incorreta é a A: no Brasil, crianças menores de 10 anos tratam tuberculose sensível com três fármacos (rifampicina, isoniazida e pirazinamida — RHZ) por 2 meses, seguidos de RH por 4 meses. O etambutol entra no esquema a partir dos 10 anos.",
    "commentary": "Urina alaranjada pela rifampicina (B): correta; deve-se orientar a família.\n\nNeuropatia pela isoniazida e piridoxina (C): a neuropatia é efeito conhecido e a piridoxina previne; em crianças a suplementação é indicada sobretudo em desnutridas, HIV ou aleitamento exclusivo.\n\nDuração mais curta (D): o esquema padrão é de 6 meses, mas o MS passou a admitir 4 meses para formas não graves em crianças.\n\nTB resistente com esquemas complexos (E): correta.",
    "alert": "A alternativa D também é questionável, pois o esquema padrão infantil dura 6 meses; o gabarito considerou A a incorreta.",
    "tip": "TB em < 10 anos: RHZ (sem etambutol), 2RHZ + 4RH.",
    "reference": "Ministério da Saúde — Manual de Recomendações para o Controle da Tuberculose no Brasil, 2ª ed., 2019.",
    "tags": [
      "tuberculose",
      "tuberculose na infância",
      "esquema RHZ",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2025-78",
    "topography": "11",
    "module": "Pediatria",
    "text": "A síndrome mão-pé-boca é uma doença viral comum na infância, caracterizada por lesões cutâneas e mucosas. Qual das seguintes alternativas NÃO descreve um achado típico da síndrome mão-pé-boca?",
    "options": [
      "Lesões vesiculares (pequenas bolhas) nas palmas das mãos e plantas dos pés.",
      "Lesões ulcerativas (aftas) na mucosa oral, especialmente na língua, gengiva e palato.",
      "Exantema maculopapular (manchas vermelhas e elevadas) no tronco e membros.",
      "Febre alta persistente por mais de 7 dias.",
      "Mal-estar, inapetência e irritabilidade."
    ],
    "correctAnswer": 3,
    "explanation": "A doença mão-pé-boca (enterovírus, sobretudo Coxsackie A16 e enterovírus 71) cursa com febre baixa a moderada por 1–3 dias, mal-estar, úlceras orais e vesículas em mãos, pés e nádegas. Febre alta persistente por mais de 7 dias não é típica e sugere complicação ou outro diagnóstico (ex.: Kawasaki).",
    "commentary": "Vesículas em palmas e plantas (A): achado típico.\n\nÚlceras orais (B): achado típico, com dor e recusa alimentar.\n\nExantema maculopapular (C): pode ocorrer, inclusive em nádegas e membros.\n\nMal-estar e irritabilidade (E): sintomas comuns.",
    "tip": "Febre > 5 dias com mucosite e alterações de extremidades: pense em Kawasaki.",
    "reference": "Sociedade Brasileira de Pediatria — Doença mão-pé-boca, Guia prático, 2019.",
    "tags": [
      "doença mão-pé-boca",
      "enterovírus",
      "doenças exantemáticas",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2025-79",
    "topography": "11",
    "module": "Pediatria",
    "text": "Os parâmetros avaliados no índice de Apgar ao nascimento incluem:",
    "options": [
      "Temperatura corporal, frequência cardíaca, tônus muscular, reflexo de sucção e cor da pele.",
      "Frequência cardíaca, esforço respiratório, reflexo pupilar, tônus muscular e coloração das extremidades.",
      "Frequência cardíaca, respiração, cor da pele, tônus muscular e reflexo à estimulação.",
      "Frequência cardíaca, esforço respiratório, reflexo de Moro, movimentação ativa e temperatura corporal.",
      "Reflexo de sucção, frequência cardíaca, cor dos lábios, esforço respiratório e movimentação das extremidades."
    ],
    "correctAnswer": 2,
    "explanation": "O índice de Apgar avalia cinco parâmetros, cada um de 0 a 2: frequência cardíaca, esforço respiratório, tônus muscular, irritabilidade reflexa (resposta ao estímulo) e cor da pele. É registrado no 1º e 5º minutos.",
    "commentary": "Temperatura e sucção (A): não fazem parte do Apgar.\n\nReflexo pupilar (B): não faz parte.\n\nMoro e temperatura (D): não fazem parte.\n\nSucção e cor dos lábios (E): não fazem parte.",
    "tip": "Apgar não orienta o início da reanimação — FC e respiração sim.",
    "reference": "Sociedade Brasileira de Pediatria — Programa de Reanimação Neonatal, 2022.",
    "tags": [
      "índice de Apgar",
      "recém-nascido",
      "sala de parto",
      "neonatologia"
    ]
  },
  {
    "id": "iamspe2025-80",
    "topography": "11",
    "topic": "Calendário vacinal",
    "module": "Pediatria",
    "text": "No Programa Nacional de Imunizações (PNI), a substituição da vacina oral poliomielite (VOP) pela vacina inativada poliomielite (VIP) no esquema básico infantil foi baseada principalmente na justificativa de:",
    "options": [
      "Eliminação do risco de poliomielite vacinal associado ao uso de vacina oral.",
      "Maior facilidade de administração da vacina inativada em crianças menores de 2 anos.",
      "Redução da imunogenicidade da vacina oral em regiões endêmicas para poliovírus.",
      "Prolongamento da resposta imunológica com menor número de doses no esquema vacinal.",
      "Necessidade de reforço em populações não vacinadas, reduzindo a circulação de vírus selvagem."
    ],
    "correctAnswer": 0,
    "explanation": "A VOP (vírus atenuado) pode, raramente, reverter a virulência e causar poliomielite paralítica associada à vacina, ou originar poliovírus derivado da vacina circulante. Com a eliminação do vírus selvagem, esse risco passou a pesar mais que o benefício, e o PNI adotou a VIP (inativada), que não causa doença vacinal. Desde 2024 o esquema é exclusivamente com VIP.",
    "commentary": "Facilidade de administração (B): a VOP oral é mais fácil de aplicar.\n\nMenor imunogenicidade da VOP (C): não foi a justificativa principal.\n\nMenos doses (D): o número de doses não diminuiu.\n\nReforço em não vacinados (E): não é o motivo da troca.",
    "tip": "Troca VOP → VIP: eliminar a pólio vacinal.",
    "reference": "Ministério da Saúde — Nota Técnica sobre substituição da VOP pela VIP, 2023/2024.",
    "tags": [
      "poliomielite",
      "vacina VIP",
      "vacina VOP",
      "imunização"
    ]
  },
  {
    "id": "iamspe2025-81",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Na aplicação prática da Teoria da Hierarquia das Necessidades de Abraham Maslow em saúde pública, qual das seguintes afirmações descreve corretamente a relação entre as necessidades básicas e a promoção da saúde?",
    "options": [
      "A necessidade de autoeficácia, focando na capacidade do indivíduo em atingir objetivos e superar desafios, é primordial para a promoção da saúde e deve ser priorizada sobre as necessidades fisiológicas.",
      "A necessidade de pertencimento e aceitação dentro da comunidade é a base para o desenvolvimento da saúde pública, superando a importância das necessidades fisiológicas e de segurança.",
      "A busca pela autorrealização, através da expressão criativa e do desenvolvimento pessoal, é essencial para a promoção da saúde e deve ser o foco principal das intervenções em saúde pública.",
      "A autorregulação emocional e o controle do estresse são os pilares fundamentais para a promoção da saúde, sendo mais importantes que as necessidades fisiológicas e sociais.",
      "As necessidades fisiológicas, como alimentação e abrigo, são fundamentais e devem ser atendidas primeiro para garantir a sobrevivência e a saúde básica, permitindo que as pessoas avancem para níveis superiores de bem-estar."
    ],
    "correctAnswer": 4,
    "explanation": "Na hierarquia de Maslow, as necessidades fisiológicas (alimento, água, abrigo) formam a base da pirâmide e precisam ser atendidas antes que o indivíduo busque segurança, pertencimento, estima e autorrealização. Em saúde pública, isso orienta priorizar condições básicas de vida.",
    "commentary": "Autoeficácia sobre fisiológicas (A): autoeficácia é conceito de Bandura e não supera necessidades básicas.\n\nPertencimento como base (B): é um nível intermediário.\n\nAutorrealização como foco (C): é o topo da pirâmide.\n\nAutorregulação emocional como pilar (D): não é um nível da pirâmide de Maslow.",
    "tip": "Maslow: fisiológicas → segurança → pertencimento → estima → autorrealização.",
    "reference": "Maslow AH. A Theory of Human Motivation, 1943.",
    "tags": [
      "hierarquia de Maslow",
      "promoção da saúde",
      "necessidades humanas",
      "saúde coletiva"
    ]
  },
  {
    "id": "iamspe2025-82",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Determinantes sociais da saúde, conforme proposto por Thomas McKeown, são mais bem caracterizados por:",
    "options": [
      "Influência da assistência médica na redução da morbidade.",
      "Relação causal entre fatores socioeconômicos (nutrição, habitação, trabalho) e saúde.",
      "Predominância de fatores genéticos na determinação da saúde.",
      "Interrelação entre meio ambiente e comportamentos de risco.",
      "Determinação da saúde pela estrutura social e relações de poder."
    ],
    "correctAnswer": 1,
    "explanation": "Thomas McKeown mostrou que a queda da mortalidade na Inglaterra e no País de Gales nos séculos XVIII e XIX ocorreu antes de vacinas e antibióticos eficazes, sendo explicada principalmente pela melhora da nutrição, da habitação e das condições de vida e trabalho — fatores socioeconômicos.",
    "commentary": "Assistência médica (A): McKeown justamente relativizou o papel da medicina.\n\nGenética (C): não é a tese dele.\n\nAmbiente e comportamento (D): visão mais próxima do modelo de Lalonde.\n\nEstrutura social e relações de poder (E): ênfase da determinação social (epidemiologia crítica latino-americana).",
    "tip": "Tese de McKeown: a nutrição e as condições de vida, não a medicina, reduziram a mortalidade.",
    "reference": "McKeown T. The Role of Medicine: Dream, Mirage, or Nemesis?, 1976.",
    "tags": [
      "McKeown",
      "determinantes sociais da saúde",
      "transição epidemiológica",
      "saúde coletiva"
    ]
  },
  {
    "id": "iamspe2025-83",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Hans Rosling, em suas análises sobre saúde global e desenvolvimento sustentável, enfatiza a importância de dados estatísticos na compreensão das desigualdades sociais. Qual das seguintes afirmações reflete corretamente um princípio central da teoria de Rosling sobre saúde global?",
    "options": [
      "O aumento da renda per capita é o único determinante da melhoria na saúde pública.",
      "As intervenções de saúde devem ser focadas exclusivamente em doenças infecciosas.",
      "A educação e o acesso à informação são fundamentais para a redução das desigualdades em saúde.",
      "O crescimento econômico não influencia a longevidade da população.",
      "A melhoria na saúde global é irrelevante para o desenvolvimento econômico dos países."
    ],
    "correctAnswer": 2,
    "explanation": "Hans Rosling (Factfulness, Gapminder) mostrou com dados que saúde e desenvolvimento econômico avançam juntos e que educação — especialmente de mulheres — e acesso à informação são motores da redução das desigualdades, da mortalidade infantil e da fecundidade.",
    "commentary": "Renda como único determinante (A): Rosling enfatiza múltiplos fatores.\n\nSó doenças infecciosas (B): não é sua tese.\n\nCrescimento econômico não influencia longevidade (D): ele mostrou forte correlação entre renda e expectativa de vida.\n\nSaúde irrelevante para economia (E): ele defendia que a saúde impulsiona o desenvolvimento.",
    "tip": "Rosling: \"o mundo melhorou mais do que pensamos\" — decisões baseadas em dados.",
    "reference": "Rosling H. Factfulness, 2018.",
    "tags": [
      "saúde global (Rosling)",
      "saúde global",
      "desigualdades em saúde",
      "educação"
    ]
  },
  {
    "id": "iamspe2025-84",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "No modelo teórico proposto por Hugh Leavell e Edwin Clark, o foco da Medicina Preventiva é dividido em níveis de prevenção. O nível de prevenção que inclui a detecção precoce de doenças e a aplicação de medidas para limitar a progressão do agravo é denominado:",
    "options": [
      "Prevenção secundária.",
      "Prevenção primária.",
      "Prevenção terciária.",
      "Prevenção quaternária.",
      "Promoção da saúde."
    ],
    "correctAnswer": 0,
    "explanation": "No modelo da história natural da doença de Leavell e Clark, a prevenção secundária atua no período patogênico inicial: diagnóstico precoce (rastreamento) e tratamento imediato para limitar a incapacidade.",
    "commentary": "Primária (B): promoção da saúde e proteção específica, antes da doença.\n\nTerciária (C): reabilitação após sequelas.\n\nQuaternária (D): evitar intervenções desnecessárias (iatrogenia); conceito posterior, de Jamoulle.\n\nPromoção da saúde (E): é parte da prevenção primária.",
    "tip": "Primária evita; secundária detecta cedo; terciária reabilita; quaternária protege do excesso.",
    "reference": "Leavell HR, Clark EG. Medicina Preventiva, 1976. Rouquayrol — Epidemiologia & Saúde, 8ª ed.",
    "tags": [
      "níveis de prevenção",
      "modelo de Leavell e Clark",
      "prevenção secundária",
      "história natural da doença"
    ]
  },
  {
    "id": "iamspe2025-85",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Segundo a teoria do Modelo de Crenças em Saúde, proposta por Rosenstock, Hochbaum e Becker, o principal fator que influencia a adoção de hábitos saudáveis e a prevenção de doenças é:",
    "options": [
      "A percepção individual da gravidade da doença.",
      "O incentivo e apoio dos profissionais de saúde.",
      "O custo e a acessibilidade dos serviços de saúde.",
      "A percepção individual da suscetibilidade à doença.",
      "O nível socioeconômico e de escolaridade do indivíduo."
    ],
    "correctAnswer": 3,
    "explanation": "O Modelo de Crenças em Saúde afirma que a pessoa adota comportamentos preventivos conforme sua percepção de suscetibilidade (risco de adoecer), gravidade, benefícios e barreiras, além de pistas para ação e autoeficácia. O gabarito considerou a percepção de suscetibilidade como o fator principal.",
    "commentary": "Percepção de gravidade (A): é componente do modelo, mas o gabarito considerou a suscetibilidade como fator central.\n\nApoio de profissionais (B): é \"pista para ação\", fator secundário.\n\nCusto e acesso (C): fazem parte das barreiras percebidas.\n\nNível socioeconômico (E): são variáveis modificadoras, não o núcleo do modelo.",
    "alert": "O modelo não hierarquiza formalmente suscetibilidade e gravidade (ambas compõem a \"ameaça percebida\"); o gabarito optou pela suscetibilidade.",
    "tip": "Crenças em saúde: suscetibilidade + gravidade (ameaça) × benefícios − barreiras.",
    "reference": "Rosenstock IM. Historical Origins of the Health Belief Model, 1974.",
    "tags": [
      "modelo de crenças em saúde",
      "comportamento em saúde",
      "promoção da saúde",
      "saúde coletiva"
    ]
  },
  {
    "id": "iamspe2025-86",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Sir Geoffrey Rose, renomado epidemiologista e estatístico britânico, desenvolveu a teoria da \"estratégia de alto risco\" e a \"estratégia populacional\" para prevenção de doenças. Qual das alternativas abaixo descreve o princípio fundamental da estratégia populacional proposta por Geoffrey Rose?",
    "options": [
      "Priorizar intervenções em indivíduos com maior risco de desenvolver a doença, através de identificação e tratamento precoce.",
      "Direcionar ações preventivas para grupos populacionais específicos, com base em características socioeconômicas e culturais.",
      "Focar na prevenção primária, com medidas de promoção da saúde e proteção contra fatores de risco, a fim de evitar o surgimento da doença.",
      "Adotar medidas que visem reduzir a exposição da população como um todo aos fatores de risco, deslocando a curva de distribuição do fator de risco para a esquerda.",
      "Concentrar esforços em ações de reabilitação e reinserção social de indivíduos que já desenvolveram a doença, minimizando suas sequelas."
    ],
    "correctAnswer": 3,
    "explanation": "Geoffrey Rose propôs que a estratégia populacional busca reduzir a exposição de toda a população ao fator de risco, deslocando a curva de distribuição para a esquerda (ex.: reduzir sal na indústria). Pequenas mudanças em muitas pessoas previnem mais casos do que grandes mudanças em poucos indivíduos de alto risco — o \"paradoxo da prevenção\".",
    "commentary": "Indivíduos de alto risco (A): é a estratégia de alto risco.\n\nGrupos específicos (B): é focalização, não a estratégia populacional.\n\nPrevenção primária genérica (C): descreve prevenção, mas não o princípio de deslocar a curva.\n\nReabilitação (E): prevenção terciária.",
    "tip": "Paradoxo de Rose: medida com grande benefício coletivo traz pouco benefício a cada indivíduo.",
    "reference": "Rose G. Sick individuals and sick populations. Int J Epidemiol, 1985.",
    "tags": [
      "estratégia de Rose",
      "estratégia populacional",
      "paradoxo da prevenção",
      "epidemiologia"
    ]
  },
  {
    "id": "iamspe2025-87",
    "topography": "2.1",
    "topic": "Tabagismo",
    "module": "Clínica Médica",
    "text": "Paciente feminina, 52 anos, tabagista de 30 anos-maço, sem comorbidades, apresenta score de Fagerström 8 (dependência elevada), três tentativas prévias de cessação com recaída em até 60 dias, último cigarro há 12 horas. Refere forte fissura, irritabilidade e ansiedade. Estágio motivacional de ação, CO exalado de 18ppm, sem contraindicações medicamentosas. Na estratégia terapêutica baseada em evidências para cessação do tabagismo, considerando características individuais e preditores de resposta, selecione a afirmativa correta:",
    "options": [
      "A combinação de adesivo de nicotina 21mg/dia com goma 4mg sob demanda está indicada nas primeiras 8 semanas, seguida por monoterapia com adesivo em desmame gradual por mais 4 semanas.",
      "O uso de vareniclina 1mg 12/12h deve ser iniciado 7 dias antes da data de cessação, com titulação gradual da dose e manutenção por 12 semanas independente da resposta inicial.",
      "A associação de bupropiona 150mg 12/12h com adesivo de nicotina 14mg/dia tem eficácia superior à vareniclina em monoterapia em pacientes com alta dependência e múltiplas recaídas.",
      "O tratamento inicial com adesivo de nicotina 21mg/dia associado à bupropiona 150mg/dia tem menor eficácia que a vareniclina em monoterapia para prevenção de recaídas precoces.",
      "A terapia combinada com vareniclina 1mg 12/12h e bupropiona 150mg 12/12h aumenta as taxas de abstinência em 24 semanas quando comparada à vareniclina isolada em fumantes com Fagerström >7."
    ],
    "correctAnswer": 4,
    "explanation": "Fumante com alta dependência (Fagerström 8) e várias recaídas: a vareniclina é o fármaco mais eficaz isoladamente. Em fumantes muito dependentes, a combinação de vareniclina com bupropiona mostrou aumento das taxas de abstinência em relação à vareniclina isolada em alguns ensaios, e foi a afirmativa considerada correta.",
    "commentary": "Adesivo + goma por 8 semanas e desmame (A): a terapia combinada de nicotina é eficaz, mas o esquema descrito não é o mais indicado para quem já falhou várias vezes.\n\nVareniclina iniciada já em 1 mg 12/12 h (B): a titulação começa com 0,5 mg/dia por uma semana.\n\nBupropiona + adesivo superior à vareniclina (C): não há essa superioridade demonstrada.\n\nAdesivo + bupropiona 150 mg/dia (D): a afirmação comparativa não é sustentada de forma consistente.",
    "alert": "O benefício da associação vareniclina + bupropiona é modesto e não confirmado em todos os estudos.",
    "tip": "Vareniclina: 0,5 mg/dia (3 dias) → 0,5 mg 12/12 h (4 dias) → 1 mg 12/12 h; data de parada no 8º dia.",
    "reference": "INCA/Ministério da Saúde — PCDT do Tabagismo, 2020. Ebbert JO et al. JAMA, 2014.",
    "tags": [
      "tabagismo",
      "vareniclina",
      "bupropiona",
      "cessação do tabagismo"
    ]
  },
  {
    "id": "iamspe2025-88",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Na saúde coletiva, o estudo epidemiológico que avalia a relação entre exposição e desfecho em um único momento, fornecendo uma fotografia da frequência e distribuição das condições de saúde em uma população, é denominado:",
    "options": [
      "Estudo de coorte.",
      "Estudo de caso-controle.",
      "Ensaio clínico randomizado.",
      "Estudo transversal.",
      "Estudo ecológico."
    ],
    "correctAnswer": 3,
    "explanation": "O estudo transversal (seccional) mede exposição e desfecho no mesmo momento, como uma \"fotografia\" da população. É adequado para estimar prevalência, mas não estabelece a sequência temporal entre exposição e desfecho.",
    "commentary": "Coorte (A): acompanha expostos e não expostos ao longo do tempo (incidência).\n\nCaso-controle (B): parte do desfecho e investiga exposição passada.\n\nEnsaio clínico (C): o pesquisador aloca a intervenção.\n\nEcológico (E): a unidade de análise é o grupo, não o indivíduo.",
    "tip": "Transversal = prevalência; coorte = incidência e risco relativo; caso-controle = odds ratio.",
    "reference": "Rouquayrol — Epidemiologia & Saúde, 8ª ed. Medronho — Epidemiologia, 2ª ed.",
    "tags": [
      "estudo transversal",
      "desenhos de estudo",
      "prevalência",
      "epidemiologia"
    ]
  },
  {
    "id": "iamspe2025-89",
    "topography": "7.2",
    "topic": "Hanseníase",
    "module": "Clínica Médica",
    "text": "Paciente masculino, 43 anos, apresenta mancha hipocrômica em face posterior do antebraço direito com 8cm de diâmetro, bordas mal definidas e alteração de sensibilidade térmica à avaliação com tubos de água quente/fria, sem alteração de sensibilidade dolorosa ou tátil. Teste de histamina evidencia resposta ausente na lesão e presente na pele normal. Baciloscopia de raspado dérmico negativa nos 6 sítios. Na avaliação diagnóstica complementar e classificação operacional da hanseníase, selecione a afirmativa correta:",
    "options": [
      "A avaliação da sensibilidade térmica por tubos com água a 45°C/20°C apresenta especificidade de 95% para diagnóstico de lesões hansênicas quando comparada ao teste com monofilamentos.",
      "O teste de pilocarpina a 1% com resposta sudoral ausente na lesão e presente na pele adjacente indica comprometimento autonômico seletivo, característico da forma indeterminada.",
      "A presença do reflexo pilomotor de Souza Campos diminuído na lesão após estímulo farádico tem sensibilidade de 90% para classificação como paucibacilar quando associada à baciloscopia negativa.",
      "O teste da histamina apresentando resposta tripla ausente na lesão indica comprometimento neural inicial, sendo desnecessária biópsia para confirmação diagnóstica em área endêmica.",
      "A resposta positiva ao teste do suor com ninidrina em papel filtro na pele adjacente e negativa na lesão tem acurácia superior ao teste da histamina para avaliação autonômica."
    ],
    "correctAnswer": 0,
    "explanation": "Mancha hipocrômica única com alteração de sensibilidade térmica e baciloscopia negativa é hanseníase paucibacilar (lesão única, possivelmente indeterminada). O gabarito considerou correta a afirmativa sobre o teste térmico com tubos de água quente e fria, que é o teste de sensibilidade mais precoce e específico, já que a sensibilidade térmica é a primeira a se alterar.",
    "commentary": "Pilocarpina (B): a ausência de sudorese indica dano autonômico, mas não é exclusiva da forma indeterminada.\n\nReflexo pilomotor com sensibilidade de 90% (C): dado numérico sem respaldo.\n\nHistamina dispensa biópsia (D): o teste ajuda no diagnóstico, mas a afirmação é absoluta; em casos duvidosos a biópsia pode ser necessária.\n\nNinidrina superior à histamina (E): não há essa superioridade estabelecida.",
    "alert": "Os números citados na alternativa A (especificidade de 95%) não têm referência clara; o gabarito a considerou correta por ser o teste térmico o mais útil na prática.",
    "tip": "Na hanseníase, a sensibilidade térmica é a primeira a se perder, depois a dolorosa e a tátil.",
    "reference": "Ministério da Saúde — Protocolo Clínico e Diretrizes Terapêuticas da Hanseníase, 2022.",
    "tags": [
      "hanseníase",
      "sensibilidade térmica",
      "paucibacilar",
      "teste de histamina"
    ]
  },
  {
    "id": "iamspe2025-90",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Paciente masculino, 45 anos, procura a Unidade Básica de Saúde queixando-se de desânimo, fadiga e dificuldade de concentração há cerca de 2 meses. Ele relata perda de interesse em atividades que antes lhe davam prazer, além de insônia e perda de apetite. Para auxiliar no diagnóstico e avaliação da gravidade dos sintomas, o médico de família e comunidade decide aplicar a escala PHQ-9. O paciente obtém escore 12 na escala. Qual da interpretação deste resultado e a conduta mais adequada?",
    "options": [
      "Depressão leve; iniciar tratamento com antidepressivo em dose baixa e acompanhamento regular.",
      "Depressão moderada; iniciar tratamento com antidepressivo em dose moderada e encaminhamento para psicoterapia.",
      "Depressão grave; iniciar tratamento com antidepressivo em dose alta e avaliação psiquiátrica urgente.",
      "Ansiedade generalizada; prescrever benzodiazepínico e encaminhar para avaliação psicológica.",
      "Transtorno bipolar; encaminhar para avaliação psiquiátrica para iniciar estabilizador de humor."
    ],
    "correctAnswer": 1,
    "explanation": "No PHQ-9, os escores são: 5–9 leve, 10–14 moderada, 15–19 moderadamente grave e ≥ 20 grave. O escore 12 indica depressão moderada, para a qual se recomenda antidepressivo e/ou psicoterapia, com acompanhamento.",
    "commentary": "Leve (A): o escore 12 está acima do limite de 10.\n\nGrave (C): exigiria ≥ 20.\n\nAnsiedade generalizada (D): o PHQ-9 avalia depressão; ansiedade usa o GAD-7.\n\nBipolar (E): não há história de mania/hipomania.",
    "tip": "PHQ-9: 5 leve, 10 moderada, 15 moderadamente grave, 20 grave.",
    "reference": "Kroenke K et al. The PHQ-9, 2001. Ministério da Saúde — Cadernos de Atenção Básica nº 34: Saúde Mental.",
    "tags": [
      "PHQ-9",
      "depressão",
      "atenção primária",
      "saúde mental"
    ]
  },
  {
    "id": "iamspe2025-91",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "O princípio da longitudinalidade, essencial para a efetividade da Estratégia Saúde da Família, compreende:",
    "options": [
      "A coordenação do cuidado, com articulação entre os diversos níveis de atenção à saúde.",
      "A abordagem centrada na família, considerando seu contexto socioeconômico e cultural.",
      "A responsabilidade da equipe pelo acompanhamento integral do indivíduo ao longo do tempo.",
      "A atenção às demandas agudas e urgentes, com acesso facilitado aos serviços de saúde.",
      "A ênfase em ações de promoção da saúde e prevenção de agravos na comunidade."
    ],
    "correctAnswer": 2,
    "explanation": "Longitudinalidade é o vínculo e a responsabilidade da equipe pelo cuidado da pessoa ao longo do tempo, independentemente da presença de doença — um dos atributos essenciais da APS segundo Barbara Starfield.",
    "commentary": "Coordenação do cuidado (A): é outro atributo essencial.\n\nOrientação familiar (B): é atributo derivado.\n\nAcesso às demandas agudas (D): corresponde ao primeiro contato/acessibilidade.\n\nPromoção e prevenção na comunidade (E): relaciona-se à orientação comunitária.",
    "tip": "Atributos de Starfield: primeiro contato, longitudinalidade, integralidade, coordenação; derivados: família, comunidade, competência cultural.",
    "reference": "Starfield B. Atenção Primária: equilíbrio entre necessidades de saúde, serviços e tecnologia, 2002.",
    "tags": [
      "longitudinalidade",
      "atenção primária",
      "ESF",
      "atributos da APS"
    ]
  },
  {
    "id": "iamspe2025-92",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "O método PRACTICE é uma abordagem sistemática que visa facilitar a avaliação das famílias em contextos de saúde. Qual das seguintes opções descreve corretamente os componentes do acrônimo PRACTICE e suas respectivas funções na avaliação familiar?",
    "options": [
      "Problema apresentado, Relações e estrutura, Afeto, Comunicação, Tempo de vida, Intervenção, Coping com estresse, Ecologia.",
      "Problema apresentado, Papéis e estrutura, Afeto, Comunicação, Tempo de vida, Intervenção, Conflitos e estresse, Ecologia.",
      "Problema apresentado, Papéis e estrutura, Afeto, Comunicação, Tempo de vida, Doença, Coping com estresse, Ecologia.",
      "Problema apresentado, Relações e estrutura, Afeto, Conflitos, Tempo de vida, Intervenção, Coping com estresse, Ecologia.",
      "Problema apresentado, Papéis e estrutura, Afeto, Comunicação, Tempo de vida, Doença crônica, Ecologia."
    ],
    "correctAnswer": 2,
    "explanation": "PRACTICE é uma ferramenta de avaliação familiar: Problema apresentado, Papéis e estrutura (Roles), Afeto, Comunicação, Tempo no ciclo de vida, Doença na família (Illness), Coping com estresse e Ecologia (rede de apoio e recursos).",
    "commentary": "Relações e Intervenção (A): o R é \"papéis\" (roles) e o I é \"doença\" (illness).\n\nIntervenção e Conflitos (B): mesmo erro no I e no C.\n\nRelações e Conflitos (D): troca os componentes.\n\nFalta o \"Coping\" (E): a sequência fica incompleta.",
    "tip": "PRACTICE: o \"I\" é Illness (doença), não intervenção.",
    "reference": "Gusso G, Lopes JMC — Tratado de Medicina de Família e Comunidade, 2ª ed. — Abordagem familiar.",
    "tags": [
      "PRACTICE",
      "abordagem familiar",
      "medicina de família e comunidade",
      "ferramentas de avaliação familiar"
    ]
  },
  {
    "id": "iamspe2025-93",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Saúde Coletiva",
    "text": "Na atenção primária em saúde, o método diagnóstico de escolha para confirmar a tuberculose pulmonar em pacientes com suspeita clínica é:",
    "options": [
      "Baciloscopia do escarro, evidenciando a presença de bacilos ácido-alcoólico resistentes (BAAR).",
      "Radiografia de tórax, mostrando alterações cavitárias típicas em lobos superiores.",
      "Teste tuberculínico (PPD), indicando infecção latente ou ativa pelo Mycobacterium tuberculosis.",
      "Tomografia computadorizada de tórax, identificando lesões pulmonares de alta resolução.",
      "Cultura do escarro para Mycobacterium tuberculosis, com crescimento em meio específico."
    ],
    "correctAnswer": 0,
    "explanation": "Na atenção primária, a confirmação de tuberculose pulmonar é feita por exame de escarro: baciloscopia (BAAR) ou, onde disponível, teste rápido molecular (TRM-TB), hoje preferencial no Brasil. Entre as opções, a baciloscopia é o método diagnóstico de escolha.",
    "commentary": "Radiografia (B): sugere, mas não confirma.\n\nPPD (C): indica infecção (latente), não doença ativa.\n\nTC (D): auxilia, mas não confirma.\n\nCultura (E): é o padrão-ouro, mas demora semanas; indicada em casos específicos (resistência, baciloscopia negativa, populações vulneráveis).",
    "tip": "Sintomático respiratório (tosse ≥ 3 semanas): duas amostras de escarro — TRM-TB ou baciloscopia.",
    "reference": "Ministério da Saúde — Manual de Recomendações para o Controle da Tuberculose no Brasil, 2019.",
    "tags": [
      "tuberculose",
      "baciloscopia",
      "atenção primária",
      "diagnóstico"
    ]
  },
  {
    "id": "iamspe2025-94",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Na prática da medicina de família, qual das seguintes afirmações descreve corretamente o conceito de \"notificação compulsória\" em vigilância epidemiológica?",
    "options": [
      "Notificação compulsória é o processo de comunicação voluntária de doenças infecciosas entre médicos, garantindo a privacidade dos pacientes e sem necessidade de intervenção governamental.",
      "A notificação compulsória é um sistema de vigilância que utiliza exclusivamente técnicas laboratoriais para identificar e reportar surtos de doenças infecciosas, sem a necessidade de registros clínicos.",
      "Notificação compulsória é um método de vigilância passiva que depende da observação comunitária e relatos espontâneos de casos de doenças por indivíduos não profissionais.",
      "Notificação compulsória é um sistema de coleta de dados anônimos sobre doenças crônicas, sem incluir doenças transmissíveis, para análise estatística em estudos epidemiológicos.",
      "Notificação compulsória refere-se à exigência legal de comunicação de certas doenças e agravos à saúde às autoridades de saúde pública, permitindo a implementação de medidas de controle e prevenção."
    ],
    "correctAnswer": 4,
    "explanation": "Notificação compulsória é a comunicação obrigatória, por lei, de doenças, agravos e eventos de saúde pública listados pelo Ministério da Saúde, feita por profissionais e serviços (públicos e privados) às autoridades sanitárias, para permitir medidas de controle.",
    "commentary": "Comunicação voluntária entre médicos (A): é obrigatória e dirigida às autoridades.\n\nSó laboratorial (B): é feita a partir da suspeita clínica.\n\nRelatos de leigos (C): qualquer cidadão pode comunicar, mas a obrigação é dos profissionais e serviços.\n\nSó doenças crônicas, anônima (D): inclui sobretudo doenças transmissíveis e é nominal.",
    "tip": "A notificação se faz na suspeita, sem esperar confirmação.",
    "reference": "Ministério da Saúde — Portaria de Consolidação nº 4/2017 e atualizações da Lista Nacional de Notificação Compulsória.",
    "tags": [
      "notificação compulsória",
      "vigilância epidemiológica",
      "SINAN",
      "saúde coletiva"
    ]
  },
  {
    "id": "iamspe2025-95",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "O Projeto Terapêutico Singular (PTS) na Medicina da Família é composto por:",
    "options": [
      "Diagnóstico clínico, plano terapêutico e acompanhamento.",
      "Avaliação biopsicossocial, plano de cuidado individualizado e rede de apoio.",
      "Anamnese, exame físico e prescrição medicamentosa.",
      "Diagnóstico diferencial, tratamento farmacológico e prevenção primária.",
      "Histórico clínico, plano de tratamento e avaliação de satisfação."
    ],
    "correctAnswer": 1,
    "explanation": "O PTS é um conjunto de condutas terapêuticas articuladas, construído pela equipe com o usuário, para situações complexas. Tem quatro momentos: diagnóstico (avaliação biopsicossocial e de vulnerabilidades), definição de metas, divisão de responsabilidades (incluindo rede de apoio) e reavaliação.",
    "commentary": "Diagnóstico clínico e plano (A): é visão biomédica restrita.\n\nAnamnese e prescrição (C): é a consulta tradicional.\n\nTratamento farmacológico (D): o PTS vai além do medicamento.\n\nAvaliação de satisfação (E): não é componente do PTS.",
    "tip": "PTS: diagnóstico ampliado → metas → responsabilidades → reavaliação.",
    "reference": "Ministério da Saúde — Clínica Ampliada e Compartilhada (PNH), 2009.",
    "tags": [
      "projeto terapêutico singular",
      "clínica ampliada",
      "atenção primária",
      "saúde coletiva"
    ]
  },
  {
    "id": "iamspe2025-96",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Na Saúde Coletiva, diferentes teóricos contribuíram com abordagens teóricas específicas que influenciaram a compreensão do processo saúde-doença. Preencha corretamente as lacunas com os nomes dos autores associados às seguintes descrições: ________ 1: Este autor é conhecido por abordar o habitus e os capitais (cultural, social, econômico e simbólico), evidenciando como as estruturas sociais influenciam o acesso à saúde e os determinantes sociais do adoecimento. ________ 2: Este teórico propõe a análise das práticas de saúde como práticas sociais, destacando a interdisciplinaridade e a interação entre saberes biomédicos e sociais. ________ 3: Este autor destaca a importância da abordagem crítica na Saúde Coletiva, enfatizando o papel das desigualdades estruturais e da determinação social da saúde no Brasil. As lacunas são corretamente preenchidas, respectivamente, por:",
    "options": [
      "Pierre Bourdieu, Schraiber e Paim.",
      "Almeida Filho, Pierre Bourdieu e Nunes.",
      "Pierre Bourdieu, Almeida Filho e Paim.",
      "Schraiber, Paim e Nunes.",
      "Nunes, Schraiber e Pierre Bourdieu."
    ],
    "correctAnswer": 0,
    "explanation": "Pierre Bourdieu formulou os conceitos de habitus e de capitais (cultural, social, econômico, simbólico). Lilia Blima Schraiber estudou as práticas de saúde como práticas sociais, na tradição do trabalho em saúde (com Ricardo Bruno Mendes-Gonçalves). Jairnilson Paim é referência da Saúde Coletiva crítica brasileira e da determinação social da saúde.",
    "commentary": "Almeida Filho, Bourdieu, Nunes (B): ordem incorreta para habitus e capitais.\n\nBourdieu, Almeida Filho, Paim (C): Almeida Filho é associado à epidemiologia e à complexidade, não às práticas como práticas sociais.\n\nSchraiber, Paim, Nunes (D): não inclui Bourdieu no item 1.\n\nNunes, Schraiber, Bourdieu (E): Bourdieu é o autor do habitus.",
    "tip": "Habitus e capitais = Bourdieu.",
    "reference": "Paim JS, Almeida Filho N. Saúde Coletiva: Teoria e Prática, 2014.",
    "tags": [
      "saúde coletiva",
      "teoria de Bourdieu",
      "determinação social da saúde",
      "teóricos da saúde coletiva"
    ]
  },
  {
    "id": "iamspe2025-97",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Uma das estratégias preventivas mais eficazes para reduzir a incidência de gravidez na adolescência, recomendada pela Organização Mundial da Saúde, é:",
    "options": [
      "Oferecer acesso irrestrito a métodos contraceptivos de longa duração para todas as adolescentes.",
      "Ampliar a cobertura do pré-natal e puerpério, com acompanhamento multidisciplinar.",
      "Implementar programas de educação sexual abrangentes nas escolas, com envolvimento familiar.",
      "Promover campanhas de abstinência sexual como principal estratégia de prevenção.",
      "Incentivar a interrupção da gravidez por meio de serviços de aborto legal e seguro."
    ],
    "correctAnswer": 2,
    "explanation": "A OMS recomenda educação sexual abrangente (baseada em evidências, adequada à idade) nas escolas, com envolvimento de famílias e comunidades, como estratégia central para reduzir a gravidez na adolescência, associada ao acesso a métodos contraceptivos.",
    "commentary": "Acesso irrestrito a LARC para todas (A): o acesso a contraceptivos é importante, mas como parte de uma estratégia ampla e com escolha informada.\n\nPré-natal e puerpério (B): cuidam da gestação, não a previnem.\n\nAbstinência (D): programas baseados só em abstinência não reduzem a gravidez.\n\nIncentivo ao aborto (E): não é estratégia de prevenção.",
    "tip": "Educação sexual abrangente não antecipa o início da vida sexual e reduz gravidez e IST.",
    "reference": "OMS — Preventing early pregnancy and poor reproductive outcomes among adolescents, 2011. UNESCO — Orientações técnicas de educação em sexualidade, 2018.",
    "tags": [
      "gravidez na adolescência",
      "educação sexual",
      "saúde do adolescente",
      "OMS"
    ]
  },
  {
    "id": "iamspe2025-98",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Em estudo ecológico realizado em município de grande porte, analisou-se a distribuição espacial da mortalidade infantil e seus determinantes sociais utilizando dados do último censo demográfico e sistemas de informação em saúde. Na análise multinível por setores censitários, controlada por variáveis individuais (idade materna, escolaridade e paridade), observou-se associação independente entre mortalidade infantil pós-neonatal e índice de privação social composto (IPS). Na interpretação da análise hierarquizada dos determinantes sociais e suas implicações para políticas públicas, selecione a afirmativa correta:",
    "options": [
      "O efeito do contexto socioeconômico sobre a mortalidade infantil pós-neonatal, após ajuste para variáveis individuais, indica necessidade de intervenções focalizadas exclusivamente nas famílias em situação de vulnerabilidade social.",
      "A associação entre IPS e mortalidade infantil demonstra interação cross-level quando a magnitude do efeito das variáveis individuais varia conforme o estrato socioeconômico do setor censitário.",
      "O coeficiente de correlação intraclasse de 25% na análise multinível indica que a variabilidade da mortalidade infantil é explicada principalmente por características individuais maternas.",
      "A análise espacial por setores censitários tem menor poder explicativo que dados agregados por distritos administrativos para identificação de disparidades na mortalidade infantil.",
      "O efeito contextual do IPS superior a 2,0 na razão de chances ajustada sugere causalidade reversa entre privação social e desfechos adversos na saúde infantil."
    ],
    "correctAnswer": 1,
    "explanation": "Na análise multinível, interação cross-level ocorre quando o efeito de uma variável individual (nível 1) varia conforme uma característica do contexto (nível 2). Se o efeito da escolaridade materna, por exemplo, muda conforme a privação do setor censitário, há interação entre níveis — a afirmativa correta.",
    "commentary": "Intervenções exclusivamente nas famílias vulneráveis (A): o efeito contextual independente indica a necessidade de intervenções sobre o território.\n\nICC de 25% explicado pelo individual (C): o ICC mede a proporção da variância atribuída ao contexto (25% entre setores).\n\nSetores censitários com menor poder explicativo (D): unidades menores costumam captar melhor as desigualdades.\n\nOR > 2 indica causalidade reversa (E): a magnitude da associação não indica causalidade reversa.",
    "tip": "ICC = parcela da variância do desfecho explicada pelo nível de grupo.",
    "reference": "Medronho — Epidemiologia, 2ª ed. — Análise multinível. Diez-Roux AV. Multilevel analysis in public health research, 2000.",
    "tags": [
      "análise multinível",
      "mortalidade infantil",
      "determinantes sociais da saúde",
      "epidemiologia"
    ]
  },
  {
    "id": "iamspe2025-99",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Um estudo epidemiológico buscou analisar a prevalência de transtornos mentais comuns, como depressão e ansiedade, em diferentes grupos populacionais. Os resultados evidenciaram maior prevalência desses transtornos em indivíduos com baixa renda, menor escolaridade e em situação de desemprego. Considerando os determinantes sociais da saúde mental, qual a principal conclusão que pode ser inferida a partir desses resultados?",
    "options": [
      "Fatores genéticos e hereditários são os principais responsáveis pela maior prevalência de transtornos mentais em populações vulneráveis.",
      "As condições socioeconômicas desfavoráveis atuam como fator de risco para o desenvolvimento de transtornos mentais, evidenciando a necessidade de ações intersetoriais para promoção da saúde mental.",
      "A maior prevalência de transtornos mentais em grupos vulneráveis se deve à falta de acesso a serviços de saúde mental especializados.",
      "Os transtornos mentais são mais prevalentes em indivíduos com baixa escolaridade devido à dificuldade de compreensão das informações sobre saúde mental.",
      "O desemprego aumenta o risco de transtornos mentais por causar isolamento social e perda do convívio familiar."
    ],
    "correctAnswer": 1,
    "explanation": "A maior prevalência de transtornos mentais comuns em pessoas com baixa renda, menor escolaridade e desemprego mostra que condições socioeconômicas desfavoráveis são fatores de risco (determinantes sociais) para saúde mental. A resposta exige ações intersetoriais, além do setor saúde.",
    "commentary": "Fatores genéticos (A): o estudo não avalia genética, e a associação é social.\n\nFalta de acesso especializado (C): o acesso não explica o adoecimento.\n\nDificuldade de compreensão (D): culpa o indivíduo e não se sustenta.\n\nDesemprego por isolamento (E): é mecanismo possível, mas não a conclusão principal do estudo.",
    "tip": "Transtornos mentais comuns seguem o gradiente social — pior renda, mais adoecimento.",
    "reference": "OMS — Social determinants of mental health, 2014.",
    "tags": [
      "saúde mental",
      "determinantes sociais da saúde",
      "transtornos mentais comuns",
      "intersetorialidade"
    ]
  },
  {
    "id": "iamspe2025-100",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Na saúde pública, a análise de bases de dados para o diagnóstico de saúde da comunidade utiliza indicadores epidemiológicos para identificar padrões e necessidades. Um exemplo de indicador derivado de bases de dados que permite mensurar a carga de doenças e avaliar o impacto de intervenções é:",
    "options": [
      "Coeficiente de incidência, que avalia a frequência de novos casos em um intervalo de tempo.",
      "Taxa de letalidade, que mede a gravidade de uma doença específica em relação aos óbitos.",
      "Prevalência, que estima a proporção de casos existentes em uma população definida.",
      "Taxa de mortalidade geral, que calcula os óbitos por todas as causas em uma população.",
      "Anos de Vida Perdidos por Incapacidade (DALY), que combina mortalidade e morbidade em uma única métrica."
    ],
    "correctAnswer": 4,
    "explanation": "O DALY (anos de vida ajustados por incapacidade) soma os anos de vida perdidos por morte prematura (YLL) e os anos vividos com incapacidade (YLD), combinando mortalidade e morbidade numa única medida de carga de doença. É usado no estudo Global Burden of Disease para priorizar e avaliar intervenções.",
    "commentary": "Incidência (A): mede casos novos, não a carga total.\n\nLetalidade (B): mede gravidade entre os doentes.\n\nPrevalência (C): mede casos existentes, sem considerar morte ou incapacidade.\n\nMortalidade geral (D): considera só óbitos.",
    "tip": "DALY = YLL + YLD.",
    "reference": "Murray CJL, Lopez AD — The Global Burden of Disease, 1996. GBD Brasil.",
    "tags": [
      "DALY",
      "carga de doença",
      "indicadores de saúde",
      "epidemiologia"
    ]
  }
];
