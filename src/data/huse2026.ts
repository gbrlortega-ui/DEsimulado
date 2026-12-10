import { Question } from '../types';

// HUSE — Hospital de Urgências de Sergipe 2026 — residência médica. 100 questões, 5 alternativas.
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
// Onde o oficial é discutível: outra alternativa aceita em `alsoAccepted` (com `alert`).
export const HUSE_2026_QUESTIONS: Question[] = [
  {
    "id": "huse2026-1",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Cirurgia",
    "text": "Homem de 65 anos, tabagista, com angina estável controlada, agendada para colectomia eletiva por câncer de cólon. ECO recente mostra FEVE 40%. Segundo o manejo perioperatório recomendado em Cirurgia Geral, qual a conduta mais adequada em relação ao risco cardíaco?",
    "options": [
      "(A) Contraindicar a cirurgia e indicar revascularização miocárdica prévia.",
      "(B) Prosseguir com a cirurgia eletiva, mantendo a medicação habitual e vigilância hemodinâmica no intra e pós-operatório.",
      "(C) Adiar a cirurgia por pelo menos 12 meses para otimização função cardíaca.",
      "(D) Cancelar a cirurgia e indicar angioplastia visto que a FEVE é < 50%.",
      "(E) Solicitar teste ergométrico e, se normal, seguir com a programação da cirurgia, tendo o cuidado de suspender os fármacos cardiovasculares no dia da cirurgia."
    ],
    "correctAnswer": 1,
    "explanation": "Angina estável e controlada, com FEVE de 40%, em cirurgia oncológica eletiva: não há condição cardíaca ativa que obrigue adiar. Revascularização profilática não reduz eventos perioperatórios em doença coronariana estável (estudo CARP). A conduta é operar com o tratamento otimizado mantido (betabloqueador, estatina) e monitorização intra e pós-operatória.",
    "commentary": "Revascularizar antes (A) ou angioplastia por FEVE < 50% (D): só se houver indicação independente da cirurgia; não melhora o desfecho perioperatório.\n\nAdiar 12 meses (C): atrasaria o tratamento do câncer sem benefício.\n\nTeste ergométrico e suspender os fármacos (E): o teste não muda a conduta em paciente estável, e suspender betabloqueador aumenta o risco de isquemia.",
    "reference": "Diretriz de Avaliação Cardiovascular Perioperatória — SBC (2024) / ESC — Non-cardiac Surgery (2022)",
    "tags": [
      "cirurgia",
      "avaliação perioperatória",
      "risco cardiovascular"
    ]
  },
  {
    "id": "huse2026-2",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Mulher de 58 anos será submetida a colectomia esquerda eletiva por adenocarcinoma de sigmóide. Não há sinais de infecção ativa. Qual o esquema de profilaxia antibiótica mais apropriado?",
    "options": [
      "(A) Não é necessária profilaxia em cirurgias colorretais eletivas.",
      "(B) Cefazolina isolada 30-60 minutos antes da incisão.",
      "(C) Cefazolina + metronidazol 30-60 minutos antes da incisão.",
      "(D) Ceftriaxona + azitromicina por 24 horas.",
      "(E) Piperacilina-tazobactam 30-60 minutos antes da incisão e continuar por 24 horas."
    ],
    "correctAnswer": 2,
    "explanation": "Cirurgia colorretal é potencialmente contaminada: a profilaxia precisa cobrir gram-negativos e anaeróbios, em dose única na indução (30–60 minutos antes da incisão). Cefazolina + metronidazol é o esquema recomendado (cefoxitina é alternativa).",
    "commentary": "Sem profilaxia (A): o risco de infecção de sítio cirúrgico é alto.\n\nCefazolina isolada (B): não cobre anaeróbios.\n\nCeftriaxona + azitromicina por 24 h (D): combinação sem fundamento, e a profilaxia não deve passar da dose única.\n\nPiperacilina-tazobactam por 24 h (E): espectro excessivo para profilaxia.",
    "reference": "ASHP/IDSA/SIS/SHEA — Antimicrobial Prophylaxis in Surgery (2013) / ANVISA",
    "tags": [
      "cirurgia colorretal",
      "antibioticoprofilaxia"
    ]
  },
  {
    "id": "huse2026-3",
    "topography": "1.5",
    "topic": "Câncer de tireoide",
    "module": "Cirurgia",
    "text": "Paciente de 35 anos com nódulo tireoidiano de 2,5 cm, citologia Bethesda VI (carcinoma papilífero), sem linfonodos palpáveis nem metástases à distância no exame físico e complementares de estadiamento. Qual é a abordagem cirúrgica inicial de escolha?",
    "options": [
      "(A) Lobectomia tireoidiana do lobo acometido sem istmectomia.",
      "(B) Tireoidectomia total.",
      "(C) Istmectomia exclusiva.",
      "(D) Tireoidectomia subtotal (deixar pequeno remanescente bilateral).",
      "(E) Esvaziamento cervical lateral associado a tireoidectomia total."
    ],
    "correctAnswer": 1,
    "explanation": "Carcinoma papilífero de 2,5 cm sem linfonodos nem metástases: pela ATA 2015, tumores de 1 a 4 cm de baixo risco podem ser tratados com lobectomia ou tireoidectomia total. A banca adotou a tireoidectomia total, que facilita a radioiodoterapia e o seguimento com tireoglobulina e é a conduta mais usada no Brasil.",
    "commentary": "Lobectomia sem istmectomia (A): a lobectomia oncológica inclui o istmo; sem ele a ressecção é incompleta.\n\nIstmectomia exclusiva (C): só para tumores pequenos restritos ao istmo.\n\nTireoidectomia subtotal (D): deixa tecido tireoidiano e não é técnica oncológica.\n\nEsvaziamento lateral (E): só com metástase linfonodal lateral comprovada.\n\nObservação: uma lobectomia completa (com istmo) também seria aceitável para esta paciente pela ATA.",
    "reference": "ATA — Management Guidelines for Thyroid Nodules and Differentiated Thyroid Cancer (2015) / SBEM",
    "tags": [
      "cirurgia de cabeça e pescoço",
      "câncer de tireoide",
      "carcinoma papilífero",
      "tireoidectomia"
    ]
  },
  {
    "id": "huse2026-4",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Homem de 55 anos, etilista e tabagista pesado, com disfagia progressiva para sólidos e perda ponderal importante. EDA mostra estenose vegetante no terço médio do esôfago, biópsia: carcinoma espinocelular. Em paciente potencialmente ressecável, qual é o tratamento cirúrgico padrão?",
    "options": [
      "(A) Esofagectomia trans-hiatal sem toracotomia.",
      "(B) Esofagectomia subtotal com acesso toracoabdominal, com reconstrução gástrica.",
      "(C) Dilatação endoscópica seriada sem ressecção.",
      "(D) Radioterapia exclusiva.",
      "(E) Gastrostomia definitiva para alimentação."
    ],
    "correctAnswer": 1,
    "explanation": "No carcinoma espinocelular do terço médio do esôfago ressecável, o tratamento padrão é a esofagectomia subtotal transtorácica (Ivor Lewis ou McKeown), com linfadenectomia e reconstrução com tubo gástrico, em geral após quimiorradioterapia neoadjuvante.",
    "commentary": "Trans-hiatal (A): pouco adequada ao terço médio, pois não permite dissecção nem linfadenectomia torácica sob visão.\n\nDilatação seriada (C) e gastrostomia definitiva (E): paliativas.\n\nRadioterapia exclusiva (D): opção para quem não pode ser operado ou recusa cirurgia; a quimiorradioterapia definitiva é alternativa, mas não o tratamento cirúrgico padrão perguntado.",
    "reference": "NCCN — Esophageal and Esophagogastric Junction Cancers / INCA",
    "tags": [
      "cirurgia do aparelho digestivo",
      "câncer de esôfago",
      "esofagectomia"
    ]
  },
  {
    "id": "huse2026-5",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Sobre a anatomia da região inguinal: a hérnia associada com o Triângulo de Hesselbach e o seu limite superolateral são, respectivamente:",
    "options": [
      "(A) Hérnia indireta. Ligamento inguinal.",
      "(B) Hérnia indireta. Vasos epigástricos inferiores.",
      "(C) Hérnia direta. Ligamento inguinal.",
      "(D) Hérnia direta. Borda lateral da bainha do reto abdominal.",
      "(E) Hérnia direta. Vasos epigástricos inferiores."
    ],
    "correctAnswer": 4,
    "explanation": "O triângulo de Hesselbach é limitado lateralmente (superolateral) pelos vasos epigástricos inferiores, medialmente pela borda lateral do reto abdominal e inferiormente pelo ligamento inguinal. As hérnias diretas surgem nesse triângulo, mediais aos vasos epigástricos.",
    "commentary": "Hérnia indireta (A e B): sai pelo anel inguinal profundo, lateral aos vasos epigástricos.\n\nLigamento inguinal (C): é o limite inferior.\n\nBorda do reto abdominal (D): é o limite medial.",
    "reference": "Sabiston — Tratado de Cirurgia / Netter — Atlas de Anatomia Humana",
    "tags": [
      "cirurgia",
      "hérnia inguinal",
      "triângulo de Hesselbach",
      "anatomia"
    ]
  },
  {
    "id": "huse2026-6",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Mulher de 45 anos com dor e discreto abaulamento na borda lateral do músculo reto abdominal direito. TC de abdome revelou protrusão de conteúdo intra-abdominal por parte das camadas da parede porém com aponeurose do músculo oblíquo externo íntegra. Tem antecedente de 02 cesarianas. Qual diagnóstico mais provável?",
    "options": [
      "(A) Hérnia de Spiegel.",
      "(B) Hérnia inguinal indireta.",
      "(C) Endometriose na cicatriz cirúrgica.",
      "(D) Hérnia incisional.",
      "(E) Hérnia femoral."
    ],
    "correctAnswer": 0,
    "explanation": "Abaulamento doloroso na borda lateral do reto abdominal, com o saco herniário passando pela aponeurose de Spiegel e ficando sob a aponeurose íntegra do oblíquo externo (hérnia intraparietal): hérnia de Spiegel.",
    "commentary": "Inguinal indireta (B): surge na região inguinal, pelo anel profundo.\n\nEndometriose de cicatriz (C): nódulo na cicatriz da cesárea com dor cíclica, sem protrusão de conteúdo.\n\nIncisional (D): ocorre na cicatriz, com defeito em toda a parede.\n\nFemoral (E): abaixo do ligamento inguinal.",
    "reference": "Sabiston — Tratado de Cirurgia / European Hernia Society",
    "tags": [
      "cirurgia",
      "hérnias da parede abdominal",
      "hérnia de Spiegel"
    ]
  },
  {
    "id": "huse2026-7",
    "topography": "3.3",
    "topic": "Colelitíase",
    "module": "Cirurgia",
    "text": "Mulher de 45 anos, previamente hígida, vem há 05 dias com dor no hipocôndrio direito. Ultrassom mostrou múltiplos cálculos em vesícula biliar a qual está com paredes espessadas. Apresenta ainda dilatação de vias biliares intra-hepáticas com colédoco de diâmetro normal. Tem leucocitose, colestase e elevação de transaminases nos exames laboratoriais. Sobre o quadro acima, qual assertiva está incorreta?",
    "options": [
      "(A) Trata-se de colecistite aguda segundo os critérios de Tokyo.",
      "(B) A colestase pode ser decorrente da síndrome de Mirizzi.",
      "(C) Não há indicação de CPRE visto que o colédoco não apresenta dilatação.",
      "(D) O tratamento ideal é a colecistectomia por videolaparoscopia.",
      "(E) A coledocolitíase deve ser afastada com a realização de uma colangiorressonância após tratamento inicial com antibióticos."
    ],
    "correctAnswer": 2,
    "explanation": "A afirmativa incorreta é a C. Há dilatação das vias biliares intra-hepáticas com colédoco normal, colestase e colecistite: isso sugere compressão do ducto hepático comum por cálculo impactado no infundíbulo (síndrome de Mirizzi) ou coledocolitíase, e a via biliar precisa ser estudada. Um colédoco de calibre normal não afasta, por si, a necessidade de CPRE.",
    "commentary": "Colecistite aguda pelos critérios de Tóquio (A): correta (dor, espessamento da parede, leucocitose).\n\nColestase por Mirizzi (B): correta, é hipótese importante.\n\nColecistectomia videolaparoscópica (D): correta como tratamento definitivo.\n\nColangiorressonância para afastar coledocolitíase (E): correta.",
    "reference": "Tokyo Guidelines (TG18) / ASGE — Choledocholithiasis Guideline (2019)",
    "tags": [
      "cirurgia",
      "colecistite aguda",
      "síndrome de Mirizzi",
      "coledocolitíase"
    ]
  },
  {
    "id": "huse2026-8",
    "topography": "3.1",
    "topic": "Hemorragia digestiva alta",
    "module": "Cirurgia",
    "text": "Homem de 58 anos, cirrótico por hepatite C, chega com hematêmese volumosa. Pressão 80/40 mmHg, taquicárdico. Qual a medida inicial mais importante?",
    "options": [
      "(A) Iniciar propranolol via oral.",
      "(B) Administrar omeprazol EV em alta dose.",
      "(C) Transferência para hospital com UTI e serviço de endoscopia.",
      "(D) Realizar endoscopia digestiva.",
      "(E) Ressuscitação volêmica."
    ],
    "correctAnswer": 4,
    "explanation": "Cirrótico com hematêmese volumosa e choque (PA 80/40): a prioridade é o ABC — proteger a via aérea e restaurar a volemia, com transfusão restritiva (Hb alvo 7–8 g/dL). Em seguida: vasoconstritor esplâncnico (terlipressina/octreotide), antibiótico profilático e endoscopia em até 12 horas.",
    "commentary": "Propranolol VO (A): contraindicado na hemorragia aguda com choque; é profilaxia.\n\nOmeprazol EV (B): não é a medida mais importante numa provável hemorragia varicosa.\n\nTransferir (C): só após estabilização inicial.\n\nEndoscopia (D): é feita após a ressuscitação.",
    "reference": "Baveno VII (2022) / AASLD — Portal Hypertensive Bleeding Guidance (2024)",
    "tags": [
      "cirurgia",
      "hemorragia digestiva alta",
      "varizes esofágicas",
      "cirrose"
    ]
  },
  {
    "id": "huse2026-9",
    "topography": "16",
    "topic": "Obstrução intestinal",
    "module": "Cirurgia",
    "text": "Homem de 72 anos, sem comorbidades, iniciou há 03 dias com dor abdominal em cólica e distensão abdominal e diarreia por um dia. Hoje iniciou com vômitos e parada de eliminação de flatos. Raio-X mostra sinal de empilhamento de moedas. Tem antecedente de apendicectomia há 12 anos. Qual é o tipo e a causa mais provável desse quadro?",
    "options": [
      "(A) Obstrução funcional. Neoplasia de cólon.",
      "(B) Obstrução mecânica alta. Bridas.",
      "(C) Obstrução mecânica baixa. Hérnia interna.",
      "(D) Obstrução mecânica baixa. Bridas.",
      "(E) Obstrução mecânica baixa. Neoplasia de cólon."
    ],
    "correctAnswer": 1,
    "explanation": "Distensão, cólicas, vômitos e parada de flatos com imagem em \"empilhamento de moedas\" (pregas coniventes do jejuno distendido): obstrução do intestino delgado (alta, pela classificação da banca). Com apendicectomia prévia, a causa mais provável são as bridas (aderências), principal causa de obstrução de delgado.",
    "commentary": "Obstrução funcional por neoplasia (A): neoplasia causa obstrução mecânica, geralmente colônica.\n\nObstrução baixa por hérnia interna (C) ou por bridas (D): o empilhamento de moedas é sinal de delgado; obstrução baixa (colônica) mostra haustrações.\n\nObstrução baixa por neoplasia (E): seria a principal causa de obstrução colônica no idoso, mas a imagem indica delgado.",
    "reference": "Bologna Guidelines — Adhesive Small Bowel Obstruction (WSES, 2017)",
    "tags": [
      "cirurgia",
      "obstrução intestinal",
      "bridas",
      "abdome agudo obstrutivo"
    ]
  },
  {
    "id": "huse2026-10",
    "topography": "16",
    "topic": "Abdome agudo",
    "module": "Cirurgia",
    "text": "Sobre a dor, nos quadros de abdome agudo, assinale a opção incorreta:",
    "options": [
      "(A) A dor peri-umbilical pode estar associada a quadro de apendicite aguda.",
      "(B) A dor na fossa ilíaca esquerda pode estar associada a quadro de torção de ovário.",
      "(C) A dor na região posterior da base do hemitórax direito pode estar associada a cólica biliar.",
      "(D) A dor súbita, em epigastro, com irradiação para o dorso pode estar presente nos quadros de apendicite aguda retrocecal.",
      "(E) A dor súbita, intensa e difusa, pode estar presente nos quadros de abdome agudo hemorrágico por gravidez tubária rota."
    ],
    "correctAnswer": 3,
    "explanation": "A afirmativa incorreta é a D: dor epigástrica súbita irradiada para o dorso sugere pancreatite aguda, úlcera perfurada ou dissecção de aorta, não apendicite retrocecal, cuja dor costuma ser no flanco direito ou lombar, de instalação progressiva.",
    "commentary": "Dor periumbilical na apendicite (A): correta; é a dor visceral inicial.\n\nFossa ilíaca esquerda na torção ovariana (B): correta.\n\nDor na base posterior do hemitórax direito (escápula) na cólica biliar (C): correta (dor referida).\n\nDor súbita difusa na gravidez tubária rota (E): correta.",
    "reference": "Sabiston — Tratado de Cirurgia / Cope — Diagnóstico Precoce do Abdome Agudo",
    "tags": [
      "cirurgia",
      "abdome agudo",
      "semiologia da dor abdominal"
    ]
  },
  {
    "id": "huse2026-11",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Mulher de 62 anos com perda ponderal, anemia e saciedade precoce. EDA com biópsia revela adenocarcinoma gástrico antral, sem metástases à distância nos exames de estadiamento. Qual é, em geral, a ressecção padrão para tumor restrito ao antro distal?",
    "options": [
      "(A) Gastrectomia total com linfadenectomia D0.",
      "(B) Gastrectomia parcial distal com linfadenectomia D2.",
      "(C) Ressecção local endoscópica sem linfonodectomia.",
      "(D) Apenas gastrojejunostomia paliativa.",
      "(E) Nenhuma ressecção, apenas quimio exclusiva."
    ],
    "correctAnswer": 1,
    "explanation": "Adenocarcinoma de antro distal sem metástases: gastrectomia subtotal (distal) com margens adequadas e linfadenectomia D2, reconstrução em Y de Roux ou Billroth II. A gastrectomia total é reservada a tumores proximais ou do corpo que não permitam margem.",
    "commentary": "Total com D0 (A): extensão desnecessária e linfadenectomia insuficiente.\n\nRessecção endoscópica (C): só para tumores precoces que cumpram os critérios; o caso tem perda de peso e anemia, sugerindo doença avançada.\n\nGastrojejunostomia paliativa (D) e só quimioterapia (E): para doença irressecável ou metastática.",
    "reference": "Japanese Gastric Cancer Treatment Guidelines (2021) / INCA",
    "tags": [
      "cirurgia do aparelho digestivo",
      "câncer gástrico",
      "gastrectomia"
    ]
  },
  {
    "id": "huse2026-12",
    "topography": "7.1",
    "topic": "Aneurisma de aorta abdominal",
    "module": "Cirurgia",
    "text": "Homem de 70 anos, tabagista, apresenta dor abdominal vaga e exame físico revela massa pulsátil em mesogástrio. USG mostra aneurisma de aorta abdominal infrarrenal de 6,0 cm. Qual é a conduta mais adequada?",
    "options": [
      "(A) Indicação de reparo do aneurisma, aberto ou endovascular.",
      "(B) Acompanhamento anual com USG.",
      "(C) Indicar reparo apenas se houver dor refratária.",
      "(D) Contraindicar cirurgia por alto risco de ruptura. Abordagem endovascular mandatória.",
      "(E) Utilizar betabloqueador para reduzir o diâmetro do aneurisma."
    ],
    "correctAnswer": 0,
    "explanation": "Aneurisma de aorta abdominal infrarrenal de 6,0 cm (≥ 5,5 cm em homens) tem indicação de reparo eletivo, aberto ou endovascular, conforme anatomia e risco do paciente.",
    "commentary": "USG anual (B): seguimento para aneurismas menores.\n\nReparar só com dor refratária (C): dor sugere expansão ou ruptura iminente; o tamanho já indica reparo.\n\nContraindicar cirurgia e endovascular mandatório (D): contraditório; o risco de ruptura é motivo para operar, e a técnica é escolhida caso a caso.\n\nBetabloqueador para reduzir o diâmetro (E): não reduz o crescimento do aneurisma.",
    "reference": "SVS — Practice Guidelines for Abdominal Aortic Aneurysm (2018) / ESVS (2024)",
    "tags": [
      "cirurgia vascular",
      "aneurisma de aorta abdominal"
    ]
  },
  {
    "id": "huse2026-13",
    "topography": "3.1",
    "topic": "Câncer colorretal",
    "module": "Cirurgia",
    "text": "Homem de 64 anos, com adenocarcinoma de reto médio, tocável a 5 cm da borda anal, sem metástases à distância, estádio T3N1. Qual conduta é mais alinhada ao manejo atual?",
    "options": [
      "(A) Ressecção endoscópica transanal mais radioquimioterapia.",
      "(B) Radioterapia pélvica exclusiva, sem cirurgia.",
      "(C) Quimiorradioterapia neoadjuvante seguida de ressecção retal com excisão total do mesorreto.",
      "(D) Retossigmoidectomia seguida de quimioterapia.",
      "(E) Quimioterapia sistêmica."
    ],
    "correctAnswer": 2,
    "explanation": "Adenocarcinoma de reto médio localmente avançado (T3N1), sem metástases: neoadjuvância (quimiorradioterapia ou terapia neoadjuvante total) seguida de ressecção com excisão total do mesorreto.",
    "commentary": "Ressecção transanal (A): só para T1 selecionados.\n\nRadioterapia exclusiva (B): sem cirurgia apenas em resposta clínica completa sob protocolo \"watch and wait\" ou em inoperáveis.\n\nCirurgia seguida de quimioterapia (D): para o reto médio/baixo T3N1, a neoadjuvância reduz a recidiva local.\n\nQuimioterapia sistêmica isolada (E): não trata o tumor localmente.",
    "reference": "NCCN — Rectal Cancer / ESMO — Rectal Cancer Guidelines (2017)",
    "tags": [
      "coloproctologia",
      "câncer de reto",
      "quimiorradioterapia neoadjuvante",
      "excisão total do mesorreto"
    ]
  },
  {
    "id": "huse2026-14",
    "topography": "3.1",
    "topic": "Diverticulose/diverticulite",
    "module": "Cirurgia",
    "text": "Mulher de 55 anos com dor em fossa ilíaca esquerda, febre e leucocitose. TC de abdome mostra diverticulite do sigmóide com coleção pericólica de 4 mL, e sem pneumoperitônio livre. Qual é a conduta mais adequada?",
    "options": [
      "(A) Colectomia de urgência com anastomose primária.",
      "(B) Colectomia de urgência à Hartmann.",
      "(C) Tratamento clínico com antibióticos, dieta adequada e observação.",
      "(D) Drenagem percutânea guiada por imagem.",
      "(E) Laparoscopia com lavagem peritoneal e rafia do cólon."
    ],
    "correctAnswer": 2,
    "explanation": "Diverticulite com coleção pericólica muito pequena (bem abaixo de 3–4 cm) e sem pneumoperitônio: Hinchey I. O tratamento é clínico, com antibiótico e observação; abscessos grandes são drenados por punção.",
    "commentary": "Colectomia de urgência com anastomose (A) ou Hartmann (B): para peritonite generalizada (Hinchey III/IV) ou falha do tratamento clínico.\n\nDrenagem percutânea (D): para abscessos maiores (> 3–4 cm).\n\nLavagem laparoscópica (E): opção controversa na peritonite purulenta, não no abscesso pequeno.",
    "reference": "ASCRS — Left-Sided Colonic Diverticulitis Guidelines (2020) / WSES (2020)",
    "tags": [
      "coloproctologia",
      "diverticulite aguda",
      "classificação de Hinchey"
    ]
  },
  {
    "id": "huse2026-15",
    "topography": "3.3",
    "topic": "Colangite aguda",
    "module": "Cirurgia",
    "text": "Mulher de 63 anos com dor em hipocôndrio direito, febre e icterícia. Apresenta leucocitose e colestase laboratorial. Ultrassonografia com colecistolitíase, vesícula de paredes finas e dilatação de vias biliares intra e extra-hepáticas. Qual é a prioridade terapêutica?",
    "options": [
      "(A) Iniciar analgésico e observar por 24h.",
      "(B) Realizar colecistectomia aberta de urgência.",
      "(C) Descompressão biliar urgente (por exemplo, CPRE com papilotomia) associada a antibióticos.",
      "(D) Iniciar antibiótico venoso.",
      "(E) Realizar colecistectomia de urgência, por videolaparoscopia, associada a antibióticos."
    ],
    "correctAnswer": 2,
    "explanation": "Dor no hipocôndrio direito, febre e icterícia (tríade de Charcot) com dilatação das vias biliares: colangite aguda por coledocolitíase. Além de antibiótico, a prioridade é a drenagem biliar, idealmente por CPRE com papilotomia e extração do cálculo; a colecistectomia vem depois.",
    "commentary": "Analgesia e observação (A): a colangite pode evoluir rapidamente para sepse.\n\nColecistectomia aberta (B) ou laparoscópica (E) de urgência: não resolve a obstrução do colédoco.\n\nApenas antibiótico (D): sem drenagem, a obstrução persiste (a drenagem pode ser eletiva só na colangite leve que responde ao antibiótico).",
    "reference": "Tokyo Guidelines (TG18) — Colangite aguda",
    "tags": [
      "cirurgia",
      "colangite aguda",
      "CPRE",
      "coledocolitíase"
    ]
  },
  {
    "id": "huse2026-16",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Cirurgia",
    "text": "Homem de 45 anos, etilista, com dor epigástrica intensa em faixa, vômitos e amilase sérica > 3x o limite superior. TC inicial mostra pancreatite intersticial sem coleções. No manejo inicial, qual a melhor conduta?",
    "options": [
      "(A) Jejum por pelo menos 7 dias, sem suporte nutricional.",
      "(B) Antibioticoterapia profilática.",
      "(C) Indicar necrosectomia cirúrgica.",
      "(D) Hidratação com cristalóides, analgesia, antieméticos e dieta oral de acordo com aceitação.",
      "(E) Introduzir nutrição parenteral total no primeiro dia."
    ],
    "correctAnswer": 3,
    "explanation": "Pancreatite aguda intersticial, sem coleções: hidratação com cristaloides (preferencialmente Ringer lactato, de forma moderada e guiada por metas), analgesia, antieméticos e realimentação oral precoce conforme a tolerância.",
    "commentary": "Jejum prolongado (A): a dieta precoce reduz complicações infecciosas.\n\nAntibiótico profilático (B): não indicado, nem na necrose estéril.\n\nNecrosectomia (C): só para necrose infectada, de preferência após 4 semanas e por técnica minimamente invasiva.\n\nNutrição parenteral (E): reservada a quem não tolera a via enteral.",
    "reference": "ACG — Management of Acute Pancreatitis (2024) / IAP/APA (2013)",
    "tags": [
      "cirurgia",
      "pancreatite aguda",
      "hidratação"
    ]
  },
  {
    "id": "huse2026-17",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Uma mulher de 26 anos, vítima de acidente automobilístico, chega no Hospital de Urgências de Sergipe trazida pelo SAMU, intubada, descorada, FC: 140bpm, PA: 85x50mmHg, em uso de droga vasoativa em alta dose. FAST foi positivo, porém com cerca de 15 mL na pelve. Raio-X de tórax sem alterações traumáticas. Sobre a abordagem desse paciente com choque após trauma assinale a opção incorreta:",
    "options": [
      "(A) Nesse momento deve ser realizada TC de crânio, tórax e abdome para elucidar etiologia do choque.",
      "(B) O raio-X de tórax na sala de estabilização foi adequado e poderia ter revelado hemotórax maciço como causa do choque.",
      "(C) O FAST, apesar de positivo, não explica a causa do choque nesse caso.",
      "(D) O caso tem indicação para o protocolo de transfusão maciça.",
      "(E) Um raio-X de bacia e a procura por sinais de fratura de fêmur são imprescindíveis nesse caso."
    ],
    "correctAnswer": 0,
    "explanation": "A afirmativa incorreta é a A: paciente em choque, com vasopressor em dose alta, não deve ir à tomografia; a busca da fonte do sangramento é feita na sala de trauma (radiografias de tórax e bacia, FAST, exame dos fêmures), com controle do sangramento e transfusão maciça.",
    "commentary": "Raio-X de tórax (B): correto; poderia mostrar hemotórax maciço.\n\nFAST com pouco líquido não explica o choque (C): correto; 15 mL não justifica a instabilidade.\n\nProtocolo de transfusão maciça (D): correto, pelo choque classe III/IV.\n\nRaio-X de bacia e exame dos fêmures (E): correto; fratura de pelve e de fêmur causam grande sangramento oculto.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª edição (ACS)",
    "tags": [
      "trauma",
      "choque hemorrágico",
      "avaliação primária",
      "FAST"
    ]
  },
  {
    "id": "huse2026-18",
    "topography": "14",
    "topic": "Queimaduras",
    "module": "Cirurgia",
    "text": "Paciente deu entrada no pronto socorro do Hospital de Urgências de Sergipe com queimaduras de segundo grau que atingem a metade posterior do couro cabeludo e da região cervical e a região posterior do tórax. O percentual total da área queimada de seu corpo é de aproximadamente:",
    "options": [
      "(A) 9%",
      "(B) 13,5%",
      "(C) 18%",
      "(D) 27%",
      "(E) 30%"
    ],
    "correctAnswer": 1,
    "explanation": "Pela regra dos nove no adulto: cabeça e pescoço = 9% (4,5% anterior e 4,5% posterior) e tronco posterior = 18% (9% do tórax posterior e 9% da região lombar). Metade posterior da cabeça e do pescoço (4,5%) + tórax posterior (9%) = 13,5%.",
    "commentary": "9% (A): corresponde só ao tórax posterior.\n\n18% (C): seria todo o dorso.\n\n27% (D) e 30% (E): superestimam a área.",
    "reference": "ATLS — 10ª edição / Ministério da Saúde — Cartilha para tratamento de emergência das queimaduras (2012)",
    "tags": [
      "trauma",
      "queimaduras",
      "regra dos nove"
    ]
  },
  {
    "id": "huse2026-19",
    "topography": "16",
    "topic": "Trauma torácico",
    "module": "Cirurgia",
    "text": "Um paciente chega ao pronto socorro do Hospital de Urgências de Sergipe com relato de colisão entre automóveis. A equipe do SAMU informa FC: 135bpm, PA: 80x40mmHg, FR: 26 incursões/min. A vítima encontra-se agitada, com via aérea pérvea e em protocolo de imobilização. Ausência de murmúrio vesicular no hemitórax direito e desvio da traqueia para a esquerda e SatO₂: 86% com uso de O₂. Diante do quadro apresentado, qual é a melhor conduta para resolução do quadro?",
    "options": [
      "(A) Intubação orotraqueal em sequência rápida.",
      "(B) Raio-X de tórax no leito, de urgência, para definição diagnóstica.",
      "(C) Reposição volêmica agressiva, tipagem sanguínea e hemotransfusão.",
      "(D) Laparotomia exploradora de urgência.",
      "(E) Descompressão torácica no quinto espaço intercostal seguida de drenagem torácica."
    ],
    "correctAnswer": 4,
    "explanation": "Taquicardia, hipotensão, murmúrio abolido à direita, desvio da traqueia para a esquerda e hipoxemia: pneumotórax hipertensivo, diagnóstico clínico. A conduta imediata é a descompressão (pelo ATLS 10ª edição, no 5º espaço intercostal entre as linhas axilares anterior e média, em adultos), seguida de drenagem torácica.",
    "commentary": "Intubação (A): a ventilação com pressão positiva piora o pneumotórax hipertensivo; descomprime-se primeiro.\n\nRaio-X antes de tratar (B): atrasa um tratamento que é clínico.\n\nReposição volêmica (C): não resolve a obstrução ao retorno venoso.\n\nLaparotomia (D): não há indicação abdominal.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª edição (ACS)",
    "tags": [
      "trauma",
      "pneumotórax hipertensivo",
      "toracocentese descompressiva"
    ]
  },
  {
    "id": "huse2026-20",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Paciente, sexo feminino, 40 anos, foi submetida à colecistectomia aberta, sob anestesia geral, após conversão devido a dificuldade técnica (inicialmente estava programada para ser feita por videolaparoscopia). No primeiro dia de pós-operatório cursa com dor abdominal intensa, próximo à ferida operatória e apresenta episódio de febre. A alternativa que contém a etiologia mais provável desta febre é:",
    "options": [
      "(A) Infecção de ferida operatória.",
      "(B) Pneumonia.",
      "(C) Coleperitôneo.",
      "(D) Atelectasia.",
      "(E) Coleção intra-abdominal infectada."
    ],
    "correctAnswer": 3,
    "explanation": "Febre nas primeiras 24–48 horas após cirurgia abdominal alta sob anestesia geral, com dor que limita a respiração: causa mais provável é atelectasia (e a resposta inflamatória ao trauma cirúrgico). A prevenção é fisioterapia respiratória, analgesia e deambulação precoce.",
    "commentary": "Infecção de ferida (A): costuma aparecer entre o 3º e o 7º dia.\n\nPneumonia (B): mais tardia, em geral após 48–72 h.\n\nColeperitônio (C) e coleção infectada (E): costumam se manifestar após alguns dias, com sinais peritoneais e evolução desfavorável.",
    "reference": "Sabiston — Tratado de Cirurgia (regra dos \"5 W\" da febre pós-operatória)",
    "tags": [
      "cirurgia",
      "febre pós-operatória",
      "atelectasia",
      "complicações pós-operatórias"
    ]
  },
  {
    "id": "huse2026-21",
    "topography": "1.5",
    "topic": "Hipotireoidismo",
    "module": "Clínica Médica",
    "text": "Uma paciente de 58 anos, mulher, procura atendimento com queixa de cansaço progressivo há 4 meses, ganho de peso de 6 kg, ressecamento de pele, constipação intestinal e letargia. Ao exame físico, apresenta bradicardia (frequência cardíaca 52 bpm) e reflexos aquilianos diminuídos. Realiza investigação laboratorial com TSH 12,5 mU/L (referência 0,4-4,0 mU/L) e T4 livre 0,6 ng/dL (referência 0,7-1,9 ng/dL). De acordo com as recomendações atuais para tratamento do hipotireoidismo primário, qual é a conduta mais apropriada?",
    "options": [
      "(A) Iniciar levotiroxina na dose de 25 mcg ao dia, com reavaliação em 4-6 semanas.",
      "(B) Iniciar levotiroxina na dose de 50 mcg ao dia, com reavaliação em 6-8 semanas.",
      "(C) Iniciar levotiroxina na dose de 1,6 mcg/kg de peso corporal, com reavaliação em 6-8 semanas.",
      "(D) Aguardar 3 meses e repetir TSH antes de instituir qualquer tratamento.",
      "(E) Prescrever hormônio tireoidiano combinado (T3 + T4) como primeira linha."
    ],
    "correctAnswer": 2,
    "explanation": "Hipotireoidismo primário franco (TSH alto e T4 livre baixo) sintomático em adulta sem cardiopatia conhecida: iniciar levotiroxina na dose plena estimada (1,6 µg/kg/dia), em jejum, e reavaliar o TSH em 6–8 semanas. A bradicardia aqui é efeito do próprio hipotireoidismo.",
    "commentary": "25 µg com reavaliação em 4–6 semanas (A): doses baixas são para idosos frágeis ou coronariopatas; o TSH leva 6–8 semanas para estabilizar.\n\n50 µg (B): dose inicial reduzida, indicada em idosos ou cardiopatas; não é a escolha para esta paciente.\n\nAguardar 3 meses (D): conduta para hipotireoidismo subclínico, não para o franco sintomático.\n\nT3 + T4 (E): sem benefício como primeira linha.",
    "reference": "SBEM — Consenso Brasileiro para o Diagnóstico e Tratamento do Hipotireoidismo (2013) / ATA (2014)",
    "tags": [
      "endocrinologia",
      "hipotireoidismo",
      "levotiroxina"
    ]
  },
  {
    "id": "huse2026-22",
    "topography": "1.1",
    "topic": "Demências",
    "module": "Clínica Médica",
    "text": "O que caracteriza a Doença de Alzheimer (DA) de acordo com o conceito moderno baseado em biomarcadores?",
    "options": [
      "(A) É uma condição normal do envelhecimento que não afeta a memória e não requer investigação diagnóstica.",
      "(B) É uma doença patológica caracterizada pelo acúmulo progressivo de proteínas beta-amiloide (Aβ42) e tau fosforilada no parênquima cerebral e espaço extracelular, confirmáveis por biomarcadores (líquor, plasma ou neuroimagem), independentemente de estar sintomática ou não.",
      "(C) É uma doença que afeta exclusivamente a memória de curto prazo, sem envolvimento de outras funções cognitivas ou comportamentais.",
      "(D) É uma condição que não possui tratamento e cujo diagnóstico é baseado apenas em sintomas clínicos, sem possibilidade de confirmar patologia subjacente.",
      "(E) É uma doença que ocorre exclusivamente em indivíduos idosos (>80 anos) e não tem relação com predisposição genética ou fatores de risco modificáveis."
    ],
    "correctAnswer": 1,
    "explanation": "O conceito atual (NIA-AA 2018/2024) define a doença de Alzheimer biologicamente: acúmulo de β-amiloide (placas) e tau fosforilada (emaranhados), detectável por biomarcadores no líquor, no plasma ou no PET, mesmo antes dos sintomas. O quadro clínico (comprometimento cognitivo leve, demência) é visto como estágio do contínuo da doença.",
    "commentary": "Condição normal do envelhecimento (A): é doença neurodegenerativa.\n\nSó memória de curto prazo (C): afeta progressivamente outros domínios e o comportamento.\n\nSem tratamento e sem confirmação (D): há tratamento sintomático e anticorpos antiamiloide, e os biomarcadores confirmam a patologia.\n\nSó acima de 80 anos, sem genética (E): há formas precoces e genéticas (APP, PSEN1/2, APOE4) e fatores de risco modificáveis.",
    "reference": "NIA-AA — Revised Criteria for Diagnosis and Staging of Alzheimer's Disease (2024) / ABN (2022)",
    "tags": [
      "neurologia",
      "doença de Alzheimer",
      "biomarcadores"
    ]
  },
  {
    "id": "huse2026-23",
    "topography": "12",
    "topic": "Depressão no idoso",
    "module": "Clínica Médica",
    "text": "Idoso de 68 anos com história de 3 meses de humor deprimido, diminuição de energia, insônia inicial e precoce (acorda às 4 da manhã), perda de apetite com emagrecimento de 4 kg, anedonia, sentimentos de inutilidade e concentração reduzida. Antes deste episódio, tinha funcionamento adequado. Nega ideação suicida ativa, mas expressa que “seria melhor não acordar”. Medicações atuais: atenolol, sinvastatina. Score na escala de depressão geriátrica (GDS-30) = 22/30. De acordo com as recomendações atuais do DSM-5-TR e diretrizes de tratamento para depressão em idosos, qual é a conduta inicial mais apropriada?",
    "options": [
      "(A) Apenas psicoterapia de suporte, evitando medicação antidepressiva pela idade.",
      "(B) Iniciar ISRS (Inibidor Seletivo de Recaptação de Serotonina) como primeira linha, com monitoramento cuidadoso.",
      "(C) Prescrever tricíclicos (amitriptilina) como primeira escolha, pela eficácia superior em idosos.",
      "(D) Prescrever imediatamente antipsicótico atípico para controle comportamental.",
      "(E) Referir para internação hospitalar urgente antes de qualquer conduta."
    ],
    "correctAnswer": 1,
    "explanation": "Episódio depressivo maior em idoso (humor deprimido, anedonia, insônia terminal, perda de peso, inutilidade, GDS 22/30), com ideação de morte passiva: indica-se antidepressivo, sendo os ISRS a primeira linha (sertralina, escitalopram) pelo perfil de segurança, com psicoterapia e monitorização do risco de suicídio.",
    "commentary": "Só psicoterapia (A): a gravidade do quadro justifica medicação; idade não contraindica antidepressivo.\n\nTricíclicos (C): efeitos anticolinérgicos, hipotensão e arritmias são perigosos em idosos.\n\nAntipsicótico (D): só se houver sintomas psicóticos.\n\nInternação urgente (E): sem ideação ativa nem plano, a internação não é obrigatória; o risco deve ser reavaliado.",
    "reference": "ABP — Diretrizes para depressão em idosos / CANMAT (2023)",
    "tags": [
      "psiquiatria",
      "depressão",
      "geriatria",
      "ISRS"
    ]
  },
  {
    "id": "huse2026-24",
    "topography": "6.1",
    "topic": "Osteoporose",
    "module": "Clínica Médica",
    "text": "Mulher de 72 anos, em menopausa há 22 anos, procura avaliação preventiva. História familiar positiva de fratura de quadril em mãe aos 75 anos. Nega tabagismo, consome adequadamente cálcio e vitamina D, realiza atividade física regular. Realiza DXA com t-score em coluna lombar -2,6 e em fêmur proximal -1,8. De acordo com as recomendações para diagnóstico e tratamento de osteoporose, qual é a conduta mais apropriada?",
    "options": [
      "(A) Não fazer nada, pois T-score em fêmur é -1,8 (acima de -2,5).",
      "(B) Prescrever cálcio e vitamina D apenas, sem medicação específica.",
      "(C) Iniciar bifosfonato (alendronato), pois apresenta osteoporose em coluna (T-score -2,6) associado a fatores de risco.",
      "(D) Indicar reposição hormonal imediatamente.",
      "(E) Realizar radiografia de coluna para descartar fraturas vertebrais antes de qualquer decisão."
    ],
    "correctAnswer": 2,
    "explanation": "T-score ≤ −2,5 em qualquer sítio (coluna lombar, colo do fêmur, fêmur total ou rádio 33%) define osteoporose densitométrica na pós-menopausa. Com T-score de −2,6 na coluna e história familiar de fratura de quadril, está indicado tratamento farmacológico; o alendronato é a primeira linha.",
    "commentary": "Não tratar porque o fêmur está em −1,8 (A): basta um sítio com T ≤ −2,5.\n\nApenas cálcio e vitamina D (B): é adjuvante; não basta na osteoporose.\n\nTerapia hormonal (D): não é primeira linha para osteoporose aos 72 anos, 22 anos após a menopausa.\n\nRadiografia antes de decidir (E): a morfometria vertebral pode ser útil, mas a indicação de tratar já está estabelecida.",
    "reference": "ABRASSO/FEBRASGO — Diretrizes de osteoporose pós-menopausa / Ministério da Saúde — PCDT Osteoporose (2022)",
    "tags": [
      "reumatologia",
      "osteoporose",
      "densitometria",
      "bifosfonatos"
    ]
  },
  {
    "id": "huse2026-25",
    "topography": "6.2",
    "topic": "Lombalgia",
    "module": "Clínica Médica",
    "text": "Paciente de 65 anos com dor crônica em coluna lombar por 5 anos, incapacitante, refratária a múltiplas terapêuticas. Relacionada a espondilartrose. Já utilizou: paracetamol, anti-inflamatórios não-esteroides (aines) com efeitos gastrointestinais; tramadol que não resolveu completamente o quadro. Paciente tem depressão associada (tratada com ISRS), insônia crônica e mal-estar generalizado. Realiza fisioterapia esporadicamente. De acordo com as recomendações atuais de manejo multimodal de dor crônica, qual seria a conduta mais apropriada?",
    "options": [
      "(A) Escalar para opióides potentes (morfina de liberação prolongada) como próximo passo farmacológico.",
      "(B) Implementar abordagem multimodal: otimizar ISRS, prescrever gabapentinoides, reabilitação estruturada, psicoterapia cognitivo-comportamental.",
      "(C) Prescrever corticoides sistêmicos para controle da inflamação.",
      "(D) Indicar cirurgia de fusão de coluna vertebral imediatamente.",
      "(E) Suspender todos os medicamentos e indicar apenas meditação e técnicas de relaxamento."
    ],
    "correctAnswer": 1,
    "explanation": "Dor lombar crônica incapacitante, refratária, com depressão e insônia: a recomendação é abordagem multimodal — otimizar fármacos (antidepressivo com ação analgésica, adjuvantes), reabilitação estruturada com exercícios e terapia cognitivo-comportamental. A banca incluiu gabapentinoides; para dor lombar sem componente neuropático, seu benefício é limitado, e a duloxetina costuma ser preferida.",
    "commentary": "Escalar para opioide forte (A): benefício pequeno e riscos altos na dor crônica não oncológica.\n\nCorticoide sistêmico (C): sem benefício na espondiloartrose crônica.\n\nArtrodese imediata (D): sem indicação cirúrgica clara (sem déficit, instabilidade ou estenose).\n\nSuspender tudo e só meditação (E): técnicas mente-corpo ajudam, mas não substituem o tratamento multimodal.",
    "reference": "SBED — Recomendações para dor lombar crônica / NICE — Low back pain and sciatica (2016)",
    "tags": [
      "clínica médica",
      "dor crônica",
      "lombalgia crônica",
      "abordagem multimodal"
    ]
  },
  {
    "id": "huse2026-26",
    "topography": "2.2",
    "topic": "Síndrome coronariana aguda",
    "module": "Clínica Médica",
    "text": "Com relação à terapia antiplaquetária dupla adjuvante no tratamento das síndromes coronarianas agudas, escolha a alternativa com a sequência correta de resposta às seguintes perguntas:\n\nQual o inibidor dos receptores da P2Y12 de ação mais rápida após absorção intestinal (ação direta, desta forma, melhor indicado nas síndromes coronarianas com supra do segmento ST?\n\nQual o inibidor do receptor da P2Y12 que não deve ser o agente preferido (contraindicado) nos pacientes com AIT/AVC prévio, com idade maior ou igual a 75 anos e com baixo peso (<60 kg)?\n\nQual o tempo de terapia antiplaquetária dupla desejado após uma SCA com supra do segmento ST?",
    "options": [
      "(A) Ticagrelor, Prasugrel, 6 Meses.",
      "(B) Ticagrelor, Prasugrel, 12 Meses.",
      "(C) Prasugrel, Ticagrelor, 6 Meses.",
      "(D) Prasugrel, Ticagrelor, 12 Meses.",
      "(E) Ticagrelor, Clopidogrel, 12 Meses."
    ],
    "correctAnswer": 1,
    "explanation": "O ticagrelor age diretamente no receptor P2Y12 (não é pró-fármaco) e tem início de ação rápido, sendo preferido nas SCA, inclusive com supra de ST. O prasugrel é contraindicado com AVC/AIT prévio e não é recomendado (ou exige dose reduzida) com idade ≥ 75 anos e peso < 60 kg. A dupla antiagregação após SCA dura, em geral, 12 meses.",
    "commentary": "Ticagrelor, prasugrel, 6 meses (A): 6 meses vale para alto risco de sangramento ou angina estável, não para a SCA em geral.\n\nPrasugrel primeiro (C e D): o prasugrel é pró-fármaco; o ticagrelor é o de ação direta. Além disso, a contraindicação citada é do prasugrel.\n\nClopidogrel como contraindicado (E): o clopidogrel é justamente a opção nesses pacientes.",
    "reference": "Diretriz da SBC sobre SCA com supra de ST (2015) / ESC — Acute Coronary Syndromes (2023)",
    "tags": [
      "cardiologia",
      "síndrome coronariana aguda",
      "antiagregação plaquetária",
      "inibidores de P2Y12"
    ]
  },
  {
    "id": "huse2026-27",
    "topography": "2.2",
    "topic": "Fibrilação atrial",
    "module": "Clínica Médica",
    "text": "Com relação a anticoagulação na fibrilação atrial, qual conduta é incorreta?",
    "options": [
      "(A) Alisson é um mecânico de 45 anos que tem Fibrilação Atrial Paroxística detectada há 01 ano. Ele ainda não precisa de anticoagulação.",
      "(B) Sandra é uma professora de 69 anos, diabética e hipertensa que sofreu um IAM s/ supra há 03 anos. Foi detectada FA paroxística no Holter de 24h mas sua médica orientou manter o uso de AAS para prevenir primeiro AVC.",
      "(C) Augusto é um desembargador aposentado de 84 anos e sofreu AVC há 02 anos que o deixou restrito ao leito. Atualmente pesa 85 kg. Seu médico indicou Apixabana (Eliquis) 5mg/2x/dia para prevenir novo AVC.",
      "(D) Marcela é uma estudante de 25 anos que realizou troca de valva aórtica por prótese metálica há 02 meses. Precisa usar Warfarina (Marevan) por toda a vida, com controle de RNI semanal nas primeiras semanas até obter estabilidade de efeito, quando poderá mudar para dosagem mensal.",
      "(E) Wagner é um artista de 60 anos que sofre de diabetes, HAS e DAOP dos MMII há cerca de 11 anos. No ECG percebe-se FA c/ alta resposta ventricular. O plantonista do PS deve iniciar Clexane 1 mg/kg/2x/dia antes de determinar necessidade de cardioversão."
    ],
    "correctAnswer": 1,
    "explanation": "A conduta incorreta é a B: Sandra (69 anos, diabética, hipertensa, IAM prévio) tem CHA₂DS₂-VASc de 5 (idade 65–74, sexo feminino, HAS, DM, doença vascular). FA paroxística conta como as demais formas; o AAS não previne AVC de forma eficaz na FA, e a indicação é anticoagular (preferencialmente com DOAC).",
    "commentary": "Alisson, 45 anos, sem fatores de risco (A): CHA₂DS₂-VASc 0, sem indicação de anticoagulação; correto.\n\nAugusto, 84 anos, AVC prévio, 85 kg (C): apixabana 5 mg 2x/dia é a dose plena correta (só um critério de redução, a idade).\n\nMarcela, prótese metálica (D): exige varfarina para sempre; os DOAC são contraindicados. Correto.\n\nWagner com FA de alta resposta (E): anticoagulação com enoxaparina antes de decidir cardioversão é correta.",
    "reference": "Diretrizes Brasileiras de Fibrilação Atrial — SBC (2016, atualização 2024) / ESC — Atrial Fibrillation (2024)",
    "tags": [
      "cardiologia",
      "fibrilação atrial",
      "anticoagulação",
      "CHA2DS2-VASc"
    ]
  },
  {
    "id": "huse2026-28",
    "topography": "4.1",
    "topic": "Lesão renal aguda",
    "module": "Clínica Médica",
    "text": "Com relação a indicação de diálise de urgência, qual é incorreta?",
    "options": [
      "(A) Hipervolemia refratária a diuréticos.",
      "(B) Sinais e sintomas de encefalopatia.",
      "(C) Hipertensão arterial refratária às drogas hipotensoras VO.",
      "(D) Derrame Pericárdico.",
      "(E) Hiperpotassemia não controlada."
    ],
    "correctAnswer": 2,
    "explanation": "Indicações de diálise de urgência (\"AEIOU\"): acidose metabólica grave refratária, distúrbios eletrolíticos (hipercalemia refratária), intoxicações dialisáveis, sobrecarga de volume refratária (edema agudo de pulmão) e uremia sintomática (encefalopatia, pericardite, sangramento). Hipertensão refratária aos anti-hipertensivos orais, isoladamente, não é indicação de urgência.",
    "commentary": "Hipervolemia refratária (A), encefalopatia urêmica (B), derrame pericárdico/pericardite urêmica (D) e hipercalemia não controlada (E): são indicações clássicas.",
    "reference": "KDIGO — Acute Kidney Injury (2012) / Brenner & Rector — The Kidney",
    "tags": [
      "nefrologia",
      "injúria renal aguda",
      "diálise de urgência"
    ]
  },
  {
    "id": "huse2026-29",
    "topography": "1.1",
    "topic": "AVC",
    "module": "Clínica Médica",
    "text": "No manejo dos pacientes com AVC, assinale a alternativa incorreta:",
    "options": [
      "(A) A elevação da pressão arterial (PA) é um mecanismo fisiológico no pós-AVC e reduzir bruscamente os níveis tensionais nesse momento pode levar ao aumento da área isquêmica e piora do déficit neurológico.",
      "(B) A terapia anti-hipertensiva está indicada nos casos de AVC isquêmico com PAS maior que 150 e PAD maior que 90 mmHg.",
      "(C) O uso de estatinas durante a fase aguda do evento isquêmico mostrou uma redução na recorrência do AVC pelo mecanismo de estabilização da placa, seu efeito anti-inflamatório e melhora na perfusão cerebral.",
      "(D) O uso de dupla antiagregação plaquetária (AAS associado ao Clopidogrel) dentro das primeiras 24 a 48 horas do início dos sintomas está relacionado a um declínio estatisticamente significativo na mortalidade e sequelas nestes pacientes.",
      "(E) No caso de AVC cardioembólico, a introdução de anticoagulantes o mais breve possível, principalmente se for relacionado a uma arritmia tipo fibrilação atrial, tem mostrado melhores resultados na prevenção secundária neste tipo de paciente."
    ],
    "correctAnswer": 1,
    "explanation": "A afirmativa B é incorreta: no AVC isquêmico, só se trata a PA na fase aguda se > 220/120 mmHg (sem trombólise) ou para mantê-la < 185/110 antes e < 180/105 após a trombólise. Tratar a partir de 150/90 reduziria a perfusão da penumbra.",
    "commentary": "Elevação da PA como mecanismo compensatório (A): correta.\n\nEstatinas na fase aguda (C): correta como conceito (manter ou iniciar alta intensidade).\n\nDupla antiagregação (D): também é falsa. Nos estudos CHANCE e POINT, AAS + clopidogrel no AVC menor/AIT de alto risco reduziu a recorrência de AVC, não a mortalidade.\n\nAnticoagulação precoce no cardioembólico (E): o estudo ELAN apoia o início precoce, conforme a gravidade.",
    "reference": "AHA/ASA — Early Management of Acute Ischemic Stroke (2019) / Diretrizes brasileiras de AVC isquêmico",
    "tags": [
      "neurologia",
      "AVC isquêmico",
      "hipertensão no AVC",
      "antiagregação plaquetária"
    ],
    "alert": "Gabarito discutível: a alternativa D também é falsa — a dupla antiagregação no AVC menor reduz a recorrência, mas não a mortalidade (CHANCE, POINT). A banca manteve B. Neste simulado, a alternativa D também é aceita como correta.",
    "alsoAccepted": [
      3
    ]
  },
  {
    "id": "huse2026-30",
    "topography": "7.1",
    "topic": "Dissecção de aorta",
    "module": "Clínica Médica",
    "text": "Sobre emergências hipertensivas, está incorreto dizer que:",
    "options": [
      "(A) As Urgências Hipertensivas são situações clínicas sintomáticas em que há elevação acentuada da PA (definida arbitrariamente como PAD >= 120 mmHg) sem lesão de órgão-alvo (LOA) aguda e progressiva. As Emergências Hipertensivas são situações clínicas sintomáticas em que há elevação acentuada da PA (definida arbitrariamente com PAD >= 120 mmHg) com LOA aguda e progressiva.",
      "(B) No acidente vascular encefálico hemorrágico, para pacientes com PAS entre 150 e 220 mmHg e sem contraindicação para o tratamento, a redução aguda da PAS para 140 mmHg é segura e pode ser eficaz para melhorar o desfecho funcional.",
      "(C) Já no acidente vascular encefálico isquêmico, para pacientes sem indicação de terapia trombolítica e PA inicial > 220/120 mmHg, não se deve reduzir PA em mais de 15-20%, mantendo-se a PAD em 100-110 mmHg nas primeiras 24 horas.",
      "(D) Na dissecção aguda de aorta, a progressão da dissecção está relacionada ao valor de PA e à velocidade de ejeção ventricular. A PAS alvo (130 mmHg) deve ser alcançada em 60 minutos.",
      "(E) Nas síndromes coronarianas agudas, a nitroglicerina IV é indicada nas primeiras 48 horas para o tratamento da HA, isquemia persistente e IC, estando, contudo, contraindicada se houver uso recente de inibidores da fosfodiesterase (24 a 48 horas prévias)."
    ],
    "correctAnswer": 3,
    "explanation": "A afirmativa incorreta é a D: na dissecção aguda de aorta, a meta é reduzir rapidamente a PAS para 100–120 mmHg e a frequência cardíaca para < 60 bpm em 5 a 20 minutos (betabloqueador EV primeiro), não 130 mmHg em 60 minutos.",
    "commentary": "Definição de urgência e emergência (A): corresponde à diretriz de 2016 (PAD ≥ 120 como corte arbitrário).\n\nAVC hemorrágico com PAS 150–220 (B): reduzir para 140 mmHg é seguro (INTERACT2).\n\nAVC isquêmico sem trombólise com PA > 220/120 (C): reduzir no máximo 15–20% nas primeiras 24 h.\n\nNitroglicerina na SCA (E): correta, com contraindicação após inibidores de fosfodiesterase.",
    "reference": "7ª Diretriz Brasileira de Hipertensão Arterial — SBC (2016) / ESC — Aortic Diseases (2024)",
    "tags": [
      "cardiologia",
      "emergência hipertensiva",
      "dissecção de aorta"
    ]
  },
  {
    "id": "huse2026-31",
    "topography": "4.1",
    "topic": "Nefrolitíase",
    "module": "Clínica Médica",
    "text": "Em relação ao manejo da urolitíase, qual a alternativa incorreta?",
    "options": [
      "(A) A TC sem contraste deve ser usada para confirmar o diagnóstico de litíase em um paciente com dor lombar aguda, pois é superior à urografia excretora.",
      "(B) Primeira escolha para analgesia em cólica nefrética deve ser iniciar com opioides.",
      "(C) Para cálculos obstrutivos associados a infecção, o sistema coletor deve ser drenado de modo urgente, tanto através de drenagens percutâneas quanto de cateteres ureterais.",
      "(D) Em pacientes com cálculos ureterais < 10 mm (sem a indicação de remoção ativa), a simples observação com avaliações periódicas é uma opção de tratamento inicial.",
      "(E) Para terapia médica expulsiva, os alfabloqueadores ou a nifedipina estão recomendados e reduzem a recorrência da cólica renal."
    ],
    "correctAnswer": 1,
    "explanation": "A afirmativa incorreta é a B: a analgesia de primeira linha na cólica nefrética é o anti-inflamatório não esteroide (diclofenaco, cetorolaco) ou dipirona/paracetamol; os opioides ficam como resgate.",
    "commentary": "TC sem contraste (A): é o exame de escolha.\n\nCálculo obstrutivo infectado (C): exige drenagem urgente (cateter duplo J ou nefrostomia).\n\nObservação para cálculos < 10 mm (D): conduta aceita sem indicação de remoção.\n\nTerapia expulsiva com alfabloqueador (E): recomendada para cálculos distais de 5–10 mm.",
    "reference": "EAU — Guidelines on Urolithiasis (2024) / Sociedade Brasileira de Urologia",
    "tags": [
      "urologia",
      "litíase urinária",
      "cólica nefrética"
    ]
  },
  {
    "id": "huse2026-32",
    "topography": "3.2",
    "topic": "Icterícia",
    "module": "Clínica Médica",
    "text": "Com relação a icterícia, qual a alternativa incorreta?",
    "options": [
      "(A) A icterícia é clinicamente detectada quando a concentração sérica de bilirrubina ultrapassa 2-3 mg/100mL (valor normal: 0,3-1,0 mg/100mL).",
      "(B) Os locais onde a icterícia é mais frequentemente percebida são: a conjuntiva ocular (em casos mais discretos particularmente na periferia) e pele.",
      "(C) A principal fonte de bilirrubina é a hemoglobina proveniente da quebra de eritrócitos maduros, a qual contribui com cerca de 70-75% da produção total.",
      "(D) A bilirrubina não conjugada, como é firmemente ligada à albumina, não é filtrada pelos glomérulos renais e, não sendo também secretada pelos túbulos renais, não é excretada na urina.",
      "(E) A bilirrubina conjugada, por ser solúvel em água, penetra mais facilmente em fluidos corpóreos e é capaz de provocar graus mais acentuados de icterícia que a bilirrubina não conjugada. A pele pode tornar-se esverdeada."
    ],
    "correctAnswer": 2,
    "explanation": "A afirmativa incorreta é a C: cerca de 80–85% da bilirrubina vem da hemoglobina de hemácias senescentes destruídas no sistema reticuloendotelial; o restante, de outras hemeproteínas (mioglobina, citocromos) e da eritropoese ineficaz. A banca usou o valor de 70–75% como errado.",
    "commentary": "Icterícia visível acima de 2–3 mg/dL (A): correta.\n\nConjuntiva e pele como locais de detecção (B): correta.\n\nBilirrubina indireta não aparece na urina (D): correta, por estar ligada à albumina.\n\nBilirrubina direta causa icterícia mais intensa e pele esverdeada (E): correta (oxidação a biliverdina).",
    "reference": "Harrison — Medicina Interna / Porto — Semiologia Médica",
    "tags": [
      "gastroenterologia",
      "icterícia",
      "metabolismo da bilirrubina"
    ]
  },
  {
    "id": "huse2026-33",
    "topography": "7.2",
    "module": "Clínica Médica",
    "text": "Qual dos achados abaixo não está comumente relacionada a farmacodermias?",
    "options": [
      "(A) Febre maior que 39 graus.",
      "(B) Sinal de Nikolsky positivo.",
      "(C) Úlceras aftosas rasas em 2 ou mais mucosas.",
      "(D) Dor local variável.",
      "(E) Petéquias."
    ],
    "correctAnswer": 4,
    "explanation": "A pergunta trata dos sinais de gravidade das farmacodermias (síndrome de Stevens-Johnson/necrólise epidérmica tóxica, DRESS): febre alta, sinal de Nikolsky, erosões em duas ou mais mucosas e dor cutânea. Petéquias não estão entre os achados típicos.\n\nObservação: petéquias podem aparecer em reações a medicamentos (vasculite, plaquetopenia induzida), mas não são marcador das farmacodermias graves.",
    "commentary": "Febre > 39 °C (A), Nikolsky positivo (B), úlceras em 2 ou mais mucosas (C) e dor cutânea (D): são sinais de alarme de farmacodermia grave.",
    "reference": "Fitzpatrick — Dermatologia / SBD — Reações cutâneas graves a medicamentos",
    "tags": [
      "dermatologia",
      "farmacodermias",
      "Stevens-Johnson"
    ]
  },
  {
    "id": "huse2026-34",
    "topography": "7.1",
    "topic": "Doença arterial periférica",
    "module": "Clínica Médica",
    "text": "Em relação ao diagnóstico e avaliação dos pacientes com DAOP, qual dessas ferramentas não está indicada:",
    "options": [
      "(A) Índice Tornozelo-Braquial.",
      "(B) Pletismografia.",
      "(C) Ecocardiograma.",
      "(D) Scan Duplex Arterial.",
      "(E) Angiografia."
    ],
    "correctAnswer": 2,
    "explanation": "Na doença arterial obstrutiva periférica, a avaliação usa índice tornozelo-braquial, pletismografia (registro de volume de pulso), duplex arterial e angiografia (angio-TC, angio-RM ou arteriografia para planejar revascularização). O ecocardiograma não avalia a circulação periférica.",
    "commentary": "ITB (A), pletismografia (B), duplex (D) e angiografia (E): todos são métodos de diagnóstico ou de planejamento terapêutico na DAOP.",
    "reference": "AHA/ACC — Lower Extremity Peripheral Artery Disease (2024) / SBACV",
    "tags": [
      "cirurgia vascular",
      "doença arterial obstrutiva periférica",
      "índice tornozelo-braquial"
    ]
  },
  {
    "id": "huse2026-35",
    "topography": "10",
    "topic": "HIV/AIDS",
    "module": "Clínica Médica",
    "text": "A Síndrome da Imunodeficiência Adquirida (AIDS) começou a ser reconhecida no início da década de 1980. É uma doença crônica que representa um problema de saúde pública. O HIV pode ser transmitido por via sexual, parenteral, vertical e pelo leite materno. Nas pessoas vivendo com HIV (PVHIV), as principais células infectadas são os linfócitos, que sofrem uma diminuição quantitativa progressiva ao longo da doença. Atualmente, é utilizada a Terapia Antirretroviral (TARV). Nesse sentido, é correto afirmar que:",
    "options": [
      "(A) As infecções oportunistas costumam aparecer com contagem de linfócitos T CD8+ menor que 200.",
      "(B) Conforme o PCDT, recomenda-se início precoce da TARV, pois considera, além dos claros benefícios relacionados a redução da morbimortalidade, diminuição da transmissão da infecção, o impacto na redução da tuberculose e a disponibilidade de opções terapêuticas mais cômodas e bem toleradas.",
      "(C) A contagem de linfócitos T CD8+ é o principal marcador da imunodeficiência do HIV/AIDS.",
      "(D) A SRA (síndrome retroviral aguda) é um conjunto de manifestações clínicas aguda específicas relacionadas ao HIV.",
      "(E) Não há correlação entre a contagem de linfócitos T CD4+ e determinadas infecções oportunistas."
    ],
    "correctAnswer": 1,
    "explanation": "O PCDT do Ministério da Saúde recomenda iniciar a TARV o mais cedo possível em todas as PVHIV, independentemente do CD4: reduz morbimortalidade, transmissão (indetectável = intransmissível) e tuberculose, com esquemas mais simples e bem tolerados (dolutegravir).",
    "commentary": "Infecções oportunistas com CD8 < 200 (A) e CD8 como principal marcador (C): o marcador da imunodeficiência é o CD4.\n\nSíndrome retroviral aguda específica (D): os sintomas são inespecíficos (semelhantes a mononucleose).\n\nSem correlação entre CD4 e infecções oportunistas (E): cada infecção tem faixa típica de CD4 (pneumocistose < 200, toxoplasmose < 100, CMV < 50).",
    "reference": "Ministério da Saúde — PCDT para Manejo da Infecção pelo HIV em Adultos (2024)",
    "tags": [
      "infectologia",
      "HIV",
      "TARV"
    ]
  },
  {
    "id": "huse2026-36",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Clínica Médica",
    "text": "De acordo com as recomendações internacionais mais recentes para o tratamento da tuberculose resistente, analise as afirmações abaixo:\n\nI. Em esquemas totalmente orais para tuberculose multirresistente (MDR-TB), a bedaquilina é recomendada como droga de primeira linha, devendo ser utilizada preferencialmente nos primeiros 6 meses, podendo ser estendida conforme resposta e tolerabilidade.\nII. A delamanida e a bedaquilina não devem ser associadas no mesmo esquema devido à ausência de evidências de segurança e aumento significativo do risco de prolongamento do QTc.\nIII. A linezolida, quando utilizada nos regimes de longo curso, demonstra forte impacto bactericida, porém seu uso prolongado está associado a neuropatia periférica e mielossupressão, frequentemente exigindo ajuste posológico.\nIV. Esquemas curtos padronizados (9-11 meses) só devem ser utilizados se houver confirmação de sensibilidade a fluoroquinolonas e ausência de resistência prévia a pirazinamida.\nV. Clofazimina pode ser incluída nos esquemas totalmente orais, porém sua eficácia é inferior à dos aminoglicosídeos injetáveis, motivo pelo qual deve ser reservada a casos refratários.\n\nAssinale a alternativa CORRETA:",
    "options": [
      "(A) Apenas I, III e IV.",
      "(B) Apenas II e V.",
      "(C) Apenas I, II e V.",
      "(D) Apenas III, IV e V.",
      "(E) Apenas I e III."
    ],
    "correctAnswer": 0,
    "explanation": "I verdadeira: a bedaquilina é droga do grupo A nos esquemas orais para TB-MDR.\n\nII falsa: a OMS permite associar bedaquilina e delamanida, com monitorização do QTc.\n\nIII verdadeira: a linezolida é potente, mas causa neuropatia e mielossupressão, exigindo ajuste.\n\nIV verdadeira: os esquemas curtos exigem sensibilidade às fluoroquinolonas.\n\nV falsa: a clofazimina compõe esquemas orais, e os injetáveis foram abandonados por toxicidade e menor benefício.",
    "commentary": "Apenas II e V (B), I, II e V (C), III, IV e V (D): incluem afirmativas falsas.\n\nApenas I e III (E): deixa de fora a IV, que é verdadeira.",
    "reference": "OMS — Consolidated Guidelines on Tuberculosis, Module 4: Treatment (2022) / Ministério da Saúde",
    "tags": [
      "infectologia",
      "tuberculose multirresistente",
      "bedaquilina",
      "linezolida"
    ]
  },
  {
    "id": "huse2026-37",
    "topography": "2.1",
    "topic": "SDRA",
    "module": "Clínica Médica",
    "text": "Um paciente de 62 anos, obeso (IMC 34), está em ventilação mecânica por pneumonia grave e evoluiu com SDRA moderada. Mantém driving pressure de 15 cmH₂O com volume corrente ajustado para 6 mL/Kg. A equipe considera recrutar o pulmão com uma manobra de PEEP alta e CPAP sustentado. Na avaliação pré-manobra, observa-se complacência estática muito baixa e provável consolidação dependente ao leito. Qual das situações abaixo torna a manobra de recrutamento menos eficaz e potencialmente prejudicial?",
    "options": [
      "(A) SDRA em fase exsudativa precoce, com maior quantidade de pulmão potencialmente recrutável.",
      "(B) Paciente com tórax rígido devido à obesidade, reduzindo pressão transpulmonar efetiva.",
      "(C) Presença de hipercapnia permissiva antes da manobra.",
      "(D) Predomínio de áreas de colapso alveolar reversível nas regiões não dependentes.",
      "(E) Predominância de edema intersticial difuso com pouco comprometimento alveolar."
    ],
    "correctAnswer": 1,
    "explanation": "A manobra de recrutamento depende da pressão transpulmonar (pressão alveolar menos pleural). No obeso, a parede torácica rígida e a pressão abdominal elevada aumentam a pressão pleural, reduzindo a pressão transpulmonar efetiva: parte da pressão aplicada não chega ao pulmão, e o risco de hipotensão e barotrauma aumenta sem ganho correspondente.",
    "commentary": "SDRA exsudativa precoce com pulmão recrutável (A): é o cenário em que o recrutamento funciona melhor.\n\nHipercapnia permissiva (C): não impede a manobra.\n\nColapso reversível (D): favorece o recrutamento.\n\nEdema intersticial com pouco colapso (E): pouco a recrutar, mas a pergunta enfatiza a rigidez da parede no obeso.\n\nObservação: manobras de recrutamento agressivas não são recomendadas de rotina após o estudo ART (2017).",
    "reference": "AMIB/SBPT — Diretrizes Brasileiras de Ventilação Mecânica / ATS/ESICM/SCCM — ARDS Guideline (2024)",
    "tags": [
      "medicina intensiva",
      "SDRA",
      "ventilação mecânica",
      "recrutamento alveolar"
    ]
  },
  {
    "id": "huse2026-38",
    "topography": "4.1",
    "topic": "Distúrbios ácido-base",
    "module": "Clínica Médica",
    "text": "Paciente de 40 anos, lúpus eritematoso sistêmico, em uso de hidroxicloroquina, apresenta hipocalemia persistente, acidose metabólica hiperclorêmica com ânion gap normal e pH urinário de 6,2 apesar de acidemia. O sódio urinário é alto, e o ânion gap urinário é positivo. Qual é o diagnóstico mais provável?",
    "options": [
      "(A) Acidose tubular renal proximal (tipo II).",
      "(B) Acidose tubular renal distal (tipo I).",
      "(C) Acidose tubular renal hipercalêmica (tipo IV).",
      "(D) Pseudohipoaldosteronismo.",
      "(E) Perdas gastrointestinais de bicarbonato."
    ],
    "correctAnswer": 1,
    "explanation": "Acidose metabólica hiperclorêmica com hipocalemia, pH urinário > 5,5 apesar da acidemia e ânion gap urinário positivo (excreção reduzida de amônio): acidose tubular renal distal (tipo 1). No lúpus (e na síndrome de Sjögren) ela é causada por lesão imune das células intercaladas.",
    "commentary": "ATR proximal (B): o túbulo distal acidifica a urina (pH < 5,5 na acidemia grave) e pode haver síndrome de Fanconi.\n\nATR tipo 4 (C): cursa com hipercalemia.\n\nPseudo-hipoaldosteronismo (D): também cursa com hipercalemia.\n\nPerdas gastrointestinais (E): o ânion gap urinário seria negativo (amônio urinário alto).",
    "reference": "Brenner & Rector — The Kidney / Harrison — Medicina Interna",
    "tags": [
      "nefrologia",
      "acidose tubular renal",
      "distúrbios ácido-base",
      "lúpus"
    ]
  },
  {
    "id": "huse2026-39",
    "topography": "14",
    "topic": "Sepse e choque séptico",
    "module": "Clínica Médica",
    "text": "Paciente com choque séptico mantém hipotensão refratária apesar de noradrenalina em dose alta. Lactato crescente. A equipe considera iniciar vasopressina. Em qual cenário abaixo o uso de vasopressina é mais justificado como estratégia de resgate?",
    "options": [
      "(A) Paciente com débito urinário preservado, mas com PVC baixa.",
      "(B) Hipotensão associada a acidose metabólica leve (pH 7,32).",
      "(C) Uso de noradrenalina >= 0,3 µg/kg/min sem estabilização hemodinâmica.",
      "(D) Necessidade de aumentar a frequência cardíaca para melhorar débito.",
      "(E) Choque misto com componente cardiogênico predominante."
    ],
    "correctAnswer": 2,
    "explanation": "O Surviving Sepsis Campaign sugere associar vasopressina (até 0,03 U/min) quando a noradrenalina chega a 0,25–0,5 µg/kg/min sem atingir a PAM alvo, para poupar catecolamina e melhorar a pressão.",
    "commentary": "Débito urinário preservado com PVC baixa (A): indica necessidade de volume, não de vasopressina.\n\nAcidose leve (B): não é critério para vasopressina.\n\nAumentar a frequência cardíaca (D): a vasopressina não tem efeito cronotrópico e pode reduzir a FC.\n\nChoque cardiogênico predominante (E): a vasopressina aumenta a pós-carga; o indicado é inotrópico (dobutamina).",
    "reference": "Surviving Sepsis Campaign — International Guidelines (2021)",
    "tags": [
      "medicina intensiva",
      "choque séptico",
      "vasopressina",
      "noradrenalina"
    ]
  },
  {
    "id": "huse2026-40",
    "topography": "3.2",
    "topic": "Síndrome hepatorrenal",
    "module": "Clínica Médica",
    "text": "Paciente com cirrose alcoólica Child-Pugh C apresenta hiponatremia (na 123), ascite refratária e episódios recentes de confusão flutuante. Está em uso de diuréticos máximos. A equipe considera iniciar terlipressina, mas há debate entre os assistentes. Em qual situação o uso de terlipressina é mais claramente indicado?",
    "options": [
      "(A) Encefalopatia hepática sem sinais de disfunção renal.",
      "(B) Hiponatremia dilucional associada à ascite.",
      "(C) Ascite refratária, como tentativa de aumentar natriurese.",
      "(D) Alta suspeita de síndrome hepatorrenal tipo 1.",
      "(E) Profilaxia de hemorragia digestiva alta."
    ],
    "correctAnswer": 3,
    "explanation": "A terlipressina (com albumina) é o tratamento de escolha da síndrome hepatorrenal tipo 1 (HRS-AKI): reverte a vasodilatação esplâncnica e melhora a perfusão renal.",
    "commentary": "Encefalopatia sem disfunção renal (A): tratada com lactulose e rifaximina.\n\nHiponatremia dilucional (B): restrição hídrica e albumina; vaptanos com cautela.\n\nAscite refratária (C): paracenteses de alívio com albumina ou TIPS.\n\nProfilaxia de hemorragia (E): betabloqueador não seletivo ou ligadura; a terlipressina é para o sangramento agudo.",
    "reference": "AASLD — Guidance on Ascites, SBP and Hepatorenal Syndrome (2021) / EASL (2018)",
    "tags": [
      "hepatologia",
      "síndrome hepatorrenal",
      "terlipressina",
      "cirrose"
    ]
  },
  {
    "id": "huse2026-41",
    "topography": "1.3",
    "topic": "Sinusite/rinossinusite",
    "module": "Pediatria",
    "text": "Analu, uma criança com 8 anos de idade, apresenta tosse há aproximadamente duas semanas. Há dois dias, a mãe relata piora da tosse ao deitar, além de secreção nasal purulenta e febre. O diagnóstico e o tratamento são, respectivamente:",
    "options": [
      "(A) Traqueobronquite e amoxicilina.",
      "(B) Rinofaringite aguda, hidratação e antitérmico.",
      "(C) Sinusite aguda e amoxicilina com clavulanato.",
      "(D) Broncopneumonia e penicilina.",
      "(E) Asma tussígena, corticoide inalatório."
    ],
    "correctAnswer": 2,
    "explanation": "Sintomas respiratórios por mais de 10 dias, com tosse que piora ao deitar (gotejamento pós-nasal), secreção nasal purulenta e febre — piora após um período inicial (\"dupla piora\"): rinossinusite bacteriana aguda. A banca indicou amoxicilina-clavulanato.\n\nObservação: a amoxicilina em dose padrão ou alta é a primeira linha em muitos protocolos (SBP, AAP); o clavulanato entra em uso recente de antibiótico, falha ou alta resistência.",
    "commentary": "Traqueobronquite (A): tosse sem secreção nasal purulenta; é viral na maioria.\n\nRinofaringite (B): dura até 10 dias e melhora; aqui houve piora.\n\nBroncopneumonia (D): teria taquipneia e achados pulmonares.\n\nAsma tussígena (E): tosse crônica sem febre nem secreção purulenta.",
    "reference": "AAP — Clinical Practice Guideline: Acute Bacterial Sinusitis in Children (2013) / SBP",
    "tags": [
      "otorrinolaringologia pediátrica",
      "rinossinusite bacteriana aguda",
      "amoxicilina"
    ]
  },
  {
    "id": "huse2026-42",
    "topography": "11",
    "topic": "Calendário vacinal",
    "module": "Pediatria",
    "text": "As vacinas abaixo relacionadas são de vírus vivos atenuados, exceto.",
    "options": [
      "(A) Sarampo.",
      "(B) Rubéola.",
      "(C) Sabin.",
      "(D) Caxumba.",
      "(E) Hepatite B."
    ],
    "correctAnswer": 4,
    "explanation": "A vacina contra hepatite B é recombinante (antígeno de superfície, HBsAg), sem vírus vivo. Sarampo, rubéola, caxumba (tríplice viral) e Sabin (VOP) são de vírus vivos atenuados.",
    "commentary": "Sarampo (A), rubéola (B), Sabin (C) e caxumba (D): todas são vacinas de vírus vivos atenuados.",
    "reference": "Ministério da Saúde — Manual de Normas e Procedimentos para Vacinação (2024)",
    "tags": [
      "pediatria",
      "vacinação",
      "vacinas atenuadas"
    ]
  },
  {
    "id": "huse2026-43",
    "topography": "11",
    "topic": "ITU pediátrica",
    "module": "Pediatria",
    "text": "Menina em idade pré-escolar (3 anos) é levada ao pediatra por apresentar quadro, iniciado há\n\n5 dias, de disúria, retenção urinária, prurido anal e secreção vaginal sem odor característico e ausência de febre. Refere ter passado, há um dia, no pronto-socorro, onde foi diagnosticada infecção urinária, sem coleta de exames por 3 dias. A mãe não iniciou o tratamento prescrito e resolveu procurar o pediatra da criança, e foi orientada a iniciar tratamento com sulfametoxazol-trimetoprim por 5 dias. A conduta adequada a ser adotada para o caso em questão é:",
    "options": [
      "(A) Solicitar hemograma, exame parasitológico de fezes e EAS (Exame de Elementos Anormais e Sedimentoscopia) por jato médio, porém, pela presença dos sintomas urinários, já iniciar tratamento para infecção urinária enquanto aguarda o resultado dos exames.",
      "(B) Colher EAS por jato médio, e, caso apresente leucocitúria, iniciar antibioticoterapia empírica para tratamento de infecção urinária.",
      "(C) Manter a conduta orientada pelo médico plantonista do pronto-socorro, pois seria antiético contrariar o que foi dito pelo colega, porém, com a sugestão de prolongar o tratamento por 7 dias.",
      "(D) Colher urocultura por sonda vesical, tratar a parasitose, orientar a fazer banho de assento e aguardar o resultado da urocultura.",
      "(E) Colher urocultura de jato médio pela manhã, tratar a parasitose, orientar a fazer banho de assento e aguardar o resultado da urocultura."
    ],
    "correctAnswer": 3,
    "explanation": "Pré-escolar com disúria, prurido anal e corrimento vaginal sem febre: quadro típico de vulvovaginite por oxiúros (Enterobius vermicularis) e má higiene, que pode simular infecção urinária. A conduta é tratar a parasitose, orientar higiene e banhos de assento e coletar urocultura com técnica confiável antes de qualquer antibiótico; a banca escolheu a sondagem vesical.",
    "commentary": "Iniciar antibiótico antes do resultado (A e B): sem febre e com quadro sugestivo de vulvovaginite, não há urgência; o EAS isolado é pouco confiável com secreção vaginal.\n\nManter a conduta do colega (C): a ética não obriga manter um diagnóstico duvidoso.\n\nJato médio pela manhã (E): numa menina de 3 anos com corrimento, o risco de contaminação é alto; a coleta por sondagem é mais confiável.",
    "reference": "SBP — Infecção do trato urinário / SBP — Vulvovaginites na infância",
    "tags": [
      "pediatria",
      "infecção do trato urinário",
      "vulvovaginite",
      "enterobíase"
    ]
  },
  {
    "id": "huse2026-44",
    "topography": "1.3",
    "topic": "Laringite",
    "module": "Pediatria",
    "text": "Lorenzo tem 4 anos de idade e apresenta febre e dor de garganta há 6 horas. Nas últimas 3 horas, estridor inspiratório e a febre tornou-se mais elevada. Ao exame: toxemiado, com febre elevada, estridor inspiratório, sialorreia e tiragem intercostal, adotando a posição sentada, com o corpo dirigido para frente, boca semiaberta e pescoço em hiperextensão. O diagnóstico mais provável é:",
    "options": [
      "(A) Laringite estridulosa.",
      "(B) Epiglotite.",
      "(C) Abscesso retrofaríngeo.",
      "(D) Edema angioneurótico.",
      "(E) Laringotraqueomalacia."
    ],
    "correctAnswer": 1,
    "explanation": "Início súbito de febre alta, toxemia, estridor, sialorreia e posição em tripé (sentado, inclinado para frente, com pescoço estendido): epiglotite aguda (Haemophilus influenzae tipo b em não vacinados). É emergência de via aérea: não examinar a orofaringe e garantir a via aérea em ambiente controlado.",
    "commentary": "Laringite estridulosa (A): tosse ladrante e estridor noturnos, sem toxemia.\n\nAbscesso retrofaríngeo (C): torcicolo, disfagia e abaulamento da parede posterior, evolução mais lenta.\n\nEdema angioneurótico (D): edema de face e lábios, sem febre alta.\n\nLaringotraqueomalácia (E): estridor crônico em lactentes, sem febre.",
    "reference": "Nelson — Tratado de Pediatria / SBP",
    "tags": [
      "pneumologia pediátrica",
      "epiglotite",
      "estridor",
      "via aérea"
    ]
  },
  {
    "id": "huse2026-45",
    "topography": "11",
    "module": "Pediatria",
    "text": "Lactente de 2 meses com história de ruído inspiratório de início aos 20 dias de idade após quadro de infecção viral. A mãe refere que o quadro piora com o choro e quando a criança se agita. Ao exame físico apresenta estridor inspiratório, bom estado geral, eutrófica. Qual o diagnóstico dessa criança?",
    "options": [
      "(A) Anel vascular.",
      "(B) Cisto broncogênico.",
      "(C) Laringomalácia.",
      "(D) Aspiração de corpo estranho.",
      "(E) Fístula traqueoesofágica."
    ],
    "correctAnswer": 2,
    "explanation": "Estridor inspiratório que começa nas primeiras semanas, piora com o choro e a agitação, em lactente em bom estado e eutrófico: laringomalácia, a causa mais comum de estridor congênito. Costuma melhorar até 12–24 meses.",
    "commentary": "Anel vascular (A): estridor bifásico ou sibilância e disfagia.\n\nCisto broncogênico (B): sintomas compressivos variáveis, menos comum.\n\nCorpo estranho (D): início súbito com engasgo, raro aos 2 meses.\n\nFístula traqueoesofágica (E): tosse e engasgo às mamadas, pneumonias.",
    "reference": "Nelson — Tratado de Pediatria / SBP",
    "tags": [
      "pneumologia pediátrica",
      "laringomalácia",
      "estridor"
    ]
  },
  {
    "id": "huse2026-46",
    "topography": "11",
    "topic": "Desnutrição",
    "module": "Pediatria",
    "text": "Qual o diagnóstico nutricional de uma criança de quatro anos de idade que apresenta classificação de índice de massa corporal (IMC) de acordo com o escore Z da OMS de Escore Z < -3?",
    "options": [
      "(A) Magreza acentuada.",
      "(B) Risco de sobrepeso.",
      "(C) IMC adequado.",
      "(D) Obesidade.",
      "(E) Magreza."
    ],
    "correctAnswer": 0,
    "explanation": "Pelas curvas da OMS para crianças de 0 a 5 anos, IMC para idade com escore Z < −3 corresponde a magreza acentuada.",
    "commentary": "Risco de sobrepeso (B): Z entre +1 e +2.\n\nIMC adequado (C): Z entre −2 e +1.\n\nObesidade (D): Z > +3 (nessa faixa etária).\n\nMagreza (E): Z entre −3 e −2.",
    "reference": "Ministério da Saúde — Orientações para coleta e análise de dados antropométricos (SISVAN) / OMS (2006)",
    "tags": [
      "pediatria",
      "avaliação nutricional",
      "escore Z",
      "desnutrição"
    ]
  },
  {
    "id": "huse2026-47",
    "topography": "11",
    "topic": "Desnutrição",
    "module": "Pediatria",
    "text": "A Síndrome de Recuperação Nutricional é caracterizada por:",
    "options": [
      "(A) Hipergamaglobulinemia, eosinofilia e hipovolemia.",
      "(B) Hipogamaglobulinemia, eosinofilia e hipervolemia.",
      "(C) Hipogamaglobulinemia, eosinofilia e hipovolemia.",
      "(D) Hipergamaglobulinemia, eosinofilia e hipervolemia.",
      "(E) Hipogamaglobulinemia, neutropenia e hipervolemia."
    ],
    "correctAnswer": 1,
    "explanation": "A síndrome de recuperação nutricional aparece no início da reabilitação da desnutrição grave e inclui, segundo a descrição adotada pela banca, hipogamaglobulinemia, eosinofilia e hipervolemia (expansão do volume plasmático), além de hepatomegalia, distensão abdominal, hipertricose e sudorese.",
    "commentary": "Hipergamaglobulinemia (A e D): a banca considera hipogamaglobulinemia.\n\nHipovolemia (A e C): há expansão volêmica.\n\nNeutropenia (E): o achado hematológico característico é a eosinofilia.",
    "reference": "Ministério da Saúde — Manual de atendimento da criança com desnutrição grave em nível hospitalar (2005) / SBP",
    "tags": [
      "pediatria",
      "desnutrição",
      "síndrome de recuperação nutricional"
    ]
  },
  {
    "id": "huse2026-48",
    "topography": "11",
    "module": "Pediatria",
    "text": "Menina de 14 anos é atendida devido à dificuldade de desenvolvimento de estatura (P < 3) e sexual. Ao exame físico, apresenta fácies atípica, hidratada, corada e acianótica, genitália M1 P1. Nesse caso, a condição que deve sempre ser descartada é:",
    "options": [
      "(A) Síndrome de Turner.",
      "(B) Síndrome do ovário policístico.",
      "(C) Atraso constitucional do crescimento.",
      "(D) Hipotireoidismo.",
      "(E) Pan-hipopituitarismo."
    ],
    "correctAnswer": 0,
    "explanation": "Menina de 14 anos com baixa estatura (< p3), ausência de desenvolvimento puberal (M1P1) e fácies atípica: a síndrome de Turner (45,X ou mosaicos) deve sempre ser excluída por cariótipo, pois é a principal causa de baixa estatura com hipogonadismo hipergonadotrófico em meninas.",
    "commentary": "SOP (B): ocorre após a puberdade, sem baixa estatura.\n\nAtraso constitucional (C): diagnóstico de exclusão e sem estigmas sindrômicos.\n\nHipotireoidismo (D): causa baixa estatura e atraso puberal, mas não fácies sindrômica; deve ser investigado, mas não é o que \"sempre deve ser descartado\" neste quadro.\n\nPan-hipopituitarismo (E): raro e sem estigmas faciais característicos.",
    "reference": "SBEM/SBP — Síndrome de Turner / Nelson — Tratado de Pediatria",
    "tags": [
      "endocrinologia pediátrica",
      "síndrome de Turner",
      "baixa estatura",
      "atraso puberal"
    ]
  },
  {
    "id": "huse2026-49",
    "topography": "11",
    "topic": "Desenvolvimento neuropsicomotor",
    "module": "Pediatria",
    "text": "Em relação ao desenvolvimento infantil normal, uma criança de três meses de idade deverá realizar adequadamente:",
    "options": [
      "(A) Sustentar a cabeça e pescoço.",
      "(B) Iniciar palavras monossilábicas.",
      "(C) Sentar com apoio.",
      "(D) Transferir objetos de uma mão para outra.",
      "(E) Manifestar estranhamento entre as pessoas."
    ],
    "correctAnswer": 0,
    "explanation": "Aos 3 meses espera-se sustento cefálico (em prono, apoia-se nos antebraços e eleva a cabeça), sorriso social e vocalizações.",
    "commentary": "Monossílabos (B): balbucio em torno dos 6–9 meses.\n\nSentar com apoio (C): por volta de 4–6 meses.\n\nTransferir objetos entre as mãos (D): cerca de 6 meses.\n\nEstranhamento (E): por volta de 8–9 meses.",
    "reference": "Ministério da Saúde — Caderneta da Criança (2024) / SBP",
    "tags": [
      "pediatria",
      "desenvolvimento neuropsicomotor",
      "puericultura"
    ]
  },
  {
    "id": "huse2026-50",
    "topography": "11",
    "topic": "Desenvolvimento neuropsicomotor",
    "module": "Pediatria",
    "text": "É considerado atraso do desenvolvimento neuropsicomotor para um lactente de 4 meses:",
    "options": [
      "(A) Não engatinhar.",
      "(B) Não rolar no leito.",
      "(C) Não sustentar a cabeça.",
      "(D) Não sentar sem apoio.",
      "(E) Não engatinhar"
    ],
    "correctAnswer": 2,
    "explanation": "O sustento da cabeça deve estar presente até os 4 meses; sua ausência nessa idade é sinal de atraso do desenvolvimento motor que exige avaliação.",
    "commentary": "Não engatinhar (A e E): engatinhar ocorre por volta de 8–10 meses.\n\nNão rolar (B): rolar costuma surgir entre 4 e 6 meses; aos 4 meses ainda pode estar ausente.\n\nNão sentar sem apoio (D): esperado por volta de 6–8 meses.",
    "reference": "Ministério da Saúde — Caderneta da Criança (2024) / SBP",
    "tags": [
      "pediatria",
      "desenvolvimento neuropsicomotor",
      "atraso do desenvolvimento"
    ]
  },
  {
    "id": "huse2026-51",
    "topography": "11",
    "module": "Pediatria",
    "text": "Assinale a alternativa correta. O \"craniotabes ou craniomalácia\" é um sinal precoce de:",
    "options": [
      "(A) Pelagra.",
      "(B) Beribéri.",
      "(C) Escorbuto.",
      "(D) Raquitismo.",
      "(E) Kwashiorkor."
    ],
    "correctAnswer": 3,
    "explanation": "Craniotabes (amolecimento dos ossos do crânio, que cedem à pressão como bola de pingue-pongue, sobretudo no occipital e parietais) é sinal precoce de raquitismo, em lactentes a partir de 3 meses. Pode ser fisiológico em recém-nascidos, perto das suturas.",
    "commentary": "Pelagra (A): deficiência de niacina (dermatite, diarreia, demência).\n\nBeribéri (B): deficiência de tiamina (insuficiência cardíaca, neuropatia).\n\nEscorbuto (C): deficiência de vitamina C (sangramento gengival, hemorragias subperiosteais).\n\nKwashiorkor (E): desnutrição proteica com edema.",
    "reference": "SBP — Deficiência de vitamina D / Consenso Global sobre Raquitismo Nutricional (2016)",
    "tags": [
      "pediatria",
      "raquitismo",
      "craniotabes",
      "vitamina D"
    ]
  },
  {
    "id": "huse2026-52",
    "topography": "11",
    "module": "Pediatria",
    "text": "Adolescente de 14 anos, sexo feminino, comparece à consulta com sua mãe preocupada por ela não ter apresentado a menarca. Nega antecedentes patológicos. A menarca materna ocorreu aos 12 anos. Exame físico: peso no percentil 50, altura no percentil 25, velocidade de crescimento: 5 cm/ano. Tanner: M1P1. A hipótese diagnóstica é:",
    "options": [
      "(A) Síndrome de Turner",
      "(B) Puberdade normal",
      "(C) Anorexia nervosa",
      "(D) Atraso puberal",
      "(E) Bulimia"
    ],
    "correctAnswer": 3,
    "explanation": "Ausência de telarca (M1) aos 14 anos em menina define atraso puberal (sem caracteres sexuais aos 13 anos). Estatura no percentil 25, peso adequado e velocidade de crescimento de 5 cm/ano favorecem atraso constitucional, mas a investigação (idade óssea, LH, FSH, estradiol, cariótipo se necessário) está indicada.",
    "commentary": "Síndrome de Turner (A): cursa com baixa estatura marcada (< p3) e estigmas.\n\nPuberdade normal (B): aos 14 anos sem telarca já é atraso.\n\nAnorexia (C) e bulimia (E): não há perda de peso nem comportamentos alimentares descritos.",
    "reference": "SBP/SBEM — Puberdade atrasada / Nelson — Tratado de Pediatria",
    "tags": [
      "endocrinologia pediátrica",
      "atraso puberal",
      "puberdade"
    ]
  },
  {
    "id": "huse2026-53",
    "topography": "11",
    "module": "Pediatria",
    "text": "Doença infecciosa aguda, de natureza viral, transmissível e extremamente contagiosa. No início da doença surge febre, acompanhada de tosse produtiva, corrimento seromucoso do nariz, conjuntivite e fotofobia. Nas últimas 24 horas deste período surge, na altura dos pré-molares, o sinal de Koplik – pequenas manchas brancas com halo eritematoso, consideradas sinal patognomônico de:",
    "options": [
      "(A) Sarampo.",
      "(B) Rubéola.",
      "(C) Escarlatina.",
      "(D) Eritema infeccioso.",
      "(E) Eritema súbito."
    ],
    "correctAnswer": 0,
    "explanation": "Pródromo de febre, tosse, coriza e conjuntivite com fotofobia, seguido de manchas de Koplik (pontos branco-acinzentados com halo eritematoso na mucosa jugal, junto aos pré-molares/molares): sinal patognomônico do sarampo, que antecede o exantema.",
    "commentary": "Rubéola (B): pode ter manchas de Forchheimer (petéquias no palato), não Koplik.\n\nEscarlatina (C): língua em framboesa e exantema áspero.\n\nEritema infeccioso (D): face esbofeteada.\n\nExantema súbito (E): exantema após o fim da febre alta.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde (sarampo) / SBP",
    "tags": [
      "infectologia pediátrica",
      "sarampo",
      "sinal de Koplik",
      "doenças exantemáticas"
    ]
  },
  {
    "id": "huse2026-54",
    "topography": "11",
    "module": "Pediatria",
    "text": "Doença exantemática típica da infância que tem evolução benigna nas crianças, mas que, quando atinge gestantes, pode determinar teratogenia:",
    "options": [
      "(A) Sarampo.",
      "(B) Exantema súbito.",
      "(C) Rubéola.",
      "(D) Mononucleose.",
      "(E) Molusco infeccioso."
    ],
    "correctAnswer": 2,
    "explanation": "A rubéola é benigna na criança, mas na gestante (sobretudo no primeiro trimestre) pode causar a síndrome da rubéola congênita: surdez, catarata, cardiopatia (persistência do canal arterial), microcefalia e restrição de crescimento.",
    "commentary": "Sarampo (A): grave na gestação (prematuridade, perda fetal), mas não é teratogênico clássico.\n\nExantema súbito (B), mononucleose (D) e molusco contagioso (E): não causam malformações congênitas.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde / Nelson — Tratado de Pediatria",
    "tags": [
      "infectologia pediátrica",
      "rubéola",
      "síndrome da rubéola congênita"
    ]
  },
  {
    "id": "huse2026-55",
    "topography": "14",
    "topic": "Emergências pediátricas",
    "module": "Pediatria",
    "text": "Todas as alternativas abaixo representam indicações de ventilação com pressão positiva com balão e máscara, exceto:",
    "options": [
      "(A) RN com apneia",
      "(B) RN com respiração irregular",
      "(C) RN com FC <100 bpm",
      "(D) RN hipotônico, com cianose sem resposta a estímulo tátil",
      "(E) RN com suspeita de hérnia diafragmática"
    ],
    "correctAnswer": 4,
    "explanation": "Ventilação com pressão positiva por máscara é indicada no RN em apneia, com respiração irregular ou com FC < 100 bpm após os passos iniciais. Na suspeita de hérnia diafragmática, a ventilação por máscara é contraindicada: insufla o estômago e as alças herniadas no tórax. Faz-se intubação imediata e sonda gástrica.",
    "commentary": "Apneia (A), respiração irregular (B), FC < 100 (C) e RN hipotônico e cianótico sem resposta (D): são indicações de VPP.",
    "reference": "SBP — Programa de Reanimação Neonatal (2022)",
    "tags": [
      "neonatologia",
      "reanimação neonatal",
      "ventilação com pressão positiva",
      "hérnia diafragmática congênita"
    ]
  },
  {
    "id": "huse2026-56",
    "topography": "14",
    "topic": "Emergências pediátricas",
    "module": "Pediatria",
    "text": "Todas as estruturas abaixo podem ser visualizadas quando o laringoscópio estiver na posição ideal para a introdução da cânula traqueal, exceto:",
    "options": [
      "(A) Língua",
      "(B) Epiglote",
      "(C) Cordas vocais",
      "(D) Glote",
      "(E) Esôfago se houver intubação incorreta"
    ],
    "correctAnswer": 4,
    "explanation": "Com a lâmina na posição correta (valécula ou sobre a epiglote), visualizam-se a língua afastada, a epiglote, a glote e as cordas vocais, por onde se passa a cânula. A banca considerou que o esôfago não faz parte dessa visão: aparece quando a lâmina está posicionada profundamente demais, situação de intubação incorreta.",
    "commentary": "Língua (A), epiglote (B), cordas vocais (C) e glote (D): são as estruturas vistas na laringoscopia adequada.\n\nObservação: o enunciado da alternativa E é confuso, mas a ideia é que o esôfago não deve estar no campo de visão ideal.",
    "reference": "SBP — Programa de Reanimação Neonatal (2022)",
    "tags": [
      "neonatologia",
      "reanimação neonatal",
      "intubação traqueal"
    ]
  },
  {
    "id": "huse2026-57",
    "topography": "14",
    "topic": "Emergências pediátricas",
    "module": "Pediatria",
    "text": "Na reanimação neonatal qual o sinal mais importante que indica que a ventilação com pressão positiva está sendo efetiva:",
    "options": [
      "(A) A elevação do Apgar de 5 minutos para valores acima de 7",
      "(B) A elevação do Apgar de 5 minutos para valores acima de 3",
      "(C) O aumento da freqüência cardíaca",
      "(D) A retomada da respiração espontânea",
      "(E) melhora da coloração da pele"
    ],
    "correctAnswer": 2,
    "explanation": "Na reanimação neonatal, o principal indicador de ventilação eficaz é o aumento da frequência cardíaca, seguido da melhora do tônus e da respiração espontânea.",
    "commentary": "Elevação do Apgar (A e B): o Apgar não orienta a reanimação.\n\nRetomada da respiração (D): ocorre depois e pode demorar.\n\nMelhora da coloração (E): é lenta e pouco confiável; usa-se a oximetria.",
    "reference": "SBP — Programa de Reanimação Neonatal (2022)",
    "tags": [
      "neonatologia",
      "reanimação neonatal",
      "frequência cardíaca"
    ]
  },
  {
    "id": "huse2026-58",
    "topography": "11",
    "module": "Pediatria",
    "text": "Criança de 2 anos com febre, anorexia, apresentando vesículas nas mãos e nos pés e estomatite na cavidade oral. O agente etiológico mais provável é:",
    "options": [
      "(A) Herpes tipo I",
      "(B) Herpes tipo II",
      "(C) Vírus da Varicela-zóster",
      "(D) Coxsackievírus",
      "(E) Parvovirus B 19"
    ],
    "correctAnswer": 3,
    "explanation": "Febre, recusa alimentar, estomatite e vesículas em mãos e pés em criança pequena: doença mão-pé-boca, causada por enterovírus, principalmente Coxsackievírus A16 (e enterovírus 71).",
    "commentary": "Herpes tipo 1 (A): gengivoestomatite sem lesões em mãos e pés.\n\nHerpes tipo 2 (B): lesões genitais.\n\nVaricela-zóster (C): vesículas em várias fases, disseminadas pelo tronco.\n\nParvovírus B19 (E): eritema infeccioso (face esbofeteada).",
    "reference": "SBP — Doença mão-pé-boca / Nelson — Tratado de Pediatria",
    "tags": [
      "infectologia pediátrica",
      "doença mão-pé-boca",
      "coxsackievírus"
    ]
  },
  {
    "id": "huse2026-59",
    "topography": "11",
    "module": "Pediatria",
    "text": "Uma criança com 15 meses de idade é levada por sua mãe a uma unidade de pronto atendimento, com história de ter apresentado febre de 39°C por cinco dias, rinorreia, discreta recusa alimentar e presença de \"manchas vermelhas\" no corpo. Ao exame físico está ativa, bom estado geral, temperatura axilar de 36,8°C, discreta hiperemia de faringe e conjuntiva, presença de exantema róseo no tronco e se iniciando em pescoço. O diagnóstico provável é:",
    "options": [
      "(A) Sarampo.",
      "(B) Exantema súbito.",
      "(C) Rubéola.",
      "(D) Exantema infeccioso.",
      "(E) Escarlatina."
    ],
    "correctAnswer": 1,
    "explanation": "Lactente com febre alta por 3–5 dias, em bom estado, que após o fim da febre apresenta exantema róseo maculopapular começando no tronco: exantema súbito (roséola), causado pelo herpesvírus humano 6 (ou 7).",
    "commentary": "Sarampo (A): exantema surge durante a febre alta, com tosse, coriza, conjuntivite e Koplik, começando na face.\n\nRubéola (C): febre baixa, linfonodos retroauriculares, exantema craniocaudal.\n\nEritema infeccioso (D): face esbofeteada.\n\nEscarlatina (E): exantema áspero com febre e faringite.",
    "reference": "Nelson — Tratado de Pediatria / SBP",
    "tags": [
      "infectologia pediátrica",
      "exantema súbito",
      "HHV-6",
      "doenças exantemáticas"
    ]
  },
  {
    "id": "huse2026-60",
    "topography": "11",
    "topic": "Pneumonia infantil",
    "module": "Pediatria",
    "text": "Lactente de seis meses foi atendida no pronto socorro com história de febre, coriza e tosse há sete dias, tendo sido feito diagnóstico de pneumonia e medicada com amoxicilina. Após 48 horas, na revisão agendada, não apresentou melhora e foi encaminhada para internação. Exame físico: regular estado geral, acianótica, dispneica, FR: 52irpm e com tiragem subcostal. Radiografia de tórax: condensação em base de lobo inferior direito e derrame pleural à direita. O agente etiológico mais provável é:",
    "options": [
      "(A) Staphylococcus aureus",
      "(B) Chlamydia pneumoniae",
      "(C) Mycoplasma pneumoniae",
      "(D) Streptococcus pneumoniae",
      "(E) Haemophilus influenzae tipo b"
    ],
    "correctAnswer": 3,
    "explanation": "Pneumonia em lactente com derrame pleural e sem resposta à amoxicilina: a banca considerou o pneumococo, principal agente de pneumonia bacteriana e do derrame parapneumônico em crianças, mesmo após a vacina.\n\nObservação: em lactentes menores de 1 ano com derrame e piora apesar de amoxicilina, o Staphylococcus aureus é diagnóstico diferencial clássico (pneumatoceles, empiema) e deve ser lembrado.",
    "commentary": "Staphylococcus aureus (A): causa importante de pneumonia complicada em lactentes, mas menos frequente que o pneumococo.\n\nChlamydia (B) e Mycoplasma (C): atípicos, sem derrame importante e mais em escolares (Chlamydia trachomatis em menores de 4 meses).\n\nHaemophilus tipo b (E): raro em vacinados.",
    "reference": "SBP — Pneumonia adquirida na comunidade na infância / BTS (2011)",
    "tags": [
      "pneumologia pediátrica",
      "pneumonia",
      "derrame pleural",
      "pneumococo"
    ]
  },
  {
    "id": "huse2026-61",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "O Racismo Institucional em Saúde é um Determinante Social que afeta o processo saúde-doença e a qualidade da assistência prestada. A manifestação mais evidente do racismo institucional é:",
    "options": [
      "(A) A falta de médicos negros nas equipes de saúde.",
      "(B) O uso de um termo pejorativo por um profissional de saúde contra um paciente negro.",
      "(C) A exigência do preenchimento da variável \"raça/cor\" nas fichas de notificação.",
      "(D) O resultado de políticas, procedimentos ou práticas de instituições de saúde que resultam na desvantagem desproporcional e contínua de indivíduos de raça/cor negra.",
      "(E) A ausência de uma política de cotas raciais para acesso à Residência Médica."
    ],
    "correctAnswer": 3,
    "explanation": "O racismo institucional é o fracasso das instituições em oferecer serviço adequado por causa da cor ou etnia: manifesta-se em normas, práticas e rotinas que produzem desvantagem sistemática e contínua para a população negra, independentemente da intenção individual.",
    "commentary": "Falta de médicos negros (A): pode ser consequência do racismo estrutural, mas não é a definição.\n\nTermo pejorativo de um profissional (B): é racismo interpessoal.\n\nPreencher a variável raça/cor (C): é instrumento de combate ao racismo, pois permite medir as desigualdades.\n\nAusência de cotas na residência (E): é tema de política de ação afirmativa, não a manifestação central do racismo institucional.",
    "reference": "Ministério da Saúde — Política Nacional de Saúde Integral da População Negra (2009)",
    "tags": [
      "saúde coletiva",
      "racismo institucional",
      "determinantes sociais da saúde",
      "equidade"
    ]
  },
  {
    "id": "huse2026-62",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "A saúde é um direito de todos e dever do Estado, sendo garantida a participação da iniciativa privada no SUS. Sobre a participação complementar da iniciativa privada, de acordo com o Art. 199 da Constituição Federal e a Lei 8.080/90, assinale a alternativa correta:",
    "options": [
      "(A) A participação da iniciativa privada deve ser preferencialmente voltada para os serviços de média e alta complexidade, devido à sua maior capacidade de investimento.",
      "(B) A participação complementar é permitida quando as disponibilidades do SUS forem insuficientes para garantir a integralidade da assistência, devendo ser formalizada mediante contrato ou convênio.",
      "(C) A iniciativa privada tem prioridade na prestação de serviços de saúde, sendo a atuação do SUS meramente supletiva.",
      "(D) As entidades filantrópicas e sem fins lucrativos não precisam de critérios de preferência para firmar contratos, pois já cumprem um papel social.",
      "(E) É proibida a alocação de recursos públicos para o setor privado com fins lucrativos, mesmo em caráter emergencial e mediante contrato."
    ],
    "correctAnswer": 1,
    "explanation": "Pela Constituição (art. 199) e pela Lei 8.080/90 (art. 24), a iniciativa privada participa do SUS de forma complementar, quando a capacidade pública for insuficiente, por contrato ou convênio, com preferência para entidades filantrópicas e sem fins lucrativos.",
    "commentary": "Preferência por média e alta complexidade (A): não há essa regra.\n\nPrivado com prioridade e SUS supletivo (C): é o contrário.\n\nFilantrópicas sem critério de preferência (D): elas têm preferência garantida.\n\nProibição de recursos ao setor privado lucrativo (E): o que é vedado são auxílios ou subvenções a instituições privadas com fins lucrativos; a contratação de serviços é permitida.",
    "reference": "Constituição Federal (art. 199) / Lei 8.080/1990 (arts. 24 a 26)",
    "tags": [
      "saúde coletiva",
      "SUS",
      "participação complementar",
      "legislação do SUS"
    ]
  },
  {
    "id": "huse2026-63",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Sobre a composição dos Conselhos e Conferências de Saúde, o princípio da paridade assegura a representação dos diversos segmentos sociais. Qual a correta distribuição percentual de representação nesses colegiados, conforme a Lei 8.142/90?",
    "options": [
      "(A) 50% de usuários, 25% de gestores e 25% de trabalhadores de saúde.",
      "(B) 50% de usuários, 30% de trabalhadores de saúde e 20% de gestores.",
      "(C) 50% de usuários, 25% de trabalhadores de saúde, 12,5% de gestores e 12,5% de prestadores de serviços.",
      "(D) 40% de usuários, 30% de trabalhadores de saúde e 30% de gestores/prestadores de serviços.",
      "(E) 50% de usuários e os 50% restantes divididos entre trabalhadores, gestores e prestadores de serviços, respeitando a proporção mínima de 25% para os trabalhadores."
    ],
    "correctAnswer": 2,
    "explanation": "A Lei 8.142/90 exige paridade entre os usuários e o conjunto dos demais segmentos. A Resolução CNS 453/2012 detalha: 50% de usuários, 25% de trabalhadores de saúde e 25% de representantes do governo e de prestadores de serviços. A banca dividiu esses 25% em 12,5% de gestores e 12,5% de prestadores.",
    "commentary": "25% de gestores e 25% de trabalhadores (A): esquece os prestadores, que dividem os 25% com o governo.\n\n30% de trabalhadores e 20% de gestores (B) e 40% de usuários (D): sem base normativa.\n\nProporção mínima de 25% para trabalhadores (E): a resolução fixa 25%, não um mínimo.",
    "reference": "Lei 8.142/1990 / Resolução CNS 453/2012",
    "tags": [
      "saúde coletiva",
      "conselhos de saúde",
      "controle social",
      "paridade"
    ],
    "alert": "Atenção: nem a Lei 8.142/90 nem a Resolução CNS 453/2012 fixam a divisão 12,5% / 12,5% entre gestores e prestadores — a resolução diz apenas 25% para governo e prestadores, em conjunto. A banca manteve C, que é a alternativa mais próxima da norma."
  },
  {
    "id": "huse2026-64",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "A Atenção Primária à Saúde (APS) é definida por um conjunto de atributos essenciais e derivados, sendo a base do ordenamento do SUS. Dentre os atributos essenciais da APS definidos pela PNAB, o que se refere à construção de uma relação duradoura e de confiança entre a equipe de saúde e o indivíduo, acompanhando-o ao longo de sua vida, é a:",
    "options": [
      "(A) Primeiro Contato.",
      "(B) Integralidade.",
      "(C) Coordenação do Cuidado.",
      "(D) Longitudinalidade.",
      "(E) Competência Cultural."
    ],
    "correctAnswer": 3,
    "explanation": "Longitudinalidade é o acompanhamento do paciente ao longo do tempo pela mesma equipe, com vínculo e relação de confiança, independentemente da presença de doença. Com acesso de primeiro contato, integralidade e coordenação, compõe os atributos essenciais da APS (Starfield).",
    "commentary": "Primeiro contato (A): a APS como porta de entrada preferencial.\n\nIntegralidade (B): oferta de todos os serviços necessários ou encaminhamento.\n\nCoordenação do cuidado (C): integração dos cuidados recebidos em diferentes pontos da rede.\n\nCompetência cultural (E): atributo derivado.",
    "reference": "Starfield — Atenção Primária / Portaria GM/MS 2.436/2017 (PNAB)",
    "tags": [
      "saúde coletiva",
      "atenção primária",
      "longitudinalidade",
      "atributos da APS"
    ]
  },
  {
    "id": "huse2026-65",
    "topography": "15",
    "topic": "Estratégia Saúde da Família",
    "module": "Saúde Coletiva",
    "text": "A territorialização é um pressuposto fundamental da Estratégia Saúde da Família (ESF) e da APS. Em termos de planejamento e gestão, a territorialização significa:",
    "options": [
      "(A) Delimitar áreas geográficas restritas para que os profissionais de saúde possam se concentrar no atendimento clínico.",
      "(B) Concentrar os recursos financeiros nos territórios com maior número de habitantes, visando à otimização da escala de atendimento.",
      "(C) Reconhecer e analisar as características socioeconômicas, ambientais e epidemiológicas de uma área delimitada para orientar o planejamento local das ações de saúde.",
      "(D) Restringir o acesso dos usuários apenas à Unidade Básica de Saúde (UBS) de sua área de moradia, garantindo a exclusividade do atendimento.",
      "(E) Determinar que todas as ações de saúde sejam realizadas exclusivamente dentro da UBS, sem a necessidade de visitas domiciliares ou trabalho de campo."
    ],
    "correctAnswer": 2,
    "explanation": "Territorialização é conhecer o território adscrito — características socioeconômicas, ambientais, epidemiológicas, equipamentos sociais e riscos — para planejar ações de saúde de acordo com as necessidades locais.",
    "commentary": "Delimitar áreas para concentrar o atendimento clínico (A): reduz o conceito ao recorte geográfico.\n\nConcentrar recursos nos territórios mais populosos (B): contraria a equidade.\n\nRestringir o acesso à UBS de moradia (D): a adscrição organiza, mas não impede o acesso.\n\nAções só dentro da UBS (E): a ESF inclui visitas domiciliares e ações no território.",
    "reference": "Portaria GM/MS 2.436/2017 (PNAB) / Gondim & Monken — Territorialização em saúde",
    "tags": [
      "saúde coletiva",
      "territorialização",
      "estratégia saúde da família"
    ]
  },
  {
    "id": "huse2026-66",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "A escala A.P.G.A.R. Familiar é uma ferramenta rápida e de fácil aplicação utilizada para avaliação da funcionalidade familiar na APS. Os domínios avaliados por essa escala NÃO incluem:",
    "options": [
      "(A) Adesão (medida de quanto a família aceita as regras sociais).",
      "(B) Adaptação (medida de quanto a família utiliza recursos internos e externos em momentos de crise).",
      "(C) Companheirismo (medida de como a família compartilha responsabilidades e emoções).",
      "(D) Crescimento (medida de como a família apoia a autonomia e o amadurecimento de seus membros).",
      "(E) Afetividade (medida das relações de cuidado e afeto demonstradas na família)."
    ],
    "correctAnswer": 0,
    "explanation": "O APGAR familiar (Smilkstein) avalia cinco domínios: Adaptação, Participação (companheirismo), Crescimento (\"growth\"), Afeição e Resolução (\"resolve\", dedicação). \"Adesão a regras sociais\" não é um domínio.",
    "commentary": "Adaptação (B), companheirismo/participação (C), crescimento (D) e afetividade (E): são domínios do APGAR familiar.",
    "reference": "Smilkstein — Family APGAR (1978) / SBMFC — Abordagem familiar",
    "tags": [
      "medicina de família",
      "APGAR familiar",
      "abordagem familiar"
    ]
  },
  {
    "id": "huse2026-67",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "O Genograma é uma ferramenta essencial utilizada pela Medicina de Família e Comunidade (MFC) e pelas equipes de ESF. O principal objetivo da utilização do Genograma na prática clínica é:",
    "options": [
      "(A) Avaliar as relações sociais externas da família com a comunidade e os serviços de saúde.",
      "(B) Mapear os ciclos de vida familiar e identificar a etapa de desenvolvimento em que a família se encontra.",
      "(C) Representar graficamente a estrutura familiar e as relações interpessoais ao longo de pelo menos três gerações, identificando padrões de saúde/doença e hereditariedade.",
      "(D) Determinar a capacidade de adaptação da família a crises e eventos estressores (escala APGAR familiar).",
      "(E) Calcular o grau de risco social da família e o nível de vulnerabilidade econômica para fins de programas sociais."
    ],
    "correctAnswer": 2,
    "explanation": "O genograma representa graficamente a estrutura familiar em pelo menos três gerações, com os vínculos e padrões de relacionamento, doenças e eventos, ajudando a identificar repetições de padrões e riscos hereditários.",
    "commentary": "Relações externas com a comunidade e os serviços (A): é o ecomapa.\n\nCiclo de vida familiar (B): é outra ferramenta de abordagem familiar.\n\nAdaptação a crises (D): é o APGAR familiar.\n\nRisco social e vulnerabilidade econômica (E): escalas de risco familiar (Coelho-Savassi).",
    "reference": "SBMFC — Abordagem familiar / Gusso & Lopes — Tratado de Medicina de Família e Comunidade",
    "tags": [
      "medicina de família",
      "genograma",
      "abordagem familiar"
    ]
  },
  {
    "id": "huse2026-68",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "O cuidado centrado na pessoa e na família é um princípio que permeia a APS e a medicina de família e comunidade. Qual a principal diferença entre a abordagem do cuidado Centrado na Pessoa e a abordagem Centrada na Doença?",
    "options": [
      "(A) A abordagem centrada na doença considera o contexto epidemiológico, enquanto a centrada na pessoa foca apenas no indivíduo.",
      "(B) A abordagem centrada na pessoa prioriza o tratamento farmacológico; a outra, a intervenção cirúrgica.",
      "(C) A abordagem centrada na pessoa integra o contexto de vida (valores, crenças, cultura, família) e as prioridades do paciente no plano terapêutico, indo além dos sintomas e da fisiopatologia da doença.",
      "(D) A abordagem centrada na doença é utilizada apenas no nível terciário, e a centrada na pessoa, apenas na APS.",
      "(E) A abordagem centrada na pessoa é uma responsabilidade exclusiva do agente comunitário de saúde e a centrada na doença, exclusiva do médico."
    ],
    "correctAnswer": 2,
    "explanation": "O método clínico centrado na pessoa explora a doença e a experiência da pessoa com ela (sentimentos, ideias, funcionamento e expectativas), entende a pessoa como um todo (família, cultura, contexto) e busca um plano comum, com decisões compartilhadas.",
    "commentary": "Centrado na doença considera o contexto (A): é o contrário; o modelo biomédico foca na fisiopatologia.\n\nFarmacológico versus cirúrgico (B): os modelos não são definidos pelo tipo de tratamento.\n\nUso restrito a níveis de atenção (D) e a categorias profissionais (E): o cuidado centrado na pessoa vale em todos os níveis e para toda a equipe.",
    "reference": "Stewart et al. — Medicina Centrada na Pessoa / SBMFC",
    "tags": [
      "medicina de família",
      "método clínico centrado na pessoa",
      "atenção primária"
    ]
  },
  {
    "id": "huse2026-69",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Um pesquisador sergipano realizou um estudo em 2024 para determinar o número total de casos de Diabetes Mellitus tipo 2 em uma população adulta com 10 mil habitantes de um bairro de Aracaju. O resultado encontrado foi de 800 casos já existentes na data do estudo. Essa medida epidemiológica é um(a):",
    "options": [
      "(A) Risco relativo.",
      "(B) Razão de Chances (Odds Ratio).",
      "(C) Prevalência.",
      "(D) Incidência.",
      "(E) Taxa de Mortalidade."
    ],
    "correctAnswer": 2,
    "explanation": "Número de casos existentes (novos e antigos) em uma população em determinado momento é a prevalência pontual: 800 ÷ 10.000 = 8%.",
    "commentary": "Risco relativo (A) e odds ratio (B): medidas de associação, que comparam grupos.\n\nIncidência (D): só casos novos ao longo de um período, em população inicialmente sem a doença.\n\nMortalidade (E): óbitos, não casos.",
    "reference": "Medronho — Epidemiologia / Rouquayrol — Epidemiologia & Saúde",
    "tags": [
      "epidemiologia",
      "prevalência",
      "medidas de frequência"
    ]
  },
  {
    "id": "huse2026-70",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Um estudo foi realizado para investigar se o uso de adoçantes artificiais na juventude aumenta o risco de desenvolvimento de Doença Renal Crônica (DRC) na vida adulta. O pesquisador selecionou 300 pacientes que já tinham DRC (casos) e 300 indivíduos sem a doença (controles). Em seguida, investigou, retrospectivamente, o histórico de uso de adoçantes em ambos os grupos. O delineamento epidemiológico utilizado foi:",
    "options": [
      "(A) Ensaio Clínico Randomizado.",
      "(B) Estudo Ecológico.",
      "(C) Estudo de Coorte.",
      "(D) Estudo de Caso-Controle.",
      "(E) Estudo Transversal."
    ],
    "correctAnswer": 3,
    "explanation": "O estudo parte do desfecho (com DRC e sem DRC) e investiga retrospectivamente a exposição (adoçantes): estudo de caso-controle, cuja medida de associação é a odds ratio.",
    "commentary": "Ensaio clínico (A): o pesquisador alocaria a exposição.\n\nEcológico (B): a unidade de análise seria a população.\n\nCoorte (C): partiria da exposição e seguiria até o desfecho.\n\nTransversal (E): mediria exposição e desfecho no mesmo momento.",
    "reference": "Medronho — Epidemiologia / Fletcher — Epidemiologia Clínica",
    "tags": [
      "epidemiologia",
      "estudo caso-controle",
      "desenhos de estudo"
    ]
  },
  {
    "id": "huse2026-71",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Em um estudo de Coorte Prospectivo sobre a relação entre o tabagismo e o desenvolvimento de Infarto Agudo do Miocárdio (IAM), o Risco Relativo (RR) foi calculado como 3,4 (IC95%: 2,1 - 5,9). Qual a interpretação correta desse resultado?",
    "options": [
      "(A) O tabagismo protege contra o IAM, pois o RR é maior que 1.",
      "(B) A chance de um tabagista ter IAM é 3,5 vezes maior que a de um não tabagista.",
      "(C) O risco adicional de IAM atribuível ao tabagismo é de 3,5 vezes maior.",
      "(D) A razão de chances de ter IAM entre tabagistas é 3,5 vezes maior.",
      "(E) O risco de um tabagista desenvolver IAM é 3,5 vezes maior que o risco de um não tabagista, e a associação é estatisticamente significativa."
    ],
    "correctAnswer": 4,
    "explanation": "Na coorte, o RR é a razão entre os riscos de expostos e não expostos: RR de 3,4 significa risco de IAM 3,4 vezes maior entre tabagistas. Como o IC95% (2,1–5,9) não inclui 1, a associação é estatisticamente significativa.\n\nObservação: as alternativas falam em 3,5, provavelmente erro de digitação da banca.",
    "commentary": "Tabagismo protetor (A): RR > 1 indica fator de risco.\n\n\"Chance\" (B) e \"razão de chances\" (D): descrevem odds ratio, não risco relativo.\n\nRisco adicional atribuível (C): é a diferença de riscos, outra medida.",
    "reference": "Medronho — Epidemiologia / Fletcher — Epidemiologia Clínica",
    "tags": [
      "epidemiologia",
      "risco relativo",
      "intervalo de confiança",
      "estudo de coorte"
    ]
  },
  {
    "id": "huse2026-72",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "O Coeficiente de Mortalidade Infantil (CMI) é um dos indicadores mais sensíveis da qualidade de vida e desenvolvimento socioeconômico de uma população. O CMI é calculado pela razão entre:",
    "options": [
      "(A) Número de óbitos em menores de 5 anos X 1.000 dividido pela população total.",
      "(B) Número de óbitos em menores de 1 ano X 1.000 dividido pela população de crianças de 0 a 1 ano.",
      "(C) Número de óbitos em menores de 1 ano X 1.000 dividido pela população total.",
      "(D) Número de óbitos em menores de 1 ano X 1.000 dividido pelo número de nascidos vivos na área e período.",
      "(E) Número de óbitos fetais X 1.000 dividido pelo número de nascidos vivos."
    ],
    "correctAnswer": 3,
    "explanation": "Coeficiente de mortalidade infantil = óbitos de menores de 1 ano ÷ nascidos vivos no mesmo local e período × 1.000.",
    "commentary": "Óbitos < 5 anos (A): é a mortalidade na infância (e o denominador também seria nascidos vivos).\n\nPopulação de 0 a 1 ano (B) ou população total (C): o denominador correto são os nascidos vivos.\n\nÓbitos fetais (E): compõem a mortalidade perinatal/natimortalidade.",
    "reference": "RIPSA — Indicadores Básicos para a Saúde no Brasil (2008)",
    "tags": [
      "saúde coletiva",
      "mortalidade infantil",
      "indicadores de saúde"
    ]
  },
  {
    "id": "huse2026-73",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "A análise do Coeficiente de Mortalidade Infantil (CMI) geralmente é segmentada em Mortalidade Neonatal e Mortalidade Pós-neonatal. A Mortalidade Neonatal está intimamente associada aos seguintes fatores:",
    "options": [
      "(A) Condições sanitárias e qualidade da água.",
      "(B) Condições da assistência pré-natal, ao parto e ao recém-nascido.",
      "(C) Doenças infecciosas e desnutrição no primeiro ano de vida.",
      "(D) Violência e acidentes domésticos na segunda infância.",
      "(E) Apenas fatores socioeconômicos da família."
    ],
    "correctAnswer": 1,
    "explanation": "A mortalidade neonatal (0 a 27 dias) depende principalmente da qualidade da assistência ao pré-natal, ao parto e ao recém-nascido (prematuridade, asfixia, malformações, infecções perinatais). A pós-neonatal reflete mais as condições socioambientais.",
    "commentary": "Saneamento e água (A), infecções e desnutrição (C): determinantes da mortalidade pós-neonatal.\n\nViolência e acidentes na segunda infância (D): fora da faixa etária.\n\nApenas fatores socioeconômicos (E): influenciam, mas não explicam sozinhos a mortalidade neonatal.",
    "reference": "RIPSA — Indicadores Básicos para a Saúde no Brasil (2008) / Ministério da Saúde",
    "tags": [
      "saúde coletiva",
      "mortalidade neonatal",
      "assistência pré-natal"
    ]
  },
  {
    "id": "huse2026-74",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "Um novo teste rápido para detecção de Dengue está sendo avaliado. A Sensibilidade do teste é definida como:",
    "options": [
      "(A) A probabilidade de um indivíduo com resultado positivo ter, de fato, a doença (Valor Preditivo Positivo).",
      "(B) A probabilidade de um indivíduo com resultado negativo realmente não ter a doença (Valor Preditivo Negativo).",
      "(C) A probabilidade de o teste apresentar resultado positivo em indivíduos que realmente estão doentes (Verdadeiros Positivos).",
      "(D) A probabilidade de o teste apresentar resultado negativo em indivíduos que não estão doentes (Verdadeiros Negativos).",
      "(E) A capacidade do teste de distinguir corretamente entre doentes e não doentes (Acurácia)."
    ],
    "correctAnswer": 2,
    "explanation": "Sensibilidade é a probabilidade de o teste ser positivo entre os doentes: verdadeiros positivos ÷ (verdadeiros positivos + falsos negativos).",
    "commentary": "VPP (A) e VPN (B): dependem da prevalência e partem do resultado do teste.\n\nVerdadeiros negativos entre sadios (D): é a especificidade.\n\nDistinguir doentes e não doentes (E): é a acurácia.",
    "reference": "Fletcher — Epidemiologia Clínica",
    "tags": [
      "epidemiologia",
      "testes diagnósticos",
      "sensibilidade"
    ]
  },
  {
    "id": "huse2026-75",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Em um estudo, verificou-se que a incidência de pneumonia em crianças não vacinadas foi de 10%, e em crianças vacinadas foi de 2%. A medida de associação que representa o risco adicional de ocorrência da doença que pode ser atribuído à falta da vacina (exposição) é o(a):",
    "options": [
      "(A) Risco Relativo (RR).",
      "(B) Razão de Chances (OR).",
      "(C) Diferença de Risco (ou Risco Atribuível).",
      "(D) Prevalência.",
      "(E) Número Necessário para Tratar (NNT)."
    ],
    "correctAnswer": 2,
    "explanation": "O risco atribuível (diferença de riscos) é a incidência nos expostos menos a dos não expostos: 10% − 2% = 8%. Representa o excesso de risco devido à exposição (falta da vacina).",
    "commentary": "Risco relativo (A): razão (10 ÷ 2 = 5), não diferença.\n\nOdds ratio (B): razão de chances, típica do caso-controle.\n\nPrevalência (D): medida de frequência.\n\nNNT (E): inverso da redução absoluta do risco (1 ÷ 0,08 ≈ 12,5), não a medida pedida.",
    "reference": "Medronho — Epidemiologia / Fletcher — Epidemiologia Clínica",
    "tags": [
      "epidemiologia",
      "risco atribuível",
      "medidas de impacto"
    ]
  },
  {
    "id": "huse2026-76",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "A Vigilância em Saúde é um processo contínuo e sistemático de coleta, consolidação, análise e disseminação de dados sobre eventos relacionados à saúde. O objetivo final e primordial da Vigilância em Saúde é:",
    "options": [
      "(A) Apenas publicar relatórios epidemiológicos e anuários estatísticos.",
      "(B) Reunir dados para alimentar os sistemas de informação do Ministério da Saúde.",
      "(C) Recomendar e adotar medidas de promoção, prevenção e controle de doenças e agravos, orientando a intervenção da saúde pública.",
      "(D) Exclusivamente fiscalizar o cumprimento das normas sanitárias em estabelecimentos públicos e privados.",
      "(E) Treinar profissionais de saúde para o preenchimento correto das fichas de notificação."
    ],
    "correctAnswer": 2,
    "explanation": "A vigilância em saúde coleta e analisa dados para gerar \"informação para ação\": seu objetivo final é recomendar e adotar medidas de promoção, prevenção e controle de doenças e agravos.",
    "commentary": "Só publicar relatórios (A) e alimentar sistemas de informação (B): são meios, não o fim.\n\nApenas fiscalizar normas sanitárias (D): é parte da vigilância sanitária, não o objetivo geral.\n\nTreinar profissionais para notificar (E): atividade de apoio.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde (2024) / Portaria GM/MS 1.378/2013",
    "tags": [
      "saúde coletiva",
      "vigilância em saúde"
    ]
  },
  {
    "id": "huse2026-77",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "A Notificação Compulsória é um componente central da Vigilância Epidemiológica. Uma das seguintes condições é de Notificação Compulsória Imediata no nível municipal, exigindo ação rápida e prioritária do gestor:",
    "options": [
      "(A) Tuberculose (qualquer forma).",
      "(B) Violência autoprovocada.",
      "(C) Hanseníase.",
      "(D) Acidente de Trabalho Grave.",
      "(E) Sífilis Adquirida."
    ],
    "correctAnswer": 1,
    "explanation": "Pela lista nacional de notificação compulsória, a violência sexual e a tentativa de suicídio (violência autoprovocada) são de notificação imediata (até 24 horas) à Secretaria Municipal de Saúde, para garantir atendimento e proteção rápidos.",
    "commentary": "Tuberculose (A), hanseníase (C) e sífilis adquirida (E): notificação semanal.\n\nAcidente de trabalho grave (D): notificação semanal na lista nacional.",
    "reference": "Portaria de Consolidação GM/MS nº 4/2017 (Anexo 1 do Anexo V) e atualizações",
    "tags": [
      "saúde coletiva",
      "notificação compulsória",
      "violência autoprovocada",
      "vigilância epidemiológica"
    ]
  },
  {
    "id": "huse2026-78",
    "topography": "15",
    "module": "Saúde Coletiva",
    "text": "Os Determinantes Sociais da Saúde (DSS) são as condições sociais em que as pessoas vivem e trabalham, que influenciam sua saúde. Segundo o modelo de Dahlgren & Whitehead, os Determinantes Intermediários incluem:",
    "options": [
      "(A) Condições socioeconômicas, culturais e ambientais gerais.",
      "(B) Idade, sexo e fatores genéticos e biológicos.",
      "(C) Redes sociais e comunitárias, estilo de vida individual e condições de trabalho.",
      "(D) Políticas macroeconômicas e de distribuição de renda.",
      "(E) Apenas fatores ambientais como poluição do ar e da água."
    ],
    "correctAnswer": 2,
    "explanation": "No modelo de Dahlgren e Whitehead, as camadas vão do indivíduo ao macro: fatores individuais (idade, sexo, genética), estilo de vida, redes sociais e comunitárias, condições de vida e trabalho, e as condições socioeconômicas, culturais e ambientais gerais. As camadas intermediárias (estilo de vida, redes sociais e condições de vida e trabalho) são as citadas na alternativa C.",
    "commentary": "Condições gerais (A) e políticas macroeconômicas (D): camada mais externa (macrodeterminantes).\n\nIdade, sexo e genética (B): núcleo central, não modificável.\n\nApenas fatores ambientais (E): visão restrita.",
    "reference": "Comissão Nacional sobre Determinantes Sociais da Saúde (2008) / Dahlgren & Whitehead (1991)",
    "tags": [
      "saúde coletiva",
      "determinantes sociais da saúde",
      "modelo de Dahlgren e Whitehead"
    ]
  },
  {
    "id": "huse2026-79",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "A integração da Saúde Mental na APS é essencial para garantir a integralidade do cuidado. O mecanismo técnico-assistencial e pedagógico que permite aos profissionais do Centro de Atenção Psicossocial (CAPS) oferecerem apoio, supervisão e retaguarda às equipes da\n\nEstratégia Saúde da Família, com o objetivo de qualificar o manejo dos casos mais complexos no próprio território e evitar o referenciamento desnecessário, é denominado:",
    "options": [
      "(A) Referência e Contrarreferência.",
      "(B) Acolhimento com Classificação de Risco.",
      "(C) Suporte Matricial (Matriciamento).",
      "(D) Coordenação do Cuidado.",
      "(E) Internação Domiciliar."
    ],
    "correctAnswer": 2,
    "explanation": "O apoio matricial (matriciamento) é o arranjo em que uma equipe especializada (CAPS, eMulti) compartilha casos e saberes com as equipes da ESF, com discussões, consultas conjuntas e educação permanente, aumentando a resolutividade no território e evitando encaminhamentos desnecessários.",
    "commentary": "Referência e contrarreferência (A): fluxo de encaminhamento entre níveis, sem a dimensão pedagógica.\n\nAcolhimento com classificação de risco (B): organiza a demanda espontânea.\n\nCoordenação do cuidado (D): atributo da APS, não o mecanismo descrito.\n\nInternação domiciliar (E): modalidade de atenção domiciliar.",
    "reference": "Ministério da Saúde — Guia Prático de Matriciamento em Saúde Mental (2011)",
    "tags": [
      "saúde coletiva",
      "saúde mental",
      "apoio matricial",
      "atenção primária"
    ]
  },
  {
    "id": "huse2026-80",
    "topography": "10",
    "topic": "Dengue",
    "module": "Saúde Coletiva",
    "text": "Uma criança de 8 anos é atendida em uma Unidade Básica de Saúde (UBS) com quadro de febre há 3 dias, mialgia, dor retroorbital e rash cutâneo discreto. No exame físico, está hemodinamicamente estável, sem sinais de choque ou sangramento ativo. O médico da UBS realiza o teste do laço (prova do torniquete), que resulta positivo. De acordo com o manejo clínico da Dengue preconizado pelo Ministério da Saúde (MS), a correta classificação de risco e a conduta imediata na UBS para este paciente são:",
    "options": [
      "(A) Grupo A. Conduta: Observação por 24 horas na UBS e reavaliação.",
      "(B) Grupo B. Conduta: Orientação, hidratação oral supervisionada na UBS e reavaliação diária, solicitação de hemograma.",
      "(C) Grupo C. Conduta: Iniciar hidratação venosa imediata e encaminhar com urgência para internação hospitalar.",
      "(D) Grupo C. Conduta: Internação imediata em leito hospitalar para monitoramento intensivo, devido à presença de sinal de alarme.",
      "(E) Grupo D. Conduta: Choque grave. Iniciar expansão volêmica imediata com cristaloides e monitoramento contínuo em UTI."
    ],
    "correctAnswer": 1,
    "explanation": "Dengue sem sinais de alarme nem de choque, mas com prova do laço positiva (sangramento espontâneo de pele ou induzido): grupo B. Conduta: hemograma (hematócrito e plaquetas), hidratação oral supervisionada na unidade enquanto aguarda o resultado, e reavaliação.",
    "commentary": "Grupo A (A): seria sem prova do laço positiva, sem comorbidades nem risco social.\n\nGrupo C (C e D): exige sinal de alarme, que não há.\n\nGrupo D (E): choque, ausente.",
    "reference": "Ministério da Saúde — Dengue: Diagnóstico e Manejo Clínico (2024)",
    "tags": [
      "infectologia",
      "dengue",
      "classificação de risco"
    ]
  },
  {
    "id": "huse2026-81",
    "topography": "10",
    "topic": "Infecções sexualmente transmissíveis",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 28 anos refere o surgimento de úlceras dolorosas, de bordas irregulares, no grande lábio direito, após ter tido relação sexual há 7 dias. Ao exame, observam-se linfonodos inguinais aumentados e dolorosos com formação de bubão. Qual é o provável agente etiológico?",
    "options": [
      "(A) Treponema pallidum.",
      "(B) Herpes Simplex.",
      "(C) Haemophilus ducreyi.",
      "(D) Chlamydia trachomatis.",
      "(E) Klebsiella granulomatis."
    ],
    "correctAnswer": 2,
    "explanation": "Úlceras genitais dolorosas, de bordas irregulares e fundo sujo, poucos dias após a exposição, com linfonodos inguinais dolorosos que formam bubão: cancro mole (cancroide), causado pelo Haemophilus ducreyi.",
    "commentary": "Treponema pallidum (A): cancro duro, indolor, de bordas regulares e base limpa.\n\nHerpes (B): vesículas agrupadas que formam úlceras rasas, sem bubão.\n\nChlamydia trachomatis L1–L3 (D): linfogranuloma venéreo, com úlcera fugaz e bubão que fistuliza em múltiplos orifícios.\n\nKlebsiella granulomatis (E): donovanose, úlcera indolor vermelho-viva de evolução lenta.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "ginecologia",
      "úlceras genitais",
      "cancro mole",
      "IST"
    ]
  },
  {
    "id": "huse2026-82",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma mulher com 20 anos procura um ginecologista para orientação sobre o método anticoncepcional comportamental de Ogino-Knaus. Refere que a duração dos ciclos menstruais nos últimos seis meses foi: 31 dias/30 dias/28 dias/27 dias/31 dias /29 dias. O casal deve evitar relações sexuais durante o período fértil, portanto, o ginecologista deve orientar que o 1º e o último dia do período fértil são, respectivamente:",
    "options": [
      "(A) 9 e 19",
      "(B) 9 e 20",
      "(C) 13 e 16",
      "(D) 13 e 17",
      "(E) 13 e 18"
    ],
    "correctAnswer": 1,
    "explanation": "No método de Ogino-Knaus: o primeiro dia fértil = ciclo mais curto − 18 (27 − 18 = 9º dia); o último dia fértil = ciclo mais longo − 11 (31 − 11 = 20º dia). O período fértil vai do 9º ao 20º dia.",
    "commentary": "9 e 19 (A): o último dia usa o ciclo mais longo menos 11, que dá 20.\n\n13 e 16 (C), 13 e 17 (D) e 13 e 18 (E): não usam a fórmula do método.",
    "reference": "FEBRASGO — Manual de Anticoncepção / OMS — Planejamento familiar",
    "tags": [
      "ginecologia",
      "anticoncepção",
      "métodos comportamentais",
      "Ogino-Knaus"
    ]
  },
  {
    "id": "huse2026-83",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Em relação à drenagem dos órgãos genitais femininos, os vasos linfáticos que drenam o corpo do útero se dirigem para os linfonodos:",
    "options": [
      "(A) Para-aórticos.",
      "(B) Hipogástricos.",
      "(C) Obturadores.",
      "(D) Ilíacos externos.",
      "(E) Inguinais superficiais."
    ],
    "correctAnswer": 0,
    "explanation": "A drenagem linfática do útero acompanha seus vasos: o fundo e a porção superior do corpo drenam, pelos vasos ovarianos, para os linfonodos para-aórticos (lomboaórticos); o segmento inferior e o colo drenam para os ilíacos externos, internos (hipogástricos) e obturadores. A banca considerou os para-aórticos como destino do corpo.",
    "commentary": "Hipogástricos (B), obturadores (C) e ilíacos externos (D): drenam sobretudo o colo e o segmento inferior.\n\nInguinais superficiais (E): recebem a vulva e, pelo ligamento redondo, parte do fundo uterino.",
    "reference": "Netter — Atlas de Anatomia Humana / Berek & Novak — Tratado de Ginecologia",
    "tags": [
      "ginecologia",
      "anatomia",
      "drenagem linfática do útero"
    ]
  },
  {
    "id": "huse2026-84",
    "topography": "5.1",
    "topic": "Sangramento uterino anormal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, 36 anos, tabagista, com histórico de enxaqueca com aura, procura serviço de urgência por apresentar sangramento genital em grande quantidade há 5 dias. Ao exame especular observa-se sangramento exteriorizando-se pelo orifício externo do colo do útero. Realizado B-HCG que deu negativo. Foi realizado acesso venoso para reposição hipovolêmica com infusão de cristaloides e ácido tranexâmico venoso. Após estabilização do quadro, dentre as opções listadas abaixo, qual a melhor opção terapêutica para a paciente utilizar após a alta?",
    "options": [
      "(A) Etinilestradiol 30mcg + levonorgestrel 150mcg, um comprimido, 3 vezes ao dia, até parar o sangramento. Após um comprimido ao dia por 4 semanas.",
      "(B) Etinilestradiol 20mcg + levonorgestrel 150mcg, um comprimido, 3 vezes ao dia, até parar o sangramento. Após um comprimido ao dia por 4 semanas.",
      "(C) Implante de etonogestrel.",
      "(D) Noretisterona 5 a 15 mg/dia até parar o sangramento. Após 5 a 10 mg/dia durante 3 a 6 semanas.",
      "(E) Acetato de medroxiprogesterona 150mg, IM, a cada 12 semanas."
    ],
    "correctAnswer": 3,
    "explanation": "Paciente com enxaqueca com aura (e tabagista): estrogênios são contraindicados (categoria 4) pelo risco de AVC. Para controlar o sangramento uterino agudo após estabilização, usa-se progestagênio isolado em alta dose, como noretisterona 5–15 mg/dia até parar o sangramento, depois em dose de manutenção.",
    "commentary": "Anticoncepcional combinado em alta dose (A e B): contém etinilestradiol, contraindicado.\n\nImplante de etonogestrel (C): não controla o sangramento agudo e causa sangramento irregular.\n\nMedroxiprogesterona trimestral (E): efeito lento no sangramento agudo e padrão de sangramento imprevisível no início.",
    "reference": "FEBRASGO — Sangramento uterino anormal / ACOG — Committee Opinion 557 (2013)",
    "tags": [
      "ginecologia",
      "sangramento uterino agudo",
      "progestagênios",
      "enxaqueca com aura"
    ]
  },
  {
    "id": "huse2026-85",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Genitora leva a filha à consulta ginecológica, referindo preocupação, pois sua filha tem 14\n\nanos e ainda não teve a primeira menstruação. A ausência da primeira menstruação espontânea deve ser investigada nas situações listadas abaixo, exceto:",
    "options": [
      "(A) A menarca não ocorreu aos 13 anos de idade em meninas com caracteres sexuais secundários presentes.",
      "(B) A menarca não ocorreu cinco anos após o início do desenvolvimento das mamas, se isso se deu antes dos 10 anos de idade.",
      "(C) Meninas em que, aos 13 anos de idade, se verifique completa ausência de caracteres sexuais secundários.",
      "(D) Meninas com características sexuais secundárias presentes antes dos 15 anos, sem menstruar, porém, com dor pélvica cíclica.",
      "(E) Na presença de estigmas genéticos sugestivos, por exemplo, da síndrome de Turner."
    ],
    "correctAnswer": 0,
    "explanation": "A amenorreia primária deve ser investigada quando: não há menarca aos 15 anos com caracteres sexuais secundários presentes; não há caracteres sexuais aos 13 anos; não há menarca 3 anos após a telarca (ou 5 anos se a telarca foi antes dos 10 anos); há dor pélvica cíclica; ou há estigmas sindrômicos. A alternativa A (13 anos com caracteres presentes) não é critério.",
    "commentary": "Cinco anos após telarca antes dos 10 anos (B), ausência de caracteres aos 13 anos (C), dor pélvica cíclica (D) e estigmas genéticos (E): todas são indicações de investigação.",
    "reference": "FEBRASGO — Amenorreias / ASRM — Current evaluation of amenorrhea (2008)",
    "tags": [
      "ginecologia",
      "amenorreia primária",
      "puberdade"
    ]
  },
  {
    "id": "huse2026-86",
    "topography": "5.1",
    "topic": "Endometriose",
    "module": "Ginecologia e Obstetrícia",
    "text": "Com relação à etiopatogenia da endometriose, é correto afirmar, exceto:",
    "options": [
      "(A) Aproximadamente 90% das mulheres apresentam líquido livre na pelve na época menstrual, sugerindo que ocorra um certo grau de refluxo tubário.",
      "(B) Lesões de endometriose podem originar-se diretamente de tecidos normais através de um processo de diferenciação metaplásica.",
      "(C) Predisposição genética associada a alterações no ambiente poderiam iniciar a doença nas suas diversas formas.",
      "(D) Os implantes de endometriose ocorrem pela influência de um ambiente hormonal favorável e de fatores imunológicos que não eliminam essas células desse local impróprio.",
      "(E) Fatores inflamatórios e estresse oxidativo não influenciam no surgimento da endometriose."
    ],
    "correctAnswer": 4,
    "explanation": "A afirmativa incorreta é a E: inflamação e estresse oxidativo (citocinas, prostaglandinas, radicais livres, ferro do sangue menstrual) participam do surgimento e da manutenção dos implantes de endometriose.",
    "commentary": "Refluxo tubário em cerca de 90% (A), metaplasia celômica (B), predisposição genética com fatores ambientais (C) e ambiente hormonal e imunológico favorável (D): todas são teorias aceitas da etiopatogenia.",
    "reference": "ESHRE — Endometriosis Guideline (2022) / FEBRASGO",
    "tags": [
      "ginecologia",
      "endometriose",
      "etiopatogenia"
    ]
  },
  {
    "id": "huse2026-87",
    "topography": "5.1",
    "topic": "Mioma uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "De acordo com a European Society of Gynecological Endoscopy (ESGE), os miomas submucosos são classificados em:",
    "options": [
      "(A) > 50% intracavitário - G0",
      "(B) > 50% intracavitário - G1",
      "(C) > 50% intracavitário - G2",
      "(D) < 50% intracavitário - G0",
      "(E) Totalmente intracavitário - G1"
    ],
    "correctAnswer": 1,
    "explanation": "Classificação ESGE (Wamsteker) dos miomas submucosos: G0 — totalmente intracavitário (pediculado); G1 — mais de 50% na cavidade; G2 — menos de 50% na cavidade (maior componente intramural).",
    "commentary": "> 50% como G0 (A) ou G2 (C): G0 é totalmente intracavitário e G2 tem menos de 50% na cavidade.\n\n< 50% como G0 (D): é G2.\n\nTotalmente intracavitário como G1 (E): é G0.",
    "reference": "ESGE — Classificação de Wamsteker (1993) / FIGO — PALM-COEIN (2018)",
    "tags": [
      "ginecologia",
      "miomatose uterina",
      "mioma submucoso",
      "histeroscopia"
    ]
  },
  {
    "id": "huse2026-88",
    "topography": "5.1",
    "topic": "Câncer de ovário",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 63 anos, apresenta tumor em ambos os ovários, ausência de doença na superfície ovariana ou tubária ou no líquido ou lavado peritoneais. Qual o estadiamento do câncer de ovário da paciente?",
    "options": [
      "(A) IA",
      "(B) IB",
      "(C) IC1",
      "(D) IC2",
      "(E) IC3"
    ],
    "correctAnswer": 1,
    "explanation": "Câncer de ovário restrito aos dois ovários, com cápsulas íntegras, sem tumor na superfície e com lavado peritoneal negativo: estádio IB da FIGO.",
    "commentary": "IA (A): só um ovário.\n\nIC1 (C): ruptura cirúrgica da cápsula.\n\nIC2 (D): ruptura antes da cirurgia ou tumor na superfície.\n\nIC3 (E): células malignas na ascite ou no lavado.",
    "reference": "FIGO — Staging of Cancer of the Ovary, Fallopian Tube and Peritoneum (2014)",
    "tags": [
      "ginecologia oncológica",
      "câncer de ovário",
      "estadiamento FIGO"
    ]
  },
  {
    "id": "huse2026-89",
    "topography": "5.1",
    "topic": "Climatério e menopausa",
    "module": "Ginecologia e Obstetrícia",
    "text": "É contraindicação ao estrogênio oral na pós-menopausa, exceto:",
    "options": [
      "(A) Antecedente pessoal de infarto do miocárdio.",
      "(B) Histórico de câncer sensível ao estrogênio.",
      "(C) Antecedente familiar de primeiro grau de infarto do miocárdio.",
      "(D) Hepatite viral aguda atual.",
      "(E) Sangramento vaginal inexplicável."
    ],
    "correctAnswer": 2,
    "explanation": "São contraindicações à terapia estrogênica: câncer hormônio-dependente (mama, endométrio), sangramento vaginal não esclarecido, doença hepática ativa grave, tromboembolismo, doença cardiovascular ou cerebrovascular estabelecida e porfiria. História familiar de infarto não contraindica.",
    "commentary": "Infarto prévio pessoal (A), câncer sensível a estrogênio (B), hepatite aguda (D) e sangramento inexplicado (E): são contraindicações.",
    "reference": "FEBRASGO/SOBRAC — Consenso Brasileiro de Terapêutica Hormonal da Menopausa (2018) / NAMS (2022)",
    "tags": [
      "ginecologia",
      "terapia hormonal da menopausa",
      "contraindicações"
    ]
  },
  {
    "id": "huse2026-90",
    "topography": "4.2",
    "topic": "Incontinência urinária",
    "module": "Ginecologia e Obstetrícia",
    "text": "O trato urinário baixo feminino é inervado pelos três sistemas: o simpático, o parassimpático e o autônomo. Os nervos que representam cada um desses sistemas são, respectivamente:",
    "options": [
      "(A) Nervo hipogástrico; nervo pudendo; nervo pélvico.",
      "(B) Nervo pudendo; nervo hipogástrico; nervo pélvico.",
      "(C) Nervo pélvico; nervo pudendo; nervo hipogástrico.",
      "(D) Nervo hipogástrico; nervo pélvico; nervo pudendo.",
      "(E) Nervo pudendo; nervo pélvico; nervo hipogástrico."
    ],
    "correctAnswer": 3,
    "explanation": "Inervação do trato urinário inferior: simpático pelo nervo hipogástrico (T10–L2; relaxa o detrusor e contrai o colo vesical), parassimpático pelo nervo pélvico (S2–S4; contrai o detrusor) e somático pelo nervo pudendo (S2–S4; esfíncter uretral externo). O enunciado chama de \"autônomo\" o que é, na verdade, somático.",
    "commentary": "As alternativas A, B, C e E trocam os nervos: o hipogástrico é simpático, o pélvico é parassimpático e o pudendo é somático.",
    "reference": "Berek & Novak — Tratado de Ginecologia / FEBRASGO — Uroginecologia",
    "tags": [
      "uroginecologia",
      "fisiologia da micção",
      "inervação vesical"
    ]
  },
  {
    "id": "huse2026-91",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Em relação às modificações que ocorrem no organismo materno devido à gravidez, podemos afirmar, exceto:",
    "options": [
      "(A) A hipófise aumenta tanto de volume como de peso, e isso decorre da hipertrofia e hiperplasia da adenoipófise por estímulo dos estrógenos.",
      "(B) O hormônio estimulante da tireoide sofre diminuição pela presença da fração beta do hormônio gonadotrófico que apresenta semelhança molecular.",
      "(C) Observa-se aumento do volume da tireoide.",
      "(D) Após o primeiro trimestre, o paratormônio se eleva em resposta à diminuição de cálcio pelo aumento do volume plasmático e da taxa de filtração glomerular, além da transferência de cálcio materno para o feto.",
      "(E) Ocorre um aumento do hormônio de crescimento."
    ],
    "correctAnswer": 4,
    "explanation": "A afirmativa incorreta é a E: na gestação, o GH hipofisário materno diminui, suprimido pelo GH placentário (variante produzida pela placenta), que aumenta progressivamente.",
    "commentary": "Hipófise aumenta pela hiperplasia de lactotrofos (A): correta.\n\nTSH cai pelo efeito tireotrófico do hCG, semelhante ao TSH (B): correta, sobretudo no primeiro trimestre.\n\nAumento do volume da tireoide (C): correto (discreto).\n\nPTH elevado no fim da gestação (D): a banca considerou correta (classicamente se descreve hiperparatireoidismo fisiológico; estudos recentes mostram PTH normal ou baixo).",
    "reference": "Rezende — Obstetrícia / Zugaib — Obstetrícia",
    "tags": [
      "obstetrícia",
      "fisiologia da gestação",
      "adaptações maternas"
    ]
  },
  {
    "id": "huse2026-92",
    "topography": "5.2",
    "topic": "Diagnóstico de gravidez",
    "module": "Ginecologia e Obstetrícia",
    "text": "Em torno da sexta à oitava semana é visualizado o aumento da coloração violácea da mucosa vaginal. Esse sinal é chamado de:",
    "options": [
      "(A) Sinal de Hunter.",
      "(B) Sinal de Piskacek.",
      "(C) Sinal de Kluge.",
      "(D) Sinal de Haller.",
      "(E) Sinal de Osiander."
    ],
    "correctAnswer": 2,
    "explanation": "O sinal de Kluge é a coloração violácea da mucosa vaginal por congestão, em torno da 6ª–8ª semana. Na vulva e no meato, a mesma alteração recebe o nome de sinal de Jacquemier-Chadwick.",
    "commentary": "Hunter (A): aréola secundária (pigmentação ao redor da aréola).\n\nPiskacek (B): assimetria uterina pela implantação.\n\nHaller (D): rede venosa visível nas mamas.\n\nOsiander (E): pulsação da artéria vaginal nos fundos de saco.",
    "reference": "Rezende — Obstetrícia / Zugaib — Obstetrícia",
    "tags": [
      "obstetrícia",
      "diagnóstico de gravidez",
      "sinais de presunção"
    ]
  },
  {
    "id": "huse2026-93",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Em situações com risco de morte materna extremamente elevado, a gravidez é fortemente contraindicada. As condições listadas abaixo são contraindicações à gestação, exceto:",
    "options": [
      "(A) Síndrome de Eisenmenger.",
      "(B) Síndrome de Marfan com dilatação aórtica.",
      "(C) Miocardiopatia periparto.",
      "(D) Disfunção ventricular importante refratária a tratamento medicamentoso.",
      "(E) Fibrilação atrial crônica."
    ],
    "correctAnswer": 4,
    "explanation": "Situações em que a gravidez é contraindicada (OMS classe IV): hipertensão pulmonar de qualquer causa (inclusive Eisenmenger), disfunção ventricular grave (FEVE < 30% ou classe funcional III/IV), miocardiopatia periparto prévia com disfunção residual, estenose mitral ou aórtica grave e Marfan com aorta dilatada (> 45 mm). A fibrilação atrial crônica, isoladamente, não está nessa lista.",
    "commentary": "Eisenmenger (A), Marfan com aorta dilatada (B), miocardiopatia periparto (C) e disfunção ventricular importante (D): são classe IV da OMS.",
    "reference": "ESC — Cardiovascular Diseases during Pregnancy (2018) / SBC — Posicionamento sobre gravidez na cardiopata (2020)",
    "tags": [
      "obstetrícia",
      "cardiopatia na gestação",
      "classificação de risco da OMS"
    ]
  },
  {
    "id": "huse2026-94",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Na presença de positividade para anticorpos anti-Ro/SSA ou anti-La/SSB, há risco aumentado da seguinte condição:",
    "options": [
      "(A) Hipoplasia pulmonar.",
      "(B) Espinha bífida.",
      "(C) Bloqueio cardíaco congênito fetal.",
      "(D) Lesão renal bilateral.",
      "(E) Gastrosquise."
    ],
    "correctAnswer": 2,
    "explanation": "Os anticorpos anti-Ro/SSA e anti-La/SSB atravessam a placenta e lesam o sistema de condução do coração fetal, causando bloqueio atrioventricular congênito (cerca de 2%), além do lúpus neonatal cutâneo. Recomenda-se ecocardiograma fetal seriado entre 16 e 26 semanas.",
    "commentary": "Hipoplasia pulmonar (A): ligada a oligoâmnio grave.\n\nEspinha bífida (B): defeito do tubo neural (deficiência de folato).\n\nLesão renal bilateral (D) e gastrosquise (E): sem relação com esses anticorpos.",
    "reference": "FEBRASGO — Lúpus e gravidez / ACR — Reproductive Health Guideline (2020)",
    "tags": [
      "obstetrícia",
      "lúpus neonatal",
      "bloqueio atrioventricular congênito",
      "anticorpos anti-Ro"
    ]
  },
  {
    "id": "huse2026-95",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "O diagnóstico de pré-eclâmpsia ocorre com a PA ≥ 140 ou 90 mmHg aferida em duas ocasiões, com intervalo ≥ 4 horas, após a 20ª semana de gestação associada a relação proteinúria/creatininúria ≥ 0,3 ou ≥ 300 mg/24 horas ou ≥ 2+ em fita ou associada a disfunção de órgão-alvo. Assinale a alternativa que corresponde a uma disfunção de órgão-alvo presente no diagnóstico de pré-eclâmpsia:",
    "options": [
      "(A) Concentração de TGO ou TGP > 30UI/L.",
      "(B) Creatinina sérica > 0,9mg/dL.",
      "(C) Plaquetas < 160.000/mm³.",
      "(D) Descolamento prematuro de placenta.",
      "(E) Presença de brida amniótica."
    ],
    "correctAnswer": 3,
    "explanation": "Pelas definições da FEBRASGO/ISSHP, a pré-eclâmpsia pode ser diagnosticada sem proteinúria se houver disfunção de órgão-alvo: plaquetas < 150.000, creatinina > 1,0 mg/dL, transaminases > 2x o normal, edema pulmonar, sintomas neurológicos ou disfunção uteroplacentária — como restrição de crescimento fetal ou descolamento prematuro de placenta.",
    "commentary": "TGO/TGP > 30 (A): o corte é o dobro do limite superior (≥ 70 UI/L em muitos laboratórios).\n\nCreatinina > 0,9 (B): o corte é > 1,0 mg/dL.\n\nPlaquetas < 160.000 (C): o corte é < 150.000.\n\nBrida amniótica (E): não tem relação com pré-eclâmpsia.",
    "reference": "FEBRASGO — Pré-eclâmpsia (2023) / ISSHP (2021)",
    "tags": [
      "obstetrícia",
      "pré-eclâmpsia",
      "disfunção de órgão-alvo"
    ]
  },
  {
    "id": "huse2026-96",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "São contraindicações da tocólise, exceto:",
    "options": [
      "(A) Microcefalia.",
      "(B) Óbito fetal.",
      "(C) Sofrimento fetal agudo.",
      "(D) Eclâmpsia.",
      "(E) Infecção intra-amniótica."
    ],
    "correctAnswer": 0,
    "explanation": "Contraindicações à tocólise: óbito fetal, malformação incompatível com a vida, sofrimento fetal, corioamnionite, pré-eclâmpsia grave ou eclâmpsia, descolamento de placenta, sangramento importante e instabilidade materna. A microcefalia não é incompatível com a vida, por isso não contraindica a tocólise.",
    "commentary": "Óbito fetal (B), sofrimento fetal agudo (C), eclâmpsia (D) e infecção intra-amniótica (E): são contraindicações clássicas.",
    "reference": "FEBRASGO — Trabalho de parto prematuro / Ministério da Saúde — Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "obstetrícia",
      "trabalho de parto prematuro",
      "tocólise"
    ]
  },
  {
    "id": "huse2026-97",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "A anemia mais comum durante a gestação é:",
    "options": [
      "(A) Anemia falciforme.",
      "(B) Anemia ferropriva.",
      "(C) Anemia megaloblástica.",
      "(D) Anemia aplástica.",
      "(E) Anemia hemolítica."
    ],
    "correctAnswer": 1,
    "explanation": "A anemia ferropriva é a mais comum na gestação, pela maior demanda de ferro (expansão da massa eritrocitária e necessidades fetais). Por isso o Ministério da Saúde recomenda suplementação de 40 mg de ferro elementar por dia a todas as gestantes.",
    "commentary": "Falciforme (A), megaloblástica (C), aplástica (D) e hemolítica (E): ocorrem, mas são muito menos frequentes.",
    "reference": "Ministério da Saúde — Programa Nacional de Suplementação de Ferro (2022) / FEBRASGO",
    "tags": [
      "obstetrícia",
      "anemia ferropriva",
      "anemia na gestação"
    ]
  },
  {
    "id": "huse2026-98",
    "topography": "5.2",
    "topic": "Abortamento",
    "module": "Ginecologia e Obstetrícia",
    "text": "O diagnóstico da Síndrome Antifosfolípide (SAF) é estabelecido quando há presença de um ou mais critérios clínicos associados a um ou mais critérios laboratoriais. Qual alternativa que não corresponde a um critério clínico ou laboratorial de SAF?",
    "options": [
      "(A) Um ou mais óbitos de fetos morfologicamente normais, documentado por ultrassonografia ou exame macroscópico direto, com dez ou mais semanas de gestação.",
      "(B) Um ou mais partos prematuros com neonato morfologicamente normal até 34 semanas de gestação consequente à pré-eclâmpsia grave, eclâmpsia ou insuficiência placentária.",
      "(C) Dois ou mais abortamentos espontâneos inexplicados antes de dez semanas de gestação, excluídas causas anatômicas ou hormonais maternas e alterações genéticas no casal.",
      "(D) Anticoagulante lúpico presente no plasma em duas ou mais ocasiões com intervalo mínimo de 12 semanas.",
      "(E) Anticorpo anticardiolipina IgG e/ou IgM presente no soro ou no plasma em títulos moderados ou altos (> 40 GPL ou MPL, ou > percentil 99), em duas ou mais ocasiões, com intervalo mínimo de 12 semanas."
    ],
    "correctAnswer": 2,
    "explanation": "A alternativa C não é critério: pelos critérios de Sydney, são necessários três ou mais abortamentos espontâneos consecutivos antes de 10 semanas (não dois), excluídas outras causas.",
    "commentary": "Óbito fetal ≥ 10 semanas (A), parto prematuro < 34 semanas por pré-eclâmpsia grave ou insuficiência placentária (B), anticoagulante lúpico (D) e anticardiolipina em títulos moderados/altos (E), confirmados após 12 semanas: são critérios de Sydney.",
    "reference": "Critérios de Sydney para SAF (Miyakis et al., 2006) / FEBRASGO",
    "tags": [
      "obstetrícia",
      "síndrome antifosfolípide",
      "abortamento de repetição"
    ]
  },
  {
    "id": "huse2026-99",
    "topography": "5.2",
    "topic": "Placenta prévia",
    "module": "Ginecologia e Obstetrícia",
    "text": "São fatores de risco para placenta prévia, exceto:",
    "options": [
      "(A) Número de cesáreas prévias.",
      "(B) Multiparidade.",
      "(C) Idade materna avançada.",
      "(D) Gestações múltiplas.",
      "(E) Etilismo."
    ],
    "correctAnswer": 4,
    "explanation": "Fatores de risco para placenta prévia: cesáreas e cirurgias uterinas prévias, multiparidade, idade materna avançada, gestação múltipla, tabagismo, curetagens e reprodução assistida. O etilismo não é fator de risco reconhecido.",
    "commentary": "Cesáreas prévias (A), multiparidade (B), idade materna avançada (C) e gestação múltipla (D): são fatores de risco.",
    "reference": "FEBRASGO — Placenta prévia / Ministério da Saúde — Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "obstetrícia",
      "placenta prévia",
      "fatores de risco"
    ]
  },
  {
    "id": "huse2026-100",
    "topography": "5.2",
    "topic": "Puerpério",
    "module": "Ginecologia e Obstetrícia",
    "text": "Em relação às alterações comportamentais no puerpério, pode-se afirmar, exceto:",
    "options": [
      "(A) A depressão pós-parto está associada a maior risco de descontinuação da amamentação, conflitos familiares e negligência em relação às necessidades físicas e psíquicas da criança.",
      "(B) O transtorno bipolar é a doença psiquiátrica mais associada ao suicídio.",
      "(C) O fator de risco mais importante para psicose puerperal é uma história pessoal ou familiar de transtorno bipolar ou episódio psicótico.",
      "(D) A prevalência do transtorno do pânico no pós-natal é de 1,6%.",
      "(E) A clozapina pode ser usada durante a amamentação, sendo medicamento de primeira escolha para os casos de puérperas em tratamento de psicose que estejam amamentando."
    ],
    "correctAnswer": 4,
    "explanation": "A afirmativa incorreta é a E: a clozapina não é primeira escolha na lactação, pelo risco de agranulocitose e sedação no lactente; é reservada a psicoses refratárias. Na puérpera que amamenta, preferem-se antipsicóticos com mais dados de segurança, como a olanzapina e a quetiapina.",
    "commentary": "Depressão pós-parto prejudica amamentação e vínculo (A): correta.\n\nTranstorno bipolar com maior risco de suicídio (B): considerada correta pela banca (é o transtorno com uma das maiores taxas).\n\nHistória de bipolaridade ou psicose como maior fator de risco para psicose puerperal (C): correta.\n\nPrevalência de pânico pós-natal de cerca de 1,6% (D): considerada correta pela banca.",
    "reference": "FEBRASGO — Transtornos psiquiátricos no puerpério / LactMed",
    "tags": [
      "obstetrícia",
      "puerpério",
      "psicose puerperal",
      "psicofármacos na lactação"
    ]
  }
];
