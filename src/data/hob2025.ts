import { Question } from '../types';

// HOB 2025 — residência médica (DF). 100 questões, 4 alternativas.
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
export const HOB_2025_QUESTIONS: Question[] = [
  {
    "id": "hob2025-1",
    "topography": "2.2",
    "topic": "Síndrome coronariana aguda",
    "module": "Clínica Médica",
    "text": "O Infarto Agudo do Miocárdio (IAM) é uma emergência médica caracterizada pela morte do tecido cardíaco devido à interrupção do suprimento sanguíneo, geralmente causada pela obstrução de uma artéria coronária. Assim:\n\nI. A Angina e o Infarto Agudo do Miocárdio sem Supradesnivelamento do Segmento ST (IAMSSST) tem fisiopatologias semelhantes, ambas resultando da isquemia miocárdica devido ao desbalanço entre a oferta e o consumo de oxigênio. II. No Infarto Agudo do Miocárdio com Supradesnivelamento do Segmento ST (IAMCSST), a ruptura de uma placa aterosclerótica leva a uma obstrução total do fluxo sanguíneo, resultando em morte celular e infarto transmural. III. A presença de uma placa aterosclerótica estável é a principal causa de eventos cardiovasculares, independentemente de sua composição ou grau de estenose.\n\nEstá CORRETO o que se afirma em:",
    "options": [
      "(A) Apenas III.",
      "(B) Apenas II.",
      "(C) Apenas I e II.",
      "(D) Apenas I e III."
    ],
    "correctAnswer": 2,
    "explanation": "I é correta: angina instável e IAM sem supra compartilham a mesma fisiopatologia (instabilização de placa com trombo não oclusivo e desequilíbrio entre oferta e consumo de O₂); diferem pela presença de necrose (troponina elevada) no infarto.\n\nII é correta: no IAM com supra, a ruptura de placa forma trombo oclusivo, com necrose transmural.\n\nIII é incorreta: os eventos agudos decorrem sobretudo de placas vulneráveis (núcleo lipídico grande, capa fibrosa fina), muitas vezes com estenose não significativa; a placa estável é a que menos rompe.",
    "commentary": "Apenas III (A): a III é a única afirmativa falsa.\n\nApenas II (B): a I também é correta.\n\nApenas I e III (D): a III é falsa e a II é verdadeira.",
    "reference": "Diretrizes da SBC sobre Angina Instável e IAM sem Supra (2021) / Braunwald — Tratado de Doenças Cardiovasculares",
    "tags": [
      "cardiologia",
      "síndrome coronariana aguda",
      "aterosclerose"
    ]
  },
  {
    "id": "hob2025-2",
    "topography": "2.2",
    "topic": "Arritmias",
    "module": "Clínica Médica",
    "text": "O Bloqueio Atrioventricular (BAV) de segundo grau é uma condição cardíaca que implica em falha na condução dos impulsos elétricos do átrio para os ventrículos, resultando em um padrão de ritmo irregular. É classificado em dois tipos: Mobitz I (Wenckebach) e Mobitz II. O que descreve corretamente o bloqueio atrioventricular de segundo grau do tipo Mobitz I (Wenckebach) é:",
    "options": [
      "(A) Ocorre uma pausa regular entre os complexos QRS, sem alteração do intervalo PR.",
      "(B) O bloqueio é caracterizado por um ritmo regular, com todas as ondas P seguidas de complexos QRS.",
      "(C) O intervalo PR permanece constante, mas há falha na condução de algumas ondas P.",
      "(D) Ocorre um aumento progressivo do intervalo PR até que uma onda P não gere um QRS, levando a uma pausa irregular."
    ],
    "correctAnswer": 3,
    "explanation": "No BAV de 2º grau Mobitz I (Wenckebach), o intervalo PR aumenta progressivamente até que uma onda P não seja conduzida, seguida de pausa; o ciclo se repete. O bloqueio costuma ser nodal e benigno.",
    "commentary": "Pausa regular sem alteração do PR (A): não descreve o Mobitz I.\n\nTodas as P seguidas de QRS (B): seria condução normal ou BAV de 1º grau.\n\nPR constante com P bloqueadas (C): é o Mobitz II, infranodal e com risco de BAV total.",
    "reference": "Diretriz da SBC sobre Análise e Emissão de Laudos Eletrocardiográficos (2022)",
    "tags": [
      "cardiologia",
      "arritmias",
      "bloqueio atrioventricular",
      "eletrocardiograma"
    ]
  },
  {
    "id": "hob2025-3",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Clínica Médica",
    "text": "De acordo com a Diretriz Brasileira de Hipertensão da Sociedade Brasileira de Cardiologia (SBC) de 2016, a pressão arterial de um paciente que apresenta uma pressão sistólica de 155 mmHg e diastólica de 95 mmHg é:",
    "options": [
      "(A) Pré-hipertensão.",
      "(B) Hipertensão estágio 1.",
      "(C) Hipertensão estágio 2.",
      "(D) Hipertensão estágio 3."
    ],
    "correctAnswer": 1,
    "explanation": "Pela 7ª Diretriz Brasileira de Hipertensão (2016): estágio 1 = PAS 140–159 ou PAD 90–99 mmHg; estágio 2 = 160–179 ou 100–109; estágio 3 = ≥ 180 ou ≥ 110. PA de 155 × 95 mmHg é hipertensão estágio 1.\n\nA diretriz de 2020 manteve os mesmos limites, chamando de pré-hipertensão a faixa 130–139/85–89.",
    "commentary": "Pré-hipertensão (A): corresponde a 121–139/81–89 mmHg (2016) ou 130–139/85–89 (2020).\n\nEstágio 2 (C): começaria em 160/100 mmHg.\n\nEstágio 3 (D): começaria em 180/110 mmHg.",
    "reference": "7ª Diretriz Brasileira de Hipertensão Arterial (SBC, 2016) / Diretrizes Brasileiras de Hipertensão Arterial (2020)",
    "tags": [
      "cardiologia",
      "hipertensão arterial",
      "classificação"
    ]
  },
  {
    "id": "hob2025-4",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "Os betabloqueadores desempenham um papel crucial no manejo da insuficiência cardíaca, não apenas ajudando a controlar os sintomas, mas também aumentando a sobrevida dos pacientes. Das situações abaixo, de acordo com as diretrizes de tratamento, o que deve ser considerado ao se introduzir betabloqueadores em um paciente com insuficiência cardíaca é:",
    "options": [
      "(A) Somente em pacientes com choque cardiogênico.",
      "(B) Em qualquer estágio da insuficiência cardíaca, independentemente dos sintomas.",
      "(C) Apenas em pacientes que já utilizam a medicação.",
      "(D) Quando houver melhora dos sintomas, especialmente da congestão."
    ],
    "correctAnswer": 3,
    "explanation": "Na insuficiência cardíaca com fração de ejeção reduzida, o betabloqueador (carvedilol, bisoprolol, succinato de metoprolol) reduz mortalidade. Deve ser iniciado em dose baixa quando o paciente está compensado, sem congestão importante (euvolêmico), e titulado gradualmente.",
    "commentary": "Só no choque cardiogênico (A): no choque o betabloqueador é contraindicado.\n\nEm qualquer estágio, independente dos sintomas (B): não se inicia betabloqueador em descompensação aguda com congestão ou baixo débito.\n\nApenas em quem já usa (C): deve ser iniciado em todos os pacientes com ICFEr elegíveis, não só mantido.",
    "reference": "Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda (SBC, 2018)",
    "tags": [
      "cardiologia",
      "insuficiência cardíaca",
      "betabloqueadores"
    ]
  },
  {
    "id": "hob2025-5",
    "topography": "8",
    "topic": "Cetoacidose diabética",
    "module": "Clínica Médica",
    "text": "Maria, 17 anos, tem histórico de diabetes tipo 1 diagnosticado há cinco anos. Nos últimos dias, relata aumento da sede, da frequência urinária e perda de peso de cerca de 4 kg. A mãe menciona que Maria tem se sentido mais cansada e confusa nos últimos dias. Exame físico: Frequência cardíaca de 110 bpm; pressão arterial de 90/50 mmHg; frequência respiratória de 28 irpm; mucosas secas, redução do turgor cutâneo, olhos encovados, abdômen distendido e sensível à palpação, sem defesa. Respiração de Kussmaul evidente e hálito cetônico perceptível. Exames laboratoriais: glicemia capilar de 500 mg/dL, pH de 7.25, bicarbonato de 12 mEq/L, cetonas no sangue e hipocalemia moderada. O diagnóstico mais provável para Maria é:",
    "options": [
      "(A) Cetoacidose Diabética (CAD).",
      "(B) Síndrome hiperosmolar hiperglicêmica.",
      "(C) Hipoglicemia severa.",
      "(D) Pancreatite aguda."
    ],
    "correctAnswer": 0,
    "explanation": "Diabética tipo 1 com poliúria, polidipsia, perda de peso, desidratação, respiração de Kussmaul, hálito cetônico, glicemia de 500 mg/dL, pH 7,25, bicarbonato de 12 mEq/L e cetonemia: cetoacidose diabética (moderada).",
    "commentary": "Estado hiperglicêmico hiperosmolar (B): glicemia geralmente > 600 mg/dL, osmolalidade alta, sem acidose significativa (pH > 7,30, bicarbonato > 18).\n\nHipoglicemia (C): a glicemia é de 500 mg/dL.\n\nPancreatite aguda (D): pode coexistir, mas não explica a acidose com cetonemia; a dor abdominal é comum na própria CAD.",
    "reference": "Diretriz da Sociedade Brasileira de Diabetes — Cetoacidose diabética (2024) / ADA Consensus on Hyperglycemic Crises (2024)",
    "tags": [
      "endocrinologia",
      "cetoacidose diabética",
      "diabetes tipo 1"
    ]
  },
  {
    "id": "hob2025-6",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "O Diabetes Mellitus (DM) é uma doença crônica caracterizada pela hiperglicemia resultante de defeitos na secreção de insulina, na ação da insulina ou em ambos. Essa condição tem se tornado um dos maiores desafios de saúde pública global, afetando milhões de pessoas em todo o mundo. Dessa forma, avalie as afirmações como verdadeiras (V) ou falsas (F):\n\nI. A herança do DM tipo 1 é exclusivamente monogênica, com alta predisposição familiar, semelhante ao diabetes tipo 2. II. O anticorpo anti-insulina deve ser solicitado para todos os pacientes com DM tipo 1, independentemente de já estar em uso de insulina. III. O DM tipo 1 é caracterizado pela destruição das células beta pancreáticas, levando a uma deficiência grave de insulina.\n\nA alternativa que contém a ordem CORRETA é:",
    "options": [
      "(A) F, V, F.",
      "(B) V, V, F.",
      "(C) F, F, V.",
      "(D) V, F, V."
    ],
    "correctAnswer": 2,
    "explanation": "I é falsa: o DM1 é poligênico (HLA e outros genes), com predisposição familiar menor que a do DM2; formas monogênicas (MODY) são outra categoria.\n\nII é falsa: o anticorpo anti-insulina perde valor diagnóstico após o início da insulinoterapia, pois o paciente passa a formar anticorpos contra a insulina exógena; usam-se anti-GAD, anti-IA2 e anti-ZnT8.\n\nIII é verdadeira: o DM1 é a destruição autoimune das células beta, com deficiência grave de insulina.",
    "commentary": "F, V, F (A): a II é falsa e a III verdadeira.\n\nV, V, F (B): a I e a II são falsas.\n\nV, F, V (D): a I é falsa.",
    "reference": "Diretriz da Sociedade Brasileira de Diabetes (2024) — classificação e diagnóstico",
    "tags": [
      "endocrinologia",
      "diabetes tipo 1",
      "autoanticorpos"
    ]
  },
  {
    "id": "hob2025-7",
    "topography": "1.5",
    "topic": "Hipotireoidismo",
    "module": "Clínica Médica",
    "text": "O hipotireoidismo é uma condição clínica caracterizada pela deficiência na produção de hormônios tireoidianos, levando a uma desaceleração do metabolismo em diversas funções corporais. Sua apresentação clínica pode variar amplamente, desde sintomas leves e inespecíficos até manifestações graves, dependendo do grau de deficiência hormonal e do momento em que a doença se manifesta na vida do paciente. O sintoma característico do hipotireoidismo é:",
    "options": [
      "(A) Aumento da frequência cardíaca.",
      "(B) Intolerância ao frio.",
      "(C) Hipertensão arterial sistólica elevada.",
      "(D) Aumento do apetite."
    ],
    "correctAnswer": 1,
    "explanation": "A deficiência de hormônios tireoidianos reduz o metabolismo e a termogênese, causando intolerância ao frio, além de fadiga, ganho de peso, constipação, pele seca, bradicardia e hipertensão diastólica.",
    "commentary": "Aumento da frequência cardíaca (A): é do hipertireoidismo; no hipotireoidismo há bradicardia.\n\nHipertensão sistólica (C): o hipotireoidismo associa-se a hipertensão diastólica.\n\nAumento do apetite (D): é do hipertireoidismo; no hipotireoidismo há redução do apetite com ganho de peso.",
    "reference": "Consenso Brasileiro para o Diagnóstico e Tratamento do Hipotireoidismo (SBEM, 2013)",
    "tags": [
      "endocrinologia",
      "hipotireoidismo",
      "tireoide"
    ]
  },
  {
    "id": "hob2025-8",
    "topography": "6.1",
    "topic": "Osteoporose",
    "module": "Clínica Médica",
    "text": "A Densidade Mineral Óssea (DMO) é um indicador crucial da saúde óssea e é avaliada por meio de métodos como a Densitometria. A opção que descreve corretamente a interpretação do Z-score em relação à DMO é:",
    "options": [
      "(A) Um Z-score > -2.0 indica que a DMO está dentro da faixa esperada para a idade.",
      "(B) Um Z-score > 0.0 indica risco elevado de fraturas.",
      "(C) Um Z-score ≤ -2.0 sugere que a DMO está dentro da faixa esperada para a idade.",
      "(D) DMO considerada acima da média para a idade é representada por um Z-score ≤ -2.0."
    ],
    "correctAnswer": 0,
    "explanation": "O escore Z compara a densidade mineral óssea com a média de pessoas da mesma idade e sexo. É usado em crianças, mulheres antes da menopausa e homens com menos de 50 anos: Z > −2,0 indica DMO dentro do esperado para a idade; Z ≤ −2,0 indica DMO abaixo do esperado, o que motiva investigar causas secundárias.",
    "commentary": "Z > 0 indica risco de fratura (B): Z positivo indica DMO acima da média.\n\nZ ≤ −2 dentro do esperado (C): indica DMO abaixo do esperado.\n\nZ ≤ −2 acima da média (D): também inverte o significado.",
    "reference": "ISCD Official Positions — Adult (2023)",
    "tags": [
      "endocrinologia",
      "densitometria óssea",
      "osteoporose",
      "escore Z"
    ]
  },
  {
    "id": "hob2025-9",
    "topography": "8",
    "topic": "Síndrome de Cushing",
    "module": "Clínica Médica",
    "text": "A Síndrome de Cushing (SC) é um distúrbio endócrino caracterizado pelo excesso de glicocorticoides no organismo, levando a uma série de manifestações clínicas como ganho de peso, hipertensão arterial, alterações no metabolismo da glicose e alterações na pele. Sobre a Síndrome de Cushing, é CORRETO afirmar:",
    "options": [
      "(A) A prevalência da SC é alta, afetando mais de 1 milhão de pessoas ao ano.",
      "(B) A SC é sempre causada pelo uso prolongado de glicocorticoides.",
      "(C) O Hipercortisolismo Endógeno pode ser independente ou dependente do Hormônio Adrenocorticotrófico ou Corticotropina (ACTH).",
      "(D) Em 80% dos casos, a SC é atribuída a um déficit do Hormônio Adrenocorticotrófico ou Corticotropina (ACTH)."
    ],
    "correctAnswer": 2,
    "explanation": "O hipercortisolismo endógeno divide-se em ACTH-dependente (doença de Cushing por adenoma hipofisário, cerca de 70–80% dos casos endógenos, e secreção ectópica de ACTH) e ACTH-independente (adenoma ou carcinoma adrenal, hiperplasias adrenais).",
    "commentary": "Prevalência muito alta (A): a síndrome de Cushing endógena é rara (poucos casos por milhão por ano).\n\nSempre por glicocorticoide exógeno (B): a causa exógena é a mais comum, mas existem as endógenas.\n\n80% por déficit de ACTH (D): a maioria dos casos endógenos é por excesso de ACTH, não por déficit.",
    "reference": "Endocrine Society Clinical Practice Guideline: Treatment of Cushing's Syndrome (2015) / SBEM",
    "tags": [
      "endocrinologia",
      "síndrome de Cushing",
      "hipercortisolismo"
    ]
  },
  {
    "id": "hob2025-10",
    "topography": "8",
    "topic": "Feocromocitoma",
    "module": "Clínica Médica",
    "text": "Paciente, sexo masculino, 45 anos, chega ao pronto-socorro queixando-se de episódios recorrentes de dor de cabeça intensa, sudorese profusa e batimentos cardíacos acelerados. Ele relata que esses episódios ocorrem de forma súbita e duram cerca de 30 minutos, seguidos por uma sensação de fadiga. Ao exame físico, a pressão arterial do paciente é de 180/110 mmHg, e a frequência cardíaca é de 110 bpm. O paciente menciona que, nos últimos meses, tem sentido também palpitações. A principal suspeita diagnóstica com base nas informações do caso clínico é:",
    "options": [
      "(A) Hipertensão essencial.",
      "(B) Doença cardíaca isquêmica.",
      "(C) Hipotireoidismo.",
      "(D) Tumor secretor de catecolaminas (feocromocitoma)."
    ],
    "correctAnswer": 3,
    "explanation": "Paroxismos de cefaleia, sudorese e palpitações (tríade clássica) com hipertensão grave e taquicardia sugerem feocromocitoma ou paraganglioma. A investigação inicial é a dosagem de metanefrinas plasmáticas livres ou urinárias fracionadas, seguida de exame de imagem.",
    "commentary": "Hipertensão essencial (A): não explica as crises paroxísticas com sudorese e palpitações.\n\nDoença isquêmica (B): não há dor torácica típica.\n\nHipotireoidismo (C): cursa com bradicardia e sintomas de hipometabolismo, não com crises adrenérgicas.",
    "reference": "Endocrine Society Clinical Practice Guideline: Pheochromocytoma and Paraganglioma (2014)",
    "tags": [
      "endocrinologia",
      "feocromocitoma",
      "hipertensão secundária"
    ]
  },
  {
    "id": "hob2025-11",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Clínica Médica",
    "text": "A pancreatite é uma condição inflamatória do pâncreas, um órgão vital responsável pela produção de enzimas digestivas e hormônios como a insulina. Essa inflamação pode ocorrer de forma aguda, com sintomas súbitos e intensos, ou crônica, caracterizada por episódios recorrentes e danos progressivos ao órgão. Assim, avalie as proposições:\n\nI. Durante o exame físico, é possível encontrar dor abdominal intensa e difusa, além de sinais de distensão abdominal e alterações nos sinais vitais, como febre e taquicardia. II. O exame físico de um paciente com Pancreatite Aguda sempre revela sinais típicos e específicos, como dor localizada exclusivamente na região epigástrica. III. Todos os pacientes com Pancreatite Aguda apresentarão icterícia visível, com esclera amarelada, independentemente da gravidade da condição.\n\nEstá CORRETO o que se afirma em:",
    "options": [
      "(A) Apenas I e III.",
      "(B) Apenas I.",
      "(C) Apenas III.",
      "(D) Apenas II."
    ],
    "correctAnswer": 1,
    "explanation": "I é correta: a pancreatite aguda pode cursar com dor abdominal intensa (às vezes difusa), distensão por íleo adinâmico, febre e taquicardia.\n\nII é incorreta: a dor é tipicamente epigástrica, em faixa, irradiada para o dorso, mas pode ser difusa; o exame não é sempre típico.\n\nIII é incorreta: a icterícia só ocorre em parte dos casos, sobretudo na pancreatite biliar com obstrução do colédoco.",
    "commentary": "Apenas I e III (A): a III é falsa.\n\nApenas III (C): a III é falsa e a I é verdadeira.\n\nApenas II (D): a II é falsa.",
    "reference": "ACG Guideline: Management of Acute Pancreatitis (2024)",
    "tags": [
      "gastroenterologia",
      "pancreatite aguda"
    ]
  },
  {
    "id": "hob2025-12",
    "topography": "3.1",
    "topic": "DRGE",
    "module": "Clínica Médica",
    "text": "A Doença do Refluxo Gastroesofágico (DRGE) é uma condição comum caracterizada pelo retorno do conteúdo gástrico ao esôfago, causando uma variedade de sintomas que podem ser classificados como típicos ou atípicos. O sintoma considerado típico da DRGE é:",
    "options": [
      "(A) Rouquidão.",
      "(B) Tosse crônica.",
      "(C) Hêmese.",
      "(D) Pirose."
    ],
    "correctAnswer": 3,
    "explanation": "Os sintomas típicos da DRGE são pirose (queimação retroesternal) e regurgitação ácida. Rouquidão, tosse crônica, pigarro e asma são manifestações atípicas (extraesofágicas).",
    "commentary": "Rouquidão (A): manifestação extraesofágica (laríngea).\n\nTosse crônica (B): manifestação extraesofágica.\n\nHematêmese (C): é sinal de alarme (esofagite erosiva grave, úlcera), não sintoma típico.",
    "reference": "Consenso Brasileiro da Doença do Refluxo Gastroesofágico / ACG Clinical Guideline for GERD (2022)",
    "tags": [
      "gastroenterologia",
      "doença do refluxo gastroesofágico"
    ]
  },
  {
    "id": "hob2025-13",
    "topography": "3.1",
    "topic": "Doença inflamatória intestinal",
    "module": "Clínica Médica",
    "text": "Victória, 28 anos, apresenta queixas de dor abdominal intermitente há seis meses, acompanhada de diarreia frequente, às vezes com presença de sangue nas fezes. Ela relata episódios de febre baixa e perda de peso de cerca de 5 kg no último mês. A dor abdominal é mais intensa no quadrante inferior direito e está associada à ingestão de alimentos. Maria também menciona fadiga constante e episódios de náusea. Ao exame físico, observa-se sensibilidade abdominal difusa, sem defesa ou rigidez. Ela não apresenta alterações significativas nos sinais vitais. Os exames laboratoriais mostram anemia leve e elevação de marcadores inflamatórios. A característica mais compatível com a Doença de Crohn (DC), com base no caso clínico apresentado, é:",
    "options": [
      "(A) Presença de úlceras aftoides e aspecto em paralelepípedo.",
      "(B) Acometimento contínuo do cólon.",
      "(C) Comprometimento exclusivamente do reto.",
      "(D) Sintomas exclusivamente esofágicos."
    ],
    "correctAnswer": 0,
    "explanation": "Mulher jovem com dor em quadrante inferior direito, diarreia, perda de peso, febre baixa, anemia e marcadores inflamatórios elevados: doença de Crohn com provável acometimento ileal. São característicos o acometimento transmural e segmentar (lesões salteadas), úlceras aftoides e aspecto em pedra de calçamento (paralelepípedo) à endoscopia.",
    "commentary": "Acometimento contínuo do cólon (B): é típico da retocolite ulcerativa.\n\nSó o reto (C): proctite isolada é forma de retocolite ulcerativa.\n\nSintomas exclusivamente esofágicos (D): o acometimento esofágico é raro no Crohn.",
    "reference": "Consenso Brasileiro sobre Doença de Crohn (GEDIIB) / ECCO Guidelines on Crohn's Disease (2024)",
    "tags": [
      "gastroenterologia",
      "doença de Crohn",
      "doença inflamatória intestinal"
    ]
  },
  {
    "id": "hob2025-14",
    "topography": "3.1",
    "topic": "Úlcera péptica",
    "module": "Clínica Médica",
    "text": "A infecção por Helicobacter pylori (H. pylori) é uma das principais causas de úlcera péptica, afetando milhões de pessoas em todo o mundo. O mecanismo essencial para a formação de úlceras pépticas associadas à infecção por H. pylori é:",
    "options": [
      "(A) Produção aumentada de muco protetor pelo estômago.",
      "(B) Infecção exclusiva do corpo gástrico sem comprometimento do antro.",
      "(C) Hiperplasia das glândulas pilóricas e hipergastrinemia.",
      "(D) Diminuição da produção de gastrina e ácido clorídrico."
    ],
    "correctAnswer": 2,
    "explanation": "Na gastrite antral pelo H. pylori, há redução das células D (somatostatina) e aumento da liberação de gastrina pelas células G, levando a hipergastrinemia e hipersecreção ácida, que favorece a úlcera duodenal (e a metaplasia gástrica no duodeno).",
    "commentary": "Mais muco protetor (A): o H. pylori lesa a barreira mucosa.\n\nInfecção só do corpo (B): a gastrite predominantemente antral é a mais associada à úlcera duodenal; a de corpo associa-se a hipocloridria.\n\nMenos gastrina e ácido (D): na forma antral há aumento de gastrina e ácido.",
    "reference": "IV Consenso Brasileiro sobre Infecção pelo Helicobacter pylori (2018) / Maastricht VI/Florence (2022)",
    "tags": [
      "gastroenterologia",
      "infecção por H. pylori",
      "úlcera péptica"
    ]
  },
  {
    "id": "hob2025-15",
    "topography": "3.1",
    "topic": "Síndrome do intestino irritável",
    "module": "Clínica Médica",
    "text": "A Síndrome do Intestino Irritável (SII) é um distúrbio funcional do trato gastrointestinal que impacta significativamente a qualidade de vida dos pacientes. A característica CORRETA é:",
    "options": [
      "(A) A dor abdominal está frequentemente associada à anorexia e desnutrição.",
      "(B) A dor abdominal costuma piorar com alimentação e estresse.",
      "(C) A dor abdominal raramente melhora com a eliminação de fezes.",
      "(D) A dor abdominal geralmente acorda o paciente durante o sono."
    ],
    "correctAnswer": 1,
    "explanation": "Na síndrome do intestino irritável, a dor abdominal recorrente associa-se a alteração do hábito intestinal e relaciona-se à evacuação (pelos critérios de Roma IV). Costuma piorar com alimentação e estresse, pela hipersensibilidade visceral e pelo eixo cérebro-intestino.",
    "commentary": "Anorexia e desnutrição (A): perda de peso é sinal de alarme e sugere doença orgânica.\n\nRaramente melhora com a evacuação (C): a dor é tipicamente relacionada à evacuação, frequentemente aliviada por ela.\n\nAcorda o paciente (D): sintomas noturnos são sinal de alarme.",
    "reference": "Critérios de Roma IV (2016) / ACG Clinical Guideline: Management of IBS (2021)",
    "tags": [
      "gastroenterologia",
      "síndrome do intestino irritável",
      "distúrbios funcionais"
    ]
  },
  {
    "id": "hob2025-16",
    "topography": "3.2",
    "topic": "Hepatites virais",
    "module": "Clínica Médica",
    "text": "A hepatite é uma inflamação do fígado que pode ser causada por diversos fatores, incluindo infecções virais, consumo excessivo de álcool, toxicidade de medicamentos e doenças autoimunes. Dessa forma, avalie as afirmações como verdadeiras (V) ou falsas (F):\n\nI. O Vírus da Hepatite B (HBV) é o único vírus de Hepatite cujo genoma é composto por DNA. II. O risco de evolução para Carcinoma Hepatocelular (CHC) é maior em pacientes com Hepatite B crônica, especialmente em grupos de maior risco, como homens de origem asiática com mais de 40 anos. III. A Hepatite B não apresenta risco de reativação após a cura da infecção, uma vez que o vírus é completamente eliminado do organismo.\n\nAssim, a alternativa CORRETA é:",
    "options": [
      "(A) F, F, V.",
      "(B) V, F, V.",
      "(C) F, V, F.",
      "(D) V, V, F."
    ],
    "correctAnswer": 3,
    "explanation": "I é verdadeira: o HBV (hepadnavírus) é o único vírus hepatotrópico clássico com genoma de DNA; os demais (A, C, D, E) são de RNA.\n\nII é verdadeira: a hepatite B crônica aumenta muito o risco de carcinoma hepatocelular, mesmo sem cirrose, sobretudo em homens asiáticos acima de 40 anos, que entram no rastreamento.\n\nIII é falsa: o cccDNA persiste no núcleo dos hepatócitos mesmo após a cura funcional (HBsAg negativo), e pode haver reativação com imunossupressão (quimioterapia, rituximabe).",
    "commentary": "F, F, V (A): a I e a II são verdadeiras, e a III falsa.\n\nV, F, V (B): a II é verdadeira e a III falsa.\n\nF, V, F (C): a I é verdadeira.",
    "reference": "Ministério da Saúde — PCDT para Hepatite B e Coinfecções (2023) / EASL Guidelines on Hepatitis B (2017)",
    "tags": [
      "hepatologia",
      "hepatite B",
      "carcinoma hepatocelular"
    ]
  },
  {
    "id": "hob2025-17",
    "topography": "2.1",
    "topic": "DPOC",
    "module": "Clínica Médica",
    "text": "A Alfa-1 Antitripsina (AAT) é uma proteína essencial que atua como um inibidor de proteases, protegendo os tecidos do corpo contra a ação destrutiva de enzimas como a elastase. Sobre a AAT, é CORRETO afirmar:",
    "options": [
      "(A) A deficiência de AAT no organismo leva exclusivamente à destruição do parênquima hepático.",
      "(B) A deficiência de AAT resulta em enfisema pulmonar devido à falta de inibição da elastase.",
      "(C) A AAT é produzida apenas no fígado e não tem função nos pulmões.",
      "(D) A AAT é sempre suficiente para proteger os pulmões em pacientes com hepatopatia."
    ],
    "correctAnswer": 1,
    "explanation": "A alfa-1-antitripsina, produzida principalmente no fígado, inibe a elastase dos neutrófilos nos pulmões. Na deficiência, a elastase destrói as paredes alveolares, causando enfisema precoce (panlobular, de predomínio basal), agravado pelo tabagismo. As variantes mutantes (Z) também se acumulam nos hepatócitos e podem causar hepatopatia.",
    "commentary": "Só lesão hepática (A): o acometimento mais clássico é o pulmonar.\n\nSem função nos pulmões (C): sua principal ação protetora é justamente pulmonar.\n\nSempre suficiente com hepatopatia (D): na deficiência, os níveis são insuficientes para proteger os pulmões.",
    "reference": "ATS/ERS Statement: Standards for the diagnosis and management of individuals with alpha-1 antitrypsin deficiency / GOLD 2024",
    "tags": [
      "pneumologia",
      "deficiência de alfa-1-antitripsina",
      "enfisema"
    ]
  },
  {
    "id": "hob2025-18",
    "topography": "4.1",
    "topic": "Síndrome nefrótica",
    "module": "Clínica Médica",
    "text": "As doenças glomerulares são um grupo de condições que afetam o glomérulo renal, levando a alterações significativas na função renal e no sedimento urinário. Assim, é CORRETO afirmar:",
    "options": [
      "(A) As doenças glomerulares podem ser causadas por condições limitadas ao rim ou doenças sistêmicas.",
      "(B) Leucocitúria sempre indica a presença de infecção urinária.",
      "(C) A hematúria dismórfica é um achado típico da síndrome nefrótica.",
      "(D) A proteinúria em níveis nefróticos é definida como inferior a 0,5 g/24 horas."
    ],
    "correctAnswer": 0,
    "explanation": "As glomerulopatias podem ser primárias (restritas ao rim, como nefropatia por IgA, glomeruloesclerose segmentar e focal primária, nefropatia membranosa) ou secundárias a doenças sistêmicas (lúpus, diabetes, vasculites, infecções, neoplasias).",
    "commentary": "Leucocitúria sempre por infecção (B): ocorre também em glomerulonefrites, nefrite intersticial e tuberculose (leucocitúria estéril).\n\nHematúria dismórfica na síndrome nefrótica (C): é típica da síndrome nefrítica.\n\nProteinúria nefrótica < 0,5 g/24 h (D): a proteinúria nefrótica é ≥ 3,5 g/24 h no adulto.",
    "reference": "KDIGO Clinical Practice Guideline for the Management of Glomerular Diseases (2021)",
    "tags": [
      "nefrologia",
      "glomerulopatias",
      "síndrome nefrótica",
      "síndrome nefrítica"
    ]
  },
  {
    "id": "hob2025-19",
    "topography": "4.1",
    "topic": "Distúrbios hidroeletrolíticos",
    "module": "Clínica Médica",
    "text": "A hiponatremia hiposmolar pode ser classificada em três categorias com base no estado de volume: hipovolêmica, euvolêmica e hipervolêmica. Sobre a hiponatremia hiposmolar, é CORRETO afirmar:",
    "options": [
      "(A) A hiponatremia hiposmolar euvolêmica é caracterizada pela perda de sódio e água.",
      "(B) A hiponatremia hiposmolar é sempre acompanhada de sinais de desidratação.",
      "(C) A hiponatremia hiposmolar hipervolêmica ocorre quando o ganho de água é maior do que o ganho de sódio.",
      "(D) Na hiponatremia hiposmolar hipovolêmica, há um ganho de água superior ao ganho de sódio."
    ],
    "correctAnswer": 2,
    "explanation": "Na hiponatremia hipotônica hipervolêmica (insuficiência cardíaca, cirrose, síndrome nefrótica), há retenção de sódio e de água, mas o ganho de água supera o de sódio, diluindo o sódio sérico e causando edema.",
    "commentary": "Euvolêmica com perda de sódio e água (A): a euvolêmica (SIADH, hipotireoidismo, insuficiência adrenal) tem retenção de água sem alteração clínica de volume; perda de sódio e água é a hipovolêmica.\n\nSempre com desidratação (B): só a hipovolêmica tem sinais de desidratação.\n\nHipovolêmica com ganho de água (D): na hipovolêmica há perda de sódio maior que a de água.",
    "reference": "European Clinical Practice Guideline on diagnosis and treatment of hyponatraemia (2014)",
    "tags": [
      "nefrologia",
      "distúrbios hidroeletrolíticos",
      "hiponatremia"
    ]
  },
  {
    "id": "hob2025-20",
    "topography": "7.1",
    "topic": "Doença arterial periférica",
    "module": "Clínica Médica",
    "text": "A Síndrome do Roubo da Subclávia (SRS) é uma condição relativamente rara, mas significativa, que pode levar a Acidente Vascular Cerebral (AVC), especialmente em jovens, predominantemente em homens tabagistas. É CORRETA a alternativa:",
    "options": [
      "(A) O Doppler de carótidas e vertebrais não é útil na avaliação da SRS.",
      "(B) A SRS é mais comum em mulheres idosas e não está relacionada ao tabagismo.",
      "(C) A síndrome não está associada à síncope neurovascular.",
      "(D) O fluxo retrógrado pela artéria vertebral ocorre devido à estenose da artéria subclávia, que reduz o suprimento sanguíneo durante o movimento do membro superior."
    ],
    "correctAnswer": 3,
    "explanation": "Na síndrome do roubo da subclávia, uma estenose ou oclusão proximal da artéria subclávia (antes da origem da vertebral, geralmente aterosclerótica) faz com que o membro superior seja suprido por fluxo retrógrado da artéria vertebral ipsilateral, \"roubando\" sangue da circulação vertebrobasilar. O exercício do braço intensifica o roubo e pode causar tontura, síncope e sintomas de insuficiência vertebrobasilar.",
    "commentary": "Doppler não útil (A): o Doppler de vertebrais mostra a inversão do fluxo e é exame inicial.\n\nMais em mulheres idosas, sem relação com tabagismo (B): é mais comum em homens, e a aterosclerose (com tabagismo) é a principal causa.\n\nSem associação com síncope (C): síncope e tontura relacionadas ao esforço do braço são manifestações típicas.",
    "reference": "ESC Guidelines on Peripheral Arterial Diseases (2017/2024) / Rutherford's Vascular Surgery",
    "tags": [
      "cirurgia vascular",
      "síndrome do roubo da subclávia",
      "insuficiência vertebrobasilar"
    ]
  },
  {
    "id": "hob2025-21",
    "topography": "11",
    "topic": "ITU pediátrica",
    "module": "Pediatria",
    "text": "A Infecção do Trato Urinário (ITU) é uma condição comum na pediatria, afetando crianças de todas as idades, desde recém-nascidos até adolescentes. Caracterizada pela presença de microrganismos patogênicos na urina, a ITU pode provocar sintomas como dor ao urinar, febre e irritabilidade. Assim, avalie as proposições:\n\nI. A Escherichia coli é a bactéria mais comum responsável pelas infecções do trato urinário em crianças, representando até 95% dos casos em meninas. II. O bacilo da tuberculose é o agente mais comum responsável por infecções do trato urinário em crianças. III. O Proteus spp é frequentemente associado a quadros obstrutivos de infecções do trato urinário em crianças.\n\nEstá CORRETO o que se afirma em:",
    "options": [
      "(A) Apenas II.",
      "(B) Apenas I e III.",
      "(C) Apenas I.",
      "(D) Apenas II e III."
    ],
    "correctAnswer": 1,
    "explanation": "I é correta: a Escherichia coli é o principal agente de ITU na infância, responsável pela grande maioria dos casos em meninas.\n\nII é incorreta: tuberculose urinária é rara em crianças.\n\nIII é correta: o Proteus produz urease, alcaliniza a urina e forma cálculos de estruvita, associando-se a uropatias obstrutivas e litíase (mais comum em meninos).",
    "commentary": "Apenas II (A): a II é falsa.\n\nApenas I (C): a III também é verdadeira.\n\nApenas II e III (D): a II é falsa.",
    "reference": "SBP — Infecção do trato urinário na infância (Departamento de Nefrologia, 2021)",
    "tags": [
      "nefrologia pediátrica",
      "infecção do trato urinário",
      "bactérias gram-negativas"
    ]
  },
  {
    "id": "hob2025-22",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "A puberdade é um período crítico de desenvolvimento que marca a transição da infância para a adolescência, sendo regulada por uma complexa interação hormonal. Sobre a puberdade e o eixo Hipotálamo-Hipófise-Gonadal (HHG), é CORRETO afirmar:",
    "options": [
      "(A) A mini-puberdade é observada apenas em meninas, estendendo-se até os dois anos de idade.",
      "(B) A adrenarca é um evento que ocorre exclusivamente após a gonadarca e é dependente da ativação do eixo HHG.",
      "(C) O Hormônio Liberador de Gonadotrofinas (GnRH) tem uma meia-vida de dois a quatro minutos e estimula a secreção de Hormônio Luteinizante (LH) e Hormônio Folículo-estimulante (FSH) pela hipófise.",
      "(D) A produção de esteroides sexuais pelos testículos e ovários ocorre independentemente da ação do LH e FSH."
    ],
    "correctAnswer": 2,
    "explanation": "O GnRH é secretado de forma pulsátil pelo hipotálamo, tem meia-vida curta (2 a 4 minutos) e estimula a hipófise a liberar LH e FSH. A pulsatilidade é essencial: a exposição contínua dessensibiliza os receptores (princípio dos análogos de GnRH na puberdade precoce).",
    "commentary": "Minipuberdade só em meninas (A): ocorre em ambos os sexos nos primeiros meses de vida (até cerca de 6 meses nos meninos e até 2 anos nas meninas).\n\nAdrenarca depende do eixo HHG (B): a adrenarca é independente do eixo gonadal e geralmente precede a gonadarca.\n\nEsteroides gonadais sem LH e FSH (D): a produção gonadal depende das gonadotrofinas.",
    "reference": "SBP — Puberdade normal e precoce (Departamento de Endocrinologia) / Williams Textbook of Endocrinology",
    "tags": [
      "endocrinologia pediátrica",
      "puberdade",
      "eixo hipotálamo-hipófise-gonadal"
    ]
  },
  {
    "id": "hob2025-23",
    "topography": "11",
    "module": "Pediatria",
    "text": "João, lactente, seis meses, começou a apresentar sintomas como diarreia frequente, vômitos e irritabilidade após a introdução de fórmulas à base de leite de vaca em sua dieta. Sua mãe notou que os sintomas pioravam sempre que ele consumia esses produtos. Preocupada, levou João ao pediatra que suspeitou de Alergia à Proteína do Leite de Vaca (APLV), e recomendou a exclusão também dos derivados de sua alimentação. Em contrapartida, Ana, adolescente, 15 anos, começou a sentir desconforto abdominal, inchaço e diarreia sempre que consumia leite ou produtos lácteos. Após consulta, foi diagnosticada com Intolerância à lactose, sendo aconselhada a seguir uma dieta isenta desse nutriente. O que distingue corretamente a APLV da Intolerância à lactose é:",
    "options": [
      "(A) A APLV é mediada pela Imoglubina E (IgE), enquanto a Intolerância à lactose é causada pela ausência da enzima lactase.",
      "(B) A APLV provoca sintomas apenas gastrointestinais, enquanto a Intolerância à lactose pode causar sintomas sistêmicos.",
      "(C) A APLV é uma condição que geralmente melhora com a idade, enquanto a Intolerância à lactose tende a surgir na infância tardia ou na adolescência.",
      "(D) Ambos os casos são comuns em lactentes jovens e apresentam sintomas apenas gastrointestinais."
    ],
    "correctAnswer": 0,
    "explanation": "Pela banca, a diferença essencial está no mecanismo: a APLV é uma reação imunológica às proteínas do leite (caseína, betalactoglobulina), enquanto a intolerância à lactose é um problema digestivo, por deficiência da lactase, que impede a digestão do açúcar do leite.",
    "commentary": "APLV só gastrointestinal (B): é o contrário; a APLV pode ter manifestações cutâneas, respiratórias e anafilaxia, e a intolerância é essencialmente gastrointestinal.\n\nAPLV melhora com a idade e intolerância surge mais tarde (C): é verdade na maioria dos casos (a APLV costuma ser transitória e a hipolactasia primária aparece na infância tardia ou adolescência), por isso a questão é discutível.\n\nAmbas comuns em lactentes jovens (D): a intolerância primária à lactose é rara no lactente jovem.",
    "reference": "Consenso Brasileiro sobre Alergia Alimentar (SBP/ASBAI, 2018) / SBP — Intolerância à lactose",
    "tags": [
      "gastroenterologia pediátrica",
      "alergia à proteína do leite de vaca",
      "intolerância à lactose"
    ],
    "alert": "Gabarito discutível: a APLV pode ser IgE mediada, não IgE mediada ou mista (o caso de João sugere a forma não IgE, com sintomas gastrointestinais tardios), e a alternativa C traz fatos corretos que também diferenciam as condições. A banca manteve A. Neste simulado, a alternativa C também é aceita como correta.",
    "alsoAccepted": [
      2
    ]
  },
  {
    "id": "hob2025-24",
    "topography": "11",
    "module": "Pediatria",
    "text": "A hipoglicemia é um dos distúrbios metabólicos mais comuns em neonatos e uma preocupação significativa na prática pediátrica. Sobre a manutenção da glicemia neonatal e a prevenção da hipoglicemia, é CORRETO afirmar:",
    "options": [
      "(A) A hipoglicemia neonatal é mais comum em neonatos que não são amamentados nos primeiros dias de vida, mas não está relacionada ao estresse do nascimento.",
      "(B) A amamentação precoce não tem impacto na manutenção dos níveis de glicose no recém-nascido, que dependem exclusivamente da mobilização do glicogênio hepático.",
      "(C) A concentração de glicose sérica do neonato ao nascer é igual à da mãe e não sofre variações significativas nas primeiras horas de vida.",
      "(D) O aumento do glucagon e da epinefrina após o nascimento ajuda a mobilizar o glicogênio hepático e a reduzir os níveis de insulina, contribuindo para a manutenção da glicemia."
    ],
    "correctAnswer": 3,
    "explanation": "Após o clampeamento do cordão, cessa o aporte de glicose materna. A elevação de catecolaminas e glucagon e a queda da insulina mobilizam o glicogênio hepático (glicogenólise) e ativam a gliconeogênese, mantendo a glicemia. A glicemia cai nas primeiras 1–2 horas e se estabiliza depois.",
    "commentary": "Sem relação com o estresse do nascimento (A): o estresse perinatal (asfixia, hipotermia) aumenta o risco de hipoglicemia.\n\nAmamentação sem impacto (B): a amamentação precoce ajuda a manter a glicemia.\n\nGlicemia igual à materna sem variação (C): ao nascer é cerca de 70–80% da materna e cai nas primeiras horas.",
    "reference": "SBP — Hipoglicemia neonatal (Departamento de Neonatologia) / AAP Clinical Report: Postnatal glucose homeostasis (2011)",
    "tags": [
      "neonatologia",
      "hipoglicemia neonatal",
      "metabolismo da glicose"
    ]
  },
  {
    "id": "hob2025-25",
    "topography": "14",
    "topic": "Anafilaxia",
    "module": "Pediatria",
    "text": "A Anafilaxia é uma reação alérgica severa e potencialmente fatal que pode se manifestar com uma ampla variedade de sintomas. Sobre as manifestações clínicas dessa patologia, é CORRETO afirmar:",
    "options": [
      "(A) O angioedema é sempre acompanhado de urticária e não apresenta riscos significativos à saúde.",
      "(B) A urticária se caracteriza por placas eritematosas pruriginosas que podem ser a única queixa em crianças durante uma reação anafilática.",
      "(C) O prurido é um sintoma tardio da Anafilaxia e aparece após a manifestação de outros sintomas mais graves.",
      "(D) O edema de lábios e língua é um sintoma leve e não necessita de atenção médica imediata."
    ],
    "correctAnswer": 1,
    "explanation": "Manifestações cutâneas (urticária, prurido, eritema, angioedema) ocorrem na maioria das anafilaxias e frequentemente são as primeiras; em crianças, a urticária pode ser a queixa predominante no início do quadro.",
    "commentary": "Angioedema sempre com urticária e sem risco (A): pode ocorrer isolado e, em vias aéreas, ameaça a vida.\n\nPrurido tardio (C): é geralmente precoce (palmas, plantas, couro cabeludo).\n\nEdema de lábios e língua leve (D): sinaliza risco de obstrução de via aérea e exige atenção imediata.",
    "reference": "World Allergy Organization Anaphylaxis Guidance (2020) / ASBAI",
    "tags": [
      "alergia",
      "anafilaxia",
      "urticária"
    ]
  },
  {
    "id": "hob2025-26",
    "topography": "8",
    "module": "Pediatria",
    "text": "A Hiperplasia Adrenal Congênita (HAC) é um grupo de distúrbios genéticos que afetam a biossíntese de hormônios esteroides pelas glândulas adrenais. Dessa forma, avalie as afirmações como verdadeiras (V) ou falsas (F):\n\nI. A forma não clássica da HAC é detectada logo após o nascimento e se caracteriza por uma significativa perda de sal, levando a uma crise potencialmente letal que requer tratamento imediato. II. Na forma clássica da HAC por deficiência da 21-hidroxilase, a atividade enzimática da 21-hidroxilase é significativamente prejudicada, resultando em produção insuficiente de aldosterona e cortisol, o que pode levar à crise de perda de sal a partir do 8º dia de vida. III. A menina afetada pela forma clássica da HAC pode apresentar genitália ambígua devido à virilização intrauterina, que pode variar desde clitoromegalia até uma genitália externa de aspecto masculino.\n\nAssim, a alternativa CORRETA é:",
    "options": [
      "(A) V, V, F.",
      "(B) V, F, F.",
      "(C) F, V, V.",
      "(D) F, F, V."
    ],
    "correctAnswer": 2,
    "explanation": "I é falsa: a forma não clássica é leve, de manifestação tardia (pubarca precoce, hirsutismo, irregularidade menstrual), sem perda de sal.\n\nII é verdadeira: na forma clássica perdedora de sal há deficiência grave de cortisol e aldosterona, com crise de perda de sal geralmente entre a 2ª e a 3ª semana de vida (a partir de cerca de 7–14 dias).\n\nIII é verdadeira: na menina, o excesso de androgênios intraútero causa virilização da genitália externa (de clitoromegalia a aspecto masculino, Prader I a V).",
    "commentary": "V, V, F (A): a I é falsa e a III verdadeira.\n\nV, F, F (B): a I é falsa, e a II e a III são verdadeiras.\n\nF, F, V (D): a II é verdadeira.",
    "reference": "Endocrine Society Clinical Practice Guideline: Congenital Adrenal Hyperplasia due to 21-hydroxylase deficiency (2018) / SBP",
    "tags": [
      "endocrinologia pediátrica",
      "hiperplasia adrenal congênita",
      "genitália ambígua"
    ]
  },
  {
    "id": "hob2025-27",
    "topography": "11",
    "topic": "Síndrome do desconforto respiratório neonatal",
    "module": "Pediatria",
    "text": "Maria, recém-nascida a termo, de cesariana eletiva sem trabalho de parto. Ao nascimento, apresenta taquipneia com frequência respiratória de 80 respirações por minuto, saturação de oxigênio levemente diminuída (92%) e ausculta pulmonar sem ruídos adventícios. A radiografia de tórax mostra hiperinsuflação, horizontalização das costelas e presença de líquido nos pulmões. Sobre o caso, a condição clínica mais provável é:",
    "options": [
      "(A) Taquipneia Transitória do Recém-Nascido (TTRN).",
      "(B) Síndrome do Desconforto Respiratório do Recém-Nascido (SDR).",
      "(C) Pneumonia neonatal.",
      "(D) Aspiração de mecônio."
    ],
    "correctAnswer": 0,
    "explanation": "Recém-nascido a termo, de cesárea eletiva sem trabalho de parto, com taquipneia logo após o nascimento, hipoxemia leve, ausculta limpa e radiografia com hiperinsuflação e líquido nas cisuras e no interstício: taquipneia transitória do recém-nascido, por atraso na reabsorção do líquido pulmonar. É autolimitada (24–72 horas).",
    "commentary": "Síndrome do desconforto respiratório (B): típica de prematuros, por deficiência de surfactante, com radiografia de padrão reticulogranular e volume pulmonar reduzido.\n\nPneumonia neonatal (C): cursa com fatores de risco infecciosos e infiltrados; não há indícios.\n\nAspiração de mecônio (D): exige líquido meconial e mostra infiltrados grosseiros.",
    "reference": "SBP — Desconforto respiratório no recém-nascido / Manual de Neonatologia do Ministério da Saúde",
    "tags": [
      "neonatologia",
      "taquipneia transitória do recém-nascido",
      "desconforto respiratório"
    ]
  },
  {
    "id": "hob2025-28",
    "topography": "2.2",
    "topic": "Febre reumática",
    "module": "Pediatria",
    "text": "A Febre Reumática (FR) é uma complicação séria decorrente de uma infecção por estreptococos do grupo A, geralmente manifestando-se algumas semanas após a faringite estreptocócica. Este processo inflamatório pode afetar várias camadas do coração, resultando em uma condição conhecida como Pancardite. Sobre a Febre Reumática Aguda (FRA) e suas manifestações cardíacas, é CORRETO afirmar:",
    "options": [
      "(A) É uma condição rara e não tem impacto significativo na saúde das crianças.",
      "(B) A cardite ocorre imediatamente após a infecção estreptocócica e é a manifestação mais comum da febre reumática.",
      "(C) Aproximadamente 1/3 dos pacientes com cardite aguda desenvolverão lesões valvares graves que podem requerer cirurgia cardíaca em 10 a 30 anos após o episódio agudo de cardite.",
      "(D) O envolvimento da válvula aórtica é mais comum do que o da válvula mitral na febre reumática aguda."
    ],
    "correctAnswer": 2,
    "explanation": "A cardite reumática é a manifestação que determina o prognóstico. Parte relevante dos pacientes com cardite aguda (cerca de um terço, segundo a banca) evolui com sequelas valvares graves, que podem exigir cirurgia em 10 a 30 anos. A valva mitral é a mais acometida.",
    "commentary": "Rara e sem impacto (A): a febre reumática é a principal causa de valvopatia adquirida em jovens no Brasil.\n\nCardite imediata e mais comum (B): surge 2–4 semanas após a faringite, e a artrite é a manifestação mais frequente.\n\nAórtica mais comum que mitral (D): a mitral é a mais acometida.",
    "reference": "Diretrizes Brasileiras para Diagnóstico, Tratamento e Prevenção da Febre Reumática (SBC, 2009) / AHA Revised Jones Criteria (2015)",
    "tags": [
      "cardiologia pediátrica",
      "febre reumática",
      "cardite reumática"
    ]
  },
  {
    "id": "hob2025-29",
    "topography": "11",
    "topic": "Pneumonia infantil",
    "module": "Pediatria",
    "text": "As pneumonias em crianças podem ser causadas por uma variedade de agentes infecciosos, sendo os vírus e as bactérias os principais responsáveis. De acordo com o tema, é CORRETO afirmar:",
    "options": [
      "(A) A Moraxella catarrhalis é o agente viral mais frequentemente associado a pneumonias em crianças.",
      "(B) O Vírus Sincicial Respiratório é o principal agente viral encontrado nas pneumonias em crianças.",
      "(C) O Staphylococcus aureus é o agente bacteriano mais comum, superando o pneumococo nas pneumonias infantis.",
      "(D) O Haemophilus influenzae tipo B é atualmente o agente mais frequente em pneumonias bacterianas em crianças devido à baixa taxa de imunização."
    ],
    "correctAnswer": 1,
    "explanation": "Os vírus são os principais agentes de pneumonia em crianças pequenas, e o vírus sincicial respiratório é o mais frequente entre eles. Entre as bactérias, o pneumococo continua sendo o principal agente.",
    "commentary": "Moraxella como agente viral (A): Moraxella catarrhalis é bactéria.\n\nS. aureus superando o pneumococo (C): o pneumococo é o principal agente bacteriano; o S. aureus é menos frequente e associado a formas graves.\n\nHib como o mais frequente por baixa imunização (D): com a vacinação (pentavalente), o Hib tornou-se raro.",
    "reference": "SBP — Diretrizes para o manejo da pneumonia adquirida na comunidade em pediatria / Nelson — Tratado de Pediatria",
    "tags": [
      "pneumologia pediátrica",
      "pneumonia comunitária",
      "vírus sincicial respiratório"
    ]
  },
  {
    "id": "hob2025-30",
    "topography": "15",
    "topic": "Imunização",
    "module": "Pediatria",
    "text": "A vacina contra a Hepatite B é uma das principais medidas de saúde pública para prevenir a infecção pelo seu vírus, que pode causar doenças hepáticas graves. Sobre a vacina contra a Hepatite B, é CORRETO afirmar:",
    "options": [
      "(A) É ineficaz e não oferece proteção contra a infecção pelo vírus da Hepatite B.",
      "(B) Deve ser administrada exclusivamente a crianças acima de um ano de idade.",
      "(C) O esquema vacinal contra a Hepatite B consiste em duas doses, com um intervalo de seis meses entre elas.",
      "(D) É composta por proteínas de superfície do vírus obtidas por meio da técnica de DNA recombinante."
    ],
    "correctAnswer": 3,
    "explanation": "A vacina contra hepatite B é composta pelo antígeno de superfície (HBsAg) produzido por tecnologia de DNA recombinante em leveduras. É altamente eficaz e faz parte do calendário desde o nascimento.",
    "commentary": "Ineficaz (A): a soroproteção passa de 90% com o esquema completo.\n\nSó acima de 1 ano (B): a primeira dose é ao nascer, idealmente nas primeiras 12–24 horas.\n\nDuas doses com 6 meses de intervalo (C): o esquema padrão tem três doses (0, 1 e 6 meses); na criança, dose ao nascer e três doses de pentavalente.",
    "reference": "Ministério da Saúde — Manual de Normas e Procedimentos para Vacinação / Calendário Nacional de Vacinação",
    "tags": [
      "imunização",
      "hepatite B",
      "vacinas"
    ]
  },
  {
    "id": "hob2025-31",
    "topography": "11",
    "topic": "Aleitamento materno",
    "module": "Pediatria",
    "text": "O aleitamento materno é um dos pilares fundamentais da saúde infantil e da nutrição. A Organização Mundial da Saúde (OMS) recomenda a amamentação exclusiva nos primeiros seis meses de vida, seguida pela introdução de alimentos complementares, mantendo o aleitamento até os dois anos ou mais. Assim, avalie as proposições:\n\nI. Mães com tuberculose pulmonar bacilífera podem amamentar, desde que usem máscara e adotem precauções de contato com a criança, pois não há transmissão da tuberculose pelo leite humano. II. O reflexo de sucção nos bebês é plenamente desenvolvido ao nascer, permitindo a amamentação imediatamente após o parto, independentemente da idade gestacional. III. A lactogênese fase I ocorre exclusivamente após o parto, quando a produção de leite materno se inicia.\n\nEstá CORRETO o que se afirma em:",
    "options": [
      "(A) Apenas I.",
      "(B) Apenas II.",
      "(C) Apenas III.",
      "(D) Apenas I e III."
    ],
    "correctAnswer": 0,
    "explanation": "I é correta: a mãe com tuberculose bacilífera pode amamentar usando máscara cirúrgica, pois o bacilo não é transmitido pelo leite; a criança recebe quimioprofilaxia e a vacinação com BCG é adiada.\n\nII é incorreta: a coordenação sucção-deglutição-respiração amadurece por volta de 32–34 semanas; prematuros extremos não conseguem mamar logo após o parto.\n\nIII é incorreta: a lactogênese I começa na gestação (a partir de cerca de 16 semanas, com produção de colostro); a lactogênese II é que se inicia após o parto.",
    "commentary": "Apenas II (B): a II é falsa.\n\nApenas III (C): a III é falsa.\n\nApenas I e III (D): a III é falsa.",
    "reference": "Ministério da Saúde — Saúde da Criança: Aleitamento Materno e Alimentação Complementar (Cadernos de Atenção Básica nº 23) / Manual de Recomendações para o Controle da Tuberculose (2019)",
    "tags": [
      "aleitamento materno",
      "tuberculose",
      "lactogênese"
    ]
  },
  {
    "id": "hob2025-32",
    "topography": "11",
    "topic": "Asma infantil",
    "module": "Pediatria",
    "text": "O tratamento domiciliar da asma em crianças é uma abordagem fundamental para o manejo eficaz da doença, garantindo que os cuidadores estejam bem informados e preparados para agir durante as crises. Sobre o tratamento domiciliar da asma em crianças, é CORRETO afirmar:",
    "options": [
      "(A) O uso isolado de Beta2-agonistas de Curta Duração (SABA) é recomendado para crianças maiores de cinco anos durante crises agudas.",
      "(B) Se a criança apresentar desconforto respiratório súbito e intenso, a família deve aguardar e monitorar os sintomas antes de procurar atendimento médico.",
      "(C) A prednisolona pode ser administrada em doses de 1 mg/kg/dia a adolescentes, com um máximo de 50 mg/dia, por cinco a sete dias.",
      "(D) Os cuidadores devem ser orientados a iniciar o uso de corticosteroides orais somente após uma avaliação médica."
    ],
    "correctAnswer": 2,
    "explanation": "No plano de ação da asma, em crises que não respondem bem ao broncodilatador, pode-se usar corticoide oral por curto período. Para adolescentes, prednisolona 1 mg/kg/dia (máximo de 40–50 mg/dia) por 5 a 7 dias, conforme a banca.",
    "commentary": "SABA isolado em maiores de 5 anos (A): as diretrizes atuais não recomendam SABA isolado como estratégia; preferem associação com corticoide inalatório.\n\nAguardar em desconforto intenso (B): desconforto súbito e intenso é sinal de alarme e exige atendimento imediato.\n\nCorticoide oral só após avaliação médica (D): o plano de ação escrito pode orientar o início domiciliar em situações definidas.",
    "reference": "GINA 2024 / SBP — Plano de ação para asma",
    "tags": [
      "pneumologia pediátrica",
      "asma",
      "corticoide sistêmico",
      "plano de ação"
    ]
  },
  {
    "id": "hob2025-33",
    "topography": "10",
    "topic": "Sífilis",
    "module": "Pediatria",
    "text": "Recém-nascido, sexo masculino, duas semanas de vida, é trazido à consulta devido a icterícia que começou no segundo dia de vida. A mãe relata que a gestação foi acompanhada por múltiplas consultas e exames, sem diagnóstico de Sífilis. No exame físico, observam-se hepatomegalia, esplenomegalia e secreção nasal serossanguinolenta. O bebê apresenta baixo peso ao nascer e petéquias difusas. A manifestação precoce mais característica da Sífilis Congênita que o bebê pode apresentar é:",
    "options": [
      "(A) Dificuldade respiratória devido à pneumonia.",
      "(B) Anemia hemolítica.",
      "(C) Síndrome nefrótica.",
      "(D) Hipertensão arterial."
    ],
    "correctAnswer": 1,
    "explanation": "Recém-nascido com icterícia precoce, hepatoesplenomegalia, rinite serossanguinolenta, petéquias e baixo peso: sífilis congênita precoce. Entre as alternativas, a anemia hemolítica (com trombocitopenia) é a manifestação mais característica, junto com lesões cutâneas, osteocondrite e periostite.",
    "commentary": "Pneumonia (A): a pneumonia alba é possível, mas menos característica.\n\nSíndrome nefrótica (C): pode ocorrer, porém é rara.\n\nHipertensão arterial (D): não é manifestação da sífilis congênita.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022), capítulo de sífilis congênita",
    "tags": [
      "neonatologia",
      "sífilis congênita",
      "infecções congênitas"
    ]
  },
  {
    "id": "hob2025-34",
    "topography": "14",
    "topic": "Emergências pediátricas",
    "module": "Pediatria",
    "text": "A Ventilação com Pressão Positiva (VPP) é uma técnica essencial na reanimação neonatal, especialmente em recém-nascidos que apresentam dificuldade respiratória ou apneia. A frequência recomendada de ventilações por minuto durante a VPP em recém-nascidos é:",
    "options": [
      "(A) 30 a 40 ventilações por minuto.",
      "(B) 20 a 40 ventilações por minuto.",
      "(C) 60 a 80 ventilações por minuto.",
      "(D) 40 a 60 ventilações por minuto."
    ],
    "correctAnswer": 3,
    "explanation": "Na reanimação neonatal, a ventilação com pressão positiva é feita com frequência de 40 a 60 movimentos por minuto (regra prática \"aperta, solta, solta\").",
    "commentary": "30 a 40 (A): frequência abaixo da recomendada.\n\n20 a 40 (B): também abaixo da recomendada.\n\n60 a 80 (C): frequência excessiva, com risco de volutrauma e hipocapnia.",
    "reference": "SBP — Programa de Reanimação Neonatal: Diretrizes 2022",
    "tags": [
      "neonatologia",
      "reanimação neonatal",
      "ventilação com pressão positiva"
    ]
  },
  {
    "id": "hob2025-35",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "Criança, 5 anos, é levada ao consultório pediátrico pela mãe, que relata febre baixa por um dia, seguida por erupção cutânea que começou nas bochechas, dando à criança uma aparência de “face esbofeteada”, e se espalhou para os braços e tronco, com um padrão rendilhado, e sem queixas de sintomas respiratórios ou gastrointestinais. A característica clássica do Exantema associado ao Eritema Infeccioso é:",
    "options": [
      "(A) Exantema Escamoso que aparece primeiro no tronco.",
      "(B) Exantema Vesicular em todo o corpo.",
      "(C) Exantema Maculopapular com aspecto rendilhado nos membros e tronco.",
      "(D) Exantema Pápulo-urticário com prurido intenso."
    ],
    "correctAnswer": 2,
    "explanation": "O eritema infeccioso (quinta doença, parvovírus B19) começa com eritema intenso nas bochechas (face esbofeteada) e evolui com exantema maculopapular rendilhado (reticulado) em tronco e membros, que pode reaparecer com calor ou exercício.",
    "commentary": "Exantema escamoso no tronco (A): não descreve o eritema infeccioso.\n\nExantema vesicular (B): é o da varicela.\n\nPápulo-urticário com prurido intenso (D): sugere reações alérgicas ou estrófulo.",
    "reference": "SBP — Tratado de Pediatria / AAP Red Book (2024)",
    "tags": [
      "infectologia pediátrica",
      "eritema infeccioso",
      "parvovírus B19",
      "doenças exantemáticas"
    ]
  },
  {
    "id": "hob2025-36",
    "topography": "11",
    "topic": "Cardiopatias congênitas",
    "module": "Pediatria",
    "text": "As cardiopatias congênitas são malformações estruturais do coração e dos grandes vasos que estão presentes desde o nascimento. Elas representam um dos tipos mais comuns de defeitos congênitos e afetam cerca de 1 a 2% dos recém-nascidos. Avalie as afirmações como verdadeiras (V) ou falsas (F).\n\nI. A insuficiência cardíaca pediátrica é frequentemente causada por cardiopatias congênitas, especialmente em lactentes. II. Na insuficiência cardíaca de baixo débito, o coração não consegue manter um débito adequado, geralmente devido a disfunções sistólicas ventriculares. III. Os principais sinais clínicos de insuficiência cardíaca em crianças incluem taquidispneia, irritabilidade e déficit de crescimento pôndero-estatural.\n\nDessa forma, a alternativa CORRETA é:",
    "options": [
      "(A) V, V, V.",
      "(B) V, F, F.",
      "(C) F, V, F.",
      "(D) F, F, V."
    ],
    "correctAnswer": 0,
    "explanation": "I: as cardiopatias congênitas são a principal causa de insuficiência cardíaca em lactentes (shunts esquerda-direita, lesões obstrutivas).\n\nII: na IC de baixo débito, o coração não mantém o débito por disfunção sistólica (miocardites, cardiomiopatias).\n\nIII: em crianças, a IC se manifesta com taquidispneia, sudorese e cansaço às mamadas, irritabilidade, hepatomegalia e déficit de crescimento.\n\nAs três são verdadeiras.",
    "commentary": "V, F, F (B): a II e a III também são verdadeiras.\n\nF, V, F (C): a I e a III também são verdadeiras.\n\nF, F, V (D): a I e a II também são verdadeiras.",
    "reference": "Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda (SBC, 2018) / SBP — Cardiologia Pediátrica",
    "tags": [
      "cardiologia pediátrica",
      "insuficiência cardíaca",
      "cardiopatias congênitas"
    ]
  },
  {
    "id": "hob2025-37",
    "topography": "11",
    "topic": "Sepse neonatal",
    "module": "Pediatria",
    "text": "A sepse neonatal é uma condição crítica que pode levar a sérias complicações e ao óbito em recém-nascidos. Essa infecção pode ser classificada em precoce e tardia, dependendo do momento de seu surgimento e da origem dos patógenos. O principal agente responsável pela sepse neonatal precoce é:",
    "options": [
      "(A) Listeria monocytogenes.",
      "(B) Estafilococo coagulase-negativa.",
      "(C) Staphylococcus aureus.",
      "(D) Streptococcus agalactiae."
    ],
    "correctAnswer": 3,
    "explanation": "A sepse neonatal precoce (nas primeiras 48–72 horas) é adquirida por transmissão vertical. O Streptococcus agalactiae (estreptococo do grupo B) é o principal agente, seguido da Escherichia coli, especialmente em prematuros.",
    "commentary": "Listeria (A): agente clássico, porém pouco frequente.\n\nEstafilococo coagulase-negativo (B): principal agente da sepse tardia hospitalar, associada a cateteres.\n\nS. aureus (C): causa sepse tardia, mais associada a infecção hospitalar.",
    "reference": "SBP — Sepse neonatal (Departamento de Neonatologia) / Manual de Neonatologia do Ministério da Saúde",
    "tags": [
      "neonatologia",
      "sepse neonatal",
      "estreptococo do grupo B"
    ]
  },
  {
    "id": "hob2025-38",
    "topography": "14",
    "topic": "Emergências pediátricas",
    "module": "Pediatria",
    "text": "A aspiração de corpos estranhos é uma emergência comum em pediatria e pode levar a complicações sérias, como obstrução das vias aéreas e pneumonias de repetição. Os sintomas iniciais, como tosse, podem ser seguidos por um período assintomático que pode durar dias ou semanas. A conduta apropriada ao se deparar com um corpo estranho visível na orofaringe de uma criança é:",
    "options": [
      "(A) Observar e aguardar a eliminação espontânea.",
      "(B) Retirar o corpo estranho com movimento de pinça.",
      "(C) Realizar a varredura da orofaringe.",
      "(D) Realizar manobras de desobstrução das vias aéreas."
    ],
    "correctAnswer": 1,
    "explanation": "Se o corpo estranho está visível na orofaringe, pode ser retirado com cuidado em movimento de pinça (com os dedos ou instrumento). O que não se deve fazer é a varredura às cegas, que pode empurrar o objeto mais para dentro.",
    "commentary": "Observar a eliminação (A): o objeto visível pode deslocar-se e obstruir a via aérea.\n\nVarredura da orofaringe (C): a varredura digital às cegas é contraindicada.\n\nManobras de desobstrução (D): são indicadas na obstrução com tosse ineficaz, não para objeto visível com criança estável.",
    "reference": "AHA — Pediatric Basic Life Support (2020) / SBP — Corpo estranho em vias aéreas",
    "tags": [
      "emergência pediátrica",
      "corpo estranho",
      "via aérea"
    ]
  },
  {
    "id": "hob2025-39",
    "topography": "11",
    "topic": "Refluxo gastroesofágico",
    "module": "Pediatria",
    "text": "João, lactente, três meses, é levado ao consultório pela mãe devido a episódios frequentes de regurgitação após as mamadas. A mãe relata que as regurgitações ocorrem várias vezes ao dia, mas João está ganhando peso adequadamente e não apresenta irritabilidade. No exame físico, o lactente parece saudável, ativo e sem sinais de desidratação. A mãe menciona que, apesar das regurgitações, ele está se alimentando bem e não teve episódios de vômito bilioso ou hematêmese. Com relação a este caso, é CORRETO afirmar:",
    "options": [
      "(A) As regurgitações de João são típicas de Refluxo Gastroesofágico (RGE) fisiológico e não requerem tratamento.",
      "(B) João apresenta sinais de Doença do Refluxo Gastroesofágico (DRGE) e necessita de intervenção médica imediata.",
      "(C) João deve ser submetido a exames para investigar a presença de alergia alimentar.",
      "(D) A condição de João sugere uma complicação grave, como estenose pilórica."
    ],
    "correctAnswer": 0,
    "explanation": "Lactente de 3 meses com regurgitações frequentes, mas com bom ganho de peso, sem irritabilidade, sem vômito bilioso ou hematêmese: refluxo gastroesofágico fisiológico (lactente regurgitador feliz). A conduta é tranquilizar a família e orientar posicionamento e técnica de mamada; não há indicação de medicamentos.",
    "commentary": "DRGE com intervenção imediata (B): não há complicações (baixo ganho de peso, irritabilidade, recusa, sintomas respiratórios).\n\nInvestigar alergia alimentar (C): sem outros sinais, não há indicação.\n\nEstenose pilórica (D): cursa com vômitos em jato não biliosos, progressivos, com perda de peso e alcalose.",
    "reference": "NASPGHAN/ESPGHAN Pediatric GER Clinical Practice Guidelines (2018)",
    "tags": [
      "gastroenterologia pediátrica",
      "refluxo gastroesofágico",
      "regurgitação"
    ]
  },
  {
    "id": "hob2025-40",
    "topography": "3.1",
    "topic": "Doença celíaca",
    "module": "Pediatria",
    "text": "A doença celíaca é uma condição autoimune desencadeada pela ingestão de glúten em indivíduos geneticamente predispostos. Considerando os sinais e sintomas típicos da doença celíaca, a condição CORRETA é:",
    "options": [
      "(A) O tratamento envolve a administração de suplementos de glúten.",
      "(B) Os sintomas são exclusivamente gastrointestinais e não incluem manifestações nutricionais.",
      "(C) Pode levar à má absorção de nutrientes, causando atraso no desenvolvimento e baixa estatura.",
      "(D) É frequentemente diagnosticada em crianças após a introdução de produtos lácteos na dieta."
    ],
    "correctAnswer": 2,
    "explanation": "A doença celíaca causa atrofia das vilosidades do intestino delgado e má absorção, com diarreia, distensão, anemia ferropriva, baixa estatura e atraso puberal. Também há formas atípicas e extraintestinais.",
    "commentary": "Suplementos de glúten (A): o tratamento é a dieta sem glúten por toda a vida.\n\nSó gastrointestinais (B): há manifestações nutricionais e extraintestinais frequentes.\n\nApós introdução de lácteos (D): os sintomas surgem após a introdução do glúten (trigo, centeio, cevada).",
    "reference": "ESPGHAN Guidelines for the Diagnosis of Coeliac Disease (2020) / Ministério da Saúde — PCDT da Doença Celíaca",
    "tags": [
      "gastroenterologia pediátrica",
      "doença celíaca",
      "má absorção"
    ]
  },
  {
    "id": "hob2025-41",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "O trauma, uma das principais causas de morte em jovens e adultos, exige uma abordagem sistemática e eficiente para garantir a sobrevivência e minimizar complicações. O Suporte de Vida Avançado no Trauma (ATLS), desenvolvido pela American College of Surgeons, fornece diretrizes práticas e padronizadas para a avaliação e manejo inicial de vítimas de trauma. Assim, avalie as proposições:\n\nI. A reposição volêmica agressiva e contínua é suficiente para garantir o controle definitivo da hemorragia, tornando desnecessária a transferência ao centro cirúrgico. II. A hemorragia é a principal causa de morte prevenível após o trauma, sendo essencial o controle da hemorragia externa e o diagnóstico dos sangramentos internos. III. Na etapa de respiração e ventilação, a ausculta pulmonar é utilizada para avaliar o fluxo de ar nos pulmões e a percussão torácica ajuda a identificar anormalidades específicas.\n\nEstá CORRETO o que se afirma em:",
    "options": [
      "(A) Apenas II.",
      "(B) Apenas I e III.",
      "(C) Apenas I.",
      "(D) Apenas II e III."
    ],
    "correctAnswer": 3,
    "explanation": "II é correta: a hemorragia é a principal causa de morte evitável no trauma; deve-se controlar a hemorragia externa e identificar sangramentos internos (tórax, abdome, pelve, ossos longos, retroperitônio).\n\nIII é correta: na avaliação da respiração (B), a ausculta avalia a entrada de ar e a percussão ajuda a identificar pneumotórax (hipertimpanismo) ou hemotórax (macicez).\n\nI é incorreta: a reposição volêmica não controla a hemorragia; o controle definitivo é cirúrgico ou angiográfico.",
    "commentary": "Apenas II (A): a III também é correta.\n\nApenas I e III (B): a I é falsa.\n\nApenas I (C): a I é falsa.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª ed.",
    "tags": [
      "trauma",
      "ATLS",
      "choque hemorrágico"
    ]
  },
  {
    "id": "hob2025-42",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Paciente, 30 anos, chega ao pronto-socorro após um acidente de carro. Ele está consciente e orientado, mas apresenta uma frequência cardíaca de 110 bpm e respiração rápida. A pressão arterial está levemente diminuída, e ele relata sentir-se um pouco tonto. Não há sinais evidentes de sangramento externo. A classificação da hemorragia deste paciente com base nos sinais clínicos apresentados é de:",
    "options": [
      "(A) Hemorragia Classe I.",
      "(B) Hemorragia Classe II.",
      "(C) Hemorragia Classe III.",
      "(D) Hemorragia Classe IV."
    ],
    "correctAnswer": 1,
    "explanation": "Taquicardia de 110 bpm, taquipneia, ansiedade leve (tontura) e consciência preservada correspondem à hemorragia classe II do ATLS (perda de 15–30% da volemia), em que a pressão sistólica tende a se manter e a pressão de pulso diminui.",
    "commentary": "Classe I (A): perda até 15%, com sinais vitais normais.\n\nClasse III (C): perda de 30–40%, com queda da pressão sistólica, FC > 120 e confusão.\n\nClasse IV (D): perda > 40%, com hipotensão grave, FC > 140 e rebaixamento da consciência.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª ed.",
    "tags": [
      "trauma",
      "choque hemorrágico",
      "classificação da hemorragia"
    ],
    "alert": "Atenção: pelo ATLS, a queda da pressão arterial sistólica marca a classe III. A banca interpretou a \"pressão levemente diminuída\" como redução da pressão de pulso, compatível com a classe II."
  },
  {
    "id": "hob2025-43",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Paciente, 28 anos, chegou ao pronto-socorro após um ferimento por arma branca na região cervical, apresentando estridor, enfisema subcutâneo e hemorragia pulsátil. Com base nos sinais clínicos apresentados, a conduta mais apropriada é:",
    "options": [
      "(A) Iniciar ressecção cirúrgica para explorar e reparar as lesões vasculares e laringotraqueais.",
      "(B) Encaminhar o paciente para observação em um setor não cirúrgico, considerando que a hemorragia está controlada.",
      "(C) Administrar antibióticos e alta do paciente, pois não há sinais de choque.",
      "(D) Realizar apenas monitoramento clínico, pois os sinais são leves e não requerem cirurgia imediata."
    ],
    "correctAnswer": 0,
    "explanation": "Ferimento cervical penetrante com sinais graves (estridor, enfisema subcutâneo e sangramento pulsátil) indica lesão vascular e de via aérea: após garantir a via aérea, a conduta é a exploração cirúrgica imediata para reparo das lesões.",
    "commentary": "Observação em setor não cirúrgico (B): os sinais graves exigem cirurgia.\n\nAntibiótico e alta (C): inaceitável com estridor e sangramento pulsátil.\n\nApenas monitorização (D): sinais graves não são leves.",
    "reference": "ATLS 10ª ed. / WTA Algorithm: Penetrating neck trauma (2013)",
    "tags": [
      "trauma",
      "trauma cervical",
      "trauma penetrante"
    ]
  },
  {
    "id": "hob2025-44",
    "topography": "14",
    "topic": "Queimaduras",
    "module": "Cirurgia",
    "text": "As queimaduras são lesões cutâneas resultantes da exposição a agentes térmicos, químicos, elétricos ou radiológicos, podendo variar em gravidades leves ou graves. Elas são classificadas em graus, dependendo da profundidade e da extensão do dano à pele e aos tecidos subjacentes. Sobre as queimaduras de terceiro grau, é CORRETO afirmar:",
    "options": [
      "(A) Não há risco de complicações, como isquemia, em queimaduras de terceiro grau localizadas nos membros.",
      "(B) A cicatrização de queimaduras de terceiro grau ocorre rapidamente sem a necessidade de tratamento cirúrgico.",
      "(C) Essas queimaduras são caracterizadas pela destruição total das camadas da pele, resultando em uma aparência seca e inelástica.",
      "(D) As queimaduras de terceiro grau apresentam bolhas e são geralmente muito dolorosas."
    ],
    "correctAnswer": 2,
    "explanation": "A queimadura de 3º grau (espessura total) destrói epiderme e derme inteiras: a pele fica seca, inelástica, com aspecto de couro, esbranquiçada ou acastanhada, indolor (destruição das terminações nervosas), sem bolhas, e exige enxertia.",
    "commentary": "Sem risco de isquemia nos membros (A): queimaduras circunferenciais podem causar síndrome compartimental e exigir escarotomia.\n\nCicatrização rápida sem cirurgia (B): só cicatriza pelas bordas, lentamente; o tratamento é desbridamento e enxerto.\n\nBolhas e dor intensa (D): são características da queimadura de 2º grau.",
    "reference": "Ministério da Saúde — Cartilha para tratamento de emergência das queimaduras (2012) / ATLS 10ª ed.",
    "tags": [
      "cirurgia plástica",
      "queimaduras"
    ]
  },
  {
    "id": "hob2025-45",
    "topography": "16",
    "topic": "Abdome agudo",
    "module": "Cirurgia",
    "text": "Os sinais clínicos são fundamentais na avaliação em pacientes com dor abdominal e podem ajudar a diagnosticar condições específicas. Cada um está associado a diferentes patologias, permitindo que os médicos realizem diagnósticos diferenciais mais precisos. Com relação ao sinal clínico associado à condição indicada, é CORRETO afirmar:",
    "options": [
      "(A) Sinal de Blumberg - Dor na região hepática à percussão leve.",
      "(B) Sinal de Torres Homem - Equimose em região inguinal e base do pênis.",
      "(C) Sinal de Gersuny - Crepitação ao descomprimir o abdômen devido à interposição de ar entre a mucosa intestinal e um fecaloma.",
      "(D) Sinal de Hamman - Dor produzida pela punho-percussão na região lombar."
    ],
    "correctAnswer": 2,
    "explanation": "O sinal de Gersuny é a crepitação (ou sensação de descolamento) percebida ao comprimir e soltar um fecaloma palpável, pela interposição de ar entre a parede intestinal e a massa fecal.",
    "commentary": "Blumberg (A): é dor à descompressão brusca no ponto de McBurney (irritação peritoneal); dor hepática à percussão é o sinal de Torres-Homem.\n\nTorres-Homem (B): dor à percussão do hipocôndrio direito (abscesso hepático); equimose inguinal e na base do pênis é o sinal de Fox (pancreatite hemorrágica).\n\nHamman (D): é o crepitar sincrônico com os batimentos no pneumomediastino; dor à punho-percussão lombar é o sinal de Giordano.",
    "reference": "Porto — Semiologia Médica",
    "tags": [
      "semiologia",
      "abdome agudo",
      "sinais clínicos"
    ]
  },
  {
    "id": "hob2025-46",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "A apendicite aguda é uma das emergências cirúrgicas mais comuns, caracterizada pela inflamação do apêndice vermiforme. Essa condição geralmente se manifesta com dor abdominal que, frequentemente, começa na região periumbilical e migra para o quadrante inferior direito. Dessa forma, avalie as afirmações como verdadeiras (V) ou falsas (F).\n\nI. No escore de Alvarado, uma pontuação de seis pontos é considerada de alto risco para apendicite, exigindo cirurgia imediata. II. O escore de Alvarado é utilizado para avaliar a probabilidade de apendicite aguda com base em sintomas, sinais clínicos e resultados laboratoriais. III. Uma pontuação total de 0 a 3 indica que a apendicite é pouco provável e que devem ser investigadas outras patologias.\n\nAssim, a alternativa CORRETA é:",
    "options": [
      "(A) V, F, F.",
      "(B) F, V, V.",
      "(C) V, V, V.",
      "(D) F, F, F."
    ],
    "correctAnswer": 1,
    "explanation": "I é falsa: no escore de Alvarado (0–10), 5–6 pontos indicam probabilidade intermediária (observar ou exame de imagem); 7 ou mais é alta probabilidade.\n\nII é verdadeira: o escore combina sintomas (migração da dor, anorexia, náuseas), sinais (dor em fossa ilíaca direita, descompressão dolorosa, febre) e laboratório (leucocitose, desvio à esquerda).\n\nIII é verdadeira: 0 a 3 (ou até 4) pontos indica baixa probabilidade, devendo-se investigar outras causas.",
    "commentary": "V, F, F (A): a I é falsa, e a II e a III verdadeiras.\n\nV, V, V (C): a I é falsa.\n\nF, F, F (D): a II e a III são verdadeiras.",
    "reference": "WSES Jerusalem Guidelines for diagnosis and treatment of acute appendicitis (2020)",
    "tags": [
      "cirurgia geral",
      "apendicite aguda",
      "escore de Alvarado"
    ]
  },
  {
    "id": "hob2025-47",
    "topography": "3.3",
    "topic": "Colecistite aguda",
    "module": "Cirurgia",
    "text": "Paciente, 45 anos, se apresenta ao pronto-socorro com dor abdominal no quadrante superior direito que começou há 5 horas. Ele relata febre, náuseas e vômitos. Ao exame, a dor é intensa e contínua, com irradiação para o ombro direito. Com base nessas informações, a condição mais provável é:",
    "options": [
      "(A) Apendicite aguda.",
      "(B) Úlcera perfurada.",
      "(C) Pancreatite aguda.",
      "(D) Colecistite aguda."
    ],
    "correctAnswer": 3,
    "explanation": "Dor contínua e intensa em hipocôndrio direito há mais de algumas horas, irradiada para o ombro direito, com febre, náuseas e vômitos: colecistite aguda. A ultrassonografia confirma (espessamento da parede, líquido perivesicular, sinal de Murphy ultrassonográfico).",
    "commentary": "Apendicite (A): a dor é em fossa ilíaca direita.\n\nÚlcera perfurada (B): dor súbita e lancinante com abdome em tábua e pneumoperitônio.\n\nPancreatite (C): dor epigástrica em faixa, irradiada para o dorso.",
    "reference": "Tokyo Guidelines 2018 (TG18) — colecistite aguda",
    "tags": [
      "cirurgia geral",
      "vias biliares",
      "colecistite aguda"
    ]
  },
  {
    "id": "hob2025-48",
    "topography": "16",
    "topic": "Isquemia mesentérica",
    "module": "Cirurgia",
    "text": "A Trombose Arterial Mesentérica (TAM) é uma condição grave que resulta da obstrução das Artérias Mesentéricas, levando à Isquemia Intestinal. Sobre a TAM, é CORRETO afirmar:",
    "options": [
      "(A) Pacientes com histórico de Isquemia Mesentérica Crônica frequentemente relatam dor abdominal pós-prandial antes do desenvolvimento da trombose arterial aguda.",
      "(B) Fatores de risco como Hipertensão e Diabetes não estão associados à TAM.",
      "(C) A dor abdominal na TAM é geralmente leve e proporcional ao exame físico.",
      "(D) É a principal causa de Isquemia Intestinal e ocorre exclusivamente em pacientes jovens sem comorbidades."
    ],
    "correctAnswer": 0,
    "explanation": "A trombose arterial mesentérica ocorre sobre placa aterosclerótica prévia na origem da artéria mesentérica superior. Muitos pacientes têm história de isquemia mesentérica crônica (angina abdominal: dor pós-prandial, medo de comer e emagrecimento) antes do evento agudo.",
    "commentary": "Sem relação com hipertensão e diabetes (B): fatores de risco ateroscleróticos são os principais.\n\nDor leve e proporcional (C): a marca da isquemia mesentérica aguda é dor intensa, desproporcional ao exame físico.\n\nPrincipal causa e só em jovens (D): a embolia é a causa mais comum de isquemia mesentérica aguda, e a trombose acomete idosos com aterosclerose.",
    "reference": "ESVS Clinical Practice Guidelines on the Management of Diseases of Mesenteric Arteries and Veins (2017)",
    "tags": [
      "cirurgia vascular",
      "isquemia mesentérica",
      "abdome agudo vascular"
    ]
  },
  {
    "id": "hob2025-49",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Cirurgia",
    "text": "Durante a realização de uma laparoscopia, o cirurgião opta pela Técnica de Hasson para a criação do pneumoperitônio. Sobre a técnica, é CORRETO afirmar:",
    "options": [
      "(A) O trocarte é passado obrigatoriamente com a utilização de mandril.",
      "(B) A insuflação rápida do pneumoperitônio não apresenta riscos hemodinâmicos.",
      "(C) O pneumoperitônio é insuflado antes da inserção do trocarte.",
      "(D) Oferece maior controle pela inserção direta do trocarte, o que diminui os riscos de insuflação rápida."
    ],
    "correctAnswer": 3,
    "explanation": "Na técnica de Hasson (aberta), faz-se uma pequena incisão até o peritônio sob visão direta, introduz-se o trocarte de ponta romba e só então se insufla o CO₂. Isso reduz o risco de lesões vasculares e viscerais da punção às cegas com agulha de Veress.",
    "commentary": "Mandril obrigatório (A): usa-se trocarte com ponta romba, inserido sob visão direta.\n\nInsuflação rápida sem riscos (B): insuflação rápida pode causar repercussões hemodinâmicas (bradicardia vagal, queda do retorno venoso).\n\nInsuflação antes do trocarte (C): na técnica aberta, o trocarte é colocado antes da insuflação; insuflar antes é a técnica fechada (Veress).",
    "reference": "SAGES Guidelines for laparoscopic access / Sabiston — Tratado de Cirurgia",
    "tags": [
      "técnica cirúrgica",
      "videolaparoscopia",
      "pneumoperitônio"
    ]
  },
  {
    "id": "hob2025-50",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "A Técnica de Lichtenstein para reparo de hérnias inguinais revolucionou o tratamento cirúrgico dessa condição ao introduzir o uso de tela protética, permitindo um reparo sem tensão na parede inguinal. Dessa forma, é CORRETO afirmar:",
    "options": [
      "(A) A hernioplastia à Lichtenstein tem uma taxa de recidiva herniária de cerca de 10%.",
      "(B) A abordagem de Lichtenstein é apenas indicada para hérnias inguinais diretas.",
      "(C) A técnica foi desenvolvida para corrigir simultaneamente o defeito da parede posterior e a dilatação do anel inguinal interno.",
      "(D) A Técnica de Lichtenstein utiliza suturas para reparar a parede posterior da região inguinal sem a necessidade de tela protética."
    ],
    "correctAnswer": 2,
    "explanation": "A hernioplastia de Lichtenstein usa tela de polipropileno fixada sobre a parede posterior do canal inguinal (sem tensão), reforçando o assoalho e recriando um anel inguinal interno ajustado. Assim trata hérnias diretas e indiretas, com recidiva baixa (cerca de 1–4%).",
    "commentary": "Recidiva de 10% (A): a taxa de recidiva é baixa, em torno de 1–4%.\n\nSó hérnias diretas (B): trata hérnias diretas e indiretas.\n\nSem tela (D): a técnica se define pelo uso de tela; reparos só com sutura são as técnicas com tensão (Bassini, Shouldice).",
    "reference": "HerniaSurge — International guidelines for groin hernia management (2018)",
    "tags": [
      "cirurgia geral",
      "hérnia inguinal",
      "técnica de Lichtenstein"
    ]
  },
  {
    "id": "hob2025-51",
    "topography": "7.1",
    "topic": "Isquemia arterial aguda",
    "module": "Cirurgia",
    "text": "A Oclusão Arterial Aguda (OAA) é uma emergência médica caracterizada pela interrupção súbita do fluxo sanguíneo em uma ou mais artérias, levando à Isquemia Tecidual. Assim, avalie as proposições:\n\nI. Os êmbolos são sempre formados a partir de trombos que se originam no coração e se deslocam para outras partes do corpo. II. A Trombose Arterial é frequentemente causada pela ruptura de placas ateroscleróticas, levando à formação de trombos que obstruem o fluxo sanguíneo. III. A OAA é sempre mais exuberante em casos de trombose do que em casos de embolia.\n\nEstá CORRETO o que se afirma em:",
    "options": [
      "(A) Apenas II.",
      "(B) Apenas I.",
      "(C) Apenas III.",
      "(D) Apenas II e III."
    ],
    "correctAnswer": 0,
    "explanation": "II é correta: a trombose arterial in situ geralmente decorre de ruptura ou progressão de placa aterosclerótica.\n\nI é incorreta: a maioria dos êmbolos é cardíaca (fibrilação atrial, IAM), mas não todos; podem vir de aneurismas, placas aórticas ou, de forma paradoxal, do sistema venoso.\n\nIII é incorreta: a embolia costuma ser mais abrupta e exuberante, porque não há circulação colateral; na trombose, a doença arterial prévia já desenvolveu colaterais.",
    "commentary": "Apenas I (B): a I é falsa.\n\nApenas III (C): a III é falsa.\n\nApenas II e III (D): a III é falsa.",
    "reference": "ESVS Clinical Practice Guidelines on the Management of Acute Limb Ischaemia (2020)",
    "tags": [
      "cirurgia vascular",
      "oclusão arterial aguda",
      "embolia arterial"
    ]
  },
  {
    "id": "hob2025-52",
    "topography": "4.2",
    "topic": "Câncer de próstata",
    "module": "Cirurgia",
    "text": "O câncer de próstata é uma das neoplasias mais comuns entre homens, e seu tratamento varia conforme o risco e o estágio da doença. A escolha terapêutica deve considerar não apenas o estágio do câncer, mas também as características individuais do paciente, como idade e saúde geral. A opção de tratamento recomendada para pacientes com câncer de próstata em estágio de risco intermediário desfavorável é:",
    "options": [
      "(A) Apenas radioterapia externa.",
      "(B) Prostatectomia radical (com linfadenectomia).",
      "(C) Vigilância ativa.",
      "(D) Vigilância ativa para todos os casos."
    ],
    "correctAnswer": 1,
    "explanation": "No câncer de próstata de risco intermediário desfavorável, as opções curativas são a prostatectomia radical com linfadenectomia pélvica ou a radioterapia associada a bloqueio androgênico de curta duração. Entre as alternativas, a banca indicou a prostatectomia radical.",
    "commentary": "Apenas radioterapia externa (A): no intermediário desfavorável, a radioterapia deve ser associada a bloqueio hormonal.\n\nVigilância ativa (C): reservada a baixo risco e a casos selecionados de intermediário favorável.\n\nVigilância ativa para todos (D): inadequada para doença de risco intermediário desfavorável.",
    "reference": "NCCN Guidelines — Prostate Cancer / EAU Guidelines on Prostate Cancer (2024)",
    "tags": [
      "urologia",
      "câncer de próstata",
      "prostatectomia radical"
    ]
  },
  {
    "id": "hob2025-53",
    "topography": "3.1",
    "topic": "Diverticulose/diverticulite",
    "module": "Cirurgia",
    "text": "Paciente diagnosticado com diverticulite, apresenta um abscesso pericólico confinado ao mesentério com 3 cm de diâmetro. De acordo com a classificação de Hinchey, o estágio da doença e o tratamento recomendado são, repectivamente:",
    "options": [
      "(A) Estágio 0 - Suporte clínico e antibióticos. Sem necessidade de internação.",
      "(B) Estágio Ib - Drenagem percutânea.",
      "(C) Estágio Ia - Suporte clínico e antibióticos.",
      "(D) Estágio Ib - Suporte clínico e antibióticos."
    ],
    "correctAnswer": 3,
    "explanation": "Na classificação de Hinchey modificada, o abscesso pericólico ou mesocólico confinado é estágio Ib (Ia é flegmão ou inflamação pericólica). Abscessos pequenos (até cerca de 3–4 cm) costumam responder a antibioticoterapia e suporte clínico; os maiores são drenados por via percutânea.",
    "commentary": "Estágio 0 sem internação (A): estágio 0 é diverticulite leve sem complicação; há abscesso.\n\nIb com drenagem percutânea (B): a drenagem é indicada para abscessos maiores (> 3–5 cm).\n\nIa (C): Ia é inflamação pericólica sem abscesso.",
    "reference": "WSES Guidelines for the management of acute left sided colonic diverticulitis (2020)",
    "tags": [
      "coloproctologia",
      "diverticulite aguda",
      "classificação de Hinchey"
    ]
  },
  {
    "id": "hob2025-54",
    "topography": "6.2",
    "topic": "Fraturas",
    "module": "Cirurgia",
    "text": "As lesões vasculares em extremidades são uma preocupação crítica em casos de trauma, pois podem levar a complicações graves, incluindo choque hemorrágico e isquemia. Das situações clínicas a seguir, a que deve levantar a suspeita de lesão da artéria braquial é:",
    "options": [
      "(A) Luxação do ombro.",
      "(B) Presença de dor na região do pé após trauma contuso.",
      "(C) Fratura supracondiliana do úmero.",
      "(D) Hemorragia ativa na coxa."
    ],
    "correctAnswer": 2,
    "explanation": "A fratura supracondiliana do úmero, sobretudo em crianças com desvio posterior, pode lesar a artéria braquial (e o nervo mediano), levando a isquemia do antebraço e síndrome compartimental (contratura de Volkmann). Pulso radial, perfusão e função neurológica devem ser avaliados.",
    "commentary": "Luxação do ombro (A): associa-se mais a lesão do nervo axilar; a lesão da artéria axilar é rara.\n\nDor no pé após trauma contuso (B): não sugere lesão da artéria braquial.\n\nHemorragia na coxa (D): sugere lesão da artéria femoral.",
    "reference": "ATLS 10ª ed. / Rockwood and Green's Fractures in Children",
    "tags": [
      "trauma",
      "lesão vascular",
      "fratura supracondiliana do úmero",
      "ortopedia pediátrica"
    ]
  },
  {
    "id": "hob2025-55",
    "topography": "16",
    "topic": "Perfuração de víscera oca",
    "module": "Cirurgia",
    "text": "A úlcera péptica perfurada é uma condição clínica grave que se caracteriza pela dor abdominal intensa e súbita, resultando de uma liberação abrupta do conteúdo gástrico no abdômen. O manejo adequado e a identificação precoce são fundamentais para melhorar o prognóstico do paciente. É uma característica típica de úlcera péptica perfurada que libera conteúdo gástrico no abdômen:",
    "options": [
      "(A) Exame físico revela um abdômen flácido, sem sinais de irritação peritoneal.",
      "(B) Presença de timpanismo ao invés da macicez hepática, conhecida como Sinal de Jobert.",
      "(C) Dor abdominal leve e difusa, sem irradiação.",
      "(D) Paciente apresenta dor intensa somente na região dorsal."
    ],
    "correctAnswer": 1,
    "explanation": "Na úlcera perfurada, o ar livre na cavidade se interpõe entre o fígado e a parede abdominal, e a percussão do hipocôndrio direito mostra timpanismo no lugar da macicez hepática (sinal de Jobert). Somam-se dor súbita e intensa, abdome em tábua e pneumoperitônio na radiografia.",
    "commentary": "Abdome flácido sem irritação (A): há peritonite química com rigidez (abdome em tábua).\n\nDor leve e difusa (C): a dor é súbita, intensa, geralmente epigástrica no início.\n\nDor só no dorso (D): sugere outras causas, como pancreatite ou úlcera penetrante posterior.",
    "reference": "WSES Guidelines on perforated peptic ulcer (2020) / Porto — Semiologia Médica",
    "tags": [
      "cirurgia geral",
      "úlcera péptica perfurada",
      "abdome agudo perfurativo"
    ]
  },
  {
    "id": "hob2025-56",
    "topography": "16",
    "topic": "Obstrução intestinal",
    "module": "Cirurgia",
    "text": "As aderências intestinais, comumente conhecidas como bridas, são faixas de tecido fibroso que se formam entre as alças intestinais ou entre o intestino e outras estruturas abdominais após cirurgias ou processos inflamatórios. Dessa forma, avalie as afirmações como verdadeiras (V) ou falsas (F).\n\nI. A principal causa de obstrução intestinal alta são as aderências intestinais (bridas), frequentemente formadas após cirurgias abdominais. II. O principal fator de risco para a formação de bridas é a cirurgia abdominal prévia, especialmente em procedimentos realizados no abdômen inferior, como apendicectomia e cirurgias ginecológicas. III. O tratamento inicial para obstrução intestinal causada por bridas é geralmente conservador, com medidas de suporte e observação rigorosa, sendo que 41 a 73% dos casos podem se resolver sem necessidade de cirurgia.\n\nAssim, a alternativa CORRETA é:",
    "options": [
      "(A) F, F, V.",
      "(B) V, F, F.",
      "(C) V, V, V.",
      "(D) F, V, F."
    ],
    "correctAnswer": 2,
    "explanation": "I: as aderências (bridas) são a principal causa de obstrução do intestino delgado.\n\nII: a cirurgia abdominal prévia é o principal fator de risco, sobretudo as de andar inferior (apendicectomia, colectomias, cirurgias ginecológicas).\n\nIII: na obstrução por bridas sem sinais de estrangulamento, o tratamento inicial é conservador (jejum, sonda nasogástrica, hidratação, contraste hidrossolúvel), com resolução em boa parte dos casos.\n\nAs três afirmativas são verdadeiras.",
    "commentary": "F, F, V (A): a I e a II também são verdadeiras.\n\nV, F, F (B): a II e a III também são verdadeiras.\n\nF, V, F (D): a I e a III também são verdadeiras.",
    "reference": "Bologna Guidelines for diagnosis and management of adhesive small bowel obstruction (WSES, 2017)",
    "tags": [
      "cirurgia geral",
      "obstrução intestinal",
      "bridas"
    ]
  },
  {
    "id": "hob2025-57",
    "topography": "16",
    "topic": "Obstrução intestinal",
    "module": "Cirurgia",
    "text": "O volvo gástrico é uma condição rara, mas potencialmente grave, caracterizada pela rotação do estômago ao longo de seu eixo, resultando em obstrução da saída gástrica. A manifestação clínica classicamente associada ao volvo gástrico agudo é:",
    "options": [
      "(A) Tríade de Borchardt (dor intensa, vômitos severos, incapacidade de passar sonda).",
      "(B) Diarreia aquosa e desidratação.",
      "(C) Icterícia e prurido.",
      "(D) Dor no quadrante inferior esquerdo."
    ],
    "correctAnswer": 0,
    "explanation": "O volvo gástrico agudo manifesta-se classicamente pela tríade de Borchardt: dor epigástrica intensa, ânsia de vômito com pouco ou nenhum vômito (vômitos improdutivos) e impossibilidade de passar a sonda nasogástrica. É emergência cirúrgica pelo risco de isquemia.",
    "commentary": "Diarreia aquosa (B): não é manifestação do volvo gástrico.\n\nIcterícia e prurido (C): sugerem colestase.\n\nDor em quadrante inferior esquerdo (D): sugere afecções do cólon esquerdo, como diverticulite ou volvo de sigmoide.",
    "reference": "Sabiston — Tratado de Cirurgia",
    "tags": [
      "cirurgia geral",
      "volvo gástrico",
      "tríade de Borchardt"
    ]
  },
  {
    "id": "hob2025-58",
    "topography": "7.1",
    "topic": "Aneurisma de aorta abdominal",
    "module": "Cirurgia",
    "text": "A tríade clássica do Aneurisma de Aorta Abdominal Roto que está presente em cerca de 50% dos casos está na alternativa:",
    "options": [
      "(A) Dor epigástrica, febre e massa abdominal.",
      "(B) Dor lombar, diarreia e icterícia.",
      "(C) Dor no quadrante inferior direito, náuseas e vômitos.",
      "(D) Dor abdominal intensa, hipotensão e massa abdominal pulsátil."
    ],
    "correctAnswer": 3,
    "explanation": "A tríade clássica do aneurisma de aorta abdominal roto é dor abdominal ou lombar intensa, hipotensão (choque) e massa abdominal pulsátil, presente em cerca de metade dos casos. O tratamento é reparo de emergência (endovascular ou aberto).",
    "commentary": "Febre e massa (A): febre sugere aneurisma infectado ou outras causas.\n\nDiarreia e icterícia (B): não fazem parte do quadro.\n\nDor em quadrante inferior direito com náuseas (C): sugere apendicite.",
    "reference": "ESVS Clinical Practice Guidelines on the Management of Abdominal Aorto-iliac Artery Aneurysms (2024) / SVS Guidelines (2018)",
    "tags": [
      "cirurgia vascular",
      "aneurisma de aorta abdominal",
      "choque"
    ]
  },
  {
    "id": "hob2025-59",
    "topography": "3.1",
    "topic": "Doença inflamatória intestinal",
    "module": "Cirurgia",
    "text": "As fístulas são comunicações anormais entre superfícies epitelizadas, podendo se formar entre órgãos do mesmo sistema ou entre sistemas diferentes. Elas são frequentemente adquiridas, resultado de traumas, intervenções cirúrgicas ou condições patológicas subjacentes. Um dos mais comuns predisponentes ao desenvolvimento de fístulas adquiridas é:",
    "options": [
      "(A) Presença de hemorragia ativa.",
      "(B) Doença intestinal intrínseca, como a Doença de Crohn.",
      "(C) Infecções de pele.",
      "(D) Exposição a altas temperaturas."
    ],
    "correctAnswer": 1,
    "explanation": "Entre os fatores que predispõem a fístulas adquiridas (especialmente enterocutâneas e entero-entéricas) estão doença intestinal intrínseca (doença de Crohn, por seu caráter transmural), radioterapia, neoplasia, infecção, desnutrição, obstrução distal e corpo estranho.",
    "commentary": "Hemorragia ativa (A): não é fator predisponente clássico de fístula.\n\nInfecções de pele (C): não predispõem a fístulas intestinais.\n\nAltas temperaturas (D): não é fator relacionado.",
    "reference": "Sabiston — Tratado de Cirurgia / Schwartz — Princípios de Cirurgia",
    "tags": [
      "cirurgia geral",
      "fístulas",
      "doença de Crohn"
    ]
  },
  {
    "id": "hob2025-60",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "A sutura é uma técnica essencial na cirurgia para promover a cicatrização de feridas e lesões. Existem diversos métodos de sutura, cada um com suas características, vantagens e desvantagens. Sobre a sutura contínua, é CORRETO afirmar:",
    "options": [
      "(A) Cada alça de fio corresponde a um nó distinto.",
      "(B) Permite maior drenagem de secreções em comparação com a sutura em pontos separados.",
      "(C) É realizada de forma linear ou circunferencial, permitindo um nó inicial e final.",
      "(D) É menos hemostática do que a sutura em pontos separados."
    ],
    "correctAnswer": 2,
    "explanation": "A sutura contínua (chuleio) é feita com um único fio, de forma linear ou circunferencial, com um nó no início e outro no fim. É rápida, distribui a tensão e é mais hemostática que os pontos separados.",
    "commentary": "Cada alça com nó próprio (A): descreve os pontos separados.\n\nMaior drenagem de secreções (B): os pontos separados permitem drenar retirando pontos isolados; a contínua veda mais.\n\nMenos hemostática (D): é mais hemostática.",
    "reference": "Goffi — Técnica Cirúrgica",
    "tags": [
      "técnica cirúrgica",
      "suturas"
    ]
  },
  {
    "id": "hob2025-61",
    "topography": "5.1",
    "topic": "Infertilidade",
    "module": "Ginecologia e Obstetrícia",
    "text": "O ciclo menstrual é um processo fisiológico complexo e cíclico que ocorre nas mulheres em idade reprodutiva, com o objetivo de preparar o organismo para uma possível gravidez. Assim, avalie as proposições:\n\nI. A fase folicular inicia-se no primeiro dia da menstruação e se estende até o pico do Hormônio Luteinizante (LH), momento em que ocorre a ovulação. II. Durante a fase folicular, o aumento dos níveis do Hormônio Folículo-Estimulante (FSH) estimula o recrutamento e desenvolvimento dos folículos ovarianos, que passam a produzir estradiol e inibina B. III. O folículo dominante, que se destaca durante o desenvolvimento folicular, possui uma maior quantidade de receptores de FSH e maior atividade da enzima aromatase, permitindo que ele continue seu desenvolvimento mesmo com a diminuição dos níveis de FSH.\n\nEstá CORRETO o que se afirma em:",
    "options": [
      "(A) Apenas a III.",
      "(B) Apenas a II.",
      "(C) Apenas I e III.",
      "(D) Todas estão corretas."
    ],
    "correctAnswer": 3,
    "explanation": "I: a fase folicular vai do primeiro dia da menstruação até o pico de LH, que precede a ovulação.\n\nII: o aumento do FSH no fim da fase lútea anterior e início da folicular recruta folículos, que produzem estradiol e inibina B.\n\nIII: o folículo dominante tem mais receptores de FSH e maior atividade da aromatase, o que o torna capaz de continuar crescendo quando o FSH cai (pela retroalimentação do estradiol e da inibina B), enquanto os outros entram em atresia.\n\nTodas estão corretas.",
    "commentary": "Apenas a III (A): a I e a II também são corretas.\n\nApenas a II (B): a I e a III também são corretas.\n\nApenas I e III (C): a II também é correta.",
    "reference": "Speroff — Endocrinologia Ginecológica Clínica e Infertilidade / Febrasgo — Tratado de Ginecologia",
    "tags": [
      "ginecologia",
      "ciclo menstrual",
      "fisiologia reprodutiva"
    ]
  },
  {
    "id": "hob2025-62",
    "topography": "5.1",
    "topic": "Síndrome dos ovários policísticos",
    "module": "Ginecologia e Obstetrícia",
    "text": "Maria, 28 anos, procura atendimento ginecológico queixando-se de irregularidade menstrual há seis meses e crescimento de pelos em excesso na face e no peito. Ela menciona que a menstruação, antes regular, agora ocorre a cada dois ou três meses. Ao exame físico, notam-se pelos escuros e grossos na região do queixo e na linha média do abdômen. Sobre o hirsutismo e a Síndrome dos Ovários Policísticos (SOP), é CORRETO afirmar:",
    "options": [
      "(A) O hirsutismo pode ser diagnosticado mesmo com um escore normal se houver crescimento de pelos em áreas típicas, como a face.",
      "(B) Em pacientes hispânicas, considera-se hirsutismo um escore maior ou igual a seis no índice de Ferriman Gallwey.",
      "(C) O índice de Ferriman-Gallwey considera apenas a quantidade de pelos na face para o diagnóstico de hirsutismo.",
      "(D) O hirsutismo é sempre acompanhado de irregularidade menstrual."
    ],
    "correctAnswer": 0,
    "explanation": "O índice de Ferriman-Gallwey avalia 9 áreas androgênio-dependentes (lábio superior, queixo, tórax, abdome superior e inferior, braços, coxas, dorso e lombar). Mesmo com escore total abaixo do corte, o crescimento localizado de pelos terminais em área típica (como face) com repercussão para a paciente pode ser considerado hirsutismo e merece avaliação.",
    "commentary": "Corte ≥ 6 em hispânicas (B): o corte varia por etnia; o mais usado em brasileiras é ≥ 8, e escores menores são usados em asiáticas.\n\nSó a face (C): o índice avalia nove áreas corporais.\n\nSempre com irregularidade menstrual (D): o hirsutismo idiopático ocorre com ciclos regulares.",
    "reference": "Febrasgo — Síndrome dos ovários policísticos / Endocrine Society Clinical Practice Guideline: Hirsutism (2018)",
    "tags": [
      "ginecologia",
      "hirsutismo",
      "síndrome dos ovários policísticos",
      "escala de Ferriman-Gallwey"
    ]
  },
  {
    "id": "hob2025-63",
    "topography": "5.1",
    "topic": "Endometriose",
    "module": "Ginecologia e Obstetrícia",
    "text": "A endometriose é uma condição ginecológica comum, caracterizada pela presença de tecido endometrial fora da cavidade uterina, o que pode causar dor intensa, infertilidade e outros sintomas. O diagnóstico dessa doença pode ser desafiador, exigindo uma combinação de anamnese detalhada, exame físico cuidadoso e, muitas vezes, exames complementares. Sobre o tema, é CORRETO afirmar:",
    "options": [
      "(A) O ultrassom transvaginal é o exame padrão-ouro para confirmar a endometriose.",
      "(B) Exames de imagem são sempre suficientes para o diagnóstico definitivo da endometriose.",
      "(C) A videolaparoscopia é o exame padrão-ouro para o diagnóstico da endometriose.",
      "(D) A videolaparoscopia não é considerada um exame invasivo para o diagnóstico da endometriose."
    ],
    "correctAnswer": 2,
    "explanation": "A videolaparoscopia com visualização das lesões e confirmação histológica é tradicionalmente considerada o padrão-ouro diagnóstico da endometriose. Atualmente, ultrassonografia transvaginal com preparo intestinal e ressonância por profissionais experientes permitem diagnóstico não invasivo e tratamento clínico sem cirurgia.",
    "commentary": "Ultrassom transvaginal como padrão-ouro (A): é excelente para mapeamento, mas não é o padrão-ouro histórico.\n\nImagem sempre suficiente (B): lesões superficiais peritoneais podem não ser vistas.\n\nLaparoscopia não invasiva (D): é procedimento cirúrgico, portanto invasivo.",
    "reference": "Febrasgo — Endometriose (Protocolo) / ESHRE Guideline: Endometriosis (2022)",
    "tags": [
      "ginecologia",
      "endometriose",
      "videolaparoscopia"
    ]
  },
  {
    "id": "hob2025-64",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "O sistema Breast Imaging Reporting and Data System (BI-RADS) é uma ferramenta amplamente utilizada na avaliação de imagens mamárias, permitindo a categorização de achados e a padronização da comunicação entre os profissionais de saúde. De acordo com o BI-RADS 3, é CORRETO afirmar:",
    "options": [
      "(A) Lesões BI-RADS 3 não precisam de acompanhamento, pois são consideradas benignas.",
      "(B) O acompanhamento de lesões BI-RADS 3 deve ser realizado a cada seis meses, durante dois anos.",
      "(C) As lesões BI-RADS 3 têm risco de malignidade superior a 5%.",
      "(D) Lesões BI-RADS 3 sempre requerem biópsia imediata para confirmação."
    ],
    "correctAnswer": 1,
    "explanation": "BI-RADS 3 é achado provavelmente benigno (risco de malignidade ≤ 2%). A conduta é controle por imagem em intervalo curto: em 6 meses e depois semestral ou anual, completando 2 anos de estabilidade.",
    "commentary": "Sem acompanhamento (A): o BI-RADS 3 exige controle de curto prazo.\n\nRisco > 5% (C): o risco é ≤ 2%; acima de 2% é BI-RADS 4.\n\nBiópsia imediata (D): indicada no BI-RADS 4 e 5.",
    "reference": "ACR BI-RADS Atlas, 5ª ed. / Colégio Brasileiro de Radiologia",
    "tags": [
      "mastologia",
      "BI-RADS",
      "mamografia"
    ]
  },
  {
    "id": "hob2025-65",
    "topography": "5.1",
    "topic": "Vaginose bacteriana",
    "module": "Ginecologia e Obstetrícia",
    "text": "Ana, 25 anos, comparece ao consultório ginecológico queixando-se de corrimento vaginal que começou há cerca de duas semanas. Ela relata que, inicialmente, não se incomodou com o corrimento, mas agora está preocupada, pois notou que o odor piora após o coito e durante a menstruação. Ana descreve o corrimento como branco e homogêneo, mas sem coceira ou ardor. Exame físico: a mucosa vaginal não apresenta sinais de inflamação, como eritema ou edema, o corrimento é observado como branco-acinzentado e homogêneo, e apresenta um pH vaginal elevado. Sua condição é:",
    "options": [
      "(A) Vaginose bacteriana, com corrimento branco-acinzentado e odor desagradável, sem sinais inflamatórios.",
      "(B) Vaginose bacteriana com sinais inflamatórios, indicando uma possível vaginite mista.",
      "(C) Vaginite por tricomoníase, apresentando corrimento amarelo-esverdeado e odor fétido.",
      "(D) Vaginite candidiásica, caracterizada por corrimento espesso e prurido intenso."
    ],
    "correctAnswer": 0,
    "explanation": "Corrimento branco-acinzentado, homogêneo, com odor que piora após o coito e na menstruação (liberação de aminas em meio alcalino), pH vaginal > 4,5 e sem sinais inflamatórios: vaginose bacteriana. O tratamento é metronidazol.",
    "commentary": "Vaginose com sinais inflamatórios (B): a vaginose não cursa com inflamação; por isso é \"vaginose\".\n\nTricomoníase (C): corrimento amarelo-esverdeado, bolhoso, com colpite (colo em framboesa).\n\nCandidíase (D): corrimento grumoso, prurido e pH normal (< 4,5).",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "ginecologia",
      "vaginose bacteriana",
      "corrimento vaginal"
    ]
  },
  {
    "id": "hob2025-66",
    "topography": "4.2",
    "topic": "Incontinência urinária",
    "module": "Ginecologia e Obstetrícia",
    "text": "Sobre a Incontinência Urinária aos Esforços (IUE), avalie as afirmações como verdadeiras (V) ou falsas (F):\n\nI. A IUE é exclusivamente causada por anormalidades estruturais na bexiga, sem relação com a função esfincteriana ou suporte pélvico. II. A IUE é frequentemente desencadeada por atividades que aumentam a pressão intra-abdominal, como tossir, espirrar ou pular. III. Fatores de risco significativos para o desenvolvimento de IUE incluem o parto vaginal, o número de gestações e o pe-envelhecimento tecidual.\n\nDessa forma, a alternativa CORRETA é:",
    "options": [
      "(A) F, F, V.",
      "(B) V, V, F.",
      "(C) F, V, V.",
      "(D) V, F, F."
    ],
    "correctAnswer": 2,
    "explanation": "I é falsa: a incontinência de esforço resulta de hipermobilidade uretral (perda do suporte do assoalho pélvico) e/ou deficiência esfincteriana intrínseca, não de alteração vesical.\n\nII é verdadeira: a perda ocorre com o aumento da pressão abdominal (tosse, espirro, esforço).\n\nIII é verdadeira: parto vaginal, paridade, envelhecimento, menopausa e obesidade são fatores de risco.",
    "commentary": "F, F, V (A): a II é verdadeira.\n\nV, V, F (B): a I é falsa e a III verdadeira.\n\nV, F, F (D): a I é falsa e a II e a III verdadeiras.",
    "reference": "Febrasgo — Incontinência urinária de esforço / AUA/SUFU Guideline on Stress Urinary Incontinence (2023)",
    "tags": [
      "uroginecologia",
      "incontinência urinária de esforço",
      "assoalho pélvico"
    ]
  },
  {
    "id": "hob2025-67",
    "topography": "10",
    "topic": "Infecções sexualmente transmissíveis",
    "module": "Ginecologia e Obstetrícia",
    "text": "A infecção por Chlamydia trachomatis é uma das Infecções Sexualmente Transmissíveis (ISTs) mais comuns globalmente, especialmente entre jovens e adultos sexualmente ativos. A alternativa que melhor descreve a cervicite por Chlamydia trachomatis é:",
    "options": [
      "(A) É caracterizada por secreção purulenta abundante e dor intensa ao exame pélvico.",
      "(B) É uma infecção que sempre resulta em trabalho de parto prematuro e endometrite puerperal.",
      "(C) Causa frequentemente febre alta e dor abdominal severa, necessitando de hospitalização imediata.",
      "(D) A maioria dos casos é assintomática, mas pode apresentar edema e hiperemia do colo, além de sangramento pós-coito."
    ],
    "correctAnswer": 3,
    "explanation": "A cervicite por clamídia é assintomática na maioria das mulheres. Quando há sinais, aparecem colo edemaciado, friável e hiperemiado (ectopia friável), secreção mucopurulenta e sangramento pós-coito ou intermenstrual. Por isso se recomenda rastreio em mulheres jovens sexualmente ativas.",
    "commentary": "Secreção purulenta abundante e dor intensa (A): não é o quadro habitual.\n\nSempre parto prematuro e endometrite (B): são complicações possíveis, não obrigatórias.\n\nFebre alta e hospitalização (C): descreve doença inflamatória pélvica grave, não cervicite.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "ginecologia",
      "IST",
      "clamídia",
      "cervicite"
    ]
  },
  {
    "id": "hob2025-68",
    "topography": "5.1",
    "topic": "Doença inflamatória pélvica",
    "module": "Ginecologia e Obstetrícia",
    "text": "A Doença Inflamatória Pélvica (DIP) é uma infecção do trato genital superior que pode ter consequências graves para a saúde reprodutiva da mulher, incluindo infertilidade e dor pélvica crônica. Sobre essa patologia, é CORRETO afirmar:",
    "options": [
      "(A) Mycobacterium tuberculosis é um patógeno sexualmente transmissível frequentemente envolvido na DIP.",
      "(B) A infecção por Actinomyces israelii está associada a usuárias de dispositivos intrauterinos e é uma causa comum da DIP.",
      "(C) Vaginose bacteriana pode aumentar o risco de DIP em até duas vezes, mesmo que não seja um agente etiológico direto.",
      "(D) A DIP é sempre causada por Chlamydia trachomatis e Neisseria gonorrhoeae."
    ],
    "correctAnswer": 2,
    "explanation": "A DIP é polimicrobiana: além de clamídia e gonococo, participam anaeróbios e bactérias da flora vaginal. A vaginose bacteriana se associa a maior risco de DIP (cerca do dobro), por alterar a flora e facilitar a ascensão de microrganismos.",
    "commentary": "Tuberculose sexualmente transmissível (A): a tuberculose genital é hematogênica, não sexual, e é rara.\n\nActinomyces como causa comum (B): a actinomicose pélvica associada ao DIU existe, mas é rara.\n\nSempre clamídia e gonococo (D): a DIP é polimicrobiana, e esses agentes estão presentes em parte dos casos.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022) / CDC STI Treatment Guidelines (2021)",
    "tags": [
      "ginecologia",
      "doença inflamatória pélvica",
      "vaginose bacteriana"
    ]
  },
  {
    "id": "hob2025-69",
    "topography": "5.1",
    "topic": "Sangramento uterino anormal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Os pólipos endometriais são lesões benignas que podem causar sintomas como sangramento uterino anormal. A decisão sobre a remoção desses pólipos depende da presença de sintomas e da avaliação do risco de malignidade. Uma indicação para a remoção de pólipos endometriais assintomáticos é:",
    "options": [
      "(A) Pólipo prolapsado pelo colo do útero.",
      "(B) Pólipos assintomáticos em mulher menopausada com peso normal.",
      "(C) Pólipo único em mulher com histórico de diabetes, medindo 0,8 cm.",
      "(D) Pólipo de 0,5 cm de diâmetro em mulher na pré-menopausa."
    ],
    "correctAnswer": 0,
    "explanation": "Pólipos assintomáticos são removidos quando há maior risco de malignidade (pós-menopausa, sobretudo com fatores de risco como obesidade, diabetes, uso de tamoxifeno, pólipos > 1,5 cm) ou quando são prolapsados pelo colo, pela tendência a sangrar, ulcerar e infectar.",
    "commentary": "Menopausada com peso normal (B): pela banca, sem fatores de risco adicionais não há indicação obrigatória; na prática, muitos serviços removem pólipos na pós-menopausa.\n\nPólipo de 0,8 cm em diabética (C): pequeno e sem outros dados de risco.\n\nPólipo de 0,5 cm na pré-menopausa (D): baixo risco; pode ser acompanhado.",
    "reference": "Febrasgo — Pólipos endometriais / AAGL Practice Report: Diagnosis and Management of Endometrial Polyps",
    "tags": [
      "ginecologia",
      "pólipo endometrial",
      "histeroscopia"
    ]
  },
  {
    "id": "hob2025-70",
    "topography": "5.1",
    "topic": "Prolapso genital",
    "module": "Ginecologia e Obstetrícia",
    "text": "O músculo levantador do ânus é uma estrutura essencial para a sustentação do assoalho pélvico, desempenhando um papel fundamental na continência urinária e fecal, além de contribuir para a função sexual. O que descreve corretamente as porções que compõem o músculo levantador do ânus são:",
    "options": [
      "(A) Pubococcígeo, pubovaginal e puborectal.",
      "(B) Pubococcígeo, puborretal e iliococcígeo.",
      "(C) Ileococcígeo, pubococcígeo e pubovaginal.",
      "(D) Pubococcígeo, pubovaginal e iliococcígeo."
    ],
    "correctAnswer": 1,
    "explanation": "O músculo levantador do ânus é formado por três porções: pubococcígeo (que inclui fibras pubovaginais/puboperineais), puborretal (que forma a alça em torno do reto, essencial à continência fecal) e iliococcígeo.",
    "commentary": "Sem iliococcígeo (A): falta uma das três porções, e a pubovaginal é subdivisão do pubococcígeo.\n\nSem puborretal (C): falta a porção puborretal.\n\nSem puborretal (D): idem.",
    "reference": "Netter — Atlas de Anatomia Humana / Febrasgo — Uroginecologia",
    "tags": [
      "anatomia",
      "assoalho pélvico",
      "músculo levantador do ânus"
    ]
  },
  {
    "id": "hob2025-71",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "O Trabalho de Parto Prematuro (TPP) é definido como o início de contrações uterinas regulares que resultam em dilatação do colo do útero antes da 37ª semana de gestação. Assim, avalie as proposições:\n\nI. O histórico prévio de parto prematuro é o principal fator de risco para um novo parto prematuro, aumentando em 25% a chance de recorrência, geralmente na mesma idade gestacional. II. Infecções do sistema genital e urinário, como bacteriúria assintomática, cistite e pielonefrite, estão associadas a um maior risco de trabalho de parto prematuro. III. A vaginose bacteriana foi relacionada não apenas ao parto prematuro, mas também ao abortamento espontâneo, à rotura prematura de membranas e à corioamnionite.\n\nEstá CORRETO o que se afirma em:",
    "options": [
      "(A) Apenas II e III.",
      "(B) Apenas II.",
      "(C) Apenas III.",
      "(D) Todas estão corretas."
    ],
    "correctAnswer": 3,
    "explanation": "I: o parto prematuro anterior é o principal fator de risco, com recorrência frequente e em idade gestacional semelhante.\n\nII: bacteriúria assintomática, cistite e pielonefrite associam-se a maior risco de trabalho de parto prematuro; a bacteriúria deve ser rastreada e tratada.\n\nIII: a vaginose bacteriana associa-se a parto prematuro, abortamento, rotura prematura de membranas e corioamnionite.\n\nTodas estão corretas.",
    "commentary": "Apenas II e III (A): a I também é correta.\n\nApenas II (B): a I e a III também são corretas.\n\nApenas III (C): a I e a II também são corretas.",
    "reference": "Febrasgo — Prematuridade (Protocolos Febrasgo)",
    "tags": [
      "obstetrícia",
      "prematuridade",
      "trabalho de parto prematuro"
    ]
  },
  {
    "id": "hob2025-72",
    "topography": "5.2",
    "topic": "Rotura prematura de membranas",
    "module": "Ginecologia e Obstetrícia",
    "text": "A conduta correta na avaliação de uma gestante com ruptura prematura de membranas em idade gestacional a termo (≥ 37 semanas) é:",
    "options": [
      "(A) Induzir o parto imediatamente, utilizando misoprostol ou ocitocina, devido ao aumento do risco de infecção se a gestante permanecer sob vigilância.",
      "(B) Fazer a indução do parto apenas se a gestante apresentar febre ou sinais de infecção.",
      "(C) Prescrever antibióticos imediatamente, independentemente da presença de sinais de infecção ou da vitalidade fetal.",
      "(D) Realizar apenas o acompanhamento clínico, sem intervenção, já que a maioria das gestações a termo evolui para trabalho de parto espontâneo nas primeiras 48 horas."
    ],
    "correctAnswer": 0,
    "explanation": "Na rotura prematura de membranas a termo, a indução do parto (com ocitocina ou, com colo desfavorável, misoprostol) reduz corioamnionite, endometrite e internação neonatal, em comparação com a conduta expectante.",
    "commentary": "Induzir só com febre (B): esperar sinais de infecção aumenta morbidade.\n\nAntibiótico para todas (C): a profilaxia é indicada para estreptococo do grupo B positivo ou desconhecido com fatores de risco, não para todas.\n\nApenas expectante (D): a conduta expectante por até 24 horas é aceita em alguns protocolos, mas a indução ativa é a mais recomendada.",
    "reference": "Febrasgo — Rotura prematura das membranas ovulares / ACOG Practice Bulletin 217 (2020)",
    "tags": [
      "obstetrícia",
      "rotura prematura de membranas",
      "indução do parto"
    ]
  },
  {
    "id": "hob2025-73",
    "topography": "5.2",
    "topic": "Hemorragia pós-parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "A Hemorragia Pós-Parto (HPP) é uma das principais causas de morbidade e mortalidade materna em todo o mundo. A prevenção da HPP deve ser iniciada durante o pré-natal e se estender ao parto, através de uma série de intervenções que visam identificar fatores de risco e implementar medidas preventivas eficazes. É essencial na prevenção da Hemorragia Pós-Parto durante o terceiro período do trabalho de parto:",
    "options": [
      "(A) Clampeamento tardio do cordão umbilical apenas em partos normais.",
      "(B) Suspensão de medicações anticoagulantes durante a fase de expulsão.",
      "(C) Uso universal de ocitocina 10 UI intramuscular após o nascimento.",
      "(D) Massagem uterina somente após a saída da placenta."
    ],
    "correctAnswer": 2,
    "explanation": "A medida mais eficaz de prevenção da hemorragia pós-parto é a ocitocina profilática universal: 10 UI intramuscular logo após o nascimento, em todos os partos, como parte do manejo ativo do terceiro período.",
    "commentary": "Clampeamento tardio só no parto normal (A): o clampeamento tardio traz benefícios neonatais, mas não previne hemorragia materna.\n\nSuspender anticoagulante no expulsivo (B): o manejo da anticoagulação é planejado antes do parto e não é medida do terceiro período.\n\nMassagem só após a placenta (D): a massagem uterina sustentada não é recomendada de rotina como prevenção quando se usa ocitocina; a vigilância do tônus é que se faz.",
    "reference": "OPAS — Recomendações assistenciais para prevenção, diagnóstico e tratamento da hemorragia obstétrica (2018) / OMS (2018)",
    "tags": [
      "obstetrícia",
      "hemorragia pós-parto",
      "ocitocina"
    ]
  },
  {
    "id": "hob2025-74",
    "topography": "5.2",
    "topic": "Assistência ao parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "A rotura uterina é uma complicação obstétrica rara, mas potencialmente fatal, que ocorre principalmente em mulheres com cesárea anterior, especialmente durante o trabalho de parto. O sinal ou sintoma que indica uma possível rotura uterina em uma gestante em trabalho de parto é:",
    "options": [
      "(A) Presença de contrações regulares e dor abdominal controlável.",
      "(B) Distensão do segmento uterino e palpação do ligamento redondo retesado (sinal de Bandl-Frommel).",
      "(C) Sangramento vaginal visível e dor abdominal leve.",
      "(D) Aumento da frequência cardíaca materna sem alteração da pressão arterial."
    ],
    "correctAnswer": 1,
    "explanation": "A iminência de rotura uterina manifesta-se por contrações intensas e dolorosas, distensão do segmento inferior com anel de Bandl (depressão entre o corpo e o segmento) e ligamentos redondos retesados e palpáveis (sinal de Frommel): é a síndrome de Bandl-Frommel. Exige cesárea imediata.",
    "commentary": "Contrações regulares e dor controlável (A): é trabalho de parto normal.\n\nSangramento e dor leve (C): a rotura cursa com dor intensa, choque e perda da apresentação, e o sangramento vaginal pode ser discreto.\n\nTaquicardia isolada (D): é inespecífica.",
    "reference": "Rezende — Obstetrícia Fundamental / Febrasgo",
    "tags": [
      "obstetrícia",
      "rotura uterina",
      "síndrome de Bandl-Frommel"
    ]
  },
  {
    "id": "hob2025-75",
    "topography": "10",
    "topic": "Sífilis",
    "module": "Ginecologia e Obstetrícia",
    "text": "A sífilis é uma Infecção Sexualmente Transmissível causada pela bactéria Treponema pallidum, que se apresenta em diferentes estágios, cada um com características clínicas específicas. É característica da sífilis primária:",
    "options": [
      "(A) Sintomas que desaparecem após seis meses sem tratamento.",
      "(B) Linfadenopatia supurativa e dolorosa.",
      "(C) Úlcera única, indolor, endurecida, com bordas regulares e de fundo limpo.",
      "(D) Presença de erupção maculopapular eritematosa em tronco e membros."
    ],
    "correctAnswer": 2,
    "explanation": "A sífilis primária (cancro duro) é uma úlcera geralmente única, indolor, de bordas endurecidas e elevadas e fundo limpo, que aparece em 10 a 90 dias (média de 3 semanas) após a exposição e regride espontaneamente em 3 a 8 semanas, com linfadenopatia regional indolor.",
    "commentary": "Sintomas que desaparecem em 6 meses (A): o cancro regride em 3–8 semanas.\n\nLinfadenopatia supurativa e dolorosa (B): é típica do cancro mole ou do linfogranuloma venéreo; na sífilis a adenopatia é indolor e não supura.\n\nExantema maculopapular (D): é manifestação da sífilis secundária.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "ginecologia",
      "IST",
      "sífilis",
      "úlceras genitais"
    ]
  },
  {
    "id": "hob2025-76",
    "topography": "5.2",
    "topic": "Eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "A eclâmpsia é uma das complicações mais graves da hipertensão gestacional e da pré-eclâmpsia, caracterizando-se por convulsões tônico-clônicas generalizadas que ocorrem em gestantes e puérperas. Dessa forma, avalie as seguintes afirmações como verdadeiras (V) ou falsas (F).\n\nI. A eclâmpsia só pode ser diagnosticada durante o trabalho de parto, não havendo casos que ocorram antes ou após o parto. II. Convulsões focais são a apresentação mais comum da eclâmpsia, e casos de convulsões tônico-clônicas generalizadas não são típicos. III. A eclâmpsia pode surgir mesmo antes do diagnóstico de pré-eclâmpsia e deve ser considerada em qualquer crise convulsiva na gestação na ausência de outras causas.\n\nAssim, a alternativa CORRETA é:",
    "options": [
      "(A) V, V, F.",
      "(B) F, F, F.",
      "(C) V, F, V.",
      "(D) F, F, V."
    ],
    "correctAnswer": 3,
    "explanation": "I é falsa: a eclâmpsia ocorre antes, durante ou após o parto (até semanas no puerpério).\n\nII é falsa: a apresentação típica é a convulsão tônico-clônica generalizada.\n\nIII é verdadeira: a eclâmpsia pode ser a primeira manifestação, sem diagnóstico prévio de pré-eclâmpsia, e deve ser suposta em toda convulsão na gestação ou puerpério sem outra causa.",
    "commentary": "V, V, F (A): a I e a II são falsas, e a III verdadeira.\n\nF, F, F (B): a III é verdadeira.\n\nV, F, V (C): a I é falsa.",
    "reference": "Febrasgo — Pré-eclâmpsia (Protocolo, 2023) / ISSHP (2021)",
    "tags": [
      "obstetrícia",
      "eclâmpsia",
      "pré-eclâmpsia"
    ]
  },
  {
    "id": "hob2025-77",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "A toxoplasmose é uma infecção causada pelo parasita toxoplasma gondii, que pode ter consequências sérias durante a gestação, principalmente quando a infecção materna ocorre de forma aguda ou recente. A conduta terapêutica em casos de toxoplasmose materna aguda durante a gestação é:",
    "options": [
      "(A) A espiramicina é utilizada para tratamento fetal, pois ultrapassa a barreira placentária.",
      "(B) Utilizar espiramicina como tratamento materno e iniciar o esquema tríplice somente após as 16 ou 18 semanas de gestação se a infecção fetal for confirmada.",
      "(C) Administrar espiramicina em dose de 3 g/dia via oral para profilaxia fetal, independentemente da idade gestacional.",
      "(D) Iniciar tratamento com sulfadiazina, pirimetamina e ácido folínico imediatamente após a confirmação da infecção."
    ],
    "correctAnswer": 1,
    "explanation": "Na toxoplasmose aguda materna, inicia-se espiramicina para reduzir a transmissão vertical. Se a infecção fetal for confirmada (PCR no líquido amniótico, a partir de 16–18 semanas) ou se a infecção ocorrer no fim da gestação, troca-se pelo esquema tríplice (sulfadiazina, pirimetamina e ácido folínico), evitado no primeiro trimestre pela teratogenicidade da pirimetamina.",
    "commentary": "Espiramicina trata o feto (A): a espiramicina atravessa pouco a placenta; atua na prevenção da transmissão.\n\nEspiramicina 3 g/dia em qualquer idade gestacional (C): a conduta muda conforme a idade gestacional e a confirmação de infecção fetal.\n\nEsquema tríplice imediato (D): no primeiro trimestre a pirimetamina é contraindicada, e o tríplice é para infecção fetal confirmada ou após cerca de 18 semanas.",
    "reference": "Ministério da Saúde — Protocolo de Notificação e Investigação: Toxoplasmose Gestacional e Congênita (2018) / Febrasgo",
    "tags": [
      "obstetrícia",
      "toxoplasmose gestacional",
      "infecções congênitas"
    ]
  },
  {
    "id": "hob2025-78",
    "topography": "5.2",
    "topic": "Diabetes gestacional",
    "module": "Ginecologia e Obstetrícia",
    "text": "Durante a gestação, o manejo do Diabetes Mellitus (DM) é crucial para a saúde materna e fetal. A insulina é reconhecida como a terapia farmacológica de primeira escolha, independentemente do tipo de diabetes que a gestante apresenta, seja diabetes tipo 1, tipo 2 ou Diabetes Mellitus Gestacional (DMG). A terapia farmacológica com insulina deve ser iniciada em uma gestante com DMG:",
    "options": [
      "(A) Quando mais de 30% das glicemias estiverem fora do alvo, ou quando houver indicação de hiperinsulinemia fetal com circunferência abdominal fetal > 75º percentil.",
      "(B) Quando a paciente estiver seguindo um tratamento não farmacológico e não apresentar nenhuma alteração nas glicemias.",
      "(C) Quando a paciente apresenta evidências de hiperinsulinemia fetal, como peso fetal estimado no percentil 80.",
      "(D) Quando menos de 30% das glicemias estiverem fora do alvo estabelecido."
    ],
    "correctAnswer": 0,
    "explanation": "No diabetes gestacional, a insulina é indicada quando, após 1–2 semanas de dieta e atividade física, mais de 30% das glicemias estão fora do alvo, ou quando há sinais de hiperinsulinemia fetal (circunferência abdominal fetal acima do percentil 75 no ultrassom).",
    "commentary": "Sem alteração das glicemias (B): não há indicação de insulina com boa resposta à dieta.\n\nPeso fetal no percentil 80 (C): o critério usado é a circunferência abdominal fetal ≥ percentil 75, não o peso fetal estimado.\n\nMenos de 30% fora do alvo (D): é a situação em que se mantém o tratamento não farmacológico.",
    "reference": "Febrasgo/OPAS/MS/SBD — Tratamento do diabetes mellitus gestacional no Brasil (2019)",
    "tags": [
      "obstetrícia",
      "diabetes mellitus gestacional",
      "insulina"
    ]
  },
  {
    "id": "hob2025-79",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "De acordo com as diretrizes do Ministério da Saúde e outros protocolos, é recomendado que gestações de risco habitual sejam acompanhadas antes de considerar a indução do parto:",
    "options": [
      "(A) Até a 40ª semana de gestação, com indução imediata se não houver trabalho de parto espontâneo.",
      "(B) Até a 41ª semana de gestação, com indução se não houver trabalho de parto espontâneo.",
      "(C) Até a 42ª semana de gestação, aguardando o trabalho de parto espontâneo.",
      "(D) Até a 43ª semana de gestação, com monitoramento semanal da vitalidade fetal."
    ],
    "correctAnswer": 1,
    "explanation": "Em gestações de risco habitual, recomenda-se oferecer a indução do parto a partir de 41 semanas (até 41 semanas e 6 dias), pela redução de mortalidade perinatal e cesárea em relação à conduta expectante até 42 semanas.",
    "commentary": "Indução imediata com 40 semanas (A): não é recomendação de rotina.\n\nAguardar até 42 semanas (C): aumenta o risco perinatal.\n\nAté 43 semanas (D): gestação prolongada além de 42 semanas tem risco elevado.",
    "reference": "Ministério da Saúde — Diretrizes Nacionais de Assistência ao Parto Normal (2017) / Febrasgo",
    "tags": [
      "obstetrícia",
      "gestação prolongada",
      "indução do parto"
    ]
  },
  {
    "id": "hob2025-80",
    "topography": "5.2",
    "topic": "Abortamento",
    "module": "Ginecologia e Obstetrícia",
    "text": "O abortamento é um evento que afeta muitas gestantes e pode ser classificado de diversas maneiras, sendo fundamental compreender essas definições para direcionar as condutas clínicas adequadas. Sobre o abortamento, é CORRETO afirmar:",
    "options": [
      "(A) As espículas ósseas do feto aparecem apenas antes da 12ª semana de gestação.",
      "(B) A definição clássica de abortamento habitual é de três ou mais perdas gestacionais antes de 20 semanas de gestação.",
      "(C) O abortamento espontâneo é aquele que ocorre sem intervenção externa e não pode ser causado por condições maternas.",
      "(D) O abortamento tardio é mais frequentemente causado por anomalias cromossômicas do que o abortamento precoce."
    ],
    "correctAnswer": 1,
    "explanation": "O abortamento habitual (de repetição) é classicamente definido como três ou mais perdas gestacionais consecutivas antes de 20–22 semanas. Diretrizes mais recentes (ASRM, ESHRE) já iniciam a investigação após duas perdas.",
    "commentary": "Espículas ósseas só antes de 12 semanas (A): a ossificação fetal ocorre após o primeiro trimestre; espículas ósseas na cavidade são achado de abortamento tardio.\n\nEspontâneo não causado por condições maternas (C): condições maternas (endócrinas, anatômicas, trombofilias, infecções) podem causá-lo.\n\nAbortamento tardio mais por cromossomopatia (D): as alterações cromossômicas predominam nas perdas precoces; as tardias associam-se mais a causas anatômicas, infecciosas e insuficiência cervical.",
    "reference": "Febrasgo — Abortamento de repetição / ESHRE Guideline: Recurrent Pregnancy Loss (2022)",
    "tags": [
      "obstetrícia",
      "abortamento",
      "abortamento de repetição"
    ]
  },
  {
    "id": "hob2025-81",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Os Sistemas de Informação em Saúde são parte da estrutura dos Sistemas de Saúde e têm como propósito geral facilitar a formulação e avaliação das políticas, planos e programas de saúde. Assim, avalie as proposições:\n\nI. O Sistema Nacional de Agravos de Notificação (SINAN) é a principal fonte de dados para a vigilância epidemiológica. II. O Sistema de Informações sobre Mortalidade (SIM) não permite a construção de indicadores de saúde, pois essa construção é elaborada através do Sistema Nacional de Vigilância Epidemiológica (SNVE). III. O Sistema de Informações sobre Nascidos Vivos (SINASC) fornece dados importantes para a avaliação de riscos à saúde materno-infantil.\n\nEstá CORRETO o que se afirma em:",
    "options": [
      "(A) Apenas II.",
      "(B) Apenas II e III.",
      "(C) Apenas III.",
      "(D) Apenas I e III."
    ],
    "correctAnswer": 3,
    "explanation": "I: o SINAN, alimentado pela notificação compulsória de doenças e agravos, é a principal fonte de dados da vigilância epidemiológica.\n\nIII: o SINASC, a partir da Declaração de Nascido Vivo, fornece dados para avaliar riscos materno-infantis (peso ao nascer, prematuridade, pré-natal, tipo de parto).\n\nII é falsa: o SIM permite calcular vários indicadores (mortalidade geral, infantil, materna, por causa).",
    "commentary": "Apenas II (A): a II é falsa.\n\nApenas II e III (B): a II é falsa.\n\nApenas III (C): a I também é correta.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde / RIPSA — Indicadores Básicos para a Saúde no Brasil",
    "tags": [
      "epidemiologia",
      "sistemas de informação em saúde",
      "SINAN",
      "SIM",
      "SINASC"
    ]
  },
  {
    "id": "hob2025-82",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "A conceituação CORRETA do índice de envelhecimento é:",
    "options": [
      "(A) Número de pessoas de 65 e mais anos de idade, para cada 1000 pessoas menores de 15 anos de idade, na população residente em determinado espaço geográfico, no ano considerado.",
      "(B) Número de pessoas de 60 e mais anos de idade, para cada 100 pessoas menores de 15 anos de idade, na população residente em determinado espaço geográfico, no ano considerado.",
      "(C) Número de pessoas de 60 e mais anos de idade, para cada 1000 pessoas menores de 15 anos de idade, na população residente em determinado espaço geográfico, no ano considerado.",
      "(D) Número de pessoas de 65 e mais anos de idade, para cada 100 pessoas menores de 15 anos de idade, na população residente em determinado espaço geográfico, no ano considerado."
    ],
    "correctAnswer": 1,
    "explanation": "Pela RIPSA, o índice de envelhecimento é o número de pessoas de 60 anos ou mais para cada 100 pessoas menores de 15 anos, na população residente em determinado espaço geográfico e ano.",
    "commentary": "65 anos por 1.000 (A): idade e base incorretas.\n\n60 anos por 1.000 (C): a base é 100.\n\n65 anos por 100 (D): a RIPSA usa 60 anos (alguns organismos internacionais usam 65).",
    "reference": "RIPSA — Indicadores Básicos para a Saúde no Brasil: conceitos e aplicações (2008)",
    "tags": [
      "epidemiologia",
      "indicadores demográficos",
      "índice de envelhecimento"
    ]
  },
  {
    "id": "hob2025-83",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "A definição CORRETA de “imunogenicidade” no contexto da epidemiologia é:",
    "options": [
      "(A) Imunogenicidade é a capacidade do agente de penetrar, se desenvolver e/ou se multiplicar em um hospedeiro.",
      "(B) Imunogenicidade é a capacidade do agente de produzir sintomas e sinais (doença).",
      "(C) Imunogenicidade é a capacidade do agente de produzir efeitos graves ou fatais.",
      "(D) Imunogenicidade é a capacidade do agente de, após a infecção, induzir a imunidade no hospedeiro."
    ],
    "correctAnswer": 3,
    "explanation": "Imunogenicidade é a capacidade do agente de induzir resposta imune (imunidade) no hospedeiro após a infecção.",
    "commentary": "Penetrar e multiplicar-se (A): é a infectividade.\n\nProduzir doença (B): é a patogenicidade.\n\nProduzir efeitos graves ou fatais (C): é a virulência.",
    "reference": "Rouquayrol & Gurgel — Epidemiologia & Saúde",
    "tags": [
      "epidemiologia",
      "características dos agentes",
      "imunogenicidade"
    ]
  },
  {
    "id": "hob2025-84",
    "topography": "15",
    "topic": "Ética médica",
    "module": "Saúde Coletiva",
    "text": "Adolescente, 15 anos, comparece à Unidade Básica de Saúde, desacompanhada, procurando atendimento médico. Durante a consulta, relata interesse em iniciar uso de anticoncepcional oral, pois já tinha uma vida sexual ativa. O médico questiona o uso de preservativos e orienta a paciente, que refere utilizar proteção em todas as suas relações. Ao final da consulta, ele solicita que ela compareça novamente à Unidade acompanhada por um responsável, e que só assim poderá prescrever o anticoncepcional. Dessa forma, é CORRETO afirmar que:",
    "options": [
      "(A) O médico não agiu adequadamente, pois, apesar da adolescente ser menor de idade, ela é completamente capaz de tomar decisões sem necessidade da autorização dos responsáveis, principalmente no que tange sua vida sexual e seu cuidado à saúde.",
      "(B) O médico não agiu de forma correta, pois este deveria ter prescrito imediatamente o anticoncepcional e depois solicitar uma consulta com os responsáveis para comunicá-los sobre o caso e decisões tomadas.",
      "(C) O médico agiu de maneira coerente, pois de acordo com o Código de Ética médica, é necessário que haja pelo menos um responsável durante a consulta e a tomada de decisão em caso de menores de idade, especialmente em casos de conduta relacionada à vida sexual.",
      "(D) O médico agiu corretamente, pois a adolescente é incapaz de tomar decisões legais, e somente na presença dos pais/responsáveis ele poderia prescrever uma pílula anticoncepcional."
    ],
    "correctAnswer": 0,
    "explanation": "O adolescente tem direito a atendimento com privacidade e sigilo, inclusive desacompanhado, e a orientação e prescrição de métodos contraceptivos quando demonstra capacidade de compreensão. O sigilo só é quebrado diante de risco à vida ou à saúde. Condicionar a prescrição à presença dos pais é inadequado.\n\nA alternativa exagera ao dizer \"completamente capaz\", mas é a que corresponde às normas.",
    "commentary": "Prescrever e depois chamar os responsáveis para comunicá-los (B): violaria o sigilo sem justificativa.\n\nCódigo de Ética exige responsável (C): o Código de Ética Médica veda revelar segredo de paciente menor capaz de avaliar seu problema.\n\nIncapaz de decidir (D): contraria o ECA e as orientações do Ministério da Saúde.",
    "reference": "Código de Ética Médica (Resolução CFM nº 2.217/2018, art. 74) / Ministério da Saúde — Proteger e cuidar da saúde de adolescentes na atenção básica / Estatuto da Criança e do Adolescente",
    "tags": [
      "ética médica",
      "hebiatria",
      "sigilo médico",
      "anticoncepção"
    ]
  },
  {
    "id": "hob2025-85",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Saúde Coletiva",
    "text": "Um trabalhador de uma indústria de baterias apresenta sintomas de intoxicação por chumbo. A primeira ação que deve ser tomada pela equipe de saúde é:",
    "options": [
      "(A) Tratar o trabalhador e não realizar nenhuma notificação.",
      "(B) Encaminhar o trabalhador para um especialista sem realizar a notificação.",
      "(C) Realizar a notificação do caso no Sistema de Informações de Agravos Notificáveis (SINAN).",
      "(D) Apenas informar o empregador sobre a situação para que este tome as medidas necessárias."
    ],
    "correctAnswer": 2,
    "explanation": "Intoxicação exógena, incluindo a por chumbo relacionada ao trabalho, é agravo de notificação compulsória no SINAN. Além do tratamento, a notificação desencadeia a vigilância em saúde do trabalhador e a investigação do ambiente de trabalho (outros expostos).",
    "commentary": "Tratar sem notificar (A): a notificação é obrigatória.\n\nEncaminhar sem notificar (B): idem.\n\nApenas informar o empregador (D): não substitui a notificação nem a ação da vigilância.",
    "reference": "Ministério da Saúde — Portaria de Consolidação nº 4/2017 (Lista Nacional de Notificação Compulsória) / Política Nacional de Saúde do Trabalhador",
    "tags": [
      "saúde do trabalhador",
      "intoxicação por chumbo",
      "notificação compulsória"
    ]
  },
  {
    "id": "hob2025-86",
    "topography": "15",
    "topic": "Imunização",
    "module": "Saúde Coletiva",
    "text": "No período da República Velha, o Brasil enfrentou surtos de doenças infecciosas devido às condições precárias de higiene e saneamento. Dessa forma, avalie as afirmações como verdadeiras (V) ou falsas (F).\n\nI. A nomeação de Oswaldo Cruz como Diretor Geral de Saúde Pública em 1903 foi uma resposta direta à Revolta da Vacina. II. A campanha de vacinação compulsória contra a Varíola em 1904 foi bem recebida pela população, sem resistência significativa. III. O modelo sanitarista-campanhista centrava suas ações em vigilância sanitária, notificação de doenças, vacinação obrigatória, saneamento e higiene urbana.\n\nAssim, a alternativa CORRETA é:",
    "options": [
      "(A) F, F, F.",
      "(B) V, V, V.",
      "(C) V, F, F.",
      "(D) F, F, V."
    ],
    "correctAnswer": 3,
    "explanation": "I é falsa: Oswaldo Cruz foi nomeado em 1903, antes da Revolta da Vacina (1904), que foi reação à vacinação obrigatória que ele conduziu.\n\nII é falsa: a vacinação compulsória contra a varíola provocou forte resistência popular (Revolta da Vacina).\n\nIII é verdadeira: o modelo sanitarista-campanhista usava campanhas, notificação, vacinação obrigatória, polícia sanitária, saneamento e higiene urbana.",
    "commentary": "F, F, F (A): a III é verdadeira.\n\nV, V, V (B): a I e a II são falsas.\n\nV, F, F (C): a I é falsa e a III verdadeira.",
    "reference": "Paim JS — O que é o SUS / Bertolli Filho — História da saúde pública no Brasil",
    "tags": [
      "saúde coletiva",
      "história da saúde pública",
      "revolta da vacina"
    ]
  },
  {
    "id": "hob2025-87",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "O que melhor define a razão de dependência é:",
    "options": [
      "(A) A razão entre o número de indivíduos de 15 a 65 anos mais o número de indivíduos acima de 65 e o número de indivíduos de 0 a 15 anos.",
      "(B) A razão entre o número de indivíduos de 0 a 15 anos mais o número de indivíduos acima de 65 anos e o número de indivíduos de 15 a 65 anos.",
      "(C) A razão entre o número de indivíduos de 0 a 15 anos e o número de indivíduos de 15 a 65 anos.",
      "(D) A razão entre o número de indivíduos acima de 65 anos e o número de indivíduos de 15 a 65 anos."
    ],
    "correctAnswer": 1,
    "explanation": "A razão de dependência relaciona a população economicamente dependente (menores de 15 anos mais idosos de 65 anos ou mais) com a população potencialmente ativa (15 a 64 anos), geralmente por 100.",
    "commentary": "Ativos mais idosos sobre jovens (A): inverte o numerador e o denominador.\n\nSó jovens sobre ativos (C): é a razão de dependência jovem, parcial.\n\nSó idosos sobre ativos (D): é a razão de dependência de idosos, parcial.",
    "reference": "RIPSA — Indicadores Básicos para a Saúde no Brasil (2008)",
    "tags": [
      "epidemiologia",
      "indicadores demográficos",
      "razão de dependência"
    ]
  },
  {
    "id": "hob2025-88",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "A definição CORRETA de “Coeficiente de Prevalência” em epidemiologia é:",
    "options": [
      "(A) Coeficiente de Prevalência é o número total de casos de uma doença, existentes num determinado local e período.",
      "(B) Coeficiente de Prevalência é a capacidade do agente de produzir sintomas e sinais (doença).",
      "(C) Coeficiente de Prevalência é a relação entre o número de casos de um evento e uma determinada população.",
      "(D) Coeficiente de Prevalência é a capacidade do agente de penetrar, se desenvolver e/ou se multiplicar em um hospedeiro."
    ],
    "correctAnswer": 2,
    "explanation": "Coeficiente (taxa) de prevalência é a razão entre o número de casos existentes de uma doença (novos e antigos) e a população no mesmo local e período, geralmente multiplicada por uma base (100, 1.000, 100.000).",
    "commentary": "Número total de casos (A): é a prevalência em número absoluto, não o coeficiente, que exige o denominador populacional.\n\nCapacidade de produzir doença (B): é a patogenicidade.\n\nCapacidade de penetrar e multiplicar-se (D): é a infectividade.",
    "reference": "Rouquayrol & Gurgel — Epidemiologia & Saúde",
    "tags": [
      "epidemiologia",
      "prevalência",
      "indicadores de saúde"
    ]
  },
  {
    "id": "hob2025-89",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Paciente, 45 anos, residente da área rural, apresenta sintomas de hipertensão e diabetes não controlados. Ele procura atendimento na Unidade Básica de Saúde (UBS) mais próxima. A abordagem correta para o tratamento inicial deste paciente no contexto da Atenção Primária à Saúde (APS) do SUS é:",
    "options": [
      "(A) Solicitar que o paciente procure atendimento especializado em um hospital universitário.",
      "(B) Encaminhar o paciente imediatamente para um hospital de alta complexidade, pois ele provavelmente apresenta lesão de órgãos-alvo.",
      "(C) Realizar exames de rotina e iniciar o tratamento com medicamentos, além de orientações sobre mudanças no estilo de vida.",
      "(D) Encaminhar o paciente para uma Unidade de Pronto Atendimento (UPA 24h) para tratamento imediato, pois os sintomas devem ser tratados."
    ],
    "correctAnswer": 2,
    "explanation": "Hipertensão e diabetes não controlados, sem sinais de urgência descritos, são condições que a atenção primária deve resolver: avaliação clínica, exames de rotina (função renal, perfil lipídico, HbA1c, ECG), início ou ajuste do tratamento medicamentoso e orientações de estilo de vida, com seguimento longitudinal.",
    "commentary": "Hospital universitário (A): a atenção primária é a porta de entrada e resolve a maioria desses casos.\n\nHospital de alta complexidade (B): não há sinais de lesão aguda de órgão-alvo.\n\nUPA para tratamento imediato (D): não há urgência descrita.",
    "reference": "Ministério da Saúde — Cadernos de Atenção Básica nº 36 (Diabetes) e nº 37 (Hipertensão), 2013",
    "tags": [
      "atenção primária",
      "hipertensão arterial",
      "diabetes mellitus"
    ]
  },
  {
    "id": "hob2025-90",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Um estudo foi realizado para avaliar a eficácia de uma nova vacina contra a gripe em uma população de idosos. Os participantes foram divididos aleatoriamente em dois grupos: um recebeu a vacina e o outro recebeu um placebo. Após um ano, a incidência de gripe foi comparada entre os dois grupos. O tipo de estudo epidemiológico utilizado foi:",
    "options": [
      "(A) Estudo caso-controle.",
      "(B) Ensaio clínico randomizado.",
      "(C) Estudo de coorte.",
      "(D) Estudo transversal."
    ],
    "correctAnswer": 1,
    "explanation": "Distribuição aleatória dos participantes entre intervenção (vacina) e controle (placebo), com seguimento para comparar a incidência do desfecho: ensaio clínico randomizado, estudo experimental com o maior nível de evidência para avaliar eficácia.",
    "commentary": "Caso-controle (A): parte do desfecho e investiga exposições passadas.\n\nCoorte (C): é observacional; o pesquisador não aloca a exposição.\n\nTransversal (D): mede exposição e desfecho no mesmo momento.",
    "reference": "Medronho — Epidemiologia / Fletcher — Epidemiologia Clínica",
    "tags": [
      "epidemiologia",
      "desenhos de estudo",
      "ensaio clínico randomizado"
    ]
  },
  {
    "id": "hob2025-91",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "A Ecologia dos Sistemas de Saúde, um estudo conduzido por White e colaboradores em 1961 e repetido por Green e colaboradores em 2001, é um dos artigos mais citados na área da Atenção Primária à Saúde (APS). Assim, avalie as proposições:\n\nI. Entre 1.000 pessoas ao longo de um mês, aproximadamente 250 procuram ajuda formal na APS. II. Menos de uma pessoa, em média, necessita de um hospital-escola. III. A maioria das pessoas que procuram ajuda formal na APS são internadas em hospitais regionais.\n\nEstá CORRETO o que se afirma em:",
    "options": [
      "(A) Apenas I e II.",
      "(B) Apenas II.",
      "(C) Apenas III.",
      "(D) Apenas II e III."
    ],
    "correctAnswer": 0,
    "explanation": "O estudo de White (1961), refeito por Green (2001), mostrou que, a cada 1.000 pessoas num mês, cerca de 800 têm sintomas, aproximadamente 250 consultam um médico (a maioria na atenção primária), cerca de 9 são hospitalizadas e menos de 1 vai a um hospital universitário. Mostra que a maior parte do cuidado ocorre fora dos hospitais.",
    "commentary": "Apenas II (B): a I também é correta.\n\nApenas III (C): a III é falsa; poucas pessoas são internadas.\n\nApenas II e III (D): a III é falsa.",
    "reference": "Green LA et al. The ecology of medical care revisited. N Engl J Med 2001 / White KL et al. N Engl J Med 1961",
    "tags": [
      "atenção primária",
      "ecologia dos cuidados de saúde"
    ]
  },
  {
    "id": "hob2025-92",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "O nível de prevenção caracterizado por ações que evitam práticas involuntariamente incorretas, como o Burnout em médicos, é:",
    "options": [
      "(A) Prevenção Primordial.",
      "(B) Prevenção Secundária.",
      "(C) Prevenção Terciária.",
      "(D) Prevenção Quinquenária."
    ],
    "correctAnswer": 3,
    "explanation": "A prevenção quinquenária (proposta mais recente) é voltada ao cuidado com o próprio profissional de saúde: prevenir o adoecimento do cuidador (burnout, sofrimento moral) para evitar erros e danos involuntários ao paciente.",
    "commentary": "Primordial (A): evita a instalação de fatores de risco na população.\n\nSecundária (B): diagnóstico precoce e tratamento.\n\nTerciária (C): reabilitação e redução de sequelas.",
    "reference": "Jamoulle M — Prevenção quaternária e quinquenária / Sociedade Brasileira de Medicina de Família e Comunidade",
    "tags": [
      "medicina preventiva",
      "níveis de prevenção",
      "prevenção quinquenária",
      "burnout"
    ]
  },
  {
    "id": "hob2025-93",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "O modelo utilizado para representar a prevalência de uma doença é:",
    "options": [
      "(A) Modelo unicausal.",
      "(B) Modelo da dupla ecológica.",
      "(C) Modelo da tríade ecológica.",
      "(D) Modelo sistêmico."
    ],
    "correctAnswer": 3,
    "explanation": "Segundo a banca, o modelo sistêmico, que considera múltiplos fatores inter-relacionados (biológicos, sociais, ambientais, culturais), é o que melhor representa a distribuição e a prevalência das doenças numa população.",
    "commentary": "Unicausal (A): explica a doença por um único agente; limitado.\n\nDupla ecológica (B): não é modelo epidemiológico consagrado.\n\nTríade ecológica (C): agente, hospedeiro e ambiente; útil para doenças infecciosas, mas menos abrangente que o sistêmico.",
    "reference": "Rouquayrol & Gurgel — Epidemiologia & Saúde",
    "tags": [
      "epidemiologia",
      "modelos de causalidade"
    ]
  },
  {
    "id": "hob2025-94",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "O que melhor descreve um surto em epidemiologia é:",
    "options": [
      "(A) Uma doença que apresenta um aumento significativo do número de casos e se espalha rapidamente entre comunidades, países e continentes.",
      "(B) Um aumento inesperado no número de casos de uma doença em uma área específica durante um período de tempo definido.",
      "(C) Uma doença constantemente presente em uma região específica e que eleva expressivamente o número de casos em um período determinado do ano.",
      "(D) Uma doença que afeta uma grande parcela da população mundial, atravessando fronteiras e culturas."
    ],
    "correctAnswer": 1,
    "explanation": "Surto é o aumento inesperado do número de casos de uma doença, acima do esperado, restrito a uma área geográfica delimitada (bairro, escola, instituição) num período definido, em geral com casos relacionados entre si.",
    "commentary": "Disseminação entre países e continentes (A): descreve pandemia.\n\nDoença constante com aumento sazonal (C): é endemia com variação sazonal.\n\nGrande parcela da população mundial (D): também descreve pandemia.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde / Rouquayrol & Gurgel — Epidemiologia & Saúde",
    "tags": [
      "epidemiologia",
      "surto",
      "epidemia"
    ]
  },
  {
    "id": "hob2025-95",
    "topography": "10",
    "topic": "Zika",
    "module": "Saúde Coletiva",
    "text": "Gestante, 11 semanas, procura a UBS referindo quadro de febre baixa, erupção cutânea pruriginosa e conjuntivite não purulenta. A arbovirose mais provável e a principal preocupação associada é:",
    "options": [
      "(A) Febre amarela; risco de insuficiência hepática.",
      "(B) Dengue; risco de hemorragia grave.",
      "(C) Zika; risco de microcefalia no feto.",
      "(D) Chikungunya; risco de artralgia crônica."
    ],
    "correctAnswer": 2,
    "explanation": "Febre baixa, exantema maculopapular pruriginoso e conjuntivite não purulenta são característicos da infecção pelo vírus Zika. Na gestação, sobretudo no primeiro trimestre, o risco principal é a síndrome congênita do Zika, com microcefalia e outras alterações neurológicas fetais.",
    "commentary": "Febre amarela (A): febre alta, icterícia e hemorragias, sem exantema pruriginoso.\n\nDengue (B): febre alta, mialgia, dor retro-orbital; a conjuntivite não é típica.\n\nChikungunya (D): febre alta com artralgia intensa.",
    "reference": "Ministério da Saúde — Orientações integradas de vigilância e atenção à saúde no âmbito da Emergência de Saúde Pública (Zika) / Guia de Vigilância em Saúde",
    "tags": [
      "infectologia",
      "arboviroses",
      "zika",
      "síndrome congênita do zika"
    ]
  },
  {
    "id": "hob2025-96",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Saúde Coletiva",
    "text": "A atenção à saúde da criança envolve diversas práticas e orientações para garantir seu desenvolvimento saudável. Dessa forma, avalie as seguintes afirmações como verdadeiras (V) ou falsas (F):\n\nI. A primeira consulta do recém-nascido deve ocorrer idealmente até o décimo quarto dia de vida. II. O Ministério da Saúde recomenda que sejam realizadas pelo menos doze consultas de rotina para crianças até o primeiro ano de vida.\n\nIII. A vacinação é uma parte essencial do cuidado com a saúde da criança.\n\nAssim, a alternativa CORRETA é:",
    "options": [
      "(A) F, F, V.",
      "(B) V, V, V.",
      "(C) V, F, F.",
      "(D) F, F, F."
    ],
    "correctAnswer": 0,
    "explanation": "I é falsa: o Ministério da Saúde recomenda a primeira consulta do recém-nascido na primeira semana de vida (até o 7º dia; a visita domiciliar de 5 dias).\n\nII é falsa: o calendário mínimo é de 7 consultas no primeiro ano (1ª semana, 1º, 2º, 4º, 6º, 9º e 12º meses).\n\nIII é verdadeira: a vacinação é parte essencial da puericultura.",
    "commentary": "V, V, V (B): a I e a II são falsas.\n\nV, F, F (C): a I é falsa e a III verdadeira.\n\nF, F, F (D): a III é verdadeira.",
    "reference": "Ministério da Saúde — Cadernos de Atenção Básica nº 33: Saúde da Criança, Crescimento e Desenvolvimento (2012)",
    "tags": [
      "puericultura",
      "saúde da criança",
      "atenção primária"
    ]
  },
  {
    "id": "hob2025-97",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "A alternativa que apresenta um exemplo de índice multidimensional é:",
    "options": [
      "(A) Taxa de natalidade.",
      "(B) Coeficiente de mortalidade infantil.",
      "(C) Índice de Massa Corporal (IMC).",
      "(D) Proporção de casos de uma doença específica."
    ],
    "correctAnswer": 2,
    "explanation": "Pela banca, o IMC é um índice que combina duas dimensões (peso e altura) num único valor; por isso foi tomado como exemplo de índice multidimensional entre as opções. As demais alternativas são coeficientes ou proporções de uma única dimensão.",
    "commentary": "Taxa de natalidade (A): coeficiente simples (nascidos vivos ÷ população).\n\nMortalidade infantil (B): coeficiente simples (óbitos de menores de 1 ano ÷ nascidos vivos).\n\nProporção de casos de uma doença (D): proporção simples.",
    "reference": "Rouquayrol & Gurgel — Epidemiologia & Saúde",
    "tags": [
      "epidemiologia",
      "indicadores de saúde",
      "índices compostos"
    ]
  },
  {
    "id": "hob2025-98",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "A relação CORRETA entre o Receiver Operator Characteristic Curve (ROC) e a Acurácia de um teste diagnóstico é:",
    "options": [
      "(A) A Curva ROC mede apenas a especificidade do teste.",
      "(B) A área sob a curva (ASC) da Curva ROC pode ser usada para estimar a Acurácia do teste.",
      "(C) A Curva ROC mede apenas a sensibilidade do teste, pois mensura seu Valor Preditivo Negativo (VPN).",
      "(D) A Curva ROC não está relacionada à Acurácia de teste, mas à sua sensibilidade e Valor Predidito Positivo (VPP)."
    ],
    "correctAnswer": 1,
    "explanation": "A curva ROC representa a sensibilidade (verdadeiros positivos) contra 1 − especificidade (falsos positivos) em diferentes pontos de corte. A área sob a curva estima a acurácia global do teste: 0,5 equivale ao acaso e 1,0 a um teste perfeito.",
    "commentary": "Só especificidade (A): a curva usa sensibilidade e especificidade.\n\nSó sensibilidade pelo VPN (C): a curva não usa valores preditivos.\n\nSem relação com a acurácia (D): a área sob a curva é medida de acurácia; a curva não usa o VPP.",
    "reference": "Fletcher — Epidemiologia Clínica / Medronho — Epidemiologia",
    "tags": [
      "epidemiologia",
      "testes diagnósticos",
      "curva ROC"
    ]
  },
  {
    "id": "hob2025-99",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante, 32 anos, 30 semanas de gestação, apresenta pressão arterial de 160/100 mmHg em duas medições consecutivas com intervalo de 4 horas. A classificação de risco gestacional e a conduta recomendada é:",
    "options": [
      "(A) Pré-eclâmpsia leve; repouso domiciliar e controle pressórico diário.",
      "(B) Hipertensão gestacional leve; acompanhamento ambulatorial semanal.",
      "(C) Hipertensão crônica; ajuste da medicação anti-hipertensiva.",
      "(D) Pré-eclâmpsia grave; encaminhamento imediato para hospital de referência."
    ],
    "correctAnswer": 3,
    "explanation": "Gestante de 30 semanas com PA de 160 × 100 mmHg confirmada após 4 horas: hipertensão grave (≥ 160/110 em uma das medidas sistólica ou diastólica), que caracteriza pré-eclâmpsia com sinais de gravidade, segundo a banca. Conduta: encaminhar imediatamente a hospital de referência para controle pressórico, sulfato de magnésio, avaliação laboratorial e fetal.",
    "commentary": "Pré-eclâmpsia leve com repouso domiciliar (A): PAS ≥ 160 é critério de gravidade.\n\nHipertensão gestacional leve (B): PA nesse nível é grave e exige internação.\n\nHipertensão crônica (C): não há história de hipertensão antes de 20 semanas.",
    "reference": "Febrasgo — Pré-eclâmpsia (Protocolo, 2023) / Ministério da Saúde — Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "obstetrícia",
      "pré-eclâmpsia",
      "hipertensão grave"
    ]
  },
  {
    "id": "hob2025-100",
    "topography": "15",
    "topic": "Ética médica",
    "module": "Saúde Coletiva",
    "text": "Paciente realiza acompanhamento de saúde em Unidade Básica, fazendo tratamento para hipertensão, diabetes e transtorno afetivo bipolar do tipo I. Comparece à unidade para solicitar seu prontuário, uma vez que mudou de região e necessita iniciar acompanhamento em outra referência. A conduta CORRETA para esse caso é:",
    "options": [
      "(A) Solicitar uma cópia do prontuário para que o paciente leve à nova Unidade, mantendo o original sob guarda da instituição.",
      "(B) Negar o pedido do paciente, pois é vedado que o prontuário seja retirado do estabelecimento.",
      "(C) Explicar ao paciente que ele pode ter acesso ao documento, mas que este não pode ser entregue, pois é de responsabilidade e propriedade da Unidade.",
      "(D) Orientar o paciente a agendar uma reunião com a administração da Unidade, para que seja realizada uma transferência de prontuário, e isso deve ser realizado pelo coordenador de cada UBS."
    ],
    "correctAnswer": 0,
    "explanation": "O prontuário pertence ao paciente quanto às informações, mas é guardado pela instituição. O paciente tem direito a cópia integral do prontuário, que pode levar para continuar o cuidado em outro serviço; o original permanece sob guarda da unidade.",
    "commentary": "Negar o pedido (B): o paciente tem direito de acesso e de cópia.\n\nAcesso sem entrega (C): é dever fornecer cópia quando solicitada.\n\nTransferência pelo coordenador (D): não é o procedimento previsto; basta fornecer a cópia.",
    "reference": "Código de Ética Médica (Resolução CFM nº 2.217/2018, arts. 87 a 89) / Resolução CFM nº 1.638/2002",
    "tags": [
      "ética médica",
      "prontuário médico",
      "direitos do paciente"
    ]
  }
];
