import { Question } from '../types';

// IDOR 2026 (DF) — residência médica (acesso direto). 50 questões, 4 alternativas.
// Gabarito conferido no gabarito do AjudaMédico; explicações com texto próprio.
export const IDOR_2026_QUESTIONS: Question[] = [
  {
    "id": "idor2026-1",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Clínica Médica",
    "text": "Mulher de 32 anos, tabagista, apresenta história de níveis pressóricos persistentemente elevados em ambientes externos, embora os mesmos estejam sempre dentro da normalidade durante as consultas médicas. Comparece à consulta de retorno trazendo resultado da monitorização residencial da pressão arterial, que evidencia pressão arterial repetidas vezes acima de 130 x 80 mmHg.\n\nCom base nos dados apresentados, o diagnóstico provável é:",
    "options": [
      "Hipertensão do jaleco branco.",
      "Hipertensão sistólica isolada.",
      "Hipertensão secundária.",
      "Hipertensão mascarada."
    ],
    "correctAnswer": 3,
    "explanation": "A paciente tem pressão normal no consultório e elevada fora dele, confirmada pela MRPA (média ≥ 130 x 80 mmHg é o limiar de hipertensão na monitorização residencial). Esse fenótipo — normal no consultório e alto fora — é a hipertensão mascarada, que tem risco cardiovascular semelhante ao da hipertensão sustentada e deve ser tratada.",
    "commentary": "Jaleco branco (A): é o inverso — PA alta no consultório e normal fora dele.\n\nSistólica isolada (B): PAS ≥ 140 com PAD < 90, típica de idosos com rigidez arterial; não descreve a discrepância consultório × domicílio.\n\nSecundária (C): exige uma causa identificável (renovascular, hiperaldosteronismo etc.); nada no caso sugere isso.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial – SBC (2020)",
    "tags": [
      "hipertensão mascarada",
      "MRPA",
      "hipertensão arterial",
      "cardiologia"
    ],
    "tip": "Mascarada = consultório normal, fora alto. Jaleco branco = consultório alto, fora normal."
  },
  {
    "id": "idor2026-2",
    "topography": "2.2",
    "topic": "Valvopatias",
    "module": "Clínica Médica",
    "text": "Homem de 64 anos comparece à consulta com a clínica médica em decorrência de dispneia aos esforços. Ao exame físico, é observado sopro diastólico (2+/6+) mais audível no segundo espaço intercostal, na região paraesternal à direita, além da presença de pulso arterial amplo e pulsatilidade da úvula.\n\nDiante do exposto, o sinal clínico descrito na úvula do paciente e a patologia valvar associada são:",
    "options": [
      "Sinal de Quincke; estenose mitral.",
      "Sinal de Müller; insuficiência aórtica.",
      "Sinal de Gallavardin; estenose aórtica.",
      "Sinal de Trousseau; insuficiência mitral."
    ],
    "correctAnswer": 1,
    "explanation": "Sopro diastólico no foco aórtico (2º EIC paraesternal direito) com pulso amplo ('em martelo d'água') indica insuficiência aórtica. A pulsação sistólica da úvula é o sinal de Müller, um dos sinais periféricos de grande pressão de pulso da IAo, ao lado de Musset (cabeça), Quincke (leito ungueal), Traube e Duroziez (femoral).",
    "commentary": "Quincke; estenose mitral (A): Quincke é a pulsação capilar do leito ungueal, também da IAo; a estenose mitral não causa pulso amplo.\n\nGallavardin; estenose aórtica (C): Gallavardin é a irradiação do sopro da estenose aórtica para o foco mitral; a EAo dá pulso parvus et tardus, não amplo.\n\nTrousseau; insuficiência mitral (D): Trousseau é sinal de hipocalcemia (espasmo carpal com manguito), sem relação valvar.",
    "reference": "Braunwald – Tratado de Doenças Cardiovasculares; Diretriz Brasileira de Valvopatias – SBC (2020)",
    "tags": [
      "insuficiência aórtica",
      "semiologia cardiovascular",
      "valvopatias",
      "cardiologia"
    ],
    "tip": "Úvula pulsando = Müller; unha = Quincke; cabeça = Musset."
  },
  {
    "id": "idor2026-3",
    "topography": "2.1",
    "topic": "Fibrose pulmonar",
    "module": "Clínica Médica",
    "text": "Homem de 65 anos, tabagista, se encontra em acompanhamento com pneumologista em decorrência de dispneia aos esforços e tosse seca. Nega quaisquer outros sinais e/ou sintomas, bem como comorbidades, exposições ambientais (além do tabagismo) e medicações de uso contínuo. Ao exame físico, apresenta crepitações em velcro bibasais e hipocratismo digital. Laboratorialmente, apresenta marcadores reumatológicos negativos. O laudo da espirometria assinala padrão restritivo, enquanto a tomografia computadorizada de tórax de alta resolução evidencia a presença de opacidades periféricas, localizadas predominantemente nas bases pulmonares e associadas a faveolamento e bronquiectasias de tração.\n\nDiante do exposto, a hipótese diagnóstica mais adequada é:",
    "options": [
      "Psitacose.",
      "Asbestose.",
      "Sarcoidose pulmonar.",
      "Fibrose pulmonar idiopática."
    ],
    "correctAnswer": 3,
    "explanation": "Homem idoso, tabagista, com dispneia progressiva, tosse seca, estertores em velcro, baqueteamento, padrão restritivo e TCAR com padrão de PIU (reticulado periférico e basal, faveolamento e bronquiectasias de tração), sem exposições e com autoanticorpos negativos. Excluídas causas secundárias, o padrão PIU típico na TCAR é suficiente para o diagnóstico de fibrose pulmonar idiopática, sem necessidade de biópsia.",
    "commentary": "Psitacose (A): pneumonia aguda por Chlamydia psittaci após contato com aves, com febre; não causa fibrose crônica com faveolamento.\n\nAsbestose (B): pode dar padrão semelhante, mas exige exposição ocupacional ao asbesto (geralmente com placas pleurais), negada no caso.\n\nSarcoidose (C): acomete jovens, com adenopatia hilar e predomínio em lobos superiores/peribroncovascular, não basal subpleural.",
    "reference": "Diretrizes Brasileiras para Doenças Pulmonares Intersticiais – SBPT; ATS/ERS/JRS/ALAT (2022)",
    "tags": [
      "fibrose pulmonar idiopática",
      "doenças pulmonares intersticiais",
      "pneumologia"
    ],
    "tip": "Velcro + baqueteamento + PIU basal/periférico sem causa = FPI."
  },
  {
    "id": "idor2026-4",
    "topography": "10",
    "topic": "Dengue",
    "module": "Clínica Médica",
    "text": "Mulher de 29 anos, previamente hígida, comparece ao departamento de emergência em decorrência de epistaxe e gengivorragia. Refere ter iniciado, há cerca de quatro dias, quadro de febre alta, prostração, mialgias difusas e cefaleia retro-orbitária. Ao exame físico, a paciente se apresenta em regular estado geral, taquicárdica e com sinais de sangramento recente na cavidade nasal. Laboratorialmente, apresenta aumento da velocidade de hemossedimentação e plaquetopenia.\n\nCom base no caso clínico, visando à confirmação da hipótese diagnóstica mais provável, o exame a ser solicitado é:",
    "options": [
      "Fator antinuclear.",
      "Teste do antígeno NS1.",
      "Dosagem de ADAMTS13.",
      "Sorologia para leptospirose."
    ],
    "correctAnswer": 1,
    "explanation": "Febre alta há 4 dias, cefaleia retro-orbitária, mialgia, plaquetopenia e sangramentos espontâneos (epistaxe, gengivorragia) sugerem dengue com sinais de alarme. Até o 5º dia de sintomas, o exame de escolha para confirmação é a detecção viral: antígeno NS1 (ou RT-PCR). A sorologia IgM só se positiva a partir do 6º dia.",
    "commentary": "Fator antinuclear (A): investigaria lúpus, que não explica quadro febril agudo com mialgia e cefaleia retro-orbitária.\n\nADAMTS13 (C): avalia púrpura trombocitopênica trombótica, que cursa com anemia hemolítica microangiopática e esquizócitos, não descritos.\n\nSorologia para leptospirose (D): seria pensada com exposição a enchentes, dor em panturrilhas, icterícia rubínica e insuficiência renal.",
    "reference": "Ministério da Saúde – Dengue: diagnóstico e manejo clínico, adulto e criança (6ª ed., 2024)",
    "tags": [
      "dengue",
      "NS1",
      "arboviroses",
      "infectologia"
    ],
    "tip": "Dengue: até o 5º dia NS1/PCR; a partir do 6º, IgM."
  },
  {
    "id": "idor2026-5",
    "topography": "4.1",
    "topic": "Distúrbios ácido-base",
    "module": "Clínica Médica",
    "text": "Homem de 60 anos, ex-tabagista há 6 meses, quando foi diagnosticado com câncer de bexiga e submetido a cistectomia com ureterossigmoidostomia, comparece ao departamento de emergência em decorrência de dispneia e mal-estar geral. Ao exame físico, o paciente se encontra taquidispneico e hipocorado. Laboratorialmente, apresenta nível sérico de sódio de 138 mEq/L, cloro de 116 mEq/L e potássio de 4 mEq/L. A gasometria arterial evidencia pH de 7,2, com PaO2 de 120 mmHg, PaCO2 de 30 mmHg, bicarbonato de 14 mmol/L e BE de -8.\n\nCom base no exposto, a provável causa do distúrbio ácido-básico apresentado é:",
    "options": [
      "Hiperlactatemia por quadro infeccioso.",
      "Hipoaldosteronismo hiporreninêmico.",
      "Ureterossigmoidostomia.",
      "Uremia."
    ],
    "correctAnswer": 2,
    "explanation": "Gasometria: pH 7,2 com HCO₃⁻ 14 = acidose metabólica; PaCO₂ esperada (Winter) = 1,5 × 14 + 8 ± 2 = 27–31, compensação adequada. Ânion gap = 138 − (116 + 14) = 8: acidose hiperclorêmica (AG normal). Na ureterossigmoidostomia, a urina em contato com o cólon leva à reabsorção de cloreto em troca de bicarbonato (e de amônio), gerando acidose metabólica hiperclorêmica, frequentemente com hipocalemia.",
    "commentary": "Hiperlactatemia (A): a acidose lática eleva o ânion gap, que aqui é normal.\n\nHipoaldosteronismo hiporreninêmico (B): causa acidose tubular renal tipo 4 com hipercalemia; o potássio está normal e há uma causa anatômica óbvia.\n\nUremia (D): a acidose urêmica avançada tem ânion gap aumentado e não há dado de insuficiência renal grave.",
    "reference": "Riella – Princípios de Nefrologia e Distúrbios Hidroeletrolíticos; Harrison – Medicina Interna",
    "tags": [
      "acidose metabólica",
      "ânion gap",
      "ureterossigmoidostomia",
      "distúrbios ácido-base",
      "nefrologia"
    ],
    "tip": "Derivação urinária para o intestino = acidose hiperclorêmica (AG normal)."
  },
  {
    "id": "idor2026-6",
    "topography": "4.1",
    "topic": "Doença renal crônica",
    "module": "Clínica Médica",
    "text": "Homem de 58 anos, hipertenso e diabético, comparece à consulta com a nefrologia, encaminhado por seu cardiologista assistente, em decorrência de alterações observadas em exames laboratoriais recentemente realizados. O exame físico do paciente se encontra dentro da normalidade. Exames laboratoriais:\n\n• Hemoglobina: 10,2 g/dL\n• VCM: 82 fL\n• CHCM: 32 g/dL\n• Leucócitos: 4.560/mm³, diferencial normal\n• Plaquetas: 232.000/mm³\n• Creatinina: 1,8 mg/dL\n• Ureia: 62 mg/dL\n• Potássio: 3,7 mEq/L\n• Sódio: 138 mEq/L\n• Cálcio: 8,2 mg/dL\n• Fósforo: 2,7 mg/dL\n• Albumina: 3,4 g/dL\n• Globulina: 3,0 g/dL\n• Albuminúria: 200 mg/g\n\nÉ realizado cálculo estimativo da taxa de filtração glomerular através da equação de CKD-EPI, obtendo-se resultado de 43 mL/min/1,73 m².\n\nDiante do exposto, o dado que favorece a hipótese de que a azotemia do paciente é devida a doença renal crônica e a correta classificação de seu estágio são:",
    "options": [
      "Aumento da ureia; G3aA1.",
      "Presença de anemia; G3bA2.",
      "Presença de comorbidades; G2A1.",
      "Presença de hipoalbuminemia; G4A2."
    ],
    "correctAnswer": 1,
    "explanation": "Anemia normocítica e normocrômica sem outra causa aparente é marcador de cronicidade da disfunção renal (deficiência de eritropoetina), ajudando a diferenciar DRC de lesão renal aguda. Classificação KDIGO: TFG 43 mL/min/1,73 m² = G3b (30–44); albuminúria 200 mg/g = A2 (30–300). Logo, G3bA2.",
    "commentary": "Aumento da ureia; G3aA1 (A): a ureia sobe tanto na lesão aguda quanto na crônica; além disso, G3a é TFG 45–59 e A1 é albuminúria < 30 mg/g.\n\nComorbidades; G2A1 (C): HAS e DM são fatores de risco, não provam cronicidade; G2 é TFG 60–89.\n\nHipoalbuminemia; G4A2 (D): albumina 3,4 g/dL não diferencia agudo de crônico; G4 é TFG 15–29.",
    "reference": "KDIGO 2024 – Clinical Practice Guideline for the Evaluation and Management of CKD",
    "tags": [
      "doença renal crônica",
      "KDIGO",
      "anemia da doença renal crônica",
      "nefrologia"
    ],
    "tip": "KDIGO G3a 45–59, G3b 30–44; A1 < 30, A2 30–300, A3 > 300 mg/g."
  },
  {
    "id": "idor2026-7",
    "topography": "1.1",
    "topic": "Esclerose múltipla",
    "module": "Clínica Médica",
    "text": "Mulher de 24 anos comparece à unidade de emergência em decorrência de perda visual bilateral de evolução há cerca de quatro dias. Ao exame físico, além do déficit visual, é observada hipoestesia em ambos os membros inferiores. Laboratorialmente, apresenta aumento da velocidade de hemossedimentação. Teste rápido de HIV e VDRL são negativos. Uma tomografia computadorizada do crânio se encontra dentro da normalidade. É aventada a hipótese de doença do espectro da neuromielite óptica, sendo solicitada ressonância magnética do encéfalo e das órbitas e programada realização de punção lombar.\n\nCom base na suspeita diagnóstica corretamente aventada, infere-se que:",
    "options": [
      "Diante de episódios persistentes e intratáveis de náuseas, vômitos e soluços por mais de 48 horas, deve-se suspeitar de síndrome da área postrema.",
      "Na presença de sonolência diurna excessiva e manifestações disautonômicas, deve-se suspeitar de lesão de tronco encefálico.",
      "Em vigência de hipernatremia, espera-se encontrar achados compatíveis com síndrome (nefropatia) perdedora de sal.",
      "Na ausência de detecção de anticorpos anti-MOG, tal hipótese diagnóstica deve ser prontamente afastada."
    ],
    "correctAnswer": 0,
    "explanation": "A doença do espectro da neuromielite óptica (NMOSD, geralmente anti-aquaporina-4) tem seis síndromes clínicas centrais: neurite óptica, mielite aguda, síndrome da área postrema, síndrome aguda de tronco, narcolepsia sintomática/síndrome diencefálica e síndrome cerebral. A síndrome da área postrema é definida por episódios de soluços, náuseas ou vômitos incoercíveis, sem outra explicação, por ≥ 48 horas.",
    "commentary": "Sonolência e disautonomia = tronco (B): sonolência diurna excessiva (narcolepsia sintomática) e alterações hipotalâmicas configuram a síndrome diencefálica, não a de tronco.\n\nHipernatremia e perda de sal (C): a lesão hipotalâmica da NMOSD costuma causar SIADH com hiponatremia; síndrome perdedora de sal também cursa com hiponatremia.\n\nAnti-MOG negativo afasta (D): o principal marcador da NMOSD é o anti-AQP4; há ainda casos soronegativos. O anti-MOG define outra entidade (MOGAD).",
    "reference": "Wingerchuk et al. – International consensus diagnostic criteria for NMOSD (Neurology, 2015)",
    "tags": [
      "neuromielite óptica",
      "síndrome da área postrema",
      "doenças desmielinizantes",
      "neurologia"
    ],
    "tip": "NMOSD: neurite óptica + mielite longitudinal + área postrema (soluços/vômitos ≥ 48 h)."
  },
  {
    "id": "idor2026-8",
    "topography": "2.1",
    "topic": "Pneumonia comunitária",
    "module": "Clínica Médica",
    "text": "Mulher de 68 anos, hipertensa e diabética, comparece ao departamento de emergência em decorrência de tosse produtiva e dor pleurítica. Nega alergias, comorbidades pulmonares, uso de agentes imunossupressores, hospitalizações prévias ou uso de antibioticoterapia recente. Ao exame físico, se encontra lúcida, orientada, taquipneica (frequência respiratória de 32 irpm), taquicárdica (frequência cardíaca de 108 bpm), normotensa, com crepitações pulmonares em terço médio à direita. Laboratorialmente, apresenta leucocitose com neutrofilia, aumento da proteína C reativa, ureia de 75 mg/dL e creatinina de 1,5 mg/dL. Eletrólitos séricos se encontram dentro da normalidade. É realizada a radiografia de tórax abaixo demonstrada.\n\nCom base no caso descrito, a melhor conduta é:",
    "options": [
      "Tratamento ambulatorial com levofloxacino.",
      "Tratamento ambulatorial com amoxicilina-clavulanato.",
      "Tratamento com meropenem e vancomicina em leito de CTI.",
      "Internação hospitalar e tratamento com ceftriaxona e azitromicina."
    ],
    "correctAnswer": 3,
    "explanation": "Pneumonia adquirida na comunidade com consolidação à direita. CURB-65: confusão (0), ureia > 50 mg/dL (1), FR ≥ 30 irpm (1), PA normal (0), idade ≥ 65 (1) = 3 pontos, o que indica internação hospitalar. Sem fatores de risco para germes resistentes (sem antibiótico ou internação recentes) e sem critérios de PAC grave para UTI, o esquema é betalactâmico (ceftriaxona) + macrolídeo (azitromicina) em enfermaria.",
    "commentary": "Levofloxacino ambulatorial (A) e amoxicilina-clavulanato ambulatorial (B): CURB-65 de 3 contraindica tratamento ambulatorial.\n\nMeropenem e vancomicina em CTI (C): não há choque, insuficiência respiratória com ventilação ou critérios maiores; cobertura anti-Pseudomonas e anti-MRSA só com fatores de risco específicos.",
    "reference": "SBPT – Recomendações para o manejo da pneumonia adquirida na comunidade (2018); ATS/IDSA (2019)",
    "tags": [
      "pneumonia adquirida na comunidade",
      "CURB-65",
      "pneumologia",
      "infectologia"
    ],
    "tip": "CURB-65 ≥ 3: internar; enfermaria = ceftriaxona + azitromicina.",
    "image": "/images/idor2026-8.webp"
  },
  {
    "id": "idor2026-9",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Clínica Médica",
    "text": "Homem de 28 anos, previamente hígido, se encontra internado em enfermaria de clínica médica em decorrência de dor em coluna toracolombar de início há cerca de 1 mês e meio, que apresentou piora progressiva nas últimas 3 semanas, evoluindo com fraqueza dos membros inferiores. Apresenta, ainda, espasmos musculares em membros inferiores, perda ponderal não quantificada, febre e sudorese noturna. Nega tabagismo, etilismo e uso de drogas ilícitas. Ao exame físico, observa-se força grau 0 em membros inferiores, não havendo alterações ao exame cardiovascular. Exame laboratorial evidencia aumento proeminente da velocidade de hemossedimentação e da proteína C reativa. Ressonância magnética da coluna vertebral evidencia irregularidades tanto da placa terminal, quanto da face anterior dos corpos vertebrais, com edema e realce da medula óssea envolvendo T12 e L1, gerando compressão da medula espinhal local, além da presença de coleções líquidas heterogêneas estendendo-se para o músculo psoas bilateralmente. Os achados do exame de imagem são compatíveis com espondilodiscite associada a abscessos paravertebrais.\n\nDiante do exposto, a provável hipótese etiológica do quadro e o tratamento indicado são:",
    "options": [
      "Mal de Pott; esquema RIPE por 6 a 9 meses e encaminhar para programação cirúrgica.",
      "Infecção por Staphylococcus aureus; tratamento com vancomicina por pelo menos 2 semanas.",
      "Bacteremia devido a endocardite infecciosa; tratamento com vancomicina por pelo menos 6 semanas.",
      "Infecção por Klebsiella aerogenes; tratamento com ceftriaxona por pelo menos 14 dias, reavaliando indicação cirúrgica."
    ],
    "correctAnswer": 0,
    "explanation": "Jovem com dor lombar subaguda de mais de um mês, febre, sudorese noturna, perda de peso, VHS muito elevado, espondilodiscite toracolombar (T12–L1) com destruição da face anterior dos corpos vertebrais e grandes abscessos 'frios' de psoas bilaterais e compressão medular: quadro clássico de tuberculose vertebral (mal de Pott). Trata-se com RIPE prolongado (no Brasil, a TB osteoarticular costuma ser tratada por 12 meses; a literatura cita 6–12) e, havendo déficit neurológico com compressão medular, abordagem cirúrgica (descompressão/drenagem).",
    "commentary": "Staphylococcus aureus por 2 semanas (B): o S. aureus é a principal causa de espondilodiscite piogênica, mas com curso mais agudo; e o tratamento dura no mínimo 6 semanas, não 2.\n\nEndocardite (C): não há sopro, fatores de risco ou alterações cardiovasculares.\n\nKlebsiella aerogenes (D): agente incomum, associado a idosos, procedimentos urinários ou imunossupressão; não explica o quadro consumptivo arrastado.",
    "reference": "Ministério da Saúde – Manual de Recomendações para o Controle da Tuberculose no Brasil (2ª ed., 2019)",
    "tags": [
      "mal de Pott",
      "tuberculose extrapulmonar",
      "espondilodiscite",
      "infectologia"
    ],
    "tip": "Lombalgia arrastada + sintomas B + abscesso de psoas = Pott."
  },
  {
    "id": "idor2026-10",
    "topography": "3.2",
    "module": "Clínica Médica",
    "text": "Mulher de 32 anos, previamente hígida, se encontra internada em decorrência de dor abdominal, icterícia, disartria e distonia. Apresenta, ainda, distúrbio do sono e humor deprimido. Nega etilismo, tabagismo e uso de drogas ilícitas. Ao exame físico, se encontra hipocorada (2+/4+), ictérica (2+/4+) e com hepatoesplenomegalia, estando disártrica e com tremor de \"bater asas\". Laboratorialmente, observa-se hemoglobina de 8 g/dL, VCM de 88 fL, CHCM 32 g/dL, reticulócitos de 9%, ALT de 140 UI/L, AST de 420 UI/L e 120.000 plaquetas/mm³. Ultrassonografia de abdome confirma a presença de hepatoesplenomegalia. É realizada avaliação oftalmológica com exame de lâmpada de fenda que revela achado compatível com anéis de Kayser-Fleischer.\n\nDiante do exposto, a respeito do diagnóstico provável, infere-se que:",
    "options": [
      "Nesses pacientes, classicamente, há o aumento de ceruloplasmina sérica.",
      "Espera-se encontrar aumento de fosfatase alcalina, devido à clássica estenose de vias biliares associada.",
      "É comum tais pacientes apresentarem anemia hemolítica não-autoimune intermitente, ou seja, com teste de Coombs direto negativo.",
      "Pacientes com tal doença podem até ser assintomáticos, porém nunca apresentam manifestações neuropsiquiátricas isoladas."
    ],
    "correctAnswer": 2,
    "explanation": "Jovem com hepatopatia, sintomas neuropsiquiátricos (disartria, distonia, depressão) e anéis de Kayser-Fleischer: doença de Wilson. A liberação maciça de cobre livre pelos hepatócitos lesados causa hemólise não imune (Coombs negativo), o que explica a anemia com reticulocitose (9%), a icterícia e a relação AST/ALT alta. A hemólise com Coombs negativo é característica, sobretudo na forma fulminante.",
    "commentary": "Ceruloplasmina aumentada (A): classicamente está baixa (< 20 mg/dL).\n\nFosfatase alcalina alta por estenose biliar (B): não há estenose biliar na doença de Wilson; na forma fulminante a FA é tipicamente baixa (relação FA/bilirrubina < 4).\n\nNunca manifestações neuropsiquiátricas isoladas (D): é comum a apresentação neurológica ou psiquiátrica predominante, sobretudo a partir da 2ª–3ª década.",
    "reference": "EASL–ERN Clinical Practice Guidelines on Wilson's disease (2025); AASLD (2022)",
    "tags": [
      "doença de Wilson",
      "anemia hemolítica",
      "hepatologia",
      "gastroenterologia"
    ],
    "tip": "Wilson: ceruloplasmina baixa, cobre urinário alto, hemólise Coombs negativo, FA baixa."
  },
  {
    "id": "idor2026-11",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Homem de 37 anos, previamente hígido, foi submetido há 10 dias a apendicectomia por via aberta (laparotomia). Relata que a ferida cirúrgica está fechada, sem dor intensa, secreção ou sinais inflamatórios exuberantes. Ao exame físico, observa-se incisão limpa, com leve eritema ao redor e bordas firmes, sem flutuação, deiscências ou presença de secreção purulenta.\n\nConsiderando o tempo pós-operatório e o processo normal de cicatrização, o estágio predominante da cicatrização da incisão cirúrgica nesse momento é:",
    "options": [
      "Fase proliferativa (fibroblástica ou de granulação).",
      "Fase de maturação ou remodelamento.",
      "Fase de necrose e contração tecidual.",
      "Fase inflamatória (exsudativa)."
    ],
    "correctAnswer": 0,
    "explanation": "A cicatrização tem três fases que se sobrepõem: inflamatória (do 1º ao 4º–5º dia), proliferativa ou fibroblástica (de cerca do 4º–5º dia até a 3ª semana, com angiogênese, deposição de colágeno III e epitelização) e de maturação/remodelamento (da 3ª semana até 1–2 anos, com troca por colágeno tipo I). No 10º dia de pós-operatório predomina a fase proliferativa.",
    "commentary": "Maturação/remodelamento (B): começa por volta da 3ª semana e dura meses.\n\nNecrose e contração (C): não é uma fase da cicatrização; a contração ocorre na fase proliferativa por miofibroblastos, principalmente em feridas por segunda intenção.\n\nInflamatória (D): predomina nos primeiros 4–5 dias.",
    "reference": "Sabiston – Tratado de Cirurgia (21ª ed.), cap. Cicatrização de feridas",
    "tags": [
      "cicatrização de feridas",
      "fisiologia cirúrgica",
      "cirurgia geral"
    ],
    "tip": "Inflamatória até ~D4; proliferativa D4–D21; remodelamento depois."
  },
  {
    "id": "idor2026-12",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Homem de 58 anos é diagnosticado com adenocarcinoma gástrico. A endoscopia digestiva alta mostra uma lesão úlcero-infiltrante localizada no terço proximal do estômago (cárdia e fundo gástrico), sendo procedida biópsia cujo laudo é compatível com adenocarcinoma. A tomografia computadorizada de abdome de estagiamento evidencia linfonodos regionais aumentados, sem sinais de metástases hepáticas ou peritoneais. O paciente tem bom estado clínico e função cardiopulmonar preservada.\n\nConsiderando a localização tumoral e o objetivo de tratamento curativo, a estratégia cirúrgica mais adequada quanto à extensão da gastrectomia e do esvaziamento linfonodal seria:",
    "options": [
      "Gastrectomia subtotal distal com linfadenectomia D1 (linfonodos perigástricos).",
      "Gastrectomia proximal com linfadenectomia D1 (limitada aos linfonodos perigástricos).",
      "Gastrectomia total com linfadenectomia D3, ou seja, incluindo os linfonodos para-aórticos.",
      "Gastrectomia total com linfadenectomia D2, isto é, incluindo estações ao longo das artérias gástrica esquerda, esplênica e tronco celíaco."
    ],
    "correctAnswer": 3,
    "explanation": "Adenocarcinoma gástrico do terço proximal (cárdia e fundo), com linfonodos regionais e sem metástases, em paciente apto: o tratamento curativo é a gastrectomia total (a margem proximal não permite gastrectomia subtotal) com linfadenectomia D2, padrão ocidental e oriental para tumores avançados (estações perigástricas + artérias gástrica esquerda, hepática comum, esplênica e tronco celíaco). Atualmente associa-se quimioterapia perioperatória (FLOT).",
    "commentary": "Subtotal distal com D1 (A): a subtotal é para tumores do terço distal; D1 é insuficiente para tumores avançados.\n\nGastrectomia proximal com D1 (B): reservada a tumores precoces selecionados da cárdia; tem refluxo importante e D1 é insuficiente.\n\nTotal com D3 para-aórtica (C): a linfadenectomia para-aórtica profilática não melhora sobrevida (JCOG 9501) e aumenta morbidade.",
    "reference": "Japanese Gastric Cancer Treatment Guidelines (6ª ed., 2021); NCCN Gastric Cancer",
    "tags": [
      "câncer gástrico",
      "gastrectomia",
      "linfadenectomia D2",
      "cirurgia oncológica"
    ],
    "tip": "Proximal = gastrectomia total; distal = subtotal; ambas com D2."
  },
  {
    "id": "idor2026-13",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "No 4º dia pós-operatório de uma herniorrafia inguinal indireta recidivada à direita, com colocação de prótese pela técnica de Lichtenstein (aberta), o paciente apresenta dor e edema no testículo direito. O exame físico revela testículo direito doloroso, não apresentando a incisão cirúrgica sinais flogísticos.\n\nA hipótese mais provável é:",
    "options": [
      "Orquite isquêmica.",
      "Secção do ducto deferente.",
      "Infecção da ferida operatória.",
      "Inclusão nervosa na linha de sutura."
    ],
    "correctAnswer": 0,
    "explanation": "Dor e edema testicular nos primeiros dias após herniorrafia inguinal, especialmente em hérnias recidivadas (maior dissecção do cordão), sugere orquite isquêmica: trombose do plexo pampiniforme com congestão venosa, que surge em 2 a 5 dias. Geralmente evolui bem com analgesia e anti-inflamatórios; pode, raramente, progredir para atrofia testicular.",
    "commentary": "Secção do ducto deferente (B): causa infertilidade (se bilateral), não dor e edema testicular agudo.\n\nInfecção de ferida operatória (C): a incisão não tem sinais flogísticos.\n\nInclusão nervosa na sutura (D): causa dor neuropática inguinal (ilioinguinal, ílio-hipogástrico, genitofemoral), em queimação/choque, e não edema testicular.",
    "reference": "Sabiston – Tratado de Cirurgia (21ª ed.), cap. Hérnias; HerniaSurge – International guidelines for groin hernia management (2018)",
    "tags": [
      "hérnia inguinal",
      "complicações pós-operatórias",
      "orquite isquêmica",
      "cirurgia geral"
    ],
    "tip": "Testículo doloroso e edemaciado 2–5 dias após herniorrafia = orquite isquêmica."
  },
  {
    "id": "idor2026-14",
    "topography": "1.5",
    "topic": "Câncer de tireoide",
    "module": "Cirurgia",
    "text": "Mulher de 42 anos procura atendimento médico após notar um nódulo indolor na região anterior do pescoço. O ultrassom de tireoide mostra nódulo sólido hipoecoico de 2,5 cm de diâmetro, localizado no lobo direito, com presença de microcalcificações e margens irregulares. A punção aspirativa por agulha fina (PAAF) é compatível com carcinoma papilífero de tireoide. Não há linfonodomegalias cervicais palpáveis, e a tomografia computadorizada da região cervical e tórax não evidencia metástases.\n\nO tratamento cirúrgico mais adequado para esta paciente é:",
    "options": [
      "Tireoidectomia total, sem necessidade de esvaziamento cervical, pois não há evidências clínicas ou radiológicas de linfonodos metastáticos.",
      "Lobectomia direita com istmectomia, pois o tumor é menor que 4 cm e não há metástases.",
      "Tireoidectomia parcial apenas, pois o carcinoma papilífero tem baixo potencial maligno.",
      "Tireoidectomia total com esvaziamento cervical radical bilateral."
    ],
    "correctAnswer": 3,
    "explanation": "Carcinoma papilífero de 2,5 cm, sem linfonodos ou metástases (cT2N0M0). O gabarito oficial é a tireoidectomia total com esvaziamento cervical radical bilateral. Pelas diretrizes atuais (ATA 2015 e SBCCP), porém, em tumores de 1–4 cm cN0 a cirurgia é a tireoidectomia total (ou, em baixo risco, a lobectomia) sem esvaziamento lateral profilático; o esvaziamento do compartimento central profilático é opcional em T3/T4, e o lateral só se faz com doença linfonodal comprovada (terapêutico). O esvaziamento radical (com sacrifício de veia jugular, ECM e nervo acessório) praticamente não é mais usado nem com metástases. A tireoidectomia total sem esvaziamento (A) é a resposta tecnicamente mais defensável.",
    "commentary": "Tireoidectomia total sem esvaziamento (A): é a conduta recomendada para cN0 > 2 cm na prática brasileira; aceita aqui como correta.\n\nLobectomia com istmectomia (B): é opção pela ATA para tumores de 1–4 cm de baixo risco, mas costuma ser preterida em provas por dificultar seguimento com tireoglobulina e radioiodo; o argumento 'menor que 4 cm' sozinho não basta.\n\nTireoidectomia parcial (C): o carcinoma papilífero pode ser multifocal e a ressecção parcial (nodulectomia) é insuficiente.",
    "reference": "American Thyroid Association – Management Guidelines for Adult Patients with Thyroid Nodules and Differentiated Thyroid Cancer (2015); Consenso SBEM/SBCCP",
    "tags": [
      "carcinoma papilífero de tireoide",
      "tireoidectomia",
      "esvaziamento cervical",
      "cirurgia de cabeça e pescoço"
    ],
    "tip": "Esvaziamento lateral só se N+ comprovado; profilático não se faz.",
    "alert": "Gabarito oficial discutível: a banca deu a alternativa D (tireoidectomia total com esvaziamento cervical radical bilateral), mas sem linfonodos clínicos ou radiológicos (cN0) as diretrizes não indicam esvaziamento lateral profilático. A alternativa A também é aceita como correta aqui.",
    "alsoAccepted": [
      0
    ]
  },
  {
    "id": "idor2026-15",
    "topography": "3.3",
    "topic": "Pancreatite biliar",
    "module": "Cirurgia",
    "text": "Mulher de 48 anos, previamente hígida, é admitida no pronto-socorro com quadro de dor abdominal em andar superior, náuseas e vômitos há 24 horas. Exames laboratoriais revelam elevação de amilase e lipase séricas, além de leve aumento de bilirrubinas e transaminases. A ultrassonografia de abdome mostra vesícula biliar com múltiplos cálculos, tendo o colédoco calibre normal. O diagnóstico de pancreatite aguda biliar leve é confirmado. A paciente evolui bem com tratamento clínico conservador, apresentando melhora progressiva do quadro.\n\nA conduta mais adequada em relação à possível indicação de colecistectomia no caso seria:",
    "options": [
      "Não realizar colecistectomia, pois o tratamento clínico é suficiente na pancreatite biliar leve.",
      "Indicar colecistectomia somente se houver recorrência de novos episódios de pancreatite aguda.",
      "Realizar a colecistectomia durante a mesma internação, assim que houver resolução clínica da pancreatite.",
      "Adiar a colecistectomia por pelo menos 6 semanas após a alta hospitalar, para evitar complicações operatórias."
    ],
    "correctAnswer": 2,
    "explanation": "Na pancreatite aguda biliar leve, a colecistectomia deve ser feita na mesma internação, assim que houver resolução clínica (estudo PONCHO): adiar aumenta o risco de recorrência de pancreatite, colecistite, coledocolitíase e colangite. Em pancreatite grave com coleções, aguarda-se a resolução (em geral ≥ 6 semanas).",
    "commentary": "Não operar (A) e operar só se recorrer (B): o risco de recorrência biliar em semanas é alto (até 30%); a colecistectomia é sempre indicada em pacientes aptos.\n\nAdiar 6 semanas (D): conduta para pancreatite grave/necrosante com coleções, não para a forma leve.",
    "reference": "IAP/APA – Evidence-based guidelines for the management of acute pancreatitis (2013); da Costa et al. – PONCHO (Lancet, 2015)",
    "tags": [
      "pancreatite aguda biliar",
      "colecistectomia",
      "colelitíase",
      "cirurgia geral"
    ],
    "tip": "Pancreatite biliar leve: colecistectomia na mesma internação."
  },
  {
    "id": "idor2026-16",
    "topography": "16",
    "topic": "Trauma torácico",
    "module": "Cirurgia",
    "text": "Paciente de 19 anos, vítima de acidente automobilístico, ao dar entrada na unidade de emergência apresenta-se francamente dispneico e hipotenso. Ao exame físico, além da hipotensão arterial crítica (68 x 40 mmHg), taquicardia (134 bpm), taquipneia (32 irpm) e dessaturação (saturação periférica de O2 de 88% em máscara de O2 com reservatório), há turgência jugular patológica e redução da expansibilidade torácica à direita, onde o murmúrio vesicular é inaudível e a percussão revela timpanismo local; as bulhas cardíacas são normofonéticas.\n\nA conduta indicada nesse momento é:",
    "options": [
      "Realizar intubação orotraqueal e iniciar ventilação mecânica.",
      "Proceder imediatamente punção aspirativa do hemitórax direito.",
      "Encaminhar imediatamente ao centro cirúrgico para toracotomia.",
      "Providenciar exame radiográfico de tórax urgente para definir a conduta."
    ],
    "correctAnswer": 1,
    "explanation": "Trauma com dispneia, hipotensão, turgência jugular, murmúrio abolido e timpanismo à direita: pneumotórax hipertensivo, diagnóstico clínico que exige descompressão imediata, sem esperar radiografia. Faz-se punção com agulha (no ATLS 10ª ed., 4º–5º EIC entre linha axilar anterior e média em adultos; antes, 2º EIC na linha hemiclavicular), seguida de drenagem torácica em selo d'água.",
    "commentary": "Intubação e ventilação (A): a ventilação com pressão positiva antes da descompressão piora o pneumotórax hipertensivo e pode precipitar parada cardíaca.\n\nToracotomia (C): indicada em hemotórax maciço com drenagem > 1.500 mL ou débito persistente, não em pneumotórax hipertensivo.\n\nRadiografia antes da conduta (D): o diagnóstico é clínico; atrasar a descompressão pode ser fatal.",
    "reference": "ATLS – Advanced Trauma Life Support (10ª ed.), cap. Trauma torácico",
    "tags": [
      "pneumotórax hipertensivo",
      "trauma torácico",
      "ATLS",
      "cirurgia do trauma"
    ],
    "tip": "Pneumotórax hipertensivo: diagnóstico clínico, descompressão antes do RX."
  },
  {
    "id": "idor2026-17",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Cirurgia",
    "text": "Mulher de 52 anos é encaminhada ao centro cirúrgico para ser submetida a histerectomia total por laparoscopia. O procedimento inicia-se às 8 horas da manhã, sendo realizada indução anestésica (anestesia geral) com uso de midazolam, fentanil, rocurônio e propofol. A paciente é posicionada em decúbito dorsal e Trendelenburg, sendo realizada a incisão transumbilical e passagem de trocarte de 12 mm pela técnica de Hasson, com insuflação de CO2. Após a passagem dos trocartes e do manipulador uterino, a paciente evolui com bradicardia de 34 bpm e hipotensão arterial de 60 x 30 mmHg, sendo necessário interromper o procedimento para tratar o quadro.\n\nA principal hipótese explicativa para o ocorrido é:",
    "options": [
      "Choque anafilático a um dos agentes anestésicos.",
      "Choque hemorrágico por acidente de punção com perfuração arterial.",
      "Resposta vagal consequente ao estímulo da insuflação do pneumoperitônio.",
      "Hipotensão arterial por hipovolemia devido ao intenso jejum pré-operatório."
    ],
    "correctAnswer": 2,
    "explanation": "Bradicardia acentuada e hipotensão logo após a insuflação do pneumoperitônio são típicas de reflexo vagal desencadeado pela distensão súbita do peritônio (e manipulação, como a do útero/colo). Trata-se desinsuflando o abdome, com atropina se necessário, e reinsuflando com pressão menor e mais lentamente.",
    "commentary": "Choque anafilático (A): cursa com taquicardia, broncoespasmo e lesões cutâneas; não com bradicardia extrema imediatamente após a insuflação.\n\nChoque hemorrágico por perfuração arterial (B): causaria taquicardia, não bradicardia; e a técnica aberta de Hasson torna essa lesão improvável.\n\nHipovolemia por jejum (D): pode causar hipotensão discreta, mas com taquicardia e na indução, não bradicardia grave na insuflação.",
    "reference": "Miller – Anesthesia (9ª ed.), cap. Anestesia para cirurgia laparoscópica",
    "tags": [
      "pneumoperitônio",
      "reflexo vagal",
      "cirurgia laparoscópica",
      "anestesiologia"
    ],
    "tip": "Bradicardia logo na insuflação = vagal: desinsuflar + atropina."
  },
  {
    "id": "idor2026-18",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Cirurgia",
    "text": "Mulher de 48 anos foi internada para realização de cirurgia eletiva de abdominoplastia. No pré-operatório, os exames estavam todos normais, sendo a paciente classificada como risco cirúrgico ASA I. Foi realizada a indução anestésica, sob anestesia geral, com sevoflurano, fentanil, propofol e atracúrio. A cirurgia iniciou sem intercorrências, porém após 1 hora de ato anestésico-cirúrgico, desenvolveu-se quadro de taquicardia, sudorese profusa, aumento da capnometria, rigidez muscular e hipertermia (41,5 ºC).\n\nDiante do exposto, além de hidratação intravenosa vigorosa e resfriamento ativo da paciente, a melhor conduta para o caso é:",
    "options": [
      "Administração de dantrolene sódico.",
      "Reversão da dose do fentanil com administração de naloxona.",
      "Aumento da dose de atracúrio, para reduzir a rigidez muscular e o hipermetabolismo.",
      "Infusão de providência contínua de noradrenalina, para tratamento do choque anafilático."
    ],
    "correctAnswer": 0,
    "explanation": "Durante anestesia com halogenado (sevoflurano), taquicardia, aumento do CO₂ expirado (sinal mais precoce), rigidez muscular e hipertermia caracterizam hipertermia maligna (defeito do receptor de rianodina, RYR1). Conduta: suspender o halogenado (e succinilcolina), hiperventilar com O₂ a 100%, administrar dantrolene 2,5 mg/kg IV (repetir até controle), resfriar e tratar hipercalemia e acidose.",
    "commentary": "Naloxona (B): reverte opioides; o fentanil não causa hipertermia nem rigidez com hipercapnia progressiva desse tipo.\n\nAumentar atracúrio (C): bloqueadores não despolarizantes não revertem a contratura muscular da hipertermia maligna, que é intracelular.\n\nNoradrenalina por anafilaxia (D): anafilaxia cursa com hipotensão, broncoespasmo e rash, não hipertermia e hipercapnia.",
    "reference": "Miller – Anesthesia (9ª ed.); Sociedade Brasileira de Anestesiologia – Protocolo de hipertermia maligna",
    "tags": [
      "hipertermia maligna",
      "dantrolene",
      "complicações anestésicas",
      "anestesiologia"
    ],
    "tip": "↑ EtCO₂ + rigidez + febre após halogenado = dantrolene."
  },
  {
    "id": "idor2026-19",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Paciente de 56 anos é atendida por quadro de sangramento e dor perianal persistente há aproximadamente 2 meses. Relata pequena quantidade de sangue vermelho vivo nas fezes, o que atribuiu a hemorroidas. Todavia, o sangramento aumentou em frequência e intensidade, passando a ser acompanhado por dor contínua na região anal. A paciente relata ainda constipação com fezes em fita. Refere ser tabagista há 30 anos. Ao exame físico, apresenta lesão ulcerada e vegetante na borda anal, com 3 cm de diâmetro, sendo endurecida e de contornos irregulares. A biópsia da lesão confirma, ao exame histopatológico, um carcinoma escamoso.\n\nA etiologia mais comum desse tipo de câncer está relacionada à:",
    "options": [
      "Mutação no gene HER2-Neu.",
      "Mutação no gene KRAS.",
      "Infecção pelo vírus HPV.",
      "Infecção pelo vírus HIV."
    ],
    "correctAnswer": 2,
    "explanation": "O carcinoma espinocelular (escamoso) do canal e da margem anal é causado principalmente pela infecção persistente por HPV de alto risco (sobretudo HPV 16), presente em cerca de 90% dos casos. Tabagismo, HIV (pela imunossupressão), sexo anal receptivo e imunossupressão são cofatores. O tratamento de escolha, em geral, é quimiorradioterapia (esquema de Nigro).",
    "commentary": "HER2-neu (A): relevante no câncer de mama e gástrico, não no CEC anal.\n\nKRAS (B): mutação relevante no adenocarcinoma colorretal, não no CEC anal.\n\nHIV (D): é fator de risco importante, mas atua facilitando a persistência do HPV; não é a etiologia direta.",
    "reference": "NCCN Guidelines – Anal Carcinoma; INCA – Câncer de ânus",
    "tags": [
      "câncer de canal anal",
      "HPV",
      "carcinoma espinocelular",
      "coloproctologia"
    ],
    "tip": "CEC anal = HPV 16; tratamento = Nigro (QT + RT)."
  },
  {
    "id": "idor2026-20",
    "topography": "1.1",
    "topic": "TCE",
    "module": "Cirurgia",
    "text": "Homem de 85 anos, hipertenso há longa data e revascularizado há 15 anos, é trazido à unidade de emergência por familiares, em função de quadro de diminuição da interação social, dificuldade de se alimentar e sonolência diurna. Durante o atendimento, a acompanhante refere que, há duas semanas, o paciente foi atendido na UPA e liberado após queda da própria altura no banheiro, com evidências de possível TCE (traumatismo cranioencefálico). Ao exame físico, o paciente encontra-se afebril, estável hemodinamicamente e eupneico, estando evidentemente sonolento, falando frases desconexas; sinais vitais estáveis. O paciente vem em uso regular de pantoprazol 40 mg/dia, AAS 100 mg/dia, clopidogrel 75 mg/dia e olmesartana 20 mg duas vezes/dia. É realizada ressonância magnética de encéfalo, que revela o achado mostrado na figura abaixo.\n\nO diagnóstico mais adequado do caso é:",
    "options": [
      "Contusão cerebral.",
      "Hematoma subdural crônico.",
      "Hematoma extradural crônico.",
      "Demência de Alzheimer com importante atrofia cerebral."
    ],
    "correctAnswer": 1,
    "explanation": "Idoso, em dupla antiagregação (AAS + clopidogrel), com queda há duas semanas, evoluindo com sonolência, confusão e declínio funcional subagudo. A imagem mostra coleção extra-axial em crescente sobre o hemisfério, que acompanha a convexidade e cruza suturas, com efeito de massa: hematoma subdural crônico. A atrofia cerebral do idoso estira as veias-ponte, que se rompem com traumas mínimos.",
    "commentary": "Contusão cerebral (A): é lesão intraparenquimatosa (geralmente frontotemporal), não coleção extra-axial em crescente.\n\nHematoma extradural crônico (C): o extradural é biconvexo (lentiforme), limitado pelas suturas, geralmente agudo e por lesão da artéria meníngea média.\n\nAlzheimer com atrofia (D): a imagem mostra coleção com efeito de massa e o quadro é subagudo após trauma, não demência progressiva de anos.",
    "reference": "Greenberg – Handbook of Neurosurgery (10ª ed.); ATLS (10ª ed.), cap. Traumatismo cranioencefálico",
    "tags": [
      "hematoma subdural crônico",
      "traumatismo cranioencefálico",
      "neurocirurgia"
    ],
    "tip": "Idoso + antiagregante + queda há semanas + confusão = subdural crônico (crescente).",
    "image": "/images/idor2026-20.webp"
  },
  {
    "id": "idor2026-21",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Adolescente de 15 anos chega desacompanhada para consulta ginecológica de primeira vez. Solicita início de método contraceptivo por ter iniciado vida sexual há 5 meses.\n\nA conduta que deve ser adotada de forma mais segura e correta é:",
    "options": [
      "Proceder à consulta normalmente e orientá-la quanto aos métodos contraceptivos possíveis, iniciando o mais seguro para seu caso.",
      "Proceder normalmente à consulta, mas só iniciar método contraceptivo se houver autorização de um responsável.",
      "Realizar a consulta, mas orientar que, no retorno, a mesma esteja acompanhada do responsável.",
      "Reagendar a consulta, solicitando que a paciente retorne com um responsável."
    ],
    "correctAnswer": 0,
    "explanation": "Adolescentes têm direito a atendimento sigiloso e desacompanhado, com orientação e prescrição de contracepção, segundo o ECA, o Código de Ética Médica (art. 74) e o Ministério da Saúde. A presença de responsável não é condição para consulta nem para prescrição; o sigilo só é quebrado diante de risco à vida ou à saúde da adolescente ou de terceiros (ex.: violência). Deve-se avaliar se há violência sexual (relação com menor de 14 anos é estupro de vulnerável; aqui ela iniciou aos ~14 anos e meio).",
    "commentary": "Só iniciar com autorização (B), pedir que volte acompanhada (C) e reagendar (D): condicionar o atendimento ao responsável fere o direito ao sigilo e à saúde sexual e reprodutiva, afastando a adolescente do serviço e aumentando o risco de gravidez não planejada.",
    "reference": "Ministério da Saúde – Marco Legal: Saúde, um Direito de Adolescentes; Código de Ética Médica (art. 74); FEBRASGO – Anticoncepção na adolescência",
    "tags": [
      "contracepção na adolescência",
      "sigilo médico",
      "ética médica",
      "ginecologia"
    ],
    "tip": "Adolescente desacompanhada: atender, orientar e prescrever com sigilo."
  },
  {
    "id": "idor2026-22",
    "topography": "5.1",
    "topic": "Síndrome dos ovários policísticos",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 30 anos, G0P0A0, sobrepeso, chega para consulta de rotina com vistas à realização de exames de acompanhamento anual. Durante a coleta da anamnese, a paciente refere dificuldade para perder peso e para engravidar, além de apresentar acnes frequentes em região mandibular, no tronco, colo e dorso. Ao exame físico, apresenta lesões cutâneas escurecidas e aveludadas na região cervical e axilas.\n\nApós a realização da coleta do preventivo, a conduta que deve ser realizada é:",
    "options": [
      "Solicitar ressonância magnética de pelve, visando confirmar hipótese diagnóstica de endometriose.",
      "Solicitar inicialmente apenas os exames de rotina anuais, reavaliando em um ano se a paciente mantiver o mesmo quadro sintomatológico.",
      "Tranquilizar a paciente sobre a normalidade dos sintomas, que são justificados pelas variações hormonais normais do ciclo menstrual de algumas mulheres.",
      "Solicitar exames laboratoriais de rotina, além de padrão hormonal, incluindo dosagem de SDHEA, e ultrassonografia transvaginal, visando investigar suspeita de síndrome dos ovários policísticos."
    ],
    "correctAnswer": 3,
    "explanation": "Sobrepeso, dificuldade para engravidar (anovulação), acne e acantose nigricans (resistência insulínica) sugerem síndrome dos ovários policísticos. A investigação inclui excluir outras causas de hiperandrogenismo e anovulação (TSH, prolactina, 17-OH-progesterona, testosterona, SDHEA), ultrassonografia transvaginal para morfologia ovariana e rastreio metabólico (glicemia/TOTG, perfil lipídico).",
    "commentary": "RM para endometriose (A): não há dismenorreia, dispareunia ou dor pélvica crônica.\n\nSó rotina e reavaliar em 1 ano (B): atrasa diagnóstico e tratamento de condição com repercussão metabólica e reprodutiva.\n\nTranquilizar como variação normal (C): acantose, acne e infertilidade não são variações fisiológicas do ciclo.",
    "reference": "FEBRASGO – Síndrome dos ovários policísticos (2023); International evidence-based guideline for PCOS (2023)",
    "tags": [
      "síndrome dos ovários policísticos",
      "hiperandrogenismo",
      "acantose nigricans",
      "ginecologia endócrina"
    ],
    "tip": "SOP = 2 de 3 (Rotterdam): oligo/anovulação, hiperandrogenismo, ovários policísticos."
  },
  {
    "id": "idor2026-23",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 28 anos, G0P0A0, retorna para avaliação ginecológica trazendo resultados de exames de rotina. A ultrassonografia transvaginal e os exames laboratoriais não revelam alterações, enquanto o exame citopatológico de colo uterino evidencia resultado ASCUS. Os últimos exames preventivos, realizados há 3 e 1 anos, não mostravam alterações.\n\nO seguimento mais adequado para a paciente, com base nas indicações do Ministério da Saúde, deve ser:",
    "options": [
      "Coletar novo exame preventivo na presente consulta e solicitar a realização de colposcopia.",
      "Tranquilizar a paciente, dada a normalidade dos resultados anteriores, e solicitar nova coleta em 3 anos.",
      "Tranquilizar a paciente, dada a normalidade dos resultados anteriores, e solicitar nova coleta em 1 ano.",
      "Tranquilizar a paciente, dada a normalidade dos resultados anteriores, e solicitar retorno em 6 meses para nova coleta."
    ],
    "correctAnswer": 2,
    "explanation": "Pelas Diretrizes do Ministério da Saúde/INCA (2016) para ASC-US: mulheres com menos de 25 anos repetem a citologia em 3 anos; entre 25 e 29 anos, repetem em 12 meses; com 30 anos ou mais, repetem em 6 meses. Se a repetição vier ASC-US ou mais grave, encaminha-se à colposcopia. A paciente tem 28 anos: nova citologia em 1 ano.",
    "commentary": "Colposcopia imediata (A): só indicada para ASC-US se houver repetição alterada (ou imunossupressão).\n\nRepetir em 3 anos (B): conduta para menores de 25 anos.\n\nRepetir em 6 meses (D): conduta para 30 anos ou mais.",
    "reference": "INCA/Ministério da Saúde – Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero (2016)",
    "tags": [
      "ASC-US",
      "rastreamento do câncer de colo do útero",
      "citologia oncótica",
      "ginecologia"
    ],
    "tip": "ASC-US: < 25 anos → 3 anos; 25–29 → 12 meses; ≥ 30 → 6 meses."
  },
  {
    "id": "idor2026-24",
    "topography": "5.1",
    "topic": "Vaginose bacteriana",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 20 anos chega à consulta ginecológica queixando-se de corrimento vaginal malcheiroso e em grande quantidade. Relata surgimento do quadro após o período menstrual, tendo o corrimento coloração acinzentada e odor fétido intenso. Nega prurido ou sintomas associados.\n\nO agente etiológico mais provável do quadro é:",
    "options": [
      "Candida albicans.",
      "Gardnerella vaginalis.",
      "Treponema pallidum.",
      "Trichomonas vaginalis."
    ],
    "correctAnswer": 1,
    "explanation": "Corrimento acinzentado, abundante, homogêneo, com odor fétido ('de peixe'), que piora após menstruação ou relação sexual (pH alcalino), sem prurido, caracteriza vaginose bacteriana, associada à Gardnerella vaginalis (com anaeróbios). Critérios de Amsel: corrimento, pH > 4,5, teste das aminas positivo e clue cells. Tratamento: metronidazol.",
    "commentary": "Candida albicans (A): corrimento branco grumoso, sem odor, com prurido intenso e hiperemia.\n\nTreponema pallidum (C): causa sífilis (úlcera indolor), não corrimento vaginal.\n\nTrichomonas vaginalis (D): corrimento amarelo-esverdeado, bolhoso, com prurido, colo em framboesa; é IST.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "vaginose bacteriana",
      "corrimento vaginal",
      "ginecologia"
    ],
    "tip": "Cinza + odor de peixe + sem prurido = vaginose (metronidazol)."
  },
  {
    "id": "idor2026-25",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 48 anos apresenta nódulo indolor na mama direita, detectado há 3 meses, após trauma local. Apresenta histórico familiar de câncer de mama em tia materna (aos 41 anos de idade). Mamografia evidencia assimetria focal no quadrante superior externo da mama direita, classificada como BI-RADS 0.\n\nVisando à melhor investigação do quadro, o próximo passo deve ser a realização de:",
    "options": [
      "Ultrassonografia de mamas.",
      "Punção aspirativa por agulha fina.",
      "Tomografia computadorizada de mama.",
      "Biópsia excisional de fragmento mamário."
    ],
    "correctAnswer": 0,
    "explanation": "BI-RADS 0 significa avaliação incompleta: é preciso complementar a investigação com incidências adicionais (compressão localizada, magnificação) e/ou ultrassonografia antes de classificar. Diante de nódulo palpável com assimetria focal, a ultrassonografia é o próximo passo, definindo se há lesão sólida/cística e a necessidade de biópsia (core biopsy).",
    "commentary": "PAAF (B): não se biopsia antes de caracterizar a lesão por imagem; e a core biopsy é preferível à PAAF para lesões sólidas.\n\nTomografia de mama (C): não faz parte da investigação de lesões mamárias.\n\nBiópsia excisional (D): invasiva e prematura; reservada a casos selecionados após imagem e biópsia percutânea.",
    "reference": "Colégio Brasileiro de Radiologia – BI-RADS (ACR, 5ª ed.); INCA – Diretrizes para a detecção precoce do câncer de mama",
    "tags": [
      "BI-RADS",
      "mamografia",
      "nódulo de mama",
      "mastologia"
    ],
    "tip": "BI-RADS 0 = incompleto: complementar com imagem (USG/incidências)."
  },
  {
    "id": "idor2026-26",
    "topography": "5.2",
    "topic": "Abortamento",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 28 anos comparece à unidade de emergência com história de atraso menstrual há 2 meses, referindo que fez teste de beta-hCG sérico com resultado positivo. Relata sangramento vaginal e dor em baixo ventre do tipo cólica. Ao exame físico, apresenta abdome doloroso à palpação profunda em hipogástrio, sem sinais de irritação peritoneal; toque vaginal com orifício cervical interno aberto, com sangramento vaginal de moderada quantidade. Foi realizada ultrassonografia transvaginal na unidade de emergência, sendo evidenciada imagem sugestiva de restos ovulares.\n\nO diagnóstico correto do caso é:",
    "options": [
      "Neoplasia trofoblástica gestacional.",
      "Abortamento incompleto.",
      "Abortamento completo.",
      "Gravidez ectópica."
    ],
    "correctAnswer": 1,
    "explanation": "Atraso menstrual com beta-hCG positivo, sangramento e cólica, colo aberto e ultrassonografia com restos ovulares: abortamento incompleto. Conduta: esvaziamento uterino (AMIU, curetagem ou misoprostol, conforme idade gestacional e quadro) e imunoglobulina anti-D se Rh negativo.",
    "commentary": "Neoplasia trofoblástica gestacional (A): suspeita-se por beta-hCG persistente ou em ascensão após gestação, útero aumentado e imagem 'em flocos de neve' (mola); não por restos ovulares com colo aberto.\n\nAbortamento completo (C): o colo tende a se fechar, a dor e o sangramento diminuem e o útero está vazio (endométrio < 15 mm).\n\nGravidez ectópica (D): o colo fica fechado e não há restos intrauterinos; há massa anexial e dor localizada.",
    "reference": "FEBRASGO – Abortamento; Ministério da Saúde – Atenção humanizada ao abortamento (2011)",
    "tags": [
      "abortamento incompleto",
      "sangramento da primeira metade da gestação",
      "obstetrícia"
    ],
    "tip": "Colo aberto + restos = incompleto; colo aberto + saco íntegro = inevitável."
  },
  {
    "id": "idor2026-27",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "O acompanhamento pré-natal é fundamental para o transcorrer adequado da gestação. A ultrassonografia morfológica do segundo trimestre, realizada entre 20 e 24 semanas, tem como principal objetivo:",
    "options": [
      "Avaliar a localização placentária e a posição fetal.",
      "Determinar com melhor precisão a idade gestacional.",
      "Avaliar a anatomia fetal detalhada, para rastreamento de malformações.",
      "Realizar o rastreamento da presença de macrossomia fetal e o risco de diabetes mellitus gestacional."
    ],
    "correctAnswer": 2,
    "explanation": "A ultrassonografia morfológica do 2º trimestre (20–24 semanas) tem como objetivo principal a avaliação detalhada da anatomia fetal (SNC, face, coração, abdome, membros) para rastrear malformações estruturais. Também se avaliam placenta, líquido amniótico e crescimento, e pode-se medir o colo para rastreio de parto prematuro.",
    "commentary": "Placenta e posição fetal (A): são avaliadas, mas não são o objetivo principal; a posição fetal no 2º trimestre é irrelevante.\n\nDatar a gestação (B): a datação mais precisa é no 1º trimestre (CCN entre 7 e 14 semanas).\n\nMacrossomia e diabetes gestacional (D): macrossomia é avaliada no 3º trimestre; o DMG é rastreado por glicemia e TOTG, não por ultrassom.",
    "reference": "FEBRASGO – Ultrassonografia em obstetrícia; ISUOG Practice Guidelines (2022)",
    "tags": [
      "ultrassonografia morfológica",
      "pré-natal",
      "rastreamento de malformações",
      "obstetrícia"
    ],
    "tip": "Datação = 1º tri; morfologia = 20–24 sem."
  },
  {
    "id": "idor2026-28",
    "topography": "5.2",
    "topic": "Descolamento prematuro de placenta",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente com 35 semanas de gestação apresenta dor abdominal e sangramento vaginal intenso, com coágulos. Ao exame, a pressão arterial se encontra em 150 x 100 mmHg, sendo o útero hipertônico, com BCF de 100 bpm e toque vaginal com 3 cm de dilatação.\n\nA hipótese diagnóstica correta e conduta indicada são:",
    "options": [
      "Descolamento prematuro de placenta; solicitar a realização de ultrassonografia obstétrica de emergência.",
      "Descolamento prematuro de placenta; estabilização clínica e realização de cesariana.",
      "Placenta prévia; solicitar a realização de ultrassonografia obstétrica de emergência.",
      "Placenta prévia; estabilização clínica e realização de cesariana."
    ],
    "correctAnswer": 1,
    "explanation": "Sangramento com coágulos, dor abdominal, útero hipertônico, bradicardia fetal (100 bpm) e hipertensão (150 x 100 mmHg, fator de risco): descolamento prematuro de placenta, diagnóstico clínico. Com feto vivo e sofrimento fetal, fora de período expulsivo iminente (3 cm), conduta: estabilização materna e cesariana imediata. Amniotomia, se possível, reduz a pressão intrauterina.",
    "commentary": "DPP; ultrassonografia de emergência (A): o diagnóstico é clínico e o ultrassom tem baixa sensibilidade; atrasar a extração com feto em sofrimento piora o prognóstico.\n\nPlacenta prévia; ultrassom (C) e placenta prévia; cesariana (D): a placenta prévia dá sangramento indolor, vermelho vivo, com útero de tônus normal e BCF geralmente preservados.",
    "reference": "FEBRASGO – Descolamento prematuro de placenta; Ministério da Saúde – Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "descolamento prematuro de placenta",
      "hemorragia da segunda metade",
      "obstetrícia"
    ],
    "tip": "DPP: dor + hipertonia + sangue escuro + HAS. Prévia: indolor, vermelho vivo."
  },
  {
    "id": "idor2026-29",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 40 semanas de idade gestacional, primigesta, foi admitida em trabalho de parto às 13h00, momento em que a atividade uterina (AU) era 2/10’/50’’, havendo 5 cm de dilatação, feto em -3 de DeLee e BCF normais. Às 16h00, estava com AU 3/10’/50’’, 7 cm de dilatação, feto em -2 de DeLee e BCF normais. Às 20h00, a AU era 4/10’/60’’, sendo o toque vaginal exatamente igual ao das 16h00.\n\nO diagnóstico correto é:",
    "options": [
      "Distocia funcional.",
      "Fase ativa prolongada.",
      "Apresentação oblíqua.",
      "Desproporção cefalopélvica."
    ],
    "correctAnswer": 3,
    "explanation": "Na fase ativa, a paciente dilatou de 5 para 7 cm em 3 horas, mas entre 16h e 20h, com contrações adequadas e até mais intensas (4/10'/60''), a dilatação e a altura (-2 DeLee) não mudaram por 4 horas: parada secundária da dilatação (e da descida). Com dinâmica uterina eficiente, a parada secundária sugere desproporção cefalopélvica, e a conduta é cesariana.",
    "commentary": "Distocia funcional (A): ocorreria com contrações insuficientes (hipoatividade uterina); aqui a dinâmica é adequada.\n\nFase ativa prolongada (B): é dilatação lenta (< 1 cm/h) mas progressiva; aqui houve parada completa.\n\nApresentação oblíqua (C): é situação fetal anômala, não diagnóstico do partograma; não há dado que a sugira.",
    "reference": "Ministério da Saúde – Diretrizes Nacionais de Assistência ao Parto Normal (2017); Zugaib – Obstetrícia",
    "tags": [
      "partograma",
      "parada secundária da dilatação",
      "desproporção cefalopélvica",
      "obstetrícia"
    ],
    "tip": "Parada secundária com contrações boas = DCP."
  },
  {
    "id": "idor2026-30",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma gestante de 27 anos, com 12 semanas de idade gestacional, apresenta sorologia positiva para toxoplasmose IgG e IgM. A conduta indicada é:",
    "options": [
      "Solicitar teste de avidez de IgG; caso haja alta avidez, orientar que a infecção é passada e tranquilizar a gestante.",
      "Solicitar teste de avidez de IgM; caso haja alta avidez, iniciar o tratamento com terapia tríplice.",
      "Iniciar administração de espiramicina e repetir a sorologia em 3 semanas.",
      "Manter seguimento pré-natal habitual."
    ],
    "correctAnswer": 0,
    "explanation": "IgG e IgM positivas para toxoplasmose antes de 16 semanas: solicita-se teste de avidez de IgG na mesma amostra. Alta avidez indica infecção há mais de 3–4 meses, ou seja, anterior à gestação, sem risco de transmissão: tranquiliza-se a gestante e mantém-se o pré-natal habitual. Baixa avidez sugere infecção recente e indica espiramicina e investigação fetal.",
    "commentary": "Avidez de IgM (B): o teste de avidez é feito na IgG; e terapia tríplice só se usa com infecção fetal confirmada.\n\nEspiramicina e repetir sorologia (C): antes de 16 semanas, a conduta é definida pela avidez; muitos protocolos iniciam espiramicina enquanto aguardam o resultado, mas não é o passo correto isoladamente.\n\nSeguimento habitual (D): sem avidez, não se pode afastar infecção aguda.",
    "reference": "Ministério da Saúde – Protocolo de Notificação e Investigação: Toxoplasmose Gestacional e Congênita (2018); FEBRASGO",
    "tags": [
      "toxoplasmose na gestação",
      "teste de avidez",
      "pré-natal",
      "obstetrícia"
    ],
    "tip": "IgG+ IgM+ antes de 16 sem: avidez alta = infecção antiga."
  },
  {
    "id": "idor2026-31",
    "topography": "11",
    "topic": "Diarreia aguda",
    "module": "Pediatria",
    "text": "Criança com 4 anos é trazida à unidade de emergência pela mãe, em função de diarreia e febre há três dias. Mãe nega vômitos, sangue ou muco nas fezes, bem como quaisquer outros sintomas associados. Criança apresenta sede intensa, solicitando líquidos. Sua saturação de O2 é de 98%, o tempo de enchimento capilar de 1 segundo e as mucosas coradas e hidratadas. A criança segue urinando normalmente, sem alterações à ausculta pulmonar e cardíaca, além de ter pressão arterial normal.\n\nA conduta mais acertada para o caso é:",
    "options": [
      "Antiemético e antibiótico por via oral.",
      "Repositor de flora, soro de reidratação oral, zinco e antitérmico.",
      "Hidratação intravenosa vigorosa devido à gravidade da desidratação.",
      "Antibiótico e hidratação intravenosa, procedendo a internação do paciente."
    ],
    "correctAnswer": 1,
    "explanation": "Criança com diarreia aguda sem sangue, bom estado geral, mucosas úmidas, enchimento capilar normal e diurese preservada: sem desidratação (a sede isolada não basta para classificar como desidratação). Conduta: Plano A, com tratamento domiciliar — aumentar líquidos e soro de reidratação oral após cada evacuação, manter alimentação, zinco por 10–14 dias, antitérmico se febre e orientação de sinais de alerta. Probióticos são opcionais (benefício modesto); a banca os incluiu na alternativa correta.",
    "commentary": "Antiemético e antibiótico (A): não há vômitos; antibiótico só em disenteria com comprometimento do estado geral, cólera ou imunossupressão.\n\nHidratação venosa vigorosa (C): reservada para desidratação grave (Plano C).\n\nAntibiótico, hidratação venosa e internação (D): não há desidratação nem sinais de gravidade.",
    "reference": "Ministério da Saúde – Manejo do paciente com diarreia (cartaz 2023); SBP – Diarreia aguda",
    "tags": [
      "diarreia aguda",
      "plano A",
      "terapia de reidratação oral",
      "pediatria"
    ],
    "tip": "Sem desidratação = Plano A: SRO + zinco + manter dieta."
  },
  {
    "id": "idor2026-32",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "Lactente do sexo masculino com 2 meses chega à unidade de emergência trazido pela mãe, que se queixa de que o bebê se encontra com coriza e cansaço para mamar há dois dias. Nega febre ou sintomas associados. Ao exame físico, a criança está normocorada e hidratada, tendo ausculta pulmonar com sibilos difusos e esforço respiratório leve a moderado, com saturação periférica de oxigênio de 95%.\n\nA melhor orientação para o caso é:",
    "options": [
      "Prescrever macrolídeo por via oral para início imediato ao nível do domicílio.",
      "Internar o paciente em CTI pediátrico e proceder acesso à via aérea definitiva, visando instituir ventilação invasiva.",
      "Internar o paciente, prescrever resgate com salbutamol e oxigênio em máscara, se saturação de oxigênio abaixo de 94%.",
      "Prescrever lavagem nasal com soro fisiológico seguida de aspiração nasal, orientando alta com tal conduta no domicílio."
    ],
    "correctAnswer": 3,
    "explanation": "Lactente de 2 meses com coriza seguida de sibilos e desconforto leve a moderado: bronquiolite viral aguda (VSR). O tratamento é de suporte — lavagem e aspiração nasal, hidratação, alimentação fracionada. Com saturação de 95% (acima do limiar de 90–92%), sem apneia, sem desidratação e aceitando alimentação, o gabarito considera seguro o manejo domiciliar com orientação de sinais de alarme. Na prática, a idade < 3 meses é fator de risco para gravidade e exige reavaliação próxima.",
    "commentary": "Macrolídeo (A): bronquiolite é viral; antibiótico não está indicado.\n\nCTI e ventilação invasiva (B): não há insuficiência respiratória, apneia ou hipoxemia.\n\nInternar com salbutamol (C): broncodilatadores não são recomendados de rotina na bronquiolite (sem benefício); oxigênio só se SatO₂ < 90–92%.",
    "reference": "SBP – Diretrizes para o manejo da infecção causada pelo VSR (2017); AAP – Bronchiolitis Guideline (2014)",
    "tags": [
      "bronquiolite viral aguda",
      "VSR",
      "lactente sibilante",
      "pediatria"
    ],
    "tip": "Bronquiolite: suporte; sem salbutamol, sem corticoide, sem antibiótico."
  },
  {
    "id": "idor2026-33",
    "topography": "11",
    "module": "Pediatria",
    "text": "O sarampo é uma doença viral potencialmente grave, que pode evoluir com agravamento do quadro e sequelas.\n\nExistem diversos estudos que relacionam a morbidade e mortalidade do sarampo à deficiência de vitamina:",
    "options": [
      "C",
      "E",
      "D",
      "A"
    ],
    "correctAnswer": 3,
    "explanation": "A deficiência de vitamina A está associada a maior gravidade, complicações (pneumonia, diarreia, cegueira por xeroftalmia) e mortalidade no sarampo. OMS e Ministério da Saúde recomendam suplementar vitamina A em todas as crianças com sarampo: 50.000 UI (< 6 meses), 100.000 UI (6–11 meses) ou 200.000 UI (≥ 12 meses), no diagnóstico e no dia seguinte.",
    "commentary": "Vitamina C (A), E (B) e D (C): não têm associação consistente com a morbimortalidade do sarampo nem indicação de suplementação no tratamento.",
    "reference": "Ministério da Saúde – Guia de Vigilância em Saúde (2024), cap. Sarampo; OMS",
    "tags": [
      "sarampo",
      "vitamina A",
      "doenças exantemáticas",
      "infectologia pediátrica"
    ],
    "tip": "Sarampo = vitamina A em 2 doses."
  },
  {
    "id": "idor2026-34",
    "topography": "14",
    "topic": "Emergências pediátricas",
    "module": "Pediatria",
    "text": "Mãe chega desesperada à unidade de emergência com filha de 6 anos engasgada com bala dura. A criança não consegue falar e apresenta dificuldade intensa para respirar; tenta tossir, mas não consegue. A criança apresenta olhar assustado, lábios arroxeados e leva mão ao pescoço.\n\nA conduta imediata deve ser:",
    "options": [
      "Realizar rápidas compressões em região epigástrica.",
      "Realizar varredura digital para retirar o corpo estranho.",
      "Realizar ressuscitação cardiopulmonar imediata no chão.",
      "Realizar golpes nas costas da criança deitada em decúbito lateral."
    ],
    "correctAnswer": 0,
    "explanation": "Criança com obstrução grave de via aérea por corpo estranho (não fala, não tosse efetivamente, cianose, sinal universal de engasgo), ainda consciente. Em crianças acima de 1 ano, a manobra indicada é a de Heimlich: compressões abdominais subdiafragmáticas rápidas, para cima e para dentro, até a expulsão do objeto ou perda da consciência (então RCP, inspecionando a boca antes das ventilações).",
    "commentary": "Varredura digital às cegas (B): contraindicada, pode empurrar o objeto mais para dentro; só se remove se o objeto estiver visível.\n\nRCP imediata (C): indicada apenas se a criança ficar inconsciente.\n\nGolpes nas costas em decúbito (D): golpes dorsais com compressões torácicas são a manobra para lactentes (< 1 ano).",
    "reference": "American Heart Association – Diretrizes de RCP e ACE (2020); SBP – Engasgo",
    "tags": [
      "obstrução de vias aéreas por corpo estranho",
      "manobra de Heimlich",
      "emergência pediátrica",
      "pediatria"
    ],
    "tip": "> 1 ano consciente: Heimlich; < 1 ano: 5 golpes dorsais + 5 compressões torácicas."
  },
  {
    "id": "idor2026-35",
    "topography": "3.1",
    "topic": "Doença celíaca",
    "module": "Pediatria",
    "text": "Nos últimos anos, tem-se percebido um aumento no número de casos de doença celíaca. Sobre esta condição patológica, infere-se que:",
    "options": [
      "O diagnóstico definitivo é confirmado com a realização de biópsia do intestino delgado antes da retirada do glúten da alimentação.",
      "Deve-se retirar imediatamente o glúten da alimentação da criança, antes mesmo da realização de sorologia ou exame histopatológico.",
      "A doença celíaca apresenta relação direta com exposição ambiental, sem predisposição individual relacionada à presença de certos antígenos HLA.",
      "Endoscopia digestiva alta pode evidenciar sinais característicos da doença, como hiperplasia de criptas, atrofia de vilosidades e infiltrados linfocitários intraepiteliais."
    ],
    "correctAnswer": 3,
    "explanation": "Na doença celíaca, a endoscopia digestiva alta pode mostrar sinais macroscópicos sugestivos (serrilhamento das pregas, aspecto em mosaico, redução das pregas), e a biópsia duodenal revela hiperplasia de criptas, atrofia vilositária e linfocitose intraepitelial (classificação de Marsh). Observação: esses três achados são histológicos, obtidos pela biópsia colhida na EDA; a banca os atribuiu à endoscopia.",
    "commentary": "Biópsia como confirmação definitiva (A): a biópsia é colhida em dieta com glúten, mas em crianças com anti-transglutaminase IgA > 10 vezes o limite e antiendomísio positivo, a ESPGHAN permite diagnóstico sem biópsia; por isso a banca não a considerou obrigatória.\n\nRetirar o glúten antes dos exames (B): erro clássico; negativa sorologia e histologia, impedindo o diagnóstico.\n\nSem predisposição HLA (C): a doença ocorre quase exclusivamente em portadores de HLA-DQ2 ou DQ8.",
    "reference": "ESPGHAN – Guidelines for diagnosing coeliac disease (2020); Ministério da Saúde – PCDT Doença Celíaca",
    "tags": [
      "doença celíaca",
      "classificação de Marsh",
      "gastroenterologia pediátrica",
      "pediatria"
    ],
    "tip": "Celíaca: investigar COM glúten; HLA-DQ2/DQ8; Marsh na biópsia."
  },
  {
    "id": "idor2026-36",
    "topography": "11",
    "module": "Pediatria",
    "text": "Chega para consulta, no ambulatório de pediatria de um hospital-escola, uma mãe trazendo seu filho de 7 anos, por orientação de pediatra que o acompanha há meses, para investigação de possível síndrome congênita. A criança é obesa, tem baixa estatura, hipogonadismo, atraso no desenvolvimento psicomotor, olhos amendoados e boca triangular. Mãe relata história de hipotonia importante ao nascimento.\n\nA síndrome mais provável de estar presente no caso é:",
    "options": [
      "Williams.",
      "Edwards.",
      "Prader-Willi.",
      "Ehrlers-Danlos."
    ],
    "correctAnswer": 2,
    "explanation": "Hipotonia neonatal grave (com dificuldade de sucção), seguida de hiperfagia e obesidade na infância, baixa estatura, hipogonadismo, atraso do desenvolvimento, olhos amendoados e boca triangular (lábio superior fino): síndrome de Prader-Willi, por perda da expressão de genes paternos da região 15q11-q13 (deleção paterna, dissomia uniparental materna ou defeito de imprinting).",
    "commentary": "Williams (A): deleção 7q11.23, com fácies de 'elfo', estenose aórtica supravalvar, hipercalcemia e personalidade sociável.\n\nEdwards (B): trissomia do 18, com mãos fechadas com dedos sobrepostos, pés em mata-borrão e alta mortalidade no 1º ano.\n\nEhlers-Danlos (D): doença do colágeno com hiperelasticidade cutânea e hipermobilidade articular, sem obesidade ou hipogonadismo.",
    "reference": "Nelson – Tratado de Pediatria (21ª ed.), cap. Genética; SBP – Tratado de Pediatria",
    "tags": [
      "síndrome de Prader-Willi",
      "síndromes genéticas",
      "imprinting genômico",
      "genética médica"
    ],
    "tip": "Prader-Willi: hipotonia neonatal → hiperfagia/obesidade; paterno ausente (15q)."
  },
  {
    "id": "idor2026-37",
    "topography": "11",
    "topic": "Alimentação complementar",
    "module": "Pediatria",
    "text": "Além de possuir baixo teor de cálcio, ferro, zinco, vitaminas C, D e E, e possuir excesso de cálcio, fósforo, sódio, cloro e potássio, o leite de vaca não modificado apresenta nível elevado de proteínas, principalmente caseína, o que pode sobrecarregar os rins do lactente.\n\nPor esse motivo, o leite de vaca só pode ser oferecido à criança acima de:",
    "options": [
      "1 ano de vida.",
      "3 anos de vida.",
      "6 meses de vida.",
      "1 ano e 6 meses de vida."
    ],
    "correctAnswer": 0,
    "explanation": "O leite de vaca integral não modificado não deve ser oferecido antes de 1 ano de idade (SBP e Ministério da Saúde) por excesso de proteínas e eletrólitos (sobrecarga renal de solutos), baixo teor de ferro e de ácidos graxos essenciais, risco de micro-hemorragias intestinais e anemia ferropriva, além de alergia. Até 1 ano, o ideal é leite materno; na impossibilidade, fórmula infantil.",
    "commentary": "3 anos (B) e 1 ano e 6 meses (D): não há motivo para adiar além de 1 ano; após 12 meses o leite de vaca pode fazer parte da dieta da família.\n\n6 meses (C): nessa idade inicia-se a alimentação complementar, mas o leite de vaca integral ainda é contraindicado.",
    "reference": "SBP – Manual de Alimentação: da infância à adolescência (4ª ed., 2018); Ministério da Saúde – Guia Alimentar para Crianças Brasileiras Menores de 2 Anos (2019)",
    "tags": [
      "leite de vaca",
      "alimentação no primeiro ano",
      "nutrologia pediátrica",
      "pediatria"
    ],
    "tip": "Leite de vaca integral só após 1 ano."
  },
  {
    "id": "idor2026-38",
    "topography": "11",
    "topic": "Cardiopatias congênitas",
    "module": "Pediatria",
    "text": "A síndrome de Down, condição caracterizada pela trissomia do cromossomo 21, apresenta muitas possíveis complicações relacionadas. Entre elas, encontram-se as cardiopatias congênitas.\n\nDentre as opções listadas, a cardiopatia congênita mais comumente presente na síndrome em apreço é:",
    "options": [
      "Pentalogia de Fallot.",
      "Anomalia de Ebstein.",
      "Defeito do septo atrioventricular.",
      "Transposição dos vasos da base."
    ],
    "correctAnswer": 2,
    "explanation": "Cerca de metade das crianças com síndrome de Down tem cardiopatia congênita, e a mais característica e frequente é o defeito do septo atrioventricular (forma total), seguido de CIV, CIA e persistência do canal arterial. Por isso, todo recém-nascido com Down deve fazer ecocardiograma.",
    "commentary": "Pentalogia de Fallot (A): a tetralogia de Fallot ocorre na síndrome de Down, mas é bem menos frequente que o DSAV; 'pentalogia' é variante rara.\n\nAnomalia de Ebstein (B): associada ao uso materno de lítio.\n\nTransposição das grandes artérias (D): associada a diabetes materno, não a trissomia 21.",
    "reference": "Ministério da Saúde – Diretrizes de Atenção à Pessoa com Síndrome de Down (2013); SBP",
    "tags": [
      "síndrome de Down",
      "cardiopatias congênitas",
      "defeito do septo atrioventricular",
      "cardiologia pediátrica"
    ],
    "tip": "Down = DSAV (eco em todo RN)."
  },
  {
    "id": "idor2026-39",
    "topography": "2.2",
    "topic": "Febre reumática",
    "module": "Pediatria",
    "text": "O diagnóstico de febre reumática, uma importante complicação da infecção da cavidade oral por estreptococos beta-hemolíticos do grupo A, é baseado nos critérios de Jones, os quais são divididos em critérios maiores e menores.\n\nDentre as opções abaixo, aquela que representa um critério menor para o diagnóstico de febre reumática é:",
    "options": [
      "Cardite reumática.",
      "Eritema marginado.",
      "Nódulos subcutâneos.",
      "Nível sérico de PCR acima de 3,0 mg/dL."
    ],
    "correctAnswer": 3,
    "explanation": "Pelos critérios de Jones revisados (AHA 2015), os critérios menores incluem febre, artralgia (em população de baixo risco), VHS ≥ 60 mm na 1ª hora e/ou PCR ≥ 3,0 mg/dL, e PR prolongado no ECG (se não houver cardite como critério maior). Os maiores são cardite, artrite, coreia, eritema marginado e nódulos subcutâneos.",
    "commentary": "Cardite (A), eritema marginado (B) e nódulos subcutâneos (C): são critérios maiores de Jones.",
    "reference": "Gewitz et al. – Revision of the Jones Criteria (AHA, Circulation 2015); SBC – Diretrizes Brasileiras para o Diagnóstico, Tratamento e Prevenção da Febre Reumática (2009)",
    "tags": [
      "febre reumática",
      "critérios de Jones",
      "cardiologia pediátrica",
      "pediatria"
    ],
    "tip": "Menores: febre, artralgia, VHS/PCR altos, PR longo."
  },
  {
    "id": "idor2026-40",
    "topography": "11",
    "topic": "Convulsão febril",
    "module": "Pediatria",
    "text": "Lactente com 1 ano e dez meses apresenta quadro gripal há 24 horas. Ao exame físico, a criança está febril (39,3 °C) e apresenta exantema em tronco. Ela apresentou, há 30 minutos, crise tônico-clônica generalizada com duração de 30 segundos. Avó questiona sobre a necessidade de realização de tomografia computadorizada de crânio. No momento, não há quaisquer alterações ao exame neurológico. Há histórico de que o pai da criança apresentou quadro de convulsão febril na primeira infância.\n\nA orientação mais correta a ser dada à família é que:",
    "options": [
      "Deverá ser realizado exame de imagem caso ocorra novo quadro de febre alta.",
      "Não há necessidade de realização de exame de imagem, apenas eletroencefalograma.",
      "Não há necessidade de realização de exames complementares, por se tratar de quadro de convulsão febril simples.",
      "Será realizada tomografia computadorizada de crânio com contraste e eletroencefalograma após o tratamento da infecção viral."
    ],
    "correctAnswer": 2,
    "explanation": "Crise convulsiva febril simples: criança entre 6 meses e 5 anos, crise generalizada, com duração < 15 minutos, única em 24 horas, sem déficit pós-ictal e sem infecção do SNC. História familiar é comum e reforça o diagnóstico. Não há indicação de exame de imagem, EEG ou exames laboratoriais de rotina; orienta-se a família sobre benignidade, risco de recorrência (~30%) e manejo da febre.",
    "commentary": "Imagem se nova febre alta (A): recorrência de crise febril simples não muda a indicação; imagem só com sinais focais ou suspeita de lesão.\n\nEEG (B): não é indicado na crise febril simples, pois não prediz recorrência ou epilepsia.\n\nTC com contraste e EEG (D): expõe à radiação sem benefício.",
    "reference": "AAP – Febrile Seizures: Guideline for the Neurodiagnostic Evaluation (2011); SBP – Crise febril",
    "tags": [
      "crise febril",
      "convulsão febril simples",
      "neurologia pediátrica",
      "pediatria"
    ],
    "tip": "Crise febril simples: < 15 min, generalizada, única em 24 h → sem exames."
  },
  {
    "id": "idor2026-41",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "A Estratégia Saúde da Família (eSF) é considerada a principal forma de organização da Atenção Básica no Sistema Único de Saúde (SUS).\n\nSegundo a Política Nacional de Atenção Básica, as equipes de eSF devem ser compostas minimamente por:",
    "options": [
      "Médico, enfermeiro, auxiliar e/ou técnico de enfermagem e agente comunitário de saúde.",
      "Médico, enfermeiro, psicólogo e agente comunitário de saúde.",
      "Médico, enfermeiro, dentista e agente comunitário de saúde.",
      "Médico, enfermeiro e agente comunitário de saúde."
    ],
    "correctAnswer": 0,
    "explanation": "Segundo a PNAB (Portaria nº 2.436/2017), a equipe de Saúde da Família é composta, no mínimo, por médico (preferencialmente especialista em Medicina de Família e Comunidade), enfermeiro (preferencialmente especialista em Saúde da Família), auxiliar e/ou técnico de enfermagem e agente comunitário de saúde. Podem ser acrescentados o agente de combate às endemias e a equipe de saúde bucal.",
    "commentary": "Com psicólogo (B): o psicólogo pode compor equipes multiprofissionais (eMulti), mas não a composição mínima da eSF.\n\nCom dentista (C): a equipe de Saúde Bucal é complementar, não obrigatória na eSF.\n\nSem técnico de enfermagem (D): falta o auxiliar/técnico de enfermagem, integrante obrigatório.",
    "reference": "Ministério da Saúde – Política Nacional de Atenção Básica (Portaria nº 2.436/2017)",
    "tags": [
      "estratégia saúde da família",
      "PNAB",
      "atenção primária",
      "saúde coletiva"
    ],
    "tip": "eSF mínima: médico, enfermeiro, técnico/auxiliar de enfermagem e ACS."
  },
  {
    "id": "idor2026-42",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Em relação aos diferentes desenhos de pesquisa em epidemiologia, o modelo conhecido como estudo ecológico pode ser descrito como:",
    "options": [
      "A observação detalhada de fatores de risco ligados ao meio ambiente e doenças em determinada região ao longo do tempo.",
      "O acompanhamento de pessoas expostas e não expostas a agrotóxicos, medindo a incidência de doenças com o tempo.",
      "O uso de estudos controlados e randomizados para avaliar a eficácia de tratamentos em grupos distintos.",
      "A análise de dados agregados, comparando grupos ou populações, em vez de indivíduos."
    ],
    "correctAnswer": 3,
    "explanation": "O estudo ecológico tem como unidade de análise grupos ou populações (países, municípios, bairros), e não indivíduos, usando dados agregados (ex.: taxa de consumo de sal × mortalidade por AVC entre países). É barato e rápido para gerar hipóteses, mas sujeito à falácia ecológica (atribuir ao indivíduo uma associação observada no grupo).",
    "commentary": "Observação de fatores ambientais ao longo do tempo (A): 'ecológico' não se refere a meio ambiente; a definição está na unidade de análise.\n\nExpostos e não expostos acompanhados no tempo (B): descreve estudo de coorte.\n\nEnsaio controlado randomizado (C): estudo experimental de intervenção.",
    "reference": "Medronho – Epidemiologia (2ª ed.); Rouquayrol – Epidemiologia & Saúde",
    "tags": [
      "estudo ecológico",
      "desenhos de estudo",
      "epidemiologia",
      "saúde coletiva"
    ],
    "tip": "Ecológico = dado agregado; risco de falácia ecológica."
  },
  {
    "id": "idor2026-43",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "A Política Nacional de Atenção Básica (PNAB) dá as orientações de organização da atenção primária a nível nacional.\n\nAlém dos princípios do SUS, a PNAB sinaliza como responsabilidade da atenção básica operacionalizar algumas diretrizes, entre elas:",
    "options": [
      "A regionalização, a hierarquização e a democracia.",
      "A territorialização, centralização e a população adscrita.",
      "A longitudinalidade, o cuidado centrado na doença e a resolutividade.",
      "A resolutividade, a coordenação do cuidado e a participação da comunidade."
    ],
    "correctAnswer": 3,
    "explanation": "A PNAB (2017) lista como diretrizes da Atenção Básica: regionalização e hierarquização, territorialização, população adscrita, cuidado centrado na pessoa, resolutividade, longitudinalidade do cuidado, coordenação do cuidado, ordenação da rede e participação da comunidade. A alternativa D reúne três delas.",
    "commentary": "Regionalização, hierarquização e democracia (A): 'democracia' não é diretriz listada pela PNAB.\n\nTerritorialização, centralização e população adscrita (B): o SUS é descentralizado; 'centralização' contraria seus princípios.\n\nLongitudinalidade, cuidado centrado na doença e resolutividade (C): a diretriz é o cuidado centrado na pessoa, não na doença.",
    "reference": "Ministério da Saúde – Política Nacional de Atenção Básica (Portaria nº 2.436/2017)",
    "tags": [
      "PNAB",
      "diretrizes da atenção básica",
      "atenção primária",
      "saúde coletiva"
    ],
    "tip": "PNAB: cuidado centrado na PESSOA, não na doença."
  },
  {
    "id": "idor2026-44",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Indicadores de saúde constituem instrumentos essenciais para descrever as condições de vida e doença de uma população, bem como para avaliar o desempenho dos serviços de saúde.\n\nOs principais grupos de indicadores empregados em análises populacionais englobam:",
    "options": [
      "Indicadores demográficos e socioeconômicos, bem como medidas de mortalidade, morbidade e fatores de risco, além de dados de cobertura e recursos disponíveis.",
      "Indicadores socioeconômicos, medidas de mortalidade, morbidade e fatores de risco, além de parâmetros de vacinação e de estrutura dos serviços.",
      "Mortalidade infantil, nível de escolaridade, fatores de risco, renda per capita, expectativa de vida e condições de saneamento básico.",
      "Mortalidade, morbidade e fatores de risco, além de indicadores de estrutura, imunização e desenvolvimento humano."
    ],
    "correctAnswer": 0,
    "explanation": "A Rede Interagencial de Informações para a Saúde (RIPSA) organiza os Indicadores e Dados Básicos (IDB) em seis grupos: demográficos, socioeconômicos, mortalidade, morbidade e fatores de risco, recursos e cobertura. A alternativa A é a única que contempla todos os grupos.",
    "commentary": "Alternativa B: omite os indicadores demográficos e restringe cobertura à vacinação.\n\nAlternativa C: lista indicadores isolados, não os grupos.\n\nAlternativa D: omite demográficos e socioeconômicos e inclui 'desenvolvimento humano', que não é um grupo da RIPSA.",
    "reference": "RIPSA – Indicadores Básicos para a Saúde no Brasil: conceitos e aplicações (2ª ed., 2008)",
    "tags": [
      "indicadores de saúde",
      "RIPSA",
      "epidemiologia",
      "saúde coletiva"
    ],
    "tip": "RIPSA: demográficos, socioeconômicos, mortalidade, morbidade/FR, recursos e cobertura."
  },
  {
    "id": "idor2026-45",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "Sobre os testes diagnósticos, suas métricas e sua validade, afirma-se corretamente que:",
    "options": [
      "A especificidade pode ser definida como a medida da probabilidade de resultado positivo em pacientes doentes.",
      "A sensibilidade pode ser definida como a probabilidade de resultado negativo em pacientes não doentes.",
      "A razão de verossimilhança pode ser usada para calcular a probabilidade pós-teste combinando múltiplos testes.",
      "A acurácia pode ser positiva ou negativa, sendo a razão entre a probabilidade de um determinado resultado em doentes e não-doentes."
    ],
    "correctAnswer": 2,
    "explanation": "A razão de verossimilhança (RV) relaciona a probabilidade de um resultado em doentes e em não doentes. Ela permite converter probabilidade pré-teste em pós-teste (odds pré × RV = odds pós) e pode ser aplicada em sequência para combinar testes independentes, pois a odds pós-teste de um passa a ser a pré-teste do seguinte.",
    "commentary": "Especificidade como positivo em doentes (A): essa é a sensibilidade; especificidade é a probabilidade de teste negativo em não doentes.\n\nSensibilidade como negativo em não doentes (B): essa é a especificidade.\n\nAcurácia positiva ou negativa como razão (D): descreve a razão de verossimilhança; acurácia é a proporção de acertos (VP + VN) sobre o total.",
    "reference": "Medronho – Epidemiologia (2ª ed.); Fletcher – Epidemiologia Clínica: elementos essenciais (5ª ed.)",
    "tags": [
      "testes diagnósticos",
      "razão de verossimilhança",
      "epidemiologia clínica",
      "saúde coletiva"
    ],
    "tip": "RV permite encadear testes: odds pós de um = odds pré do próximo."
  },
  {
    "id": "idor2026-46",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "A vigilância epidemiológica depende da identificação oportuna de agravos relevantes para a saúde pública e de sua notificação por profissionais médicos, tanto no SUS quanto no setor suplementar, sendo uma etapa indispensável para o desencadeamento de ações de controle, investigação e prevenção.\n\nCom base na normativa vigente sobre sistemas de notificação, uma condição que exige notificação imediata, realizada em até 24 horas após o atendimento é:",
    "options": [
      "A tuberculose.",
      "O sarampo.",
      "A dengue.",
      "O HIV."
    ],
    "correctAnswer": 1,
    "explanation": "Pela Lista Nacional de Notificação Compulsória (Portaria GM/MS de consolidação nº 4/2017, atualizada), o sarampo é de notificação imediata (até 24 horas) às três esferas de gestão, por ser doença em eliminação com alto potencial de transmissão, exigindo bloqueio vacinal rápido.",
    "commentary": "Tuberculose (A): notificação semanal.\n\nDengue (C): notificação semanal; só os óbitos são de notificação imediata.\n\nHIV (D): notificação semanal (infecção pelo HIV e aids).",
    "reference": "Ministério da Saúde – Lista Nacional de Notificação Compulsória (Portaria GM/MS nº 217/2023 e atualizações)",
    "tags": [
      "notificação compulsória",
      "sarampo",
      "vigilância epidemiológica",
      "saúde coletiva"
    ],
    "tip": "Notificação imediata: doenças em eliminação (sarampo, rubéola, pólio) e eventos graves."
  },
  {
    "id": "idor2026-47",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Visando aumentar a detecção oportuna de sífilis, a gestão de saúde de um município decide oferecer ativamente testes para a doença em todas as suas unidades de saúde, para qualquer paciente que aceite realiza-lo.\n\nUma consequência esperada dessa medida seria:",
    "options": [
      "Um aumento da incidência de sífilis na população, mas manutenção da sua prevalência.",
      "Um alto número de falso-positivos, caso os testes apresentem alta especificidade e baixa sensibilidade.",
      "Um aumento da prevalência do diagnóstico da doença na população, mas condicionada a testes 100% sensíveis.",
      "Um aumento da prevalência e da incidência, principalmente devido aos indivíduos assintomáticos, mas portadores da doença."
    ],
    "correctAnswer": 3,
    "explanation": "A testagem ativa e ampla identifica casos assintomáticos que antes não eram diagnosticados. Assim, aumentam os casos novos detectados (incidência registrada) e, com isso, o número de casos conhecidos (prevalência registrada) — ainda que a ocorrência real da doença não tenha mudado, cresce a detecção. É o efeito esperado de qualquer estratégia de rastreamento numa doença com muitos assintomáticos, como a sífilis.",
    "commentary": "Incidência sobe com prevalência estável (A): mais casos detectados também elevam a prevalência registrada.\n\nMuitos falso-positivos com alta especificidade (B): alta especificidade reduz falso-positivos; o que os aumenta é baixa especificidade.\n\nCondicionada a testes 100% sensíveis (C): qualquer teste com boa sensibilidade aumentará a detecção; não é preciso sensibilidade perfeita.",
    "reference": "Medronho – Epidemiologia (2ª ed.); Ministério da Saúde – PCDT IST (2022)",
    "tags": [
      "rastreamento",
      "sífilis",
      "incidência e prevalência",
      "epidemiologia",
      "saúde coletiva"
    ],
    "tip": "Testar mais = detectar mais (sobem os casos registrados)."
  },
  {
    "id": "idor2026-48",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Para preencher a Declaração de Óbito de um paciente com doença pulmonar obstrutiva crônica que evoluiu com óbito devido a uma insuficiência respiratória aguda causada por uma pneumonia, a causa básica, a causa antecedente e a causa imediata seriam, respectivamente:",
    "options": [
      "Doença pulmonar obstrutiva crônica, pneumonia e insuficiência respiratória aguda.",
      "Pneumonia, doença pulmonar obstrutiva crônica e insuficiência respiratória aguda.",
      "Doença pulmonar obstrutiva crônica, insuficiência respiratória aguda e pneumonia.",
      "Insuficiência respiratória aguda, doença pulmonar obstrutiva crônica e pneumonia."
    ],
    "correctAnswer": 1,
    "explanation": "Na Parte I da Declaração de Óbito, a sequência vai da causa imediata (linha a) à causa básica (última linha preenchida), cada uma 'devido a' a seguinte. Aqui: insuficiência respiratória aguda (imediata), devido a pneumonia (antecedente/intermediária), devido a DPOC (básica). Na ordem pedida — básica, antecedente, imediata — o correto seria DPOC, pneumonia e insuficiência respiratória aguda (A). O gabarito oficial, porém, apontou a alternativa B, que coloca a pneumonia como causa básica e a DPOC como antecedente, o que inverte a lógica fisiopatológica: a pneumonia não causou a DPOC.",
    "commentary": "DPOC, pneumonia e IRpA (A): é a sequência correta pelas regras da OMS; aceita aqui como correta.\n\nDPOC, IRpA e pneumonia (C): coloca a pneumonia como causa imediata, mas foi ela que levou à insuficiência respiratória.\n\nIRpA, DPOC e pneumonia (D): a insuficiência respiratória é mecanismo terminal, nunca causa básica.",
    "reference": "Ministério da Saúde – Declaração de Óbito: manual de instruções para preenchimento (2022); CID-10, regras de seleção da causa básica (OMS)",
    "tags": [
      "declaração de óbito",
      "causa básica",
      "ética médica",
      "saúde coletiva"
    ],
    "tip": "Causa básica = a doença que iniciou a cadeia (última linha da Parte I).",
    "alert": "Gabarito oficial discutível: a banca deu a alternativa B (pneumonia como causa básica), mas pelas regras da OMS e do Ministério da Saúde a causa básica é a doença que iniciou a cadeia — a DPOC. A alternativa A também é aceita como correta aqui.",
    "alsoAccepted": [
      0
    ]
  },
  {
    "id": "idor2026-49",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "O diagnóstico clínico busca identificar a doença que acomete o paciente, sendo que, em muitos casos, os exames complementares auxiliam na confirmação ou exclusão de hipóteses diagnósticas.\n\nEm relação à validação de testes diagnósticos, a probabilidade de o paciente realmente ter a doença, considerando um resultado positivo já obtido no exame, chama-se:",
    "options": [
      "Valor preditivo positivo do teste.",
      "Probabilidade pré-teste.",
      "Especificidade do teste.",
      "Sensibilidade do teste."
    ],
    "correctAnswer": 0,
    "explanation": "O valor preditivo positivo (VPP) é a probabilidade de o indivíduo ter a doença dado que o teste foi positivo: VP / (VP + FP). Diferentemente da sensibilidade e da especificidade, os valores preditivos dependem da prevalência da doença na população testada.",
    "commentary": "Probabilidade pré-teste (B): é a probabilidade de doença antes do resultado (≈ prevalência).\n\nEspecificidade (C): probabilidade de teste negativo entre os não doentes.\n\nSensibilidade (D): probabilidade de teste positivo entre os doentes.",
    "reference": "Fletcher – Epidemiologia Clínica: elementos essenciais (5ª ed.)",
    "tags": [
      "valor preditivo positivo",
      "testes diagnósticos",
      "epidemiologia clínica",
      "saúde coletiva"
    ],
    "tip": "VPP parte do teste positivo; sensibilidade parte do doente."
  },
  {
    "id": "idor2026-50",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "A articulação entre diferentes serviços e ações de saúde, de forma integrada e orientada para um mesmo objetivo, independentemente do ponto de atenção utilizado, representa o atributo da Atenção Primária à Saúde de:",
    "options": [
      "Integralidade.",
      "Longitudinalidade.",
      "Abordagem comunitária.",
      "Coordenação de cuidado."
    ],
    "correctAnswer": 3,
    "explanation": "Pelos atributos da APS de Starfield, a coordenação do cuidado é a capacidade de garantir a continuidade da atenção articulando os diferentes serviços e pontos da rede (especialistas, hospitais, exames), integrando as informações em torno das necessidades do paciente.",
    "commentary": "Integralidade (A): oferta de ações que atendam todas as necessidades de saúde (promoção, prevenção, tratamento, reabilitação), reconhecendo-as e encaminhando quando preciso.\n\nLongitudinalidade (B): vínculo e acompanhamento contínuo ao longo do tempo pela mesma equipe.\n\nOrientação comunitária (C): atributo derivado, que considera o contexto e as necessidades da comunidade.",
    "reference": "Starfield B. – Atenção Primária: equilíbrio entre necessidades de saúde, serviços e tecnologia (UNESCO/MS, 2002)",
    "tags": [
      "atributos da atenção primária",
      "coordenação do cuidado",
      "saúde coletiva"
    ],
    "tip": "Articular serviços da rede = coordenação."
  }
];
