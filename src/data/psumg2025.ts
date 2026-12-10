import { Question } from '../types';

// PSU-MG 2025 (Processo Seletivo Unificado de Minas Gerais) — 75 questões, 4 alternativas. Gabarito oficial.
export const PSUMG_2025_QUESTIONS: Question[] = [
  {
    "id": "psumg2025-1",
    "topography": "2.1",
    "topic": "Embolia pulmonar",
    "module": "Clínica Médica",
    "text": "Mulher de 52 anos encontrava-se internada para a realização de colecistectomia videolaparacoscópica. No 2º dia do pós operatório, apresentou dispneia, de início súbito e pré-síncope. Ao exame físico, PA 70/50mmHg, FC 134bpm, FR 32ipm e SpO₂ 86% (ar ambiente). A pele estava pálida e sudorética, e o tempo de enchimento capilar periférico era maior que 3 segundos. Após a ressuscitação volêmica com 1.000mL de solução cristaloide e administração de oxigênio pelo cateter nasal a 3L/min, os dados vitais eram PA 104/64mmHg, FC 118bpm, FR 20ipm e SpO₂ 94% (ar ambiente). A angioTC do tórax revelou falhas de enchimento nas artérias dos lobos inferiores de ambos os pulmões. A dosagem de troponina sérica resultou em 0,34ng/mL. O ecocardiograma revelou dilatação e hipocontratilidade do ventrículo direito. Assinale a alternativa que apresenta o tratamento imediato MAIS ADEQUADO:",
    "options": [
      "(A) Alteplase IV",
      "(B) Enoxaparina SC",
      "(C) Filtro de veia cava inferior",
      "(D) Trombectomia mecânica"
    ],
    "correctAnswer": 1,
    "explanation": "Tromboembolismo pulmonar no pós-operatório que chegou hipotenso (70/50 mmHg), mas recuperou a pressão (104/64 mmHg) apenas com 1 litro de cristaloide, e tem disfunção de VD ao ecocardiograma e troponina elevada: é TEP de risco intermediário-alto, não de alto risco (este exige hipotensão persistente ou necessidade de vasopressor). O tratamento imediato é anticoagulação parenteral (HBPM, como enoxaparina) com monitorização; trombólise fica como resgate se houver deterioração hemodinâmica — além disso, a cirurgia há 2 dias é contraindicação relativa a fibrinolítico.",
    "commentary": "Alteplase (A): reservada ao TEP de alto risco (instabilidade persistente) ou à piora sob anticoagulação.\n\nFiltro de veia cava (C): só quando há contraindicação absoluta à anticoagulação.\n\nTrombectomia mecânica (D): opção de resgate no alto risco quando a trombólise é contraindicada ou falha.",
    "reference": "ESC Guidelines on Acute Pulmonary Embolism, 2019",
    "tags": [
      "tromboembolismo pulmonar",
      "anticoagulação",
      "estratificação de risco"
    ]
  },
  {
    "id": "psumg2025-2",
    "topography": "3.1",
    "topic": "Diarreia crônica",
    "module": "Clínica Médica",
    "text": "Mulher de 52 anos encontrava-se internada para a realização de colecistectomia videolaparacoscópica. No 2º dia do pós operatório, apresentou dispneia, de início súbito e pré-síncope. Ao exame físico, PA 70/50mmHg, FC 134bpm, FR 32ipm e SpO₂ 86% (ar ambiente). A pele estava pálida e sudorética, e o tempo de enchimento capilar periférico era maior que 3 segundos. Após a ressuscitação volêmica com 1.000mL de solução cristaloide e administração de oxigênio pelo cateter nasal a 3L/min, os dados vitais eram PA 104/64mmHg, FC 118bpm, FR 20ipm e SpO₂ 94% (ar ambiente). A angioTC do tórax revelou falhas de enchimento nas artérias dos lobos inferiores de ambos os pulmões. A dosagem de troponina sérica resultou em 0,34ng/mL. O ecocardiograma revelou dilatação e hipocontratilidade do ventrículo direito. Cerca de oito meses depois, a paciente apresenta cinco episódios ao dia de evacuação com fezes líquidas, sem sangue, muco, pus ou restos alimentares. O sintoma iniciou logo após a alta hospitalar da internação para a cirurgia eletiva. As evacuações ocorrem predominantemente no período diurno, principalmente após as refeições. Nega emagrecimento. Desconhece comorbidades e nega uso de medicamentos. O estudo por endoscopia digestiva alta e colonoscopia não revelam anormalidades. EXAMES DE LABORATÓRIO: hemoglobina 15,2g/dL; leucócitos 6.300/mm³; proteína C reativa 3mg/L; antitransglutaminase tecidual IgA não reagente; IgA total 280mg/dL; anti-HIV não reagente; exame parasitológico de fezes: negativo. Assinale a alternativa que indica o tratamento MAIS ADEQUADO nesse caso:",
    "options": [
      "(A) Amitriptilina",
      "(B) Colestiramina",
      "(C) Duspatalina",
      "(D) Loperamida"
    ],
    "correctAnswer": 1,
    "explanation": "Diarreia aquosa crônica, pós-prandial, iniciada logo após colecistectomia, com endoscopias, exames inflamatórios e sorologias normais: diarreia por má absorção de ácidos biliares pós-colecistectomia. O tratamento é um sequestrador de ácidos biliares — colestiramina —, que também funciona como teste terapêutico.",
    "commentary": "Amitriptilina (A): pode ser usada na síndrome do intestino irritável com dor, não é o tratamento específico aqui.\n\nDuspatalina — mebeverina (C): antiespasmódico, sem ação na causa.\n\nLoperamida (D): é sintomática; não trata a diarreia colerética.",
    "reference": "British Society of Gastroenterology — Guidelines for the investigation of chronic diarrhoea in adults, 2018",
    "tags": [
      "diarreia crônica",
      "pós-colecistectomia",
      "ácidos biliares",
      "colestiramina"
    ]
  },
  {
    "id": "psumg2025-3",
    "topography": "1.1",
    "topic": "Cefaleias",
    "module": "Clínica Médica",
    "text": "Mulher de 42 anos anos informa ter migrânea, manifestando aura de hemiplegia. Relata que tem apresentado duas crises por semana de cefaleia intensa, com limitação das atividades de vida. É portadora de dismenorreia e hipertensão arterial sistêmica. Faz uso de ciproterona/etinilestradiol e losartana. Para o controle das crises de cefaleia, faz uso de anti-inflamatório não esteroidal. Ao exame físico, PA 152/94mmHg; FC 68bpm. Sem anormalidades outras. Assinale a alternativa ERRADA em relação à prevenção de acidente vascular encefálico nessa paciente:",
    "options": [
      "(A) Otimizar o controle pressórico da paciente",
      "(B) Prescrever tratamento para a profilaxia das crises de cefaleia",
      "(C) Prescrever sumaptriptano para tratamento das crises agudas",
      "(D) Suspender o uso de ciproterona/etinilestradiol"
    ],
    "correctAnswer": 2,
    "explanation": "Migrânea com aura hemiplégica aumenta o risco de AVC. Os triptanos são vasoconstritores e contraindicados na migrânea hemiplégica (e em doença cerebrovascular ou HAS não controlada). Por isso prescrever sumatriptano é a conduta ERRADA para prevenir AVC.",
    "commentary": "Otimizar a PA (A): a hipertensão não controlada soma risco; a medida é correta.\n\nProfilaxia das crises (B): com duas crises por semana e limitação funcional, há indicação de tratamento profilático.\n\nSuspender ciproterona/etinilestradiol (D): estrogênio é contraindicado (categoria 4) na migrânea com aura, pelo risco de AVC isquêmico.",
    "reference": "Sociedade Brasileira de Cefaleia — Consenso de tratamento profilático da migrânea, 2022; OMS — Critérios médicos de elegibilidade para contraceptivos",
    "tags": [
      "migrânea com aura",
      "enxaqueca hemiplégica",
      "triptanos",
      "prevenção de AVC"
    ]
  },
  {
    "id": "psumg2025-4",
    "topography": "9",
    "topic": "Anemia falciforme",
    "module": "Clínica Médica",
    "text": "Mulher de 25 anos vai ao Pronto Socorro queixando-se de dor torácica ventilatório-dependente no hemitórax direito e dor nos quatro membros há dois dias. No momento, apresenta dispneia aos mínimos esforços e piora das dores. É portadora de anemia falciforme SS, e a hemoglobina basal é 9,6g/dL. Iniciou o uso de hidroxiureia há duas semanas. Ao exame físico, PA 124/82mmHg, FC 122bpm, SpO₂ 88% (ar ambiente), FR 24ipm, TAx 38,4°C. O exame respiratório revela taquipneia e crepitações teleinspiratórias na base do hemitórax direito. EXAMES DE LABORATÓRIO: Hg 7,2g/dL; leucócitos 15.900/mm³; neutrófilos 13.430/mm³; proteína C reativa 45mg/L. RADIOGRAFIA DO TÓRAX:\n\nAssinale a alternativa que apresenta uma conduta INADEQUADA:",
    "options": [
      "(A) Prescrever ceftriaxona e azitromicina IV",
      "(B) Realizar transfusão de concentrado de hemácias",
      "(C) Solicitar angioTC do tórax",
      "(D) Suspender hidroxiureia"
    ],
    "correctAnswer": 3,
    "explanation": "Paciente com anemia falciforme, febre, dor torácica, hipoxemia (SpO₂ 88%) e consolidação nova em base direita: síndrome torácica aguda. A conduta inclui ceftriaxona e macrolídeo, oxigênio, analgesia, espirometria de incentivo e transfusão (simples, ou de troca nos graves) para Hb que caiu de 9,6 para 7,2 g/dL. A angioTC é razoável pela hipoxemia e pela possibilidade de TEP. Suspender a hidroxiureia é INADEQUADO: ela deve ser mantida (inclusive reduz novos episódios de STA), salvo citopenias importantes.",
    "commentary": "Ceftriaxona e azitromicina (A): cobrem pneumococo e atípicos, recomendado na STA.\n\nTransfusão de hemácias (B): indicada na STA com hipoxemia e queda da hemoglobina.\n\nAngioTC (C): pode ser solicitada para afastar TEP e avaliar extensão.",
    "reference": "Ministério da Saúde — Doença falciforme: condutas básicas para tratamento, 2012; ASH Guidelines for Sickle Cell Disease, 2020",
    "tags": [
      "anemia falciforme",
      "síndrome torácica aguda",
      "hidroxiureia"
    ],
    "image": "/images/psumg2025-4.webp"
  },
  {
    "id": "psumg2025-5",
    "topography": "4.1",
    "topic": "Doença renal crônica",
    "module": "Clínica Médica",
    "text": "Homem de 62 anos queixa-se de dispneia e dor torácica aos esforços e astenia por duas semanas. É portador de hipertensão arterial sistêmica e doença renal crônica (creatinina basal 2,9mg/dL; clearance de creatina 24mL/min/1,73 m²). EXAMES DE LABORATÓRIO: hemoglobina 6,4g/dL; VCM 75fL; HCM 25pg; CHCM 29g/dL; RDW 16,5%; leucócitos 6.500/mm³; neutrófilos 3.560/mm³; ferritina 20pmol/L; índice de saturação da transferrina 6%. Assinale a alternativa que apresenta uma conduta inicial INADEQUADA:",
    "options": [
      "(A) Prescrição de eritropoietina",
      "(B) Prescrição de sal férrico parenteral",
      "(C) Solicitação de endoscopia digestiva alta e colonoscopia",
      "(D) Transfusão de concentrado de hemácias"
    ],
    "correctAnswer": 0,
    "explanation": "Anemia grave (Hb 6,4 g/dL) e sintomática, microcítica, com ferritina e saturação de transferrina muito baixas: há deficiência absoluta de ferro, que precisa ser investigada (homem de 62 anos — endoscopia alta e colonoscopia) e tratada (ferro parenteral na DRC). Transfusão é razoável pela dor torácica e dispneia. A eritropoietina é inadequada como conduta inicial: só deve ser iniciada após repor o ferro e corrigir outras causas, pois não funciona sem estoque.",
    "commentary": "Ferro parenteral (B): é a reposição preferida na DRC avançada com deficiência absoluta.\n\nEDA e colonoscopia (C): obrigatórias para investigar perda digestiva oculta.\n\nTransfusão (D): justificada por anemia grave com sintomas de isquemia.",
    "reference": "KDIGO Clinical Practice Guideline for Anemia in CKD, 2012; SBN",
    "tags": [
      "anemia ferropriva",
      "doença renal crônica",
      "eritropoietina",
      "ferro parenteral"
    ]
  },
  {
    "id": "psumg2025-6",
    "topography": "6.1",
    "topic": "Gota",
    "module": "Clínica Médica",
    "text": "Homem de 55 anos queixa-se de dor, edema e calor na 1ª articulação metatarsofalangeana esquerda há dois dias. Nega febre ou dores em outras articulações. É portador de doença renal crônica (clearance de creatinina 18mL/min/1.73m²). Faz uso de furosemida, carbonato de cálcio e alopurinol há mais de um ano. Ao exame físico, PA 120/78mmHg, FC 84bpm, FR 16ipm. Apresenta vermelhidão, calor e limitação de movimento na 1ª articulação metatarsofalangeana esquerda, sem derrame articular significativo. EXAMES DE LABORATÓRIO: leucócitos 6.800/mm³; neutrófilos 3.560/mm³; proteína C reativa 16mg/L; ácido úrico 4,5mg/dL. Assinale a alternativa que apresenta a conduta MAIS ADEQUADA nesse caso:",
    "options": [
      "(A) Prescrever ibuprofeno",
      "(B) Prescrever prednisona",
      "(C) Realizar artrocentese diagnóstica",
      "(D) Suspender alopurinol"
    ],
    "correctAnswer": 1,
    "explanation": "Monoartrite aguda da 1ª MTF (podagra) em usuário de diurético e alopurinol: crise de gota (o urato pode estar normal na crise). Com DRC estágio 4 (clearance 18 mL/min), AINE é contraindicado e a colchicina exige muito cuidado; a melhor opção é corticoide oral (prednisona). O alopurinol não deve ser suspenso durante a crise.",
    "commentary": "Ibuprofeno (A): contraindicado na DRC avançada.\n\nArtrocentese (C): seria útil em dúvida diagnóstica ou suspeita de artrite séptica, mas a articulação não tem derrame significativo e o quadro é típico.\n\nSuspender alopurinol (D): a interrupção provoca flutuação do urato e piora as crises; mantém-se a dose.",
    "reference": "SBR — Recomendações para o diagnóstico e tratamento da gota, 2023; ACR Guideline for the Management of Gout, 2020",
    "tags": [
      "gota",
      "doença renal crônica",
      "corticoide"
    ]
  },
  {
    "id": "psumg2025-7",
    "topography": "3.2",
    "topic": "Síndrome hepatorrenal",
    "module": "Clínica Médica",
    "text": "Mulher de 56 anos vai ao Pronto Socorro queixando-se de mal estar e hiporexia há três dias. Nega outras queixas. É portadora de cirrose hepática por hepatite C crônica, Faz uso de furosemida, espironolactona e carvedilol. Ao exame físico, PA 104/64mmHg, FC 55bpm, Tax 36,2°C. O exame do abdome apresenta submacicez dos flancos, a palpação é indolor e revela normotensão. EXAMES DE LABORATÓRIO: leucócitos 6.780/mm³; creatinina 1,6mg/dL (valor basal 0,7mg/dL); ureia 54mg/dL; proteína C reativa 4mg/L. Assinale a alternativa que apresenta uma conduta inicial INADEQUADA:",
    "options": [
      "(A) Administração de albumina pela via IV",
      "(B) Prescrição de terlipressina pela via IV",
      "(C) Realização de paracentese diagnóstica",
      "(D) Suspensão do carvedilol"
    ],
    "correctAnswer": 1,
    "explanation": "Cirrótica com ascite e aumento da creatinina de 0,7 para 1,6 mg/dL (> 0,3 mg/dL e > 50%): lesão renal aguda na cirrose. A conduta inicial é suspender diuréticos e betabloqueador (hipotensão relativa), procurar infecção (paracentese diagnóstica para PBE) e expandir com albumina 1 g/kg por 2 dias. A terlipressina só é indicada se não houver resposta à albumina, configurando síndrome hepatorrenal — iniciá-la agora é INADEQUADO.",
    "commentary": "Albumina IV (A): é a expansão recomendada na LRA do cirrótico.\n\nParacentese diagnóstica (C): toda descompensação de cirrótico com ascite exige excluir PBE.\n\nSuspender carvedilol (D): com PA limítrofe e LRA, os betabloqueadores devem ser suspensos.",
    "reference": "Sociedade Brasileira de Hepatologia — Recomendações sobre lesão renal aguda na cirrose; EASL Guidelines on decompensated cirrhosis, 2018",
    "tags": [
      "cirrose",
      "lesão renal aguda",
      "síndrome hepatorrenal",
      "terlipressina"
    ]
  },
  {
    "id": "psumg2025-8",
    "topography": "2.2",
    "topic": "Arritmias",
    "module": "Clínica Médica",
    "text": "Homem de 61 anos queixa-se de dor torácica à esquerda em aperto ao subir morros e durante situações de estresse emocional, associada a dispneia. Relata melhora em até 5 minutos da interrupção do esforço físico. É obeso, tabagista e portador de asma brônquica. Ao exame físico, apresenta sibilos expiratórios difusamente à ausculta respiratória. Apresenta o seguinte traçado eletrocardiográfico:\n\nAssinale a alternativa que apresenta um achado auscultatório que pode ser encontrado ao exame físico deste paciente por causa da anormalidade observada no ECG:",
    "options": [
      "(A) Desdobramento constante e variável de B2",
      "(B) Desdobramento paradoxal de B2",
      "(C) Hiperfonese de B1",
      "(D) Hipofonese de B2"
    ],
    "correctAnswer": 1,
    "explanation": "O ECG mostra QRS alargado, com R alargada e entalhada em DI e aVL e complexos QS/rS profundos de V1 a V3: bloqueio de ramo esquerdo. O atraso na ativação do VE retarda o fechamento da valva aórtica, de modo que A2 ocorre após P2: desdobramento paradoxal de B2 (aumenta na expiração).",
    "commentary": "Desdobramento constante e variável (A): o desdobramento fixo é típico da CIA; o amplo e variável, do bloqueio de ramo direito.\n\nHiperfonese de B1 (C): estenose mitral, PR curto, estados hipercinéticos.\n\nHipofonese de B2 (D): estenose aórtica ou pulmonar calcificada.",
    "reference": "Diretriz da SBC sobre análise e emissão de laudos eletrocardiográficos, 2016; Porto CC. Semiologia Médica",
    "tags": [
      "bloqueio de ramo esquerdo",
      "desdobramento paradoxal",
      "eletrocardiograma",
      "semiologia cardiovascular"
    ],
    "image": "/images/psumg2025-8.webp"
  },
  {
    "id": "psumg2025-9",
    "topography": "2.2",
    "topic": "Doença arterial coronariana crônica",
    "module": "Clínica Médica",
    "text": "Homem de 61 anos queixa-se de dor torácica à esquerda em aperto ao subir morros e durante situações de estresse emocional, associada a dispneia. Relata melhora em até 5 minutos da interrupção do esforço físico. É obeso, tabagista e portador de asma brônquica. Ao exame físico, apresenta sibilos expiratórios difusamente à ausculta respiratória. Apresenta o seguinte traçado eletrocardiográfico:\n\nAssinale a alternativa que apresenta um teste inicial ADEQUADO para a propedêutica da dor torácica nesse paciente:",
    "options": [
      "(A) AngioTC de coronárias",
      "(B) Cineangiocoronariografia",
      "(C) Cintilografia de perfusão miocárdica com dipiridamol",
      "(D) Teste ergométrico"
    ],
    "correctAnswer": 0,
    "explanation": "Angina estável típica em homem de 61 anos com BRE: o teste ergométrico não é interpretável (BRE altera a repolarização), e a cintilografia com dipiridamol é contraindicada pela asma (broncoespasmo). A angiotomografia de coronárias é opção não invasiva adequada para essa probabilidade pré-teste.",
    "commentary": "Cineangiocoronariografia (B): é invasiva; indicada se alto risco ou angina refratária, não como teste inicial.\n\nCintilografia com dipiridamol (C): vasodilatadores (dipiridamol, adenosina) podem precipitar broncoespasmo em asmáticos.\n\nTeste ergométrico (D): o BRE impede a análise do segmento ST.",
    "reference": "Diretriz Brasileira de Doença Arterial Coronariana Crônica (SBC), 2014; ESC Guidelines for Chronic Coronary Syndromes, 2024",
    "tags": [
      "angina estável",
      "angiotomografia de coronárias",
      "doença arterial coronariana"
    ],
    "image": "/images/psumg2025-8.webp"
  },
  {
    "id": "psumg2025-10",
    "topography": "1.5",
    "topic": "Hipoparatireoidismo",
    "module": "Clínica Médica",
    "text": "Homem de 54 anos queixa-se de formigamento nas mãos e nos pés e fraqueza generalizada. Realizou tireoidectomia total há duas semanas por causa de bócio multinodular e faz uso de levotiroxina 150mcg ao dia. Ao exame físico, apresenta contratura carpal após 3 minutos de insuflação do manguito do esfigmomanômetro acima da pressão arterial sistólica. EXAMES DE LABORATÓRIO: cálcio total 7,3mg/dL; fósforo 5,4mg/dL; albumina 4,3g/dL. Assinale a alternativa que apresenta uma complicação precoce ou tardia que NÃO ocorre devido ao distúrbio metabólico mais provavelmente apresentado pelo paciente:",
    "options": [
      "(A) Insuficiência cardíaca",
      "(B) Laringoespasmo",
      "(C) Osteoporose",
      "(D) Síndrome rígido-acinética"
    ],
    "correctAnswer": 2,
    "explanation": "Hipocalcemia com hiperfosfatemia e sinal de Trousseau duas semanas após tireoidectomia total: hipoparatireoidismo pós-operatório. As complicações da hipocalcemia/hipoparatireoidismo incluem laringoespasmo, insuficiência cardíaca (cardiomiopatia hipocalcêmica), calcificações de núcleos da base com parkinsonismo (síndrome rígido-acinética). A osteoporose NÃO é consequência: no hipoparatireoidismo a remodelação óssea é baixa e a densidade mineral tende a aumentar.",
    "commentary": "Insuficiência cardíaca (A): a hipocalcemia pode causar cardiomiopatia reversível.\n\nLaringoespasmo (B): complicação aguda grave da tetania.\n\nSíndrome rígido-acinética (D): decorre de calcificação dos núcleos da base no hipoparatireoidismo crônico (síndrome de Fahr).",
    "reference": "SBEM — Hipoparatireoidismo; Second International Workshop on Hypoparathyroidism, 2022",
    "tags": [
      "hipoparatireoidismo",
      "hipocalcemia",
      "tireoidectomia"
    ]
  },
  {
    "id": "psumg2025-11",
    "topography": "2.1",
    "topic": "Derrame pleural",
    "module": "Clínica Médica",
    "text": "Mulher de 28 anos queixa-se de dispneia aos esforços há três semanas. Apresentou picos febris de até 37,9°C, sudorese profusa durante as noites e perda de 3kg neste período. Nega ortopneia, dispneia paroxística noturna ou edema periférico. A tomografia do tórax revelou derrame pleural moderado à esquerda e linfonodomegalias mediastinais; o parênquima pulmonar não apresenta anormalidades, a área cardíaca está preservada e não há derrame pericárdico ou alteração do pericárdico. Realizou-se toracocentese diagnóstica. EXAMES DE LABORATÓRIO: Material - sangue: LDH 168U/L; proteínas totais 7,2g/dL. Material líquido pleural: aspecto límpido. LDH 60U/L; proteínas totais 2,4g/dL; células 134/mm³; hemácias ausentes; células atípicas: ausentes. Dentre as seguintes alternativas, assinale aquela que apresenta o diagnóstico diferencial MAIS PROVÁVEL nesse caso:",
    "options": [
      "(A) Insuficiência cardíaca congestiva",
      "(B) Linfoma",
      "(C) Lupus eritematoso sistêmico",
      "(D) Tuberculose pleural"
    ],
    "correctAnswer": 1,
    "explanation": "Pelos critérios de Light o líquido é transudato (proteína pleural/sérica 0,33; LDH pleural/sérica 0,36; LDH < 2/3 do limite). Mulher jovem com febre, sudorese noturna, perda de peso e linfonodomegalias mediastinais, com derrame transudativo e sem causa cardíaca: o linfoma pode causar transudato por obstrução linfática ou venosa, além de exsudato e quilotórax. É o diagnóstico mais provável entre as opções.",
    "commentary": "Insuficiência cardíaca (A): não há ortopneia, edema ou cardiomegalia, e não explica as linfonodomegalias e sintomas B.\n\nLúpus (C): costuma dar exsudato, com serosite e outras manifestações.\n\nTuberculose pleural (D): é exsudato linfocítico com proteína alta e ADA elevada — o transudato praticamente a exclui.",
    "reference": "Light RW. Pleural Diseases, 6ª ed.; SBPT — Derrame pleural",
    "tags": [
      "derrame pleural",
      "critérios de Light",
      "linfoma"
    ]
  },
  {
    "id": "psumg2025-12",
    "topography": "3.2",
    "topic": "Hipertensão portal",
    "module": "Clínica Médica",
    "text": "Homem de 55 anos vai ao consultório com os resultados de exames. Interrompeu o etilismo há três meses; fazia o uso de 760g de álcool por semana. Nega internações ou doenças prévias conhecidas. Nega aumento de volume abdominal, sangramento digestivo ou episódios de confusão mental. ULTRASSONOGRAFIA DO ABDOME: fígado de dimensões reduzidas, superfície irregular e nodular, e parênquima com aumento difuso da ecogenicidade. A veia porta apresenta diâmetro aumentado. Esplenomegalia leve. Ausência de líquido livre na cavidade abdominal. EXAMES DE LABORATÓRIO: hemoglobina 13g/dL; leucócitos totais 4.100/mm³; plaquetas 152.000/mm³. ELASTOGRAFIA HEPÁTICA: medida da rigidez hepática pela elastografia transitória de 26 kPa. Assinale a alternativa CORRETA sobre o caso:",
    "options": [
      "(A) A medida da rigidez hepática deve ser repetida a cada dois anos, desde que o paciente não apresente descompensações no intervalo.",
      "(B) A prescrição de betabloqueadores não-seletivos está indicada para a prevenção de descompensação clínica.",
      "(C) Não há indicação para o rastreio endoscópico de varizes.",
      "(D) O resultado obtido revela cirrose hepática descompensada, com hipertensão portal clinicamente significativa."
    ],
    "correctAnswer": 1,
    "explanation": "Elastografia de 26 kPa (> 25 kPa) com sinais ultrassonográficos de hipertensão portal: doença hepática crônica avançada compensada com hipertensão portal clinicamente significativa (Baveno VII). Nesse grupo, betabloqueador não seletivo (carvedilol preferencialmente) é indicado para prevenir descompensação, dispensando a endoscopia de rastreio se o paciente usar BBNS.",
    "commentary": "Repetir a cada 2 anos (A): o seguimento é anual, e o paciente já tem indicação de tratamento.\n\nSem indicação de endoscopia (C): se o paciente não puder usar betabloqueador, a endoscopia deve ser feita para rastrear varizes.\n\nCirrose descompensada (D): não há ascite, sangramento nem encefalopatia — a cirrose é compensada.",
    "reference": "Baveno VII — Renewing consensus in portal hypertension, 2022",
    "tags": [
      "cirrose",
      "hipertensão portal",
      "elastografia",
      "carvedilol"
    ]
  },
  {
    "id": "psumg2025-13",
    "topography": "10",
    "topic": "HIV/AIDS",
    "module": "Clínica Médica",
    "text": "Assinale a alternativa que apresenta um contexto em que a terapia anti-retroviral NÃO deve ser iniciada em até sete dias do primodiagnóstico da infecção pelo HIV.",
    "options": [
      "(A) Paciente apresentando tuberculose pulmonar em início de tratamento específico",
      "(B) Paciente assintomático com contagem de CD4 > 500/mm³",
      "(C) Paciente com criptococose meningea em início de tratamento específico",
      "(D) Paciente portador de cirrose hepática por coinfecção com vírus da hepatite B"
    ],
    "correctAnswer": 2,
    "explanation": "Na meningite criptocócica, iniciar a terapia antirretroviral precocemente aumenta a mortalidade por síndrome inflamatória de reconstituição imune; o início é adiado para 4 a 6 semanas após o começo do antifúngico.",
    "commentary": "Tuberculose pulmonar (A): a TARV é iniciada em até 2 semanas (CD4 < 50) ou até 8 semanas; o atraso só se aplica à TB meníngea.\n\nAssintomático com CD4 > 500 (B): a TARV é recomendada para todos, idealmente em até 7 dias.\n\nCoinfecção com hepatite B (D): o esquema com tenofovir trata as duas infecções; deve ser iniciado logo.",
    "reference": "Ministério da Saúde — PCDT para Manejo da Infecção pelo HIV em Adultos, 2024",
    "tags": [
      "HIV",
      "terapia antirretroviral",
      "criptococose",
      "síndrome inflamatória de reconstituição imune"
    ]
  },
  {
    "id": "psumg2025-14",
    "topography": "1.1",
    "topic": "Demências",
    "module": "Clínica Médica",
    "text": "Homem de 89 anos é levado pelos familiares para consulta com a queixa de perda de memória, como dificuldade de concentração e esquecimento de alguns nomes de pessoas e de algumas palavras. Apresenta insônia, vários despertares noturnos, noctúria e sonolência diurna. O exame físico não apresenta anormalidades. O mini-exame do estado mental revela pontuação 21, considerada baixa para a escolaridade (ensino superior). EXAMES DE LABORATÓRIO: vitamina B12 387pg/mL; TSH 8,8mcUI/mL; T4 livre 1,3ng/dL; sorologia para Treponema pallidum IgG reagente; anti-HIV não reagente. Assinale, entre as abaixo, a conduta inicial INADEQUADA em relação ao manejo das queixas cognitivas nesse paciente:",
    "options": [
      "(A) Prescrever inibidor da colinesterase",
      "(B) Prescrever levotiroxina",
      "(C) Solicitar polissonografia",
      "(D) Solicitar punção lombar"
    ],
    "correctAnswer": 0,
    "explanation": "Idoso com queixa cognitiva leve, insônia com despertares, noctúria e sonolência diurna, TSH elevado com T4 livre normal e sorologia treponêmica positiva: antes de rotular demência, é preciso investigar causas potencialmente reversíveis — distúrbio do sono (apneia, polissonografia), hipotireoidismo subclínico e neurossífilis (punção lombar). Iniciar inibidor de colinesterase de imediato é inadequado como conduta inicial.",
    "commentary": "Levotiroxina (B): com TSH de 8,8 em queixa cognitiva, pode ser considerada (a banca a aceitou como conduta possível).\n\nPolissonografia (C): o quadro sugere apneia do sono, que prejudica a cognição.\n\nPunção lombar (D): sífilis com alteração cognitiva exige investigar neurossífilis.",
    "reference": "Academia Brasileira de Neurologia — Diagnóstico de demência na Doença de Alzheimer, 2022; Ministério da Saúde — PCDT IST, 2022",
    "tags": [
      "comprometimento cognitivo",
      "demência",
      "causas reversíveis",
      "neurossífilis"
    ],
    "alert": "Gabarito discutível: em idoso de 89 anos, TSH de 8,8 com T4 livre normal frequentemente não é tratado (os limites de TSH sobem com a idade), de modo que a alternativa B também poderia ser considerada inadequada. A banca marcou A."
  },
  {
    "id": "psumg2025-15",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Cirurgia",
    "text": "Mulher de 45 anos vai ao Pronto Socorro queixando-se de dor há 12h no andar superior do abdome, intensa, associada a náuseas e vômitos, piora após a alimentação. Desconhece comorbidades e nega uso de medicamentos ou drogas. Ao exame físico, PA 130/92mmHg, FC 128bpm, FR 22ipm, SpO₂ 98% (ar ambiente). A palpação do andar superior do abdome é dolorosa, e não há sinais de irritação peritoneal. EXAMES DE LABORATÓRIO: hemoglobina 16,7g/dL; leucócitos 13.450/mm³; neutrófilos 9.880/mm³; plaquetas 156.000/mm³; proteína C reativa 56mg/L; creatinina 1,5mg/dL; ureia 89mg/dL; amilase 590U/L; lipase 1340U/L. Assinale a alternativa que apresenta uma prescrição inicial INADEQUADA nesse caso:",
    "options": [
      "(A) Dieta oral suspensa",
      "(B) Meropenem IV",
      "(C) Morfina IV",
      "(D) Ressuscitação volêmica com solução cristaloide"
    ],
    "correctAnswer": 1,
    "explanation": "Dor epigástrica com vômitos, lipase acima de 3 vezes o normal: pancreatite aguda, com sinais de gravidade (hemoconcentração, ureia e creatinina elevadas). Conduta inicial: ressuscitação volêmica com cristaloide (Ringer lactato, de forma moderada e guiada), analgesia (opioide pode ser usado) e jejum inicial com realimentação precoce. Antibiótico profilático (como meropenem) não é indicado na pancreatite sem infecção documentada.",
    "commentary": "Dieta suspensa (A): aceitável no início, pela dor e vômitos, com retorno precoce assim que tolerado.\n\nMorfina IV (C): opioides são seguros e eficazes para a dor da pancreatite.\n\nCristaloide (D): é a base do tratamento.",
    "reference": "American College of Gastroenterology — Management of Acute Pancreatitis, 2024",
    "tags": [
      "pancreatite aguda",
      "antibiótico profilático",
      "hidratação"
    ]
  },
  {
    "id": "psumg2025-16",
    "topography": "3.4",
    "module": "Cirurgia",
    "text": "Paciente de 70 anos, do sexo feminino, comparece a consulta trazendo exame de tomografia computadorizada de abdome, feita no Pronto Atendimento devido a quadro de lombalgia, evidenciando nódulo hipervascular no colo do pâncreas de 1,9cm de diâmetro. Nega outros sintomas e diz estar sentindo-se muito bem, porém está muito apreensiva devido ao resultado do exame pela possibilidade de ser um câncer de pancreas. Dentre as opções abaixo, em relação á conduta frente está situação, assinale a alternativa CORRETA:",
    "options": [
      "(A) Indicar a enucleação do nódulo.",
      "(B) Indicar a realização de ecoendoscopia com punção/biópsia do nódulo.",
      "(C) Indicar a realização de pancreatectomia central com preservação do baço.",
      "(D) Tranquilizar a paciente e acompanhá-la com exames de imagem em seis meses."
    ],
    "correctAnswer": 1,
    "explanation": "Nódulo pancreático sólido hipervascular de 1,9 cm, achado incidental em paciente assintomática: sugere tumor neuroendócrino não funcionante (diferencial com metástase de carcinoma renal e baço acessório). O próximo passo é ecoendoscopia com punção/biópsia para confirmar o tipo e o grau (Ki-67), o que orienta vigilância ou ressecção.",
    "commentary": "Enucleação (A) e pancreatectomia central (C): só após diagnóstico e estratificação; tumores < 2 cm de baixo grau podem até ser vigiados.\n\nTranquilizar e repetir imagem (D): sem diagnóstico histológico, não se pode afirmar que é benigno.",
    "reference": "ENETS Guidance Paper for Non-functioning Pancreatic NET, 2023; GETNE",
    "tags": [
      "tumor neuroendócrino de pâncreas",
      "ecoendoscopia",
      "incidentaloma pancreático"
    ]
  },
  {
    "id": "psumg2025-17",
    "topography": "14",
    "topic": "Sepse e choque séptico",
    "module": "Cirurgia",
    "text": "Paciente de 72 anos, sexo masculino, submetido a gastrectomia total há cinco dias, inicia quadro de agitação e confusão mental, taquipneia (30irpm), drenagem de secreção de mau cheiro pela ferida operatória, alteração aguda de 5 pontos no escore SOFA (Sequential Sepsis related Organ Failure Assessment), necessitando de vasopressores para manutenção da pressão arterial média maior ou igual a 65mmHg e dosagem de lactato de 7mmol/litro, mesmo após reposição volêmica adequada. Considerando os dados descritos acima, o diagnóstico MAIS PRECISO para o quadro apresentado por este paciente é:",
    "options": [
      "(A) Choque séptico",
      "(B) Resposta orgânica ao trauma exacerbado",
      "(C) Sepse",
      "(D) Síndrome da Resposta Inflamatória Sistêmica"
    ],
    "correctAnswer": 0,
    "explanation": "Infecção de sítio cirúrgico com disfunção orgânica (SOFA +5) que exige vasopressor para PAM ≥ 65 mmHg e lactato > 2 mmol/L apesar de reposição volêmica adequada: choque séptico pela definição Sepsis-3.",
    "commentary": "Resposta orgânica ao trauma (B): é a resposta fisiológica à cirurgia, sem disfunção orgânica grave.\n\nSepse (C): está correta, mas o diagnóstico mais preciso é choque séptico, subconjunto da sepse com vasopressor e lactato elevado.\n\nSIRS (D): conceito antigo e inespecífico, abandonado na definição de sepse.",
    "reference": "Singer M et al. Sepsis-3, JAMA 2016; Surviving Sepsis Campaign 2021",
    "tags": [
      "choque séptico",
      "Sepsis-3",
      "infecção de sítio cirúrgico"
    ]
  },
  {
    "id": "psumg2025-18",
    "topography": "16",
    "module": "Cirurgia",
    "text": "PCF, 58 anos, sexo feminino, engenheira, relata empachamento pós-prandial desde há cerca de um mês, que foi se intensificando a ponto de conseguir ingerir somente uma quantidade muito pequena de alimentos. Apresentou emagrecimento de cerca de 5kg com a moléstia atual. Ao exame físico, foi palpada massa no epigástrio e quadrante superior esquerdo. Realizou tomografia de abdome, onde foi vista tumoração sólida retroperitoneal de formato ovóide, com cerca de 18cm de diâmetro, heterogênea, com aspecto sugestivo de conter gordura macroscópica em seu interior, comprimindo e desviando o estômago cranialmente e anteriormente, e deslocando o cólon transverso caudalmente e o rim, anteriormente. Não há evidências radiológicas de invasão local ou metástase à distância. EM relação a este caso, assinale a alternativa ERRADA:",
    "options": [
      "(A) A laparotomia mediana é uma boa via de acesso cirúrgico para a resolução desse caso.",
      "(B) A maioria das tumorações primárias de retroperitônio é benigna.",
      "(C) Não se deve recomendar biópsia percutânea da lesão para diagnóstico diferencial.",
      "(D) O melhor tratamento para essa lesão é a excisão cirúrgica completa."
    ],
    "correctAnswer": 1,
    "explanation": "Massa retroperitoneal volumosa (18 cm), heterogênea, com gordura macroscópica: a principal hipótese é lipossarcoma bem diferenciado. A maioria dos tumores primários de retroperitônio é maligna (cerca de 70–80%, principalmente sarcomas); por isso a afirmação B está ERRADA.",
    "commentary": "Laparotomia mediana (A): é via adequada para ressecção de grandes massas retroperitoneais.\n\nBiópsia percutânea (C): quando a imagem já é característica de lipossarcoma e a ressecção é planejada, a biópsia pode ser dispensada (há risco de disseminação no trajeto) — a banca considerou a afirmação correta.\n\nExcisão completa (D): é o tratamento de escolha, em bloco com margens.",
    "reference": "Trans-Atlantic RPS Working Group — Management of primary retroperitoneal sarcoma, 2015/2021",
    "tags": [
      "sarcoma retroperitoneal",
      "lipossarcoma",
      "tumor retroperitoneal"
    ],
    "alert": "Comentário: as diretrizes de sarcoma (TARPSWG) recomendam biópsia percutânea por agulha grossa antes do tratamento na maioria dos casos. A afirmação C, de que não se deve biopsiar, é discutível, mas a banca considerou B a errada."
  },
  {
    "id": "psumg2025-19",
    "topography": "4.1",
    "topic": "Distúrbios hidroeletrolíticos",
    "module": "Clínica Médica",
    "text": "A hipocalemia é um distúrbio hidroeletrolítico comum e potencialmente fatal quando grave. Um número significativo de pacientes candidatos à cirurgia apresenta essa condição clínica e o diagnóstico e a conduta apropriada são fundamentais para a boa evolução clínica do paciente. Em relação aos pacientes com hipocalemia é CORRETO afirmar:",
    "options": [
      "(A) A correção intravenosa da hipocalemia deve ser feita geralmente com uma taxa de 40-60 mmol/hora.",
      "(B) A hipermagnesemia crônica é responsável por cerca de 40% dos casos de hipocalemia refratária ao tratamento.",
      "(C) A hipocalemia causa infradesnivelamento do segmento ST, depressão da onda T e o aparecimento da onda U.",
      "(D) Dosagem de potássio urinário < 20mEq/L sugere etiologia renal como causa da hipocalemia."
    ],
    "correctAnswer": 2,
    "explanation": "No ECG, a hipocalemia provoca infradesnivelamento do segmento ST, achatamento ou inversão da onda T, onda U proeminente e prolongamento do intervalo QU.",
    "commentary": "40–60 mmol/h (A): a velocidade usual é até 10–20 mmol/h em veia periférica; taxas maiores só com monitorização em veia central em casos graves.\n\nHipermagnesemia (B): a causa de hipocalemia refratária é a HIPOmagnesemia.\n\nK⁺ urinário < 20 mEq/L (D): indica perda extrarrenal (gastrointestinal); valores altos sugerem perda renal.",
    "reference": "Sabiston Textbook of Surgery, 21ª ed.; KDIGO Controversies on Potassium, 2020",
    "tags": [
      "hipocalemia",
      "eletrocardiograma",
      "distúrbios hidroeletrolíticos"
    ]
  },
  {
    "id": "psumg2025-20",
    "topography": "16",
    "module": "Cirurgia",
    "text": "A resposta orgânica ao trauma, também conhecida como REMIT (Resposta Endocrino, Metabólica e Imunológica ao Trauma), é um conjunto de reações que o organismo desenvolve para manter a homeostasia. Na fase inicial da REMIT ocorrem várias alterações metabólicas e imunológicas e, portanto, é CORRETO afirmar:",
    "options": [
      "(A) A excreção de potássio na urina está reduzida devido à liberação aumentada de aldosterona.",
      "(B) A liberação do hormônio do crescimento está aumentada.",
      "(C) O lactato produzido perifericamente é convertido em glicose devido ao processo de glicogênese.",
      "(D) Observa-se aumento da síntese da albumina."
    ],
    "correctAnswer": 1,
    "explanation": "Na resposta endócrino-metabólica ao trauma aumentam os hormônios contrarreguladores: cortisol, catecolaminas, glucagon, ADH, aldosterona e hormônio do crescimento.",
    "commentary": "Excreção de potássio reduzida (A): a aldosterona retém sódio e aumenta a excreção de potássio; somada à lise tecidual, a caliúria aumenta.\n\nLactato convertido em glicose por glicogênese (C): o processo é gliconeogênese (ciclo de Cori), não glicogênese.\n\nSíntese de albumina aumentada (D): o fígado prioriza proteínas de fase aguda (PCR, fibrinogênio) e reduz a albumina.",
    "reference": "Sabiston Textbook of Surgery, 21ª ed. — Resposta metabólica ao trauma",
    "tags": [
      "resposta metabólica ao trauma",
      "hormônio do crescimento",
      "fisiologia cirúrgica"
    ]
  },
  {
    "id": "psumg2025-21",
    "topography": "4.1",
    "topic": "Distúrbios ácido-base",
    "module": "Cirurgia",
    "text": "Paciente de 67 anos, sexo masculino, foi submetido a colectomia parcial há cinco dias. Iniciou distensão abdominal importante, taquicardia, taquipneia, hipotensão arterial e sonolência. Gasometria arterial e ionograma apresentou pH 7,18; PaCO₂ 36 mmHg; PaO₂ 70 mmHg; HCO₃⁻ 13 mEq/L; BE 12 mEq/l; Na 135 mEq/L; K 2,8 mEq/L; Cl 97 mEq/L. Qual o distúrbio ácido-base apresentado pelo paciente?",
    "options": [
      "(A) Acidose metabólica com anion gap aumentado",
      "(B) Acidose metabólica com ânion gap normal",
      "(C) Acidose mista com anion gap aumentado",
      "(D) Acidose mista com ânion gap normal"
    ],
    "correctAnswer": 2,
    "explanation": "pH 7,18 e HCO₃⁻ 13 mEq/L: acidose metabólica. PaCO₂ esperada pela fórmula de Winter = 1,5 × 13 + 8 ± 2 = 25,5–29,5 mmHg; a PaCO₂ medida é 36 mmHg, acima do esperado — há também acidose respiratória (acidose mista). Ânion gap = 135 − (97 + 13) = 25 mEq/L: aumentado (sugere acidose lática por choque/isquemia).",
    "commentary": "Acidose metabólica isolada (A e B): a compensação respiratória é insuficiente, o que caracteriza distúrbio misto.\n\nÂnion gap normal (B e D): o AG calculado é 25 mEq/L.",
    "reference": "Berend K et al. Physiological approach to assessment of acid-base disturbances. NEJM 2014",
    "tags": [
      "distúrbio ácido-base",
      "ânion gap",
      "fórmula de Winter",
      "acidose mista"
    ]
  },
  {
    "id": "psumg2025-22",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "DBD, 17 anos, sexo masculino, estudante, apresentou quadro de dor periumbilical, acompanhada de inapetência e náusea, ontem. Hoje apresenta dor abdominal localizada no quadrante inferior direito do abdome, com temperatura axilar de 37,8°C, sem defesa abdominal, com relato de dor à palpação profunda, mas sem dor à descompressão abdominal. A hiperextensão da coxa direita provoca dor lombar à direita e em fossa ilíaca direita. Exames laboratoriais mostraram 12.050 leucócitos/mm³ com 6% de bastonetes. Assinale qual das alternativas abaixo está ERRADA:",
    "options": [
      "(A) A tomografia de abdome sem contraste é o melhor exame para diagnóstico diferencial neste caso.",
      "(B) É improvável que a radiografia simples de abdome traga elementos diagnósticos decisivos.",
      "(C) O quadro clínico sugere apendicite aguda, embora não seja a apresentação clássica.",
      "(D) Os achados de laboratorio sugerem um quadro infeccioso agudo."
    ],
    "correctAnswer": 0,
    "explanation": "Dor periumbilical migrando para a FID, anorexia, febre baixa, sinal do psoas positivo e leucocitose com desvio: apendicite aguda, possivelmente retrocecal (sem descompressão dolorosa). Se a imagem for necessária, prefere-se ultrassonografia (sobretudo em jovem) ou tomografia COM contraste; a afirmação de que a TC sem contraste é o melhor exame está ERRADA.",
    "commentary": "Radiografia simples (B): raramente é decisiva na apendicite.\n\nApresentação não clássica (C): a ausência de peritonite localizada e o sinal do psoas sugerem apêndice retrocecal.\n\nLaboratório infeccioso (D): leucocitose com desvio indica processo infeccioso agudo.",
    "reference": "WSES Jerusalem Guidelines for Acute Appendicitis, 2020",
    "tags": [
      "apendicite aguda",
      "sinal do psoas",
      "tomografia"
    ]
  },
  {
    "id": "psumg2025-23",
    "topography": "3.3",
    "topic": "Colecistite aguda",
    "module": "Cirurgia",
    "text": "Sobre a dissecção cirúrgica durante a colecistectomia videolaparoscópica nas colecistites agudas, é CORRETO afirmar:",
    "options": [
      "(A) A causa mais comum de lesão de ducto biliar é a presença de variações congênitas da anatomia da região do pedículo biliar.",
      "(B) As lesões vasculares e ductais mais graves ocorrem após a conversão de colecistectomia laparoscópica para colecistectomia aberta.",
      "(C) Ducto biliar aberrante anterior esquerdo é um achado de identificação difícil e frequentemente responsável por lesões intraoperatórias.",
      "(D) O triângulo hepatocístico é uma referência essencial na interpretação da anatomia correta, e é formado pelo ducto cístico inferiormente, pela superfície do fígado superiormente e pelo ducto hepático comum lateralmente."
    ],
    "correctAnswer": 1,
    "explanation": "Na colecistite aguda, quando a dissecção laparoscópica é difícil e se converte para cirurgia aberta, o cenário costuma ser de inflamação intensa e anatomia distorcida — situação em que ocorrem as lesões ductais e vasculares mais graves. A banca considerou essa afirmação correta.",
    "commentary": "Variações anatômicas (A): a causa mais comum de lesão biliar é erro de interpretação da anatomia (confundir o colédoco com o cístico), não a variação congênita em si.\n\nDucto aberrante anterior esquerdo (C): o ducto aberrante mais relacionado a lesões é o setorial posterior direito (ducto de Luschka/aberrante direito).\n\nTriângulo hepatocístico (D): é limitado pelo ducto cístico (inferior), borda do fígado (superior) e ducto hepático comum (medial), e não lateral.",
    "reference": "SAGES Safe Cholecystectomy Program; Tokyo Guidelines 2018 — Bail-out procedures",
    "tags": [
      "colecistectomia",
      "lesão de via biliar",
      "colecistite aguda"
    ],
    "alert": "Gabarito discutível: a conversão costuma ser consequência das dificuldades que levam à lesão, não sua causa; a afirmação B é imprecisa, mas foi a escolhida pela banca."
  },
  {
    "id": "psumg2025-24",
    "topography": "3.3",
    "topic": "Colelitíase",
    "module": "Cirurgia",
    "text": "Mulher, 37 anos, sem comorbidades, realizou ultrassonografia abdominal para avaliação de dor pélvica bem localizada e mal caracterizada. O exame revelou cisto ovariano de médio tamanho, sem sinais de complicação/gravidade e colecistolitíase (cálculo único de 3cm), sem dilatação de vias biliares intra e extra-hepática. Sem outras queixas e achados relevantes ao exame físico. Em relação ao caso clínico acima, assinale a alternativa CORRETA:",
    "options": [
      "(A) Considerando que a sintomatologia deve se referir ao cisto ovariano, paciente só deve ser orientada em relação a este achado ecográfico.",
      "(B) Mesmo sendo a paciente jovem e assintomática, está formalmente indicada litotripsia extracorpórea no tratamento da litíase biliar.",
      "(C) Paciente deve ser orientada em relação à história natural da litíase biliar e, aos benefícios e riscos da colecistectomia videolaparoscópica.",
      "(D) Para se definir a melhor conduta, neste caso, é imprescindível a paciente realizar previamente colangiorressonância ou ecoendoscopia."
    ],
    "correctAnswer": 2,
    "explanation": "Colelitíase assintomática (a dor pélvica tem outra origem) com cálculo único de 3 cm: a regra é conduta expectante, mas cálculos > 2,5–3 cm aumentam o risco de câncer de vesícula e são indicação relativa de colecistectomia. A conduta adequada é explicar a história natural da litíase e os riscos e benefícios da cirurgia, decidindo em conjunto.",
    "commentary": "Orientar só sobre o cisto (A): a colelitíase também precisa ser abordada.\n\nLitotripsia (B): praticamente abandonada no tratamento da colelitíase.\n\nColangiorressonância ou ecoendoscopia (D): não há dilatação das vias biliares nem alteração laboratorial que sugira coledocolitíase.",
    "reference": "SBCD; EASL Clinical Practice Guidelines on the management of gallstones, 2016",
    "tags": [
      "colelitíase",
      "colecistectomia",
      "litíase assintomática"
    ]
  },
  {
    "id": "psumg2025-25",
    "topography": "1.5",
    "topic": "Nódulos tireoidianos",
    "module": "Cirurgia",
    "text": "Paciente de 52 anos apresenta aumento cervical anterior com presença de um nódulo tireoidiano. A ultrassonografia revela um nódulo sólido de 3cm com microcalcificações. A punção aspirativa por agulha fina (PAAF) sugere malignidade. Assinale a alternativa que apresenta o tipo MAIS COMUM de câncer de tireoide associado a esses achados:",
    "options": [
      "(A) Carcinoma anaplásico de tireoide",
      "(B) Carcinoma folicular de tireoide",
      "(C) Carcinoma medular de tireoide",
      "(D) Carcinoma papilífero de tireoide"
    ],
    "correctAnswer": 3,
    "explanation": "Nódulo sólido com microcalcificações (corpos psamomatosos) e citologia suspeita de malignidade: o tipo mais comum de câncer de tireoide, e o mais associado a microcalcificações, é o carcinoma papilífero (cerca de 80–85% dos casos).",
    "commentary": "Anaplásico (A): raro, em idosos, com crescimento rápido e invasivo.\n\nFolicular (B): menos frequente e a citologia não distingue adenoma de carcinoma (exige invasão capsular/vascular).\n\nMedular (C): 1–2% dos casos, de células C, com calcitonina elevada.",
    "reference": "SBEM — Nódulos tireoidianos e câncer diferenciado de tireoide; ATA Guidelines, 2015",
    "tags": [
      "câncer de tireoide",
      "carcinoma papilífero",
      "nódulo tireoidiano"
    ]
  },
  {
    "id": "psumg2025-26",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "WEF, 42 anos, sexo feminino, bancária, vem apresentando disfagia desde há seis anos. No início, a disfagia se manifestava somente com sólidos, deglutidos em porções maiores, mas progrediu para dificuldade de ingestão até de água. Apresentou perda ponderal de cerca de três quilos, nos últimos seis meses. Sobre a propedeutica para esse caso, e os achados possíveis, qual das alternativas abaixo está ERRADA:",
    "options": [
      "(A) A esofagoscopia é o exame principal, pois permite avaliar diretamente a função peristáltica do esôfago.",
      "(B) A impedanciometria esofágica pode auxiliar na avaliação, mostrando a distensibilidade do órgão durante a deglutição.",
      "(C) A manometria esofágica é um exame importante que pode demonstrar o relaxamento incompleto do esfíncter esofagiano inferior.",
      "(D) O esofagograma baritado é pouco invasivo e pode demonstrar estenose na porção distal e retardo do esvaziamento."
    ],
    "correctAnswer": 0,
    "explanation": "Disfagia progressiva de longa evolução para sólidos e líquidos sugere acalásia (ou megaesôfago chagásico). A esofagoscopia é indispensável para excluir neoplasia (pseudoacalásia), mas NÃO avalia a peristalse; o exame que avalia a função motora é a manometria. Por isso a afirmação A está ERRADA.",
    "commentary": "Impedanciometria (B): avalia trânsito do bolo e distensibilidade (EndoFLIP), auxiliando a investigação.\n\nManometria (C): padrão-ouro, mostra relaxamento incompleto do EEI e aperistalse.\n\nEsofagograma (D): mostra afilamento distal em bico de pássaro e retardo do esvaziamento.",
    "reference": "Classificação de Chicago v4.0, 2021; ACG Clinical Guidelines on Achalasia, 2020",
    "tags": [
      "acalásia",
      "disfagia",
      "manometria esofágica"
    ]
  },
  {
    "id": "psumg2025-27",
    "topography": "8",
    "topic": "Obesidade",
    "module": "Cirurgia",
    "text": "Mulher de 28 anos, faxineira, com índice de massa corporal (IMC) de 42 kg/m², busca tratamento para obesidade mórbida. Ela possui um histórico de tentativas frustradas de perda de peso por meio de dieta, exercícios e terapia comportamental. A paciente apresenta hipertensão arterial e síndrome da apneia obstrutiva do sono, ambas controladas. É também diabética, controlada com medicação oral e tem distúrbio de ansiedade. Relata passado de alcoolismo. Após uma avaliação detalhada por uma equipe multidisciplinar, é sugerida a realização de cirurgia bariátrica. Considerando a avaliação pré-operatória e os critérios para a indicação da cirurgia bariátrica, qual das seguintes condições representa uma CONTRAINDICAÇÃO RELATIVA que deve ser cuidadosamente considerada antes da realização do procedimento?",
    "options": [
      "(A) Diagnóstico de transtorno de ansiedade não controlado.",
      "(B) Histórico de alcoolismo em abstinência há 6 meses.",
      "(C) Nível de escolaridade baixo, dificultando a adesão a orientações pós-operatórias.",
      "(D) Presença de diabetes mellitus tipo 2 controlada com medicação oral."
    ],
    "correctAnswer": 0,
    "explanation": "Entre as condições listadas, transtorno psiquiátrico não controlado (ansiedade, depressão grave) é contraindicação relativa à cirurgia bariátrica até que esteja estabilizado com acompanhamento especializado.",
    "commentary": "Alcoolismo em abstinência há 6 meses (B): a dependência ativa é contraindicação; em abstinência, exige atenção pelo risco de recaída após a cirurgia, mas a banca não a considerou a resposta.\n\nEscolaridade baixa (C): não é contraindicação; demanda orientação adaptada.\n\nDiabetes controlado (D): é comorbidade que reforça a indicação.",
    "reference": "Resolução CFM nº 2.429/2025; SBCBM — Diretrizes",
    "tags": [
      "cirurgia bariátrica",
      "contraindicações",
      "obesidade"
    ]
  },
  {
    "id": "psumg2025-28",
    "topography": "3.2",
    "topic": "Hepatocarcinoma",
    "module": "Cirurgia",
    "text": "Paciente de 65 anos, sexo masculino, comparece ao consultório trazendo o resultado de exame de ultrassonografia do abdome que foi realizada para controle de cálculo renal, cujo resultado evidenciou nódulo hipoecogênico localizado no lobo esquerdo do fígado, de 3,2cm de diâmetro. O laudo do ultrassonografista sugere hemangioma. Durante a consulta, o paciente não manifestou nenhuma queixa e relatou que ingere bebidas alcoólicas quase diariamente há vários anos. Em relação a essa situação, qual deve ser a conduta MAIS ADEQUADA neste momento?",
    "options": [
      "(A) Informar o paciente que o hemangioma é lesão benigna e não será necessário realização de acompanhamento.",
      "(B) Informar o paciente que o hemangioma é lesão benigna mas que será necessário realização de acompanhamento com ultrassonografia a cada seis meses.",
      "(C) Solicitar biópsia hepática guiada por ultrassom do nódulo hepático.",
      "(D) Solicitar exame de imagem com contraste venoso, exames laboratoriais para avaliação da função hepática e dosagem de alfa-fetoproteína."
    ],
    "correctAnswer": 3,
    "explanation": "Nódulo hepático hipoecoico de 3,2 cm em etilista crônico: hemangiomas típicos são hiperecoicos. Em paciente com risco de cirrose, o nódulo precisa ser caracterizado com imagem contrastada (TC ou RM trifásica), avaliação da função hepática e alfafetoproteína, para afastar carcinoma hepatocelular.",
    "commentary": "Hemangioma sem seguimento (A) e com US semestral (B): o laudo não é conclusivo e o paciente tem risco de CHC.\n\nBiópsia (C): só se a imagem contrastada for inconclusiva; não é o primeiro passo.",
    "reference": "Sociedade Brasileira de Hepatologia — Nódulos hepáticos; EASL Guidelines on benign liver tumours, 2016",
    "tags": [
      "nódulo hepático",
      "carcinoma hepatocelular",
      "hemangioma"
    ]
  },
  {
    "id": "psumg2025-29",
    "topography": "7.2",
    "topic": "Carcinoma espinocelular",
    "module": "Cirurgia",
    "text": "Em relação aos tumores de pele, assinale entre as afirmativas abaixo a alternativa CORRETA:",
    "options": [
      "(A) Como princípio básico da cirurgia para tratamento do carcinoma espinocelular, o cirurgião deve ter em mente o cuidado em não fazer margens muito amplas pela dificuldade na reconstrução, devendo ser mais econômico possível",
      "(B) Pacientes com carcinoma espinocelular TO e T1 diagnosticados em biopsia incisional não podem ser tratados com curetagem e cauterização pelos péssimos índices de sucesso",
      "(C) O carcinoma espinocelular tem prevalência menor em pacientes transplantados em uso de imunossupressor, já que a medicação inibe o crescimento do tumor",
      "(D) Os tumores que se desenvolvem em cicatrizes de queimaduras geralmente comportam-se de maneira mais agressiva com maior índice de metástases"
    ],
    "correctAnswer": 3,
    "explanation": "Carcinomas que surgem em cicatrizes de queimadura ou úlceras crônicas (úlcera de Marjolin, em geral espinocelulares) são mais agressivos e têm maior taxa de metástase.",
    "commentary": "Margens econômicas (A): a ressecção deve ter margens oncológicas adequadas (4–6 mm ou mais conforme o risco).\n\nCuretagem proibida (B): curetagem e eletrocoagulação podem ser usadas em CEC pequenos de baixo risco.\n\nMenor prevalência em transplantados (C): imunossupressão aumenta muito (65–250 vezes) o risco de CEC.",
    "reference": "Sociedade Brasileira de Dermatologia — Carcinoma espinocelular; NCCN Guidelines Squamous Cell Skin Cancer, 2024",
    "tags": [
      "carcinoma espinocelular",
      "úlcera de Marjolin",
      "câncer de pele"
    ]
  },
  {
    "id": "psumg2025-30",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "PVRG, 72 anos, sexo masculino, é portador de volumosa hérnia inguinal à direita com episódios eventuais de dor em cólica. Relata que consegue reduzir o conteúdo herniário com manobras manuais, com alívio dos sintomas de cólicas. É tabagista. Outras comorbidades: diabetes, obesidade, hipertrofia prostática. Procurou um cirurgião e recebeu algumas orientações. Assinale a assertiva que apresenta uma orientação ERRADA:",
    "options": [
      "(A) Deverá ser utilizada tela para reduzir os riscos de recidiva.",
      "(B) Deverá suspender o tabagismo por período mínimo de dois meses e fazer uma avaliação urológica (hipertrofia prostática) no período pré-operatório para reduzir os riscos de recidiva.",
      "(C) Já que consegue reduzir o conteúdo herniário com manobras manuais e tem várias comorbidades é mais seguro evitar a cirurgia.",
      "(D) Deve tentar reduzir o peso e controlar o diabetes para prevenção de infecção do sítio cirúrgico."
    ],
    "correctAnswer": 2,
    "explanation": "Hérnia inguinal volumosa e sintomática tem indicação cirúrgica, mesmo redutível, pelo risco de encarceramento; as comorbidades devem ser otimizadas antes. Afirmar que é mais seguro evitar a cirurgia é a orientação ERRADA.",
    "commentary": "Tela (A): o reparo com tela reduz a recidiva.\n\nParar de fumar e avaliar a próstata (B): tabagismo e esforço miccional aumentam a recidiva.\n\nPerder peso e controlar o diabetes (D): reduzem infecção do sítio cirúrgico.",
    "reference": "HerniaSurge Group — International guidelines for groin hernia management, 2018",
    "tags": [
      "hérnia inguinal",
      "indicação cirúrgica",
      "otimização pré-operatória"
    ]
  },
  {
    "id": "psumg2025-31",
    "topography": "1.5",
    "topic": "Tireoidites",
    "module": "Pediatria",
    "text": "As doenças autoimunes pediátricas são um desafio, tanto em seu reconhecimento e diagnóstico, quanto pela forma de abordagem multifacetada. Em relação às doenças autoimunes que podem acometer crianças e adolescentes, está CORRETA a afirmação:",
    "options": [
      "(A) A dermatomiosite juvenil é prevalente em adolescentes do sexo masculino, e é diagnosticada a partir de lesões de pele e fraqueza muscular, podendo se correlacionar com câncer na vida adulta.",
      "(B) A hepatite autoimune e colangite esclerosante primária são diagnosticadas na maior porcentagem dos casos devido a quadro de complicações de cirrose hepática, como hemorragia digestiva e ascite.",
      "(C) A tireoidite de Hashimoto (tireoidite autoimune) em crianças e adolescentes pode resultar em redução do crescimento, atraso no desenvolvimento esquelético e puberdade tardia.",
      "(D) O lúpus eritematoso sistêmico tem quadro mais leve em crianças e adolescentes quando comparados a adultos e o comprometimento do sistema nervoso central é menos frequente."
    ],
    "correctAnswer": 2,
    "explanation": "A tireoidite de Hashimoto é a principal causa de hipotireoidismo adquirido na infância e adolescência; o hipotireoidismo reduz a velocidade de crescimento, atrasa a idade óssea e pode atrasar a puberdade.",
    "commentary": "Dermatomiosite juvenil (A): predomina no sexo feminino, e a associação com câncer é característica do adulto, não da forma juvenil.\n\nHepatite autoimune e colangite esclerosante (B): a maioria é diagnosticada antes das complicações da cirrose.\n\nLúpus pediátrico (D): costuma ser mais grave que no adulto, com mais nefrite e acometimento neurológico.",
    "reference": "SBP — Departamento de Reumatologia e de Endocrinologia",
    "tags": [
      "tireoidite de Hashimoto",
      "doenças autoimunes",
      "reumatologia pediátrica"
    ]
  },
  {
    "id": "psumg2025-32",
    "topography": "11",
    "topic": "Obesidade infantil",
    "module": "Pediatria",
    "text": "Criança de 5 anos e 6 meses compareceu à Unidade Básica de Saúde para consulta de rotina em Pediatria. A mãe se mostra preocupada com a alimentação da criança, pois esta se baseia em poucos alimentos, a saber: arroz, batata, macarrão e carne de frango ou ovo. Não aceita outros legumes, verduras ou quaisquer frutas. Gosta de doces e salgadinhos industrializados. Hoje, na avaliação pôndero estatural, tem peso de 29Kg (Escore-Z no gráfico da Organização Mundial de Saúde - OMS - entre + 2 e +3) e estatura 116cm (Escore-Z no gráfico da OMS entre 0 e +1) e IMC de 21,5 (Escore-Z no gráfico da OMS =3). Diante do caso apresentado e considerando os distúrbios nutricionais na infância, é CORRETO afirmar que:",
    "options": [
      "(A) A avaliação pôndero estatural nos indica que a intervenção deve ser baseada em restringir os carboidratos na alimentação até que ocorra a perda de peso para o escore-Z zero esperado para a idade.",
      "(B) A seletividade alimentar apresentada pelo paciente justifica a conduta de iniciar a reposição medicamentosa de ferro, vitamina A e vitamina D.",
      "(C) O diagnóstico de obesidade grave torna necessário a recomendação de prática de atividades físicas, bem como avaliação laboratorial de perfil lipídico e glicêmico.",
      "(D) O transtorno alimentar restritivo evitativo é diagnóstico provável nesse caso, sendo importante a avaliação laboratorial de anemia ferropriva e deficiência de oligoelementos."
    ],
    "correctAnswer": 2,
    "explanation": "Criança de 5 anos e meio com IMC escore-z +3: obesidade grave pela OMS (escore-z > +3 em menores de 5 anos; acima de 5 anos, z > +3 também é obesidade grave). A conduta inclui mudanças de hábitos alimentares e atividade física e investigação de comorbidades (perfil lipídico, glicemia, transaminases).",
    "commentary": "Restringir carboidratos até escore-z zero (A): dietas restritivas não são recomendadas na criança; o objetivo é manter peso enquanto cresce.\n\nSuplementar ferro e vitaminas (B): seletividade alimentar não justifica suplementação empírica sem deficiência documentada.\n\nTARE (D): a criança aceita carboidratos e proteínas e tem obesidade, não perda de peso ou dependência de suplementos.",
    "reference": "SBP — Manual de orientação: Obesidade na infância e adolescência, 3ª ed., 2019",
    "tags": [
      "obesidade infantil",
      "escore-z",
      "seletividade alimentar"
    ]
  },
  {
    "id": "psumg2025-33",
    "topography": "11",
    "module": "Pediatria",
    "text": "Em relação à educação de crianças em situações especiais é ERRADO afirmar:",
    "options": [
      "(A) Crianças e adolescentes tem direito a monitor na sala de aula",
      "(B) É uma meta a ser atingida que o aluno se adapte ao sistema educacional vigente",
      "(C) O atendimento deve ocorrer preferencialmente na rede regular de ensino",
      "(D) Os professores devem realizar cursos de capacitação para integração melhor desses alunos"
    ],
    "correctAnswer": 1,
    "explanation": "Na educação inclusiva, é a escola que deve se adaptar às necessidades do aluno (acessibilidade, recursos e apoio), não o aluno ao sistema vigente. Por isso a afirmação B está ERRADA.",
    "commentary": "Monitor em sala (A): o aluno com deficiência tem direito a profissional de apoio quando necessário.\n\nRede regular (C): a Lei Brasileira de Inclusão garante o atendimento preferencialmente na rede regular.\n\nCapacitação de professores (D): é diretriz da política de educação inclusiva.",
    "reference": "Lei Brasileira de Inclusão (Lei 13.146/2015); Política Nacional de Educação Especial na Perspectiva da Educação Inclusiva, 2008",
    "tags": [
      "educação inclusiva",
      "crianças com deficiência",
      "direitos da criança"
    ]
  },
  {
    "id": "psumg2025-34",
    "topography": "11",
    "topic": "Desidratação",
    "module": "Pediatria",
    "text": "Filomena, de 12 meses de idade, previamente saudável, está apresentando diarreia líquida há sete dias, com fezes volumosas, sem sangue, eliminadas de forma explosiva acompanhada de distensão abdominal e assadura importante na região perianal. Ao exame físico, pesa 6Kg, está levemente enoftálmica, com sede, diurese diminuída. A perfusão de extremidades é de quatro segundos. Em uso de dieta normal para a idade e com fórmula alimentar habitual.\n\nQual deve ser a conduta inicial MAIS ADEQUADA em relação à hidratação?",
    "options": [
      "(A) Solução fisiológica endovenosa 0,9%- 20ml/Kg, correr livre.",
      "(B) Solução glicofisiológica endovenosa 1:1-50ml/Kg-correr em 1 hora",
      "(C) Solução de reidratação oral por gastróclise",
      "(D) Terapia de reidratação oral"
    ],
    "correctAnswer": 3,
    "explanation": "Lactente com diarreia, sede, olhos levemente fundos, diurese reduzida, mas sem letargia e sem incapacidade de beber: tem desidratação (Plano B), tratada com terapia de reidratação oral na unidade. O enchimento capilar de 4 segundos chama atenção, mas isoladamente, com criança alerta e bebendo com sede, a banca manteve a TRO.",
    "commentary": "Soro fisiológico em bolus (A) e soro glicofisiológico em 1 hora (B): seriam conduta de desidratação grave (Plano C), com letargia ou incapacidade de beber.\n\nGastróclise (C): usada quando a criança não aceita via oral, vomita repetidamente ou perde peso durante a TRO.",
    "reference": "Ministério da Saúde — Manejo do paciente com diarreia, 2023",
    "tags": [
      "diarreia aguda",
      "desidratação",
      "terapia de reidratação oral"
    ],
    "alert": "Gabarito discutível: tempo de enchimento capilar > 3 segundos é sinal de má perfusão e, para alguns protocolos, indicaria hidratação venosa. A banca considerou o conjunto compatível com desidratação moderada (Plano B)."
  },
  {
    "id": "psumg2025-35",
    "topography": "11",
    "topic": "Diarreia aguda",
    "module": "Pediatria",
    "text": "Filomena, de 12 meses de idade, previamente saudável, está apresentando diarreia líquida há sete dias, com fezes volumosas, sem sangue, eliminadas de forma explosiva acompanhada de distensão abdominal e assadura importante na região perianal. Ao exame físico, pesa 6Kg, está levemente enoftálmica, com sede, diurese diminuída. A perfusão de extremidades é de quatro segundos. Em uso de dieta normal para a idade e com fórmula alimentar habitual.\n\nDentre as medidas terapêuticas listadas abaixo, a MAIS INDICADA para o tratamento desta criança é:",
    "options": [
      "(A) Manter a dieta e prescrever probiótico por cinco dias",
      "(B) Prescrever antimicrobiano, azitromicina por três dias",
      "(C) Substituir a fórmula à base de proteína do leite de vaca por hidrolisado proteico",
      "(D) Suspender temporariamente a lactose da dieta"
    ],
    "correctAnswer": 3,
    "explanation": "Diarreia aquosa, explosiva, com distensão abdominal e assadura perianal intensa (fezes ácidas) após gastroenterite: intolerância secundária à lactose. A conduta é suspender temporariamente a lactose (fórmula sem lactose), mantendo a alimentação.",
    "commentary": "Probiótico (A): pode ter benefício modesto, mas não trata a má absorção de lactose.\n\nAzitromicina (B): não há disenteria nem sinais de infecção bacteriana invasiva.\n\nHidrolisado proteico (C): indicado na alergia à proteína do leite de vaca, que não é o quadro.",
    "reference": "SBP — Diarreia aguda e persistente; Ministério da Saúde — Manejo da diarreia",
    "tags": [
      "intolerância à lactose",
      "diarreia",
      "lactente"
    ]
  },
  {
    "id": "psumg2025-36",
    "topography": "11",
    "topic": "Maus-tratos infantis",
    "module": "Pediatria",
    "text": "O Decreto n.º 11.074/2022, publicado em 18 de maio de 2022, instituiu o Programa de Proteção Integral da Criança e do Adolescente - Protege Brasil, em alusão ao \"Maio Laranja\", mês de combate ao abuso e à exploração sexual do público infanto-juvenil no Brasil. Sobre esse tema, assinale a alternativa ERRADA:",
    "options": [
      "(A) A violência sexual intrafamiliar requer uma proposta de trabalho interdisciplinar da equipe de saúde por suas múltiplas implicações no âmbito pessoal e familiar, social e legal.",
      "(B) É dever de todos os cidadãos prevenir a ocorrência de ameaça ou violação dos direitos da criança e do adolescente em todos os ambientes de convívio intra ou extrafamiliar.",
      "(C) O afastamento de criança ou adolescente do convívio familiar para a proteção de vítimas de violência ou abuso sexual é de competência do Conselho Tutelar e de autoridade policial.",
      "(D) O artigo 5º do Estatuto da Criança e do Adolescente prevê que nenhuma criança ou adolescente será objeto de qualquer forma de negligência, discriminação, exploração e violência, crueldade ou opressão."
    ],
    "correctAnswer": 2,
    "explanation": "O afastamento da criança ou do adolescente do convívio familiar é medida de competência exclusiva da autoridade judiciária (ECA, art. 101, §2º), salvo acolhimento emergencial com comunicação imediata ao juiz. Afirmar que cabe ao Conselho Tutelar e à polícia está ERRADO.",
    "commentary": "Trabalho interdisciplinar (A): a violência sexual intrafamiliar exige abordagem multiprofissional.\n\nDever de todos (B): previsto no ECA (art. 70).\n\nArtigo 5º do ECA (D): reproduz corretamente o texto legal.",
    "reference": "Estatuto da Criança e do Adolescente (Lei 8.069/1990), arts. 5º, 70 e 101; Decreto nº 11.074/2022",
    "tags": [
      "violência sexual",
      "ECA",
      "proteção da criança"
    ]
  },
  {
    "id": "psumg2025-37",
    "topography": "14",
    "topic": "Emergências pediátricas",
    "module": "Pediatria",
    "text": "As causas de parada cardiorrespiratória (PCR) em bebês e crianças diferem da PCR em adultos de acordo com um número crescente de evidências científicas que vêm sendo analisadas e publicadas. Baseado nisso, a American Heart Association em 2020 lançou novas diretrizes para o Suporte Básico e Avançado de Vida em Pediatria. Considerando estas diretrizes, assinale a alternativa ERRADA:",
    "options": [
      "(A) Crianças com miocardite aguda acompanhada de arritmias, bloqueio cardíaco, alterações do segmento ST ou baixo débito cardíaco têm alto risco de PCR, sendo necessário a transferência rápida para uma unidade de terapia intensiva.",
      "(B) Durante e após o atendimento da PCR, o paciente pode apresentar hipertensão pulmonar, sendo indicado sedar e evitar a intubação traqueal. O paciente deve ser mantido em leve acidemia.",
      "(C) O uso rotineiro de pressão cricoide não é recomendado durante a intubação endotraqueal de pacientes pediátricos, pois reduz as taxas de sucesso da intubação e não reduz a taxa de execução de regurgitação.",
      "(D) Quando houver recursos disponíveis, o monitoramento contínuo por eletroencefalografia é recomendado para a detecção de convulsões depois de uma PCR em pacientes com encefalopatia persistente."
    ],
    "correctAnswer": 1,
    "explanation": "Na hipertensão pulmonar após a PCR, a conduta é o oposto do proposto: deve-se garantir oxigenação e ventilação adequadas (a hipoxemia e a acidose aumentam a resistência vascular pulmonar), usando sedação, analgesia e intubação quando necessário, e evitando acidose. A afirmação B está ERRADA.",
    "commentary": "Miocardite com arritmias ou baixo débito (A): alto risco de PCR; recomenda-se transferência para UTI.\n\nPressão cricoide (C): a AHA 2020 não recomenda o uso rotineiro.\n\nEEG contínuo (D): recomendado após PCR em pacientes com encefalopatia persistente, para detectar convulsões.",
    "reference": "American Heart Association — Pediatric Basic and Advanced Life Support Guidelines, 2020",
    "tags": [
      "parada cardiorrespiratória",
      "PALS",
      "hipertensão pulmonar"
    ]
  },
  {
    "id": "psumg2025-38",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Pediatria",
    "text": "Você está de plantão em um Pronto Atendimento e avalia uma criança de 4 anos de idade com quadro, há dois dias, de febre alta, inapetência, vômitos e dor abdominal aguda, em cólica, com piora ao deambular. Há relato de piora progressiva. Os pais estão ansiosos e pensam que pode ser apendicite. Considerando as causas de dor abdominal aguda na infância, assinale a alternativa ERRADA:",
    "options": [
      "(A) Apendicite aguda é a causa mais comum de dor abdominal de indicação cirúrgica em lactentes, sendo o diagnóstico difícil face à apresentação atípica e à dificuldade de se obter a história clínica e realizar o exame físico",
      "(B) A radiografia simples de abdome pode mostrar sinais de alerta como o apagamento do músculo psoas no quadrante inferior direito, a presença de alça sentinela, níveis líquidos em alça intestinal, massa intra abdominal e fecalito",
      "(C) Em crianças menores de 3 anos de idade, devido à dificuldade em diagnosticar apendicite, a taxa de perfuração é alta, ocorrendo geralmente nas primeiras 48 horas após o início dos sintomas clínicos",
      "(D) Os escores de Alvarado e o PAS (Pediatric Appendicitis Score) utilizam elementos da história clínica, exame físico e resultados de exames laboratoriais para identificação de pacientes com alta probabilidade de apendicite"
    ],
    "correctAnswer": 0,
    "explanation": "A apendicite é a causa cirúrgica mais comum de dor abdominal aguda na criança, mas em lactentes ela é rara; nessa faixa, a causa cirúrgica mais comum é a invaginação intestinal. Por isso a afirmação A está ERRADA.",
    "commentary": "Radiografia (B): pode mostrar fecalito, apagamento do psoas, alça sentinela e níveis hidroaéreos.\n\nPerfuração em menores de 3 anos (C): é alta pela demora no diagnóstico e ocorre geralmente após 24–48 h de sintomas.\n\nAlvarado e PAS (D): combinam dados clínicos e laboratoriais para estratificar a probabilidade.",
    "reference": "SBP; WSES Jerusalem Guidelines for Acute Appendicitis, 2020",
    "tags": [
      "apendicite aguda",
      "dor abdominal na infância",
      "invaginação intestinal"
    ]
  },
  {
    "id": "psumg2025-39",
    "topography": "11",
    "module": "Pediatria",
    "text": "Você está em uma unidade de atenção primária de saúde atendendo um lactente de 12 meses de idade. O paciente vinha evoluindo bem, com cartão de vacina em dia e testes de triagem neonatal sem alterações. Há quatro meses iniciou diarreia, com eliminação de fezes volumosas semiliquidas ou pastosas 4 a 5 vezes ao dia, sem muco ou sangue, algumas vezes com resto alimentar. Concomitantemente, houve redução do ganho ponderal. Recebeu aleitamento materno até os seis meses de vida, e, a seguir, foram introduzidos alimentos em geral, incluindo leite de vaca e glúten. Resultados de exames: anemia ferropriva leve, hipoalbuminemia discreta, pesquisa de leucocitos nas fezes positivo. Baseando-se no caso descrito, é considerado ERRADA a alternativa:",
    "options": [
      "(A) A presença de leucocitos nas fezes é um exame inespecífico e pode ser indicativo de ocorrência de processo inflamatório do intestino, podendo ser observada em várias afecções.",
      "(B) Fezes volumosas e de aspecto mais claro sugerem acometimento de intestino delgado, enquanto a presença de muco ou sangue geralmente provém de afecções do cólon.",
      "(C) Marcadores bioquímicos podem auxiliar a avaliar o grau de desnutrição e a indicar o tipo de abordagem terapêutica e nutricional a ser adotada.",
      "(D) O teste de retirada da proteína do leite de vaca e seus derivados da dieta, por quatro semanas, pode permitir o diagnóstico, sem necessidade do teste de provocação oral."
    ],
    "correctAnswer": 3,
    "explanation": "Diarreia crônica com fezes volumosas, restos alimentares, baixo ganho ponderal, anemia ferropriva e hipoalbuminemia após introdução de glúten e leite de vaca: o diferencial inclui doença celíaca e enteropatia por proteína do leite. O diagnóstico de alergia à proteína do leite de vaca exige teste de provocação oral após a dieta de exclusão; a exclusão isolada não confirma o diagnóstico. Por isso a afirmação D está ERRADA.",
    "commentary": "Leucócitos fecais (A): achado inespecífico de inflamação intestinal.\n\nFezes volumosas x muco/sangue (B): orientam para delgado ou cólon, respectivamente.\n\nMarcadores bioquímicos (C): albumina, ferro e outros ajudam a avaliar desnutrição e orientar a terapia nutricional.",
    "reference": "Consenso Brasileiro sobre Alergia Alimentar (SBP/ASBAI), 2018; SBP — Diarreia crônica",
    "tags": [
      "diarreia crônica",
      "alergia à proteína do leite de vaca",
      "teste de provocação oral",
      "doença celíaca"
    ]
  },
  {
    "id": "psumg2025-40",
    "topography": "11",
    "topic": "Desenvolvimento neuropsicomotor",
    "module": "Pediatria",
    "text": "Você está atendendo uma criança de 3 anos e 6 meses de idade em uma unidade de saúde de atenção primária. A mãe está apreensiva, pois considera que existe um atraso na linguagem. Diante disto, podemos considerar que para avaliar o desenvolvimento da linguagem da criança nesta idade são esperados alguns marcos de desenvolvimento. Em relação ao desenvolvimento da linguagem desta criança, qual dentre os parâmetros abaixo NÃO É considerado um marco adequado à idade:",
    "options": [
      "(A) Consegue fazer perguntas simples como \"qual seu nome?\"",
      "(B) Consegue identificar quantitativos: grande, pequeno e muito.",
      "(C) Consegue nomear objetos com os quais tem contato mais frequente.",
      "(D) Consegue pronunciar cerca de 20 palavras e entender cerca de 50."
    ],
    "correctAnswer": 3,
    "explanation": "Aos 3 anos e meio, espera-se que a criança fale frases, faça perguntas simples, nomeie objetos do cotidiano e compreenda noções como grande e pequeno. Vocabulário de cerca de 20 palavras é marco de 18 meses; aos 3 anos e meio, esse vocabulário indicaria atraso. Por isso D não é marco adequado.",
    "commentary": "Perguntas simples (A), noções de quantidade e tamanho (B) e nomear objetos (C): são marcos compatíveis com 3 anos e meio.",
    "reference": "Ministério da Saúde — Caderneta da Criança, 2024; SBP — Desenvolvimento da linguagem",
    "tags": [
      "desenvolvimento da linguagem",
      "marcos do desenvolvimento",
      "atraso de fala"
    ]
  },
  {
    "id": "psumg2025-41",
    "topography": "11",
    "topic": "Cardiopatias congênitas",
    "module": "Pediatria",
    "text": "Lactente, sexo masculino, 2 meses e meio de idade, vem apresentando \"chieira\" intermitente nos últimos dias. Hoje está com dificuldade respiratória. Ao exame clínico, está acianótico, com dificuldade respiratória leve e saturação de oxigênio de 95% em ar ambiente. A ausculta revela sibilos esparsos e um sopro holossistólico ao longo da borda esternal esquerda. Abdome flácido, fígado palpado a 2cm do rebordo costal direito. Restante do exame sem alterações. O diagnóstico MAIS PROVÁVEL é:",
    "options": [
      "(A) Comunicação interventricular",
      "(B) Forame oval patente",
      "(C) Persistência do canal arterial",
      "(D) Síndrome de Eisenmenger"
    ],
    "correctAnswer": 0,
    "explanation": "Lactente de 2 meses e meio com sopro holossistólico na borda esternal esquerda, taquidispneia com sibilância (congestão pulmonar) e hepatomegalia: comunicação interventricular com hiperfluxo pulmonar, que se manifesta quando a resistência pulmonar cai nas primeiras semanas de vida.",
    "commentary": "Forame oval patente (B): não causa sopro nem insuficiência cardíaca.\n\nPCA (C): sopro contínuo (em maquinaria) na região infraclavicular esquerda.\n\nEisenmenger (D): é evolução tardia de shunts não tratados, com cianose — não ocorre aos 2 meses.",
    "reference": "SBP — Cardiopatias congênitas; Park's Pediatric Cardiology for Practitioners, 7ª ed.",
    "tags": [
      "comunicação interventricular",
      "cardiopatia congênita",
      "sopro cardíaco"
    ]
  },
  {
    "id": "psumg2025-42",
    "topography": "10",
    "topic": "Dengue",
    "module": "Pediatria",
    "text": "Criança de 7 anos comparece à Unidade de Saúde com quadro de febre há três dias, dor abdominal leve e exantema petequial em tronco. Apresentou hoje um episódio de vomito. Realizado teste rápido para dengue com resultado positivo. Assinale a alternativa que descreve a MELHOR conduta a ser instituída neste momento:",
    "options": [
      "(A) Fazer hidratação oral e coleta de hemograma, avaliando o resultado assim que disponível.",
      "(B) Fazer hidratação oral e manter em observação por 48 horas na unidade de saúde.",
      "(C) Fazer hidratação oral em casa e retornar à unidade de saúde no dia da melhora da febre.",
      "(D) Iniciar hidratação venosa em leito de internação hospitalar com propedeutica laboratorial completa."
    ],
    "correctAnswer": 0,
    "explanation": "Dengue com teste positivo, petéquias, dor abdominal leve e um episódio de vômito: dor abdominal e vômitos persistentes são sinais de alarme, mas aqui são leves; com petéquias (prova do laço/sangramento de pele) e sem alarme, a classificação é grupo B. A conduta é hidratação oral e hemograma, com reavaliação ao resultado — se hematócrito normal, tratamento ambulatorial; se aumentado, conduzir como C.",
    "commentary": "Observação por 48 h (B): não há indicação de observação prolongada sem sinais de alarme.\n\nRetorno só ao fim da febre (C): é conduta do grupo A, que não tem sangramento espontâneo nem petéquias.\n\nHidratação venosa e internação (D): conduta do grupo C (sinais de alarme).",
    "reference": "Ministério da Saúde — Dengue: diagnóstico e manejo clínico, adulto e criança, 6ª ed., 2024",
    "tags": [
      "dengue",
      "classificação de risco",
      "hidratação"
    ]
  },
  {
    "id": "psumg2025-43",
    "topography": "11",
    "module": "Pediatria",
    "text": "Criança de 9 anos comparece à Unidade de Saúde com relato de linfadenomegalia cervical e febre há quatro dias. Ao exame físico, você identifica dois linfonodos cervicais anteriores de 2cm à direita e 1cm à esquerda, móveis e fibroelásticos, sem sinais flogísticos, sem outras alterações ao exame físico. Assinale a alternativa que contém o exame laboratorial MAIS INDICADO neste momento para o diagnóstico da doença:",
    "options": [
      "(A) Biopsia do linfonodo com pesquisa de células neoplásicas.",
      "(B) Ecocardiograma para pesquisa de coronariopatia.",
      "(C) Sorologia para citomegalovirus.",
      "(D) Teste rápido molecular (TRM) para tuberculose em escarro."
    ],
    "correctAnswer": 2,
    "explanation": "Linfadenomegalia cervical bilateral, móvel, fibroelástica, com febre há 4 dias, sem sinais de alarme: quadro sugestivo de etiologia viral (mononucleose-like). Entre as opções, a sorologia para citomegalovírus é o exame mais indicado neste momento (junto com EBV e toxoplasmose na investigação).",
    "commentary": "Biópsia (A): reservada a linfonodos > 2–3 cm que crescem ou persistem, endurecidos, aderidos, supraclaviculares ou com sintomas B.\n\nEcocardiograma (B): Kawasaki exigiria febre ≥ 5 dias e outros critérios.\n\nTRM-TB em escarro (D): sem quadro pulmonar nem linfonodos crônicos, tuberculose não é a primeira hipótese.",
    "reference": "SBP — Linfonodomegalias na infância",
    "tags": [
      "linfadenomegalia",
      "citomegalovírus",
      "pediatria"
    ]
  },
  {
    "id": "psumg2025-44",
    "topography": "1.1",
    "topic": "Meningite",
    "module": "Pediatria",
    "text": "Paciente do sexo feminino, de 12 anos, com quadro de cefaléia, febre e convulsões é admitida no Pronto Atendimento com diagnóstico de meningite. Iniciado ceftriaxone imediatamente, sendo realizada punção lombar no 2º dia de tratamento. Líquor: 243células (65% neutrófilos, 23% linfocitos, 12% monócitos), glicose 22mg/dL, proteínas 317mg/dL, Gram de líquor sem visualização de bactérias, cultura do líquor em andamento. Glicemia capilar: 112mg/dL. Diante desses resultados, assinale a MELHOR CONDUTA:",
    "options": [
      "(A) Deve ser iniciada dexametasona no terceiro dia de tratamento.",
      "(B) Deve ser realizada nova punção lombar para melhor esclarecimento da etiologia.",
      "(C) O antibiótico deve ser mantido por 10 dias.",
      "(D) O antibiótico deve ser suspenso e mantida observação clínica."
    ],
    "correctAnswer": 2,
    "explanation": "Meningite com líquor de padrão bacteriano (pleocitose neutrofílica, glicose baixa, proteína alta), colhido já com 1 dia de antibiótico (por isso o Gram negativo). Mantém-se a ceftriaxona com duração empírica de 10 dias (7 a 14 dias conforme o agente, quando identificado).",
    "commentary": "Dexametasona no 3º dia (A): deve ser dada antes ou junto da primeira dose de antibiótico; depois perde benefício.\n\nNova punção (B): não é rotina; indicada se não houver melhora clínica em 48–72 h.\n\nSuspender o antibiótico (D): o líquor confirma meningite bacteriana provável.",
    "reference": "SBP — Meningites bacterianas; Ministério da Saúde — Guia de Vigilância em Saúde, 2023",
    "tags": [
      "meningite bacteriana",
      "líquor",
      "ceftriaxona"
    ]
  },
  {
    "id": "psumg2025-45",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "Paciente de 3 meses é hospitalizado com quadro de febre, coriza e tosse há quatro dias. Ao exame físico, você percebe taquipneia (FR: 62irpm), esforço respiratório leve, sibilos e crepitações difusas à ausculta respiratória, com saturação de 89% em ar ambiente. A radiografia de tórax mostra infiltrado intersticial e hiperinsuflação. A mãe nega episódios semelhantes anteriormente. Em relação ao tratamento desta criança, assinale a alternativa CORRETA:",
    "options": [
      "(A) Iniciar broncodilatadores inalatórios e palivizumabe.",
      "(B) Iniciar dieta por sonda nasogástrica e adrenalina inalatória.",
      "(C) Iniciar soroterapia venosa e corticoterapia via oral.",
      "(D) Iniciar oxigenioterapia e lavagem nasal com soro fisiológico."
    ],
    "correctAnswer": 3,
    "explanation": "Lactente de 3 meses, primeiro episódio de sibilância com pródromo viral, taquipneia e crepitações: bronquiolite viral aguda. Com SatO₂ de 89%, indica-se oxigênio, além de desobstrução nasal com soro fisiológico e hidratação/alimentação adequadas.",
    "commentary": "Broncodilatador e palivizumabe (A): broncodilatador não é rotina; palivizumabe é profilaxia, não tratamento.\n\nAdrenalina inalatória (B): não é recomendada de rotina; dieta por sonda só se não conseguir mamar.\n\nCorticoide oral (C): não tem benefício na bronquiolite.",
    "reference": "SBP — Diretrizes para manejo da infecção pelo VSR, 2017; AAP Bronchiolitis Guideline, 2014",
    "tags": [
      "bronquiolite",
      "oxigenoterapia",
      "lactente"
    ]
  },
  {
    "id": "psumg2025-46",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "A detecção precoce e o acompanhamento da sífilis na gestação são fundamentais para prevenir a transmissão vertical e as complicações materno-fetais. Em relação aos exames complementares para o diagnóstico e acompanhamento da sífilis em gestantes, assinale a alternativa CORRETA:",
    "options": [
      "(A) O rastreamento da sífilis na gestação com teste rápido deve ser realizado apenas no primeiro trimestre, uma vez que resultados posteriores não trazem benefícios significativos para o manejo da gestante.",
      "(B) O teste FTA-Abs (Fluorescent Treponemal Antibody Absorption) é um teste treponêmico, e uma vez positivo permanece reagente por toda a vida, não sendo indicado para monitorar a resposta ao tratamento.",
      "(C) O teste rápido para sífilis, disponível no Sistema Único de Saúde (SUS), pode ser utilizado tanto para diagnóstico quanto para o acompanhamento da resposta ao tratamento.",
      "(D) O VDRL (Venereal Disease Research Laboratory) é um teste treponêmico que pode ser utilizado para confirmar o diagnostico de sífilis em gestantes com testes rápidos positivos."
    ],
    "correctAnswer": 1,
    "explanation": "O FTA-Abs é teste treponêmico: uma vez reagente, tende a permanecer positivo por toda a vida, mesmo após tratamento; por isso não serve para monitorar a resposta terapêutica (feita com teste não treponêmico, como o VDRL).",
    "commentary": "Testar só no 1º trimestre (A): o MS recomenda testar no 1º trimestre, no 3º trimestre e no parto (e em caso de exposição).\n\nTeste rápido no seguimento (C): o teste rápido é treponêmico e não serve para acompanhar o tratamento.\n\nVDRL treponêmico (D): o VDRL é teste não treponêmico.",
    "reference": "Ministério da Saúde — PCDT para Prevenção da Transmissão Vertical de HIV, Sífilis e Hepatites Virais, 2022",
    "tags": [
      "sífilis na gestação",
      "FTA-Abs",
      "VDRL"
    ]
  },
  {
    "id": "psumg2025-47",
    "topography": "5.2",
    "topic": "Assistência ao parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente GHS, 25 anos, primigesta, com 40 semanas de gestação, encontra-se no período expulsivo há 2 horas. A paciente está exausta, com contrações adequadas, dilatação cervical completa, bolsa rota e o feto está em apresentação cefálica, posição occipito esquerda anterior, com a cabeça no plano +2 de De Lee. O monitoramento fetal indica bradicardia fetal persistente de 90bpm. Considerando o cenário clínico acima, é CORRETO afirmar:",
    "options": [
      "(A) Indicar parto a fórceps para extração fetal, uma vez que há sinais de hipóxia intraparto e o polo cefálico profundamente encaixado dificulta e aumenta o risco da cesareana",
      "(B) Indicar parto com o uso do vácuo extrator, uma vez que há sinais de hipóxia intraparto e sua segurança e efetividade na situação mostrada são superiores quando comparadas ao fórceps",
      "(C) Indicar cesareana, já que a variedade de posição do polo cefálico contraindica a realização de fórceps ou vácuo extrator",
      "(D) Indicar cesareana, uma vez que o fórceps não deve ser utilizado em primíparas e o vácuo extrator está contraindicado para rotação"
    ],
    "correctAnswer": 0,
    "explanation": "Período expulsivo prolongado (2 h em primigesta), dilatação completa, bolsa rota, cabeça em +2 de De Lee em OEA e bradicardia fetal persistente: há indicação de abreviar o parto, e o polo está baixo e bem posicionado, preenchendo condições para parto operatório vaginal. O fórcipe é a escolha nesse cenário de sofrimento fetal, por extração mais rápida e com menor falha que o vácuo.",
    "commentary": "Vácuo extrator superior ao fórcipe (B): tem maior taxa de falha e é mais lento; não é superior quando se precisa de extração rápida.\n\nCesárea pela variedade de posição (C): OEA é variedade favorável ao fórcipe.\n\nFórcipe proibido em primíparas (D): não há essa contraindicação.",
    "reference": "FEBRASGO — Parto vaginal operatório; ACOG Practice Bulletin 219, 2020",
    "tags": [
      "parto operatório",
      "fórcipe",
      "período expulsivo prolongado",
      "sofrimento fetal"
    ]
  },
  {
    "id": "psumg2025-48",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta, 17 anos, com 35 semanas de gestação, comparece à maternidade apresentando pressão arterial 140x90mmHg há sete dias e cefaleia persistente desde o dia anterior. Nega outras intercorrências na gravidez. Ao exame físico, PA 140x90mmHg, frequência cardíaca (FC) de 92bpm, saturação de oxigênio de 99%, altura uterina de 31cm, cardiotocografia reativa à movimentação fetal, com linha de base de 132bpm; feto cefálico com dorso à direita. Não foram identificadas contrações uterinas e o colo uterino está fechado. Propedeutica de HELLP sem alterações. Com base no quadro clínico apresentado, dentre as alternativas abaixo, a conduta MAIS APROPRIADA nesse momento é:",
    "options": [
      "(A) Internar para controle pressórico e realizar dopplervelocimetria fetal",
      "(B) Internar para indução do parto e iniciar sulfato de magnésio",
      "(C) Prescrever metildopa e encaminhar para o pré-natal de alto risco",
      "(D) Prescrever nifedipina e realizar curva pressórica ambulatorial"
    ],
    "correctAnswer": 1,
    "explanation": "Gestante de 35 semanas com hipertensão e cefaleia persistente: pré-eclâmpsia com sinal de gravidade (sintoma neurológico), mesmo com PA 140x90 e HELLP negativo. A conduta é internar, iniciar sulfato de magnésio para prevenir eclâmpsia e interromper a gestação (≥ 34 semanas), por indução do parto se as condições permitirem.",
    "commentary": "Controle pressórico e Doppler (A): adiar o parto em pré-eclâmpsia grave com ≥ 34 semanas não é recomendado.\n\nMetildopa e pré-natal de alto risco (C) e nifedipina com curva ambulatorial (D): ignoram o sinal de gravidade e a necessidade de internação.",
    "reference": "FEBRASGO — Pré-eclâmpsia, 2023; Ministério da Saúde — Manual de gestação de alto risco, 2022",
    "tags": [
      "pré-eclâmpsia",
      "sulfato de magnésio",
      "cefaleia"
    ]
  },
  {
    "id": "psumg2025-49",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 42 anos, grávida de 38 semanas e quatro dias, foi admitida na maternidade com queixa de contrações. Foi internada e acompanhada segundo partograma abaixo: Trata-se de gestação única, o feto encontra-se cefálico e o peso fetal estimado pela ultrassonografia há dois dias foi 3705g. É hipertensa e diabética, e a gravidez se deu após tratamento de FIV (fertilização in vitro). As comorbidades estão bem controladas e não houve intercorrências durante o pré natal. O exame físico e os exames laboratoriais não tinham alterações dignas de nota, Assinale a alternativa CORRETA:",
    "options": [
      "(A) A evolução do trabalho de parto está dentro da normalidade e na hora de registro 8 a dilatação do colo uterino está completa tendo sido evidenciado que a variedade de posição do polo cefálico foi de ODT (occípito direita transversa) para OP (occípito púbica), após a rotação interna.",
      "(B) A evolução do trabalho de parto está dentro da normalidade e na hora de registro 8 o polo cefálico ainda não alcançou o plano zero de De Lee porque ainda não realizou a rotação interna e a variedade de posição está indo de OET (occipito esquerda transversa) para OS (occípito sacra).",
      "(C) A evolução do trabalho de parto não está dentro da normalidade porque, embora a paciente esteja com dilatação de 10cm na hora de registro 8, a variedade de posição não está adequada para o nascimento.",
      "(D) A evolução do trabalho de parto não está dentro da normalidade, pois não houve mudança da dilatação nas primeiras horas de registro e o polo cefálico insinuou na pelve materna transverso."
    ],
    "correctAnswer": 0,
    "explanation": "No partograma, a dilatação permanece em 3 cm nas duas primeiras horas (ainda fase latente), entra na fase ativa à esquerda da linha de alerta e chega a 10 cm na hora 8, sem cruzar a linha de ação. A variedade de posição registrada evolui de occípito direita transversa para occípito púbica após a rotação interna. Evolução normal.",
    "commentary": "Alternativa B: a variedade não evolui para occípito sacra.\n\nAlternativa C: a variedade final (OP) é adequada para o nascimento.\n\nAlternativa D: a ausência de mudança nas primeiras horas corresponde à fase latente, não a distocia.",
    "reference": "Ministério da Saúde — Diretrizes nacionais de assistência ao parto normal, 2017; OMS — Partograma",
    "tags": [
      "partograma",
      "trabalho de parto",
      "variedade de posição"
    ],
    "image": "/images/psumg2025-49.webp"
  },
  {
    "id": "psumg2025-50",
    "topography": "5.1",
    "topic": "Prolapso genital",
    "module": "Ginecologia e Obstetrícia",
    "text": "Em relação à inervação dos músculos do assoalho pélvico e do períneo, assinale a alternativa CORRETA:",
    "options": [
      "(A) O nervo pudendo deixa a pelve através do ligamento uterosacro",
      "(B) O nervo pudendo é o principal nervo sensorial e motor do períneo",
      "(C) O nervo pudendo possui quatro ramos: clitoriano, perineal, retal inferior e vesical",
      "(D) Para o bloqueio do nervo pudendo a referência anatômica é o forâmen ciático"
    ],
    "correctAnswer": 1,
    "explanation": "O nervo pudendo (S2–S4) é o principal nervo sensitivo e motor do períneo, inervando esfíncter anal externo, músculos perineais e pele da vulva.",
    "commentary": "Sai pelo ligamento uterossacro (A): deixa a pelve pelo forame isquiático maior, contorna o ligamento sacroespinhal e entra pelo forame isquiático menor no canal de Alcock.\n\nQuatro ramos incluindo vesical (C): os ramos são retal inferior, perineal e nervo dorsal do clitóris.\n\nReferência para bloqueio (D): é a espinha isquiática, não o forame.",
    "reference": "Netter — Atlas de Anatomia Humana; Moore — Anatomia orientada para a clínica",
    "tags": [
      "nervo pudendo",
      "anatomia pélvica",
      "assoalho pélvico"
    ]
  },
  {
    "id": "psumg2025-51",
    "topography": "5.2",
    "topic": "Isoimunização Rh",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta, 23 anos, sem doenças prévias, retorna após 15 dias, à sua segunda consulta de pré-natal trazendo exames solicitados anteriormente. Encontra-se na consulta atual com 16 semanas e três dias de idade gestacional (confirmada por biometria fetal), sem queixas ginecológicas ou relativas à gestação e com cartão de vacina atualizado. Exames laboratoriais evidenciam: grupo sanguíneo B Rh negativo; glicemia de jejum = 91mg/dL; VDRL = não reator; anti-HIV não reator; HbsAg = não reator; anti-HCV = não reator; HTLV 1 e 2 = não reator; toxoplasmose = IgM negativo, IgG positivo; hemoglobina = 11,5g/dL, hematócrito = 34%, CM = 88fL, HCM = 27pg; urina rotina evidenciando glicosúria (2+ em 4+), urocultura sem crescimento bacteriano, e eletroforese de hemoglobina com padrão AA. Exame físico: Peso = 62Kg, I.M.C. = 22,4Kg/m²; PA = 110x80mmHg, FC = 88bpm; útero-fita = 15cm; B.C.F. = 142bpm; ausência de edemas em membros inferiores. É conduta ADEQUADA a ser indicada nesta consulta de pré-natal:",
    "options": [
      "(A) Antecipação do teste oral de tolerância à glicose de 75g de dextrosol em 2 horas, considerando risco elevado para diabetes gestacional.",
      "(B) Orientações sobre higiene e dieta para prevenção de toxoplasmose e avaliar padrão de hemoglobina paterno.",
      "(C) Prescrição de ferro elementar terapêutico na dose de 160mg e reavaliação dos níveis hematimétricos após 60 dias de tratamento.",
      "(D) Solicitação de Coombs indireto e agendamento de nova consulta de pré-natal em quatro semanas."
    ],
    "correctAnswer": 3,
    "explanation": "Gestante Rh negativo (com parceiro de tipagem desconhecida) deve fazer Coombs indireto; se negativo, repete-se a partir de 28 semanas e faz-se imunoglobulina anti-D nas situações indicadas. As consultas de pré-natal até 28 semanas são mensais. Os demais exames são normais: glicemia < 92, toxoplasmose imune, Hb 11,5 g/dL sem anemia.",
    "commentary": "TOTG antecipado (A): glicosúria na gestação é comum (redução do limiar renal) e não indica antecipar o teste com glicemia de jejum normal.\n\nOrientações de toxoplasmose e hemoglobina paterna (B): a paciente é imune à toxoplasmose (IgG+, IgM−) e tem hemoglobina AA.\n\nFerro terapêutico (C): Hb 11,5 g/dL não é anemia na gestação (< 11); basta a suplementação profilática.",
    "reference": "Ministério da Saúde — Atenção ao pré-natal de baixo risco, Cadernos de Atenção Básica nº 32",
    "tags": [
      "pré-natal",
      "isoimunização Rh",
      "teste de Coombs indireto"
    ]
  },
  {
    "id": "psumg2025-52",
    "topography": "5.2",
    "topic": "Puerpério",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 32 anos, 60 dias após parto por cesareana comparece em consulta de puerpério em Centro de Saúde. Queixa-se que após fissura em mamilo esquerdo sua mama apresenta-se edemaciada, endurecida, com dor intensa e eritema. Apresentou em domicílio dois picos febris de 39 graus, com melhora após uso de dipirona. Devido à fissura, paciente foi orientada por cunhada a só manter aleitamento na mama não fissurada. Ao exame físico: identifica-se mama esquerda com área de 5cm em quadrante supero lateral com endurecimento, dor, calor e vermelhidão. Não são visualizados trajetos fistulosos, secreção purulenta ou pontos de flutuação. Em relação ao caso, assinale a alternativa que apresenta o diagnóstico e a conduta CORRETOS:",
    "options": [
      "(A) Abscesso Lactacional; solicitar ultrassonografia e realizar drenagem cirúrgica.",
      "(B) Ectasia Ductal; prescrever analgésicos e desobstruir o ducto.",
      "(C) Mastite Lactacional; iniciar antibioticoterapia com amoxicilina ou cafalexina, além de incentivar aleitamento em ambas as mamas.",
      "(D) Mastite Lactacional; iniciar antibioticoterapia com ciprofloxacino, além de incentivar aleitamento em ambas as mamas."
    ],
    "correctAnswer": 2,
    "explanation": "Área de mama endurecida, dolorosa, quente e eritematosa, com febre, após fissura e estase (paciente deixou de amamentar daquele lado), sem flutuação ou coleção: mastite lactacional. Conduta: antibiótico com cobertura para S. aureus (cefalexina, amoxicilina-clavulanato ou dicloxacilina), analgésicos e manter o aleitamento — inclusive na mama afetada, pois o esvaziamento é parte do tratamento.",
    "commentary": "Abscesso (A): não há flutuação ou coleção; a ultrassonografia seria pedida se houvesse suspeita.\n\nEctasia ductal (B): ocorre fora da lactação, com secreção e retração mamilar.\n\nCiprofloxacino (D): não é primeira escolha e deve ser evitado na lactação.",
    "reference": "Ministério da Saúde — Cadernos de Atenção Básica nº 23; Academy of Breastfeeding Medicine Protocol #36, 2022",
    "tags": [
      "mastite lactacional",
      "aleitamento materno",
      "puerpério"
    ]
  },
  {
    "id": "psumg2025-53",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Considere uma gestante que manipula alimentos frescos em seu local de trabalho, onde auxilia os cozinheiros no preparo das refeições. No pré-natal, foi advertida quanto aos riscos de contrair algumas doenças, bem como comportamentos que atuam na prevenção desses agravos. Dentre esses agravos, a médica atendente reforçou cuidados em relação à toxoplasmose. Assinale a alternativa CORRETA sobre essa doença:",
    "options": [
      "(A) Numa gestação de 10 semanas, o resultado de avidez elevada sugere que a toxoplasmose aguda ocorreu antes da gestação.",
      "(B) Para evitar a toxoplasmose deve-se afastar essa gestante da manipulação de alimentos cujo preparo envolva ovos e leite não pasteurizado.",
      "(C) Teste de avidez se aplica a casos de toxoplasmose com IgM positivo e IgG negativo, para confirmar se a infecção é recente.",
      "(D) Toxoplasma gondii é uma bactéria de vida intracelular obrigatória, que pode ser transmitida ao feto na gestação."
    ],
    "correctAnswer": 0,
    "explanation": "Alta avidez de IgG indica que a infecção ocorreu há mais de 3–4 meses (conforme o kit). Numa gestação de 10 semanas, alta avidez sugere infecção anterior à concepção, com risco fetal mínimo.",
    "commentary": "Afastar da manipulação de ovos e leite (B): a prevenção se faz com higiene (lavar mãos, frutas e verduras, usar luvas) e evitar carne crua; não exige afastamento do trabalho.\n\nAvidez com IgM+ e IgG− (C): a avidez avalia a IgG; só se aplica quando IgG e IgM são positivas.\n\nBactéria (D): o Toxoplasma gondii é protozoário.",
    "reference": "Ministério da Saúde — Protocolo de notificação e investigação: toxoplasmose gestacional e congênita, 2018; FEBRASGO",
    "tags": [
      "toxoplasmose",
      "teste de avidez",
      "pré-natal"
    ]
  },
  {
    "id": "psumg2025-54",
    "topography": "5.1",
    "topic": "Sangramento uterino anormal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 45 anos, com história de ciclos menstruais regulares, apresenta sangramento uterino anormal (SUA) intermitente nos últimos seis meses. Foi realizada biópsia de endométrio que revelou hiperplasia endometrial simples sem atipias. Após exclusão de malignidade, qual seria A MELHOR ESTRATÉGIA de manejo a longo prazo no seguimento ambulatorial, levando-se em conta fatores de risco para recorrência?",
    "options": [
      "(A) Ablação endometrial seguida de monitoramento anual.",
      "(B) Administração contínua de progestágenos orais por seis meses.",
      "(C) Inserção de sistema intrauterino de levonorgestrel (SIU-LNG).",
      "(D) Tratamento com estrogênio conjugado seguido de nova biópsia."
    ],
    "correctAnswer": 2,
    "explanation": "Hiperplasia endometrial sem atipia: o tratamento de primeira linha é progestagênio, sendo o SIU de levonorgestrel a opção preferida por maior taxa de regressão e menor recorrência, com biópsias de controle a cada 6 meses.",
    "commentary": "Ablação endometrial (A): não é indicada na hiperplasia, pois impede a vigilância do endométrio.\n\nProgestágeno oral por 6 meses (B): é alternativa, menos eficaz que o SIU-LNG e com menor adesão.\n\nEstrogênio conjugado (D): estimula o endométrio e pioraria a hiperplasia.",
    "reference": "RCOG/BSGE Green-top Guideline 67 — Management of Endometrial Hyperplasia, 2016; FEBRASGO",
    "tags": [
      "hiperplasia endometrial",
      "SIU de levonorgestrel",
      "sangramento uterino anormal"
    ]
  },
  {
    "id": "psumg2025-55",
    "topography": "5.1",
    "topic": "Endometriose",
    "module": "Ginecologia e Obstetrícia",
    "text": "A dor pélvica e abdominal baixa é uma das queixas mais comuns em atendimento de urgência e nos ambulatórios, sendo divididas em dois grandes grupos: aguda, geralmente iniciada há uma semana e crônica. Esta última pode ter origem visceral, somática ou mista, podendo se apresentar de várias formas. Sobre este grupo de dor pélvica crônica, assinale a alternativa ERRADA:",
    "options": [
      "(A) A ciclicidade da dor conforme o ciclo menstrual, a localização através de questionários validados por Sociedades de Especialidade e as escalas de dor aprimoram a avaliação na busca do diagnóstico e de melhor terapêutica",
      "(B) A história obstétrica deve ser anotada, embora tenha mais relevância para casos de dor aguda, sendo incomum que a paciente apresente dor pélvica ou genital crônica em consequência de partos",
      "(C) A postura e a marcha são parte importante do exame físico e qualquer assimetria pode refletir distúrbios musculoesqueléticos",
      "(D) Há associação significativa entre a dor pélvica crônica e o abuso físico, emocional ou sexual, devendo ser sempre pesquisados sintomas de depressão que podem estar envolvidos na causa ou na consequência da dor pélvica"
    ],
    "correctAnswer": 1,
    "explanation": "A história obstétrica é relevante na dor pélvica crônica: trauma perineal, episiotomia, lesões do assoalho pélvico e cesáreas (aderências, endometriose de cicatriz, nicho/istmocele) são causas conhecidas de dor pélvica e genital crônica. A afirmação B está ERRADA.",
    "commentary": "Ciclicidade, questionários e escalas (A), postura e marcha (C) e associação com abuso e depressão (D): são elementos corretos e recomendados na avaliação da dor pélvica crônica.",
    "reference": "FEBRASGO — Dor pélvica crônica; ACOG Practice Bulletin 218, 2020",
    "tags": [
      "dor pélvica crônica",
      "anamnese ginecológica",
      "assoalho pélvico"
    ]
  },
  {
    "id": "psumg2025-56",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 20 anos, primigesta, admitida na maternidade com idade gestacional de 39 semanas, em trabalho de parto. Ao realizar toque vaginal foi identificado colo uterino com 10cm de dilatação, bolsa rota, feto no plano zero de De Lee apresentando variedade de apresentação OTD (occipito transverso direita) identificado sutura sagital mais próxima à sínfise púbica e distante do sacro. Paciente não deseja analgesia. Diante deste quadro, é CORRETO afirmar:",
    "options": [
      "(A) Aguardar até 1 hora para a expulsão fetal, caso não ocorra dentro deste período indicar cesareana.",
      "(B) Identificado assinclitismo anterior que impossibilita o parto vaginal, devendo ser indicada cesareana de imediato.",
      "(C) O assinclitismo posterior pode ser transitório, podendo-se aguardar a descida da apresentação e parto vaginal com acompanhamento da evolução.",
      "(D) Por se tratar de feto em posição transversa em período expulsivo, deve ser indicado fórceps de Simpson e parto vaginal."
    ],
    "correctAnswer": 2,
    "explanation": "Sutura sagital próxima ao púbis e distante do sacro significa que o parietal posterior se apresenta primeiro: assinclitismo posterior (de Litzmann). É um mecanismo frequentemente transitório e fisiológico de acomodação na pelve; pode-se aguardar a descida e o parto vaginal com acompanhamento.",
    "commentary": "Prazo fixo de 1 hora (A): na primípara sem analgesia, o período expulsivo pode durar até 2–3 horas sem que isso seja anormal.\n\nAssinclitismo anterior (B): é quando a sutura se aproxima do sacro; e não impossibilita o parto vaginal.\n\nFórcipe de Simpson (D): não há indicação; além disso, variedades transversas exigem fórceps de rotação (Kielland), não Simpson.",
    "reference": "Rezende — Obstetrícia, 14ª ed.; Zugaib Obstetrícia",
    "tags": [
      "assinclitismo",
      "mecanismo de parto",
      "período expulsivo"
    ]
  },
  {
    "id": "psumg2025-57",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Você atende na UBS paciente de 42 anos que apresenta os seguintes exames: Citologia cervical: Lesão intra-epitelial de alto grau (HSIL) Biópsia de colo: Neoplasia intra-epitelial grau III (NIC III), Foi submetida à conização há 45 dias e a peça cirúrgica apresenta o seguinte laudo: Neoplasia intra-epitelial grau III (NIC III). Ausência de sinais de invasão com margens cirúrgicas livres A MELHOR CONDUTA para acompanhamento pós-conização é realizar:",
    "options": [
      "(A) Citologia 12 meses após o procedimento. Se a citologia for negativa passar para citologia trienal.",
      "(B) Citologia 6 e 12 meses após o procedimento. Se as citologias forem negativas passar para citologia anual até completar cinco anos do tratamento.",
      "(C) Citologia 6, 12, 18 e 24 meses após o procedimento. Se as citologias forem negativas passar para citologia trienal.",
      "(D) Citologia em 3, 6, 9 e 12 meses após o procedimento. Se as citologias forem negativas passar para citologia anual até completar cinco anos do tratamento."
    ],
    "correctAnswer": 1,
    "explanation": "Após conização por NIC III com margens livres, as diretrizes do INCA recomendam citologia 6 e 12 meses após o procedimento e, se negativas, citologia anual até completar 5 anos do tratamento, retornando depois ao rastreio trienal.",
    "commentary": "Alternativas A, C e D: trazem intervalos diferentes dos recomendados.",
    "reference": "INCA — Diretrizes brasileiras para o rastreamento do câncer do colo do útero, 2ª ed., 2016",
    "tags": [
      "NIC III",
      "conização",
      "seguimento pós-tratamento"
    ]
  },
  {
    "id": "psumg2025-58",
    "topography": "5.2",
    "topic": "Placenta prévia",
    "module": "Ginecologia e Obstetrícia",
    "text": "O acretismo placentário se caracteriza pela aderência anormal do trofoblasto ao miométrio uterino. Atualmente, se apresenta como uma etiologia de incidência crescente e de elevada letalidade por hemorragia. Entre as alternativas abaixo, assinale aquela que NÃO apresenta fatores de risco para o acretismo placentário:",
    "options": [
      "(A) Cesareana e infecção endometrial após o aborto",
      "(B) Curetagem uterina e miomectomia",
      "(C) Gestação por fertilização in vitro e placenta prévia",
      "(D) Gravidez heterotópica e infecção do trato urinário"
    ],
    "correctAnswer": 3,
    "explanation": "Os fatores de risco de acretismo placentário são cicatrizes ou danos endometriais: cesárea anterior (principal, sobretudo com placenta prévia), curetagens, miomectomia, endometrite, ablação, idade materna avançada e reprodução assistida. Gravidez heterotópica e infecção urinária não são fatores de risco.",
    "commentary": "Cesárea e endometrite pós-aborto (A), curetagem e miomectomia (B), FIV e placenta prévia (C): são todos fatores de risco reconhecidos.",
    "reference": "FIGO Consensus Guidelines on Placenta Accreta Spectrum, 2018; FEBRASGO",
    "tags": [
      "acretismo placentário",
      "placenta prévia",
      "cesárea"
    ]
  },
  {
    "id": "psumg2025-59",
    "topography": "5.1",
    "topic": "Climatério e menopausa",
    "module": "Ginecologia e Obstetrícia",
    "text": "Assinale a alternativa CORRETA quanto ao período de transição menopausica.",
    "options": [
      "(A) Durante a fase inicial de transição menopausica, os níveis de progesterona são mais baixos quando comparados aos de mulheres na meia idade reprodutiva. Entretanto, os níveis de testosterona não variam significativamente.",
      "(B) Mulheres na pós-menopausa com sangramento uterino anormal e com espessura endometrial à ultrassonografia > 4mm de espessura não têm indicação de realizar biópsia de endométrio.",
      "(C) O risco de fraturas decorrente de osteoporose não depende da massa óssea no momento da menopausa, mas da taxa de perda óssea logo após a menopausa.",
      "(D) Os níveis de SHBG (globulina ligadora de hormônios sexuais) aumentam após a menopausa, o que pode aumentar a fração livre dos esteróides. Com relação ao esteróide de origem supra-renal (SDHEA - sulfato de dehidroepiandrosterona) é observada redução nos seus níveis com o avançar da idade"
    ],
    "correctAnswer": 0,
    "explanation": "Na transição menopausal inicial, a função lútea piora (ciclos anovulatórios ou com fase lútea insuficiente), e a progesterona é menor que na meia-idade reprodutiva. A testosterona cai de forma gradual com a idade e não muda significativamente na transição.",
    "commentary": "Eco > 4 mm sem biópsia (B): sangramento pós-menopausa com endométrio > 4 mm indica avaliação histológica.\n\nRisco de fratura independente da massa óssea (C): o pico de massa óssea e a massa na menopausa são determinantes importantes do risco.\n\nSHBG aumenta (D): após a menopausa a SHBG diminui, aumentando a fração livre de androgênios.",
    "reference": "Speroff Clinical Gynecologic Endocrinology, 9ª ed.; STRAW+10",
    "tags": [
      "transição menopausal",
      "progesterona",
      "climatério"
    ]
  },
  {
    "id": "psumg2025-60",
    "topography": "5.1",
    "topic": "Prolapso genital",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 55 anos, hígida, com menopausa aos 50 anos vem à Unidade Básica de Saúde com queixa de sensação de peso em baixo ventre. Ao exame físico, foi identificado prolapso de parede vaginal anterior +3cm e prolapso da posterior +2cm. Em relação a este caso, assinale a alternativa CORRETA:",
    "options": [
      "(A) O tratamento cirúrgico com colpoplastia anterior e colpoperineoplastia são suficientes para correção do prolapso, entretanto, a paciente pode vir a apresentar incontinência urinária de esforço posteriormente.",
      "(B) O tratamento com mudanças de hábitos de vida e fisioterapia de assoalho pélvico tem altas taxas de sucesso neste caso.",
      "(C) O uso de estrogênio tópico melhora o trofismo genital e por aumentar o tônus muscular pode reverter o prolapso.",
      "(D) O uso de pessário associado a estrogenioterapia local e fisioterapia para assoalho pélvico deve ser a primeira escolha para a paciente por ser conservador e de menor risco."
    ],
    "correctAnswer": 0,
    "explanation": "Prolapso sintomático de paredes anterior (+3) e posterior (+2) sem prolapso apical significativo: a correção cirúrgica (colporrafia anterior e colpoperineoplastia) resolve o prolapso, mas pode desmascarar incontinência urinária de esforço oculta, que deve ser discutida antes da cirurgia.",
    "commentary": "Fisioterapia com alta taxa de sucesso (B): ajuda em prolapsos leves; em estágio III, o benefício é limitado.\n\nEstrogênio tópico revertendo o prolapso (C): melhora o trofismo, mas não corrige o prolapso.\n\nPessário como primeira escolha obrigatória (D): é opção válida, mas não é a única nem obrigatória como primeira escolha; depende da preferência da paciente.",
    "reference": "FEBRASGO — Prolapso genital; IUGA/ICS",
    "tags": [
      "prolapso genital",
      "colpoplastia",
      "incontinência urinária oculta"
    ]
  },
  {
    "id": "psumg2025-61",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Considerando a Portaria GM/MS Nº 3.148, de 06 de fevereiro de 2024, que estabelece a lista nacional de notificação compulsória de doenças, agravos e eventos de Saúde Pública, nos serviços de saúde públicos e privados em todo o território nacional, assinale abaixo a opção em que TODAS AS DOENÇAS são de notificação imediata, em até 24 horas nos níveis de gestão municipal, estadual e federal.",
    "options": [
      "(A) Casos de dengue, difteria, leptospirose",
      "(B) Influenza humana produzida por novo subtipo viral, febre hemorrágica por ebola, tuberculose",
      "(C) Malária na região extra amazônica, raiva humana, febre amarela",
      "(D) Sarampo, rubéola, leishmaniose visceral"
    ],
    "correctAnswer": 2,
    "explanation": "Pela Portaria GM/MS nº 3.148/2024, são de notificação imediata (em até 24 horas) para as três esferas: malária na região extra-amazônica, raiva humana e febre amarela, entre outros.",
    "commentary": "Dengue (A): casos comuns são de notificação semanal (óbitos são imediatos).\n\nTuberculose (B): notificação semanal.\n\nLeishmaniose visceral (D): notificação semanal.",
    "reference": "Portaria GM/MS nº 3.148/2024 (Lista Nacional de Notificação Compulsória)",
    "tags": [
      "notificação compulsória",
      "vigilância epidemiológica",
      "doenças de notificação imediata"
    ]
  },
  {
    "id": "psumg2025-62",
    "topography": "15",
    "module": "Saúde Coletiva",
    "text": "Segundo a Resolução De Diretoria Colegiada - RDC n° 406/2020 da Agência Nacional de Vigilância Sanitária – Anvisa, a farmacovigilância se refere a ciência e atividades relativas à detecção, avaliação, compreensão e prevenção de Eventos Adversos ou quaisquer outros problemas relacionados a medicamentos. Dentre as afirmações abaixo, qual se encaixa MELHOR nesta atividade?",
    "options": [
      "(A) A farmacovigilância não aborda problemas de qualidade, uso não aprovado e abuso de medicamentos",
      "(B) O Sistema Nacional de Vigilância de eventos supostamente atribuíveis à vacinação ou imunização foi criado em 1992, pelo Programa Nacional de Imunizações, antes da criação da Anvisa, portanto, as vacinas não estão sujeitas ao monitoramento de segurança no escopo da farmacovigilância",
      "(C) O VigiMed é o sistema disponibilizado pela Anvisa para que cidadãos, profissionais de saúde, detentores de registro de medicamentos e patrocinadores de estudos possam reportar suspeitas de eventos adversos relacionados apenas a medicamentos",
      "(D) Os sistemas de notificação voluntária geram o maior volume de informações, com baixo custo de manutenção, e permitem a identificação precoce de sinais de segurança relacionados aos medicamentos. Constituem a base dos sistemas nacionais de farmacovigilância"
    ],
    "correctAnswer": 3,
    "explanation": "A notificação voluntária (espontânea) de suspeitas de eventos adversos é a base dos sistemas nacionais de farmacovigilância: gera o maior volume de informação, tem baixo custo e permite detectar sinais de segurança precocemente, apesar da subnotificação.",
    "commentary": "Não aborda qualidade e uso não aprovado (A): a farmacovigilância inclui desvios de qualidade, uso off-label, abuso, erros de medicação e inefetividade.\n\nVacinas fora da farmacovigilância (B): vacinas também estão sujeitas ao monitoramento de segurança.\n\nVigiMed só para medicamentos (C): também recebe notificações de vacinas.",
    "reference": "ANVISA — RDC nº 406/2020; Guia de Farmacovigilância",
    "tags": [
      "farmacovigilância",
      "eventos adversos",
      "ANVISA"
    ]
  },
  {
    "id": "psumg2025-63",
    "topography": "2.2",
    "topic": "Febre reumática",
    "module": "Saúde Coletiva",
    "text": "A Febre Reumática (FR) é a principal causa de cardiopatia adquirida entre 5 anos e 15 anos (infância e adolescência) no Brasil. Com relação à sua prevenção, é CORRETO afirmar:",
    "options": [
      "(A) A profilaxia primária com a penicilina G benzatina previne a recorrência e a progressão da doença, além de diminuir a gravidade e a mortalidade relacionadas à doença.",
      "(B) Carência de atendimento médico, condições precárias de saneamento e higiene e aglomerados populacionais estão associados à incidência de FR.",
      "(C) Esforços têm sido realizados para a produção de vacinas contra o S. pyogenes, a fim de reduzir a incidência e prevalência da FR no país. Um facilitador na produção delas é a baixa diversidade de cepas causadoras da doença.",
      "(D) O tratamento precoce das faringotonsilites estreptocócicas configura importante forma de prevenção do desenvolvimento da FR. O uso da penicilina G benzatina na prevenção primária não tem apresentado resultados satisfatórios devido ao surgimento de resistência antibiótica."
    ],
    "correctAnswer": 1,
    "explanation": "A febre reumática é doença associada à pobreza: aglomeração domiciliar, condições precárias de higiene e acesso limitado ao atendimento médico (para tratar a faringite estreptocócica) aumentam sua incidência.",
    "commentary": "Profilaxia primária evita recorrência (A): quem previne recorrência é a profilaxia secundária; a primária trata a faringite para evitar o primeiro surto.\n\nBaixa diversidade de cepas (C): a grande diversidade de cepas (proteína M) é justamente o obstáculo às vacinas.\n\nResistência à penicilina (D): o estreptococo do grupo A continua sensível à penicilina.",
    "reference": "SBC — Diretrizes brasileiras para o diagnóstico, tratamento e prevenção da febre reumática, 2009; SBP",
    "tags": [
      "febre reumática",
      "prevenção",
      "determinantes sociais da saúde"
    ]
  },
  {
    "id": "psumg2025-64",
    "topography": "1.3",
    "topic": "Otite média aguda",
    "module": "Pediatria",
    "text": "Criança de 3 anos de idade chega à Unidade Básica de Saúde com quadro de otalgia intensa à direita, de início súbito e acompanhada de febre, há três dias. Ao realizar exame físico, nota-se uma hiperemia importante e abaulamento da membrana timpânica direita, temperatura axilar de 39.5°C, sem outras alterações. Com relação à indicação de antibioticoterapia para esta criança, é CORRETO afirmar:",
    "options": [
      "(A) Deve ser adotada conduta expectante e só iniciar antibióticos se houver evolução para otorreia",
      "(B) Está indicado o uso de antibióticos e pode ser utilizado amoxicilina por via oral",
      "(C) Estaria recomendada somente se houvesse comprometimento bilateral",
      "(D) Não está indicada, pois a maioria dos casos, considerando a faixa etária e as condições clínicas da criança, têm melhora espontânea"
    ],
    "correctAnswer": 1,
    "explanation": "Otite média aguda em criança de 3 anos com otalgia intensa e febre de 39,5 °C: sintomas graves (dor moderada a intensa ou febre ≥ 39 °C) indicam antibiótico imediato, mesmo unilateral e acima de 2 anos. A primeira escolha é amoxicilina oral.",
    "commentary": "Conduta expectante (A e D): é opção em casos leves (> 2 anos, unilateral, sem sinais de gravidade), o que não é o caso.\n\nSó se bilateral (C): bilateralidade é critério em menores de 2 anos; aqui o critério é a gravidade.",
    "reference": "SBP — Otite média aguda, 2021; AAP Clinical Practice Guideline on AOM, 2013",
    "tags": [
      "otite média aguda",
      "amoxicilina",
      "antibioticoterapia"
    ]
  },
  {
    "id": "psumg2025-65",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Sobre os princípios do Sistema Único de Saúde (SUS) no Brasil, considere as afirmativas a seguir: I. O princípio da universalidade garante que todos os cidadãos brasileiros têm direito a acesso aos serviços de saúde, independentemente de sua situação econômica ou social. II. A iniciativa privada poderá participar do Sistema Único de Saúde (SUS), em caráter complementar, devendo a prestação do serviço ser voluntária. III. O princípio da equidade defende que todos devem receber o mesmo tratamento, independentemente de suas necessidades individuais. IV. A integralidade busca garantir ao indivíduo uma assistência à saúde que transcenda a prática curativa, contemplando o indivíduo em todos os níveis de atenção e considerando o sujeito inserido em um contexto social, familiar e cultural. Estão CORRETAS as afirmativas:",
    "options": [
      "(A) Apenas I e II",
      "(B) Apenas I, II e IV",
      "(C) Apenas I e IV",
      "(D) Apenas III e IV"
    ],
    "correctAnswer": 1,
    "explanation": "I (correta): universalidade é acesso a todos, independentemente de condição econômica ou social. II (correta): a iniciativa privada participa do SUS de forma complementar (contrato ou convênio), e a participação é facultativa. IV (correta): integralidade contempla todos os níveis de atenção e o sujeito em seu contexto. III (incorreta): equidade é tratar desigualmente os desiguais, conforme suas necessidades.",
    "commentary": "Alternativas A, C e D: excluem afirmativas corretas ou incluem a III, que descreve igualdade e não equidade.",
    "reference": "Constituição Federal de 1988, arts. 196–199; Lei nº 8.080/1990",
    "tags": [
      "princípios do SUS",
      "equidade",
      "saúde suplementar"
    ]
  },
  {
    "id": "psumg2025-66",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Pediatria",
    "text": "Ao ensinar sobre a reidratação oral para crianças com diarreia, qual das seguintes orientações para agentes comunitários de saúde está CORRETA?",
    "options": [
      "(A) Administrar soluções de reidratação oral (SRO) específicas para a diarreia, seguindo as instruções de preparo e administração recomendadas pelas receitas caseiras.",
      "(B) Instruir os pais a interromper a alimentação normal da criança até que a diarreia cesse completamente.",
      "(C) Recomendar o uso de sucos de frutas naturais ou bebidas esportivas como substituto para soluções farmacológicas de reidratação oral.",
      "(D) Reconhecer sinais de alerta e orientar familiares para identifica-los: piora na diarreia (aumento da frequência e/ou do volume), vômitos repetidos, muita sede, recusa de alimentos, sangue nas fezes, diminuição da diurese."
    ],
    "correctAnswer": 3,
    "explanation": "Na orientação aos agentes comunitários sobre diarreia, é fundamental ensinar os sinais de alerta que indicam retorno imediato: piora da diarreia, vômitos repetidos, muita sede, recusa alimentar, sangue nas fezes e diminuição da diurese.",
    "commentary": "Receitas caseiras (A): a SRO deve seguir o preparo padronizado do envelope; o soro caseiro só é alternativa quando não há SRO.\n\nSuspender a alimentação (B): a alimentação deve ser mantida.\n\nSucos e bebidas esportivas (C): têm osmolaridade inadequada e podem piorar a diarreia.",
    "reference": "Ministério da Saúde — Manejo do paciente com diarreia, 2023",
    "tags": [
      "diarreia",
      "reidratação oral",
      "agentes comunitários de saúde"
    ]
  },
  {
    "id": "psumg2025-67",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Saúde Coletiva",
    "text": "Qual alternativa contém CORRETAMENTE ações pertinentes à esfera pública considerando o conceito de vigilância da saúde ambiental?",
    "options": [
      "(A) Encaminhar às autoridades competentes a avaliação dos impactos à saúde causados pela exposição a poluentes do ar, como partículas finas e gases.",
      "(B) Garantir o abastecimento de água potável para populações em situação de vulnerabilidade social e ambiental.",
      "(C) Identificar, caracterizar e acompanhar a saúde de populações expostas a contaminantes e notificar judicialmente os responsáveis pela contaminação.",
      "(D) Monitorar a exposição da população ou de trabalhadores a substâncias químicas tóxicas como: agrotóxicos, amianto, mercúrio, benzeno e chumbo."
    ],
    "correctAnswer": 3,
    "explanation": "A vigilância em saúde ambiental monitora a exposição humana a fatores ambientais de risco — inclusive substâncias químicas (agrotóxicos, amianto, mercúrio, benzeno, chumbo) — por meio de programas como o Vigipeq e o Vigiagua.",
    "commentary": "Encaminhar avaliação de poluentes a outras autoridades (A): a avaliação de impactos é atribuição da própria vigilância.\n\nGarantir abastecimento de água (B): é atribuição do saneamento; a vigilância monitora a qualidade da água.\n\nNotificar judicialmente responsáveis (C): não é atribuição da vigilância em saúde ambiental.",
    "reference": "Ministério da Saúde — Vigilância em Saúde Ambiental (Vigiagua, Vigiar, Vigipeq); Instrução Normativa nº 1/2005",
    "tags": [
      "vigilância em saúde ambiental",
      "substâncias químicas",
      "saúde do trabalhador"
    ]
  },
  {
    "id": "psumg2025-68",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "As lesões de trânsito são importante problema de saúde pública global, situando-se entre as dez principais causas de morte em países de baixa e média renda e a sexta causa de DALY (Disability Adjusted Life Years - Anos de vida perdidos ajustados por incapacidade). Sobre as lesões de trânsito no Brasil assinale a alternativa CORRETA:",
    "options": [
      "(A) Fatores humanos são preponderantes como causa das lesões de trânsito, sendo que as condições das vias de circulação, a visibilidade e os defeitos nos veículos contribuem em pequena proporção na ocorrência de acidentes.",
      "(B) Lesões no trânsito podem ser evitadas, para isso basta que todos, pedestres e motoristas sigam corretamente a legislação brasileira relacionada ao trânsito.",
      "(C) Motoristas de automóveis e caminhões, motociclistas e ciclistas são as principais vítimas no trânsito.",
      "(D) O perfil das vítimas fatais de motociclistas em lesões no trânsito é predominantemente do sexo masculino, isso porque as mulheres são mais prudentes no trânsito."
    ],
    "correctAnswer": 0,
    "explanation": "Na análise das lesões de trânsito, os fatores humanos (velocidade, álcool, desatenção, não uso de capacete ou cinto) são os mais frequentemente implicados; condições da via e defeitos veiculares contribuem em menor proporção.",
    "commentary": "Basta seguir a legislação (B): a prevenção exige também medidas de engenharia de tráfego, veicular, fiscalização e educação.\n\nMotoristas como principais vítimas (C): no Brasil, motociclistas e pedestres são as principais vítimas fatais.\n\nMulheres mais prudentes (D): o predomínio masculino é real, mas atribuí-lo a prudência é juízo sem base epidemiológica — reflete exposição e comportamento de risco.",
    "reference": "Ministério da Saúde — Saúde Brasil; OMS — Global Status Report on Road Safety, 2023",
    "tags": [
      "lesões de trânsito",
      "causas externas",
      "epidemiologia"
    ]
  },
  {
    "id": "psumg2025-69",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Estudante do sexo masculino de 17 anos de idade, iniciou no dia 30/07/2024 com um quadro de tosse, cefaleia, mialgia e no dia 04/08/2024 apresentou exantema em todo corpo. Havia viajado para a Inglaterra e retornado ao Brasil no dia 28/07/2024. Não frequentou escola após seu retorno. O exame de biologia molecular (RT-PCR) teve resultado detectável para vírus do sarampo. Havia recebido a última dose da vacina tríplice viral em 2012. Com relação a este caso é correto afirmar:",
    "options": [
      "(A) A primeira medida a ser tomada é repetir o exame de biologia molecular, porque provavelmente deve se tratar de exame falso positivo, considerando o estado vacinal do adolescente.",
      "(B) Devem ser considerados contatos do caso as pessoas que estiveram próximas ao adolescente quatro dias antes e quatro dias após o início do exantema.",
      "(C) Os passageiros dos mesmos voos que o paciente realizou não devem ser considerados como contatos, uma vez que durante o período da viagem ele estava assintomático.",
      "(D) Os contatos do adolescente devem ser monitorados pelo período de dois meses."
    ],
    "correctAnswer": 1,
    "explanation": "O sarampo é transmitido de 4 a 6 dias antes até 4 dias após o início do exantema. São considerados contatos os que estiveram próximos ao caso nesse período (a banca usou 4 dias antes e 4 dias após o exantema).",
    "commentary": "Repetir o RT-PCR (A): o resultado detectável confirma o caso; a vacinação não exclui sarampo (falha vacinal).\n\nPassageiros do voo (C): o adolescente viajou na fase prodrômica, quando já transmite; os passageiros devem ser investigados.\n\nMonitorar por 2 meses (D): o acompanhamento dos contatos é de 21 dias (até 30 em algumas situações).",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde, 6ª ed., 2023 — Sarampo",
    "tags": [
      "sarampo",
      "vigilância epidemiológica",
      "bloqueio vacinal"
    ]
  },
  {
    "id": "psumg2025-70",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Analise o texto: \"Jeca Tatu era um pobre caboclo que morava no mato, numa casinha de sapé. Vivia na maior pobreza, em companhia da mulher, muito magra e feia e de vários filhinhos pálidos e tristes... Ele não é assim, ele está assim... Examinando-lhe o sangue assombra em pobreza...\" (Urupês Monteiro Lobato, 1914). Este personagem serviu como referência para a denominação de uma doença que após mais de um século, ainda atinge milhões de pessoas em todo o mundo e é considerado pela Organização Mundial da Saúde, como uma doença tropical negligenciada. Assinale a alternativa que apresenta CORRETAMENTE esta doença:",
    "options": [
      "(A) Amebíase",
      "(B) Ancilostomíase",
      "(C) Ascaridíase",
      "(D) Estrongiloidíase"
    ],
    "correctAnswer": 1,
    "explanation": "O Jeca Tatu de Monteiro Lobato, pálido e sem energia, tornou-se símbolo da ancilostomíase (amarelão), que causa anemia ferropriva crônica por perda de sangue intestinal. Lobato reescreveu o personagem com a frase \"ele não é assim, ele está assim\", após conhecer a causa da doença.",
    "commentary": "Amebíase (A), ascaridíase (C) e estrongiloidíase (D): não são associadas ao personagem e não têm a anemia crônica como marca.",
    "reference": "Fiocruz — História da ancilostomíase no Brasil; OMS — Doenças tropicais negligenciadas",
    "tags": [
      "ancilostomíase",
      "doenças tropicais negligenciadas",
      "parasitoses intestinais"
    ]
  },
  {
    "id": "psumg2025-71",
    "topography": "15",
    "topic": "Ética médica",
    "module": "Saúde Coletiva",
    "text": "FDS, 25 anos, sexo masculino, solteiro, agricultor, com relato de familiares de ter ingerido composto organofosforado após desentendimento familiar. O paciente foi encontrado desacordado e encaminhado à unidade de emergência no município de Belo Horizonte. Apresentava rebaixamento do nível de consciência (Escala de Coma de Glasgow: 2/15), sialorreia intensa, sudorese, miose, ptose palpebral, bradicardia com hipotensão arterial. Apesar de todas as medidas tomadas ele evoluiu para óbito cerca de uma hora após dar entrada no Pronto Socorro. Assinale a alternativa que apresenta a atitude CORRETA do médico da unidade de emergência - que constatou o óbito em relação a Declaração de óbito (DO) para esse paciente:",
    "options": [
      "(A) Preencher a DO, colocando o suicídio como provável doença ou estado morbido que causou diretamente a morte, sendo importante esta citação para fins epidemiológicos.",
      "(B) Preencher a DO, colocando como condição significativa que contribuiu para a morte, não relacionada diretamente à causa do óbito, provável depressão.",
      "(C) Não preencher a DO, devendo encaminhar o corpo para o Instituto Médico Legal.",
      "(D) Preencher a DO, colocando como a doença ou estado mórbido que causou diretamente a morte: autointoxicação por exposição, intencional, a organofosforado."
    ],
    "correctAnswer": 2,
    "explanation": "Morte por causa externa (intoxicação intencional por organofosforado — suicídio) é morte violenta: a Declaração de Óbito deve ser emitida pelo médico legista. O médico assistente não preenche a DO e encaminha o corpo ao Instituto Médico Legal.",
    "commentary": "Alternativas A, B e D: propõem que o médico da emergência preencha a DO, o que não lhe cabe em morte violenta, mesmo com a causa conhecida.",
    "reference": "Ministério da Saúde/CFM — A declaração de óbito: documento necessário e importante, 3ª ed., 2009; Resolução CFM nº 1.779/2005",
    "tags": [
      "declaração de óbito",
      "morte violenta",
      "IML"
    ]
  },
  {
    "id": "psumg2025-72",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "A obesidade é uma condição crônica não transmissível (DCNT) de origem multifatorial e complexa, sendo considerada grave problema de saúde pública no mundo. Sobre as inúmeras e reconhecidas repercussões da obesidade, sabe-se que ela aparece como um importante fator de risco para outras doenças crônicas não transmissíveis (DCNTs). Sobre a situação da obesidade no Brasil, assinale a assertiva CORRETA:",
    "options": [
      "(A) Apresenta-se como fator de risco para as principais DCNTs mais prevalentes no Brasil (doenças cardiovasculares, diabetes, neoplasias malignas).",
      "(B) Na população adulta, observa-se maior prevalência de excesso de peso e obesidade nas mulheres de melhor nível sócio econômico.",
      "(C) O aumento expressivo de casos de sobrepeso e obesidade, considerado em níveis epidêmicos, se deve à ausência de políticas públicas no país de prevenção e tratamento desta condição.",
      "(D) O consumo de alimentos ultraprocessados, estilo de vida ou uso de alguns medicamentos são fatores que levam à obesidade, não havendo interferência de fatores genéticos."
    ],
    "correctAnswer": 0,
    "explanation": "A obesidade é fator de risco para as principais DCNT no Brasil: doenças cardiovasculares, diabetes tipo 2 e diversos cânceres.",
    "commentary": "Mais prevalente em mulheres de maior renda (B): entre mulheres brasileiras, a obesidade é mais frequente nas de menor escolaridade e renda.\n\nAusência de políticas públicas (C): existem políticas (Guia Alimentar, PNAN, linha de cuidado); a epidemia é multifatorial.\n\nSem fatores genéticos (D): a genética tem papel relevante, interagindo com o ambiente.",
    "reference": "Ministério da Saúde — Vigitel Brasil 2023; Plano de Ações Estratégicas para o Enfrentamento das DCNT 2021–2030",
    "tags": [
      "obesidade",
      "doenças crônicas não transmissíveis",
      "epidemiologia"
    ]
  },
  {
    "id": "psumg2025-73",
    "topography": "10",
    "topic": "Dengue",
    "module": "Clínica Médica",
    "text": "Mulher de 66 anos de idade, residente em município onde está ocorrendo epidemia de dengue. é atendida em uma Unidade Básica de Saúde com quadro de febre, mal estar e cefaleia de início há três dias. Em uso de rivaroxabana há dois meses, devido a trombose venosa profunda em membro inferior. Ao exame físico, apresentava-se desidratada, com PA = 120x80mmHg, FC = 100bpm. Sem alterações à ausculta cardíaca e pulmonar. No hemograma foi observado hematócrito = 54,3% (Valor de Referência (VR) para mulheres = 35% a 45%) e plaquetas = 43.000células/mm³ (VR = 150.000 a 400.000células/mm³). Sobre o atendimento desta paciente dentro da Rede de Atenção à Saúde, é CORRETO afirmar:",
    "options": [
      "(A) Deverá ser solicitada internação hospitalar em leito de enfermaria.",
      "(B) Deverá ser solicitada internação hospitalar em leito de Unidade de Terapia Intensiva.",
      "(C) Ela deverá ser acompanhada na UBS com agendamento de retorno diário, até 24 horas após o desaparecimento da febre, para avaliação clinica, realização de hemograma e dosagem de RNI para acompanhamento do estado da coagulação.",
      "(D) Ela deverá ser acompanhada na UBS com agendamento de retorno para reavaliação clínica no dia de melhora da febre, e caso não haja defervescência, retornar no quinto dia da doença."
    ],
    "correctAnswer": 0,
    "explanation": "Dengue com hemoconcentração (Ht 54%) e plaquetopenia (43.000), em idosa desidratada e anticoagulada com rivaroxabana: tem condição clínica especial e risco de sangramento grave. Mesmo sem choque, deve ser internada em enfermaria para hidratação venosa e monitorização (grupo C pela alteração laboratorial e risco), ajustando a anticoagulação.",
    "commentary": "UTI (B): reservada ao grupo D (choque, sangramento grave, disfunção de órgãos).\n\nAcompanhamento na UBS (C e D): hematócrito elevado e plaquetas baixas em paciente anticoagulada não permitem manejo ambulatorial.",
    "reference": "Ministério da Saúde — Dengue: diagnóstico e manejo clínico, adulto e criança, 6ª ed., 2024",
    "tags": [
      "dengue",
      "anticoagulação",
      "hemoconcentração",
      "classificação de risco"
    ]
  },
  {
    "id": "psumg2025-74",
    "topography": "15",
    "topic": "Imunização",
    "module": "Saúde Coletiva",
    "text": "As vacinas foram inicialmente desenvolvidas contra infecções muito graves com grande morbimortalidade por doença aguda. Como as doenças não transmissíveis, incluindo o câncer, se tornaram as causas mais frequentes de morte nos países industrializados e em alguns países em desenvolvimento, as vacinas também estão sendo usadas para evitá-las, quando os agentes infecciosos estão envolvidos na carcinogenese. São exemplos de vacinas que LEVAM SECUNDARIAMENTE À PROTEÇÃO contra o câncer:",
    "options": [
      "(A) Vacina inativada para poliomielite - VIP e vacina oral do rotavírus humano",
      "(B) Vacina tríplice viral e tetra viral",
      "(C) Vacinas contra Hepatite B e contra papilomavirus humano (HPV)",
      "(D) Vacinas peneumocócicas e meningocócicas"
    ],
    "correctAnswer": 2,
    "explanation": "As vacinas contra hepatite B (previne carcinoma hepatocelular) e contra HPV (previne câncer de colo, ânus, orofaringe, pênis e vulva) protegem secundariamente contra o câncer, ao prevenir infecções oncogênicas.",
    "commentary": "VIP e rotavírus (A), tríplice e tetraviral (B), pneumocócicas e meningocócicas (D): previnem infecções sem papel relevante na carcinogênese.",
    "reference": "Ministério da Saúde — Calendário Nacional de Vacinação; INCA",
    "tags": [
      "vacinação",
      "prevenção do câncer",
      "HPV",
      "hepatite B"
    ]
  },
  {
    "id": "psumg2025-75",
    "topography": "10",
    "topic": "HIV/AIDS",
    "module": "Saúde Coletiva",
    "text": "No período de 1980 a 2023 foram registrados mais de 1 milhão de casos de AIDS no Brasil. Sobre a situação epidemiológica da infecção pelo HIV e da AIDS no Brasil é CORRETO afirmar:",
    "options": [
      "(A) A maior concentração dos casos de AIDS no Brasil, no período de 1980 a 2023, foi observada nos indivíduos com idade entre 25 e 39 anos, com predomínio do sexo masculino.",
      "(B) A taxa de detecção de HIV/AIDS em menores de 5 anos é utilizada como indicador para o monitoramento da transmissão vertical do HIV, e tem-se observado aumento na taxa de detecção nesta população nos últimos anos.",
      "(C) Apesar de no início da epidemia a AIDS ter sido mais frequente em homens e em pessoas de maior nível sócio econômico, nos últimos 10 anos, o número de casos em pessoas de mais baixo nível sócio econômico e mulheres se tornou prevalente.",
      "(D) Nos últimos 10 anos, todas as regiões apresentaram tendência de queda na taxa de detecção de AIDS, exceto a região Centro Oeste, na qual essa taxa se elevou em 20%."
    ],
    "correctAnswer": 0,
    "explanation": "No acumulado de 1980 a 2023, a maior concentração de casos de AIDS no Brasil está na faixa de 25 a 39 anos, com predomínio do sexo masculino.",
    "commentary": "Aumento em menores de 5 anos (B): a taxa de detecção em menores de 5 anos (indicador de transmissão vertical) vem caindo.\n\nMulheres passando a predominar (C): a razão de sexos aumentou para os homens na última década.\n\nQueda em todas as regiões exceto Centro-Oeste (D): não corresponde ao boletim; as regiões Norte e Nordeste tiveram tendência de aumento ou estabilidade.",
    "reference": "Ministério da Saúde — Boletim Epidemiológico HIV e Aids, 2023",
    "tags": [
      "HIV",
      "AIDS",
      "epidemiologia"
    ]
  }
];
