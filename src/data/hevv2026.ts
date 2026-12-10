import { Question } from '../types';

// HEVV 2026 — residência médica (ES). 50 questões.
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
export const HEVV_2026_QUESTIONS: Question[] = [
  {
    "id": "hevv2026-1",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Cirurgia",
    "text": "Um homem leucodérmico de 41 anos, alcoolista intenso, foi internado com quadro de pancreatite aguda grave. Após 15 dias de internação em enfermaria, o quadro clínico agravou-se:\n• PA: 85/50 mmHg\n• FR: 26 incursões/minuto\n• Hemoglobina: 10,4 g/dL\n• Leucócitos: 9.800/mm³\n• Amilase: 1.420 UI/L\n• Lipase: 890 UI/L\n• Cálcio: 7,2 mg/dL\n• Glicemia: 288 mg/dL\n\nNessa situação, qual é a MELHOR conduta?",
    "options": [
      "(A) Manter o paciente em enfermaria e tratar os eventos adversos por equipe multidisciplinar.",
      "(B) Internar imediatamente em setor de cuidados intensivos, para compensar as desordens apresentadas.",
      "(C) Laparotomia imediata, para drenagem de coleções peripancreáticas e desbridamento de tecido necrosado.",
      "(D) Realizar endoscopia digestiva alta, para drenagem de coleções pancreáticas sob orientação de ultrassom."
    ],
    "correctAnswer": 1,
    "explanation": "O paciente evolui com hipotensão (disfunção circulatória), taquipneia, hipocalcemia e hiperglicemia: pancreatite aguda grave com disfunção orgânica. A prioridade é a transferência para a UTI, com ressuscitação volêmica guiada por metas, suporte de órgãos, correção metabólica e investigação de complicações (necrose infectada, sangramento, síndrome compartimental).\n\nIntervenções sobre a necrose seguem a estratégia step-up e são preferencialmente adiadas para depois de 4 semanas, quando a necrose está encapsulada.",
    "commentary": "Manter em enfermaria (A): paciente com instabilidade hemodinâmica e disfunção orgânica precisa de monitorização e suporte intensivos.\n\nLaparotomia imediata (C): necrosectomia aberta precoce aumenta a mortalidade; a abordagem é escalonada (drenagem percutânea/endoscópica, depois necrosectomia minimamente invasiva), idealmente após encapsulamento.\n\nDrenagem endoscópica (D): pode fazer parte do step-up em coleções encapsuladas e infectadas, mas não é a conduta inicial no paciente chocado sem coleção caracterizada.",
    "reference": "Diretriz da American Gastroenterological Association para pancreatite aguda (2018); Classificação de Atlanta revisada (2012); IAP/APA 2013",
    "tags": [
      "pancreatite aguda",
      "pancreatite grave",
      "terapia intensiva",
      "classificação de Atlanta"
    ]
  },
  {
    "id": "hevv2026-2",
    "topography": "3.1",
    "topic": "Doença inflamatória intestinal",
    "module": "Cirurgia",
    "text": "Uma mulher leucodérmica de 34 anos, sabidamente portadora de doença de Crohn, foi internada em enfermaria com múltiplas fístulas perianais e vários episódios de evacuação pastosa. Os exames laboratoriais revelaram hemoglobina de 9,3 g/dL, leucócitos de 12.300/mm³ e albumina de 2,4 g/dL.\n\nNessa situação, qual é a MELHOR conduta?",
    "options": [
      "(A) Manter a paciente em enfermaria e tratar as desordens clinicamente.",
      "(B) Internar a paciente rapidamente em setor de cuidados intensivos.",
      "(C) Ressecar as fístulas perianais e drenar os abscessos indicados pela leucocitose.",
      "(D) Fazer colostomia para desviar o trânsito fecal e permitir o fechamento das fístulas."
    ],
    "correctAnswer": 0,
    "explanation": "A paciente está estável, com doença de Crohn perianal fistulizante complexa, anemia e desnutrição. O manejo é clínico, em enfermaria: suporte nutricional, correção da anemia, controle da atividade inflamatória e terapia biológica (anti-TNF, como infliximabe), associada a antibiótico (ciprofloxacino/metronidazol).\n\nO cirurgião participa com exame sob anestesia, drenagem de abscessos quando existirem e colocação de sedenhos (setons) frouxos — nunca fistulotomias ou ressecções agressivas.",
    "commentary": "UTI (B): não há instabilidade hemodinâmica ou disfunção orgânica que justifique cuidados intensivos.\n\nRessecar fístulas (C): fistulectomias e fistulotomias em fístulas complexas de Crohn lesam o esfíncter e causam incontinência e feridas que não cicatrizam; leucocitose isolada não confirma abscesso.\n\nColostomia (D): o desvio fica reservado para doença perianal grave refratária ao tratamento clínico; não é a primeira conduta.",
    "reference": "Consenso Brasileiro sobre Doença de Crohn (GEDIIB); Diretriz ECCO para doença de Crohn — tratamento cirúrgico e perianal (2022)",
    "tags": [
      "doença de Crohn",
      "fístula perianal",
      "doença inflamatória intestinal",
      "coloproctologia"
    ]
  },
  {
    "id": "hevv2026-3",
    "topography": "3.2",
    "topic": "Hipertensão portal",
    "module": "Cirurgia",
    "text": "Uma mulher melanodérmica de 39 anos, portadora da forma hepatoesplênica da esquistossomose mansônica, com fígado palpável a 5 cm da reborda costal direita e baço palpável a 8 cm da reborda costal esquerda, foi encaminhada ao ambulatório de cirurgia com bom aspecto clínico. A endoscopia revelou varizes esofágicas de médio calibre. Os exames hematológicos revelaram hemoglobina de 12,1 g/dL, leucócitos de 2.100/mm³ e plaquetas de 54.000/mm³.\n\nNessa situação, qual é a MELHOR conduta?",
    "options": [
      "(A) Realizar apenas esplenectomia para tratar a leucopenia e a plaquetopenia, além de prevenir o sangramento das varizes esofágicas.",
      "(B) Manter a paciente em controle ambulatorial clínico, sem proposta cirúrgica, para tratar varizes e pancitopenia.",
      "(C) Realizar derivação portocava intra-hepática, por meio de TIPS, para prevenir a hemorragia digestiva alta.",
      "(D) Realizar derivação esplenorrenal para tratar definitivamente o hiperesplenismo e as varizes, aliviando o sistema porta."
    ],
    "correctAnswer": 1,
    "explanation": "Na esquistossomose hepatoesplênica a hipertensão portal é pré-sinusoidal, com função hepática preservada. A cirurgia (desconexão ázigo-portal com esplenectomia, DAPE) está indicada para pacientes que já sangraram (profilaxia secundária). Varizes de médio calibre que nunca sangraram recebem profilaxia primária clínica/endoscópica (betabloqueador não seletivo ou ligadura elástica), em acompanhamento ambulatorial.\n\nO hiperesplenismo, isoladamente, raramente causa sangramento ou infecção relevante e não é indicação cirúrgica por si só.",
    "commentary": "Esplenectomia isolada (A): não reduz o risco de sangramento das varizes de forma suficiente e pode até aumentar o fluxo pelas colaterais; quando indicada, a esplenectomia é associada à desconexão ázigo-portal.\n\nTIPS (C): é recurso de resgate em cirróticos; na esquistossomose, com função hepática boa e sem sangramento prévio, não há indicação.\n\nDerivação esplenorrenal (D): é cirurgia de exceção, com risco de encefalopatia e trombose; não se indica profilaticamente em paciente que nunca sangrou.",
    "reference": "Consenso da Sociedade Brasileira de Hepatologia sobre hipertensão portal esquistossomótica; Ministério da Saúde — Vigilância da Esquistossomose Mansoni (diretrizes técnicas, 2014)",
    "tags": [
      "esquistossomose",
      "hipertensão portal",
      "varizes esofágicas",
      "hiperesplenismo"
    ]
  },
  {
    "id": "hevv2026-4",
    "topography": "16",
    "topic": "Perfuração de víscera oca",
    "module": "Cirurgia",
    "text": "Um homem leucodérmico de 54 anos procurou o pronto atendimento por distensão e desconforto abdominal. Os exames hematológicos e bioquímicos estavam dentro da faixa de normalidade, porém a radiografia de abdome mostrava o sinal de Chilaiditi.\n\nÉ CORRETO afirmar que esse sinal:",
    "options": [
      "(A) Simula pneumoperitônio.",
      "(B) Indica presença de fecalito no apêndice cecal.",
      "(C) Indica hérnia hiatal de fundo gástrico.",
      "(D) Indica volvo de cólon sigmoide."
    ],
    "correctAnswer": 0,
    "explanation": "O sinal de Chilaiditi é a interposição de alça colônica (geralmente o ângulo hepático) entre o fígado e o diafragma direito. Na radiografia aparece ar abaixo da cúpula diafragmática direita, que pode ser confundido com pneumoperitônio (pseudopneumoperitônio). A diferença é a presença de haustrações dentro do gás e o paciente sem sinais de peritonite.\n\nQuando há sintomas (dor, distensão, constipação), fala-se em síndrome de Chilaiditi, geralmente de tratamento conservador.",
    "commentary": "Fecalito apendicular (B): é o apendicolito, imagem cálcica na fossa ilíaca direita.\n\nHérnia hiatal (C): aparece como bolha gástrica acima do diafragma, no mediastino.\n\nVolvo de sigmoide (D): dá o sinal do 'grão de café' ou 'U invertido', alça muito distendida que parte da pelve.",
    "reference": "Sabiston — Tratado de Cirurgia; Rubin — Radiologia do Abdome Agudo",
    "tags": [
      "sinal de Chilaiditi",
      "pneumoperitônio",
      "radiologia abdominal",
      "abdome agudo"
    ]
  },
  {
    "id": "hevv2026-5",
    "topography": "1.3",
    "topic": "Câncer de cabeça e pescoço",
    "module": "Cirurgia",
    "text": "Um homem feodérmico de 74 anos, muito emagrecido, tabagista por 57 anos (25 cigarros por dia), queixa-se de tosse e desconforto ao deglutir. Ao exame da boca e orofaringe, observou-se uma ferida na amígdala direita, indolor e com limites imprecisos.\n\nQual é o diagnóstico MAIS provável para o caso descrito?",
    "options": [
      "(A) Adenocarcinoma.",
      "(B) Linfoma.",
      "(C) Carcinoma espinocelular.",
      "(D) Sífilis oral."
    ],
    "correctAnswer": 2,
    "explanation": "Idoso, tabagista pesado e emagrecido, com úlcera indolor de bordas imprecisas na tonsila e disfagia: o mais provável é carcinoma espinocelular (epidermoide) de orofaringe, que responde por cerca de 90% das neoplasias malignas de cabeça e pescoço. Tabaco e álcool (e, cada vez mais, o HPV-16) são os principais fatores de risco. Diagnóstico por biópsia, com estadiamento por imagem.",
    "commentary": "Adenocarcinoma (A): origina-se de glândulas (salivares menores, por exemplo); é raro na tonsila.\n\nLinfoma (B): o anel de Waldeyer é sítio frequente de linfoma extranodal, mas costuma causar aumento tonsilar submucoso, liso, sem úlcera infiltrativa, e não tem a forte relação com tabagismo.\n\nSífilis oral (D): o cancro duro também é indolor, mas tem bordas bem definidas e endurecidas, surge após exposição sexual e regride em semanas.",
    "reference": "INCA — Câncer de cabeça e pescoço; NCCN Guidelines — Head and Neck Cancers",
    "tags": [
      "câncer de cabeça e pescoço",
      "carcinoma espinocelular",
      "orofaringe",
      "tabagismo"
    ]
  },
  {
    "id": "hevv2026-6",
    "topography": "3.1",
    "topic": "DRGE",
    "module": "Cirurgia",
    "text": "Uma senhora leucodérmica de 65 anos, com queixa de pirose e em bom estado geral, sem outras afecções, foi submetida à sua primeira endoscopia, que revelou esôfago de Barrett com extensão de 11 cm e displasia de alto grau.\n\nNesse contexto, a conduta CORRETA é:",
    "options": [
      "(A) Retirada endoscópica do tecido doente.",
      "(B) Tratamento com inibidor de bomba de prótons e endoscopia semestral.",
      "(C) Operação de Nissen antirrefluxo por videocirurgia.",
      "(D) Esofagectomia total e esofagogastroplastia."
    ],
    "correctAnswer": 3,
    "explanation": "Displasia de alto grau no Barrett tem alto risco de progressão e de adenocarcinoma invasivo oculto não detectado nas biópsias. Em segmentos muito longos (11 cm), esse risco é maior e a erradicação endoscópica completa é mais difícil, exigindo muitas sessões e com mais recidiva.\n\nPor isso, a banca adotou a conduta cirúrgica clássica para paciente com bom estado geral: esofagectomia com reconstrução por esofagogastroplastia, que remove todo o epitélio de risco.",
    "commentary": "IBP e vigilância (B): é conduta para Barrett sem displasia ou, com ressalvas, para displasia de baixo grau; displasia de alto grau exige tratamento.\n\nFundoplicatura de Nissen (C): controla o refluxo, mas não trata nem faz regredir a displasia já instalada.\n\nTratamento endoscópico (A): ver abaixo.\n\nGabarito discutível: as diretrizes atuais (ACG 2022, ESGE, ASGE) recomendam a terapia endoscópica de erradicação (ressecção endoscópica de lesões visíveis + ablação por radiofrequência) como primeira linha para displasia de alto grau, inclusive em segmentos longos, reservando a esofagectomia para carcinoma invasivo profundo, falha endoscópica ou casos selecionados. A alternativa A seria a resposta mais alinhada à literatura recente.",
    "reference": "Diretriz ACG para esôfago de Barrett (2022); ESGE — Barrett's esophagus guideline (2023); Sabiston — Tratado de Cirurgia",
    "tags": [
      "esôfago de Barrett",
      "displasia de alto grau",
      "esofagectomia",
      "doença do refluxo gastroesofágico"
    ],
    "alert": "Gabarito oficial discutível: as diretrizes atuais (ACG 2022, ESGE) recomendam terapia endoscópica de erradicação (alternativa A) como primeira linha para displasia de alto grau no Barrett, reservando a esofagectomia para câncer invasivo ou falha endoscópica.",
    "disputed": [
      0
    ]
  },
  {
    "id": "hevv2026-7",
    "topography": "16",
    "topic": "Obstrução intestinal",
    "module": "Cirurgia",
    "text": "Um homem feodérmico de 59 anos, previamente hígido, com história de úlcera péptica tratada clinicamente aos 53 anos, trauma abdominal por arma de fogo aos 39 anos e portador de múltiplos cálculos vesiculares pequenos, procurou o serviço de urgência com dor e distensão abdominal acompanhada de hiperperistaltismo. Os exames hematológicos e bioquímicos estavam dentro dos limites de normalidade. A radiografia simples de abdome mostrou distensão do estômago e do jejuno.\n\nQual é o diagnóstico MAIS provável?",
    "options": [
      "(A) Úlcera perfurada.",
      "(B) Aderência intestinal.",
      "(C) Colecistite aguda.",
      "(D) Câncer intestinal."
    ],
    "correctAnswer": 1,
    "explanation": "Dor em cólica, distensão e peristaltismo aumentado (de luta), com distensão de estômago e jejuno na radiografia: obstrução intestinal alta, de delgado. Em paciente com laparotomia prévia (trauma por arma de fogo), a causa mais comum de obstrução do delgado são as bridas (aderências pós-operatórias), responsáveis por cerca de 60–75% dos casos.",
    "commentary": "Úlcera perfurada (A): causa dor súbita intensa com abdome em tábua, peritonite e pneumoperitônio, não peristaltismo de luta.\n\nColecistite aguda (C): dor em hipocôndrio direito, febre, sinal de Murphy e leucocitose; não causa quadro obstrutivo (a exceção seria íleo biliar, que costuma obstruir o íleo terminal, com aerobilia).\n\nCâncer intestinal (D): é causa frequente de obstrução do cólon, com evolução arrastada; não é a hipótese principal para obstrução de delgado em paciente previamente operado.",
    "reference": "Diretrizes de Bolonha para obstrução intestinal adesiva (WSES 2017); Sabiston — Tratado de Cirurgia",
    "tags": [
      "obstrução intestinal",
      "bridas",
      "aderências",
      "abdome agudo obstrutivo"
    ],
    "tip": "Obstrução de delgado + cirurgia abdominal prévia = brida até prova em contrário."
  },
  {
    "id": "hevv2026-8",
    "topography": "3.4",
    "topic": "Câncer de pâncreas",
    "module": "Cirurgia",
    "text": "Uma senhora feodérmica de 28 anos, em bom estado geral e sem doenças prévias, procurou o serviço médico para controle. Todos os exames laboratoriais estavam normais, mas os exames de imagem revelaram um cisto de 18 cm, de paredes espessas e conteúdo amorfo em seu interior, sugerindo cistoadenoma pancreático.\n\nNesse caso, a conduta CORRETA é:",
    "options": [
      "(A) Acompanhamento semestral por imagem para avaliar a evolução do cisto.",
      "(B) Pancreatectomia distal com retirada do cisto, preservando o baço.",
      "(C) Drenagem do cisto para o estômago por endoscopia e biópsia de sua parede.",
      "(D) Punção-biópsia do cisto por agulha fina para diagnóstico e orientação terapêutica."
    ],
    "correctAnswer": 1,
    "explanation": "Mulher jovem com grande lesão cística pancreática de parede espessa sugere neoplasia cística mucinosa (cistoadenoma mucinoso), tipicamente no corpo/cauda, com potencial maligno. Lesão de 18 cm, sintomática ou não, tem indicação cirúrgica: pancreatectomia corpo-caudal, com preservação esplênica quando tecnicamente possível em lesões presumidamente benignas.",
    "commentary": "Vigilância semestral (A): é aceita para cistos pequenos e de baixo risco (por exemplo, cistoadenoma seroso pequeno); lesão de 18 cm, com parede espessa e suspeita mucinosa, deve ser ressecada.\n\nDrenagem endoscópica (C): é tratamento de pseudocisto; drenar uma neoplasia cística é erro grave e não trata a lesão.\n\nPunção por agulha fina (D): a ecoendoscopia com punção ajuda em cistos de natureza duvidosa, mas aqui já há indicação cirúrgica pelo tamanho e aspecto, e o resultado não mudaria a conduta.",
    "reference": "Diretrizes europeias para neoplasias císticas do pâncreas (European Study Group, 2018); Consenso de Fukuoka (2017)",
    "tags": [
      "neoplasia cística do pâncreas",
      "cistoadenoma mucinoso",
      "pancreatectomia distal",
      "pâncreas"
    ]
  },
  {
    "id": "hevv2026-9",
    "topography": "4.2",
    "module": "Cirurgia",
    "text": "Um homem feodérmico de 72 anos, com diabetes melito tipo 2, procurou o serviço médico com dor e rubor na região genital, estendendo-se pelo períneo e região inguinal direita, além de febre de 38 °C há cerca de quatro dias, após pequena infecção peniana por uma semana. Os exames complementares revelaram leucocitose de 11.700/mm³ e glicemia de 273 mg/dL. O exame de imagem confirmou infecção de tecidos moles escrotal, perineal e da região inguinal, com presença de ar difusamente nessa região.\n\nQual é a conduta CORRETA para tratar esse paciente?",
    "options": [
      "(A) Internar o paciente em unidade de tratamento intensivo, iniciar antibioticoterapia de amplo espectro e controlar as desordens hemodinâmicas.",
      "(B) Operar imediatamente, desbridando toda a pele e tecidos moles do escroto, períneo e região inguinal e deixando a ferida aberta.",
      "(C) Internar o paciente e colocar calor sobre a região inflamada até a infecção superficializar e drená-la sob antibioticoterapia ampla.",
      "(D) Iniciar analgesia e antibioticoterapia de amplo espectro e, se não houver melhora, realizar drenagens múltiplas sob a orientação de imagem."
    ],
    "correctAnswer": 1,
    "explanation": "Diabético idoso com infecção de períneo, escroto e região inguinal com gás nos tecidos: gangrena de Fournier, fasceíte necrosante polimicrobiana. É emergência cirúrgica: o desbridamento amplo e precoce de todo o tecido desvitalizado, com ferida deixada aberta e reabordagens programadas, é o principal determinante de sobrevida, junto com antibiótico de amplo espectro e suporte intensivo.",
    "commentary": "UTI e antibiótico sem cirurgia (A): ressuscitação e antibiótico são necessários, mas sem desbridamento a infecção progride rapidamente; cada hora de atraso aumenta a mortalidade.\n\nCalor local até superficializar (C): fasceíte necrosante não 'amadurece' em abscesso; aguardar permite a disseminação da necrose.\n\nDrenagens guiadas por imagem (D): não removem o tecido necrótico; o tratamento exige desbridamento cirúrgico aberto.",
    "reference": "Diretriz WSES/SIS-E para infecções de pele e partes moles (2022); Diretriz IDSA para infecções de pele e tecidos moles (2014)",
    "tags": [
      "gangrena de Fournier",
      "fasceíte necrosante",
      "infecção de partes moles",
      "urologia"
    ],
    "tip": "Gás nos tecidos moles + dor desproporcional = fasceíte necrosante → desbridamento já."
  },
  {
    "id": "hevv2026-10",
    "topography": "3.1",
    "topic": "Câncer colorretal",
    "module": "Cirurgia",
    "text": "Paciente do sexo masculino, melanodérmico, de 74 anos, portador de diabetes melito e hipertensão arterial em controle clínico, realizou colonoscopia de controle, que encontrou cinco pólipos no sigmoide, todos retirados e diagnosticados como adenomas tubulares de baixo grau.\n\nQual é a conduta CORRETA nesse caso?",
    "options": [
      "(A) Retirada endoscópica da mucosa nos locais de onde foram retirados os pólipos.",
      "(B) Sigmoidectomia por videocirurgia restrita ao segmento onde havia pólipos.",
      "(C) Repetir a colonoscopia após três anos para avaliação de todo o cólon.",
      "(D) Realizar retossigmoidoscopia anual para controle de novos pólipos."
    ],
    "correctAnswer": 2,
    "explanation": "Adenomas tubulares de baixo grau completamente ressecados são tratados pela própria polipectomia. Pelo número (5 a 10 adenomas, de alto risco pela contagem), a vigilância recomendada é colonoscopia completa em 3 anos (US Multi-Society Task Force 2020: 3–5 anos para 5–10 adenomas; a banca seguiu 3 anos). Deve-se ponderar a idade e as comorbidades para decidir manter a vigilância após os 75 anos.",
    "commentary": "Ressecção da mucosa no local (A): os pólipos já foram removidos e o laudo é de baixo grau; não há indicação de nova ressecção sem lesão residual.\n\nSigmoidectomia (B): cirurgia só se indica para pólipo maligno com critérios de risco ou lesão não ressecável endoscopicamente.\n\nRetossigmoidoscopia anual (D): avalia só o cólon distal e o intervalo anual é excessivo; a vigilância deve ser do cólon inteiro.",
    "reference": "US Multi-Society Task Force on Colorectal Cancer — Recommendations for Follow-up After Colonoscopy and Polypectomy (2020); ESGE Post-polypectomy surveillance (2020)",
    "tags": [
      "pólipos colorretais",
      "adenoma tubular",
      "colonoscopia",
      "vigilância pós-polipectomia"
    ]
  },
  {
    "id": "hevv2026-11",
    "topography": "2.2",
    "topic": "Infarto agudo do miocárdio",
    "module": "Clínica Médica",
    "text": "Paciente do sexo masculino, 58 anos, dá entrada no pronto atendimento de um hospital terciário queixando-se de dor torácica típica há 90 minutos. Foi realizado, na urgência, o eletrocardiograma representado abaixo.\n\nAo exame físico: PA 130 × 80 mmHg, SatO₂ 95% em ar ambiente. A conduta inicial MAIS adequada antes da reperfusão é:",
    "options": [
      "(A) AAS 100 mg VO + clopidogrel 75 mg VO + HNF em dose profilática.",
      "(B) AAS 300 mg VO mastigável + ticagrelor 180 mg VO + anticoagulação terapêutica.",
      "(C) AAS 500 mg EV + prasugrel 10 mg VO + enoxaparina 40 mg SC.",
      "(D) AAS 81 mg VO + nenhum P2Y12 até o cateterismo."
    ],
    "correctAnswer": 1,
    "image": "/images/hevv2026-11.webp",
    "explanation": "Dor torácica típica há 90 minutos com supradesnivelamento do segmento ST em derivações precordiais (parede anterior) no ECG: infarto com supra de ST, com indicação de reperfusão imediata (angioplastia primária em hospital terciário).\n\nAntes da reperfusão, faz-se a terapia antitrombótica em doses de ataque: AAS 150–300 mg mastigado, inibidor de P2Y12 (ticagrelor 180 mg, prasugrel 60 mg ou clopidogrel 300–600 mg) e anticoagulação em dose plena (heparina não fracionada em bolus, enoxaparina ou bivalirudina).",
    "commentary": "AAS 100 mg + clopidogrel 75 mg + HNF profilática (A): são doses de manutenção e profilaxia; no IAM é preciso dose de ataque e anticoagulação terapêutica.\n\nPrasugrel 10 mg + enoxaparina 40 mg (C): 10 mg é a dose de manutenção do prasugrel (o ataque é 60 mg) e enoxaparina 40 mg SC é dose profilática.\n\nSem inibidor de P2Y12 (D): a dupla antiagregação é recomendada já na admissão; AAS 81 mg também é dose de manutenção.",
    "reference": "Diretriz da SBC sobre IAM com supradesnivelamento do segmento ST (2015, atualização 2021); Diretriz ESC para síndromes coronarianas agudas (2023)",
    "tags": [
      "infarto agudo do miocárdio",
      "IAM com supra de ST",
      "dupla antiagregação plaquetária",
      "eletrocardiograma"
    ]
  },
  {
    "id": "hevv2026-12",
    "topography": "2.2",
    "topic": "Fibrilação atrial",
    "module": "Clínica Médica",
    "text": "Você está de plantão na terapia intensiva quando observa o monitor de uma paciente de 72 anos, admitida no pós-operatório de uma hérnia abdominal (traçado abaixo).\n\nA paciente apresenta FC de 160 bpm, está congesta, com FR de 29 irpm e PA de 85 × 55 mmHg.\n\nNesse caso, a conduta IMEDIATA é:",
    "options": [
      "(A) Diltiazem e choque.",
      "(B) Metoprolol e choque.",
      "(C) Amiodarona e cardioversão elétrica sincronizada.",
      "(D) Digoxina e cardioversão elétrica sincronizada."
    ],
    "correctAnswer": 2,
    "image": "/images/hevv2026-12.webp",
    "explanation": "O traçado mostra taquicardia de QRS estreito com intervalos RR irregulares e sem ondas P definidas: fibrilação atrial de alta resposta ventricular. A paciente está instável (hipotensão e congestão pulmonar), o que indica cardioversão elétrica sincronizada imediata.\n\nA amiodarona é o antiarrítmico de escolha nesse cenário de instabilidade/disfunção ventricular, por não ser inotrópica negativa importante, e ajuda a controlar a frequência e a manter o ritmo após a cardioversão.",
    "commentary": "Diltiazem (A) e metoprolol (B): são inotrópicos negativos e hipotensores, contraindicados em paciente hipotensa e congesta. Além disso, 'choque' não sincronizado (desfibrilação) não é a terapia para ritmo organizado com pulso.\n\nDigoxina (D): tem início de ação lento e efeito fraco no estado hiperadrenérgico do pós-operatório; não é a droga da emergência.",
    "reference": "ACLS — AHA 2020 (algoritmo de taquicardia com pulso); Diretriz Brasileira de Fibrilação Atrial (SBC)",
    "tags": [
      "fibrilação atrial",
      "taquiarritmia",
      "cardioversão elétrica sincronizada",
      "instabilidade hemodinâmica"
    ],
    "tip": "Taquiarritmia + instabilidade = cardioversão elétrica sincronizada."
  },
  {
    "id": "hevv2026-13",
    "topography": "2.1",
    "topic": "DPOC",
    "module": "Clínica Médica",
    "text": "Em atendimento na sala amarela da UPA, você acolhe um paciente de 68 anos, tabagista (50 maços-ano), portador de DPOC GOLD D, em uso domiciliar de broncodilatadores de longa ação e corticosteroide inalatório. Segundo a acompanhante, há três dias apresenta piora progressiva da dispneia, tosse produtiva e aumento do volume e da purulência do escarro. Evolui com rebaixamento do nível de consciência e sonolência. Ao exame físico: uso de musculatura acessória, FR 30 irpm, SpO₂ 84% em ar ambiente, roncos e sibilos difusos.\n\nGasometria arterial:\n• pH: 7,28\n• pCO₂: 68 mmHg\n• pO₂: 54 mmHg\n• HCO₃⁻: 30 mEq/L\n\nVocê solicita a radiografia de tórax abaixo.\n\nQual a MELHOR conduta ventilatória inicial neste momento?",
    "options": [
      "(A) Intubação orotraqueal imediata e ventilação mecânica invasiva.",
      "(B) Ventilação não invasiva (BiPAP) associada a oxigênio suplementar, titulando saturação entre 88% e 92%.",
      "(C) Oxigenoterapia em alto fluxo com alvo de saturação acima de 98%.",
      "(D) Apenas broncodilatadores e corticoide sistêmico, sem suporte ventilatório."
    ],
    "correctAnswer": 0,
    "image": "/images/hevv2026-13.webp",
    "explanation": "Exacerbação de DPOC com acidose respiratória (pH 7,28, pCO₂ 68 mmHg) e radiografia com hiperinsuflação, sem consolidação ou pneumotórax. A VNI seria a primeira escolha para a acidose hipercápnica, mas este paciente tem rebaixamento do nível de consciência e sonolência, que impedem proteção de via aérea e colaboração — contraindicação à VNI.\n\nPor isso, a banca indicou intubação orotraqueal e ventilação invasiva, com volume corrente baixo, frequência baixa e tempo expiratório prolongado para evitar hiperinsuflação dinâmica.",
    "commentary": "VNI (B): é o padrão-ouro na exacerbação com pH entre 7,25 e 7,35, mas exige paciente alerta e colaborativo; o rebaixamento do sensório a contraindica (alguns serviços fazem teste breve de VNI em sonolência leve por hipercapnia, sob vigilância estreita).\n\nAlvo de SatO₂ > 98% (C): no DPOC retentor, oxigênio em excesso piora a hipercapnia; o alvo é 88–92%.\n\nSem suporte ventilatório (D): há insuficiência respiratória com acidose e rebaixamento; tratar só com medicamentos é insuficiente.",
    "reference": "GOLD 2025 — Global Initiative for Chronic Obstructive Lung Disease; Diretriz ERS/ATS de ventilação não invasiva (2017)",
    "tags": [
      "DPOC",
      "exacerbação de DPOC",
      "insuficiência respiratória",
      "ventilação mecânica",
      "ventilação não invasiva"
    ]
  },
  {
    "id": "hevv2026-14",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "Paciente do ambulatório, 64 anos, portador de hipertensão arterial sistêmica e insuficiência cardíaca crônica, com ecocardiograma prévio mostrando disfunção sistólica moderada e hipertrofia concêntrica do ventrículo esquerdo. Na sala de espera, evolui com dispneia súbita, ortopneia intensa e crepitações difusas em ambos os pulmões. PA 190 × 110 mmHg, SatO₂ 86% em ar ambiente, FC 118 bpm, sem dor torácica. ECG sem alterações agudas.\n\nQual a conduta inicial PRIORITÁRIA?",
    "options": [
      "(A) Furosemida 80 mg EV isolada.",
      "(B) Nitrato em altas doses + VNI (CPAP/BiPAP).",
      "(C) Morfina em altas doses e hidratação vigorosa.",
      "(D) Amiodarona EV."
    ],
    "correctAnswer": 1,
    "explanation": "Edema agudo de pulmão hipertensivo: congestão súbita com PA muito elevada. O mecanismo principal é a redistribuição de volume e o aumento da pós-carga, não a sobrecarga de volume total. O tratamento prioritário é vasodilatador em doses altas (nitroglicerina ou dinitrato sublingual/EV, nitroprussiato se necessário) para reduzir pré e pós-carga, associado à ventilação não invasiva (CPAP ou BiPAP), que reduz trabalho respiratório e necessidade de intubação. Diurético entra como adjuvante.",
    "commentary": "Furosemida isolada (A): ajuda, mas o efeito é mais lento e o paciente com EAP hipertensivo costuma não estar hipervolêmico; sem vasodilatador, a resposta é insuficiente.\n\nMorfina e hidratação vigorosa (C): morfina associa-se a pior desfecho e não é recomendada de rotina; hidratar paciente congesto agrava o edema.\n\nAmiodarona (D): não há arritmia; a taquicardia é sinusal reflexa.",
    "reference": "Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda (SBC, 2018, atualização 2021); Diretriz ESC de insuficiência cardíaca (2021/2023)",
    "tags": [
      "edema agudo de pulmão",
      "insuficiência cardíaca aguda",
      "nitrato",
      "ventilação não invasiva"
    ]
  },
  {
    "id": "hevv2026-15",
    "topography": "2.1",
    "topic": "Embolia pulmonar",
    "module": "Clínica Médica",
    "text": "Paciente atendida na UPA, 42 anos, previamente saudável, refere dor torácica há dois dias, dispneia progressiva e palpitações. Há 10 dias realizou artroplastia de joelho esquerdo. Nega febre ou tosse produtiva. O ECG é mostrado abaixo.\n\nExame físico: FR 28 irpm, FC 110 bpm, PA 118 × 74 mmHg, SatO₂ 90% em ar ambiente. Membro inferior com edema e discreta dor à palpação da panturrilha.\n\nGasometria:\n• pH: 7,45\n• pCO₂: 30 mmHg\n• pO₂: 62 mmHg\n• HCO₃⁻: 20 mEq/L\n\nQual deve ser a PRÓXIMA conduta?",
    "options": [
      "(A) Iniciar anticoagulação empírica e programar angiotomografia pulmonar.",
      "(B) Solicitar angiotomografia pulmonar e aguardar o resultado antes de iniciar tratamento.",
      "(C) Administrar alteplase imediatamente.",
      "(D) Solicitar D-dímero e iniciar anticoagulação empírica."
    ],
    "correctAnswer": 0,
    "image": "/images/hevv2026-15.webp",
    "explanation": "Pós-operatório recente de artroplastia, dor torácica, dispneia, taquicardia sinusal no ECG, hipoxemia com alcalose respiratória e sinais de TVP: alta probabilidade clínica de tromboembolismo pulmonar (Wells elevado). A paciente está hemodinamicamente estável.\n\nCom alta probabilidade e sem contraindicação, inicia-se anticoagulação empírica (heparina de baixo peso molecular, por exemplo) enquanto se aguarda a angiotomografia, que confirma o diagnóstico.",
    "commentary": "Aguardar a angiotomografia sem tratar (B): em alta probabilidade clínica, o atraso na anticoagulação aumenta o risco de novo evento; trata-se antes de confirmar se o exame não for imediato.\n\nAlteplase (C): trombólise é para TEP de alto risco (hipotensão/choque); a paciente está normotensa.\n\nD-dímero (D): só é útil para excluir TEP em baixa/intermediária probabilidade; em alta probabilidade não muda a conduta, e no pós-operatório estará elevado de qualquer forma.",
    "reference": "Diretriz ESC para tromboembolismo pulmonar agudo (2019); SBPT — Recomendações para o manejo do TEP",
    "tags": [
      "tromboembolismo pulmonar",
      "anticoagulação",
      "pós-operatório",
      "trombose venosa profunda"
    ]
  },
  {
    "id": "hevv2026-16",
    "topography": "3.2",
    "topic": "Hipertensão portal",
    "module": "Clínica Médica",
    "text": "Na enfermaria de Gastroenterologia, você acompanha um paciente de 59 anos, etilista crônico, portador de cirrose hepática Child-Pugh C, não abstêmio. Você é chamado para avaliar relato de vômitos com sangue. Exame: PA 90 × 60 mmHg, FC 120 bpm, FR 24 irpm, SpO₂ 94% em ar ambiente; encefalopatia grau II, abdome ascítico, circulação colateral visível.\n\nLaboratório:\n• Hb: 8,2 g/dL\n• Plaquetas: 75.000/mm³\n• TP: 60%\n• Creatinina: 1,4 mg/dL\n\nQual deve ser a conduta inicial ESPECÍFICA, além da reposição volêmica controlada?",
    "options": [
      "(A) Transfundir plasma fresco congelado e levar para endoscopia de urgência.",
      "(B) Passar sonda nasogástrica e iniciar lavagem gástrica vigorosa.",
      "(C) Iniciar octreotide, IBP e antibiótico profilático e endoscopia em 12 horas.",
      "(D) Iniciar IBP em dose dobrada e endoscopia em 48 horas."
    ],
    "correctAnswer": 2,
    "explanation": "Hemorragia digestiva alta em cirrótico deve ser tratada como varicosa até prova em contrário. A conduta específica é:\n• Droga vasoativa (octreotide, terlipressina ou somatostatina) iniciada já na suspeita, mantida por 2–5 dias.\n• Antibiótico profilático (ceftriaxona 1 g/dia por até 7 dias), que reduz infecção, ressangramento e mortalidade.\n• Endoscopia em até 12 horas, após estabilização, para ligadura elástica.\nO IBP pode ser usado até a endoscopia definir a causa. Transfusão restritiva (alvo de Hb 7–8 g/dL).",
    "commentary": "Plasma fresco (A): não corrige de forma útil a coagulopatia do cirrótico, aumenta a volemia e a pressão portal; não é recomendado de rotina.\n\nLavagem gástrica vigorosa (B): não trata o sangramento e aumenta o risco de broncoaspiração em paciente encefalopata.\n\nIBP e endoscopia em 48 horas (D): omite a droga vasoativa e o antibiótico, e a endoscopia deve ser feita em até 12 horas.",
    "reference": "Baveno VII (2022); Consenso da Sociedade Brasileira de Hepatologia sobre hemorragia digestiva por hipertensão portal",
    "tags": [
      "hemorragia digestiva alta",
      "varizes esofágicas",
      "cirrose",
      "terlipressina",
      "octreotide"
    ]
  },
  {
    "id": "hevv2026-17",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Clínica Médica",
    "text": "Na enfermaria de Gastroenterologia, você avalia um paciente de 45 anos, etilista, com dor epigástrica intensa irradiada para o dorso, iniciada na noite anterior, acompanhada de náuseas e vômitos. Exame: PA 110 × 70 mmHg, FC 104 bpm, FR 22 irpm, abdome distendido, dor epigástrica à palpação profunda, sem sinais de irritação peritoneal. Laboratório: amilase e lipase elevadas, PCR 130 mg/L, creatinina 1,0 mg/dL. Ultrassonografia: vesícula biliar com microcálculos, sem dilatação de via biliar.\n\nQual é a conduta inicial CORRETA para esse caso?",
    "options": [
      "(A) Jejum até redução das enzimas pancreáticas.",
      "(B) Ceftriaxona EV.",
      "(C) Hidratação vigorosa com Ringer lactato e dieta enteral precoce quando tolerada.",
      "(D) Metilprednisolona 60 mg EV."
    ],
    "correctAnswer": 2,
    "explanation": "Pancreatite aguda (dor típica + enzimas elevadas), provavelmente biliar (microcálculos) ou alcoólica. O tratamento inicial é suporte: hidratação com cristaloide (Ringer lactato, que reduz a resposta inflamatória sistêmica), em ritmo guiado por metas para evitar sobrecarga, analgesia adequada (incluindo opioides) e realimentação oral/enteral precoce, assim que tolerada, sem esperar a normalização das enzimas.\n\nPor ter microcálculos, deve-se programar colecistectomia na mesma internação após a resolução do quadro leve.",
    "commentary": "Jejum até as enzimas caírem (A): o nível de amilase/lipase não guia a dieta; o jejum prolongado aumenta atrofia intestinal e translocação bacteriana.\n\nCeftriaxona (B): antibiótico profilático não é recomendado na pancreatite aguda; só se usa diante de infecção documentada ou colangite.\n\nMetilprednisolona (D): corticoide não tem papel no tratamento da pancreatite aguda (exceto pancreatite autoimune).",
    "reference": "Diretriz ACG para pancreatite aguda (2024); Diretriz IAP/APA (2013); Estudo WATERFALL (NEJM 2022) sobre ritmo de hidratação",
    "tags": [
      "pancreatite aguda",
      "hidratação venosa",
      "nutrição enteral",
      "pancreatite biliar"
    ]
  },
  {
    "id": "hevv2026-18",
    "topography": "8",
    "topic": "Cetoacidose diabética",
    "module": "Clínica Médica",
    "text": "Paciente de 22 anos chega ao pronto-socorro com náuseas, vômitos e dor abdominal há 24 horas. Refere alimentar-se pouco e perder peso, e está em uso de amoxicilina-clavulanato por infecção urinária importante e recorrente. Sem história patológica pregressa. Exame físico: PA 95 × 60 mmHg, FC 122 bpm, FR 30 irpm, temperatura 37,6 °C, respiração profunda e ofegante.\n\nExames:\n• Gasometria: pH 7,18; pCO₂ 25 mmHg; HCO₃⁻ 11 mEq/L\n• Glicemia: 410 mg/dL\n• Potássio: 3,1 mEq/L\n• Sódio: 130 mEq/L\n\nVocê inicia hidratação venosa. Qual deve ser a PRÓXIMA conduta?",
    "options": [
      "(A) Iniciar insulina regular em bomba de infusão contínua.",
      "(B) Administrar bicarbonato EV e insulina regular em bomba de infusão contínua.",
      "(C) Iniciar reposição de potássio.",
      "(D) Alternar a solução de hidratação para Ringer lactato e iniciar insulina em bomba de infusão."
    ],
    "correctAnswer": 2,
    "explanation": "Cetoacidose diabética (provável abertura de DM1 desencadeada por infecção): hiperglicemia, acidose metabólica com respiração de Kussmaul. Após a hidratação inicial, a decisão sobre insulina depende do potássio:\n• K < 3,3 mEq/L: repor potássio e adiar a insulina até K ≥ 3,3.\n• K 3,3–5,2: iniciar insulina e repor potássio junto.\n• K > 5,2: iniciar insulina sem potássio, monitorando.\n\nCom K de 3,1 mEq/L, a insulina causaria entrada de potássio na célula, com risco de hipocalemia grave e arritmias. Portanto, repõe-se potássio primeiro.",
    "commentary": "Insulina imediata (A): com K < 3,3, a insulina pode precipitar hipocalemia grave e arritmia.\n\nBicarbonato (B): indicado apenas se pH < 6,9 (ADA); aqui o pH é 7,18, e o bicarbonato também agrava a hipocalemia.\n\nRinger lactato e insulina (D): o problema não é a escolha do cristaloide, e sim o potássio baixo, que contraindica iniciar insulina neste momento.",
    "reference": "ADA — Hyperglycemic Crises in Adults with Diabetes: A Consensus Report (2024); Diretriz da Sociedade Brasileira de Diabetes (2024)",
    "tags": [
      "cetoacidose diabética",
      "hipocalemia",
      "insulina",
      "emergências endócrinas"
    ],
    "tip": "Cetoacidose: potássio < 3,3 → repor potássio antes da insulina."
  },
  {
    "id": "hevv2026-19",
    "topography": "1.5",
    "topic": "Tempestade tireotóxica",
    "module": "Clínica Médica",
    "text": "Mulher de 40 anos, com diagnóstico de doença de Graves, procura o pronto-socorro com febre, taquicardia e tremores. Relata interrupção do metimazol há um mês. Ao exame: PA 130 × 75 mmHg, FC 140 bpm, FR 26 irpm, T 38,9 °C, agitação psicomotora e sudorese intensa. Laboratório: TSH < 0,02; T4 livre 4,8 ng/dL (VR: 0,8–1,8).\n\nApós estabilização inicial com betabloqueador e propiltiouracil, qual é o PRÓXIMO passo na sequência terapêutica?",
    "options": [
      "(A) Iniciar corticoide EV.",
      "(B) Administrar verapamil para controle de taquicardia refratária.",
      "(C) Introduzir iodo antes da tionamida para bloquear a liberação hormonal.",
      "(D) Administrar iodo uma hora após o propiltiouracil."
    ],
    "correctAnswer": 3,
    "explanation": "Crise tireotóxica (tempestade tireoidiana): febre, taquicardia acentuada, agitação e tireotoxicose em paciente com Graves que suspendeu a medicação. O tratamento combina várias frentes:\n• Betabloqueador (propranolol) para os efeitos adrenérgicos.\n• Tionamida (propiltiouracil, que também reduz a conversão periférica de T4 em T3) para bloquear a síntese.\n• Iodo inorgânico (lugol ou iodeto de potássio) para bloquear a liberação de hormônio pré-formado — sempre pelo menos 1 hora após a tionamida, para não servir de substrato para nova síntese.\n• Corticoide (hidrocortisona), também parte do tratamento.\n\nA banca considerou como próximo passo o iodo administrado 1 hora após o PTU.",
    "commentary": "Corticoide (A): também é recomendado na crise tireotóxica e costuma ser dado precocemente; a banca, porém, valorizou a sequência tionamida → iodo.\n\nVerapamil (B): bloqueador de canal de cálcio só é alternativa se houver contraindicação ao betabloqueador; não é o passo seguinte.\n\nIodo antes da tionamida (C): fornece substrato para síntese hormonal e pode agravar a tireotoxicose (efeito Jod-Basedow).",
    "reference": "Diretriz da American Thyroid Association para hipertireoidismo (2016); Consenso Brasileiro de Hipertireoidismo (SBEM)",
    "tags": [
      "crise tireotóxica",
      "doença de Graves",
      "propiltiouracil",
      "emergências endócrinas"
    ],
    "tip": "Na crise tireotóxica, iodo só 1 hora depois da tionamida."
  },
  {
    "id": "hevv2026-20",
    "topography": "9",
    "topic": "Neutropenia febril",
    "module": "Clínica Médica",
    "text": "No pronto atendimento, você atende paciente de 64 anos, portador de leucemia mieloide aguda, em quimioterapia paliativa. Apresenta febre de 38,3 °C há 2 horas, discreta hipotensão (PA 105 × 60 mmHg) e leve desconforto respiratório. Exame físico sem foco evidente; cateter venoso central pérvio, sem secreção local.\n\nExames:\n• Leucócitos: 500/mm³\n• Neutrófilos: 200/mm³\n• Plaquetas: 60.000/mm³\n• Creatinina: 0,9 mg/dL\n\nApós coleta de culturas, qual o esquema empírico MAIS adequado?",
    "options": [
      "(A) Cefepime EV 1 g de 8/8 horas.",
      "(B) Ceftriaxona EV associada a azitromicina.",
      "(C) Piperacilina-tazobactam EV 4,5 g de 8/8 horas.",
      "(D) Amoxicilina-clavulanato EV."
    ],
    "correctAnswer": 2,
    "explanation": "Neutropenia febril (neutrófilos < 500/mm³ e febre ≥ 38,3 °C) em paciente de alto risco (LMA em quimioterapia, hipotensão, desconforto respiratório). Após culturas, inicia-se em até 1 hora monoterapia com betalactâmico antipseudomonas: cefepime (2 g de 8/8 h), piperacilina-tazobactam (4,5 g de 6/6 ou 8/8 h) ou carbapenêmico. Entre as opções, a única com espectro e dose adequados é a piperacilina-tazobactam.\n\nVancomicina se acrescenta em situações específicas (instabilidade hemodinâmica, suspeita de infecção de cateter, pele, pneumonia ou colonização por MRSA).",
    "commentary": "Cefepime 1 g de 8/8 horas (A): o fármaco é adequado, mas a dose na neutropenia febril é 2 g de 8/8 horas; 1 g é subdose.\n\nCeftriaxona + azitromicina (B): esquema de pneumonia comunitária, sem cobertura para Pseudomonas.\n\nAmoxicilina-clavulanato (D): não cobre Pseudomonas; em associação com ciprofloxacino oral, é usada só em pacientes de baixo risco ambulatoriais.",
    "reference": "IDSA — Clinical Practice Guideline for the Use of Antimicrobial Agents in Neutropenic Patients with Cancer (2010, atualização 2018); NCCN — Prevention and Treatment of Cancer-Related Infections",
    "tags": [
      "neutropenia febril",
      "oncologia",
      "piperacilina-tazobactam",
      "antibioticoterapia empírica"
    ]
  },
  {
    "id": "hevv2026-21",
    "topography": "14",
    "topic": "Emergências pediátricas",
    "module": "Pediatria",
    "text": "Um médico recém-formado, durante atendimento em unidade de atenção básica, é surpreendido por gestante que dá entrada já em período expulsivo. Ela afirma estar com 28 semanas de gestação, com pré-natal de risco habitual regular. Ao nascimento, o neonato apresenta-se hipotônico e apneico.\n\nAcerca dos procedimentos de reanimação referentes ao caso, é CORRETO afirmar:",
    "options": [
      "(A) O médico deve imediatamente proceder à intubação orotraqueal.",
      "(B) Compressões torácicas externas representam o procedimento prioritário no caso.",
      "(C) Assim que proceder ao clampeamento do cordão, o médico deve garantir a normotermia e levar a criança para unidade com mais recursos, em cateter nasal.",
      "(D) Os procedimentos iniciais de reanimação devem priorizar a manutenção da normotermia e a ventilação com pressão positiva com máscara e ventilador mecânico manual em T."
    ],
    "correctAnswer": 3,
    "explanation": "Prematuro de 28 semanas que nasce hipotônico e apneico precisa de reanimação. No prematuro < 34 semanas, os passos iniciais são feitos sob calor radiante, com o corpo envolto em saco plástico transparente e touca (sem secar o corpo), mantendo a temperatura entre 36,5 e 37,5 °C.\n\nCom apneia, inicia-se ventilação com pressão positiva no primeiro minuto de vida ('minuto de ouro'), de preferência com ventilador mecânico manual em T e máscara facial, com PEEP de 5 cmH₂O e oxigênio inicial a 30%. A ventilação efetiva é o procedimento mais importante da reanimação neonatal.",
    "commentary": "Intubação imediata (A): é indicada se a VPP com máscara não for efetiva, se houver necessidade de massagem cardíaca ou em situações específicas (hérnia diafragmática); não é o primeiro passo.\n\nCompressões torácicas (B): só começam se a FC permanecer < 60 bpm após 30 segundos de VPP efetiva com cânula traqueal; sem ventilação adequada, a massagem não resolve a causa (hipóxia).\n\nTransportar em cateter nasal (C): o RN em apneia precisa de ventilação com pressão positiva já; oxigênio por cateter não ventila. O transporte só ocorre após estabilização.",
    "reference": "Sociedade Brasileira de Pediatria — Programa de Reanimação Neonatal: Reanimação do prematuro < 34 semanas em sala de parto (diretrizes 2022)",
    "tags": [
      "reanimação neonatal",
      "prematuridade",
      "ventilação com pressão positiva",
      "neonatologia"
    ],
    "tip": "RN em apneia: VPP no minuto de ouro. Prematuro < 34 semanas: saco plástico e ventilador em T."
  },
  {
    "id": "hevv2026-22",
    "topography": "11",
    "topic": "Cardiopatias congênitas",
    "module": "Pediatria",
    "text": "Em exame de rotina de um escolar, o pediatra ausculta sopro sistólico ejetivo em borda esternal esquerda baixa, ++/6+. A intensidade do sopro diminui quando a criança fica em ortostatismo. Não há outras alterações ao exame físico.\n\nDiante do achado, assinale a conduta MAIS adequada:",
    "options": [
      "(A) Deve ser solicitado ecocardiograma, dado o provável diagnóstico de comunicação interventricular.",
      "(B) Não deve ser solicitado qualquer exame adicional, uma vez que o diagnóstico mais provável é de prolapso de valva mitral.",
      "(C) Deve-se tranquilizar paciente e familiares ante o achado de sopro inocente, não sendo necessário exame complementar.",
      "(D) Devem ser solicitados eletrocardiograma e radiografia torácica, sendo persistência do canal arterial o diagnóstico mais provável."
    ],
    "correctAnswer": 2,
    "explanation": "Sopro sistólico ejetivo, suave (grau 2), em borda esternal esquerda baixa/mesocárdio, que diminui ao ficar de pé, em criança assintomática com o restante do exame normal: sopro inocente (sopro de Still, vibratório). Os sopros inocentes são sistólicos (exceto o zumbido venoso), de baixa intensidade (≤ 3), sem frêmito, variam com a posição e não têm outras alterações associadas. A conduta é tranquilizar a família, sem exames.",
    "commentary": "CIV (A): o sopro da CIV é holossistólico (regurgitativo), geralmente rude e de maior intensidade, frequentemente com frêmito, e não diminui com o ortostatismo.\n\nProlapso de valva mitral (B): manifesta-se com clique mesossistólico e sopro telessistólico em foco mitral, que aumenta (e se antecipa) ao ficar de pé.\n\nPersistência do canal arterial (D): o sopro é contínuo ('em maquinaria'), em região infraclavicular esquerda.",
    "reference": "Tratado de Pediatria da SBP — Sopros cardíacos na infância; Nelson — Tratado de Pediatria",
    "tags": [
      "sopro inocente",
      "cardiologia pediátrica",
      "ausculta cardíaca",
      "puericultura"
    ]
  },
  {
    "id": "hevv2026-23",
    "topography": "11",
    "topic": "Aleitamento materno",
    "module": "Pediatria",
    "text": "É CORRETO afirmar que o uso da substância abaixo determinará a suspensão da amamentação:",
    "options": [
      "(A) Propiltiouracil, utilizado 12 horas atrás.",
      "(B) Maconha, utilizada 6 horas atrás.",
      "(C) Risperidona, utilizada 24 horas atrás.",
      "(D) Cocaína, utilizada 36 horas atrás."
    ],
    "correctAnswer": 1,
    "explanation": "O THC da maconha é lipossolúvel, concentra-se no leite e tem eliminação prolongada; associa-se a sedação, pior sucção e possível prejuízo do desenvolvimento do lactente. O Ministério da Saúde orienta interromper a amamentação por, no mínimo, 24 horas após o uso ocasional — e o uso foi há 6 horas, ainda dentro dessa janela. O uso regular contraindica a amamentação, e a mãe deve ser apoiada para cessar o consumo.",
    "commentary": "Propiltiouracil (A): é compatível com a amamentação (passa pouco para o leite); é o antitireoidiano preferido no primeiro trimestre e seguro no aleitamento.\n\nRisperidona (C): antipsicótico considerado compatível, com monitoramento do lactente para sonolência e ganho de peso; não exige suspensão.\n\nCocaína 36 horas atrás (D): a recomendação de suspensão temporária após uso pontual é de cerca de 24 horas, já ultrapassada; o uso regular, porém, contraindica o aleitamento.",
    "reference": "Ministério da Saúde — Amamentação e uso de medicamentos e outras substâncias (2ª ed., 2014); SBP — Uso de medicamentos e outras substâncias pela mulher durante a amamentação (2017)",
    "tags": [
      "aleitamento materno",
      "drogas de abuso",
      "medicamentos na amamentação",
      "maconha"
    ]
  },
  {
    "id": "hevv2026-24",
    "topography": "1.1",
    "topic": "TCE",
    "module": "Pediatria",
    "text": "Pacientes com menos de 2 anos representam grupo de especial atenção nos casos de traumatismo cranioencefálico. O uso indiscriminado da tomografia computadorizada resulta em exposição desnecessária à radiação, e iniciativas como a da Pediatric Emergency Care Applied Research Network (PECARN) geraram algoritmos que auxiliam o médico a decidir quando solicitar neuroimagem.\n\nAcerca do traumatismo cranioencefálico em menores de 2 anos, assinale a alternativa CORRETA:",
    "options": [
      "(A) Lactente que apresenta abertura ocular ao comando verbal, choro irritado e retirada à dor tem tomografia de crânio recomendada.",
      "(B) Em menores de 2 anos com fratura de crânio palpável, a tomografia de crânio não está recomendada, sendo a radiografia simples o único exame necessário.",
      "(C) Perda de consciência maior que 5 segundos, isoladamente, não é critério para recomendação de tomografia de crânio.",
      "(D) Quedas de qualquer altura, independentemente da apresentação clínica, indicam tomografia em todos os pacientes com menos de 2 anos."
    ],
    "correctAnswer": 0,
    "explanation": "Pela regra PECARN para menores de 2 anos, a tomografia é recomendada (risco ≈ 4,4%) quando há Glasgow < 15, outros sinais de alteração do estado mental ou fratura de crânio palpável.\n\nNa escala de Glasgow pediátrica, abertura ocular ao comando verbal (3), choro irritado (4) e retirada à dor (4) somam 11 — Glasgow < 15, portanto com indicação de tomografia.",
    "commentary": "Fratura palpável (B): é critério de alto risco do PECARN, com indicação de tomografia; a radiografia simples não avalia lesão intracraniana.\n\nPerda de consciência > 5 segundos (C): é critério de risco intermediário; nesse grupo, a tomografia ou a observação são opções, conforme experiência do médico, múltiplos achados, piora clínica, idade < 3 meses e preferência dos pais. A afirmativa foi considerada incorreta pela banca.\n\nQualquer queda (D): só a queda de mecanismo grave (> 0,9 m em menores de 2 anos) entra como critério de risco intermediário; tomografia para todos contraria o objetivo da regra.",
    "reference": "Kuppermann N et al. — Regra PECARN (Lancet, 2009); SBP — Traumatismo cranioencefálico na criança",
    "tags": [
      "traumatismo cranioencefálico",
      "PECARN",
      "tomografia de crânio",
      "emergência pediátrica"
    ],
    "alert": "Ponto de discussão: pelo PECARN, perda de consciência > 5 segundos isolada é critério de risco intermediário, em que tomografia ou observação são opções — por isso a alternativa C também é defensável. A banca considerou apenas A.",
    "disputed": [
      2
    ]
  },
  {
    "id": "hevv2026-25",
    "topography": "11",
    "topic": "Maus-tratos infantis",
    "module": "Pediatria",
    "text": "Durante o plantão, o médico é chamado para atender um lactente de 3 meses, profundamente irritadiço, que não se consola. A mãe relata que, há cerca de 6 horas, a criança caiu de uma altura de cerca de 20 centímetros, sem vômitos, sonolência ou dificuldade respiratória. Ao exame físico, o médico nota sinais sugestivos de hemorragia retiniana.\n\nAcerca da abordagem da situação, assinale a alternativa CORRETA:",
    "options": [
      "(A) Nos casos em que há suspeita de abuso, maus-tratos ou negligência, a notificação é compulsória.",
      "(B) O médico deve fazer amplo diagnóstico diferencial antes de proceder à notificação, preservando os direitos da mãe e evitando falsa comunicação de crime.",
      "(C) O médico deve acionar imediatamente a força policial, bastando a confecção de boletim de ocorrência e o registro em prontuário para que seu dever ético para com o paciente esteja cumprido.",
      "(D) Só se deve suspeitar de síndrome do bebê sacudido após a realização de exames de neuroimagem."
    ],
    "correctAnswer": 0,
    "explanation": "Lactente de 3 meses com irritabilidade intensa e hemorragia retiniana após 'queda' de baixa altura: a história é incompatível com a gravidade e sugere trauma craniano abusivo (síndrome do bebê sacudido). Pelo Estatuto da Criança e do Adolescente (art. 13 e 245) e pela portaria de notificação compulsória, a simples SUSPEITA de violência contra criança obriga a notificação (ficha do SINAN) e a comunicação ao Conselho Tutelar, sem necessidade de confirmação.\n\nAo mesmo tempo, o paciente deve ser protegido e investigado: neuroimagem, fundoscopia formal, radiografias de esqueleto e exames de coagulação.",
    "commentary": "Esperar o diagnóstico diferencial completo (B): a lei exige notificar a suspeita; atrasar pode expor a criança a nova agressão. Notificação não é acusação de crime.\n\nApenas polícia e prontuário (C): o dever inclui atendimento, proteção da criança, notificação ao SINAN e comunicação ao Conselho Tutelar; a polícia é acionada conforme o caso, mas não substitui essas medidas.\n\nSuspeita só após neuroimagem (D): a suspeita é clínica (história incompatível, hemorragia retiniana, idade); a imagem confirma lesões, mas não é pré-requisito para suspeitar e notificar.",
    "reference": "Estatuto da Criança e do Adolescente (Lei 8.069/1990, arts. 13 e 245); SBP — Manual de Atendimento às Crianças e Adolescentes Vítimas de Violência (2ª ed., 2018)",
    "tags": [
      "maus-tratos infantis",
      "trauma craniano abusivo",
      "notificação compulsória",
      "ECA"
    ]
  },
  {
    "id": "hevv2026-26",
    "topography": "11",
    "topic": "Icterícia neonatal",
    "module": "Pediatria",
    "text": "Mãe procura atendimento para recém-nascido de 16 dias que apresenta icterícia em escleras, face e porção superior do tronco. Relata que a criança permanece levemente ictérica desde o 6º dia de vida e nunca teve níveis de fototerapia. O aleitamento materno está bem estabelecido, o ganho ponderal é adequado e o padrão de eliminações é fisiológico.\n\nAcerca da situação apresentada, assinale a alternativa CORRETA:",
    "options": [
      "(A) Deve-se iniciar fototerapia imediatamente, uma vez que o risco de necessidade de exsanguineotransfusão é exponencialmente maior na segunda semana de vida.",
      "(B) Diante de reticulocitose, deficiência de glicose-6-fosfato desidrogenase e deficiência de piruvato quinase tornam-se diagnósticos diferenciais importantes neste contexto.",
      "(C) O padrão citado descreve uma icterícia fisiológica típica.",
      "(D) A exposição direta à luz solar é o tratamento mais indicado nessas situações."
    ],
    "correctAnswer": 1,
    "explanation": "Icterícia que persiste além de 14 dias no RN a termo é icterícia prolongada e deve ser investigada: bilirrubina total e frações (afastar colestase, que exige investigação urgente), hemograma com reticulócitos, tipagem/Coombs, triagem neonatal (hipotireoidismo, G6PD) e exame de urina.\n\nO bebê está bem, em aleitamento eficaz e com fezes e urina normais — o mais provável é icterícia do leite materno, um diagnóstico de exclusão. Se houver reticulocitose, há hemólise, e as enzimopatias (deficiência de G6PD e de piruvato quinase) passam a ser diferenciais importantes.",
    "commentary": "Fototerapia imediata (A): a indicação depende do nível de bilirrubina para a idade; o risco de exsanguineotransfusão é maior na primeira semana, não na segunda.\n\nIcterícia fisiológica (C): a fisiológica surge após 24 horas, tem pico no 3º–5º dia e regride até cerca de 10–14 dias; persistir até o 16º dia caracteriza icterícia prolongada.\n\nBanho de sol (D): não é recomendado — eficácia não comprovada e risco de queimaduras, hipertermia e desidratação.",
    "reference": "SBP — Icterícia no recém-nascido com idade gestacional ≥ 35 semanas (2021); NICE — Neonatal jaundice (CG98)",
    "tags": [
      "icterícia neonatal",
      "icterícia prolongada",
      "deficiência de G6PD",
      "neonatologia"
    ]
  },
  {
    "id": "hevv2026-27",
    "topography": "14",
    "topic": "Parada cardiorrespiratória",
    "module": "Pediatria",
    "text": "No tocante à reanimação em pediatria, assinale a alternativa CORRETA:",
    "options": [
      "(A) No atendimento com apenas um socorrista, a proporção entre compressões e ventilações será de 30 para 2.",
      "(B) A carga inicial para choques no caso de desfibrilação é de 10 joules por quilo, não se devendo exceder a carga máxima utilizada em adultos.",
      "(C) Devido à grande ocorrência de paradas por hipóxia em crianças, pacientes desta população devem sempre receber cânula traqueal já no primeiro ciclo.",
      "(D) O uso de atropina deve sempre anteceder o uso de adrenalina em ritmos não chocáveis na população pediátrica."
    ],
    "correctAnswer": 0,
    "explanation": "No suporte básico de vida pediátrico (após o período neonatal), a relação compressão:ventilação é 30:2 com um socorrista e 15:2 com dois socorristas. Com via aérea avançada, as compressões são contínuas e a ventilação é de 1 a cada 2–3 segundos (20–30/min).",
    "commentary": "Carga de 10 J/kg (B): a desfibrilação pediátrica começa com 2 J/kg, depois 4 J/kg, podendo aumentar até 10 J/kg ou a dose de adulto, o que for menor.\n\nIntubação no primeiro ciclo (C): a ventilação com bolsa-válvula-máscara é eficaz e preferida inicialmente; a via aérea avançada não deve interromper as compressões e não é obrigatória no primeiro ciclo.\n\nAtropina antes da adrenalina (D): a droga dos ritmos não chocáveis é a adrenalina (0,01 mg/kg), o mais precoce possível; a atropina não faz parte do algoritmo de PCR.",
    "reference": "PALS — AHA 2020 (atualização 2025); Diretriz da SBC de Ressuscitação Cardiopulmonar",
    "tags": [
      "reanimação cardiopulmonar pediátrica",
      "PALS",
      "parada cardiorrespiratória",
      "emergência pediátrica"
    ]
  },
  {
    "id": "hevv2026-28",
    "topography": "4.1",
    "topic": "Lesão renal aguda",
    "module": "Pediatria",
    "text": "Criança de 4 anos dá entrada no pronto-socorro importantemente desidratada. O pai relata diarreia sanguinolenta de grande volume iniciada há poucas horas, e a criança está prostrada e inapetente. Cerca de uma semana antes, teve 'intoxicação alimentar'. A criança está pálida, com manchas avermelhadas espalhadas pelo corpo, oligúrica e com níveis tensionais elevados.\n\nDiante do exposto, o diagnóstico MAIS provável é:",
    "options": [
      "(A) Glomerulonefrite pós-estreptocócica.",
      "(B) Síndrome nefrótica.",
      "(C) Síndrome hemolítico-urêmica.",
      "(D) Síndrome de Alport."
    ],
    "correctAnswer": 2,
    "explanation": "Pré-escolar com diarreia sanguinolenta após gastroenterite (provavelmente por Escherichia coli produtora de toxina Shiga, O157:H7) que evolui com palidez (anemia hemolítica microangiopática), petéquias/manchas (plaquetopenia) e lesão renal aguda (oligúria, hipertensão): síndrome hemolítico-urêmica típica, principal causa de lesão renal aguda na infância.\n\nTratamento de suporte: hidratação cuidadosa, controle pressórico, transfusão se necessário e diálise quando indicada. Antibióticos e antidiarreicos são evitados por aumentarem a liberação de toxina.",
    "commentary": "Glomerulonefrite pós-estreptocócica (A): ocorre 1–3 semanas após faringite ou 3–6 semanas após piodermite, com hematúria, edema e hipertensão, mas sem anemia hemolítica, plaquetopenia ou diarreia sanguinolenta.\n\nSíndrome nefrótica (B): edema, proteinúria maciça e hipoalbuminemia, geralmente sem hipertensão e sem hemólise.\n\nSíndrome de Alport (D): doença genética do colágeno IV com hematúria persistente, surdez neurossensorial e alterações oculares, de evolução crônica.",
    "reference": "Nelson — Tratado de Pediatria; SBP — Síndrome hemolítico-urêmica (Departamento de Nefrologia)",
    "tags": [
      "síndrome hemolítico-urêmica",
      "diarreia sanguinolenta",
      "lesão renal aguda",
      "nefrologia pediátrica"
    ]
  },
  {
    "id": "hevv2026-29",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "Lactente de 6 meses apresenta-se febril, com esforço respiratório progressivo e dessaturação. Sua irmã de 4 anos está 'gripada', sem complicações. Pai e mãe são asmáticos. Em casa, recebeu paracetamol para controle da febre, mas, pela piora, foi levado ao pronto-socorro. Teste rápido evidencia vírus sincicial respiratório nas secreções.\n\nAcerca do tratamento, assinale a alternativa CORRETA:",
    "options": [
      "(A) Salbutamol é a medida mais efetiva para o tratamento do quadro.",
      "(B) Suporte ventilatório e hidratação são as medidas mais efetivas na abordagem desse paciente.",
      "(C) O uso imediato de antivirais, como ribavirina e oseltamivir, está indicado.",
      "(D) O uso de claritromicina está indicado."
    ],
    "correctAnswer": 1,
    "explanation": "Bronquiolite viral aguda por VSR em lactente. O tratamento é de suporte: oxigênio para manter SpO₂ ≥ 90–92%, suporte ventilatório quando necessário (cânula nasal de alto fluxo, CPAP, ventilação invasiva nos graves), hidratação/nutrição adequadas (via oral, sonda ou venosa), aspiração nasal e posicionamento.\n\nNenhuma medicação mostrou mudar desfechos de forma consistente.",
    "commentary": "Salbutamol (A): não é recomendado de rotina na bronquiolite; não reduz internação nem tempo de doença. A história familiar de asma não muda isso no primeiro episódio.\n\nAntivirais (C): oseltamivir trata influenza, não VSR; a ribavirina é reservada para situações excepcionais (imunossuprimidos graves).\n\nClaritromicina (D): antibióticos não têm papel na bronquiolite viral sem infecção bacteriana associada.",
    "reference": "SBP — Diretrizes para o manejo da infecção causada pelo vírus sincicial respiratório (2017); AAP — Clinical Practice Guideline: Bronchiolitis (2014)",
    "tags": [
      "bronquiolite",
      "vírus sincicial respiratório",
      "pneumologia pediátrica",
      "suporte ventilatório"
    ]
  },
  {
    "id": "hevv2026-30",
    "topography": "10",
    "topic": "Sífilis",
    "module": "Pediatria",
    "text": "O recrudescimento dos casos de sífilis congênita tem sido objeto de grande preocupação para os serviços de saúde no Brasil. Pré-natal inadequado, despreparo no reconhecimento e seguimento dos casos, dificuldade de acesso à penicilina e baixa compreensão da gravidade pela gestante estão entre os principais desafios.\n\nSobre a abordagem da sífilis congênita, assinale a alternativa CORRETA:",
    "options": [
      "(A) Ceftriaxona é a droga de primeira escolha no tratamento da neurossífilis congênita.",
      "(B) Nos casos de sífilis gestacional adequadamente tratada, com queda de pelo menos dois títulos de VDRL, internação com tratamento por 10 dias é necessária mesmo para recém-nascidos assintomáticos.",
      "(C) Punção lombar pode ser dispensada nos casos em que o ultrassom transfontanela não apresentar alterações.",
      "(D) Punção lombar é obrigatória nos casos de sífilis gestacional inadequadamente tratada, para afastar a hipótese de neurossífilis."
    ],
    "correctAnswer": 3,
    "explanation": "Pelo PCDT de IST do Ministério da Saúde, todo RN de mãe com sífilis não tratada ou tratada de forma não adequada é notificado como caso de sífilis congênita e deve ser investigado com hemograma, VDRL de sangue periférico, radiografia de ossos longos e punção lombar (VDRL, células e proteínas no líquor), para afastar neurossífilis e definir o tratamento (penicilina cristalina por 10 dias se houver neurossífilis).",
    "commentary": "Ceftriaxona (A): a droga de escolha para neurossífilis congênita é a penicilina G cristalina por 10 dias; a ceftriaxona é alternativa apenas em falta de penicilina.\n\nMãe adequadamente tratada (B): RN assintomático, com VDRL não reagente ou menor que o materno em duas diluições, não precisa de tratamento nem internação de 10 dias, apenas seguimento clínico e laboratorial.\n\nDispensar a punção pelo ultrassom (C): o ultrassom transfontanela não avalia o líquor; a neurossífilis é diagnóstico liquórico.",
    "reference": "Ministério da Saúde — Protocolo Clínico e Diretrizes Terapêuticas para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "sífilis congênita",
      "neurossífilis",
      "punção lombar",
      "infectologia pediátrica"
    ]
  },
  {
    "id": "hevv2026-31",
    "module": "Ginecologia e Obstetrícia",
    "text": "Durante uma cirurgia pélvica, o cirurgião deve identificar corretamente os principais vasos sanguíneos da região para evitar complicações.\n\nCom relação à anatomia vascular da pelve, assinale a alternativa CORRETA:",
    "options": [
      "(A) A artéria epigástrica inferior é ramo da artéria ilíaca interna.",
      "(B) A artéria pudenda interna é ramo da artéria ilíaca externa.",
      "(C) A veia ilíaca comum esquerda situa-se medialmente à artéria ilíaca comum esquerda.",
      "(D) A veia ovariana direita drena principalmente para a veia renal direita."
    ],
    "correctAnswer": 2,
    "explanation": "A veia cava inferior fica à direita da aorta. Por isso, a veia ilíaca comum esquerda percorre um trajeto mais longo e passa medialmente (e posteriormente) à artéria ilíaca comum esquerda até cruzar por trás da artéria ilíaca comum direita para chegar à cava. Esse cruzamento explica a compressão da veia ilíaca comum esquerda (síndrome de May-Thurner) e a maior frequência de TVP no membro inferior esquerdo.",
    "commentary": "Artéria epigástrica inferior (A): é ramo da artéria ilíaca externa, logo antes do ligamento inguinal (referência anatômica das hérnias diretas e indiretas).\n\nArtéria pudenda interna (B): é ramo da divisão anterior da artéria ilíaca interna; irriga o períneo.\n\nVeia ovariana direita (D): drena diretamente na veia cava inferior; é a veia ovariana esquerda que drena para a veia renal esquerda.",
    "reference": "Moore — Anatomia Orientada para a Clínica; Netter — Atlas de Anatomia Humana",
    "tags": [
      "anatomia pélvica",
      "vasos ilíacos",
      "anatomia cirúrgica",
      "ginecologia"
    ]
  },
  {
    "id": "hevv2026-32",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Ginecologia e Obstetrícia",
    "text": "O câncer de mama é uma das neoplasias mais comuns entre as mulheres, e seu diagnóstico precoce é fundamental para o sucesso do tratamento.\n\nCom relação ao rastreamento do câncer de mama, assinale a alternativa INCORRETA:",
    "options": [
      "(A) Aproximadamente 10 a 50% dos cânceres detectados na mamografia não são palpáveis.",
      "(B) O exame físico detecta 10 a 20% dos cânceres não observados na imagem radiográfica.",
      "(C) Mulheres com mutação BRCA devem iniciar rastreamento anual a partir dos 35 anos.",
      "(D) Massas são mais fáceis de palpar em mulheres mais velhas, com mamas mais gordurosas."
    ],
    "correctAnswer": 2,
    "explanation": "A questão pede a INCORRETA. Em portadoras de mutação BRCA1/2, o rastreamento de alto risco começa mais cedo: ressonância magnética anual a partir dos 25 anos e mamografia anual a partir dos 30 anos (FEBRASGO/CBR/SBM; NCCN). Começar aos 35 anos é tardio para esse grupo.",
    "commentary": "Cânceres não palpáveis (A): correta — boa parte dos tumores rastreados é detectada antes de ser palpável, o que justifica a mamografia.\n\nExame físico (B): correta — o exame clínico identifica uma parcela de tumores que a mamografia não mostra (principalmente em mamas densas), por isso complementa a imagem.\n\nMamas gordurosas (D): correta — com a substituição do tecido glandular por gordura após a menopausa, nódulos ficam mais fáceis de palpar e de ver na mamografia.",
    "reference": "Recomendações do Colégio Brasileiro de Radiologia, SBM e FEBRASGO para rastreamento do câncer de mama (2023); NCCN — Genetic/Familial High-Risk Assessment: Breast, Ovarian and Pancreatic",
    "tags": [
      "câncer de mama",
      "rastreamento",
      "BRCA",
      "mastologia"
    ]
  },
  {
    "id": "hevv2026-33",
    "topography": "5.1",
    "topic": "Climatério e menopausa",
    "module": "Ginecologia e Obstetrícia",
    "text": "O climatério é um período de transição na vida da mulher, caracterizado por alterações hormonais significativas que antecedem e sucedem a menopausa, com várias manifestações clínicas que podem afetar a qualidade de vida.\n\nSobre o climatério, assinale a alternativa CORRETA:",
    "options": [
      "(A) Os fogachos e a sudorese noturna afetam cerca de 75% das mulheres na perimenopausa e podem persistir por 10 anos ou mais.",
      "(B) A síndrome geniturinária da menopausa inclui atrofia vulvovaginal sintomática, afetando cerca de 10% das mulheres após a menopausa.",
      "(C) As disfunções sexuais têm etiologia multifatorial e são incomuns em mulheres entre 50 e 60 anos de idade.",
      "(D) O aumento da massa óssea e a osteoporose são os principais fatores de risco para fraturas na pós-menopausa."
    ],
    "correctAnswer": 0,
    "explanation": "Os sintomas vasomotores (fogachos e suores noturnos) são a queixa mais característica do climatério, presentes em cerca de 75–80% das mulheres na transição menopausal. Duram em média 7 anos (estudo SWAN) e, em parte das mulheres, persistem por 10 anos ou mais.",
    "commentary": "Síndrome geniturinária (B): é muito frequente — afeta cerca de 50% ou mais das mulheres na pós-menopausa — e, ao contrário dos fogachos, tende a ser progressiva se não tratada.\n\nDisfunções sexuais (C): são de fato multifatoriais, mas comuns nessa faixa etária (queda de desejo, dispareunia pela atrofia).\n\nAumento da massa óssea (D): na pós-menopausa há perda, não aumento, de massa óssea; a baixa densidade mineral e a osteoporose é que elevam o risco de fratura.",
    "reference": "FEBRASGO — Manual de Climatério; The Menopause Society — Position Statement on Hormone Therapy (2022); Estudo SWAN",
    "tags": [
      "climatério",
      "fogacho",
      "síndrome geniturinária da menopausa",
      "menopausa"
    ]
  },
  {
    "id": "hevv2026-34",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "O planejamento familiar é um dos pilares da saúde sexual e reprodutiva, permitindo que mulheres exerçam o direito de decidir sobre o número e o momento de ter filhos.\n\nCom relação à contracepção de emergência, assinale a afirmativa INCORRETA:",
    "options": [
      "(A) A eficácia da contracepção de emergência com DIU de cobre é de 100% quando o dispositivo é inserido até 5 dias após o coito.",
      "(B) O principal mecanismo de ação do levonorgestrel isolado para contracepção de emergência consiste no atraso da ovulação.",
      "(C) Náuseas e vômitos ocorrem com mais frequência com o uso isolado do levonorgestrel do que com o esquema com anticoncepcional oral combinado.",
      "(D) Com o uso isolado de levonorgestrel, a taxa de gravidez é de cerca de 1% em mulheres tratadas nas primeiras 72 horas após a relação sexual."
    ],
    "correctAnswer": 2,
    "explanation": "A questão pede a INCORRETA. O levonorgestrel isolado (1,5 mg) é muito mais bem tolerado que o método de Yuzpe (anticoncepcional combinado em doses altas): náuseas em cerca de 20% contra cerca de 50%, e vômitos em cerca de 5% contra cerca de 20%. Por isso, é o método hormonal de escolha. A afirmativa inverte a relação.",
    "commentary": "DIU de cobre (A): considerada correta pela banca — é o método de emergência mais eficaz, com falha em torno de 0,1%. A rigor a eficácia não é exatamente 100%, mas é praticamente total.\n\nMecanismo do levonorgestrel (B): correta — bloqueia ou atrasa o pico de LH e a ovulação; não tem efeito após a fecundação.\n\nTaxa de gravidez de cerca de 1% (D): correta — usado nas primeiras 72 horas, a taxa de gestação fica em torno de 1–2%, e a eficácia é maior quanto mais cedo for tomado.",
    "reference": "Ministério da Saúde — Anticoncepção de Emergência: perguntas e respostas para profissionais de saúde (2011); OMS — Critérios Médicos de Elegibilidade para Uso de Contraceptivos (2015)",
    "tags": [
      "contracepção de emergência",
      "levonorgestrel",
      "DIU de cobre",
      "planejamento familiar"
    ]
  },
  {
    "id": "hevv2026-35",
    "topography": "10",
    "topic": "Infecções sexualmente transmissíveis",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente com úlcera genital única, dolorosa, profunda, com fundo purulento e bordas escavadas, associada a linfadenopatia inguinal flutuante.\n\nNesse contexto, assinale a alternativa CORRETA:",
    "options": [
      "(A) O diagnóstico mais provável é sífilis primária; deve-se administrar penicilina benzatina 2,4 milhões de unidades IM em dose única.",
      "(B) O diagnóstico mais provável é cancroide; deve-se administrar azitromicina 1 g VO em dose única.",
      "(C) O diagnóstico mais provável é herpes genital; deve-se administrar aciclovir 400 mg VO de 8/8 horas por 7 a 10 dias.",
      "(D) O diagnóstico mais provável é linfogranuloma venéreo; deve-se administrar eritromicina 500 mg VO de 6/6 horas por 21 dias."
    ],
    "correctAnswer": 1,
    "explanation": "Úlcera dolorosa, de fundo sujo/purulento, bordas irregulares e escavadas, com bubão inguinal que flutua (e pode fistulizar por orifício único): cancroide (cancro mole), causado por Haemophilus ducreyi. Pelo PCDT de IST, o tratamento é azitromicina 1 g VO em dose única (alternativa: ceftriaxona 250 mg IM dose única ou ciprofloxacino). Bubões flutuantes podem ser aspirados com agulha, não incisados.",
    "commentary": "Sífilis primária (A): o cancro duro é geralmente único, indolor, de base endurecida e fundo limpo, com adenopatia não dolorosa e não flutuante.\n\nHerpes genital (C): vesículas agrupadas que formam úlceras rasas, múltiplas e dolorosas, sem bubão flutuante.\n\nLinfogranuloma venéreo (D): a lesão de inoculação é pequena e passa despercebida; predomina a adenopatia inguinal que fistuliza por múltiplos orifícios ('bico de regador'). O tratamento de escolha é doxiciclina por 21 dias.",
    "reference": "Ministério da Saúde — Protocolo Clínico e Diretrizes Terapêuticas para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "cancroide",
      "úlcera genital",
      "infecções sexualmente transmissíveis",
      "azitromicina"
    ]
  },
  {
    "id": "hevv2026-36",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 31 anos, primigesta, com 34 semanas, sem comorbidades, comparece à maternidade com queixa de cefaleia. Nega escotomas ou epigastralgia. Ao exame: bom estado geral, PA 140 × 90 mmHg, altura uterina 32 cm, dinâmica uterina ausente, BCF 140 bpm.\n\nExames:\n• Relação proteína/creatinina urinária: 0,40\n• Creatinina: 0,6 mg/dL\n• Hemoglobina: 12,1 g/dL\n• Plaquetas: 152.000/mm³\n• Bilirrubina total: 0,6 mg/dL\n• TGO: 32 U/L\n\nMedicada com paracetamol. Após 4 horas de observação, está assintomática, com PA 140 × 90 mmHg. Ultrassonografia obstétrica sem alterações.\n\nQual o diagnóstico MAIS PROVÁVEL neste momento?",
    "options": [
      "(A) Hipertensão gestacional.",
      "(B) Pré-eclâmpsia sem critério de gravidade.",
      "(C) Iminência de eclâmpsia.",
      "(D) Síndrome HELLP."
    ],
    "correctAnswer": 1,
    "explanation": "Hipertensão (PA ≥ 140 × 90 mmHg confirmada em duas medidas com 4 horas de intervalo) surgida após 20 semanas, com proteinúria significativa (relação proteína/creatinina ≥ 0,3): pré-eclâmpsia.\n\nNão há critérios de gravidade: PA < 160 × 110 mmHg, cefaleia que cedeu com analgésico, sem sintomas visuais ou epigastralgia, plaquetas > 100.000, função renal e enzimas hepáticas normais, e feto sem alterações.",
    "commentary": "Hipertensão gestacional (A): seria o diagnóstico se não houvesse proteinúria nem lesão de órgão-alvo; com relação P/C de 0,40, é pré-eclâmpsia.\n\nIminência de eclâmpsia (C): exige sinais neurológicos persistentes (cefaleia intensa refratária, escotomas, hiper-reflexia) ou epigastralgia; a cefaleia cedeu com paracetamol.\n\nSíndrome HELLP (D): exige hemólise, elevação de enzimas hepáticas e plaquetopenia (< 100.000); os exames estão normais.",
    "reference": "FEBRASGO — Pré-eclâmpsia nos seus diversos aspectos (2017); RBEHG — Pré-eclâmpsia: protocolo 2023; Ministério da Saúde — Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "pré-eclâmpsia",
      "síndromes hipertensivas da gestação",
      "proteinúria",
      "pré-natal de alto risco"
    ]
  },
  {
    "id": "hevv2026-37",
    "topography": "5.2",
    "topic": "Placenta prévia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 34 anos, G3P2A0, com 30 semanas de gestação, hipertensa em uso de metildopa 500 mg de 8/8 horas, é admitida na maternidade com sangramento vaginal. Ao exame: PA 140 × 80 mmHg, FC 80 bpm, altura uterina 28 cm, sem contrações uterinas, BCF 132 bpm e sangramento uterino volumoso, vermelho vivo, ao exame especular. A ultrassonografia mostra vitalidade fetal preservada, placenta corporal anterior recobrindo o orifício interno do colo e líquido amniótico normal.\n\nNesse contexto, assinale a alternativa CORRETA:",
    "options": [
      "(A) Os sangramentos causados por placenta prévia não apresentam padrão intermitente.",
      "(B) Os sangramentos causados por placenta prévia são acompanhados por hipertonia uterina.",
      "(C) A presença de espectro de acretismo placentário deve ser considerada.",
      "(D) Hipertensão arterial crônica é fator de risco para placentação prévia."
    ],
    "correctAnswer": 2,
    "explanation": "Placenta prévia (recobrindo o orifício interno) em multípara com placenta de inserção anterior: deve-se sempre considerar o espectro da placenta acreta, sobretudo se houver cesárea prévia (o principal fator de risco para acretismo é a associação placenta prévia + cicatriz uterina). A investigação é feita com ultrassonografia com Doppler e, se necessário, ressonância, para planejar o parto em centro de referência.",
    "commentary": "Padrão não intermitente (A): o sangramento da placenta prévia é tipicamente indolor, vermelho vivo, de início súbito e recorrente (intermitente, com episódios progressivamente maiores).\n\nHipertonia uterina (B): é característica do descolamento prematuro de placenta, não da placenta prévia, em que o útero tem tônus normal.\n\nHipertensão crônica (D): é fator de risco para descolamento prematuro de placenta; os fatores de risco para placenta prévia são cesárea/cirurgia uterina prévia, multiparidade, idade materna avançada, tabagismo, gestação múltipla e reprodução assistida.",
    "reference": "FEBRASGO — Placenta prévia e acretismo placentário (Protocolo FEBRASGO de Obstetrícia); FIGO — Placenta accreta spectrum disorders guidelines (2018)",
    "tags": [
      "placenta prévia",
      "acretismo placentário",
      "sangramento da segunda metade da gestação",
      "obstetrícia"
    ]
  },
  {
    "id": "hevv2026-38",
    "topography": "15",
    "topic": "Imunização",
    "module": "Ginecologia e Obstetrícia",
    "text": "Com base no calendário SBIm/PNI 2024–2025, assinale a alternativa INCORRETA:",
    "options": [
      "(A) A vacinação contra a febre amarela é normalmente contraindicada em gestantes. Porém, em situações em que o risco da infecção supera os riscos potenciais da vacinação, pode ser feita durante a gravidez.",
      "(B) A gestante é grupo de risco para complicações da infecção por influenza. A vacina está recomendada na sazonalidade do vírus, mesmo no primeiro trimestre da gestação.",
      "(C) A vacina dTpa está recomendada em todas as gestações a partir de 20 semanas. Mulheres que não receberam dTpa na gestação devem ser imunizadas no puerpério, o mais precocemente possível.",
      "(D) A vacina contra o vírus sincicial respiratório pode ser administrada entre 32 e 36 semanas de gestação, em dose única, não podendo ser coadministrada com as outras vacinas de rotina da gestante."
    ],
    "correctAnswer": 3,
    "explanation": "A questão pede a INCORRETA. A vacina contra o VSR para gestantes (proteína F estabilizada na pré-fusão, Abrysvo) é dada em dose única entre 32 e 36 semanas (o PNI passou a adotar a partir de 28 semanas), para proteger o lactente nos primeiros meses. Ela PODE ser coadministrada com as demais vacinas da gestação (dTpa, influenza, COVID-19), sem necessidade de intervalo.",
    "commentary": "Febre amarela (A): correta — vacina de vírus vivo, contraindicada em geral na gestação, mas pode ser aplicada em situações de surto/alto risco de exposição em que o benefício supera o risco.\n\nInfluenza (B): correta — vacina inativada, recomendada em qualquer idade gestacional na sazonalidade.\n\ndTpa (C): correta — uma dose a cada gestação a partir de 20 semanas; se não aplicada na gestação, fazer no puerpério o quanto antes.",
    "reference": "SBIm — Calendário de Vacinação da Gestante 2024/2025; Ministério da Saúde — Nota técnica de incorporação da vacina VSR para gestantes (2025)",
    "tags": [
      "vacinação na gestação",
      "vírus sincicial respiratório",
      "dTpa",
      "pré-natal"
    ]
  },
  {
    "id": "hevv2026-39",
    "topography": "5.2",
    "topic": "Assistência ao parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "As diretrizes de assistência ao parto normal definem o trauma perineal ou genital como aquele provocado por lacerações ou por episiotomia.\n\nCom relação ao trauma perineal durante o parto, assinale a alternativa CORRETA:",
    "options": [
      "(A) A laceração de primeiro grau atinge a pele, a mucosa vaginal e a musculatura perineal superficial.",
      "(B) A laceração de segundo grau inclui a ruptura de menos de 50% das fibras do esfíncter anal externo.",
      "(C) A laceração de terceiro grau 3b inclui a ruptura de mais de 50% das fibras do esfíncter anal externo.",
      "(D) A laceração de terceiro grau 3c inclui a ruptura do esfíncter anal interno e da mucosa retal."
    ],
    "correctAnswer": 2,
    "explanation": "Classificação das lacerações perineais (RCOG/Sultan), adotada pelas Diretrizes Nacionais de Assistência ao Parto Normal:\n• 1º grau: pele e/ou mucosa vaginal.\n• 2º grau: músculos do períneo, sem atingir o esfíncter anal.\n• 3º grau: esfíncter anal — 3a: < 50% do esfíncter externo; 3b: > 50% do esfíncter externo; 3c: esfíncter externo e interno.\n• 4º grau: esfíncteres e mucosa anorretal.",
    "commentary": "1º grau com musculatura (A): se atinge a musculatura perineal já é 2º grau.\n\n2º grau com esfíncter (B): qualquer lesão do esfíncter anal é de 3º grau (menos de 50% do externo = 3a).\n\n3c com mucosa retal (D): 3c é lesão do esfíncter externo e interno; quando há lesão da mucosa retal, é laceração de 4º grau.",
    "reference": "Ministério da Saúde — Diretrizes Nacionais de Assistência ao Parto Normal (2017); RCOG Green-top Guideline nº 29 — Third- and fourth-degree perineal tears (2015)",
    "tags": [
      "laceração perineal",
      "parto normal",
      "esfíncter anal",
      "assistência ao parto"
    ]
  },
  {
    "id": "hevv2026-40",
    "topography": "5.2",
    "topic": "Diabetes gestacional",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 41 anos, G2P1A0, sedentária e obesa, vem à consulta de pré-natal preocupada com o resultado do teste oral de tolerância à glicose com 75 g (TOTG), pois teve diabetes gestacional na gravidez anterior e ganhou 4 kg no último mês. Está com 28 semanas e traz o TOTG realizado há 2 semanas:\n• Jejum: 90 mg/dL\n• 1 hora: 179 mg/dL\n• 2 horas: 152 mg/dL\n\nA glicemia de jejum com 10 semanas de gestação foi de 91 mg/dL.\n\nNesse contexto, assinale a alternativa CORRETA:",
    "options": [
      "(A) Ela não possui diabetes gestacional, mas deve iniciar dieta e atividade física.",
      "(B) Ela possui diabetes pré-gestacional e deve iniciar dieta e atividade física.",
      "(C) Ela possui diabetes gestacional e deve iniciar dieta e insulina NPH à noite.",
      "(D) Ela possui diabetes gestacional e deve iniciar dieta e mapa glicêmico domiciliar."
    ],
    "correctAnswer": 0,
    "explanation": "Critérios de diabetes gestacional (IADPSG/OMS, adotados no Brasil): qualquer valor do TOTG 75 g igual ou acima de jejum 92 mg/dL, 1 hora 180 mg/dL ou 2 horas 153 mg/dL; ou glicemia de jejum entre 92 e 125 mg/dL no primeiro trimestre.\n\nTodos os valores da paciente ficaram imediatamente abaixo dos pontos de corte (90, 179 e 152), e a glicemia de jejum do início da gestação foi 91. Portanto, não há diabetes gestacional. Pelo alto risco (idade, obesidade, sedentarismo, DMG prévio, ganho de peso excessivo), devem ser reforçadas orientação nutricional e atividade física.",
    "commentary": "Diabetes pré-gestacional (B): exigiria glicemia de jejum ≥ 126 mg/dL, HbA1c ≥ 6,5% ou glicemia ao acaso ≥ 200 mg/dL com sintomas.\n\nDiabetes gestacional com insulina (C) ou com mapa glicêmico (D): os valores não atingem os critérios diagnósticos; além disso, mesmo no DMG a insulina só entra se a dieta e a atividade física não alcançarem as metas.",
    "reference": "OPAS/Ministério da Saúde/FEBRASGO/SBD — Rastreamento e Diagnóstico de Diabetes Mellitus Gestacional no Brasil (2016); Diretriz da SBD (2024)",
    "tags": [
      "diabetes gestacional",
      "TOTG",
      "pré-natal",
      "rastreamento"
    ]
  },
  {
    "id": "hevv2026-41",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Considere as afirmativas a seguir sobre a Atenção Domiciliar (AD) e assinale V para as verdadeiras e F para as falsas.\n\n( ) A estratificação em modalidades (AD1, AD2, AD3) relaciona a complexidade do cuidado e a necessidade de recursos.\n( ) O plano de cuidados deve ser pactuado com paciente/família e revisado periodicamente.\n( ) Paciente instável hemodinamicamente, que necessita de equipamentos e/ou procedimentos especiais, é candidato típico a AD1.\n( ) A equipe deve definir responsável familiar e orientar cuidador quando necessário.\n\nAssinale a sequência CORRETA de respostas:",
    "options": [
      "(A) V – V – F – V",
      "(B) V – F – F – V",
      "(C) V – V – F – V",
      "(D) F – V – V – F"
    ],
    "correctAnswer": 0,
    "explanation": "1ª (V): pela Portaria GM/MS 825/2016 (Programa Melhor em Casa), as modalidades AD1, AD2 e AD3 são definidas pela complexidade do cuidado, pela frequência de visitas e pelos recursos necessários. AD1 fica com a Atenção Básica (pacientes estáveis, visitas menos frequentes); AD2 e AD3 com as equipes multiprofissionais de atenção domiciliar (EMAD/EMAP), sendo AD3 para quem precisa de equipamentos/procedimentos especiais.\n\n2ª (V): o plano de cuidados é construído com paciente e família e revisado conforme a evolução.\n\n3ª (F): instabilidade hemodinâmica com necessidade de cuidado intensivo é critério de exclusão da AD (indica internação); paciente estável que necessita de equipamentos especiais é AD3, não AD1.\n\n4ª (V): a AD exige um cuidador identificado, orientado e apoiado pela equipe.",
    "commentary": "B (V–F–F–V): considera falsa a afirmativa sobre o plano de cuidados pactuado, que é correta.\n\nD (F–V–V–F): erra a estratificação por modalidades e considera correta a inclusão de paciente instável em AD1.\n\nObservação: as alternativas A e C trazem exatamente a mesma sequência (V–V–F–V) — erro de digitação da prova. A banca deu A como gabarito; aqui as duas são aceitas.",
    "reference": "Portaria GM/MS nº 825/2016 (Atenção Domiciliar no SUS); Ministério da Saúde — Caderno de Atenção Domiciliar, volume 1 (2012)",
    "tags": [
      "atenção domiciliar",
      "programa melhor em casa",
      "atenção primária",
      "SUS"
    ],
    "alsoAccepted": [
      2
    ]
  },
  {
    "id": "hevv2026-42",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "A respeito de ferramentas de abordagem familiar, correlacione a COLUNA II com a COLUNA I.\n\nCOLUNA I\n1. Genograma\n2. Ecomapa\n3. APGAR familiar\n4. Ciclo vital\n\nCOLUNA II\n( ) Funcionalidade/satisfação familiar (adaptação, parceria, crescimento, afeto, resolutividade).\n( ) Eventos marcantes e sua relação temporal com adoecimento/estratégias de enfrentamento.\n( ) Rede e intensidade dos vínculos com serviços, escola, trabalho, vizinhança.\n( ) Estruturas e laços familiares ao longo de gerações (comorbidades hereditárias, papéis).\n\nAssinale a sequência CORRETA de respostas em relação à COLUNA II.",
    "options": [
      "(A) 2 – 4 – 3 – 1",
      "(B) 3 – 4 – 2 – 1",
      "(C) 1 – 3 – 4 – 2",
      "(D) 3 – 2 – 1 – 4"
    ],
    "correctAnswer": 1,
    "explanation": "• APGAR familiar (3): questionário de 5 itens — Adaptação, Parceria (Partnership), Crescimento (Growth), Afeto e Resolutividade — que mede a satisfação do indivíduo com o funcionamento da família.\n• Ciclo vital (4): fases pelas quais a família passa (formação do casal, filhos pequenos, adolescentes, saída dos filhos, envelhecimento), com transições e eventos marcantes que se relacionam ao adoecimento e às formas de enfrentamento.\n• Ecomapa (2): mostra as relações da família com o meio — serviços de saúde, escola, trabalho, igreja, vizinhança — e a intensidade desses vínculos.\n• Genograma (1): representação gráfica da estrutura familiar em pelo menos três gerações, com doenças, padrões de repetição e papéis.\n\nSequência: 3 – 4 – 2 – 1.",
    "commentary": "A (2 – 4 – 3 – 1): troca APGAR e ecomapa.\n\nC (1 – 3 – 4 – 2): atribui ao genograma a funcionalidade familiar, que é avaliada pelo APGAR.\n\nD (3 – 2 – 1 – 4): troca ecomapa, genograma e ciclo vital nas três últimas posições.",
    "reference": "Gusso & Lopes — Tratado de Medicina de Família e Comunidade (2ª ed.); Ministério da Saúde — Cadernos de Atenção Básica",
    "tags": [
      "abordagem familiar",
      "genograma",
      "ecomapa",
      "medicina de família e comunidade"
    ]
  },
  {
    "id": "hevv2026-43",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Idoso com doença pulmonar obstrutiva crônica, diabetes e doença renal crônica, em polifarmácia e seguimento com múltiplas especialidades, tem consultas recorrentes na unidade de pronto atendimento (UPA). Para melhorar a coordenação do cuidado, a equipe da Atenção Primária à Saúde (APS) busca qualificar o atendimento com algumas estratégias.\n\nDiante desse contexto, é INCORRETO afirmar:",
    "options": [
      "(A) Reuniões clínicas e plano terapêutico singular podem conciliar metas, revisar interações e alinhar responsabilidades com o paciente e a família.",
      "(B) Resumo clínico estruturado com contrarreferência efetiva e teleinterconsulta favorece continuidade e decisões compartilhadas.",
      "(C) Encaminhamento para um serviço de especialidades, com profissionais renomados e consultas sequenciais com os mesmos, sem retorno à APS, tende a melhorar a coordenação do cuidado.",
      "(D) Conciliação medicamentosa periódica com monitoramento de desfechos melhora a segurança e reduz eventos relacionados à polifarmácia."
    ],
    "correctAnswer": 2,
    "explanation": "A questão pede a INCORRETA. A coordenação do cuidado é atributo essencial da APS (Starfield): é a APS que organiza o percurso do usuário na rede, integra as informações dos vários especialistas e mantém o vínculo longitudinal. Encaminhar o paciente para a atenção especializada 'sem retorno à APS' fragmenta o cuidado, multiplica prescrições e piora justamente a coordenação — o contrário do que se pretende.",
    "commentary": "Reuniões clínicas e PTS (A): correta — o projeto terapêutico singular integra a equipe, o paciente e a família em metas comuns.\n\nContrarreferência e teleinterconsulta (B): correta — a comunicação entre níveis de atenção é a base da coordenação.\n\nConciliação medicamentosa (D): correta — revisar periodicamente a lista de medicamentos reduz interações e eventos adversos da polifarmácia.",
    "reference": "Starfield B — Atenção Primária: equilíbrio entre necessidades de saúde, serviços e tecnologia (2002); Política Nacional de Atenção Básica (Portaria nº 2.436/2017)",
    "tags": [
      "coordenação do cuidado",
      "atenção primária",
      "polifarmácia",
      "redes de atenção à saúde"
    ]
  },
  {
    "id": "hevv2026-44",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Saúde Coletiva",
    "text": "Assinale a alternativa que apresenta a conduta MAIS alinhada à prevenção quaternária.",
    "options": [
      "(A) Mulher de 35 anos com lombalgia há 10 dias, sem sinais de alarme: solicitar ressonância magnética para tranquilizá-la quanto ao diagnóstico e rastrear achados ocultos.",
      "(B) Mulher de 82 anos com demência moderada: incluir mamografia e citologia regulares para ampliar o diagnóstico precoce.",
      "(C) Mulher de 45 anos, risco habitual: solicitar ultrassom transvaginal e CA-125 anuais para câncer de ovário.",
      "(D) Mulher de 55 anos, baixo risco, pedindo 'check-up oncológico': discutir o baixo valor dos marcadores tumorais para rastreio e evitar testes sem evidência, pactuando acompanhamento clínico e rastreios adequados à idade."
    ],
    "correctAnswer": 3,
    "explanation": "Prevenção quaternária (Jamoulle) é a ação de identificar pacientes em risco de medicalização excessiva e protegê-los de intervenções desnecessárias ou que causem mais dano que benefício. A conduta D faz isso: explica que marcadores tumorais não servem para rastreamento (resultados falso-positivos, ansiedade, cascata de exames), evita testes sem evidência e oferece os rastreios recomendados para a idade (mamografia, citologia, colorretal), com decisão compartilhada.",
    "commentary": "Ressonância na lombalgia aguda (A): sem sinais de alarme, a imagem não muda a conduta e revela achados incidentais que geram ansiedade e intervenções; é exemplo do que a prevenção quaternária busca evitar.\n\nRastreios aos 82 anos com demência (B): mamografia e citologia não são indicadas nessa idade e condição; expõem a riscos sem benefício.\n\nUltrassom e CA-125 anuais (C): o rastreamento de câncer de ovário em mulheres de risco habitual não reduz mortalidade e causa cirurgias desnecessárias.",
    "reference": "Jamoulle M — Prevenção quaternária (WONCA); Norman AH, Tesser CD — Prevenção quaternária na atenção primária à saúde (Cad. Saúde Pública, 2009); INCA — Diretrizes de rastreamento",
    "tags": [
      "prevenção quaternária",
      "sobrediagnóstico",
      "rastreamento",
      "atenção primária"
    ]
  },
  {
    "id": "hevv2026-45",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "Lactente de 10 meses cronológicos, nascido com 34 semanas (idade corrigida de cerca de 8 meses), com os seguintes escores-z:\n• Peso/estatura: –2,3\n• Estatura/idade: –1,8\n• Perímetro cefálico/idade: –0,3\n\nEstá em aleitamento e introdução alimentar parcial, sem uso de ferro profilático. Considere as afirmativas a seguir e assinale V nas verdadeiras e F nas falsas.\n\n( ) A avaliação de crescimento deve usar idade corrigida para prematuros até cerca de 2 anos, ajustando a interpretação dos escores.\n( ) Escore-z ≤ –2 em peso-para-estatura demanda intervenção nutricional e acompanhamento próximo na Atenção Primária à Saúde.\n( ) Prematuros/lactentes com risco devem receber ferro profilático conforme protocolo, além de orientação alimentar responsiva.\n( ) O perímetro cefálico pode ser desconsiderado se peso e estatura estiverem normais.\n\nAssinale a alternativa com a sequência CORRETA de respostas:",
    "options": [
      "(A) F – V – F – V",
      "(B) V – F – F – V",
      "(C) F – V – V – F",
      "(D) V – V – V – F"
    ],
    "correctAnswer": 3,
    "explanation": "1ª (V): em prematuros, usa-se a idade corrigida para avaliar crescimento e desenvolvimento até cerca de 2 anos (até 3 anos em prematuros extremos).\n\n2ª (V): peso-para-estatura com escore-z < –2 caracteriza magreza (emaciação) e exige intervenção nutricional e retorno próximo.\n\n3ª (V): prematuros têm estoques de ferro menores e devem receber suplementação profilática (SBP: a partir de 30 dias de vida), além de orientação de alimentação complementar responsiva rica em ferro.\n\n4ª (F): o perímetro cefálico deve ser acompanhado rotineiramente até 2 anos, independentemente do peso e da estatura, pois reflete o crescimento cerebral.",
    "commentary": "A (F – V – F – V): erra o uso da idade corrigida, o ferro profilático e o perímetro cefálico.\n\nB (V – F – F – V): nega a necessidade de intervenção na magreza e o ferro profilático, e aceita desconsiderar o perímetro cefálico.\n\nC (F – V – V – F): nega o uso da idade corrigida em prematuros.",
    "reference": "Ministério da Saúde — Caderneta da Criança (2024) e Caderno de Atenção Básica nº 33; SBP — Consenso sobre anemia ferropriva (2021) e Seguimento ambulatorial do prematuro de risco (2012)",
    "tags": [
      "crescimento",
      "prematuridade",
      "idade corrigida",
      "suplementação de ferro",
      "puericultura"
    ]
  },
  {
    "id": "hevv2026-46",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "Um novo teste rápido, com sensibilidade e especificidade altas, será aplicado em triagem populacional de baixa prevalência.\n\nSobre as medidas usadas para testes diagnósticos, é CORRETO afirmar:",
    "options": [
      "(A) Mantidas sensibilidade e especificidade, o valor preditivo positivo tende a aumentar quando a prevalência da doença aumenta.",
      "(B) O valor preditivo negativo tende a diminuir quando a prevalência populacional diminui.",
      "(C) O valor preditivo positivo é independente da prevalência.",
      "(D) Sensibilidade e especificidade variam principalmente com a prevalência populacional."
    ],
    "correctAnswer": 0,
    "explanation": "Sensibilidade e especificidade são propriedades do teste (relativamente estáveis). Os valores preditivos dependem da prevalência:\n• VPP aumenta quando a prevalência aumenta (há mais verdadeiros-positivos em relação aos falso-positivos).\n• VPN aumenta quando a prevalência diminui.\n\nPor isso, mesmo um teste muito bom aplicado em população de baixa prevalência gera proporção relevante de falso-positivos (VPP baixo) — os positivos precisam de teste confirmatório.",
    "commentary": "VPN diminui com prevalência menor (B): é o contrário — com menos doentes, um resultado negativo é ainda mais confiável, e o VPN aumenta.\n\nVPP independente da prevalência (C): o VPP depende diretamente da prevalência (teorema de Bayes).\n\nSensibilidade e especificidade variando com a prevalência (D): são características intrínsecas do teste; podem variar com o espectro da doença, mas não principalmente com a prevalência.",
    "reference": "Medronho — Epidemiologia (2ª ed.); Fletcher — Epidemiologia Clínica: elementos essenciais",
    "tags": [
      "testes diagnósticos",
      "valor preditivo",
      "epidemiologia",
      "rastreamento"
    ],
    "tip": "Prevalência sobe → VPP sobe e VPN cai."
  },
  {
    "id": "hevv2026-47",
    "topography": "14",
    "topic": "Anafilaxia",
    "module": "Clínica Médica",
    "text": "Adulto com urticária difusa, estridor e hipotensão após picada de inseto.\n\nAssinale a alternativa que apresenta a conduta MAIS adequada diante do caso.",
    "options": [
      "(A) Adrenalina IM na coxa, posicionamento, O₂ e reavaliação para repetir se necessário.",
      "(B) Adrenalina IV em bolus para todos os casos, pela maior potência.",
      "(C) Iniciar com anti-histamínico/corticoide e reservar a adrenalina para falha.",
      "(D) Nebulizar β2-agonista e observar; adrenalina apenas se parada cardiorrespiratória iminente."
    ],
    "correctAnswer": 0,
    "explanation": "Anafilaxia (acometimento cutâneo + respiratório + cardiovascular após himenóptero). O tratamento de primeira linha é adrenalina 1:1000 intramuscular no vasto lateral da coxa, 0,3–0,5 mg em adultos (0,01 mg/kg), repetida a cada 5–15 minutos se necessário. Associam-se posicionamento em decúbito com pernas elevadas (ou sentado se dispneia), oxigênio, acesso venoso e expansão volêmica com cristaloide, com reavaliação contínua.",
    "commentary": "Adrenalina IV em bolus (B): tem risco de arritmias, isquemia e crise hipertensiva; a via IV (em infusão titulada) fica para anafilaxia refratária, com monitorização, por profissionais experientes.\n\nAnti-histamínico e corticoide primeiro (C): são adjuvantes; não revertem obstrução de via aérea nem choque, e atrasar a adrenalina aumenta a mortalidade.\n\nβ2-agonista e observação (D): pode ajudar no broncoespasmo residual, mas não trata o edema laríngeo nem a hipotensão; a adrenalina deve ser imediata.",
    "reference": "World Allergy Organization — Anaphylaxis Guidance (2020); ASBAI — Guia para o manejo da anafilaxia (2022)",
    "tags": [
      "anafilaxia",
      "adrenalina",
      "emergência",
      "alergia"
    ],
    "tip": "Anafilaxia: adrenalina IM na coxa, sem demora."
  },
  {
    "id": "hevv2026-48",
    "topography": "14",
    "topic": "Intoxicações",
    "module": "Clínica Médica",
    "text": "Adulto com dor local intensa e sudorese discreta após provável picada de escorpião; sem vômitos, sem convulsões e sem instabilidade hemodinâmica. Considere as afirmativas e assinale V para as verdadeiras e F para as falsas.\n\n( ) Analgesia adequada (incluindo bloqueio local, quando disponível) e compressas frias podem ser utilizadas no manejo da dor local.\n( ) Soro antiescorpiônico é indicado quando há manifestações sistêmicas ou gravidade moderada/grave.\n( ) Garroteamento e incisões locais ajudam a limitar a difusão e são recomendados nas primeiras horas.\n( ) Observação clínica e reavaliação seriada nas primeiras horas são pertinentes, com orientação de sinais de alerta e retorno.\n\nAssinale a sequência CORRETA de respostas.",
    "options": [
      "(A) V – V – V – F",
      "(B) V – V – F – V",
      "(C) F – V – F – V",
      "(D) V – F – F – V"
    ],
    "correctAnswer": 2,
    "explanation": "Escorpionismo leve (dor local, parestesia, sudorese discreta, sem manifestações sistêmicas importantes):\n• 1ª (F): o tratamento da dor é analgésico e, se necessário, bloqueio anestésico local com lidocaína sem vasoconstritor. O Ministério da Saúde orienta compressas MORNAS no local, não frias — o detalhe que torna a afirmativa falsa.\n• 2ª (V): o soro antiescorpiônico (ou antiaracnídico) é indicado nos casos moderados (vômitos ocasionais, sudorese generalizada, taquicardia, agitação) e graves (vômitos profusos, choque, edema pulmonar, convulsões).\n• 3ª (F): torniquete e incisões são contraindicados — causam isquemia e infecção sem limitar o veneno.\n• 4ª (V): sobretudo em crianças, observar por 4–6 horas, pela possibilidade de evolução para formas sistêmicas.\n\nSequência: F – V – F – V.",
    "commentary": "A (V – V – V – F): aceita garroteamento e incisões (contraindicados) e rejeita a observação, que é recomendada.\n\nB (V – V – F – V): considera verdadeira a primeira afirmativa; a analgesia e o bloqueio estão corretos, mas a recomendação é de compressas mornas, não frias.\n\nD (V – F – F – V): além do erro das compressas, nega a indicação do soro nas formas moderadas e graves.",
    "reference": "Ministério da Saúde — Manual de Controle de Escorpiões (2009); Guia de Vigilância em Saúde (acidentes por animais peçonhentos)",
    "tags": [
      "escorpionismo",
      "acidentes por animais peçonhentos",
      "soro antiescorpiônico",
      "toxicologia"
    ],
    "tip": "Escorpião: dor → analgesia, bloqueio local e compressa morna. Nunca garrote."
  },
  {
    "id": "hevv2026-49",
    "topography": "14",
    "topic": "Queimaduras",
    "module": "Cirurgia",
    "text": "Adulto vítima de escaldadura com acometimento de tronco anterior e membro superior direito; vias aéreas íntegras, sem sinais de inalação.\n\nDiante do caso, é INCORRETO afirmar que:",
    "options": [
      "(A) A avaliação da % de superfície corporal queimada (SCQ) pode utilizar a regra dos nove em adultos; em queimaduras circunferenciais, deve-se atentar para o risco de síndrome compartimental.",
      "(B) A reposição volêmica em queimaduras extensas pode seguir a fórmula de Parkland com solução cristaloide, reavaliando a resposta clínica e a diurese.",
      "(C) Antibioticoterapia sistêmica profilática está indicada rotineiramente nas primeiras 24 horas para reduzir infecção.",
      "(D) Analgesia, limpeza inicial com solução apropriada e cobertura temporária fazem parte do manejo; áreas de face, mãos, períneo ou > 10% SCQ indicam avaliação especializada."
    ],
    "correctAnswer": 2,
    "explanation": "A questão pede a INCORRETA. Antibiótico sistêmico profilático não é recomendado no paciente queimado: não reduz infecção, seleciona bactérias resistentes e aumenta efeitos adversos. A prevenção de infecção se faz com limpeza, desbridamento, curativos com agentes tópicos (como sulfadiazina de prata ou coberturas com prata) e excisão precoce das áreas profundas. Antibiótico sistêmico só diante de infecção diagnosticada.",
    "commentary": "Regra dos nove (A): correta — em adultos estima a SCQ (tronco anterior 18%, membro superior 9%); queimaduras circunferenciais profundas podem exigir escarotomia.\n\nFórmula de Parkland (B): correta — 4 mL × peso × %SCQ de Ringer lactato nas primeiras 24 horas (metade nas primeiras 8 horas), ajustando pela diurese (0,5 mL/kg/h no adulto). O ATLS atual usa 2 mL/kg/%SCQ como ponto de partida.\n\nCuidados locais e encaminhamento (D): correta — face, mãos, pés, genitália/períneo, grandes articulações e áreas extensas são critérios de transferência para centro de queimados.",
    "reference": "Ministério da Saúde — Cartilha para tratamento de emergência das queimaduras (2012); ATLS 10ª edição; ISBI Practice Guidelines for Burn Care (2016)",
    "tags": [
      "queimaduras",
      "fórmula de Parkland",
      "regra dos nove",
      "trauma"
    ]
  },
  {
    "id": "hevv2026-50",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 16 semanas, com teste treponêmico reagente e VDRL 1:2 na UBS. Relata ter recebido apenas 1 dose de penicilina há 6 meses, sem comprovação de esquema completo nem controle de títulos. Sem alergia conhecida.\n\nAssinale a alternativa que apresenta a conduta MAIS adequada para esse caso.",
    "options": [
      "(A) Penicilina benzatina 2,4 milhões UI IM semanal por 3 semanas.",
      "(B) Aguardar 30 dias, repetir VDRL e tratar se o VDRL subir.",
      "(C) Penicilina benzatina 2,4 milhões UI IM dose única.",
      "(D) Doxiciclina 100 mg VO por 10 dias."
    ],
    "correctAnswer": 0,
    "explanation": "Gestante com teste treponêmico reagente e não treponêmico reagente, sem tratamento adequado documentado: deve ser tratada já, sem aguardar. Como não se sabe há quanto tempo foi a infecção (tratamento prévio incompleto e não comprovado, sem seguimento sorológico), considera-se sífilis latente de duração ignorada/tardia: penicilina benzatina 2,4 milhões UI IM semanal por 3 semanas (total de 7,2 milhões UI).\n\nTambém é preciso tratar a(s) parceria(s) sexual(is), notificar e fazer VDRL mensal até o parto.",
    "commentary": "Aguardar e repetir o VDRL (B): na gestação, qualquer teste reagente sem tratamento prévio adequado exige tratamento imediato, pelo risco de sífilis congênita; título baixo não exclui doença ativa.\n\nDose única (C): só trata sífilis recente (primária, secundária ou latente recente com menos de 1 ano comprovado); aqui o tempo de infecção é indeterminado.\n\nDoxiciclina (D): é contraindicada na gestação e não trata o feto; a única droga eficaz para prevenir a sífilis congênita é a penicilina.",
    "reference": "Ministério da Saúde — Protocolo Clínico e Diretrizes Terapêuticas para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "sífilis na gestação",
      "penicilina benzatina",
      "sífilis latente",
      "pré-natal"
    ]
  }
];
