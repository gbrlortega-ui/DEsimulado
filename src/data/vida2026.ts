import { Question } from '../types';

// Hospital Vida (PR) 2026 — residência médica. 60 questões, 4 alternativas.
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
export const VIDA_2026_QUESTIONS: Question[] = [
  {
    "id": "vida2026-1",
    "topography": "2.1",
    "topic": "Embolia pulmonar",
    "module": "Clínica Médica",
    "text": "Em um quadro de embolia pulmonar aguda em paciente previamente hígido, a hipoxemia ocorre mesmo na ausência de doença pulmonar preexistente. Considerando a fisiopatogenia, o mecanismo predominante responsável pela queda da PaO₂ é:",
    "options": [
      "(A) Hipoventilação alveolar generalizada.",
      "(B) Produção excessiva de CO₂ pelo metabolismo periférico.",
      "(C) Aumento do espaço morto e desequilíbrio ventilação/perfusão.",
      "(D) Redução da difusão de O₂ por espessamento intersticial."
    ],
    "correctAnswer": 2,
    "explanation": "Na embolia pulmonar, o êmbolo deixa áreas ventiladas sem perfusão (espaço morto) e desvia o fluxo para regiões menos ventiladas, criando desequilíbrio ventilação/perfusão. Somam-se atelectasias e, às vezes, shunt pelo forame oval. É esse desequilíbrio V/Q que explica a hipoxemia; a hiperventilação reflexa costuma causar hipocapnia.",
    "commentary": "Hipoventilação generalizada (A): o paciente com TEP hiperventila, com PaCO₂ baixa.\n\nProdução excessiva de CO₂ (B): não é mecanismo de hipoxemia no TEP.\n\nRedução da difusão por espessamento intersticial (D): mecanismo das doenças intersticiais, não do TEP agudo em pulmão sadio.",
    "reference": "West — Fisiologia Respiratória / Diretrizes da SBPT para TEP",
    "tags": [
      "pneumologia",
      "tromboembolismo pulmonar",
      "fisiologia respiratória",
      "relação ventilação-perfusão"
    ]
  },
  {
    "id": "vida2026-2",
    "topography": "2.2",
    "topic": "Síndrome coronariana aguda",
    "module": "Clínica Médica",
    "text": "A fisiopatogenia do infarto agudo do miocárdio envolve ruptura ou erosão da placa aterosclerótica com subsequente trombose coronariana. A característica histológica da placa aterosclerótica que confere maior vulnerabilidade à ruptura e está associada ao desenvolvimento de síndrome coronariana aguda é:",
    "options": [
      "(A) Calcificação extensa da placa.",
      "(B) Hemorragia intraplaca sem ruptura.",
      "(C) Capa fibrosa fina e núcleo lipídico volumoso.",
      "(D) Capa fibrosa espessa e núcleo lipídico pequeno."
    ],
    "correctAnswer": 2,
    "explanation": "A placa vulnerável tem capa fibrosa fina (< 65 µm), núcleo lipídico necrótico volumoso e muita inflamação (macrófagos). É a que mais se rompe e origina trombose e síndrome coronariana aguda, frequentemente sem estenose grave prévia.",
    "commentary": "Calcificação extensa (A): placas muito calcificadas tendem a ser mais estáveis (microcalcificações é que aumentam o risco).\n\nHemorragia intraplaca sem ruptura (B): contribui para o crescimento da placa, mas não é a característica que define vulnerabilidade.\n\nCapa espessa e núcleo pequeno (D): descreve a placa estável.",
    "reference": "Braunwald — Tratado de Doenças Cardiovasculares / Robbins — Patologia",
    "tags": [
      "cardiologia",
      "aterosclerose",
      "síndrome coronariana aguda",
      "placa vulnerável"
    ]
  },
  {
    "id": "vida2026-3",
    "topography": "13",
    "topic": "Esquizofrenia",
    "module": "Clínica Médica",
    "text": "Em paciente ambulatorial com delírio persistente, bem sistematizado, de ciúme conjugal, sem alucinações proeminentes e com preservação relativa do funcionamento fora do tema delirante, identifique o diagnóstico mais compatível:",
    "options": [
      "(A) Transtorno delirante.",
      "(B) Esquizofrenia desorganizada.",
      "(C) Transtorno psicótico breve.",
      "(D) Transtorno de personalidade paranoide."
    ],
    "correctAnswer": 0,
    "explanation": "Delírio único, bem sistematizado e não bizarro (ciúme), há mais de 1 mês, sem alucinações proeminentes e com funcionamento preservado fora do tema: transtorno delirante (tipo ciumento, a síndrome de Otelo).",
    "commentary": "Esquizofrenia desorganizada (B): discurso e comportamento desorganizados, afeto inadequado e grande prejuízo funcional.\n\nTranstorno psicótico breve (C): duração de 1 dia a 1 mês, com remissão completa.\n\nPersonalidade paranoide (D): desconfiança difusa e duradoura, sem delírio fixo.",
    "reference": "DSM-5-TR / CID-11",
    "tags": [
      "psiquiatria",
      "transtorno delirante",
      "psicoses"
    ]
  },
  {
    "id": "vida2026-4",
    "topography": "10",
    "topic": "Infecções relacionadas à assistência",
    "module": "Clínica Médica",
    "text": "Em um paciente internado em UTI com uso prévio de antibióticos de amplo espectro, cateter venoso central e nutrição parenteral total, que apresenta febre persistente e hemoculturas seriadas positivas para Candida spp., a conduta terapêutica de primeira linha mais adequada é:",
    "options": [
      "(A) Iniciar equinocandina e remover o cateter venoso central.",
      "(B) Iniciar anfotericina B lipossomal e remover o cateter venoso central.",
      "(C) Iniciar fluconazol e aguardar o resultado do teste de sensibilidade.",
      "(D) Iniciar voriconazol e investigar foco metastático com ecocardiograma."
    ],
    "correctAnswer": 0,
    "explanation": "Candidemia em paciente crítico (antibiótico de amplo espectro, cateter central e nutrição parenteral): o tratamento inicial recomendado é uma equinocandina (caspofungina, micafungina, anidulafungina), com remoção precoce do cateter venoso central. Depois, conforme sensibilidade e estabilidade, pode-se descalonar para fluconazol.",
    "commentary": "Anfotericina lipossomal (B): alternativa em caso de intolerância ou resistência, não a primeira linha.\n\nFluconazol aguardando sensibilidade (C): aceitável apenas em pacientes estáveis sem risco de espécie resistente; em UTI a escolha inicial é a equinocandina, e o cateter deve sair.\n\nVoriconazol (D): sem vantagem como primeira linha; o ecocardiograma e o fundo de olho fazem parte da investigação, mas não substituem a remoção do cateter.",
    "reference": "IDSA — Clinical Practice Guideline for the Management of Candidiasis (2016) / ESCMID-ECMM (2025)",
    "tags": [
      "infectologia",
      "candidemia",
      "equinocandina",
      "cateter venoso central"
    ]
  },
  {
    "id": "vida2026-5",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Paciente com polidipsia, poliúria e fadiga é diagnosticado com DM2, apresentando HbA1c = 7,2 %. Inicia-se metformina como terapia de primeira linha. Nessa situação, a HbA1c e o fármaco utilizado caracterizam, respectivamente:",
    "options": [
      "(A) Marcador exclusivo de hipoglicemia e agonista β₂-adrenérgico broncodilatador.",
      "(B) Índice isolado de função renal e inibidor direto da dipeptidil peptidase-4.",
      "(C) Critério diagnóstico de DM com HbA1c ≥ 6,5 % e ativador de AMPK com redução da produção hepática de glicose.",
      "(D) Critério de pré-diabetes com HbA1c < 6,5 % e bloqueador de canais de sódio dependentes de voltagem."
    ],
    "correctAnswer": 2,
    "explanation": "HbA1c ≥ 6,5% é critério diagnóstico de diabetes (7,2% confirma o DM2). A metformina, primeira linha, ativa a AMPK no fígado e reduz a gliconeogênese (produção hepática de glicose), além de melhorar a sensibilidade periférica à insulina.",
    "commentary": "Marcador de hipoglicemia e agonista β₂ (A): a HbA1c reflete a glicemia média de 3 meses; agonista β₂ é broncodilatador.\n\nFunção renal e inibidor de DPP-4 (B): a HbA1c não avalia o rim; a sitagliptina é que inibe DPP-4.\n\nPré-diabetes e bloqueador de sódio (D): pré-diabetes é 5,7–6,4%, e a metformina não atua em canais de sódio.",
    "reference": "Diretriz da Sociedade Brasileira de Diabetes (2024)",
    "tags": [
      "endocrinologia",
      "diabetes tipo 2",
      "metformina",
      "hemoglobina glicada"
    ]
  },
  {
    "id": "vida2026-6",
    "topography": "4.1",
    "topic": "Lesão renal aguda",
    "module": "Clínica Médica",
    "text": "A necrose tubular aguda (NTA) constitui a principal causa de injúria renal aguda túbulo-intersticial. Na fase de manutenção da NTA, ocorre lesão celular com perda da borda em escova e descamação de células tubulares. O segmento do néfron mais vulnerável à isquemia e que apresenta maior susceptibilidade à necrose por depleção de ATP é:",
    "options": [
      "(A) Ducto coletor medular e papila renal.",
      "(B) Túbulo contorcido distal e ducto coletor cortical.",
      "(C) Porção delgada descendente da alça de Henle.",
      "(D) Túbulo contorcido proximal e porção espessa ascendente da alça de Henle."
    ],
    "correctAnswer": 3,
    "explanation": "Os segmentos mais vulneráveis à isquemia são a porção reta (S3) do túbulo proximal e o ramo espesso ascendente medular da alça de Henle: têm alto consumo de ATP (transporte ativo intenso) e ficam na medula externa, região de baixa oferta de oxigênio.",
    "commentary": "Ducto coletor medular e papila (A): mais afetados por necrose de papila (AINE, diabetes, falciforme), não pela NTA isquêmica.\n\nTúbulo distal e coletor cortical (B): menor demanda metabólica.\n\nRamo delgado descendente (C): transporte passivo, baixo consumo de energia.",
    "reference": "Brenner & Rector — The Kidney / KDIGO — Acute Kidney Injury (2012)",
    "tags": [
      "nefrologia",
      "necrose tubular aguda",
      "injúria renal aguda",
      "fisiologia renal"
    ]
  },
  {
    "id": "vida2026-7",
    "topography": "13",
    "topic": "Transtornos de ansiedade",
    "module": "Clínica Médica",
    "text": "Em paciente com transtorno de ansiedade generalizada, a farmacoterapia de primeira linha usualmente recomendada é:",
    "options": [
      "(A) Benzodiazepínico em monoterapia contínua a longo prazo.",
      "(B) Anticonvulsivante de amplo espectro como primeira escolha.",
      "(C) Inibidor seletivo da recaptação de serotonina (ISRS).",
      "(D) Hipnótico de curta ação de uso contínuo."
    ],
    "correctAnswer": 2,
    "explanation": "No transtorno de ansiedade generalizada, a primeira linha farmacológica são os ISRS (escitalopram, sertralina, paroxetina) ou IRSN (venlafaxina, duloxetina), associados à psicoterapia (TCC).",
    "commentary": "Benzodiazepínico contínuo (A): útil por pouco tempo no início; o uso prolongado causa tolerância e dependência.\n\nAnticonvulsivante (B): a pregabalina é alternativa de segunda linha, não a primeira escolha.\n\nHipnótico contínuo (D): trata só a insônia e causa dependência.",
    "reference": "NICE — Generalised anxiety disorder in adults (2011, atualizado) / ABP",
    "tags": [
      "psiquiatria",
      "transtorno de ansiedade generalizada",
      "ISRS"
    ]
  },
  {
    "id": "vida2026-8",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "Em paciente com ascite importante, edema de membros inferiores e dispneia aos esforços, o exame físico revela turgência jugular patológica em ortostatismo, fígado aumentado e doloroso à palpação e refluxo hepatojugular sustentado. Dentre os achados abaixo, o mais sugestivo de ascite de origem cardíaca é:",
    "options": [
      "(A) Circulação colateral abdominal em “cabeça de medusa”.",
      "(B) Esplenomegalia volumosa com hipersplenismo.",
      "(C) Refluxo hepatojugular sustentado.",
      "(D) Eritema palmar e aracnídeos vasculares."
    ],
    "correctAnswer": 2,
    "explanation": "Turgência jugular, hepatomegalia dolorosa e refluxo hepatojugular sustentado indicam congestão sistêmica por pressão venosa central elevada: ascite de origem cardíaca (insuficiência cardíaca direita, pericardite constritiva). O refluxo hepatojugular é o achado que liga a ascite ao coração.",
    "commentary": "Cabeça de medusa (A), esplenomegalia com hiperesplenismo (B) e eritema palmar com aranhas vasculares (D): são sinais de hipertensão portal e de insuficiência hepatocelular, sugerindo cirrose.",
    "reference": "Porto — Semiologia Médica / Diretriz Brasileira de Insuficiência Cardíaca — SBC",
    "tags": [
      "cardiologia",
      "ascite",
      "insuficiência cardíaca",
      "semiologia"
    ]
  },
  {
    "id": "vida2026-9",
    "topography": "13",
    "topic": "Esquizofrenia",
    "module": "Clínica Médica",
    "text": "Em paciente com sintomas psicóticos persistentes há 8 meses, com delírios de perseguição e alucinações auditivas, prejuízo funcional importante e exclusão de causas orgânicas, identifique o diagnóstico mais adequado:",
    "options": [
      "(A) Esquizofrenia.",
      "(B) Transtorno esquizofreniforme.",
      "(C) Transtorno esquizoafetivo.",
      "(D) Transtorno delirante persistente."
    ],
    "correctAnswer": 0,
    "explanation": "Delírios e alucinações por mais de 6 meses, com prejuízo funcional e causas orgânicas excluídas: esquizofrenia.",
    "commentary": "Esquizofreniforme (B): mesmo quadro com duração entre 1 e 6 meses.\n\nEsquizoafetivo (C): exige episódio de humor maior concomitante, com psicose também fora dele.\n\nTranstorno delirante (D): delírio sem alucinações proeminentes e sem prejuízo global.",
    "reference": "DSM-5-TR / CID-11",
    "tags": [
      "psiquiatria",
      "esquizofrenia",
      "psicoses"
    ]
  },
  {
    "id": "vida2026-10",
    "topography": "2.2",
    "topic": "Infarto agudo do miocárdio",
    "module": "Clínica Médica",
    "text": "A dor retroesternal típica do infarto agudo do miocárdio apresenta padrões característicos de irradiação relacionados à inervação autonômica cardíaca. A irradiação da dor para a mandíbula e face medial do braço esquerdo, associada ao acometimento da parede inferior do ventrículo esquerdo, ocorre predominantemente por comprometimento de fibras nervosas que acompanham a distribuição de raízes sensitivas de:",
    "options": [
      "(A) C7 a T4.",
      "(B) T1 a T5.",
      "(C) C5 a C7.",
      "(D) T5 a T8."
    ],
    "correctAnswer": 1,
    "explanation": "As fibras aferentes viscerais do coração acompanham os nervos simpáticos e entram na medula entre T1 e T4/T5. Pela convergência com fibras somáticas desses segmentos, a dor é referida no tórax e na face medial do braço (T1–T2). Assim, a banca escolheu T1 a T5.",
    "commentary": "C7 a T4 (A), C5 a C7 (C) e T5 a T8 (D): não correspondem à entrada medular das aferências cardíacas simpáticas.\n\nObservação: o enunciado mistura conceitos — a irradiação para a mandíbula envolve vias cervicais e a ligação com a parede inferior é mais associada ao vago (náuseas, bradicardia). A pergunta deve ser lida como \"segmentos medulares da dor cardíaca\".",
    "reference": "Guyton & Hall — Tratado de Fisiologia Médica / Braunwald",
    "tags": [
      "cardiologia",
      "infarto agudo do miocárdio",
      "dor referida",
      "neuroanatomia"
    ]
  },
  {
    "id": "vida2026-11",
    "topography": "4.1",
    "topic": "Lesão renal aguda",
    "module": "Clínica Médica",
    "text": "Um paciente de 68 anos apresenta elevação da creatinina de 0,9 para 1,3 mg/dL em 48 horas, com oligúria (débito urinário de 320 mL/24h). A análise laboratorial revela fração de excreção de sódio (FeNa) de 0,6%, sódio urinário de 18 mEq/L e osmolalidade urinária de 520 mOsm/kg. Este perfil laboratorial é mais compatível com:",
    "options": [
      "(A) Nefrite intersticial aguda.",
      "(B) Injúria renal aguda pré-renal.",
      "(C) Necrose tubular aguda estabelecida.",
      "(D) Obstrução do trato urinário inferior."
    ],
    "correctAnswer": 1,
    "explanation": "Creatinina de 0,9 para 1,3 em 48 h (≥ 0,3 mg/dL) com oligúria: IRA estágio 1 (KDIGO). FeNa < 1%, sódio urinário < 20 mEq/L e urina concentrada (> 500 mOsm/kg) mostram túbulos íntegros retendo sódio e água: injúria pré-renal.",
    "commentary": "Nefrite intersticial (A): leucocitúria, cilindros leucocitários, eosinofilúria e geralmente FeNa > 1%.\n\nNTA estabelecida (C): FeNa > 2%, sódio urinário > 40 e urina isostenúrica (< 350 mOsm/kg), com cilindros granulosos.\n\nObstrução (D): diagnóstico pela USG (hidronefrose); os índices urinários variam.",
    "reference": "KDIGO — Clinical Practice Guideline for Acute Kidney Injury (2012)",
    "tags": [
      "nefrologia",
      "injúria renal aguda",
      "fração de excreção de sódio"
    ]
  },
  {
    "id": "vida2026-12",
    "topography": "13",
    "module": "Clínica Médica",
    "text": "Paciente apresenta múltiplas queixas somáticas crônicas, exames repetidamente normais e preocupação excessiva com saúde, com prejuízo funcional, sem intenção consciente de enganar; identifique o grupo de transtornos mais compatível:",
    "options": [
      "(A) Transtornos factícios.",
      "(B) Transtornos somatomorfos.",
      "(C) Simulação (malingering).",
      "(D) Transtornos dissociativos."
    ],
    "correctAnswer": 1,
    "explanation": "Queixas somáticas múltiplas e crônicas, exames normais, preocupação excessiva com a saúde e prejuízo funcional, sem intenção de enganar: transtornos somatomorfos (CID-10), hoje chamados de transtorno de sintomas somáticos no DSM-5.",
    "commentary": "Transtorno factício (A): produção intencional de sintomas para assumir o papel de doente.\n\nSimulação (C): produção intencional com ganho externo (dinheiro, afastamento).\n\nTranstornos dissociativos (D): alterações de memória, identidade e consciência.",
    "reference": "CID-10 / DSM-5-TR",
    "tags": [
      "psiquiatria",
      "transtornos somatomorfos",
      "sintomas somáticos"
    ]
  },
  {
    "id": "vida2026-13",
    "topography": "10",
    "topic": "Infecções relacionadas à assistência",
    "module": "Clínica Médica",
    "text": "A Ceftolozana-Tazobactam (C/T) é uma cefalosporina de 5ª geração associada a um inibidor, com potente atividade contra um patógeno específico. Sua principal indicação no tratamento de bacilos Gram-negativos é:",
    "options": [
      "(A) Enterobacterales produtoras de KPC, sendo superior ao Meropenem.",
      "(B) Acinetobacter baumannii resistente a carbapenêmicos.",
      "(C) Stenotrophomonas maltophilia com resistência ao Sulfametoxazol Trimetoprim.",
      "(D) Pseudomonas aeruginosa multirresistente (MDR) e extensivamente resistente (XDR)."
    ],
    "correctAnswer": 3,
    "explanation": "A ceftolozana-tazobactam tem como alvo principal a Pseudomonas aeruginosa resistente (MDR/XDR), inclusive resistente a carbapenêmicos por mecanismos não enzimáticos (perda de porina, efluxo, AmpC).",
    "commentary": "KPC superior ao meropenem (A): a ceftolozana-tazobactam não inibe carbapenemases; para KPC usam-se ceftazidima-avibactam ou meropenem-vaborbactam.\n\nAcinetobacter resistente a carbapenêmicos (B): sem atividade confiável; usam-se sulbactam-durlobactam, polimixina etc.\n\nStenotrophomonas (C): intrinsecamente resistente; trata-se com SMX-TMP, levofloxacino ou minociclina.",
    "reference": "IDSA — Guidance on the Treatment of Antimicrobial-Resistant Gram-Negative Infections (2024)",
    "tags": [
      "infectologia",
      "antimicrobianos",
      "ceftolozana-tazobactam",
      "pseudomonas"
    ]
  },
  {
    "id": "vida2026-14",
    "topography": "10",
    "module": "Clínica Médica",
    "text": "A Eravaciclina é uma tetraciclina fluorociclina de nova geração. Seu espectro de ação se destaca por incluir atividade contra patógenos Gram negativos multirresistentes, mas ela não possui atividade contra:",
    "options": [
      "(A) Enterobacterales produtoras de ESBL, KPC e AmpC.",
      "(B) Acinetobacter baumannii resistente a carbapenêmicos (CRAB).",
      "(C) Stenotrophomonas maltophilia.",
      "(D) Pseudomonas aeruginosa."
    ],
    "correctAnswer": 3,
    "explanation": "A eravaciclina (fluorociclina) tem amplo espectro, incluindo Enterobacterales produtoras de ESBL, AmpC e KPC, Acinetobacter resistente a carbapenêmicos e Stenotrophomonas, mas não tem atividade útil contra Pseudomonas aeruginosa (como a tigeciclina).",
    "commentary": "ESBL, KPC e AmpC (A), CRAB (B) e Stenotrophomonas (C): fazem parte do espectro da eravaciclina in vitro.",
    "reference": "IDSA — Guidance on the Treatment of Antimicrobial-Resistant Gram-Negative Infections (2024) / bula da eravaciclina",
    "tags": [
      "infectologia",
      "antimicrobianos",
      "tetraciclinas",
      "eravaciclina"
    ]
  },
  {
    "id": "vida2026-15",
    "topography": "16",
    "topic": "Trauma abdominal",
    "module": "Cirurgia",
    "text": "Em paciente politraumatizado com trauma abdominal contuso, hipotenso após reposição inicial e ultrassom FAST à beira-leito positivo para líquido livre, a conduta imediata que melhor preserva a sobrevida deve ser indicada com prioridade sobre exames de imagem avançados. Assinale a alternativa correta:",
    "options": [
      "(A) Observação em sala de emergência com reavaliação seriada.",
      "(B) Lavado peritoneal diagnóstico para confirmar hemoperitônio.",
      "(C) Laparotomia de urgência sem aguardar tomografia.",
      "(D) Tomografia computadorizada de abdome com contraste."
    ],
    "correctAnswer": 2,
    "explanation": "Trauma abdominal fechado com instabilidade hemodinâmica que persiste após a reposição inicial e FAST positivo: hemorragia intra-abdominal. A conduta é laparotomia imediata; tomografia é só para pacientes estáveis.",
    "commentary": "Observação com reavaliação (A): adequada só em paciente estável.\n\nLavado peritoneal (B): o FAST já mostrou líquido; o lavado atrasaria a cirurgia.\n\nTomografia (D): o paciente instável não deve ir ao tomógrafo.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª edição (ACS)",
    "tags": [
      "trauma",
      "trauma abdominal fechado",
      "FAST",
      "laparotomia"
    ]
  },
  {
    "id": "vida2026-16",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "De acordo com os princípios de cirurgia oncológica abdominal, os critérios para ressecção endoscópica de adenocarcinoma gástrico incluem:",
    "options": [
      "(A) Tumor restrito à mucosa (T1a), menor que 3 cm, moderadamente diferenciado, sem invasão linfovascular.",
      "(B) Tumor restrito à submucosa (T1b), menor que 2 cm, bem diferenciado, não ulcerado, sem linfonodo acometido.",
      "(C) Tumor restrito à mucosa (T1a), menor que 2 cm, bem diferenciado, não ulcerado, sem invasão linfovascular e sem linfonodo acometido.",
      "(D) Tumor restrito à mucosa ou submucosa, menor que 2 cm, qualquer diferenciação histológica, sem metástases à distância."
    ],
    "correctAnswer": 2,
    "explanation": "Critérios clássicos (absolutos) para ressecção endoscópica do câncer gástrico precoce: adenocarcinoma diferenciado (intestinal), restrito à mucosa (T1a), ≤ 2 cm, não ulcerado e sem invasão linfovascular, com risco de metástase linfonodal praticamente nulo. A dissecção submucosa ampliou essas indicações em casos selecionados.",
    "commentary": "T1a < 3 cm moderadamente diferenciado (A): sem a exigência de não ulceração, não é o critério clássico.\n\nT1b (B): invasão da submucosa (além de SM1) aumenta o risco linfonodal e indica gastrectomia.\n\nQualquer diferenciação e submucosa (D): tumores indiferenciados e submucosos não entram nos critérios clássicos.",
    "reference": "Japanese Gastric Cancer Treatment Guidelines (2021) / INCA",
    "tags": [
      "cirurgia do aparelho digestivo",
      "câncer gástrico precoce",
      "ressecção endoscópica"
    ]
  },
  {
    "id": "vida2026-17",
    "topography": "3.4",
    "topic": "Câncer de pâncreas",
    "module": "Cirurgia",
    "text": "Segundo os critérios de ressecabilidade do adenocarcinoma pancreático propostos pela National Comprehensive Cancer Network (NCCN), um tumor é considerado irressecável quando apresenta:",
    "options": [
      "(A) Invasão da veia porta com possibilidade de reconstrução vascular e ausência de metástases.",
      "(B) Comprometimento de linfonodos regionais peripancreáticos e invasão duodenal.",
      "(C) Tumor maior que 4 cm restrito à cabeça pancreática sem envolvimento vascular.",
      "(D) Metástases à distância ou invasão do tronco celíaco, artéria mesentérica superior ou artéria hepática comum."
    ],
    "correctAnswer": 3,
    "explanation": "Pela NCCN, o adenocarcinoma de pâncreas é irressecável quando há metástase à distância ou envolvimento arterial extenso (contato > 180° com tronco celíaco ou artéria mesentérica superior), ou envolvimento venoso não reconstruível. A alternativa D resume esses critérios.",
    "commentary": "Invasão da veia porta reconstruível (A): é doença ressecável ou borderline.\n\nLinfonodos peripancreáticos e invasão duodenal (B): são ressecados na duodenopancreatectomia.\n\nTumor > 4 cm sem envolvimento vascular (C): o tamanho isolado não define irressecabilidade.",
    "reference": "NCCN — Pancreatic Adenocarcinoma Guidelines",
    "tags": [
      "cirurgia do aparelho digestivo",
      "câncer de pâncreas",
      "ressecabilidade"
    ]
  },
  {
    "id": "vida2026-18",
    "topography": "16",
    "topic": "Obstrução intestinal",
    "module": "Cirurgia",
    "text": "De acordo com os princípios do abdome agudo obstrutivo, os critérios que indicam necessidade urgente de abordagem cirúrgica à ultrassonografia abdominal incluem:",
    "options": [
      "(A) Presença de alças intestinais com diâmetro superior a 2 cm e peristalse aumentada.",
      "(B) Líquido livre na cavidade abdominal, edema da parede intestinal > 4 mm e peristalse diminuída ou abolida em vigência de obstrução mecânica.",
      "(C) Distensão gasosa difusa com níveis hidroaéreos múltiplos sem líquido livre.",
      "(D) Espessamento parietal de até 3 mm com peristalse normal preservada."
    ],
    "correctAnswer": 1,
    "explanation": "Na obstrução intestinal mecânica, a USG sugere sofrimento de alça (isquemia/estrangulamento) quando mostra líquido livre entre as alças, parede espessada (> 3–4 mm) e peristalse diminuída ou ausente. Esses achados indicam cirurgia de urgência.",
    "commentary": "Alças > 2 cm com peristalse aumentada (A): achado de obstrução simples, sem sinais de sofrimento.\n\nNíveis hidroaéreos sem líquido livre (C): descreve a obstrução, mas não a complicação.\n\nParede até 3 mm e peristalse normal (D): achados tranquilizadores.",
    "reference": "Bologna Guidelines — Adhesive Small Bowel Obstruction (WSES, 2017)",
    "tags": [
      "cirurgia",
      "abdome agudo obstrutivo",
      "ultrassonografia",
      "obstrução intestinal"
    ]
  },
  {
    "id": "vida2026-19",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Em um reparo cutâneo pequeno, com bordas de espessuras irregulares e risco moderado de contaminação local, o cirurgião decide priorizar controle de tensão por segmento e a possibilidade de retirada seletiva de pontos no pós operatório. Assinale a alternativa que melhor justifica a escolha por pontos separados nesse cenário:",
    "options": [
      "(A) Reduzem de forma sistemática o tempo operatório em qualquer ferida.",
      "(B) Diminuem a necessidade de anestesia local durante a síntese completa.",
      "(C) Permitem ajuste de tensão por segmento e retirada seletiva, pois cada ponto é independente.",
      "(D) Eliminam o risco de deiscência ao distribuírem a força de modo contínuo."
    ],
    "correctAnswer": 2,
    "explanation": "Nos pontos separados, cada ponto é independente: permite ajustar a tensão segmento a segmento em bordas irregulares e retirar pontos de forma seletiva se houver infecção ou coleção, sem desfazer a sutura inteira.",
    "commentary": "Reduzem o tempo operatório (A): a sutura contínua é que é mais rápida.\n\nDiminuem a anestesia (B): a necessidade de anestesia não depende da técnica.\n\nEliminam o risco de deiscência distribuindo a força de modo contínuo (D): distribuição contínua descreve a sutura contínua, e nenhuma técnica elimina deiscência.",
    "reference": "Sabiston — Tratado de Cirurgia / Técnica cirúrgica — Goffi",
    "tags": [
      "técnica cirúrgica",
      "suturas",
      "cicatrização"
    ]
  },
  {
    "id": "vida2026-20",
    "topography": "13",
    "topic": "Abstinência alcoólica",
    "module": "Clínica Médica",
    "text": "Paciente com uso crônico e pesado de álcool desenvolve déficit de memória anterógrada grave, com confabulações e relativa preservação de outras funções cognitivas; identifique o transtorno orgânico relacionado ao uso de substâncias",
    "options": [
      "(A) Transtorno amnéstico alcoólico (síndrome de Korsakoff).",
      "(B) Transtorno de ansiedade generalizada.",
      "(C) Transtorno somatomorfo indiferenciado.",
      "(D) Transtorno obsessivo-compulsivo."
    ],
    "correctAnswer": 0,
    "explanation": "Amnésia anterógrada grave com confabulação, preservação relativa das outras funções e uso crônico de álcool: síndrome de Korsakoff (transtorno amnéstico por deficiência de tiamina), geralmente sequela da encefalopatia de Wernicke.",
    "commentary": "TAG (B), transtorno somatomorfo (C) e TOC (D): não causam amnésia com confabulação e não são transtornos orgânicos ligados ao álcool.",
    "reference": "CID-10 (F10.6) / DSM-5-TR",
    "tags": [
      "psiquiatria",
      "síndrome de Korsakoff",
      "álcool",
      "tiamina"
    ]
  },
  {
    "id": "vida2026-21",
    "topography": "14",
    "module": "Saúde Coletiva",
    "text": "A ANVISA define que as ambulâncias utilizadas no transporte e atendimento de doentes deverão ser classificadas da seguinte forma:",
    "options": [
      "(A) Classe A - Ambulância de resgate; Classe B - Ambulância de suporte básico; Classe C - Ambulância de transporte; Classe D - Aeronaves de transporte médico; Classe E - Nave de transporte médico; Classe F - Ambulância de suporte avançado (U.T.I. móvel).",
      "(B) Classe A - Ambulância de transporte; Classe B - Ambulância de suporte básico; Classe C - Ambulância de resgate; Classe D - Ambulância de suporte avançado (U.T. I móvel); Classe E - Aeronaves de transporte médico; Classe F – Nave de transporte médico.",
      "(C) Classe A - Ambulância de suporte básico; Classe B - Ambulância de transporte; Classe C - Ambulância de resgate; Classe D - Nave de transporte médico; Classe E - Aeronaves de transporte médico; Classe F - Ambulância de suporte avançado (U.T.I. móvel).",
      "(D) Classe A - Ambulância de resgate; Classe B - Ambulância de suporte básico; Classe C - Ambulância de transporte; Classe D - Ambulância de suporte avançado (U.T.I. móvel); Classe E - Nave de transporte médico; Classe F - Aeronaves de transporte médico."
    ],
    "correctAnswer": 1,
    "explanation": "A Portaria GM/MS 2.048/2002 (e as normas da ANVISA) classifica as ambulâncias em: tipo A — transporte; tipo B — suporte básico; tipo C — resgate; tipo D — suporte avançado (UTI móvel); tipo E — aeronave de transporte médico; tipo F — embarcação (nave) de transporte médico.",
    "commentary": "As demais alternativas (A, C e D) trocam a ordem das classes: resgate é C, suporte avançado é D, aeronave é E e embarcação é F.",
    "reference": "Portaria GM/MS nº 2.048/2002 — Regulamento Técnico dos Sistemas Estaduais de Urgência e Emergência",
    "tags": [
      "urgência e emergência",
      "atendimento pré-hospitalar",
      "ambulâncias"
    ]
  },
  {
    "id": "vida2026-22",
    "topography": "2.1",
    "topic": "Asma",
    "module": "Clínica Médica",
    "text": "No tratamento do status asmático, os beta-2 agonistas de curta duração constituem primeira linha terapêutica. O mecanismo de ação dos beta-2 agonistas que promove broncodilatação envolve ativação da adenilciclase, aumento do AMPc intracelular e subsequente:",
    "options": [
      "(A) Inibição direta dos receptores muscarínicos M3.",
      "(B) Bloqueio dos canais de potássio dependentes de voltagem.",
      "(C) Estabilização de mastócitos com redução de liberação de histamina.",
      "(D) Relaxamento da musculatura lisa brônquica por redução do cálcio intracelular."
    ],
    "correctAnswer": 3,
    "explanation": "O β₂-agonista ativa a proteína Gs, a adenilciclase e o AMPc; a proteína quinase A reduz o cálcio intracelular livre e inativa a quinase da cadeia leve de miosina, relaxando o músculo liso brônquico.",
    "commentary": "Inibição de receptores M3 (A): mecanismo dos anticolinérgicos (ipratrópio, tiotrópio).\n\nBloqueio de canais de potássio (B): os β₂-agonistas, na verdade, abrem canais de potássio, hiperpolarizando a célula.\n\nEstabilização de mastócitos (C): efeito secundário pequeno; o efeito broncodilatador vem do relaxamento muscular.",
    "reference": "Goodman & Gilman — As Bases Farmacológicas da Terapêutica / GINA 2025",
    "tags": [
      "farmacologia",
      "asma",
      "beta-2 agonistas"
    ]
  },
  {
    "id": "vida2026-23",
    "topography": "12",
    "topic": "Delirium",
    "module": "Clínica Médica",
    "text": "Em paciente idoso hospitalizado que, em poucas horas, passa a apresentar desorientação, flutuação do nível de consciência e alucinações visuais, identifique o diagnóstico mais provável entre os transtornos mentais orgânicos:",
    "options": [
      "(A) Delirium.",
      "(B) Demência de início tardio.",
      "(C) Transtorno depressivo maior.",
      "(D) Esquizofrenia paranoide."
    ],
    "correctAnswer": 0,
    "explanation": "Instalação aguda (horas), flutuação do nível de consciência, desorientação e alucinações visuais em idoso hospitalizado: delirium, um transtorno mental orgânico que exige investigar a causa (infecção, distúrbio metabólico, medicamentos).",
    "commentary": "Demência (B): instalação insidiosa, de meses a anos, com consciência preservada.\n\nDepressão maior (C): não causa flutuação da consciência.\n\nEsquizofrenia paranoide (D): começa na juventude, com alucinações sobretudo auditivas e consciência clara.",
    "reference": "DSM-5-TR / CAM — Confusion Assessment Method",
    "tags": [
      "psiquiatria",
      "delirium",
      "geriatria"
    ]
  },
  {
    "id": "vida2026-24",
    "topography": "16",
    "topic": "Trauma torácico",
    "module": "Cirurgia",
    "text": "Após drenagem pleural por pneumotórax, o acompanhamento revela piora clínica e imagem sugerindo falha do dispositivo. Aponte a complicação mais frequentemente relatada no procedimento:",
    "options": [
      "(A) Lesão do feixe neurovascular intercostal.",
      "(B) Fístula broncopleural tardia.",
      "(C) Empiema pleural imediato.",
      "(D) Posicionamento incorreto do dreno."
    ],
    "correctAnswer": 3,
    "explanation": "A complicação mais frequente da drenagem torácica é o mau posicionamento do dreno (subcutâneo, intrafissural, dobrado ou com orifício fora da cavidade), causa comum de falha na reexpansão.",
    "commentary": "Lesão do feixe intercostal (A): grave, mas menos comum; evitada passando o dreno pela borda superior da costela.\n\nFístula broncopleural tardia (B) e empiema imediato (C): são complicações menos frequentes.",
    "reference": "ATLS — 10ª edição / BTS — Pleural Disease Guideline (2023)",
    "tags": [
      "cirurgia torácica",
      "drenagem torácica",
      "pneumotórax"
    ]
  },
  {
    "id": "vida2026-25",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "No tratamento adjuvante do câncer de mama receptor hormonal positivo em mulheres pré-menopáusicas, o tamoxifeno atua principalmente como:",
    "options": [
      "(A) Agonista estrogênico na mama.",
      "(B) Antagonista estrogênico na mama.",
      "(C) Inibidor da aromatase periférica.",
      "(D) Agonista total de receptores de estrogênio."
    ],
    "correctAnswer": 1,
    "explanation": "O tamoxifeno é um modulador seletivo do receptor de estrogênio (SERM): antagonista no tecido mamário (por isso usado no câncer de mama RH+) e agonista parcial no endométrio e no osso.",
    "commentary": "Agonista na mama (A) ou agonista total (D): estimularia o tumor hormônio-dependente.\n\nInibidor da aromatase (C): classe diferente (anastrozol, letrozol), eficaz só na pós-menopausa ou com supressão ovariana.",
    "reference": "Tratado de Mastologia da SBM / NCCN — Breast Cancer",
    "tags": [
      "mastologia",
      "câncer de mama",
      "tamoxifeno",
      "hormonioterapia"
    ]
  },
  {
    "id": "vida2026-26",
    "topography": "5.1",
    "topic": "Sangramento uterino anormal",
    "module": "Ginecologia e Obstetrícia",
    "text": "A menorragia disfuncional, na ausência de patologia orgânica pélvica ou sistêmica, tem sua fisiopatologia classicamente associada a/à:",
    "options": [
      "(A) Deficiência primária de fatores da coagulação como o fator VIII.",
      "(B) Presença de pólipos endometriais ou miomas submucosos.",
      "(C) Disfunção tireoidiana primária não compensada.",
      "(D) Ciclos menstruais anovulatórios crônicos com desequilíbrio estrogênio-progesterona."
    ],
    "correctAnswer": 3,
    "explanation": "O sangramento uterino disfuncional (sem causa orgânica) é, na maioria, ovulatório-anovulatório: ciclos sem ovulação produzem estímulo estrogênico contínuo sem a oposição da progesterona, com endométrio espesso e instável que descama de forma irregular. Na classificação PALM-COEIN corresponde ao componente O (ovulatório).",
    "commentary": "Deficiência de fator VIII (A), pólipos e miomas (B) e disfunção tireoidiana (C): são causas orgânicas ou sistêmicas (coagulopatia, estrutural, endócrina), excluídas pela definição de sangramento disfuncional.",
    "reference": "FIGO — Sistema PALM-COEIN (2018) / FEBRASGO — Sangramento uterino anormal",
    "tags": [
      "ginecologia",
      "sangramento uterino anormal",
      "anovulação"
    ]
  },
  {
    "id": "vida2026-27",
    "topography": "5.1",
    "topic": "Sangramento uterino anormal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Em uma paciente adulta jovem com menorragia de início menarca, o painel laboratorial de coagulação inicial para investigação de coagulopatia hereditária deve incluir prioritariamente:",
    "options": [
      "(A) Tempo de Trombina, D-dímero e atividade do anticoagulante lúpico.",
      "(B) Agregação plaquetária induzida por ADP, contagem de reticulócitos e dosagem de ferritina.",
      "(C) Tempo de Protrombina (TP), Tempo de Tromboplastina Parcial Ativada (TTPA) e dosagem de Fator de von Willebrand.",
      "(D) Tempo de Sangramento, contagem de plaquetas e dosagem de fibrinogênio."
    ],
    "correctAnswer": 2,
    "explanation": "Menorragia desde a menarca sugere coagulopatia hereditária, sendo a doença de von Willebrand a mais comum. A triagem inicial inclui hemograma com plaquetas, TP, TTPA e o painel de von Willebrand (antígeno, atividade/cofator da ristocetina e fator VIII).",
    "commentary": "Tempo de trombina, D-dímero e anticoagulante lúpico (A): avaliam fibrinogênio, trombose e síndrome antifosfolípide, não coagulopatia hemorrágica hereditária.\n\nAgregação, reticulócitos e ferritina (B): a agregação é etapa posterior; reticulócitos e ferritina avaliam a anemia, não a coagulação.\n\nTempo de sangramento (D): exame pouco reprodutível e abandonado.",
    "reference": "ACOG — Committee Opinion 785 (2019) / ASH-ISTH-NHF-WFH — Guidelines on von Willebrand Disease (2021)",
    "tags": [
      "ginecologia",
      "sangramento uterino anormal",
      "doença de von Willebrand",
      "coagulopatias"
    ]
  },
  {
    "id": "vida2026-28",
    "topography": "5.1",
    "topic": "Síndrome dos ovários policísticos",
    "module": "Ginecologia e Obstetrícia",
    "text": "Na fisiopatogenia da Síndrome dos Ovários Policísticos (SOP), a inter-relação entre a disfunção neuroendócrina e o metabolismo da insulina gera manifestações clínicas e laboratoriais características. Sobre esses mecanismos e sua semiologia, assinale a alternativa correta:",
    "options": [
      "(A) A hipersecreção de FSH em relação ao LH é o evento primário que leva à hiperplasia das células da teca e consequente anovulação crônica.",
      "(B) A resistência insulínica compensatória leva à hiperinsulinemia, que atua no fígado inibindo a síntese de globulina transportadora de hormônios sexuais (SHBG), resultando em aumento da fração livre da testosterona.",
      "(C) O hiperandrogenismo clínico na SOP decorre exclusivamente da produção adrenal de S-DHEA, sendo a produção ovariana de androstenediona irrelevante para o quadro de hirsutismo.",
      "(D) A imagem ultrassonográfica de ovários com aspecto policístico é mandatória para o diagnóstico, mesmo na presença de anovulação e hiperandrogenismo (Critérios de Rotterdam), e reflete a atresia folicular mediada pela progesterona."
    ],
    "correctAnswer": 1,
    "explanation": "Na SOP, a resistência insulínica gera hiperinsulinemia, que estimula a produção de androgênios pela teca e reduz a síntese hepática de SHBG, aumentando a testosterona livre (hirsutismo, acne).",
    "commentary": "Hipersecreção de FSH (A): há aumento da relação LH/FSH; o LH elevado estimula a teca.\n\nOrigem exclusivamente adrenal (C): o ovário é a principal fonte de androgênios na SOP.\n\nUSG obrigatória (D): pelos critérios de Rotterdam bastam 2 de 3 (anovulação, hiperandrogenismo e ovários policísticos); com os dois primeiros, a USG é dispensável.",
    "reference": "International Evidence-based Guideline for PCOS (2023) / FEBRASGO",
    "tags": [
      "ginecologia",
      "síndrome dos ovários policísticos",
      "resistência insulínica"
    ]
  },
  {
    "id": "vida2026-29",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "O uso de Anticoncepcionais Hormonais Combinados (AHC) deve ser pautado nos Critérios de Elegibilidade Médica da Organização Mundial da Saúde (OMS) para garantir a segurança da paciente. Considerando as categorias de risco (1 a 4), assinale a situação clínica que representa uma Categoria 4 (risco inaceitável para o uso do método):",
    "options": [
      "(A) Paciente de 28 anos, tabagista de 10 cigarros/dia.",
      "(B) História pregressa de diabetes gestacional, atualmente com glicemia normal.",
      "(C) Enxaqueca com aura (sintomas neurológicos focais), independentemente da idade.",
      "(D) Hipertensão arterial sistêmica adequadamente controlada (PA < 140/90 mmHg)."
    ],
    "correctAnswer": 2,
    "explanation": "Pelos critérios de elegibilidade da OMS, enxaqueca com aura é categoria 4 para contraceptivo hormonal combinado em qualquer idade, pelo risco aumentado de AVC isquêmico.",
    "commentary": "Tabagista de 28 anos (A): abaixo de 35 anos é categoria 2 (acima de 35 e ≥ 15 cigarros/dia é 4).\n\nDiabetes gestacional prévio (B): categoria 1.\n\nHAS controlada (D): categoria 3 (não 4).",
    "reference": "OMS — Critérios Médicos de Elegibilidade para Uso de Contraceptivos (2015) / FEBRASGO",
    "tags": [
      "ginecologia",
      "contracepção",
      "critérios de elegibilidade da OMS",
      "enxaqueca com aura"
    ]
  },
  {
    "id": "vida2026-30",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Em trabalho de parto a termo, o toque vaginal identifica sutura sagital no diâmetro transverso, com o occipício orientado para o quadrante ilíaco esquerdo anterior da pelve materna. A variedade de posição fetal é:",
    "options": [
      "(A) Occípito-ilíaca esquerda anterior.",
      "(B) Occípito-ilíaca direita anterior.",
      "(C) Occípito-ilíaca esquerda posterior.",
      "(D) Occípito-ilíaca direita transversa."
    ],
    "correctAnswer": 0,
    "explanation": "A variedade de posição é nomeada pela relação do ponto de referência fetal (occipício) com a bacia materna. Como o enunciado diz que o occipício está voltado para o quadrante ilíaco esquerdo anterior, a variedade é occípito-esquerda anterior (OEA).",
    "commentary": "Occípito-direita anterior (B): o occipício estaria à direita.\n\nOccípito-esquerda posterior (C): estaria voltado para trás.\n\nOccípito-direita transversa (D): lado e orientação errados.",
    "reference": "Rezende — Obstetrícia / Zugaib — Obstetrícia",
    "tags": [
      "obstetrícia",
      "mecanismo de parto",
      "variedade de posição"
    ],
    "alert": "Atenção: o enunciado é contraditório. Sutura sagital no diâmetro transverso corresponde a uma variedade transversa (occípito-esquerda transversa); na OEA a sutura fica no diâmetro oblíquo direito. A banca considerou só a posição do occipício e marcou A, e nenhuma alternativa traz a OET."
  },
  {
    "id": "vida2026-31",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Na pelvimetria clínica, observa-se bacia com entrada aproximadamente arredondada, diâmetros conjugados e transverso equilibrados, arco púbico amplo, espinhas isquiáticas pouco proeminentes e sacro curto e curvo. O tipo de bacia obstétrica descrito é:",
    "options": [
      "(A) Androide.",
      "(B) Antropoide.",
      "(C) Platipeloide.",
      "(D) Ginecoide."
    ],
    "correctAnswer": 3,
    "explanation": "Bacia ginecoide: estreito superior arredondado (diâmetros anteroposterior e transverso equilibrados), arco púbico amplo, espinhas isquiáticas pouco salientes e sacro curvo. É a mais comum e a mais favorável ao parto vaginal.",
    "commentary": "Androide (A): estreito superior triangular (\"em coração\"), arco púbico estreito, espinhas proeminentes.\n\nAntropoide (B): oval no sentido anteroposterior.\n\nPlatipeloide (C): achatada, com diâmetro transverso muito maior que o anteroposterior.",
    "reference": "Rezende — Obstetrícia / Classificação de Caldwell-Moloy",
    "tags": [
      "obstetrícia",
      "bacia obstétrica",
      "pelvimetria"
    ]
  },
  {
    "id": "vida2026-32",
    "topography": "15",
    "topic": "Imunização",
    "module": "Ginecologia e Obstetrícia",
    "text": "As vacinas contra o HPV são compostas por partículas semelhantes ao vírus (VLPs - virus-like particles) produzidas por tecnologia recombinante. O mecanismo imunológico primário pelo qual essas vacinas conferem proteção contra a infecção por HPV envolve a produção de:",
    "options": [
      "(A) Anticorpos neutralizantes contra a proteína L1 do capsídeo viral.",
      "(B) Linfócitos T citotóxicos contra proteínas oncogênicas E6 e E7.",
      "(C) Interferon tipo I com ação antiviral inespecífica.",
      "(D) Anticorpos contra DNA viral impedindo replicação."
    ],
    "correctAnswer": 0,
    "explanation": "As VLPs são formadas pela proteína L1 do capsídeo, sem DNA viral. Imitam o vírus e induzem altos títulos de anticorpos neutralizantes anti-L1, que transudam para o muco cervical e impedem a infecção das células basais.",
    "commentary": "Linfócitos T contra E6 e E7 (B): alvo de vacinas terapêuticas em estudo, não das vacinas profiláticas.\n\nInterferon tipo I (C): resposta inata inespecífica, não o mecanismo vacinal.\n\nAnticorpos contra DNA viral (D): as VLPs não contêm DNA.",
    "reference": "Ministério da Saúde — Manual de Normas e Procedimentos para Vacinação / INCA",
    "tags": [
      "ginecologia",
      "HPV",
      "vacinação",
      "imunologia"
    ]
  },
  {
    "id": "vida2026-33",
    "topography": "5.2",
    "module": "Ginecologia e Obstetrícia",
    "text": "A doença trofoblástica gestacional compreende um espectro de condições proliferativas do trofoblasto. Na mola hidatiforme completa clássica, observa-se, em cerca de 90% dos casos, cariótipo diploide 46,XX, constituído exclusivamente por material genético paterno, resultante da fecundação de um óvulo anucleado. O mecanismo de origem do material genético nesta situação denomina-se:",
    "options": [
      "(A) Trissomia por não disjunção cromossômica materna.",
      "(B) Partenogênese com ativação espontânea do óvulo.",
      "(C) Fertilização heterozigótica com dois espermatozoides distintos.",
      "(D) Androgenesia monoespérmica com duplicação do genoma paterno."
    ],
    "correctAnswer": 3,
    "explanation": "Na mola completa 46,XX, um único espermatozoide fecunda um óvulo sem núcleo e seu genoma haploide se duplica: androgênese monoespérmica (homozigótica). Os 10% restantes (46,XX ou 46,XY heterozigóticos) vêm de dois espermatozoides (dispermia).",
    "commentary": "Trissomia materna (A): não há material materno na mola completa; a mola parcial é triploide (69,XXY), com contribuição materna.\n\nPartenogênese (B): seria genoma exclusivamente materno (teratoma ovariano).\n\nDois espermatozoides (C): explica a minoria heterozigótica, não os 90% descritos.",
    "reference": "FEBRASGO — Doença trofoblástica gestacional / Rezende — Obstetrícia",
    "tags": [
      "obstetrícia",
      "doença trofoblástica gestacional",
      "mola hidatiforme"
    ]
  },
  {
    "id": "vida2026-34",
    "topography": "5.2",
    "topic": "Descolamento prematuro de placenta",
    "module": "Ginecologia e Obstetrícia",
    "text": "O Descolamento Prematuro de Placenta (DPP) é uma emergência obstétrica cuja gravidade sistêmica se correlaciona diretamente com sua fisiopatologia. Sobre os mecanismos fisiopatológicos envolvidos neste quadro, assinale a alternativa correta:",
    "options": [
      "(A) O evento inicial é a ruptura de vasos fetais na superfície placentária (vilosidades coriônicas), o que explica por que o sofrimento fetal precede as alterações hemodinâmicas maternas.",
      "(B) A hemorragia ocorre primariamente no espaço interviloso devido à atonia do segmento inferior, impedindo a contração das fibras miometriais ao redor das arteríolas espiraladas.",
      "(C) A lesão vascular básica consiste na ruptura de arteríolas deciduais maternas, formando um hematoma retroplacentário que, além de causar isquemia e descolamento, libera tromboplastina tecidual na circulação materna, ativando a cascata de coagulação e predispondo à CIVD.",
      "(D) A principal causa fisiopatológica é a inserção anômala da placenta no segmento inferior do útero, onde a vascularização é insuficiente para manter a nutrição trofoblástica, levando à necrose e descolamento espontâneo."
    ],
    "correctAnswer": 2,
    "explanation": "No DPP, rompem-se arteríolas deciduais maternas; o hematoma retroplacentário descola a placenta, compromete as trocas e libera tromboplastina tecidual na circulação materna, consumindo fatores e plaquetas (CIVD).",
    "commentary": "Ruptura de vasos fetais (A): é a vasa prévia rota; no DPP o sangue é materno.\n\nAtonia do segmento inferior (B): o útero no DPP está hipertônico, não atônico.\n\nInserção placentária baixa (D): define placenta prévia, outra entidade.",
    "reference": "FEBRASGO — Descolamento prematuro de placenta / Rezende — Obstetrícia",
    "tags": [
      "obstetrícia",
      "descolamento prematuro de placenta",
      "CIVD"
    ]
  },
  {
    "id": "vida2026-35",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma primigesta em trabalho de parto ativo apresenta parada secundária da dilatação há 2 horas. A avaliação clínica e tococardiográfica sugere distocia funcional por hipoatividade uterina. Sobre a semiologia desta condição e o manejo com ocitocina sintética, é correto afirmar:",
    "options": [
      "(A) A hipoatividade é definida pela presença de tônus uterino basal elevado (> 12 mmHg) associado a contrações frequentes e de baixa amplitude, devendo-se iniciar ocitocina em bolus para corrigir a coordenação das fibras.",
      "(B) O diagnóstico é confirmado se a atividade uterina for inferior a 200 Unidades Montevidéu (intensidade x frequência em 10 min), e a infusão de ocitocina deve ser titulada para obter 3 a 5 contrações em 10 minutos, monitorando-se o risco de taquissistolia (> 5 contrações em 10 min).",
      "(C) A ocitocina sintética é contraindicada em casos de parada de dilatação, pois a hipoatividade uterina é, invariavelmente, um sinal reflexo de desproporção cefalopélvica absoluta, sendo a cesariana a única conduta segura.",
      "(D) A dose inicial de ocitocina deve ser alta e fixa, visando saturar imediatamente os receptores miometriais, visto que a resposta uterina independe da idade gestacional ou da fase do trabalho de parto."
    ],
    "correctAnswer": 1,
    "explanation": "Na hipoatividade uterina, a atividade fica abaixo de 200 Unidades Montevidéu (intensidade × número de contrações em 10 minutos). A correção é a ocitocina em infusão contínua, iniciada em dose baixa e aumentada aos poucos até 3–5 contrações em 10 minutos, vigiando taquissistolia (> 5 em 10 min).",
    "commentary": "Tônus elevado com bolus (A): tônus basal alto é hipertonia, e ocitocina nunca é feita em bolus no trabalho de parto.\n\nOcitocina contraindicada (C): a parada por hipoatividade responde à ocitocina; desproporção é outra causa de parada, a ser avaliada.\n\nDose alta e fixa (D): a dose é titulada, e a sensibilidade uterina aumenta com a idade gestacional.",
    "reference": "Ministério da Saúde — Diretriz Nacional de Assistência ao Parto Normal (2017) / FEBRASGO",
    "tags": [
      "obstetrícia",
      "distocia funcional",
      "ocitocina",
      "trabalho de parto"
    ]
  },
  {
    "id": "vida2026-36",
    "topography": "5.1",
    "topic": "Endometriose",
    "module": "Ginecologia e Obstetrícia",
    "text": "A endometriose caracteriza-se pela presença de tecido endometrial fora da cavidade uterina, com resposta aos estímulos hormonais cíclicos. A teoria fisiopatológica mais aceita para explicar a endometriose profunda infiltrativa, que acomete ligamentos uterossacros e fundo de saco posterior com profundidade superior a 5 mm, é:",
    "options": [
      "(A) Metaplasia celômica com transformação do epitélio peritoneal.",
      "(B) Menstruação retrógrada com implantação de células endometriais.",
      "(C) Disseminação hematogênica de fragmentos endometriais.",
      "(D) Metástase linfática de tecido endometrial."
    ],
    "correctAnswer": 1,
    "explanation": "A teoria mais aceita para a endometriose em geral, e a escolhida pela banca, é a menstruação retrógrada (Sampson): fragmentos de endométrio refluem pelas tubas e se implantam no peritônio pélvico, sobretudo no fundo de saco posterior e nos ligamentos uterossacros, os locais mais dependentes.",
    "commentary": "Metaplasia celômica (A): explica casos sem menstruação (meninas pré-púberes, homens) e algumas lesões ovarianas.\n\nDisseminação hematogênica (C) e linfática (D): explicam focos à distância (pulmão, cicatriz), não a doença pélvica profunda.",
    "reference": "ESHRE — Endometriosis Guideline (2022) / FEBRASGO",
    "tags": [
      "ginecologia",
      "endometriose",
      "endometriose profunda"
    ]
  },
  {
    "id": "vida2026-37",
    "topography": "11",
    "module": "Pediatria",
    "text": "Em lactentes, a maior tendência à atelectasia e à fadiga respiratória decorre, entre outros fatores, de uma característica anatômica da caixa torácica e do parênquima pulmonar em comparação ao adulto. Essa característica é:",
    "options": [
      "(A) Redução do ângulo xifoide.",
      "(B) Maior complacência torácica.",
      "(C) Menor complacência pulmonar.",
      "(D) Aumento do diâmetro anteroposterior."
    ],
    "correctAnswer": 1,
    "explanation": "No lactente, a caixa torácica é cartilaginosa e muito complacente (costelas horizontais, musculatura pouco desenvolvida). Com o esforço inspiratório, a parede é puxada para dentro (retrações) e a capacidade residual funcional cai, favorecendo atelectasia e fadiga.",
    "commentary": "Redução do ângulo xifoide (A): não é a característica relevante.\n\nMenor complacência pulmonar (C): o problema principal é a parede muito complacente, não o pulmão rígido.\n\nAumento do diâmetro anteroposterior (D): o tórax do lactente é mais arredondado, mas isso não explica a tendência à atelectasia.",
    "reference": "Nelson — Tratado de Pediatria / SBP — Fisiologia respiratória pediátrica",
    "tags": [
      "pediatria",
      "fisiologia respiratória",
      "lactente"
    ]
  },
  {
    "id": "vida2026-38",
    "topography": "11",
    "module": "Pediatria",
    "text": "Em crianças pequenas, o débito cardíaco em repouso e em situações de estresse hemodinâmico depende mais de variações da frequência cardíaca do que do volume sistólico. Essa dependência está relacionada principalmente à:",
    "options": [
      "(A) Redução da contratilidade miocárdica basal.",
      "(B) Aumento do retorno venoso em posição supina.",
      "(C) Menor capacidade de aumento do volume sistólico.",
      "(D) Maior tamanho absoluto das câmaras cardíacas."
    ],
    "correctAnswer": 2,
    "explanation": "O miocárdio imaturo tem menos sarcômeros contráteis, menor complacência e já trabalha perto do máximo da curva de Frank-Starling. Como o volume sistólico aumenta pouco, o débito cardíaco da criança pequena depende sobretudo da frequência cardíaca — por isso a bradicardia é tão grave.",
    "commentary": "Redução da contratilidade basal (A): a contratilidade basal é adequada; a limitação é a reserva para aumentar o volume sistólico.\n\nAumento do retorno venoso na posição supina (B): não explica a dependência da frequência.\n\nCâmaras maiores (D): as câmaras são menores em termos absolutos.",
    "reference": "Nelson — Tratado de Pediatria / PALS — AHA",
    "tags": [
      "pediatria",
      "fisiologia cardiovascular",
      "débito cardíaco"
    ]
  },
  {
    "id": "vida2026-39",
    "topography": "11",
    "topic": "Desenvolvimento neuropsicomotor",
    "module": "Pediatria",
    "text": "O Transtorno do Espectro Autista (TEA) caracteriza-se por déficits persistentes na comunicação social e padrões restritos e repetitivos de comportamento. O marco do desenvolvimento neuropsicomotor cuja ausência aos 12 meses de idade constitui sinal de alerta precoce (red flag) para TEA e deve motivar encaminhamento para avaliação especializada é:",
    "options": [
      "(A) Ausência de atenção compartilhada e apontar protodeclarativo.",
      "(B) Ausência de marcha independente sem apoio.",
      "(C) Vocabulário expressivo inferior a 10 palavras.",
      "(D) Incapacidade de empilhar três cubos."
    ],
    "correctAnswer": 0,
    "explanation": "Ausência de atenção compartilhada (olhar para o que o outro aponta, mostrar objetos) e de apontar protodeclarativo (apontar para compartilhar interesse) aos 12 meses é sinal de alerta precoce para TEA e motivo para avaliação e aplicação do M-CHAT a partir dos 16–18 meses.",
    "commentary": "Marcha independente (B): pode surgir até 15–18 meses; o atraso motor isolado não é marcador de TEA.\n\nVocabulário < 10 palavras (C): critério de atraso de linguagem mais tarde (por volta de 18 meses).\n\nEmpilhar três cubos (D): marco motor fino de cerca de 15–18 meses.",
    "reference": "SBP — Manual de Orientação sobre Transtorno do Espectro do Autismo (2019) / AAP",
    "tags": [
      "pediatria",
      "transtorno do espectro autista",
      "desenvolvimento neuropsicomotor"
    ]
  },
  {
    "id": "vida2026-40",
    "topography": "11",
    "topic": "Desenvolvimento neuropsicomotor",
    "module": "Pediatria",
    "text": "O Transtorno do Déficit de Atenção e Hiperatividade (TDAH) apresenta base neurobiológica com disfunção nos sistemas dopaminérgico e noradrenérgico. O metilfenidato, medicamento de primeira linha no tratamento farmacológico do TDAH, exerce seu efeito terapêutico primário através do mecanismo de:",
    "options": [
      "(A) Agonismo direto dos receptores dopaminérgicos D2 e D3.",
      "(B) Inibição da monoamina oxidase com aumento de catecolaminas.",
      "(C) Bloqueio dos receptores histaminérgicos H1 com sedação.",
      "(D) Inibição da recaptação de dopamina e noradrenalina no terminal pré-sináptico."
    ],
    "correctAnswer": 3,
    "explanation": "O metilfenidato bloqueia os transportadores de dopamina (DAT) e de noradrenalina (NET), aumentando essas catecolaminas na fenda sináptica do córtex pré-frontal e do estriado.",
    "commentary": "Agonismo D2/D3 (A): mecanismo de pramipexol e ropinirol.\n\nInibição da MAO (B): mecanismo dos IMAO.\n\nBloqueio H1 com sedação (C): anti-histamínicos; o metilfenidato é estimulante.",
    "reference": "Stahl — Psicofarmacologia / ABDA",
    "tags": [
      "psiquiatria infantil",
      "TDAH",
      "metilfenidato"
    ]
  },
  {
    "id": "vida2026-41",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "A fisiopatologia central da bronquiolite viral aguda por Vírus Sincicial Respiratório (VSR) no lactente caracteriza-se por:",
    "options": [
      "(A) Necrose de células epiteliais ciliadas dos bronquíolos, inflamação peribronquiolar e obstrução por muco e debris.",
      "(B) Broncoespasmo generalizado reversível mediado primariamente por IgE e hiper-reatividade de vias aéreas.",
      "(C) Destruição septal alveolar com formação de grandes cistos e diminuição da superfície de troca gasosa.",
      "(D) Hipertensão pulmonar primária por vasoconstrição arterial e remodelamento vascular irreversível."
    ],
    "correctAnswer": 0,
    "explanation": "O VSR infecta o epitélio bronquiolar e causa necrose das células ciliadas, edema e infiltrado inflamatório peribronquiolar; muco e restos celulares obstruem bronquíolos de pequeno calibre, gerando aprisionamento de ar e atelectasias.",
    "commentary": "Broncoespasmo mediado por IgE (B): mecanismo da asma alérgica; por isso broncodilatadores ajudam pouco na bronquiolite.\n\nDestruição septal com cistos (C): descreve enfisema ou displasia, não a bronquiolite aguda.\n\nHipertensão pulmonar primária (D): sem relação com a fisiopatologia da bronquiolite.",
    "reference": "Nelson — Tratado de Pediatria / SBP — Diretrizes para VSR (2017)",
    "tags": [
      "pneumologia pediátrica",
      "bronquiolite viral aguda",
      "VSR"
    ]
  },
  {
    "id": "vida2026-42",
    "topography": "11",
    "topic": "Pneumonia infantil",
    "module": "Pediatria",
    "text": "Em um pré-escolar (3 anos) com febre alta, tosse produtiva e leucocitose com desvio à esquerda, o achado radiológico de tórax mais sugestivo de pneumonia bacteriana típica (ex.: por Streptococcus pneumoniae) é:",
    "options": [
      "(A) Padrão intersticial bilateral difuso com hiperinsuflação.",
      "(B) Consolidação alveolar lobar ou segmentar bem definida.",
      "(C) Opacidades peribronquiais bilaterais com atelectasias lineares.",
      "(D) Derrame pleural volumoso unilateral sem consolidação parenquimatosa evidente."
    ],
    "correctAnswer": 1,
    "explanation": "A pneumonia pneumocócica típica causa consolidação alveolar lobar ou segmentar, bem delimitada, por vezes com broncograma aéreo; em crianças pode aparecer como pneumonia \"redonda\".",
    "commentary": "Padrão intersticial bilateral com hiperinsuflação (A) e opacidades peribronquiais com atelectasias (C): sugerem infecção viral ou atípica.\n\nDerrame volumoso sem consolidação (D): pode complicar a pneumonia, mas sem consolidação não é o padrão típico.",
    "reference": "SBP — Pneumonia adquirida na comunidade na infância / BTS — Paediatric CAP Guideline (2011)",
    "tags": [
      "pneumologia pediátrica",
      "pneumonia adquirida na comunidade",
      "radiologia"
    ]
  },
  {
    "id": "vida2026-43",
    "topography": "11",
    "topic": "Anemia ferropriva",
    "module": "Pediatria",
    "text": "Uma criança de 2 anos é trazida à consulta com queixa de fadiga progressiva e irritabilidade. Ao exame físico, apresenta palidez cutâneo-mucosa (++/4+) e taquicardia leve. O hemograma revela hemoglobina de 9,5 g/dL, VCM de 70 fL, HCM de 22 pg e RDW de 16%. Sobre a interpretação desses achados laboratoriais e sua correlação com a cinética do ferro, é correto afirmar:",
    "options": [
      "(A) A ferritina sérica é o marcador mais sensível para o diagnóstico, porém sua normalidade exclui a deficiência de ferro mesmo na vigência de quadros febris ou inflamatórios agudos.",
      "(B) O aumento do RDW (anisocitose) é um dos primeiros sinais hematológicos da carência de ferro, ocorrendo antes mesmo da queda significativa do VCM, o que ajuda a diferenciar da Beta-talassemia menor (traço talassêmico), onde o RDW costuma ser normal.",
      "(C) A reticulocitose marcada é um achado esperado na fase inicial da anemia ferropriva não tratada, indicando uma tentativa medular compensatória de corrigir a hipóxia tecidual.",
      "(D) O índice de Mentzer (VCM/RBC) costuma ser menor que 13 na anemia ferropriva e maior que 13 nas talassemias, sendo este o critério definitivo para dispensa da dosagem de ferritina."
    ],
    "correctAnswer": 1,
    "explanation": "O RDW elevado (anisocitose) aparece cedo na ferropenia, antes de o VCM cair muito, porque convivem hemácias normais e microcíticas. No traço talassêmico beta, a microcitose é homogênea e o RDW tende a ser normal — dado útil no diagnóstico diferencial.",
    "commentary": "Ferritina normal exclui ferropenia mesmo com febre (A): a ferritina é proteína de fase aguda e pode estar falsamente normal na inflamação.\n\nReticulocitose (C): a anemia ferropriva não tratada é hipoproliferativa, com reticulócitos baixos.\n\nÍndice de Mentzer como critério definitivo (D): é só uma triagem; a ferritina continua necessária.",
    "reference": "SBP — Consenso sobre anemia ferropriva (2021) / Nelson — Tratado de Pediatria",
    "tags": [
      "hematologia pediátrica",
      "anemia ferropriva",
      "RDW",
      "talassemia"
    ]
  },
  {
    "id": "vida2026-44",
    "topography": "11",
    "topic": "Anemia ferropriva",
    "module": "Pediatria",
    "text": "Após a confirmação diagnóstica de anemia ferropriva, inicia-se a reposição oral de ferro. O pediatra deve orientar a família sobre a posologia, fatores de absorção e tempo de tratamento. Assinale a alternativa que apresenta a conduta terapêutica correta:",
    "options": [
      "(A) A dose terapêutica de ferro elementar recomendada é de 3 a 6 mg/kg/dia, e o tratamento deve ser suspenso imediatamente assim que a hemoglobina atingir os valores normais para a idade, evitando-se sobrecarga hepática.",
      "(B) A administração do sulfato ferroso deve ser feita preferencialmente durante as refeições principais (almoço ou jantar) e misturada ao leite, visando minimizar os efeitos gastrointestinais e garantir a adesão.",
      "(C) A resposta terapêutica inicial é evidenciada pelo aumento dos níveis de hemoglobina em 48 horas; caso isso não ocorra, deve-se considerar imediatamente a falha terapêutica por má absorção ou diagnóstico incorreto.",
      "(D) O tratamento deve ser mantido por, no mínimo, 2 a 3 meses após a normalização dos níveis de hemoglobina, visando a repleção dos estoques corporais (ferritina), sendo a crise reticulocitária (pico de reticulócitos) o primeiro sinal de resposta medular, ocorrendo entre o 5º e 10º dia."
    ],
    "correctAnswer": 3,
    "explanation": "Tratamento oral com 3–6 mg/kg/dia de ferro elementar, longe das refeições e do leite. A primeira resposta é o pico de reticulócitos entre 5 e 10 dias; a hemoglobina sobe em 4 semanas. Após normalizar a hemoglobina, mantém-se o ferro por 2 a 3 meses para repor os estoques.",
    "commentary": "Suspender ao normalizar a hemoglobina (A): os estoques ainda estão vazios e a anemia volta.\n\nTomar com leite nas refeições (B): cálcio, fitatos e taninos reduzem a absorção; o ideal é em jejum ou com suco cítrico.\n\nHemoglobina sobe em 48 h (C): a resposta hematimétrica demora; nas primeiras 48–72 h melhora apenas a irritabilidade.",
    "reference": "SBP — Consenso sobre anemia ferropriva (2021) / Ministério da Saúde — Programa Nacional de Suplementação de Ferro",
    "tags": [
      "hematologia pediátrica",
      "anemia ferropriva",
      "sulfato ferroso"
    ]
  },
  {
    "id": "vida2026-45",
    "topography": "13",
    "topic": "Depressão maior",
    "module": "Pediatria",
    "text": "Na depressão maior na adolescência, modelos neurobiológicos descrevem disfunção de circuitos fronto-límbicos com hipoatividade monoaminérgica, alvo dos inibidores seletivos da recaptação de serotonina (ISRS). O principal sistema envolvido é o da via:",
    "options": [
      "(A) GABAérgica espinocerebelar.",
      "(B) Glutamatérgica retinotectal.",
      "(C) Serotoninérgica corticolímbica.",
      "(D) Dopaminérgica nigroestriatal."
    ],
    "correctAnswer": 2,
    "explanation": "Os modelos neurobiológicos da depressão destacam hipofunção serotoninérgica nos circuitos corticolímbicos (córtex pré-frontal, amígdala, hipocampo), alvo dos ISRS, como a fluoxetina, primeira escolha na adolescência.",
    "commentary": "GABAérgica espinocerebelar (A), glutamatérgica retinotectal (B): vias inexistentes com esse papel ou sem relação com a depressão.\n\nDopaminérgica nigroestriatal (D): relacionada ao controle motor (Parkinson, efeitos extrapiramidais).",
    "reference": "Stahl — Psicofarmacologia / AACAP — Depressive Disorders Practice Parameter",
    "tags": [
      "psiquiatria infantil",
      "depressão",
      "ISRS",
      "adolescência"
    ]
  },
  {
    "id": "vida2026-46",
    "topography": "7.2",
    "module": "Pediatria",
    "text": "Na acne vulgar do adolescente, a sequência fisiopatológica clássica inicia-se no infundíbulo folicular, predispondo à formação de comedões e à inflamação perifolicular. O evento inicial mais característico é a:",
    "options": [
      "(A) Hipoprodução sebácea.",
      "(B) Necrose epidérmica difusa.",
      "(C) Vasculite leucocitoclástica.",
      "(D) Hiperqueratinização folicular."
    ],
    "correctAnswer": 3,
    "explanation": "A acne começa com a hiperqueratinização do infundíbulo folicular, que forma o microcomedão. Depois entram o aumento da produção sebácea (estímulo androgênico), a proliferação de Cutibacterium acnes e a inflamação.",
    "commentary": "Hipoprodução sebácea (A): há hipersecreção de sebo.\n\nNecrose epidérmica (B) e vasculite leucocitoclástica (C): não fazem parte da fisiopatologia da acne.",
    "reference": "SBD — Consenso Brasileiro de Acne / Fitzpatrick — Dermatologia",
    "tags": [
      "dermatologia",
      "acne vulgar",
      "adolescência"
    ]
  },
  {
    "id": "vida2026-47",
    "topography": "11",
    "topic": "Desidratação",
    "module": "Pediatria",
    "text": "Lactente de 8 meses apresenta quadro de desidratação grave por gastroenterite aguda. Ao exame físico apresenta letargia, mucosas ressecadas, ausência de lágrimas, tempo de enchimento capilar de 4 segundos e sinal da prega cutânea persistente. Segundo protocolo da OMS, o plano terapêutico inicial para este paciente envolve reidratação venosa rápida com solução isotônica no volume de:",
    "options": [
      "(A) 70 mL/kg em 3 horas seguidos de reavaliação.",
      "(B) 50 mL/kg em 1 hora seguidos de reavaliação.",
      "(C) 20 mL/kg em bolus repetidos até melhora clínica.",
      "(D) 100 mL/kg divididos em 6 horas (primeira hora 30 mL/kg)."
    ],
    "correctAnswer": 3,
    "explanation": "No Plano C da OMS para menores de 12 meses: 100 mL/kg de solução isotônica (Ringer lactato ou soro fisiológico) em 6 horas — 30 mL/kg na primeira hora e 70 mL/kg nas 5 horas seguintes. Em maiores de 1 ano, o mesmo volume é feito em 3 horas (30 mL/kg em 30 min e 70 mL/kg em 2,5 h).",
    "commentary": "70 mL/kg em 3 h (A): é só a segunda etapa, e o tempo serve para maiores de 1 ano.\n\n50 mL/kg em 1 h (B): não corresponde ao protocolo.\n\nBolus de 20 mL/kg repetidos (C): é a fase de expansão adotada pelo Ministério da Saúde no Brasil e no choque (PALS), mas a pergunta pede o protocolo da OMS.",
    "reference": "OMS — The Treatment of Diarrhoea (2005) / Ministério da Saúde — Manejo do paciente com diarreia",
    "tags": [
      "pediatria",
      "desidratação",
      "gastroenterite aguda",
      "terapia de reidratação"
    ]
  },
  {
    "id": "vida2026-48",
    "topography": "7.2",
    "topic": "Escabiose",
    "module": "Pediatria",
    "text": "Lactente de 8 meses apresenta lesões papulares eritematosas em tronco, axilas e regiões interdigitais, com escoriações, compatíveis com escabiose. A conduta terapêutica de primeira linha para esta faixa etária e a orientação epidemiológica correta são:",
    "options": [
      "(A) Ivermectina oral em dose única; tratar apenas contactantes sintomáticos.",
      "(B) Benzoato de benzila loção; isolar a criança por 7 dias.",
      "(C) Permetrina 5% loção em todo o corpo (exceto face); tratar todos os contactantes domiciliares simultaneamente.",
      "(D) Corticoide tópico de alta potência para alívio do prurido; tratar apenas a mãe."
    ],
    "correctAnswer": 2,
    "explanation": "Escabiose em lactente acima de 2 meses: permetrina 5% em todo o corpo, inclusive couro cabeludo, face (poupando olhos e boca), dobras e unhas, por 8–12 horas, repetida em 7 dias. Todos os contactantes domiciliares devem ser tratados ao mesmo tempo, mesmo sem sintomas.\n\nObservação: em lactentes o couro cabeludo e a face costumam ser acometidos e também tratados; a alternativa correta mesmo assim é a C.",
    "commentary": "Ivermectina oral (A): contraindicada em menores de 15 kg ou 5 anos; e todos os contactantes devem ser tratados.\n\nBenzoato de benzila e isolamento (B): é irritante em lactentes, e o isolamento por 7 dias não é necessário (após 24 h de tratamento não há transmissão).\n\nCorticoide tópico (D): não trata a infestação.",
    "reference": "SBP — Escabiose / Ministério da Saúde — Guia de Vigilância",
    "tags": [
      "dermatologia pediátrica",
      "escabiose",
      "permetrina"
    ]
  },
  {
    "id": "vida2026-49",
    "topography": "2.1",
    "topic": "Tabagismo",
    "module": "Clínica Médica",
    "text": "A Bupropiona é um antidepressivo frequentemente utilizado, inclusive para cessação do tabagismo, como um dos medicamentos ofertados na Atenção Básica, que apresenta um perfil de efeitos colaterais distinto. O mecanismo de ação farmacológico principal desta droga baseia-se na:",
    "options": [
      "(A) Inibição seletiva da recaptação de serotonina (ISRS).",
      "(B) Inibição da recaptação de noradrenalina e dopamina.",
      "(C) Antagonismo de receptores 5-HT2A e agonismo parcial 5-HT1A.",
      "(D) Inibição da enzima monoaminoxidase (IMAO)."
    ],
    "correctAnswer": 1,
    "explanation": "A bupropiona inibe a recaptação de noradrenalina e dopamina (IRND), sem ação serotoninérgica relevante. Por isso não causa disfunção sexual nem ganho de peso, ajuda na cessação do tabagismo e pode reduzir o limiar convulsivo.",
    "commentary": "ISRS (A): fluoxetina, sertralina etc.\n\nAntagonismo 5-HT2A com agonismo 5-HT1A (C): perfil de trazodona/vilazodona e de alguns atípicos.\n\nIMAO (D): tranilcipromina, selegilina.",
    "reference": "Stahl — Psicofarmacologia / INCA — Protocolo Clínico de Tratamento do Tabagismo",
    "tags": [
      "psiquiatria",
      "bupropiona",
      "tabagismo",
      "antidepressivos"
    ]
  },
  {
    "id": "vida2026-50",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "De acordo com a Política Nacional de Atenção Básica, é condição essencial para o alcance de resultados que atendam às necessidades de saúde da população, na ótica da integralidade da atenção à saúde e visa estabelecer processos de trabalho que considerem os determinantes, os riscos e danos à saúde, na perspectiva da intra e intersetorialidade:",
    "options": [
      "(A) A centralização dos processos de trabalho em unidades hospital.",
      "(B) A integração entre a Vigilância em Saúde e Atenção Básica.",
      "(C) A coordenação entre os serviços de urgência e a Atenção Básica.",
      "(D) A oferta exclusiva de serviços especializados para doenças crônicas."
    ],
    "correctAnswer": 1,
    "explanation": "A PNAB (Portaria 2.436/2017) afirma que a integração entre a Vigilância em Saúde e a Atenção Básica é condição essencial para a integralidade, com processos de trabalho que considerem os determinantes, os riscos e os danos à saúde, numa perspectiva intra e intersetorial.",
    "commentary": "Centralizar o trabalho em hospitais (A): contraria a lógica da Atenção Básica.\n\nCoordenação com a urgência (C): faz parte da rede, mas não é a condição citada na PNAB.\n\nOferta exclusiva de serviços especializados (D): contraria a integralidade.",
    "reference": "Portaria GM/MS nº 2.436/2017 — Política Nacional de Atenção Básica",
    "tags": [
      "saúde coletiva",
      "PNAB",
      "atenção básica",
      "vigilância em saúde"
    ]
  },
  {
    "id": "vida2026-51",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Saúde Coletiva",
    "text": "Em programas de controle da tuberculose, o esquema básico inicial para tuberculose pulmonar sensível em adultos imunocompetentes utiliza quatro fármacos de primeira linha, em fase intensiva, para reduzir carga bacilar e prevenir resistência. Esses medicamentos são:",
    "options": [
      "(A) Isoniazida, Pirazinamida, Claritromicina, Etambutol.",
      "(B) Rifampicina, Doxiciclina, Sulfametoxazol, Amoxicilina.",
      "(C) Rifampicina, Isoniazida, Pirazinamida, Etambutol.",
      "(D) Rifampicina, Isoniazida, Ciprofloxacino, Etambutol."
    ],
    "correctAnswer": 2,
    "explanation": "O esquema básico da tuberculose sensível em adultos é RHZE (rifampicina, isoniazida, pirazinamida, etambutol) por 2 meses, seguido de RH por 4 meses, em comprimidos de dose fixa combinada.",
    "commentary": "Claritromicina (A), doxiciclina, sulfametoxazol, amoxicilina (B) e ciprofloxacino (D): não fazem parte do esquema básico; as fluoroquinolonas entram nos esquemas para resistência.",
    "reference": "Ministério da Saúde — Manual de Recomendações para o Controle da Tuberculose no Brasil (2019)",
    "tags": [
      "saúde coletiva",
      "tuberculose",
      "RHZE"
    ]
  },
  {
    "id": "vida2026-52",
    "topography": "13",
    "topic": "Abstinência alcoólica",
    "module": "Clínica Médica",
    "text": "Paciente com uso crônico e pesado de álcool desenvolve déficit de memória anterógrada grave, com confabulações e relativa preservação de outras funções cognitivas; identifique o transtorno orgânico relacionado ao uso de substâncias:",
    "options": [
      "(A) Transtorno amnéstico alcoólico (síndrome de Korsakoff).",
      "(B) Transtorno de ansiedade generalizada.",
      "(C) Transtorno somatomorfo indiferenciado.",
      "(D) Transtorno obsessivo-compulsivo."
    ],
    "correctAnswer": 0,
    "explanation": "É a mesma questão 20 da prova, repetida pela banca. Amnésia anterógrada grave com confabulação em etilista crônico: síndrome de Korsakoff, por deficiência de tiamina.",
    "commentary": "TAG (B), transtorno somatomorfo (C) e TOC (D): não explicam amnésia com confabulação e não são transtornos orgânicos ligados ao álcool.",
    "reference": "CID-10 (F10.6) / DSM-5-TR",
    "tags": [
      "psiquiatria",
      "síndrome de Korsakoff",
      "álcool"
    ]
  },
  {
    "id": "vida2026-53",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "O rastreamento do câncer de colo uterino no Brasil utiliza o exame citopatológico (Papanicolau) como método principal. Segundo as Diretrizes Brasileiras para Rastreamento do\n\nCâncer do Colo do Útero (INCA), a periodicidade recomendada para mulheres na faixa etária de 25 a 64 anos, após dois exames anuais consecutivos negativos, é:",
    "options": [
      "(A) Anual.",
      "(B) Bienal.",
      "(C) Trienal.",
      "(D) Quinquenal."
    ],
    "correctAnswer": 2,
    "explanation": "Pelas Diretrizes do INCA (2016), o citopatológico é feito dos 25 aos 64 anos em mulheres que já iniciaram a vida sexual: os dois primeiros anualmente e, se ambos negativos, a cada 3 anos. O Ministério da Saúde está substituindo gradualmente esse rastreamento pelo teste de DNA-HPV a cada 5 anos.",
    "commentary": "Anual (A): só os dois primeiros exames.\n\nBienal (B): não é a periodicidade brasileira.\n\nQuinquenal (D): é o intervalo do teste de DNA-HPV negativo no novo programa, não do Papanicolau.",
    "reference": "INCA — Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero (2016) / Ministério da Saúde — Rastreamento com teste de DNA-HPV (implantação a partir de 2024)",
    "tags": [
      "ginecologia",
      "câncer do colo do útero",
      "rastreamento",
      "citopatológico"
    ]
  },
  {
    "id": "vida2026-54",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Em um estudo epidemiológico transversal que avalia a associação entre exposição a um agente e uma doença, a medida de associação mais apropriada para se calcular diretamente é o(a):",
    "options": [
      "(A) Razão de Riscos (RR).",
      "(B) Odds Ratio (OR) de prevalência.",
      "(C) Razão de Taxas de Incidência.",
      "(D) Razão de Prevalências (RP)."
    ],
    "correctAnswer": 3,
    "explanation": "O estudo transversal mede prevalência, não incidência. A medida de associação calculada diretamente é a razão de prevalências (prevalência entre expostos ÷ prevalência entre não expostos).",
    "commentary": "Razão de riscos (A) e razão de taxas de incidência (C): exigem seguimento no tempo (coorte).\n\nOdds ratio de prevalência (B): também pode ser calculada, mas superestima a associação quando o desfecho é comum; a medida natural do desenho é a RP.",
    "reference": "Medronho — Epidemiologia / Rouquayrol — Epidemiologia & Saúde",
    "tags": [
      "epidemiologia",
      "estudo transversal",
      "razão de prevalências",
      "medidas de associação"
    ]
  },
  {
    "id": "vida2026-55",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Para um gestor de saúde pública que precisa priorizar intervenções populacionais, a medida epidemiológica que estima a proporção de casos de uma doença na população que poderia ser evitada se uma exposição de risco fosse eliminada é a:",
    "options": [
      "(A) Fração Atribuível Populacional (FAP).",
      "(B) Fração Atribuível entre os Expostos (FAE).",
      "(C) Fração Preventiva Populacional (FPP).",
      "(D) Risco Atribuível (RA)."
    ],
    "correctAnswer": 0,
    "explanation": "A fração atribuível populacional estima a proporção dos casos da população que seria evitada se a exposição fosse eliminada; depende da força da associação e da prevalência da exposição. É a medida útil para o gestor priorizar intervenções.",
    "commentary": "Fração atribuível entre expostos (B): proporção evitável apenas entre os expostos.\n\nFração preventiva (C): usada para exposições protetoras (como vacinas).\n\nRisco atribuível (D): diferença absoluta de risco entre expostos e não expostos.",
    "reference": "Medronho — Epidemiologia / Rothman — Epidemiologia Moderna",
    "tags": [
      "epidemiologia",
      "fração atribuível populacional",
      "medidas de impacto"
    ]
  },
  {
    "id": "vida2026-56",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "No contexto da Vigilância Epidemiológica, a identificação e manejo de Eventos Adversos Pós-Vacinação (EAPV) são cruciais para a segurança do programa. Diante de um paciente que apresenta um evento adverso considerado grave ou inusitado após a vacinação, a conduta imediata correta é:",
    "options": [
      "(A) Considerar o evento como coincidência temporal e não notificar, a menos que haja óbito confirmado.",
      "(B) Aguardar a resolução completa dos sintomas para realizar a notificação, a fim de classificar corretamente a gravidade.",
      "(C) Notificar o caso imediatamente ao sistema de vigilância (e-SUS Notifica/SI-EAVI), mesmo antes da confirmação da relação causal.",
      "(D) Suspender definitivamente o esquema vacinal para todos os pacientes da unidade até que o lote seja periciado."
    ],
    "correctAnswer": 2,
    "explanation": "Todo evento adverso pós-vacinação grave ou inusitado deve ser notificado imediatamente (até 24 horas) ao sistema de vigilância (e-SUS Notifica), mesmo sem confirmação de relação causal. A investigação vem depois.",
    "commentary": "Não notificar salvo óbito (A): todo EAPV grave é de notificação compulsória imediata.\n\nAguardar a resolução (B): atrasa a investigação e a detecção de sinais de segurança.\n\nSuspender toda a vacinação da unidade (D): medida desproporcional; o lote pode ser suspenso cautelarmente, conforme orientação da vigilância.",
    "reference": "Ministério da Saúde — Manual de Vigilância Epidemiológica de Eventos Adversos Pós-Vacinação (2021)",
    "tags": [
      "saúde coletiva",
      "eventos adversos pós-vacinação",
      "vigilância epidemiológica",
      "notificação compulsória"
    ]
  },
  {
    "id": "vida2026-57",
    "topography": "10",
    "topic": "Dengue",
    "module": "Clínica Médica",
    "text": "Paciente de 28 anos, com diagnóstico de Dengue, retorna à Unidade de Saúde da Família no 4º dia de evolução. Relata que a febre cedeu nas últimas 12 horas (período de defervescência), mas sente-se mais \"prostrado\". Durante o exame físico direcionado para identificação de sinais de alarme (Grupo C), o achado clínico que indica aumento da permeabilidade vascular e exige hidratação venosa imediata é:",
    "options": [
      "(A) Hepatomegalia dolorosa palpável maior que 2 cm abaixo do rebordo costal.",
      "(B) Prova do laço positiva com surgimento de petéquias no antebraço.",
      "(C) Presença de exantema maculopapular pruriginoso em tronco e membros.",
      "(D) Hiperemia conjuntival e dor intensa à movimentação ocular extrínseca."
    ],
    "correctAnswer": 0,
    "explanation": "Na fase crítica da dengue (defervescência, 3º–7º dia), os sinais de alarme indicam extravasamento plasmático e exigem hidratação venosa (grupo C). Entre eles: dor abdominal intensa, vômitos persistentes, acúmulo de líquidos, hipotensão postural, letargia, sangramento de mucosa, aumento do hematócrito e hepatomegalia > 2 cm.",
    "commentary": "Prova do laço positiva (B): classifica o paciente como grupo B, sem ser sinal de alarme.\n\nExantema pruriginoso (C): comum e benigno.\n\nHiperemia conjuntival e dor ocular (D): sintomas da fase febril, mais sugestivos de outras arboviroses ou de dengue clássica, sem extravasamento.",
    "reference": "Ministério da Saúde — Dengue: Diagnóstico e Manejo Clínico (2024)",
    "tags": [
      "infectologia",
      "dengue",
      "sinais de alarme"
    ]
  },
  {
    "id": "vida2026-58",
    "topography": "1.1",
    "topic": "Demências",
    "module": "Clínica Médica",
    "text": "Em demência tipo Alzheimer de início senil, qual o domínio cognitivo tipicamente mais comprometido nas fases iniciais do quadro?",
    "options": [
      "(A) Linguagem expressiva com afasia fluente grave.",
      "(B) Práxia construtiva com apraxia ideomotora exuberante.",
      "(C) Funções executivas com desinibição comportamental intensa.",
      "(D) Memória episódica recente com esquecimentos de eventos cotidianos."
    ],
    "correctAnswer": 3,
    "explanation": "Na doença de Alzheimer típica, o primeiro e principal domínio afetado é a memória episódica recente (aquisição de novas informações), pelo acometimento precoce do hipocampo e do córtex entorrinal. Linguagem, praxias e funções executivas são comprometidas depois.",
    "commentary": "Afasia fluente grave (A): sugere variantes de linguagem (afasia progressiva primária) ou fase avançada.\n\nApraxia exuberante (B): sugere atrofia cortical posterior ou fase avançada.\n\nDisfunção executiva com desinibição (C): perfil da demência frontotemporal variante comportamental.",
    "reference": "Academia Brasileira de Neurologia — Recomendações para o diagnóstico da doença de Alzheimer (2022)",
    "tags": [
      "neurologia",
      "doença de Alzheimer",
      "demências",
      "geriatria"
    ]
  },
  {
    "id": "vida2026-59",
    "topography": "15",
    "topic": "Imunização",
    "module": "Saúde Coletiva",
    "text": "O Programa Nacional de Imunizações ampliou em 2024 a estratégia de vacinação contra HPV, incorporando mudanças no esquema vacinal e na faixa etária. A modificação que visa maximizar a cobertura vacinal e simplificar a adesão ao programa estabelece para crianças e adolescentes de 9 a 14 anos o esquema de:",
    "options": [
      "(A) Dose única.",
      "(B) Três doses (0, 2 e 6 meses).",
      "(C) Duas doses com intervalo de 6 meses.",
      "(D) Duas doses com intervalo de 12 meses."
    ],
    "correctAnswer": 0,
    "explanation": "Em 2024 o PNI adotou o esquema de dose única da vacina HPV para meninas e meninos de 9 a 14 anos, seguindo a recomendação da OMS, para aumentar a cobertura e simplificar a adesão.",
    "commentary": "Três doses (B): esquema para imunossuprimidos (PVHIV, transplantados, pacientes oncológicos) de 9 a 45 anos.\n\nDuas doses com 6 meses (C): era o esquema anterior a 2024.\n\nDuas doses com 12 meses (D): não é esquema do PNI.",
    "reference": "Ministério da Saúde — Nota Técnica sobre dose única da vacina HPV (2024)",
    "tags": [
      "saúde coletiva",
      "vacinação",
      "HPV",
      "PNI"
    ]
  },
  {
    "id": "vida2026-60",
    "topography": "13",
    "topic": "Esquizofrenia",
    "module": "Clínica Médica",
    "text": "Os antipsicóticos de segunda geração (atípicos), como a Risperidona e a Quetiapina, diferenciam-se dos de primeira geração (típicos) pelo perfil de ligação aos receptores e menor incidência de sintomas extrapiramidais. Essa diferença deve-se, primariamente, à combinação do bloqueio dopaminérgico D2 com:",
    "options": [
      "(A) O agonismo de receptores GABA-A.",
      "(B) O potente antagonismo de receptores serotoninérgicos 5-HT2A.",
      "(C) O bloqueio irreversível de canais de sódio voltagem-dependentes.",
      "(D) A inibição da recaptação de glutamato na fenda sináptica."
    ],
    "correctAnswer": 1,
    "explanation": "Os antipsicóticos atípicos combinam bloqueio D2 (geralmente com dissociação rápida) com potente antagonismo 5-HT2A. O bloqueio serotoninérgico libera dopamina na via nigroestriatal, reduzindo os efeitos extrapiramidais.",
    "commentary": "Agonismo GABA-A (A): mecanismo dos benzodiazepínicos.\n\nBloqueio irreversível de canais de sódio (C): não existe para antipsicóticos; anticonvulsivantes bloqueiam canais de sódio de forma reversível.\n\nInibição da recaptação de glutamato (D): não é o mecanismo dos atípicos.",
    "reference": "Stahl — Psicofarmacologia",
    "tags": [
      "psiquiatria",
      "antipsicóticos",
      "esquizofrenia"
    ]
  }
];
