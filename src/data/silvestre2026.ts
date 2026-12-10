import { Question } from '../types';

// Hospital Adventista Silvestre (RJ) 2026 — residência médica. 100 questões, 5 alternativas.
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
// Onde o oficial é discutível: outra alternativa aceita em `alsoAccepted` (com `alert`) ou marcada em `disputed`.
export const SILVESTRE_2026_QUESTIONS: Question[] = [
  {
    "id": "silvestre2026-1",
    "topography": "14",
    "topic": "Parada cardiorrespiratória",
    "module": "Clínica Médica",
    "text": "No manejo da Parada Cardiorrespiratória por ritmo de Taquicardia Ventricular sem pulso / Fibrilação Ventricular refratária, a Amiodarona é indicada como medicamento de escolha em casos de não reversão após as manobras iniciais. Assinale a alternativa que apresenta o número de doses e a posologia correta para o uso desta medicação:",
    "options": [
      "(A) Três doses: Primeira dose 300mg, segunda dose 300mg, terceira dose 150mg",
      "(B) Duas doses: Primeira dose 300mg, segunda dose 150 mg",
      "(C) Duas doses: Primeira dose 300mg, segunda dose 300 mg",
      "(D) Três doses: Primeira dose 300 mg, segunda dose 150 mg, Terceira dose 150 mg",
      "(E) Não se deve administrar Amiodarona no contexto de Parada Cardiorrespiratória por se tratar de droga cronotrópica negativa."
    ],
    "correctAnswer": 1,
    "explanation": "Na PCR em FV/TV sem pulso refratária ao choque, o ACLS prevê amiodarona após o 3º choque: 300 mg em bolus e, se o ritmo chocável persistir, uma segunda dose de 150 mg. São apenas duas doses durante a reanimação (a lidocaína é a alternativa).",
    "commentary": "Três doses 300/300/150 (A): não existe terceira dose e a segunda é de 150 mg.\n\nDuas doses de 300 mg (C): a segunda dose é a metade da primeira.\n\nTrês doses 300/150/150 (D): o algoritmo prevê só duas doses na PCR.\n\nNão usar amiodarona (E): é o antiarrítmico de escolha na FV/TV sem pulso refratária; o efeito cronotrópico negativo não a contraindica.",
    "reference": "AHA — Diretrizes de RCP e ACE (2020/2025) / Atualização da Diretriz de RCP da SBC (2019)",
    "tags": [
      "cardiologia",
      "parada cardiorrespiratória",
      "ACLS",
      "amiodarona"
    ]
  },
  {
    "id": "silvestre2026-2",
    "topography": "9",
    "topic": "Anemia ferropriva",
    "module": "Clínica Médica",
    "text": "Quais são os achados laboratoriais típicos em um paciente com anemia ferropriva?",
    "options": [
      "(A) Ferritina > 30 ng/ml e/ou saturação de transferrina > 20%",
      "(B) Ferritina < 30 ng/ml e/ou saturação de transferrina > 20%",
      "(C) Saturação de transferrina > 20%. Não se considera ferritina na avaliação da anemia ferropriva",
      "(D) Ferritina > 30 ng/ml e/ou saturação de transferrina < 20%",
      "(E) Ferritina < 30 ng/ml e/ou saturação de transferrina < 20%"
    ],
    "correctAnswer": 4,
    "explanation": "A ferropenia é definida por ferritina baixa (< 30 ng/mL; em inflamação aceita-se até 100) e saturação de transferrina reduzida (< 20%), refletindo estoque e ferro circulante diminuídos.",
    "commentary": "Ferritina > 30 e saturação > 20% (A): perfil de ferro normal.\n\nFerritina < 30 com saturação > 20% (B): a saturação estaria baixa na ferropenia.\n\nNão considerar ferritina (C): a ferritina é o exame mais sensível e específico para depleção de estoques.\n\nFerritina > 30 com saturação < 20% (D): sugere anemia de doença crônica.",
    "reference": "ABHH — Consenso sobre anemia ferropriva / Ministério da Saúde — PCDT Anemia por Deficiência de Ferro",
    "tags": [
      "hematologia",
      "anemia ferropriva",
      "ferritina"
    ]
  },
  {
    "id": "silvestre2026-3",
    "topography": "1.1",
    "topic": "AVC",
    "module": "Clínica Médica",
    "text": "Homem, 66 anos, hipertenso e diabético, início há 5 horas, subitamente, de paresia em dimídio esquerdo associado a afasia motora. NIHSS calculado = 15. Exames complementares: Eletrocardiograma: Fibrilação atrial, Frequência cardíaca 95 bpm. Tomografia computadorizada sem contraste: sem hemorragia, discreta hipodensidade em núcleo lentiforme direito. Angio-Tomografia de crânio: oclusão proximal da Artéria cerebral média (ACM) direita, bom preenchimento por colaterais. Exames laboratoriais: glicemia 130 mg/dL, creatinina 0,9 mg/dL, plaquetas 210.000/mm³, INR 1,0. Diante do diagnóstico de Acidente Vascular encefálico isquêmico, neste cenário, qual a conduta mais adequada neste momento?",
    "options": [
      "(A) Não realizar reperfusão; iniciar apenas aspirina, visto que tempo de início de sintomas maior que 4,5 horas.",
      "(B) Trombólise endovenosa com alteplase, pois ainda se encontra dentro da janela terapêutica de até 6 horas.",
      "(C) Encaminhar para trombectomia mecânica devido a oclusão proximal de ACM e tempo de início de sintomas menor ou igual a 6 horas, independentemente de trombolítico.",
      "(D) Anticoagulação plena imediata com heparina devido a Fibrilação atrial no Eletrocardiograma.",
      "(E) Nenhuma conduta de reperfusão a ser adequada neste momento e evitar início de Aspirina na admissão pelo risco de Acidente Vascular encefálico hemorrágico."
    ],
    "correctAnswer": 2,
    "explanation": "AVC isquêmico com NIHSS 15, oclusão proximal de ACM (grande vaso), boa colateral, TC sem grande área de infarto e 5 horas de evolução: há indicação de trombectomia mecânica (janela até 6 h, ou até 24 h com seleção por imagem). Como passou de 4,5 h, a trombólise EV já não está indicada, mas a trombectomia é feita independentemente dela.",
    "commentary": "Só aspirina (A): a trombectomia ainda está indicada, mesmo fora da janela de trombólise.\n\nAlteplase até 6 h (B): a janela da trombólise EV é de 4,5 horas.\n\nHeparina plena imediata (D): anticoagulação precoce no AVC agudo aumenta o risco de transformação hemorrágica; não é tratamento de reperfusão.\n\nNenhuma reperfusão e sem aspirina (E): há indicação de trombectomia, e a aspirina é usada nas primeiras 24–48 h quando não há trombólise.",
    "reference": "AHA/ASA — Guidelines for the Early Management of Acute Ischemic Stroke (2019) / Diretrizes brasileiras de AVC isquêmico (SBDCV/ABN)",
    "tags": [
      "neurologia",
      "AVC isquêmico",
      "trombectomia mecânica",
      "fibrilação atrial"
    ]
  },
  {
    "id": "silvestre2026-4",
    "topography": "9",
    "topic": "Anemia megaloblástica",
    "module": "Clínica Médica",
    "text": "M.N.B, sexo masculino, 74 anos, apresenta queixas de perda de memória, astenia e parestesias em membros inferiores. Portador de dislipidemia em uso de Atorvastatina 10 mg/dia. Passado de gastrectomia subtotal há 10 anos. Exames laboratoriais revelam hemoglobina 7,4 g/dL, Volume corpuscular médio (VCM) de 119 fL e hipersegmentação de neutrófilos. Assinale a alternativa que presenta, respectivamente, a causa mais provável dos sintomas e o tratamento mais apropriado para o paciente:",
    "options": [
      "(A) Deficiência de ácido fólico; administração enteral de ácido fólico.",
      "(B) Deficiência de cobalamina; administração enteral de vitamina B12.",
      "(C) Deficiência de ferro; administração parenteral de sulfato ferroso.",
      "(D) Deficiência de ferro; administração enteral de sulfato ferroso.",
      "(E) Deficiência de cobalamina; administração parenteral de vitamina B12."
    ],
    "correctAnswer": 4,
    "explanation": "Anemia macrocítica (VCM 119), neutrófilos hipersegmentados e sintomas neurológicos (memória, parestesias) após gastrectomia: deficiência de B12 por perda do fator intrínseco. Como a absorção ileal dependente de fator intrínseco está comprometida e há manifestação neurológica, a reposição clássica é parenteral (IM).",
    "commentary": "Deficiência de folato (A): também causa megaloblastose, mas não explica as alterações neurológicas nem a relação com a gastrectomia.\n\nB12 enteral (B): sem fator intrínseco a absorção oral é muito limitada; com doença neurológica a via parenteral é a escolha.\n\nDeficiência de ferro (C e D): causaria microcitose, não VCM de 119 fL.",
    "reference": "Harrison — Medicina Interna / ABHH — Anemias megaloblásticas",
    "tags": [
      "hematologia",
      "anemia megaloblástica",
      "vitamina B12",
      "gastrectomia"
    ]
  },
  {
    "id": "silvestre2026-5",
    "topography": "9",
    "topic": "Transfusão sanguínea",
    "module": "Clínica Médica",
    "text": "Mulher de 69 anos, portadora de hipertensão arterial sistêmica e insuficiência cardíaca de fração ejeção normal, com diagnóstico de mielofibrose primária e necessidade de suporte transfusional semanal, procura o ambulatório de hematologia para transfusão de concentrado de hemácias. Após 30 minutos do início da infusão, a paciente apresenta febre de 38,4°C, dispneia e dessaturação. A radiografia de tórax evidencia infiltrado alveolar bilateral difuso. Não havia icterícia, dor abdominal, náuseas ou alteração da cor da urina. Nesse caso, a reação transfusional está mais provavelmente associada a:",
    "options": [
      "(A) Sepse bacteriana",
      "(B) Lesão pulmonar aguda",
      "(C) Sobrecarga circulatória",
      "(D) Reação hemolítica aguda",
      "(E) reação hipotensiva."
    ],
    "correctAnswer": 1,
    "explanation": "Febre, dispneia, hipoxemia e infiltrado pulmonar bilateral nas primeiras 6 horas da transfusão, sem sinais de hemólise, caracterizam TRALI (lesão pulmonar aguda relacionada à transfusão), mediada por anticorpos anti-HLA/HNA do doador.",
    "commentary": "Sepse bacteriana (A): cursa com febre alta, calafrios e choque, sem o quadro pulmonar dominante.\n\nSobrecarga circulatória (C): é o principal diagnóstico diferencial (paciente com IC), mas costuma vir com hipertensão, turgência jugular e sem febre; a febre favorece TRALI.\n\nReação hemolítica aguda (D): teria dor lombar, hemoglobinúria, icterícia e choque.\n\nReação hipotensiva (E): queda isolada da pressão, sem infiltrado pulmonar.",
    "reference": "Ministério da Saúde — Guia para uso de hemocomponentes / Marco conceitual de hemovigilância",
    "tags": [
      "hematologia",
      "hemotransfusão",
      "TRALI",
      "reação transfusional"
    ]
  },
  {
    "id": "silvestre2026-6",
    "topography": "9",
    "topic": "Trombocitopenias",
    "module": "Clínica Médica",
    "text": "Paciente do sexo feminino, 68 anos, comparece a consulta ambulatorial com quadro de fadiga intensa e gengivorragia ocasional ao escovar os dentes de início há 5 dias. Ao exame físico, petéquias e equimoses na pele mais evidentes nas nádegas e nos membros inferiores, associado a ausência de hepatoesplenomegalia ou linfadenopatias. Nega uso de medicamentos. O hemograma demonstra hemoglobina 13 g/dL, leucócitos 8.350 / mm³ e plaquetas 47.000 / mm³. O diagnóstico mais provável desta paciente e o tratamento recomendado são, respectivamente:",
    "options": [
      "(A) Púrpura de Henoch-Schonlein – observação clínica",
      "(B) Púrpura trombocitopênica imune – observação clínica",
      "(C) Púrpura de Henoch-Schonlein – Prednisona 1 mg/kg/dia.",
      "(D) Púrpura trombocitopênica imune – Prednisona 1 mg/kg/dia.",
      "(E) Púrpura trombocitopênica trombótica – Plasmaferese."
    ],
    "correctAnswer": 3,
    "explanation": "Adulto com plaquetopenia isolada (hemoglobina e leucócitos normais), sangramento mucocutâneo, sem visceromegalias nem medicamentos: púrpura trombocitopênica imune. Com sangramento ativo (gengivorragia) e plaquetas < 50.000, está indicado tratamento de primeira linha com corticoide (prednisona 1 mg/kg/dia ou dexametasona em pulsos).",
    "commentary": "Henoch-Schönlein com observação (A) ou prednisona (C): é vasculite com plaquetas normais e púrpura palpável, típica de crianças.\n\nPTI com observação (B): reservada a pacientes sem sangramento e com plaquetas acima de 20–30 mil; aqui há sangramento.\n\nPTT com plasmaférese (E): exigiria anemia hemolítica microangiopática (esquizócitos), alterações neurológicas e renais.",
    "reference": "ASH — Guidelines for Immune Thrombocytopenia (2019) / ABHH",
    "tags": [
      "hematologia",
      "púrpura trombocitopênica imune",
      "plaquetopenia"
    ]
  },
  {
    "id": "silvestre2026-7",
    "topography": "6.1",
    "topic": "Espondilite anquilosante",
    "module": "Clínica Médica",
    "text": "J.L.S, 29 anos, sexo masculino, portador de Espondilite anquilosante, em acompanhamento ambulatorial regular no Hospital Silvestre. Qual dos achados abaixo provavelmente não será observado neste paciente:",
    "options": [
      "(A) Dactilite",
      "(B) Uveite anterior",
      "(C) Dor a palpação do tendão de Aquiles",
      "(D) HLA B27 positivo",
      "(E) Dor lombar baixa que melhora com o repouso."
    ],
    "correctAnswer": 4,
    "explanation": "A dor lombar da espondilite anquilosante é inflamatória: piora com o repouso e melhora com o exercício, com rigidez matinal prolongada. Dor que melhora com o repouso é mecânica, portanto não é esperada.",
    "commentary": "Dactilite (A): ocorre nas espondiloartrites.\n\nUveíte anterior (B): é a manifestação extra-articular mais comum.\n\nDor no tendão de Aquiles (C): entesite é característica do grupo.\n\nHLA-B27 positivo (D): presente em cerca de 90% dos pacientes.",
    "reference": "ASAS — Critérios de classificação das espondiloartrites / SBR — Recomendações para espondiloartrites",
    "tags": [
      "reumatologia",
      "espondilite anquilosante",
      "espondiloartrites",
      "lombalgia inflamatória"
    ]
  },
  {
    "id": "silvestre2026-8",
    "topography": "6.1",
    "topic": "Artrite reumatoide",
    "module": "Clínica Médica",
    "text": "Mulher de 48 anos está em seguimento ambulatorial devido a quadro de poliartrite simétrica de grandes e pequenas articulações iniciada há 6 meses. Exames complementares evidenciando parâmetros de atividade inflamatória elevados e fator reumatóide fortemente positivo. Diante do principal diagnóstico neste caso, qual das medicações abaixo é considerada modificadora do curso da doença:",
    "options": [
      "(A) Ciclofosfamida",
      "(B) Naproxeno",
      "(C) Azatioprina",
      "(D) Hidroxicloroquina",
      "(E) Pregabalina"
    ],
    "correctAnswer": 3,
    "explanation": "Poliartrite simétrica de pequenas e grandes articulações há 6 meses, com provas inflamatórias e fator reumatoide elevados: artrite reumatoide. Entre as opções, a hidroxicloroquina é um DMARD sintético convencional (geralmente em associação ao metotrexato).",
    "commentary": "Ciclofosfamida (A): imunossupressor reservado a vasculites e manifestações graves, não é DMARD da AR articular.\n\nNaproxeno (B): AINE, só alivia sintomas.\n\nAzatioprina (C): imunossupressor sem papel atual como DMARD na AR.\n\nPregabalina (E): usada em dor neuropática e fibromialgia.",
    "reference": "SBR — Recomendações para o tratamento da artrite reumatoide (2024) / Ministério da Saúde — PCDT Artrite Reumatoide",
    "tags": [
      "reumatologia",
      "artrite reumatoide",
      "DMARD"
    ]
  },
  {
    "id": "silvestre2026-9",
    "topography": "6.1",
    "module": "Clínica Médica",
    "text": "L.M.R, 63 anos, sexo masculino, apresentando quadro insidioso de fraqueza muscular proximal e distal assimétricas, rouquidão e disfagia. Ao exame, apresenta atrofia dos músculos flexores profundos dos dedos e da região anterior das pernas. Exames laboratoriais evidenciando aumento das enzimas musculares. Eletroneuromiografia com miopatia próximal e distal. Iniciado tratamento com corticoterapia e imunossupressores, sem melhora relevante. Diante desse quadro, a principal hipótese diagnóstica é:",
    "options": [
      "(A) Polimiosite",
      "(B) Dermatomiosite",
      "(C) Miosite por corpúsculos de inclusão",
      "(D) Miosite necrosante imunomediada.",
      "(E) Artrite reumatóide."
    ],
    "correctAnswer": 2,
    "explanation": "Idoso com fraqueza insidiosa proximal e distal, assimétrica, com atrofia dos flexores profundos dos dedos e do quadríceps/tibial anterior, disfagia e falta de resposta a corticoide e imunossupressores: miosite por corpúsculos de inclusão, a miopatia inflamatória mais comum após os 50 anos e refratária ao tratamento.",
    "commentary": "Polimiosite (A) e dermatomiosite (B): fraqueza proximal e simétrica, com boa resposta a corticoide; a dermatomiosite tem lesões cutâneas.\n\nMiosite necrosante imunomediada (D): fraqueza proximal grave com CK muito alta, associada a anti-SRP/anti-HMGCR, e responde a imunossupressão.\n\nArtrite reumatoide (E): doença articular, não miopatia.",
    "reference": "Harrison — Medicina Interna / ENMC — Critérios para miosite por corpúsculos de inclusão",
    "tags": [
      "reumatologia",
      "miopatias inflamatórias",
      "miosite por corpúsculos de inclusão"
    ]
  },
  {
    "id": "silvestre2026-10",
    "topography": "2.2",
    "topic": "Valvopatias",
    "module": "Clínica Médica",
    "text": "L.F., homem de 52 anos, admitido na emergência do Hospital Adventista Silvestre com relato de episódio de síncope, enquanto jogava futebol. Durante anamnese dirigida, referiu dor precordial aos moderados esforços, em aperto, que melhora em poucos minutos em repouso. O exame do aparelho cardiovascular revelou ritmo cardíaco regular, em três tempos, às custas de B4, com bulhas normo-fonéticas e sopro sistólico, de intensidade 4+/6+ na altura de segundo espaço intercostal em região paraesternal direita, que reduz com a manobra de Valsalva; revelou, também, sopro sistólico 3+/6+, agudo, na altura de quinto espaço intercostal em linha hemiclavicular esquerda. O eletrocardiograma demonstra sinais de importante hipertrofia de ventrículo esquerdo. Em relação ao caso apresentado, o diagnóstico mais provável é de:",
    "options": [
      "(A) Ruptura de cordoalha tendínea",
      "(B) Cardiomiopatia hipertrófica",
      "(C) Comunicação interatrial",
      "(D) Estenose aórtica",
      "(E) infarto agudo do miocárdio"
    ],
    "correctAnswer": 3,
    "explanation": "Síncope e angina aos esforços, B4, sopro sistólico em foco aórtico que diminui com Valsalva e HVE importante: estenose aórtica. O sopro agudo no foco mitral é o fenômeno de Gallavardin (irradiação dos componentes de alta frequência para o ápice).",
    "commentary": "Ruptura de cordoalha (A): causa insuficiência mitral aguda, com sopro holossistólico apical e congestão.\n\nCardiomiopatia hipertrófica (B): o sopro aumenta com Valsalva, ao contrário deste.\n\nCIA (C): desdobramento fixo de B2 e sopro pulmonar suave, sem HVE.\n\nIAM (E): não explica o sopro nem a hipertrofia.",
    "reference": "Diretriz Brasileira de Valvopatias — SBC (2020)",
    "tags": [
      "cardiologia",
      "estenose aórtica",
      "valvopatias",
      "semiologia cardiovascular"
    ]
  },
  {
    "id": "silvestre2026-11",
    "topography": "2.1",
    "topic": "DPOC",
    "module": "Clínica Médica",
    "text": "Mulher de 52 anos, passado de doença pulmonar desconhecida quando mais jovem, vem apresentando, há alguns meses, episódios de tosse seca, associados a períodos de dispneia aos esforços. Tabagista com carga tabágica de 35 maços/ano e etilismo social. O exame físico mostra obesidade, IMC = 34 kg/m², taquipneia, murmúrio vesicular diminuído principalmente em bases, crepitações e alguns sibilos. A prova de função respiratória mostra capacidade vital forçada (CVF) = 2,00 (normal: 3,31), volume expiratório no primeiro segundo (VEF1s) = 1,70 (normal: 2,86) e, após o uso de broncodilatador, CVF= 2,10 e VEF1s = 1,74. Em relação ao caso apresentado, a melhor definição do tipo de distúrbio ventilatório e de uma doença a ele relacionada, respectivamente, são:",
    "options": [
      "(A) Restritivo reversível / sarcoidose",
      "(B) Obstrutivo reversível / asma brônquica",
      "(C) Obstrutivo não reversível / enfisema pulmonar",
      "(D) Obstrutivo reversível / doença pulmonar objetiva crônica associada ao tabagismo",
      "(E) Restritivo não reversível / pneumonia intersticial não específica"
    ],
    "correctAnswer": 4,
    "explanation": "CVF de 2,00 L (60% do previsto) com VEF1/CVF de 0,85 (> 0,7): não há obstrução; a CVF reduzida com relação preservada sugere restrição. Após broncodilatador, ganho de 100 mL na CVF e 40 mL no VEF1, sem resposta significativa (< 200 mL e 12%). Crepitações em bases e tosse seca combinam com doença intersticial, como a pneumonia intersticial não específica (a confirmação da restrição exige volumes pulmonares).",
    "commentary": "Restritivo reversível / sarcoidose (A): não houve resposta ao broncodilatador.\n\nObstrutivo reversível / asma (B) e DPOC (D): VEF1/CVF de 0,85 afasta obstrução, e não houve reversibilidade.\n\nObstrutivo não reversível / enfisema (C): a relação VEF1/CVF está normal.",
    "reference": "SBPT — Diretrizes para testes de função pulmonar / Diretrizes de doenças pulmonares intersticiais da SBPT",
    "tags": [
      "pneumologia",
      "espirometria",
      "distúrbio restritivo",
      "doença pulmonar intersticial"
    ]
  },
  {
    "id": "silvestre2026-12",
    "topography": "4.1",
    "topic": "Glomerulonefrite",
    "module": "Clínica Médica",
    "text": "Paciente de 39 anos de idade, internada no Hospital silvestre apresentando quadro de disfunção renal de instalação rápida associado a anasarca e oligoanúria. Parecer para nefrologia que indicou biópsia renal, evidenciando glomerulonefrite crescêntica com imunofluorescência de padrão pauci-imune. Neste caso, o exame imunológico que melhor se correlaciona ao quadro nefrológico descrito é:",
    "options": [
      "(A) Anticorpo anticardiolipina.",
      "(B) Anticorpos anticitoplasma de neutrófilo.",
      "(C) Anticorpos antimembrana basal glomerular.",
      "(D) Anticorpos antirreceptor de fosfolipase A2.",
      "(E) Anti-DNA."
    ],
    "correctAnswer": 1,
    "explanation": "Glomerulonefrite rapidamente progressiva crescêntica com imunofluorescência pauci-imune (pouco ou nenhum depósito) é típica das vasculites associadas ao ANCA (poliangiite microscópica, granulomatose com poliangiite).",
    "commentary": "Anticardiolipina (A): síndrome antifosfolípide, que causa microangiopatia trombótica.\n\nAntimembrana basal (C): GN crescêntica com imunofluorescência linear (doença anti-MBG/Goodpasture).\n\nAnti-PLA2R (D): marcador da nefropatia membranosa primária, que causa síndrome nefrótica.\n\nAnti-DNA (E): nefrite lúpica, com padrão granular \"full house\".",
    "reference": "KDIGO — Clinical Practice Guideline for the Management of Glomerular Diseases (2021)",
    "tags": [
      "nefrologia",
      "glomerulonefrite rapidamente progressiva",
      "vasculites",
      "ANCA"
    ]
  },
  {
    "id": "silvestre2026-13",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Clínica Médica",
    "text": "Em paciente com estenose unilateral hemodinamicamente significativa de artéria renal com hipertensão renovascular, além do quadro de Hipertensão Arterial Sistêmica secundária espera-se observar:",
    "options": [
      "(A) Hipocalemia, alcalose metabólica e função renal preservada.",
      "(B) Hipercalemia, alcalose metabólica e função renal preservada.",
      "(C) Hipocalemia, acidose metabólica e função renal alterada.",
      "(D) Hipercalemia, acidose metabólica e função renal alterada.",
      "(E) Hipocalemia, alcalose metabólica e função renal alterada."
    ],
    "correctAnswer": 0,
    "explanation": "Na estenose unilateral, o rim isquêmico ativa o sistema renina-angiotensina-aldosterona: o hiperaldosteronismo secundário causa hipocalemia e alcalose metabólica. O rim contralateral compensa, de modo que a função renal global costuma estar preservada (a disfunção aparece em estenose bilateral ou de rim único, ou com IECA/BRA).",
    "commentary": "Hipercalemia (B e D): o excesso de aldosterona elimina potássio.\n\nAcidose com função alterada (C): a aldosterona causa alcalose; a função global está preservada na estenose unilateral.\n\nFunção renal alterada (E): esperada na estenose bilateral, não na unilateral.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial — SBC (2020)",
    "tags": [
      "nefrologia",
      "hipertensão renovascular",
      "hipertensão secundária",
      "hiperaldosteronismo secundário"
    ]
  },
  {
    "id": "silvestre2026-14",
    "topography": "9",
    "topic": "Síndrome de lise tumoral",
    "module": "Clínica Médica",
    "text": "A rasburicase, fármaco muito utilizado na onco-hematologia, é utilizada para reduzir o nível sérico de:",
    "options": [
      "(A) Fósforo",
      "(B) Cálcio",
      "(C) Triglicerídeos",
      "(D) Ácido úrico",
      "(E) Sódio"
    ],
    "correctAnswer": 3,
    "explanation": "A rasburicase é uma urato-oxidase recombinante: converte o ácido úrico em alantoína, mais solúvel e excretada pelo rim. É usada na prevenção e no tratamento da síndrome de lise tumoral de alto risco (contraindicada na deficiência de G6PD).",
    "commentary": "Fósforo (A), cálcio (B), triglicerídeos (C) e sódio (E): a rasburicase atua só sobre o ácido úrico. Na lise tumoral, a hiperfosfatemia é tratada com hidratação e quelantes.",
    "reference": "Cairo-Bishop — Síndrome de lise tumoral / ASCO — Recomendações sobre lise tumoral",
    "tags": [
      "oncologia",
      "síndrome de lise tumoral",
      "rasburicase",
      "ácido úrico"
    ]
  },
  {
    "id": "silvestre2026-15",
    "topography": "4.2",
    "topic": "Câncer de próstata",
    "module": "Clínica Médica",
    "text": "O.L.S., sexo masculino, 72 anos, referindo quadro de dor lombar e fraqueza progressiva em membros inferiores, evoluindo para impossibilidade de deambular nos últimos três dias. Ao exame físico, nota-se força muscular muito reduzida em membros inferiores, gerando movimento sem vencer a gravidade, e com nível sensitivo na altura de T11. A radiografia da coluna torácica evidencia múltiplas lesões osteoblásticas com erosão de pedículos vertebrais. Nesse caso, o exame que mais provavelmente auxiliará na investigação etiológica inicial é:",
    "options": [
      "(A) Radiografia de tórax",
      "(B) Ultrassonografia de tireoide",
      "(C) Antígeno prostático específico",
      "(D) Eletroforese de proteínas séricas",
      "(E) alfa feto proteína"
    ],
    "correctAnswer": 2,
    "explanation": "Idoso com compressão medular (paraparesia e nível sensitivo em T11) por metástases ósseas osteoblásticas: no homem, o câncer de próstata é a principal causa de metástase blástica, e o PSA é o exame inicial para a investigação etiológica (além da RM urgente e do corticoide).",
    "commentary": "Radiografia de tórax (A): útil para câncer de pulmão, cujas metástases são em geral líticas.\n\nUSG de tireoide (B): metástases de tireoide são líticas.\n\nEletroforese de proteínas (D): investiga mieloma, que causa lesões líticas \"em saca-bocado\".\n\nAlfafetoproteína (E): marcador de hepatocarcinoma e tumores germinativos.",
    "reference": "Ministério da Saúde/INCA — Câncer de próstata / Harrison — Emergências oncológicas",
    "tags": [
      "oncologia",
      "compressão medular",
      "metástase óssea",
      "câncer de próstata",
      "PSA"
    ]
  },
  {
    "id": "silvestre2026-16",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "Paciente GNF, 49 anos, apresentou quadro de Infarto agudo do miocárdio há cerca de 6 meses. Desde então vem apresentando dispneia aos moderados esforços e edema em Membros inferiores. Solicitado Ecocardiograma transtorácico que demonstrou hipocinesia difusa do ventrículo esquerdo, mais pronunciada em parede anterior e Fração de ejeção do Ventrículo esquerdo = 32%. Assinale a alternativa que apresenta o esquema terapêutico que contém apenas medicações com capacidade de reduz mortalidade cardiovascular neste paciente:",
    "options": [
      "(A) Hidralazina, Hidroclorotiazida,Enalapril, Carvedilol",
      "(B) Furosemida, Enalapril, Carvedilol e espironolactona",
      "(C) Dapaglifozina, Espironolactona, Carvedilol, Losartana",
      "(D) Digoxina, Espironolactona, Carvedilol, Furosemida",
      "(E) Losartana, Hidralazina, Nitrato, Semaglutida."
    ],
    "correctAnswer": 2,
    "explanation": "IC com fração de ejeção reduzida (32%) pós-IAM. Reduzem mortalidade: IECA/BRA/INRA, betabloqueador (carvedilol, bisoprolol, metoprolol), antagonista mineralocorticoide (espironolactona) e iSGLT2 (dapagliflozina). A alternativa C é a única só com medicamentos que reduzem mortalidade.",
    "commentary": "Hidroclorotiazida (A): diurético só alivia sintomas; a hidralazina só reduz mortalidade associada a nitrato (em negros).\n\nFurosemida (B e D): alivia a congestão, sem benefício em mortalidade.\n\nDigoxina (D): reduz internações, não mortalidade.\n\nSemaglutida (E): sem indicação para reduzir mortalidade na ICFEr; hidralazina e nitrato isolados também não.",
    "reference": "Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda — SBC (2018) e atualização (2021)",
    "tags": [
      "cardiologia",
      "insuficiência cardíaca",
      "ICFEr",
      "iSGLT2"
    ]
  },
  {
    "id": "silvestre2026-17",
    "topography": "8",
    "topic": "Insuficiência adrenal",
    "module": "Clínica Médica",
    "text": "Mulher de 44 anos é portadora de artrite reumatóide e usuária crônica de Prednisona 20 mg/dia, com boa adesão ao tratamento. Admitida com quadro de colecistite aguda com indicação cirúrgica. Na tentativa de evitar insuficiência adrenal aguda, o anestesista administrou hidrocortisona endovenosa na indução anestésica. Quais sinais clínicos e laboratoriais levantariam a suspeita dessa complicação?",
    "options": [
      "(A) Hipercalemia e hiperglicemia",
      "(B) Hipotensão arterial e hiponatremia",
      "(C) Hipoglicemia e linfocitose",
      "(D) Hipocalemia e sonolência",
      "(E) Convulsão e hiper-reflexia."
    ],
    "correctAnswer": 1,
    "explanation": "Uso crônico de prednisona 20 mg/dia suprime o eixo hipotálamo-hipófise-adrenal. A insuficiência adrenal aguda perioperatória se manifesta por hipotensão refratária a volume e hiponatremia (além de hipoglicemia, eosinofilia e, se houver deficiência mineralocorticoide, hipercalemia).",
    "commentary": "Hipercalemia e hiperglicemia (A): a falta de cortisol causa hipoglicemia, não hiperglicemia.\n\nHipoglicemia e linfocitose (C): podem ocorrer, mas o quadro que mais levanta a suspeita é a hipotensão com hiponatremia.\n\nHipocalemia e sonolência (D): a tendência é hipercalemia.\n\nConvulsão e hiper-reflexia (E): não são manifestações típicas.",
    "reference": "Endocrine Society — Primary Adrenal Insufficiency Guideline (2016) / Diretrizes de avaliação perioperatória — SBC (2024)",
    "tags": [
      "endocrinologia",
      "insuficiência adrenal",
      "corticoterapia",
      "perioperatório"
    ]
  },
  {
    "id": "silvestre2026-18",
    "topography": "2.2",
    "topic": "Febre reumática",
    "module": "Clínica Médica",
    "text": "Em relação a febre reumática aguda, qual desses NÃO é considerado critério maior de acordo com os Critérios de Jones:",
    "options": [
      "(A) Febre – Temperatura ≥ 38,5 °C",
      "(B) Coreia de Sydenham",
      "(C) Eritema marginado",
      "(D) Nódulos subcutâneos",
      "(E) Poliartrite migratória"
    ],
    "correctAnswer": 0,
    "explanation": "Os critérios maiores de Jones são cardite, artrite (poliartrite migratória), coreia de Sydenham, eritema marginado e nódulos subcutâneos. A febre é critério menor (≥ 38,5 °C em populações de baixo risco; ≥ 38 °C em moderado/alto risco).",
    "commentary": "Coreia de Sydenham (B), eritema marginado (C), nódulos subcutâneos (D) e poliartrite migratória (E): são todos critérios maiores.",
    "reference": "AHA — Revisão dos Critérios de Jones (2015) / Diretrizes Brasileiras para Diagnóstico, Tratamento e Prevenção da Febre Reumática — SBC (2009)",
    "tags": [
      "cardiologia",
      "febre reumática",
      "critérios de Jones"
    ]
  },
  {
    "id": "silvestre2026-19",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Clínica Médica",
    "text": "Em relação à Pancreatite aguda, podemos afirmar que:",
    "options": [
      "(A) O grau de elevação das enzimas pancreáticas não se correlaciona com a gravidade da doença",
      "(B) A amilase é superior à lipase para diagnóstico de Pancreatite aguda por apresentar meia-vida média mais longa",
      "(C) O sinal de Gray-Turner é a coloração azulada periumbilical, que está associada à gravidade da Pancreatite aguda.",
      "(D) Em 70% dos pacientes a doença tem curso grave e necrosante.",
      "(E) Após 48 horas do início da doença, a hipocalemia não é fator prognóstico na evolução da Pancreatite aguda."
    ],
    "correctAnswer": 0,
    "explanation": "Na pancreatite aguda, amilase e lipase servem para o diagnóstico (> 3 vezes o limite superior), mas o grau de elevação não se correlaciona com a gravidade nem com o prognóstico.",
    "commentary": "Amilase superior à lipase (B): a lipase é mais sensível e específica e permanece elevada por mais tempo.\n\nGrey-Turner periumbilical (C): Grey-Turner é a equimose nos flancos; a periumbilical é o sinal de Cullen.\n\n70% graves (D): cerca de 80% dos casos são leves (edematosos intersticiais); necrose ocorre em 10–20%.\n\nHipocalemia após 48 h (E): o texto provavelmente se refere à hipocalcemia, que é critério de Ranson em 48 horas (cálcio < 8 mg/dL); dizer que não tem valor prognóstico é falso.",
    "reference": "Classificação de Atlanta revisada (2012) / ACG — Management of Acute Pancreatitis (2024)",
    "tags": [
      "gastroenterologia",
      "pancreatite aguda"
    ]
  },
  {
    "id": "silvestre2026-20",
    "topography": "2.2",
    "topic": "Doença arterial coronariana crônica",
    "module": "Clínica Médica",
    "text": "Em qual dos cenários clínicos abaixo a cirurgia de revascularização do miocárdio é melhor em termos de mortalidade do que o tratamento percutâneo (angioplastia coronariana) na cardiopatia isquêmica:",
    "options": [
      "(A) Paciente com angina estável crônica.",
      "(B) Paciente com estenose de 50% na artéria descendente anterior sem isquemia ao teste funcional.",
      "(C) Paciente com estenose de 60% na artéria circunflexa.",
      "(D) Paciente com infarto agudo do miocárdio com 72 horas de evolução, assintomático.",
      "(E) Paciente com insuficiência cardíaca e fração de ejeção do ventrículo esquerdo de 30%, com lesão severa do tronco da coronária esquerda."
    ],
    "correctAnswer": 4,
    "explanation": "A revascularização cirúrgica supera a angioplastia em mortalidade em lesão de tronco de coronária esquerda e multiarterial, sobretudo com disfunção ventricular (FEVE ≤ 35%) e em diabéticos (estudos SYNTAX, FREEDOM, STICH).",
    "commentary": "Angina estável crônica (A): sem anatomia definida, não há superioridade da cirurgia; o tratamento clínico otimizado é a base.\n\nEstenose de 50% sem isquemia (B): não há indicação de revascularização.\n\nEstenose de 60% na circunflexa (C): lesão uniarterial não significativa.\n\nIAM com 72 h assintomático (D): revascularização tardia de artéria ocluída em paciente estável não reduz mortalidade (OAT).",
    "reference": "Diretriz Brasileira de Doença Arterial Coronariana Crônica — SBC / ESC — Chronic Coronary Syndromes (2024)",
    "tags": [
      "cardiologia",
      "doença arterial coronariana",
      "revascularização miocárdica",
      "lesão de tronco"
    ]
  },
  {
    "id": "silvestre2026-21",
    "topography": "3.2",
    "module": "Cirurgia",
    "text": "Paciente 36 anos, obesa, em tratamento para depressão, uso de ACO e inibidor de GLP-1, evolui com dores na região superior do abdome e massa palpável. Tomografia computadorizada evidencia adenoma hepático de 14 cm envolvendo todo o lobo esquerdo. O cirurgião indicou hepatectomia esquerda anatômica e serão ressecados os seguintes seguimentos:",
    "options": [
      "(A) II, IV e V",
      "(B) I, II e III",
      "(C) II, III, IVa e IVb",
      "(D) IVa, IVb, V e VI",
      "(E) II e III"
    ],
    "correctAnswer": 2,
    "explanation": "Na anatomia de Couinaud, o fígado esquerdo é formado pelos segmentos II, III e IV (IVa e IVb), à esquerda da linha de Cantlie (veia hepática média). A hepatectomia esquerda anatômica resseca II, III e IV; o segmento I (caudado) é independente.",
    "commentary": "II, IV e V (A): o V pertence ao fígado direito.\n\nI, II e III (B): o caudado não faz parte da hepatectomia esquerda padrão e falta o IV.\n\nIVa, IVb, V e VI (D): mistura segmentos dos dois lados.\n\nII e III (E): é a segmentectomia lateral esquerda (lobectomia esquerda), não a hepatectomia esquerda.",
    "reference": "Sabiston — Tratado de Cirurgia / Terminologia de Brisbane para ressecções hepáticas (2000)",
    "tags": [
      "cirurgia hepática",
      "anatomia hepática",
      "segmentação de Couinaud",
      "adenoma hepático"
    ]
  },
  {
    "id": "silvestre2026-22",
    "topography": "4.2",
    "topic": "Torção testicular",
    "module": "Cirurgia",
    "text": "Paciente 14 anos, sexo masculino, levado a emergência por sua mae referindo dor testicular a esquerda. Exame físico difícil pois paciente estava pouco colaborativo, sendo observada a ectoscopia discreto edema de bolsa escrotal. Refere ter jogado bola no dia anterior mas nega história de trauma. A conduta mais acertada para esse caso é:",
    "options": [
      "(A) Solicitar exames complementares de imagem e urina para avaliar doença neoplásica ou infecção",
      "(B) Prescrever anti-inflamatórios para o tratamento de orquiepididimite",
      "(C) Observação do quadro considerando a hipótese de hidátide de Morgani",
      "(D) USG com doppler de urgência",
      "(E) RNM de bolsa escrotal considerando o risco de hematoma unilateral"
    ],
    "correctAnswer": 3,
    "explanation": "Adolescente com dor testicular aguda deve ser tratado como torção de testículo até prova em contrário (pico na puberdade). Quando o exame clínico não permite excluir torção, a USG com Doppler de urgência é a conduta; se a suspeita for alta, a exploração cirúrgica não deve esperar o exame (salvamento testicular depende do tempo, idealmente < 6 h).",
    "commentary": "Investigar neoplasia ou infecção (A): atrasa o diagnóstico de uma emergência.\n\nAnti-inflamatório para orquiepididimite (B): presumir orquiepididimite sem excluir torção é erro grave.\n\nObservação como torção de hidátide (C): só depois de afastar a torção do testículo.\n\nRessonância (E): pouco disponível e lenta para uma urgência.",
    "reference": "EAU — Guidelines on Paediatric Urology / Sociedade Brasileira de Urologia",
    "tags": [
      "urologia",
      "escroto agudo",
      "torção testicular"
    ]
  },
  {
    "id": "silvestre2026-23",
    "topography": "16",
    "topic": "Obstrução intestinal",
    "module": "Cirurgia",
    "text": "Mulher 70 anos, em pos operatório de fratura de fêmur após queda da própria altura e uso de analgésicos regulares, evolui com dor abdominal, distensão importante com parada de eliminação de fezes. Nunca realizou colonoscopia e possui abdominoplastia prévia. A hipótese mais provável é:",
    "options": [
      "(A) Adenocarcinoma de colon",
      "(B) Síndrome de ogilve",
      "(C) Megacólin toxico",
      "(D) Obstrucao intestinal por brida",
      "(E) Colite pseudomembranosa"
    ],
    "correctAnswer": 1,
    "explanation": "Idosa em pós-operatório ortopédico, acamada, em uso de analgésicos (opioides), com distensão abdominal importante e parada de eliminação: pseudo-obstrução colônica aguda (síndrome de Ogilvie), dilatação do cólon sem obstrução mecânica.",
    "commentary": "Adenocarcinoma de cólon (A): obstrução progressiva, sem relação com o pós-operatório agudo.\n\nMegacólon tóxico (C): complica colite (inflamatória ou por C. difficile), com toxemia e diarreia.\n\nObstrução por brida (D): é de delgado, com cólicas e vômitos; a abdominoplastia não abre a cavidade peritoneal.\n\nColite pseudomembranosa (E): diarreia após antibiótico.",
    "reference": "ASCRS — Clinical Practice Guidelines for Colonic Volvulus and Acute Colonic Pseudo-Obstruction (2021)",
    "tags": [
      "cirurgia",
      "síndrome de Ogilvie",
      "pseudo-obstrução colônica",
      "pós-operatório"
    ]
  },
  {
    "id": "silvestre2026-24",
    "topography": "3.1",
    "topic": "Diverticulose/diverticulite",
    "module": "Cirurgia",
    "text": "Na classificação de Hinchey para diverticulite aguda, o abscesso pericolico corresponde a:",
    "options": [
      "(A) Estagio I",
      "(B) Estagio II",
      "(C) Estagio III",
      "(D) Estagio IV",
      "(E) Estagio V"
    ],
    "correctAnswer": 0,
    "explanation": "Classificação de Hinchey: I — abscesso pericólico (ou mesentérico) confinado; II — abscesso pélvico, intra-abdominal ou retroperitoneal à distância; III — peritonite purulenta generalizada; IV — peritonite fecal.",
    "commentary": "Estágio II (B): abscesso à distância (pélvico).\n\nEstágio III (C): peritonite purulenta.\n\nEstágio IV (D): peritonite fecal.\n\nEstágio V (E): não existe na classificação.",
    "reference": "Hinchey et al. (1978) / ASCRS — Guidelines for Left-Sided Colonic Diverticulitis (2020)",
    "tags": [
      "coloproctologia",
      "diverticulite aguda",
      "classificação de Hinchey"
    ]
  },
  {
    "id": "silvestre2026-25",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Cirurgia",
    "text": "Em um caso grave e raro de pancreatite hemorrágica, qual sinal semiológico pode ser esperado:",
    "options": [
      "(A) Rovsing",
      "(B) Grey- Turner",
      "(C) Blumberg",
      "(D) Jobert",
      "(E) Charcot"
    ],
    "correctAnswer": 1,
    "explanation": "Na pancreatite hemorrágica, o sangue retroperitoneal pode infiltrar o subcutâneo e formar equimose nos flancos (sinal de Grey-Turner) ou periumbilical (sinal de Cullen). Ambos são raros e indicam gravidade.",
    "commentary": "Rovsing (A): dor na fossa ilíaca direita à compressão da esquerda, na apendicite.\n\nBlumberg (C): descompressão dolorosa no ponto de McBurney (irritação peritoneal).\n\nJobert (D): timpanismo na área hepática por pneumoperitônio.\n\nCharcot (E): tríade da colangite (febre, icterícia, dor).",
    "reference": "Classificação de Atlanta revisada (2012) / Semiologia médica — Porto",
    "tags": [
      "cirurgia",
      "pancreatite aguda",
      "sinais semiológicos"
    ]
  },
  {
    "id": "silvestre2026-26",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Mulher de 50 anos, portadora de carcinoma papilífero de tireoide submetida a tireoidectomia total sem intercorrências. Já no quarto, evolui com rouquidão e dispneia progressiva, pouco tempo após a cirurgia. Nesse caso qual seria a conduta mais correta?",
    "options": [
      "(A) Reabordagem cirúrgica após garantia de via aérea",
      "(B) Aspiracao com agulha de seroma de ferida",
      "(C) Observação em UTI",
      "(D) Corticoide intravenoso",
      "(E) Programar traqueostomia eletiva pela lesão do nervo laríngeo recorrente"
    ],
    "correctAnswer": 0,
    "explanation": "Dispneia progressiva logo após tireoidectomia, com rouquidão, sugere hematoma cervical compressivo, complicação com risco de morte. A conduta é garantir a via aérea (inclusive com abertura da ferida à beira do leito, se necessário) e reabordar para drenagem e hemostasia.",
    "commentary": "Aspirar seroma (B): seroma não causa dispneia progressiva precoce, e punção não resolve hematoma.\n\nObservação em UTI (C): atrasa o tratamento de uma emergência.\n\nCorticoide EV (D): não trata compressão por sangue.\n\nTraqueostomia eletiva por lesão de recorrente (E): a lesão bilateral pode causar estridor, mas a evolução progressiva logo após a cirurgia aponta hematoma, que exige ação imediata.",
    "reference": "ATA — Management Guidelines for Thyroid Cancer (2015) / Sabiston — Tratado de Cirurgia",
    "tags": [
      "cirurgia de cabeça e pescoço",
      "tireoidectomia",
      "hematoma cervical",
      "complicações pós-operatórias"
    ]
  },
  {
    "id": "silvestre2026-27",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Homem, 67 anos, hipertenso, tabagista, apresentando disfagia progressiva e perda de peso. Endoscopia mostra lesão vegetante em terço médio do esôfago. Para estadiamento da lesão, o melhor exame é:",
    "options": [
      "(A) Radiografia contrastada",
      "(B) Tomografia de abdome",
      "(C) PET – CT",
      "(D) Broncoscopia",
      "(E) Ultrassom endoscópico"
    ],
    "correctAnswer": 4,
    "explanation": "No câncer de esôfago, a ecoendoscopia é o melhor exame para avaliar a profundidade de invasão (T) e os linfonodos regionais (N). O estadiamento completo combina TC de tórax e abdome e PET-CT (metástases à distância, M).",
    "commentary": "Radiografia contrastada (A): mostra a extensão longitudinal, não as camadas da parede.\n\nTC de abdome (B): avalia metástases, mas é pouco precisa para T.\n\nPET-CT (C): melhor para doença à distância, não para T e N locorregional.\n\nBroncoscopia (D): reservada a tumores do terço médio/superior com suspeita de invasão traqueobrônquica.",
    "reference": "NCCN — Esophageal and Esophagogastric Junction Cancers / INCA",
    "tags": [
      "cirurgia do aparelho digestivo",
      "câncer de esôfago",
      "ecoendoscopia",
      "estadiamento"
    ]
  },
  {
    "id": "silvestre2026-28",
    "topography": "3.3",
    "topic": "Coledocolitíase",
    "module": "Cirurgia",
    "text": "Paciente com quadro de colelitíase conhecida, evoluindo com dor em andar superior do abdome que cede com analgésicos orais, associada a vômitos volumosos sem outros sintomas sistêmicos. Ao exame é possível identificar icterícia 2+/4+ e colúria. A que complicação esse quadro se relaciona?",
    "options": [
      "(A) Pancreatite aguda",
      "(B) Coledocolitíase",
      "(C) Hepatite aguda",
      "(D) Colangite",
      "(E) Vesícula em porcelana"
    ],
    "correctAnswer": 1,
    "explanation": "Paciente com colelitíase que passa a ter icterícia e colúria, com dor que cede a analgésicos e sem febre: cálculo migrou para a via biliar principal (coledocolitíase), causando obstrução.",
    "commentary": "Pancreatite aguda (A): dor intensa em faixa com amilase/lipase elevadas, e a icterícia não é a marca.\n\nHepatite aguda (C): não se relaciona à colelitíase.\n\nColangite (D): exigiria febre e calafrios (tríade de Charcot).\n\nVesícula em porcelana (E): calcificação da parede, sem icterícia.",
    "reference": "ASGE — Guideline on the Management of Choledocholithiasis (2019)",
    "tags": [
      "cirurgia",
      "coledocolitíase",
      "colelitíase",
      "icterícia obstrutiva"
    ]
  },
  {
    "id": "silvestre2026-29",
    "topography": "7.1",
    "topic": "Aneurisma de aorta abdominal",
    "module": "Cirurgia",
    "text": "Paciente idosa e hipertensa, em acompanhamento na clínica da família, é examinada pelo médico que encontra massa pulsátil em região periumbilical. Solicitada tomografia de abdome que confirma a presença de um aneurisma de aorta abdominal medindo 6 cm em seu maior diâmetro, sendo necessário realizar:",
    "options": [
      "(A) Acompanhamento semestral para verificar se há estabilidade da lesão",
      "(B) Controle isolado de duplo produto",
      "(C) Cirurgia eletiva",
      "(D) Arteriografia",
      "(E) Cineangiocoronariografia"
    ],
    "correctAnswer": 2,
    "explanation": "Aneurisma de aorta abdominal ≥ 5,5 cm (em mulheres, ≥ 5,0 cm) tem indicação de correção eletiva (aberta ou endovascular), pois o risco de ruptura supera o risco cirúrgico.",
    "commentary": "Acompanhamento semestral (A): indicado para aneurismas menores (4,0–5,4 cm).\n\nControle isolado do duplo produto (B): controle pressórico é adjuvante, não substitui a correção.\n\nArteriografia (D): não é necessária para a decisão; a angio-TC planeja a cirurgia.\n\nCineangiocoronariografia (E): só se houver indicação cardiológica própria.",
    "reference": "SVS — Practice Guidelines for Abdominal Aortic Aneurysm (2018) / ESVS (2024)",
    "tags": [
      "cirurgia vascular",
      "aneurisma de aorta abdominal"
    ]
  },
  {
    "id": "silvestre2026-30",
    "topography": "16",
    "topic": "Obstrução intestinal",
    "module": "Cirurgia",
    "text": "Paciente 89 anos, portadora de Alzheimer, trazida ao hospital por familiares após vômitos volumosos e distensão abdominal. Cuidadores não sabem informar quando foi a última evacuação. Ao exame paciente encontra-se hipotensa, pouco interativa, com sinais de broncoaspiração, sendo prontamente realizadas invasões para estabilização do quadro com necessidade de aminas vasoativas. Gasometria arterial mostra acidose metabólica com lactato aumentado. Realizada tomografia de abdome que identificou o sinal do grão de café. Neste caso o diagnóstico mais provável e a conduta são:",
    "options": [
      "(A) Isquemia mesentérica – laparoscopia exploradora",
      "(B) Volvo de sigmoide – colonoscopia descompressiva",
      "(C) Colite isquêmica – antibioticoterapia venosa",
      "(D) Neoplasia de colon – cirurgia a Hartmann",
      "(E) Volvo de sigmoide – laparotomia exploradora"
    ],
    "correctAnswer": 4,
    "explanation": "Idosa institucionalizada com distensão, vômitos e sinal do grão de café (alça sigmoide dilatada e torcida): volvo de sigmoide. Choque com vasopressor, acidose e lactato elevado indicam isquemia/gangrena ou perfuração, situação em que a descompressão endoscópica é contraindicada e a laparotomia é obrigatória.",
    "commentary": "Isquemia mesentérica com laparoscopia (A): o sinal do grão de café define volvo; paciente em choque não é candidata a laparoscopia.\n\nVolvo com colonoscopia descompressiva (B): é a conduta só sem sinais de isquemia, peritonite ou instabilidade.\n\nColite isquêmica com antibiótico (C): não explica a imagem.\n\nNeoplasia com Hartmann (D): o diagnóstico é volvo (a cirurgia pode ser um Hartmann, mas a hipótese está errada).",
    "reference": "ASCRS — Clinical Practice Guidelines for Colonic Volvulus (2021)",
    "tags": [
      "cirurgia",
      "volvo de sigmoide",
      "abdome agudo obstrutivo"
    ]
  },
  {
    "id": "silvestre2026-31",
    "topography": "3.2",
    "topic": "Peritonite bacteriana espontânea",
    "module": "Cirurgia",
    "text": "Paciente portador de cirrose por vírus C, apresentando ascite refrataria com necessidade de paracenteses de alivio recorrentes evoluindo com piora do padrão da encefalopatia e dispneia. Realizada paracentese de alivio e diagnostica com saída de cerca de 6L de liquido castanho. Analise do liquido com 273 PMN/ mm³. O diagnóstico mais provável nesse caso é de:",
    "options": [
      "(A) Peritonite secundaria",
      "(B) Peritonite bacteriana espontânea",
      "(C) Bacteriascite",
      "(D) Agudização da cirrose",
      "(E) Ascite neoplásica"
    ],
    "correctAnswer": 1,
    "explanation": "Cirrótico com ascite e piora da encefalopatia: a contagem de polimorfonucleares ≥ 250/mm³ no líquido ascítico, sem foco cirúrgico, define peritonite bacteriana espontânea, mesmo antes do resultado da cultura. Trata-se com cefalosporina de 3ª geração e albumina.",
    "commentary": "Peritonite secundária (A): suspeita com PMN muito altos, flora polimicrobiana, glicose < 50, proteína > 1 g/dL e LDH elevado (critérios de Runyon), ou foco cirúrgico.\n\nBacterascite (C): cultura positiva com PMN < 250/mm³.\n\nAgudização da cirrose (D): a PBE é justamente o fator precipitante.\n\nAscite neoplásica (E): citologia oncótica positiva, GASA < 1,1.",
    "reference": "AASLD — Guidance on Ascites, SBP and Hepatorenal Syndrome (2021) / SBH — Recomendações",
    "tags": [
      "hepatologia",
      "cirrose",
      "peritonite bacteriana espontânea",
      "ascite"
    ]
  },
  {
    "id": "silvestre2026-32",
    "topography": "3.2",
    "module": "Cirurgia",
    "text": "Com relação a doença policística do fígado, assinale a alternativa incorreta:",
    "options": [
      "(A) Os cistos hepáticos são encontrados frequentemente em adultos com doença renal policística autossômica dominante",
      "(B) Os cistos renais são precedidos pelos hepáticos e involuem com a idade",
      "(C) O parênquima e a função hepática são quase sempre preservados",
      "(D) Os cistos podem ser numerosos e causar dor e distensão abdominal apesar da maioria ser assintomático",
      "(E) O transplante esta contraindicado na ausência de cirrose."
    ],
    "correctAnswer": 1,
    "explanation": "A afirmativa B é a incorreta: na doença renal policística autossômica dominante, os cistos renais aparecem antes dos hepáticos, e os cistos hepáticos aumentam em número e tamanho com a idade (sobretudo em mulheres, por efeito estrogênico), em vez de involuir.",
    "commentary": "Cistos hepáticos frequentes na DRPAD (A): correta; mais de 80% dos adultos com DRPAD os têm.\n\nFunção hepática preservada (C): correta; o parênquima entre os cistos funciona normalmente.\n\nMaioria assintomática, mas pode haver dor e distensão (D): correta.\n\nTransplante contraindicado sem cirrose (E): esta afirmativa também é falsa. Na doença policística hepática grave e sintomática (desnutrição, dor intratável, compressão), o transplante hepático é indicado mesmo sem cirrose, frequentemente combinado ao renal.",
    "reference": "EASL — Clinical Practice Guidelines on the Management of Cystic Liver Diseases (2022)",
    "tags": [
      "hepatologia",
      "doença policística hepática",
      "DRPAD"
    ],
    "alert": "Gabarito discutível: além da B, a alternativa E também é falsa — a doença policística hepática grave é indicação aceita de transplante hepático mesmo sem cirrose (EASL 2022). A banca manteve B. Neste simulado, a alternativa E também é aceita como correta.",
    "alsoAccepted": [
      4
    ]
  },
  {
    "id": "silvestre2026-33",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Após uma cirurgia de derivação gástrica, paciente obeso de 38 anos apresenta quadro de fraqueza, palpitações e sudorese cerca de 1h após as refeições, sendo diagnosticado com:",
    "options": [
      "(A) Síndrome de dumping precoce",
      "(B) Síndrome de dumping tardio",
      "(C) Síndrome da alça aferente",
      "(D) Hipotensão ortostática",
      "(E) Hipoglicemia"
    ],
    "correctAnswer": 0,
    "explanation": "O dumping precoce ocorre na primeira hora após a refeição (em geral 15–30 minutos, até 60): o quimo hiperosmolar chega rápido ao jejuno, desvia líquido para a luz e libera substâncias vasoativas, com sintomas vasomotores (fraqueza, palpitações, sudorese) e gastrointestinais. A banca considerou o tempo de \"cerca de 1 hora\" dentro dessa janela.",
    "commentary": "Dumping tardio (B): ocorre 1–3 horas após a refeição, por hipoglicemia reativa a pico de insulina. Os sintomas adrenérgicos são semelhantes, e 1 hora é justamente o limite entre as duas formas — por isso a alternativa aparece como discutível.\n\nSíndrome da alça aferente (C): dor e vômitos biliosos após gastrectomia com Billroth II.\n\nHipotensão ortostática (D): relacionada à postura, não às refeições.\n\nHipoglicemia (E): é o mecanismo do dumping tardio, não o diagnóstico sindrômico esperado.",
    "reference": "Sabiston — Tratado de Cirurgia / Consenso internacional sobre síndrome de dumping (Scarpellini et al., 2020)",
    "tags": [
      "cirurgia bariátrica",
      "síndrome de dumping",
      "bypass gástrico"
    ],
    "disputed": [
      1
    ]
  },
  {
    "id": "silvestre2026-34",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Homem 58 anos, com dor e aumento do volume da região inguinal direita há 16h, com identificação de hérnia encarcerada no exame físico. Foi submetido a hernioplastia aberta onde foi identificado o apêndice inflamado dentro do saco herniario. Esse achado recebe o nome de:",
    "options": [
      "(A) Hérnia de Littre",
      "(B) Hérnia de Richter",
      "(C) Hérnia de Amyand",
      "(D) Hérnia por deslizamento",
      "(E) Hérnia de Charcot"
    ],
    "correctAnswer": 2,
    "explanation": "Hérnia de Amyand é a presença do apêndice cecal (inflamado ou não) dentro do saco de uma hérnia inguinal.",
    "commentary": "Littré (A): divertículo de Meckel no saco herniário.\n\nRichter (B): pinçamento de apenas parte da borda antimesentérica da alça.\n\nDeslizamento (D): víscera retroperitoneal forma parte da parede do saco.\n\nCharcot (E): não existe com esse nome. A hérnia femoral com apêndice é a de De Garengeot.",
    "reference": "Sabiston — Tratado de Cirurgia / HerniaSurge — International Guidelines for Groin Hernia Management (2018)",
    "tags": [
      "cirurgia",
      "hérnia inguinal",
      "hérnia de Amyand"
    ]
  },
  {
    "id": "silvestre2026-35",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Homem 66 anos, etilista, com perda de peso e plenitude pos prandial progressivos. Realizou endoscopia que mostrou lesão infiltrativa no corpo gástrico. Biopsia revela carcinoma gástrico do tipo difuso de Lauren. Sobre essa classificação, assinale a alternativa correta:",
    "options": [
      "(A) O tipo difuso se associa a metaplasia intestinal",
      "(B) O tipo intestinal possui pior prognostico",
      "(C) O tipo difuso possui células em anel de sinete",
      "(D) O tipo intestinal acomete jovens com atrofia gástrica",
      "(E) O tipo difuso é frequentemente ulcerado e bem delimitado"
    ],
    "correctAnswer": 2,
    "explanation": "Na classificação de Lauren, o tipo difuso é formado por células pouco coesas, frequentemente em anel de sinete, que infiltram a parede (pode causar linite plástica). Acomete pacientes mais jovens, tem componente hereditário (CDH1) e pior prognóstico.",
    "commentary": "Difuso associado a metaplasia intestinal (A): a sequência gastrite atrófica → metaplasia → displasia é do tipo intestinal.\n\nIntestinal com pior prognóstico (B): o pior prognóstico é do difuso.\n\nIntestinal em jovens (D): o intestinal predomina em idosos; jovens têm mais o difuso.\n\nDifuso ulcerado e bem delimitado (E): o difuso é infiltrativo e mal delimitado; o intestinal forma lesões vegetantes ou ulceradas bem delimitadas.",
    "reference": "INCA — Câncer de estômago / Classificação de Lauren (1965)",
    "tags": [
      "cirurgia do aparelho digestivo",
      "câncer gástrico",
      "classificação de Lauren"
    ]
  },
  {
    "id": "silvestre2026-36",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Sobre o câncer gástrico, na presença de nódulo palpável em região periumbilical dá-se o nome de:",
    "options": [
      "(A) Nódulo de Krukemberg",
      "(B) Nódulo de Sister Mary Joseph",
      "(C) Nódulo de Virchow",
      "(D) Nódulo de Troisier",
      "(E) Metástase de Blumer"
    ],
    "correctAnswer": 1,
    "explanation": "O nódulo da irmã Maria José (Sister Mary Joseph) é metástase umbilical, mais frequentemente de neoplasias gástricas, ovarianas, colorretais e pancreáticas.",
    "commentary": "Krukenberg (A): metástase ovariana bilateral de tumor gástrico (células em anel de sinete).\n\nVirchow (C) e Troisier (D): linfonodo supraclavicular esquerdo (Troisier é o sinal clínico do linfonodo de Virchow).\n\nBlumer (E): prateleira retal, metástase no fundo de saco palpável ao toque retal.",
    "reference": "INCA — Câncer de estômago / Sabiston — Tratado de Cirurgia",
    "tags": [
      "cirurgia do aparelho digestivo",
      "câncer gástrico",
      "sinais de metástase"
    ]
  },
  {
    "id": "silvestre2026-37",
    "topography": "4.2",
    "topic": "Câncer renal",
    "module": "Cirurgia",
    "text": "Paciente masculino 55 anos, em investigação de lesão sugestiva de carcinomarenal com invasão de veia cava inferior. Neste caso a melhor conduta é:",
    "options": [
      "(A) Cirurgia com controle vascular e trombectomia",
      "(B) Quimioterapia neoadjuvante por 4 semanas seguida de cirurgia",
      "(C) Radioterapia paliativa",
      "(D) Embolizacao da lesão por radiologia intervencionista",
      "(E) Quimioterapia com radioterapia paliativas"
    ],
    "correctAnswer": 0,
    "explanation": "No carcinoma de células renais com trombo tumoral em veia cava inferior sem metástases, o tratamento com intenção curativa é a nefrectomia radical com trombectomia da cava, com controle vascular adequado (pode exigir circulação extracorpórea em trombos supradiafragmáticos).",
    "commentary": "Quimioterapia neoadjuvante (B): o carcinoma renal é quimiorresistente.\n\nRadioterapia paliativa (C) e quimiorradioterapia paliativa (E): a doença é potencialmente curável com cirurgia.\n\nEmbolização (D): pode ser adjuvante pré-operatória ou paliativa, mas não é o tratamento.",
    "reference": "EAU — Guidelines on Renal Cell Carcinoma (2024)",
    "tags": [
      "urologia",
      "carcinoma de células renais",
      "trombo tumoral",
      "veia cava inferior"
    ]
  },
  {
    "id": "silvestre2026-38",
    "topography": "3.1",
    "topic": "Hemorragia digestiva baixa",
    "module": "Cirurgia",
    "text": "Numa criança de 8 anos apresentando episódios de sangramento intestinal indolor com colonoscopia normal, a principal hipótese diagnostica é:",
    "options": [
      "(A) Diverticulite aguda",
      "(B) Polipo infantil",
      "(C) Intussuscepcao",
      "(D) Doenca de Crohn",
      "(E) Diverticulo de Meckel"
    ],
    "correctAnswer": 4,
    "explanation": "Sangramento intestinal indolor em criança, com colonoscopia normal, sugere divertículo de Meckel: a mucosa gástrica ectópica secreta ácido e ulcera o íleo adjacente. O diagnóstico é feito por cintilografia com tecnécio-99m (pertecnetato).",
    "commentary": "Diverticulite aguda (A): doença de adultos, com dor.\n\nPólipo juvenil (B): é causa comum de sangramento indolor, mas seria visto na colonoscopia.\n\nIntussuscepção (C): dor em cólica, massa e fezes em \"geleia de framboesa\", em lactentes.\n\nDoença de Crohn (D): diarreia, dor, perda de peso, e a colonoscopia mostraria lesões.",
    "reference": "Nelson — Tratado de Pediatria / Sabiston — Tratado de Cirurgia",
    "tags": [
      "cirurgia pediátrica",
      "divertículo de Meckel",
      "hemorragia digestiva"
    ]
  },
  {
    "id": "silvestre2026-39",
    "topography": "2.1",
    "topic": "Derrame pleural",
    "module": "Cirurgia",
    "text": "Após uma esofagectomia, uma drenagem torácica aumentada de aspecto leitoso e volume superior a 1L/dia, com analise bioquímica com triglicerídeos de 300mg/dL deve corresponder a:",
    "options": [
      "(A) Empiema",
      "(B) Quilotorax",
      "(C) Hemotorax",
      "(D) Exsudato",
      "(E) Derrame pleural metastático"
    ],
    "correctAnswer": 1,
    "explanation": "Drenagem leitosa de alto débito após esofagectomia, com triglicerídeos > 110 mg/dL no líquido pleural: quilotórax por lesão do ducto torácico.",
    "commentary": "Empiema (A): líquido purulento, pH e glicose baixos.\n\nHemotórax (C): hematócrito do líquido > 50% do sangue.\n\nExsudato (D): é uma classificação bioquímica (Light), não um diagnóstico; o quilotórax é um tipo específico.\n\nDerrame metastático (E): citologia oncótica positiva, sem relação com o pós-operatório.",
    "reference": "Sabiston — Tratado de Cirurgia / SBPT — Derrame pleural",
    "tags": [
      "cirurgia torácica",
      "quilotórax",
      "esofagectomia",
      "derrame pleural"
    ]
  },
  {
    "id": "silvestre2026-40",
    "topography": "8",
    "topic": "Feocromocitoma",
    "module": "Cirurgia",
    "text": "Paciente com feocromocitoma que sera submetido a cirurgia necessita de preparo em qual sequência?",
    "options": [
      "(A) Hidratacao – bloqueio alfa – bloqueio beta",
      "(B) Bloqueio beta – bloqueio alfa",
      "(C) Bloqueio alfa – bloqueio beta",
      "(D) Apenas bloqueio beta",
      "(E) Metilprednisolona – bloqueio beta"
    ],
    "correctAnswer": 2,
    "explanation": "No preparo do feocromocitoma, começa-se pelo bloqueio alfa (doxazosina ou fenoxibenzamina) por 10–14 dias, com dieta rica em sal e líquidos; só depois se introduz o betabloqueador, se houver taquicardia.",
    "commentary": "Hidratação antes de tudo (A): a expansão volêmica acompanha o bloqueio alfa, não o precede como etapa separada.\n\nBeta antes do alfa (B) ou beta isolado (D): o betabloqueio sem alfa deixa a vasoconstrição alfa sem oposição e pode precipitar crise hipertensiva.\n\nMetilprednisolona (E): não faz parte do preparo.",
    "reference": "Endocrine Society — Pheochromocytoma and Paraganglioma Guideline (2014)",
    "tags": [
      "endocrinologia",
      "feocromocitoma",
      "preparo pré-operatório"
    ]
  },
  {
    "id": "silvestre2026-41",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "Uma criança de 2 anos vem à consulta de rotina. Ela sempre acompanhou o percentil 25 de estatura desde os 6 meses, porém na avaliação atual encontra-se no percentil 3, enquanto peso e perímetro cefálico permanecem nos percentis habituais. A criança é saudável, sem queixas. Qual é a conduta mais adequada?",
    "options": [
      "(A) Repetir a medida em 3 meses para confirmar tendência",
      "(B) Iniciar investigação imediata para distúrbio endócrino",
      "(C) Orientar aumento calórico na dieta",
      "(D) Solicitar radiografia de coluna para afastar escoliose",
      "(E) Aguardar e reavaliar apenas na próxima consulta anual"
    ],
    "correctAnswer": 0,
    "explanation": "Criança saudável, com peso e perímetro cefálico mantidos, que caiu do percentil 25 para o 3 na estatura aos 2 anos: antes de investigar, é preciso confirmar a queda. Aos 2 anos ocorre a troca da medida deitada (comprimento) pela de pé (altura), que dá valores menores e é fonte frequente de erro. A conduta proposta pela banca é repetir a medida em cerca de 3 meses e calcular a velocidade de crescimento.",
    "commentary": "Investigação endócrina imediata (B): prematura sem confirmar a tendência; em criança assintomática com peso preservado, pouco provável.\n\nAumentar calorias (C): o peso está adequado; não há sinal de déficit nutricional.\n\nRadiografia de coluna (D): escoliose não explica a queda isolada da estatura nessa idade.\n\nReavaliar só em 1 ano (E): intervalo longo demais diante de uma possível desaceleração.\n\nObservação: alguns autores consideram que cruzar dois canais de percentil já justifica investigação; o gabarito optou por confirmar a medida antes.",
    "reference": "Sociedade Brasileira de Pediatria — Manual de Avaliação Nutricional (2021) / Curvas da OMS (2006)",
    "tags": [
      "pediatria",
      "crescimento",
      "baixa estatura",
      "puericultura"
    ]
  },
  {
    "id": "silvestre2026-42",
    "topography": "11",
    "module": "Pediatria",
    "text": "Assinale a opção que indica o distúrbio do equilíbrio ácido-base esperado em casos de estenose pilórica:",
    "options": [
      "(A) Acidose metabólica com ânion gap normal",
      "(B) Alcalose metabólica hipocloremica",
      "(C) Acidose metabólica com ânion gap aumentado",
      "(D) Acidose respiratória hipocloremica",
      "(E) Alcalose metabólica hiplercloremica"
    ],
    "correctAnswer": 1,
    "explanation": "Na estenose hipertrófica do piloro, vômitos não biliosos repetidos eliminam HCl gástrico: alcalose metabólica hipoclorêmica e hipocalêmica (com acidúria paradoxal tardia). A correção hidroeletrolítica precede a piloromiotomia.",
    "commentary": "Acidose com AG normal (A) ou aumentado (C): ocorreria com diarreia ou má perfusão grave, não com perda de ácido gástrico.\n\nAcidose respiratória (D): não é o distúrbio primário.\n\nAlcalose hiperclorêmica (E): o cloro está baixo, não alto.",
    "reference": "Nelson — Tratado de Pediatria",
    "tags": [
      "cirurgia pediátrica",
      "estenose hipertrófica do piloro",
      "distúrbios ácido-base"
    ]
  },
  {
    "id": "silvestre2026-43",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Pediatria",
    "text": "Um lactente de 4 meses é trazido ao pronto atendimento por aumento de volume intermitente na região inguinal direita, mais evidente quando chora. No exame físico, observa-se massa redutível e indolor no canal inguinal. Qual é a conduta mais adequada?",
    "options": [
      "(A) Aguardar até 1 ano para resolução espontânea",
      "(B) Solicitar ultrassom e acompanhar clinicamente por 6 meses",
      "(C) Realizar herniorrafia eletiva devido ao risco de encarceramento",
      "(D) Iniciar antibioticoterapia profilática",
      "(E) Indicar uso de faixa ou brinco inguinal para conter a protrusão"
    ],
    "correctAnswer": 2,
    "explanation": "Hérnia inguinal na criança (persistência do conduto peritoniovaginal) não regride espontaneamente e tem alto risco de encarceramento, maior nos lactentes. Por isso indica-se correção cirúrgica eletiva logo após o diagnóstico.",
    "commentary": "Aguardar até 1 ano (A): essa conduta vale para hérnia umbilical (até 4–5 anos) e hidrocele comunicante, não para hérnia inguinal.\n\nUSG e acompanhamento por 6 meses (B): o diagnóstico é clínico e esperar aumenta o risco de encarceramento.\n\nAntibiótico profilático (D): sem indicação.\n\nFaixa ou funda (E): não trata e pode lesar estruturas.",
    "reference": "Nelson — Tratado de Pediatria / SBP — Doenças cirúrgicas da criança",
    "tags": [
      "cirurgia pediátrica",
      "hérnia inguinal"
    ]
  },
  {
    "id": "silvestre2026-44",
    "topography": "11",
    "module": "Pediatria",
    "text": "Uma criança de 6 anos apresenta história de febre baixa e sintomas respiratórios leves há 5 dias. Hoje, surge eritema malar intenso (“face esbofeteada”) e exantema reticulado em tronco e membros. A mãe está grávida de 20 semanas. Qual é a abordagem mais adequada?",
    "options": [
      "(A) Iniciar penicilina devido ao risco de escarlatina",
      "(B) Solicitar sorologia para Parvovírus B19 na mãe",
      "(C) Isolar a criança até desaparecer o exantema",
      "(D) Iniciar antivirais específicos",
      "(E) Encaminhar a criança para emergência por risco de anemia hemolítica grave"
    ],
    "correctAnswer": 1,
    "explanation": "Pródromo leve seguido de \"face esbofeteada\" e exantema rendilhado: eritema infeccioso (parvovírus B19). Quando o exantema aparece a criança já não transmite, mas a gestante pode ter sido exposta. A infecção na gravidez pode causar anemia fetal e hidropsia; deve-se pedir sorologia materna (IgG/IgM) e, se houver infecção, seguir com Doppler da ACM fetal.",
    "commentary": "Penicilina por escarlatina (A): a escarlatina tem exantema áspero em lixa, sem face esbofeteada.\n\nIsolar a criança (C): na fase do exantema ela não é mais contagiosa.\n\nAntivirais (D): não há antiviral específico.\n\nEmergência por anemia hemolítica (E): crise aplásica só em quem tem hemólise crônica (anemia falciforme, esferocitose).",
    "reference": "Nelson — Tratado de Pediatria / Ministério da Saúde — Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "infectologia pediátrica",
      "parvovírus B19",
      "eritema infeccioso",
      "doenças exantemáticas"
    ]
  },
  {
    "id": "silvestre2026-45",
    "topography": "11",
    "topic": "Diarreia aguda",
    "module": "Pediatria",
    "text": "Menina de 5 anos de idade levada à Clínica da Família, com inapetência, dor abdominal e episódios ocasionais de diarreia há um mês. Família não tem água encanada em casa. Caso o exame parasitológico de fezes revelar Ascaris lumbricoides e Giardia lamblia. O melhor esquema terapêutico?",
    "options": [
      "(A) tiabendazol e praziquantel",
      "(B) albendazol e metronidazol",
      "(C) itraconazol e secnidazol",
      "(D) levamisol e praziquantel",
      "(E) Todos os anteriores, levando em consideração as fases da lua"
    ],
    "correctAnswer": 1,
    "explanation": "Ascaridíase e giardíase concomitantes: albendazol 400 mg em dose única trata o Ascaris; metronidazol (ou tinidazol/secnidazol) trata a Giardia. É o esquema de escolha pelo Ministério da Saúde e pela SBP.",
    "commentary": "Tiabendazol e praziquantel (A): o tiabendazol é para estrongiloidíase/larva migrans; o praziquantel para tênias e esquistossomose.\n\nItraconazol e secnidazol (C): itraconazol é antifúngico.\n\nLevamisol e praziquantel (D): levamisol é alternativa para Ascaris, mas praziquantel não trata giárdia.\n\nFases da lua (E): crença popular, sem fundamento.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde / SBP — Parasitoses intestinais",
    "tags": [
      "infectologia pediátrica",
      "parasitoses intestinais",
      "ascaridíase",
      "giardíase"
    ]
  },
  {
    "id": "silvestre2026-46",
    "topography": "7.2",
    "module": "Pediatria",
    "text": "Adolescente de 13 anos apresenta lesões eritematosas em alvo (“target”), principalmente em dorso das mãos e pés, algumas com centro purpúrico. Há história de infecção respiratória recente por Mycoplasma pneumoniae. Não há comprometimento mucoso. Qual é a conduta inicial mais apropriada?",
    "options": [
      "(A) Iniciar corticoide sistêmico imediatamente",
      "(B) Prescrever anti-histamínico e orientar acompanhamento",
      "(C) Encaminhar com urgência para internação",
      "(D) Tratar Mycoplasma pneumoniae e oferecer cuidados de suporte",
      "(E) Indicar imunoglobulina endovenosa"
    ],
    "correctAnswer": 3,
    "explanation": "Lesões em alvo típicas nas extremidades, após infecção por Mycoplasma, sem acometimento de mucosas: eritema multiforme menor. O tratamento é do agente desencadeante (macrolídeo para Mycoplasma) e sintomático, com evolução autolimitada.",
    "commentary": "Corticoide sistêmico (A): sem benefício comprovado no eritema multiforme menor.\n\nSó anti-histamínico (B): alivia o prurido, mas não trata a infecção desencadeante.\n\nInternação urgente (C): reservada a formas maiores com mucosite intensa ou suspeita de Stevens-Johnson.\n\nImunoglobulina EV (E): usada em casos graves de SSJ/NET, não aqui.",
    "reference": "Nelson — Tratado de Pediatria / Fitzpatrick — Dermatologia",
    "tags": [
      "dermatologia pediátrica",
      "eritema multiforme",
      "micoplasma"
    ]
  },
  {
    "id": "silvestre2026-47",
    "topography": "1.1",
    "topic": "Cefaleias",
    "module": "Pediatria",
    "text": "Uma adolescente de 16 anos relata episódios de cefaleia pulsátil unilateral, precedidos por fenômenos visuais que duram cerca de 20 minutos e desaparecem antes do início da dor. O sintoma mais característico relatado é a presença de “luzes em zig-zag” no campo visual.\n\nEstes fenômenos são melhor classificados como:",
    "options": [
      "(A) Diplopia por paralisia de VI par",
      "(B) Fosfenos por síncope iminente",
      "(C) Escotomas cintilantes",
      "(D) Nistagmo patológico",
      "(E) Alterações visuais permanentes"
    ],
    "correctAnswer": 2,
    "explanation": "Aura visual típica da enxaqueca: fenômenos positivos (luzes em zigue-zague, espectros de fortificação) e negativos que se expandem em 5–60 minutos e cedem antes ou no início da cefaleia. É o escotoma cintilante.",
    "commentary": "Diplopia por paralisia do VI par (A): visão dupla horizontal persistente, sem luzes.\n\nFosfenos por pré-síncope (B): turvação visual com palidez e mal-estar, sem cefaleia unilateral posterior.\n\nNistagmo (D): movimento ocular involuntário, não fenômeno visual subjetivo.\n\nAlterações permanentes (E): a aura é reversível por definição.",
    "reference": "ICHD-3 — Classificação Internacional das Cefaleias (2018)",
    "tags": [
      "neurologia pediátrica",
      "enxaqueca",
      "aura",
      "cefaleia"
    ]
  },
  {
    "id": "silvestre2026-48",
    "topography": "11",
    "topic": "Refluxo gastroesofágico",
    "module": "Pediatria",
    "text": "Lactente, sexo masculino, 2 meses de idade, em aleitamento materno exclusivo, é levada à emergência com relato de regurgitação frequente; com choro concomitante, desde que saiu da maternidade. Nasceu com 3.200g; atualmente pesa 4.050 g. Os pais mostram-se muito angustiados. Ao exame físico, não foram detectados sinais de anormalidade. Diante das informações, qual a principal suspeita diagnóstica para o lactente?",
    "options": [
      "(A) Esofagite eosinofilica",
      "(B) Intolerância alimentar",
      "(C) Refluxo Gastroesofágico fisiológico",
      "(D) Alergia a leite de vaca",
      "(E) Refluxo Gastroesofágico patológico."
    ],
    "correctAnswer": 2,
    "explanation": "Lactente de 2 meses em aleitamento exclusivo, com regurgitações desde o nascimento e exame físico normal: a banca considerou refluxo gastroesofágico fisiológico (o \"regurgitador feliz\"), que é a regra nessa faixa etária e melhora até o primeiro ano.",
    "commentary": "Esofagite eosinofílica (A): rara nessa idade, com disfagia, impactação e recusa alimentar.\n\nIntolerância alimentar (B): termo vago; não há diarreia nem distensão.\n\nAlergia à proteína do leite de vaca (D): teria sangue nas fezes, eczema ou baixo ganho de peso marcante.\n\nRGE patológico (E): exigiria complicações (baixo ganho de peso, esofagite, sintomas respiratórios).\n\nObservação: o ganho de 850 g em 2 meses (cerca de 14 g/dia) está abaixo do esperado (20–30 g/dia), o que poderia levantar a hipótese de RGE patológico ou de problema na técnica de amamentação; o gabarito valorizou o exame normal e a ausência de outros sinais de alarme.",
    "reference": "NASPGHAN/ESPGHAN — Pediatric GER Guidelines (2018) / SBP",
    "tags": [
      "gastroenterologia pediátrica",
      "refluxo gastroesofágico",
      "lactente"
    ]
  },
  {
    "id": "silvestre2026-49",
    "topography": "11",
    "topic": "Refluxo gastroesofágico",
    "module": "Pediatria",
    "text": "Identifique qual das alternativas listadas indica uma orientação importante para esse caso:",
    "options": [
      "(A) IBP em dose adequada ao peso",
      "(B) Introduzir fórmula láctea específica, com espessante",
      "(C) Colocar o bebê para dormir em posição prona.",
      "(D) Evitar ingestão de condimentos pela nutriz",
      "(E) Manter o bebê em posição vertical após mamar, por 20 a 30 minutos."
    ],
    "correctAnswer": 4,
    "explanation": "No RGE fisiológico a conduta é tranquilizar a família e orientar medidas posturais e alimentares: manter o bebê em posição vertical por 20–30 minutos após mamar, evitar excesso de volume e manter o aleitamento materno.",
    "commentary": "IBP (A): sem indicação no refluxo fisiológico e com riscos (infecções, alteração da microbiota).\n\nFórmula com espessante (B): o aleitamento materno deve ser mantido.\n\nPosição prona para dormir (C): aumenta o risco de morte súbita; o bebê deve dormir de barriga para cima.\n\nRestringir condimentos da mãe (D): não tem efeito sobre o refluxo fisiológico.",
    "reference": "NASPGHAN/ESPGHAN — Pediatric GER Guidelines (2018) / SBP",
    "tags": [
      "gastroenterologia pediátrica",
      "refluxo gastroesofágico",
      "aleitamento materno"
    ]
  },
  {
    "id": "silvestre2026-50",
    "topography": "11",
    "topic": "Aleitamento materno",
    "module": "Pediatria",
    "text": "A amamentação com leite materno é fundamental, porém algumas doenças virais contraindicam a amamentação. Em relação a amamentação em doenças virais, esta é contraindicada em caso de:",
    "options": [
      "(A) Rubéola",
      "(B) Caxumba",
      "(C) Zica vírus",
      "(D) Tuberculose",
      "(E) HTLV1 e HTLV2"
    ],
    "correctAnswer": 4,
    "explanation": "Pelo Ministério da Saúde, as infecções virais maternas que contraindicam o aleitamento são HIV e HTLV-1/HTLV-2, transmitidos pelo leite.",
    "commentary": "Rubéola (A), caxumba (B) e zika (C): não contraindicam o aleitamento.\n\nTuberculose (D): é bacteriana; com tratamento e máscara a mãe pode amamentar (a mãe bacilífera usa máscara nas primeiras semanas).",
    "reference": "Ministério da Saúde — Saúde da Criança: Aleitamento Materno e Alimentação Complementar (2015)",
    "tags": [
      "pediatria",
      "aleitamento materno",
      "HTLV",
      "contraindicações à amamentação"
    ]
  },
  {
    "id": "silvestre2026-51",
    "topography": "10",
    "topic": "Sífilis",
    "module": "Pediatria",
    "text": "O Ministério da Saúde estabelece protocolos para o manejo adequado da sífilis congênita. De acordo com a o Ministério da Saúde identifique a alternativa INCORRETA:",
    "options": [
      "(A) É tratamento materno inadequado aquele realizado sem a penicilina e é iniciado com antecedência do parto inferior à 30 dias.",
      "(B) O uso de esquemas com penicilina faz parte do tratamento adequado, preconizado pelo Ministério da Saúde",
      "(C) Deve ser realizado teste rápido de sífilis em toda gestante que chega à maternidade para o parto, em situações de perda fetal",
      "(D) O recém-nascidos infectados em sua maioria apresentam alterações típicas de estigma sifilítico ao exame físico do nascimento.",
      "(E) O recém-nascido de mãe adequadamente tratada, que apresenta títulos de VDRL inferiores ao materno e exames, precisa seguir em acompanhamento ambulatorial regular."
    ],
    "correctAnswer": 3,
    "explanation": "A afirmativa D é a incorreta: cerca de 60–90% dos recém-nascidos com sífilis congênita são assintomáticos ao nascer; os estigmas aparecem depois. Por isso o diagnóstico depende da avaliação da mãe (tratamento e titulação) e dos exames do RN.",
    "commentary": "Tratamento inadequado sem penicilina ou iniciado < 30 dias do parto (A): correta pelo Ministério da Saúde.\n\nEsquemas com penicilina benzatina fazem parte do tratamento adequado (B): correta.\n\nTeste rápido na maternidade, no parto e na perda fetal (C): correta.\n\nRN de mãe adequadamente tratada, com VDRL menor que o materno, segue em acompanhamento ambulatorial (E): correta; o seguimento com VDRL é feito até negativar.",
    "reference": "Ministério da Saúde — PCDT para Prevenção da Transmissão Vertical de HIV, Sífilis e Hepatites Virais (2022)",
    "tags": [
      "infectologia pediátrica",
      "sífilis congênita",
      "neonatologia"
    ]
  },
  {
    "id": "silvestre2026-52",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "Menino de 11 anos, chega ao consultório de endocrinologia pediátrica com seus pais, que estão preocupados, pois o filho é o \"menor da turma\". Sem doenças de base, apenas bronquiolite aos 2 meses sem necessidade de internação. Ao exame f: E 1,31 m (metros) - 1 DP (desvio padrão), 26kg, testículo de 3 mL e pênis de aspecto infantil. Rx de punhos com idade óssea compatível com 8 anos. No caso acima, para confirmar o diagnóstico, o próximo passo é:",
    "options": [
      "(A) Solicitar hemograma, urina I, exame de fezes",
      "(B) Prescrever GH como teste terapêutico por 2 meses, com a dose ajustada para o peso",
      "(C) Solicitar dosagem do hormônio do crescimento (GH)",
      "(D) Retorno para avaliar velocidade de crescimento.",
      "(E) Dosagem de TSH, IgE e GH sensível."
    ],
    "correctAnswer": 3,
    "explanation": "Menino de 11 anos com estatura -1 DP, sem sinais puberais (testículo de 3 mL) e idade óssea atrasada (8 anos), sem doença de base: o padrão mais provável é atraso constitucional do crescimento e da puberdade. O próximo passo é acompanhar a velocidade de crescimento ao longo de 6 meses a 1 ano antes de pedir testes hormonais.",
    "commentary": "Hemograma, urina e fezes (A): triagem de doenças crônicas, útil se houvesse sinais de doença sistêmica.\n\nGH como teste terapêutico (B): não existe essa indicação.\n\nDosagem de GH (C): o GH é pulsátil e sua dosagem isolada não tem valor; usa-se IGF-1 e testes de estímulo quando a velocidade é baixa.\n\nTSH, IgE e GH sensível (E): combinação sem sentido diagnóstico.",
    "reference": "SBP/SBEM — Baixa estatura na infância / Nelson — Tratado de Pediatria",
    "tags": [
      "endocrinologia pediátrica",
      "baixa estatura",
      "atraso constitucional do crescimento",
      "puberdade"
    ]
  },
  {
    "id": "silvestre2026-53",
    "topography": "8",
    "module": "Pediatria",
    "text": "Recém-nascido, sexo feminino, 2 meses, nascido de parto normal em casa. Vem a segunda consulta ambulatorial, e é internada para avaliação, já que tem dificuldade para mamar e desde o nascimento ganhou 400 gramas. Ao exame hipoativa e chama atenção hipertrofia de clitóris. Exames laboratoriais iniciais evidenciam glicemia 39mg/dl, Na 129 mEq/L, K 7,0 mmol/L, sem outras alterações. Qual a principal hipótese diagnóstica?",
    "options": [
      "(A) Síndrome Meniere",
      "(B) Síndrome de down",
      "(C) Hiperplasia congênita da suprarrenal.",
      "(D) Erro inato do metabolismo",
      "(E) Sepse - Infecção bacteriana aguda."
    ],
    "correctAnswer": 2,
    "explanation": "Lactente com genitália ambígua (clitoromegalia), baixo ganho de peso, hipoglicemia, hiponatremia e hipercalemia: hiperplasia adrenal congênita por deficiência de 21-hidroxilase, forma perdedora de sal. Falta cortisol e aldosterona, e o excesso de andrógenos virilizou a menina.",
    "commentary": "Síndrome de Ménière (A): doença do ouvido interno do adulto.\n\nSíndrome de Down (B): não causa distúrbio hidroeletrolítico nem virilização.\n\nErro inato do metabolismo (D): pode causar hipoglicemia, mas não explica a virilização com perda de sal.\n\nSepse (E): não explica a clitoromegalia; a hipercalemia com hiponatremia aponta deficiência mineralocorticoide.",
    "reference": "SBEM/SBP — Hiperplasia adrenal congênita / Ministério da Saúde — Triagem neonatal (17-OH-progesterona)",
    "tags": [
      "endocrinologia pediátrica",
      "hiperplasia adrenal congênita",
      "distúrbios da diferenciação sexual"
    ]
  },
  {
    "id": "silvestre2026-54",
    "topography": "11",
    "topic": "Púrpura de Henoch-Schönlein",
    "module": "Pediatria",
    "text": "Paciente feminina, 6 anos, procura atendimento de emergência com queixa de dor, com edema de tornozelos há 6 dias, e aparecimento progressivo de lesões avermelhadas nas pernas e pés. Há 2 dias vem apresentando dor abdominal de moderada. História de quadro gripal há 2 semanas, autolimitado. Ao exame encontra-se em bom estado geral, sinais vitais preservados, dor leve à palpação difusa do abdome, púrpuras e petéquias palpáveis e membros inferiores e de artrite tornozelos. Sem outras alterações. Sobre a principal hipótese diagnóstica, assinale e alternativa CORRETA:",
    "options": [
      "(A) Meningococcemia",
      "(B) Púrpura Trombocitopênica Imune.",
      "(C) Febre Maculosa das Montanhas Rochosas.",
      "(D) Eritema nodoso",
      "(E) Purpura de Henoch-Schonlein."
    ],
    "correctAnswer": 4,
    "explanation": "Criança com púrpura palpável em membros inferiores, artrite de tornozelos e dor abdominal, após infecção respiratória, em bom estado geral: púrpura de Henoch-Schönlein (vasculite por IgA), com plaquetas normais.",
    "commentary": "Meningococcemia (A): febre alta, toxemia e púrpura de rápida progressão.\n\nPTI (B): petéquias não palpáveis com plaquetopenia, sem artrite ou dor abdominal.\n\nFebre maculosa (C): febre alta, exantema que começa em punhos e tornozelos, exposição a carrapato.\n\nEritema nodoso (D): nódulos dolorosos em face anterior das pernas, não púrpura.",
    "reference": "EULAR/PRINTO/PRES — Critérios para vasculite por IgA (2010) / Nelson — Tratado de Pediatria",
    "tags": [
      "reumatologia pediátrica",
      "púrpura de Henoch-Schönlein",
      "vasculite por IgA"
    ]
  },
  {
    "id": "silvestre2026-55",
    "topography": "11",
    "module": "Pediatria",
    "text": "Assinale a alternativa que apresenta o diagnóstico associado ao achado da radiografia:",
    "options": [
      "(A) Hérnia diafragmática",
      "(B) Estenose hipertrófica do piloro",
      "(C) Neuroblastoma",
      "(D) Tumor de Wilms",
      "(E) Pneumomediastino"
    ],
    "correctAnswer": 0,
    "explanation": "A radiografia mostra alças intestinais com ar ocupando o hemitórax esquerdo, desvio do mediastino para a direita e a sonda gástrica desce e se curva para a esquerda, terminando no estômago herniado dentro do tórax: hérnia diafragmática congênita (de Bochdalek, posterolateral esquerda).",
    "commentary": "Estenose hipertrófica do piloro (B): dilatação gástrica no abdome, sem alças no tórax.\n\nNeuroblastoma (C): massa abdominal ou mediastinal posterior, frequentemente com calcificações.\n\nTumor de Wilms (D): massa renal, sem alterações torácicas.\n\nPneumomediastino (E): ar delineando o timo (sinal da vela), sem alças intestinais no tórax.",
    "reference": "Nelson — Tratado de Pediatria / SBP — Hérnia diafragmática congênita",
    "tags": [
      "cirurgia pediátrica",
      "hérnia diafragmática congênita",
      "radiologia",
      "neonatologia"
    ],
    "image": "/images/silvestre2026-55.webp"
  },
  {
    "id": "silvestre2026-56",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "Qual o exame em que o recém-nascido é submetido a flexão da coxa sobre o quadril, seguida de abdução e extensão da coxa, podendo ou não existir uma alteração do movimento sentida pelo examinador?",
    "options": [
      "(A) Manobra de Ortolani.",
      "(B) Teste de Moro",
      "(C) Exame de Denver.",
      "(D) Teste de Dick",
      "(E) Prova de Adson"
    ],
    "correctAnswer": 0,
    "explanation": "Na manobra de Ortolani, com o quadril e o joelho fletidos a 90°, faz-se abdução da coxa: em quadril luxado, a cabeça femoral volta ao acetábulo com um ressalto (\"clunk\"). É o rastreio clínico da displasia do desenvolvimento do quadril, junto com a de Barlow (adução e pressão posterior para luxar).",
    "commentary": "Reflexo de Moro (B): reflexo primitivo de abdução e extensão dos braços ao susto.\n\nTeste de Denver (C): triagem do desenvolvimento neuropsicomotor.\n\nTeste de Dick (D): antigo teste cutâneo para suscetibilidade à escarlatina.\n\nManobra de Adson (E): avalia síndrome do desfiladeiro torácico.",
    "reference": "Sociedade Brasileira de Ortopedia Pediátrica / SBP — Displasia do desenvolvimento do quadril",
    "tags": [
      "ortopedia pediátrica",
      "displasia do desenvolvimento do quadril",
      "manobra de Ortolani",
      "neonatologia"
    ]
  },
  {
    "id": "silvestre2026-57",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "Um lactente de sete meses vem a emergencia trazido pelos pais apresentando quadro de tosse, chiado, dificuldade para respirar e taquipneia, sem cianose iniciado pela manhã. Qual seria o principal diagnóstico a ser pensado?",
    "options": [
      "(A) IVAS",
      "(B) Pneumonia no lactente",
      "(C) bronquiolite",
      "(D) OMA",
      "(E) Infecção por Bordetella pertussis"
    ],
    "correctAnswer": 2,
    "explanation": "Lactente com menos de 2 anos e primeiro episódio de tosse, sibilância, taquipneia e desconforto respiratório: bronquiolite viral aguda (principalmente vírus sincicial respiratório).",
    "commentary": "IVAS (A): limitada às vias aéreas superiores, sem sibilância e desconforto.\n\nPneumonia (B): febre alta, crepitações localizadas e taquipneia sem sibilos difusos.\n\nOtite média (D): não causa sintomas respiratórios baixos.\n\nCoqueluche (E): tosse em acessos com guincho, apneia ou cianose, geralmente em menores de 6 meses.",
    "reference": "SBP — Diretrizes para o manejo da infecção causada pelo VSR (2017) / AAP — Bronchiolitis Guideline (2014)",
    "tags": [
      "pneumologia pediátrica",
      "bronquiolite viral aguda",
      "VSR"
    ]
  },
  {
    "id": "silvestre2026-58",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "Ainda considerando o caso descrito na questão anterior, em que consiste o tratamento a ser prescrito nesse caso?",
    "options": [
      "(A) No momento, antibióticos e vacinação, após melhora do quadro agudo",
      "(B) Uso de antibióticos por via venosa.",
      "(C) IOT imediata",
      "(D) Oxigenoterapia, hidratação e medidas suporte",
      "(E) Aspiração de vias aéreas superiores e lavagem nasal."
    ],
    "correctAnswer": 3,
    "explanation": "O tratamento da bronquiolite é de suporte: oxigênio se saturação < 90–92%, hidratação (oral, por sonda ou venosa) e higiene nasal. Não há benefício comprovado de broncodilatador, corticoide ou antibiótico de rotina.",
    "commentary": "Antibiótico e vacinação (A) ou antibiótico venoso (B): a causa é viral.\n\nIntubação imediata (C): reservada a insuficiência respiratória grave ou apneias.\n\nAspiração de vias aéreas e lavagem nasal (E): a desobstrução nasal superficial ajuda, mas sozinha não é o tratamento, e a aspiração profunda deve ser evitada.",
    "reference": "SBP — Diretrizes para o manejo da infecção causada pelo VSR (2017) / AAP — Bronchiolitis Guideline (2014)",
    "tags": [
      "pneumologia pediátrica",
      "bronquiolite viral aguda",
      "oxigenoterapia"
    ]
  },
  {
    "id": "silvestre2026-59",
    "topography": "8",
    "topic": "Cetoacidose diabética",
    "module": "Pediatria",
    "text": "Criança de 6 anos chega a emergência com quadro clinico de vômitos, sinais de desidratação, hálito cetônico, história de perda de peso, associada a poliúria e a polidipsia. Qual a conduta inicial?",
    "options": [
      "(A) Hidratação venosa com solução salina isotônica e bicarbonato em infusão contínua.",
      "(B) Hidratação venosa com solução salina isotônica e, avaliar após HV a necessidade de insulina regular em infusão contínua.",
      "(C) Iniciar hidratação venosa com solução salina hipertônica e insulina NPH em bolus.",
      "(D) Iniciar hidratação venosa com solução glicosada hipotônica.",
      "(E) Iniciar hidratação venosa com solução salina isotônica e glicose em infusão contínua"
    ],
    "correctAnswer": 1,
    "explanation": "Poliúria, polidipsia, perda de peso, vômitos, desidratação e hálito cetônico: cetoacidose diabética. A primeira medida é expansão com solução salina isotônica (10–20 mL/kg na primeira hora); a insulina regular em infusão contínua (0,05–0,1 U/kg/h) começa depois da primeira hora de hidratação, após conferir o potássio.",
    "commentary": "Bicarbonato em infusão (A): só em acidose gravíssima com risco de vida (pH < 6,9); aumenta o risco de edema cerebral.\n\nSalina hipertônica e NPH em bolus (C): hipertônica não é usada na expansão, e a insulina é regular em infusão contínua, sem bolus.\n\nSolução glicosada hipotônica (D): agravaria a hiperglicemia e o risco de edema cerebral.\n\nGlicose contínua desde o início (E): a glicose entra quando a glicemia cai para cerca de 250–300 mg/dL.",
    "reference": "ISPAD — Clinical Practice Consensus Guidelines: DKA (2022) / SBD — Diretriz (2024)",
    "tags": [
      "endocrinologia pediátrica",
      "cetoacidose diabética",
      "diabetes tipo 1"
    ]
  },
  {
    "id": "silvestre2026-60",
    "topography": "8",
    "topic": "Cetoacidose diabética",
    "module": "Pediatria",
    "text": "O edema cerebral é a mais temida complicação ao tratamento. Assinale a alternativa com sinais de alerta que possam indicar o quadro:",
    "options": [
      "(A) Taquicardia, cefaleia e manutenção de reflexos",
      "(B) Hipotensão, miose e cefaleia",
      "(C) Miose, taquicardia e cefaleia",
      "(D) Hipotensão, escotomas e midríase",
      "(E) Bradicardia, hipertensão e cefaleia"
    ],
    "correctAnswer": 4,
    "explanation": "O edema cerebral na cetoacidose da criança costuma surgir 4–12 horas após o início do tratamento. Sinais de alerta: cefaleia, bradicardia, hipertensão arterial (resposta de Cushing), alteração do nível de consciência, vômitos e incontinência. Trata-se com manitol ou salina hipertônica e redução da hidratação.",
    "commentary": "Taquicardia com reflexos mantidos (A): a hipertensão intracraniana provoca bradicardia.\n\nHipotensão e miose (B) e miose com taquicardia (C): não são sinais de hipertensão intracraniana.\n\nHipotensão, escotomas e midríase (D): a midríase é sinal tardio de herniação, e a pressão tende a subir, não a cair.",
    "reference": "ISPAD — Clinical Practice Consensus Guidelines: DKA (2022)",
    "tags": [
      "endocrinologia pediátrica",
      "cetoacidose diabética",
      "edema cerebral"
    ]
  },
  {
    "id": "silvestre2026-61",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "O entrelaçamento fetal é mais comum quando os fetos se encontram na seguinte combinação de apresentação:",
    "options": [
      "(A) Primeiro pélvico e segundo pélvico",
      "(B) Primeiro cefálico e segundo pélvico",
      "(C) Primeiro cefálico e segundo cefálico",
      "(D) Primeiro pélvico e segundo cefálico",
      "(E) Primeiro córmico e segundo córmico"
    ],
    "correctAnswer": 3,
    "explanation": "O entrelaçamento (colisão) de gêmeos ocorre quando o primeiro feto está em apresentação pélvica e o segundo em cefálica: ao descer, o mento do primeiro prende-se ao mento do segundo. É complicação rara de gestação monoamniótica ou gemelar com parto vaginal, e motivo para indicar cesárea quando o primeiro é pélvico.",
    "commentary": "Pélvico/pélvico (A), cefálico/pélvico (B) e cefálico/cefálico (C): não favorecem o travamento dos mentos.\n\nCórmico/córmico (E): apresentações transversas não progridem pelo canal de parto; são indicação de cesárea por si.",
    "reference": "Rezende — Obstetrícia / FEBRASGO — Gestação gemelar",
    "tags": [
      "obstetrícia",
      "gestação gemelar",
      "entrelaçamento fetal"
    ]
  },
  {
    "id": "silvestre2026-62",
    "topography": "5.1",
    "topic": "Infertilidade",
    "module": "Ginecologia e Obstetrícia",
    "text": "Casal com infertilidade há 3 anos. Ela, 34 anos de idade é nuligesta, com ciclos menstruais regulares. Ele, 36 anos, com dois filhos de outro casamento. Quais exames devem fazer parte da investigação inicial.\n\nI. Dosagem de progesterona no 21º dia do ciclo.\nII. Espermograma\nIII. Histerosalpingografia\nIV. Laparoscopia",
    "options": [
      "(A) I, II e III",
      "(B) Apenas I",
      "(C) I e III",
      "(D) II e IV",
      "(E) Apenas IV"
    ],
    "correctAnswer": 0,
    "explanation": "Infertilidade há 3 anos em casal sem fator óbvio: a investigação básica avalia os três fatores principais — ovulatório (progesterona na fase lútea média, 21º dia em ciclo de 28 dias), masculino (espermograma) e tuboperitoneal/uterino (histerossalpingografia). A laparoscopia não faz parte da investigação inicial.",
    "commentary": "Apenas I (B), I e III (C): faltam o espermograma — o fator masculino deve ser avaliado mesmo que o homem tenha filhos de outra união.\n\nII e IV (D) e apenas IV (E): a laparoscopia fica para casos selecionados (suspeita de endometriose, histerossalpingografia alterada).",
    "reference": "FEBRASGO — Investigação do casal infértil / ASRM — Diagnostic evaluation of the infertile female (2015)",
    "tags": [
      "ginecologia",
      "infertilidade",
      "reprodução humana"
    ]
  },
  {
    "id": "silvestre2026-63",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 44 anos, eumenorreica, assintomática, realizou mamografia e ultrassom de mamas que identificaram cistos simples bilaterais menores que 5 mm e calcificações redondas isoladas bilaterais. Exame físico normal. Realizou mamoplastia redutora (cirurgia estética) cujo resultado patológico identificou, em mama direita, neoplasia lobular in situ grau 3, com a margem cirúrgica lateral coincidente. Dentre as alternativas abaixo, a melhor conduta é:",
    "options": [
      "(A) Quadrantectomia a direita e radioterapia adjuvante.",
      "(B) Mastectomia direita com biópsia do llinfonodo sentinela.",
      "(C) Biópsia do linfonodo sentinela e radioterapia adjuvante.",
      "(D) Tamoxifeno 20 mg/dia por 5 anos.",
      "(E) Controle clínico e ultrassonográfico anual."
    ],
    "correctAnswer": 3,
    "explanation": "A neoplasia lobular in situ é considerada sobretudo marcador de risco aumentado, bilateral, para carcinoma invasivo. Achado incidental em mamoplastia, com exames de imagem sem lesão suspeita, pede estratégia de redução de risco: a banca escolheu tamoxifeno 20 mg/dia por 5 anos (quimioprevenção), além de rastreamento intensificado.",
    "commentary": "Quadrantectomia e radioterapia (A): tratamento de carcinoma ductal in situ ou invasivo, não de marcador de risco.\n\nMastectomia com linfonodo sentinela (B): exagerada; a NLIS não metastatiza e não se avalia a axila.\n\nLinfonodo sentinela e radioterapia (C): sem indicação.\n\nControle anual (E): o acompanhamento é necessário, mas a paciente se beneficia de quimioprevenção.\n\nObservação: o grau 3 sugere a variante pleomórfica/florida, que muitos serviços tratam como CDIS (ampliação de margens até ficarem livres, seguida de terapia endócrina). Com margem coincidente, essa abordagem também é defensável.",
    "reference": "NCCN — Breast Cancer Risk Reduction / FEBRASGO — Lesões precursoras da mama",
    "tags": [
      "mastologia",
      "neoplasia lobular in situ",
      "quimioprevenção",
      "tamoxifeno"
    ]
  },
  {
    "id": "silvestre2026-64",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Tercigesta, 35 anos de idade, faz ultrassonografia morfológica do primeiro trimestre que mostra translucência nucal aumentada, ausência de osso nasal e alteração do ducto venoso. É CORRETO afirmar que:",
    "options": [
      "(A) Deve-se realizar amniocentese para pesquisa de trissomias na 20a semana.",
      "(B) O exame é patognomônico de síndrome de Down.",
      "(C) Está indicado biópsia de vilo corial para cariótipo.",
      "(D) Há entre 95% e 99% de chance de aneuploidia fetal.",
      "(E) Está indicado coletar cariótipo fetal por punção de sangue do cordão."
    ],
    "correctAnswer": 2,
    "explanation": "Translucência nucal aumentada, ausência de osso nasal e onda A reversa no ducto venoso no 1º trimestre elevam muito o risco de aneuploidia. Indica-se diagnóstico invasivo: no 1º trimestre (11–14 semanas), a biópsia de vilo corial para cariótipo.",
    "commentary": "Amniocentese na 20ª semana (A): a amniocentese é feita a partir de 15–16 semanas; esperar até 20 atrasa o diagnóstico sem necessidade.\n\nPatognomônico de Down (B): são marcadores de risco, não diagnósticos.\n\n95–99% de chance de aneuploidia (D): o risco aumenta muito, mas não chega a esses valores com base apenas em marcadores.\n\nCordocentese (E): mais invasiva e só possível a partir de 18–20 semanas.",
    "reference": "FEBRASGO — Rastreamento e diagnóstico pré-natal de aneuploidias / Fetal Medicine Foundation",
    "tags": [
      "obstetrícia",
      "medicina fetal",
      "aneuploidias",
      "biópsia de vilo corial"
    ]
  },
  {
    "id": "silvestre2026-65",
    "topography": "5.2",
    "topic": "Placenta prévia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante com 28 semanas, G3P2AO (2 cesáreas prévias), com diagnóstico de placenta anterior de inserção baixa, chega à emergência com sangramento vermelho vivo em moderada quantidade na ausência de contrações uterinas. Encontra-se estável hemodinamicamente. Defina a melhor conduta:",
    "options": [
      "(A) Transfundir dois concentrados de hemácias.",
      "(B) Realizar toque vaginal para descartar placenta prévia centro-total.",
      "(C) Solicitar BetaHCG e cardiotocografia para avaliação da vitabilidade fetal.",
      "(D) Interromper a gestação através de parto cesárea devido ao alto risco de mortalidade.",
      "(E) Solicitar um ultrassom obstétrico com Doppler para avaliar possibilidade de placenta acreta."
    ],
    "correctAnswer": 4,
    "explanation": "Sangramento vermelho vivo, indolor, sem contrações, em gestante com placenta de inserção baixa e duas cesáreas anteriores. Com a paciente estável e o feto prematuro (28 semanas), a conduta é expectante; a combinação de placenta prévia anterior e cesáreas prévias exige investigar acretismo com USG com Doppler (e, se dúvida, RM) para planejar o parto.",
    "commentary": "Transfundir (A): paciente estável, sem indicação de transfusão no momento.\n\nToque vaginal (B): é contraindicado em suspeita de placenta prévia.\n\nBeta-hCG e cardiotocografia (C): o beta-hCG não tem utilidade aqui; a vitalidade se avalia, mas não responde à pergunta principal.\n\nCesárea imediata (D): com 28 semanas e estabilidade, prefere-se conduta expectante com corticoide para maturação pulmonar.",
    "reference": "FEBRASGO — Placenta prévia e acretismo placentário / Ministério da Saúde — Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "obstetrícia",
      "placenta prévia",
      "acretismo placentário",
      "hemorragia da segunda metade"
    ]
  },
  {
    "id": "silvestre2026-66",
    "topography": "12",
    "topic": "Incontinência urinária",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 76 anos, apresenta incontinência urinária iniciada há três meses. Portadora de diabetes há 15 anos e hipertensão. Teve três partos normais e menopausa aos 51 anos. Apresenta ao exame físico IMC de 32,4 kg/m² e prolapso genital. O fator que sugere tratar-se de incontinência funcional ou transitória é:",
    "options": [
      "(A) Observação de perda ao esforço de tosse ao exame físico.",
      "(B) Presença de gonartrose bilateral com restrição da mobilidade.",
      "(C) História de cirurgia ginecológica há três meses.",
      "(D) Esvaziamento vesical incompleto e resíduo pós-miccional.",
      "(E) Observação de prolapso de parede vaginal anterior ao exame físico."
    ],
    "correctAnswer": 1,
    "explanation": "Incontinência funcional ocorre quando o trato urinário está íntegro, mas a paciente não consegue chegar ao banheiro a tempo por limitação física ou cognitiva. A gonartrose bilateral com restrição de mobilidade é o fator que sugere esse tipo.",
    "commentary": "Perda aos esforços de tosse (A): incontinência de esforço.\n\nCirurgia ginecológica recente (C): pode causar fístula ou lesão, não incontinência funcional.\n\nResíduo pós-miccional (D): incontinência por transbordamento (hipocontratilidade, neuropatia diabética).\n\nProlapso anterior (E): associado a esforço ou obstrução, não a incontinência funcional.",
    "reference": "FEBRASGO — Incontinência urinária / ICS — Terminologia",
    "tags": [
      "uroginecologia",
      "incontinência urinária",
      "incontinência funcional",
      "geriatria"
    ]
  },
  {
    "id": "silvestre2026-67",
    "topography": "5.1",
    "topic": "Vaginose bacteriana",
    "module": "Ginecologia e Obstetrícia",
    "text": "Na vaginose bacteriana, a alternativa medicamentosa ao tratamento com metronidazol é o (a):",
    "options": [
      "(A) Secnidazol",
      "(B) Miconazol",
      "(C) Clindamicina",
      "(D) Fenticonazol",
      "(E) Clotrimazol"
    ],
    "correctAnswer": 2,
    "explanation": "Na vaginose bacteriana, o tratamento de escolha é metronidazol 500 mg VO de 12/12 h por 7 dias (ou gel vaginal). A alternativa indicada pelo Ministério da Saúde é a clindamicina (300 mg VO 12/12 h por 7 dias ou creme vaginal).",
    "commentary": "Secnidazol (A): usado em tricomoníase e, em outros países, para vaginose, mas não é a alternativa preconizada pelo PCDT brasileiro.\n\nMiconazol (B), fenticonazol (D) e clotrimazol (E): antifúngicos para candidíase.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "ginecologia",
      "vaginose bacteriana",
      "corrimento vaginal",
      "IST"
    ]
  },
  {
    "id": "silvestre2026-68",
    "topography": "5.2",
    "topic": "Descolamento prematuro de placenta",
    "module": "Ginecologia e Obstetrícia",
    "text": "Com relação ao descolamento prematuro de placenta, é possível dizer que:\n\nI. São fatores de risco: uso de cocaína e mutação dos genes para fator V de Leiden.\nII. A via de parto indicada é sempre a cesariana, para evitar coagulopatia, que se instala em menos de 2 horas.\nIII. Os casos com hemorragia oculta têm maior risco de apresentar Útero de Couvelaire.\nIV. A hidratação deve ser agressiva e exclusivamente com cristalóides em virtude do risco de choque hipovolêmico precoce.",
    "options": [
      "(A) Apenas I e II são corretas",
      "(B) Apenas II e IV são incorretas",
      "(C) Apenas I e IV são corretas",
      "(D) Apenas a III é correta",
      "(E) I, II e III são corretas."
    ],
    "correctAnswer": 4,
    "explanation": "I está correta: cocaína e trombofilias (fator V de Leiden) são fatores de risco para DPP.\n\nIII está correta: na hemorragia oculta o sangue infiltra o miométrio (útero de Couvelaire).\n\nII foi considerada correta pela banca: a ideia é interromper rápido a gestação para conter a coagulopatia. Mas a via de parto não é sempre cesárea — com parto iminente ou feto morto e mãe estável, o parto vaginal é aceito.\n\nIV está incorreta: a reposição envolve cristaloides e hemocomponentes, não exclusivamente cristaloides.",
    "commentary": "Apenas I e II corretas (A): ignora a III, que é correta.\n\nApenas II e IV incorretas (B): é a leitura tecnicamente mais precisa (I e III corretas; II e IV incorretas).\n\nApenas I e IV corretas (C): a IV é incorreta.\n\nApenas a III (D): a I também é correta.",
    "reference": "FEBRASGO — Descolamento prematuro de placenta / Rezende — Obstetrícia",
    "tags": [
      "obstetrícia",
      "descolamento prematuro de placenta",
      "hemorragia da segunda metade"
    ],
    "alert": "Gabarito discutível: a afirmativa II diz que a via de parto é \"sempre\" a cesárea, mas o parto vaginal é aceito no DPP com feto morto ou parto iminente em mãe estável. Considerando II incorreta, a alternativa B (II e IV incorretas) é a resposta tecnicamente correta. A banca manteve E. Neste simulado, a alternativa B também é aceita como correta.",
    "alsoAccepted": [
      1
    ]
  },
  {
    "id": "silvestre2026-69",
    "topography": "5.2",
    "topic": "Restrição de crescimento fetal",
    "module": "Ginecologia e Obstetrícia",
    "text": "O estudo da vitalidade fetal ganhou grande impulso com advento da dopplervelocimetria. Nesse exame, avalia-se a velocidade de fluxo nas artérias umbilicais fetais (AUMB), na artéria cerebral média fetal (ACM) e no ducto venoso (DV). Diante da redução progressiva da oxigenação fetal, em qual sequência esses parâmetros se alteram?",
    "options": [
      "(A) AUMB, ACM, DV",
      "(B) DV, AUMB, ACM",
      "(C) DV, ACM, AUMB",
      "(D) AUMB DV, ACM",
      "(E) ACM, AUMB, DV"
    ],
    "correctAnswer": 0,
    "explanation": "Na insuficiência placentária progressiva, a sequência habitual é: primeiro aumenta a resistência nas artérias umbilicais; depois ocorre centralização (queda da resistência na artéria cerebral média); por último, alterações do ducto venoso (onda A ausente ou reversa), que indicam acidemia e falência cardíaca fetal.",
    "commentary": "As demais sequências (B, C, D, E) invertem a ordem fisiopatológica: o ducto venoso é a última alteração, sinal de descompensação, e a artéria umbilical é a primeira a se alterar, por refletir diretamente a placenta.",
    "reference": "FEBRASGO — Restrição de crescimento fetal / Ministério da Saúde — Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "obstetrícia",
      "dopplervelocimetria",
      "vitalidade fetal",
      "restrição de crescimento fetal"
    ]
  },
  {
    "id": "silvestre2026-70",
    "topography": "5.1",
    "topic": "Câncer de endométrio",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 65 anos de idade, hipertensa, obesa e diabética, refere sangramento vaginal há 7 meses. Identificou-se espessamento endometrial = 9 mm à ultrassonografia. O resultado da biópsia do endométrio evidenciou adenocarcinoma endometrioide G1. Qual a conduta a seguir?",
    "options": [
      "(A) Histerectomia subtotal com salpingo-ooforectomia bilateral e coleta do lavado peritoneal.",
      "(B) Histerectomia total com salpingectomia bilateral e coleta do lavado peritoneal.",
      "(C) Histerectomia subtotal com salpingo-ooforectomia bilateral, linfadenectomia pélvica e periaórtica",
      "(D) Histerectomia total com salpingectomia bilateral, linfadenectomia pélvica e periaórtica.",
      "(E) Histerectomia total com salpingo-ooforectomia bilateral e coleta do lavado peritoneal."
    ],
    "correctAnswer": 4,
    "explanation": "Adenocarcinoma endometrioide G1 (baixo grau): o tratamento cirúrgico padrão é histerectomia total com salpingo-ooforectomia bilateral, com lavado peritoneal (e estadiamento linfonodal pelo linfonodo sentinela quando disponível). Na pós-menopausa os ovários são retirados.",
    "commentary": "Histerectomia subtotal (A e C): o colo deve ser retirado.\n\nSalpingectomia sem ooforectomia (B e D): na pós-menopausa retiram-se os ovários (risco de metástase e tumor sincrônico; tumor hormônio-dependente).\n\nLinfadenectomia pélvica e periaórtica de rotina (C e D): não é obrigatória no baixo risco; hoje se prefere o linfonodo sentinela.",
    "reference": "FEBRASGO — Câncer de endométrio / FIGO (2023) / NCCN — Uterine Neoplasms",
    "tags": [
      "ginecologia oncológica",
      "câncer de endométrio",
      "sangramento pós-menopausa"
    ]
  },
  {
    "id": "silvestre2026-71",
    "topography": "5.2",
    "topic": "Gravidez ectópica",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente com 18 anos de idade relata atraso menstrual de sete semanas e queixa-se de dor hipogástrica com sangramento vaginal discreto, estando hemodinamicamente estável. A dosagem de beta-hCG foi de 700 mIU/ml e o ultrassom pélvico endovaginal não detectou a presença de saco gestacional intrauterino e nem massas anexiais. Assinale a alternativa que contém a próxima etapa indicada na conduta desta paciente:",
    "options": [
      "(A) Iniciar tratamento com metotrexato.",
      "(B) Realizar videolaparoscopia de urgência.",
      "(C) Repetir dosagem de beta-hCG em 48 horas.",
      "(D) Repetir ultrassonografia em 24 horas.",
      "(E) Cefoxitina 2 g IV a cada 6 h + Doxiciclina 100 mg VO a cada 12 h"
    ],
    "correctAnswer": 2,
    "explanation": "Gestação de localização desconhecida: beta-hCG de 700 mUI/mL, abaixo da zona discriminatória (1.500–3.500), sem saco intrauterino nem massa anexial, paciente estável. A conduta é repetir o beta-hCG em 48 horas: aumento ≥ 35–50% sugere gestação tópica evolutiva; queda sugere abortamento; platô ou aumento insuficiente sugere ectópica.",
    "commentary": "Metotrexato (A): exige diagnóstico de ectópica ou gestação inviável de local desconhecido confirmada pela evolução do hCG.\n\nVideolaparoscopia de urgência (B): reservada a instabilidade hemodinâmica ou massa anexial com sinais de rotura.\n\nUSG em 24 horas (D): em 24 h não haverá mudança útil; a ultrassonografia se repete quando o hCG ultrapassar a zona discriminatória.\n\nEsquema para DIP (E): não há quadro infeccioso.",
    "reference": "FEBRASGO — Gravidez ectópica / ACOG — Tubal Ectopic Pregnancy (2018)",
    "tags": [
      "obstetrícia",
      "gravidez ectópica",
      "gestação de localização desconhecida",
      "beta-hCG"
    ]
  },
  {
    "id": "silvestre2026-72",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 25 anos na 10ª semana apresenta IgG e IgM positivas para toxoplasmose, com avidez da IgG alta. A melhor conduta nesse caso é:",
    "options": [
      "(A) Recomendar a interrupção da gravidez.",
      "(B) Realizar amniocentese com 16 semanas para fazer PCR do líquido amniótico.",
      "(C) Iniciar tratamento fetal com sulfadiazina e pirimetamina.",
      "(D) Orientar o casal que a infecção é passada.",
      "(E) Indicar espiramicina."
    ],
    "correctAnswer": 3,
    "explanation": "IgG e IgM positivas com avidez de IgG alta até 12–16 semanas de gestação indicam infecção adquirida há mais de 3–4 meses, ou seja, antes da concepção. Não há risco relevante de transmissão; basta orientar que a infecção é antiga.",
    "commentary": "Interromper a gravidez (A): sem indicação, e não é permitido no Brasil por esse motivo.\n\nAmniocentese com PCR (B): indicada em infecção aguda materna na gestação.\n\nSulfadiazina e pirimetamina (C): tratamento de infecção fetal confirmada.\n\nEspiramicina (E): usada na infecção materna aguda ou quando a avidez é baixa, para reduzir a transmissão.",
    "reference": "Ministério da Saúde — Protocolo de Toxoplasmose Gestacional e Congênita (2020) / FEBRASGO",
    "tags": [
      "obstetrícia",
      "toxoplasmose gestacional",
      "pré-natal",
      "teste de avidez"
    ]
  },
  {
    "id": "silvestre2026-73",
    "topography": "4.2",
    "topic": "Incontinência urinária",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 58 anos, G5P4nA1, sexualmente ativa, última menstruação aos 51 anos, sem doenças prévias, não faz uso de terapia hormonal. Paciente relata perda de urina aos esforços há três anos, com impacto na sua qualidade de vida. Sem outras queixas urinárias e com hábito intestinal regular. Ao exame clínico, apresenta prolapso de parede vaginal anterior estádio 1 pela classificação do POP-Q hipermobilidade uretral. Com relação ao tratamento indicado, assinale a alternativa ERRADA:",
    "options": [
      "(A) A colporrafia anterior é o procedimento cirúrgico de escolha caso se opte pelo tratamento cirúrgico.",
      "(B) As modificações do estilo de vida associado à terapia comportamental reduzem a incontinência urinária.",
      "(C) Os exercícios com a musculatura do assoalho pélvico devem ser oferecidos como primeira linha de tratamento.",
      "(D) Se não houver resposta ao tratamento conservador, deve-se oferecer tratamento cirúrgico.",
      "(E) A cirurgia de Sling-TOT é um procedimento cirúrgico que pode ser optado como tratamento."
    ],
    "correctAnswer": 0,
    "explanation": "A afirmativa errada é a A: na incontinência urinária de esforço com hipermobilidade uretral, a cirurgia de escolha é o sling de uretra média (TVT/TOT). A colporrafia anterior corrige prolapso, mas não é tratamento eficaz da incontinência de esforço.",
    "commentary": "Mudanças de estilo de vida e terapia comportamental (B): correta; perda de peso e controle de líquidos reduzem as perdas.\n\nExercícios do assoalho pélvico como primeira linha (C): correta.\n\nCirurgia se falhar o conservador (D): correta.\n\nSling TOT como opção (E): correta; é o procedimento de escolha.",
    "reference": "FEBRASGO — Incontinência urinária de esforço / NICE — Urinary incontinence and pelvic organ prolapse in women (2019)",
    "tags": [
      "uroginecologia",
      "incontinência urinária de esforço",
      "sling"
    ]
  },
  {
    "id": "silvestre2026-74",
    "topography": "5.1",
    "topic": "Mioma uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Nuligesta de 32 anos veio à consulta por desejar engravidar. Relatou apresentar ciclos menstruais regulares e usar regularmente anticoncepcional oral. Ao toque vaginal, o útero estava aumentado de volume (compatível com 12 semanas). A ultrassonografia pélvica transvaginal revelou 3 miomas no útero: um intramural de 2 cm de diâmetro, outro subseroso de 3 cm e o terceiro submucoso de 0,8 cm. A conduta mais adequada é:",
    "options": [
      "(A) Prescrever análogo do GnRH.",
      "(B) Liberar a paciente para gestar.",
      "(C) Realizar embolização da artéria uterina.",
      "(D) Realizar miomectomia histeroscópica.",
      "(E) Realizar miomectomia laparoscópica."
    ],
    "correctAnswer": 1,
    "explanation": "Miomas pequenos, assintomáticos (ciclos regulares), sem distorção relevante da cavidade: o intramural de 2 cm e o subseroso de 3 cm não afetam a fertilidade, e o submucoso de 0,8 cm é mínimo. Pode-se liberar a paciente para engravidar.",
    "commentary": "Análogo de GnRH (A): bloqueia a ovulação e só reduz temporariamente os miomas.\n\nEmbolização (C): não recomendada para quem deseja engravidar.\n\nMiomectomia histeroscópica (D): indicada para submucosos que distorcem a cavidade e causam sintomas ou infertilidade; um nódulo de 0,8 cm assintomático não exige cirurgia antes de tentar engravidar.\n\nMiomectomia laparoscópica (E): intramural e subseroso pequenos não justificam cirurgia.",
    "reference": "FEBRASGO — Miomatose uterina / ASRM — Fibroids and fertility (2017)",
    "tags": [
      "ginecologia",
      "miomatose uterina",
      "infertilidade"
    ]
  },
  {
    "id": "silvestre2026-75",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Qual das características a seguir não é típica do eczema areolar?",
    "options": [
      "(A) Prurido intenso",
      "(B) Ausência de resposta aos corticosteroides.",
      "(C) Bordos indefinidos",
      "(D) Descamação do complexo aréolo papila.",
      "(E) Bilateralidade."
    ],
    "correctAnswer": 1,
    "explanation": "O eczema areolar costuma ser bilateral, pruriginoso, com bordas mal definidas e descamação, e responde bem a corticoide tópico. A falta de resposta ao corticoide é justamente sinal de alerta para doença de Paget da mama, que deve ser biopsiada.",
    "commentary": "Prurido intenso (A), bordas indefinidas (C), descamação do complexo areolopapilar (D) e bilateralidade (E): são típicos do eczema. A doença de Paget é unilateral, começa na papila e tem bordas bem delimitadas.",
    "reference": "FEBRASGO — Doenças benignas da mama / Tratado de Mastologia da SBM",
    "tags": [
      "mastologia",
      "eczema areolar",
      "doença de Paget da mama"
    ]
  },
  {
    "id": "silvestre2026-76",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "A utilidade do índice de Bíshop é:",
    "options": [
      "(A) Fornecer uma predição de sucesso da indução do parto normal;",
      "(B) Dar uma previsão do peso fetal através de sinais clínicos;",
      "(C) Avaliar o grau de asfixia neonatal em recém-nascidos;",
      "(D) Calcular as chances de o feto ter uma aneuploidia;",
      "(E) Verificar o grau de sofrimento fetal agudo."
    ],
    "correctAnswer": 0,
    "explanation": "O índice de Bishop avalia o colo uterino (dilatação, apagamento, consistência, posição) e a altura da apresentação, e prevê o sucesso da indução do parto: escore ≥ 6–8 indica colo favorável; abaixo disso, há indicação de preparo cervical.",
    "commentary": "Estimativa do peso fetal (B): feita por ultrassonografia ou palpação (Johnson).\n\nAsfixia neonatal (C): avaliada pelo Apgar e gasometria do cordão.\n\nRisco de aneuploidia (D): rastreamento combinado do 1º trimestre.\n\nSofrimento fetal agudo (E): cardiotocografia e perfil biofísico.",
    "reference": "FEBRASGO — Indução do trabalho de parto / Rezende — Obstetrícia",
    "tags": [
      "obstetrícia",
      "índice de Bishop",
      "indução do parto"
    ]
  },
  {
    "id": "silvestre2026-77",
    "topography": "5.1",
    "topic": "Mioma uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 42 anos, multípara, com diagnóstico de mioma uterino submucoso de 5 cm. Relata sangramento mestrual abundante e anemia ferropriva (Hb: 8,5 g/dL). Deseja preservar a fertilidade. Qual é a melhor opção terapêutica para essa paciente?",
    "options": [
      "(A) Ablação endometrial",
      "(B) Tratamento hormonal com GnRH",
      "(C) Histerectomia total",
      "(D) Embolização de artérias uterinas",
      "(E) Miomectomia por histeroscopia"
    ],
    "correctAnswer": 4,
    "explanation": "Mioma submucoso sintomático (sangramento e anemia) em paciente que deseja preservar a fertilidade: a miomectomia histeroscópica é o tratamento de escolha. Com 5 cm, pode exigir mais de um tempo cirúrgico ou preparo com análogo de GnRH para reduzir o volume e corrigir a anemia.",
    "commentary": "Ablação endometrial (A): compromete a fertilidade.\n\nAnálogo de GnRH isolado (B): efeito transitório; serve como preparo, não como tratamento definitivo.\n\nHisterectomia (C): elimina a fertilidade.\n\nEmbolização (D): não recomendada para quem deseja gestar e pouco eficaz em submucoso.",
    "reference": "FEBRASGO — Miomatose uterina / AAGL — Practice Report: Hysteroscopic Myomectomy",
    "tags": [
      "ginecologia",
      "miomatose uterina",
      "histeroscopia",
      "sangramento uterino anormal"
    ]
  },
  {
    "id": "silvestre2026-78",
    "topography": "5.2",
    "topic": "Rotura prematura de membranas",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta, 24 anos, com 37 semanas gestacionais. Realizou pré-natal no posto de saúde sem intercorrências. Procura a maternidade por perda líquida vaginal há 2 horas, em episódio único. Nega febre, sangramento ou dores abdominais. Sinais vitais normais. Altura uterina: 34 cm. Atividade uterina ausente. Exame especular: conteúdo claro no fundo de saco em pequena quantidade. Testes auxiliares: pH de 7,5. Padrão microscópico de cristalização com ramificações secundárias. Índice de líquido amniótico: 2 cm. Toque vaginal: colo dilatado 2 cm, variedade de posição sacrotransversa esquerda, apresentação alta e móvel. Cardiotocografia: feto ativo e reativo. Qual é a melhor orientação para esta paciente?",
    "options": [
      "(A) Internação para indução do trabalho de parto.",
      "(B) Alta hospitalar e aguardar início espontâneo do trabalho de parto.",
      "(C) Internação para interrupção da gestação por via cesariana.",
      "(D) Internação para versão cefálica externa e conduta expectante.",
      "(E) Internação, corticóide e cardiotocografia diária até início espontâneo do trabalho de parto"
    ],
    "correctAnswer": 2,
    "explanation": "Rotura prematura de membranas confirmada (pH alcalino e cristalização arboriforme), gestação a termo e oligoâmnio, com feto em apresentação pélvica (posição sacrotransversa), alta e móvel em primigesta: a gestação deve ser resolvida, e a via indicada é a cesárea pela apresentação pélvica em primigesta.",
    "commentary": "Indução do trabalho de parto (A): apresentação pélvica em primigesta com colo pouco favorável não é boa candidata à via vaginal.\n\nAlta para aguardar trabalho de parto (B): na RPM a termo há risco infeccioso; não se dá alta.\n\nVersão cefálica externa (D): contraindicada com bolsa rota e oligoâmnio.\n\nCorticoide e conduta expectante (E): o corticoide não está indicado a termo e a expectativa prolongada aumenta o risco de infecção.",
    "reference": "FEBRASGO — Rotura prematura de membranas / Apresentação pélvica",
    "tags": [
      "obstetrícia",
      "rotura prematura de membranas",
      "apresentação pélvica",
      "via de parto"
    ]
  },
  {
    "id": "silvestre2026-79",
    "topography": "5.1",
    "topic": "Síndrome dos ovários policísticos",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 30 anos, portadora de Síndrome dos Ovários Policísticos (SOP), deseja engravidar. Está em uso de Anticoncepcional Combinado (ACO) e espironolactona. Quanto às recomendações pré gestacionais apropriadas a essa paciente, assinale a alternativa correta:",
    "options": [
      "(A) A paciente não deve engravidar, pois tem alto risco de complicações gestacionais.",
      "(B) Deve-se suspender o ACO, manter espironolactona e iniciar ácido fólico, apenas.",
      "(C) Deve-se suspender o ACO, manter a espironolactona, iniciar ácido fólico e realizar GTT.",
      "(D) Deve-se suspender o ACO e a espironolactona, iniciar ácido fólico e realizar GTT.",
      "(E) Deve-se suspender o ACO, manter a espironolactona até a confirmação da gestação e só iniciar ácido fólico após essa confirmação."
    ],
    "correctAnswer": 3,
    "explanation": "Mulher com SOP que deseja engravidar: suspender o anticoncepcional e a espironolactona (antiandrogênico com risco de feminização de feto masculino), iniciar ácido fólico pelo menos 1–3 meses antes da concepção e rastrear intolerância à glicose (TOTG), pela alta prevalência de resistência insulínica.",
    "commentary": "Não deve engravidar (A): a SOP aumenta riscos, mas não contraindica a gestação.\n\nManter espironolactona (B, C e E): é potencialmente teratogênica (efeito antiandrogênico) e deve ser suspensa antes da tentativa de gestação.\n\nÁcido fólico só após confirmar a gestação (E): a prevenção de defeitos do tubo neural exige início pré-concepcional.",
    "reference": "International Evidence-based Guideline for PCOS (2023) / FEBRASGO",
    "tags": [
      "ginecologia",
      "síndrome dos ovários policísticos",
      "pré-concepção",
      "ácido fólico"
    ]
  },
  {
    "id": "silvestre2026-80",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primípara, 20 anos, 36 semanas de gestação, procurou atendimento em emergência de maternidade terciária com queixa de cefaléia occipital, epigastralgia, náuseas, escotomas e turvação visual. Ao exame, apresenta pressão arterial de 160 x 100 mmHg, pulso 90 bpm, ausculta cardiopulmonar sem alterações, dinâmica uterina ausente e batimentos cardiofetais = 140 bpm. Cardiotocografia Categoria 1. Traços de proteína na avaliação da urina por fita. Hematócrito, Hemoglobina, Plaquetas, Creatinina, Bilirrubinas Totais, Transaminase oxalacética e Desidrogenase Láctica dentro dos níveis da normalidade. Diante deste quadro clínico, qual a melhor conduta?",
    "options": [
      "(A) Indicar cesárea para resolução imediata da gestação.",
      "(B) Internação, cardiotocografia seriada e aguardar início espontâneo do parto",
      "(C) Iniciar corticoide e indicar a resolução da gestação com 37 semanas.",
      "(D) Prescrever analgésico e metildopa. Aguardar a resolução da gestação a termo.",
      "(E) Iniciar sulfato de magnésio e indicar a resolução da gestação."
    ],
    "correctAnswer": 4,
    "explanation": "Gestante de 36 semanas com PA 160 x 100 mmHg e sinais de iminência de eclâmpsia (cefaleia occipital, epigastralgia, escotomas, turvação visual): pré-eclâmpsia com sinais de gravidade. A conduta é sulfato de magnésio para prevenir convulsão, anti-hipertensivo de ação rápida se PA ≥ 160 x 110 e resolução da gestação após estabilização (a partir de 34 semanas não se adia o parto). A via é obstétrica, não necessariamente cesárea.",
    "commentary": "Cesárea imediata (A): primeiro estabiliza-se com sulfato de magnésio; a via de parto segue a indicação obstétrica.\n\nAguardar trabalho de parto espontâneo (B) ou o termo (D): com sinais de gravidade após 34 semanas o parto não deve ser adiado; metildopa não é tratamento de urgência.\n\nCorticoide e parto com 37 semanas (C): o corticoide não é indicado após 34 semanas e a espera é inadequada.",
    "reference": "FEBRASGO — Pré-eclâmpsia (2023) / Ministério da Saúde — Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "obstetrícia",
      "pré-eclâmpsia",
      "iminência de eclâmpsia",
      "sulfato de magnésio"
    ]
  },
  {
    "id": "silvestre2026-81",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Tradicionalmente, as estatísticas de mortalidade segundo causas de morte são produzidas atribuindo-se ao óbito uma só causa, chamada causa básica. No Atestado de Óbito esta causa básica é descrita em qual linha do campo n°49 - Causas da Morte?",
    "options": [
      "(A) Na primeira linha da Parte I.",
      "(B) Na última linha da Parte II.",
      "(C) Na primeira linha da Parte II.",
      "(D) Na última linha da Parte I.",
      "(E) Na primeira linha da Parte III."
    ],
    "correctAnswer": 3,
    "explanation": "Na Declaração de Óbito, a Parte I traz a sequência de causas que levaram à morte, de baixo para cima: na primeira linha (a) a causa terminal e na última linha preenchida a causa básica, que deu início à cadeia de eventos. A Parte II registra condições contribuintes que não fazem parte da cadeia.",
    "commentary": "Primeira linha da Parte I (A): é a causa imediata/terminal.\n\nÚltima (B) ou primeira (C) linha da Parte II: a Parte II traz outras condições significativas, não a causa básica.\n\nParte III (E): não existe no campo de causas da morte.",
    "reference": "Ministério da Saúde — Declaração de Óbito: manual de instruções para preenchimento (2022)",
    "tags": [
      "saúde coletiva",
      "declaração de óbito",
      "causa básica",
      "estatísticas vitais"
    ]
  },
  {
    "id": "silvestre2026-82",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "A vigilância epidemiológica é uma atividade normatizada pelo Ministério da Saúde, que visa ao controle de algumas doenças prioritárias. Sua tarefa consiste essencialmente em:",
    "options": [
      "(A) Programar e realizar campanhas de imunização e reunir registros sobre as mesmas.",
      "(B) Reunir informações sobre doenças, processá-las e interpretá-las.",
      "(C) Pesquisar casos de doenças transmissíveis, isolá-las em hospital apropriado e estabelecer o tratamento.",
      "(D) Realizar campanhas de publicidade para educação em saúde, detectar casos de notificação compulsória e processá-los.",
      "(E) Realizar atendimento primário em saúde, detectar casos de notificação compulsória e de vigilância sanitária."
    ],
    "correctAnswer": 1,
    "explanation": "Pela Lei 8.080/90, a vigilância epidemiológica é o conjunto de ações que proporciona conhecimento, detecção e prevenção de mudanças nos fatores determinantes da saúde, para recomendar medidas de controle. Em essência: coletar, processar, analisar e interpretar informações sobre doenças e agravos, gerando informação para ação.",
    "commentary": "Campanhas de imunização (A), isolamento e tratamento (C), publicidade em saúde (D) e atendimento primário (E): são ações de assistência, educação ou outros setores; a vigilância pode recomendar essas medidas, mas sua tarefa central é a informação para ação.",
    "reference": "Lei 8.080/1990 / Ministério da Saúde — Guia de Vigilância em Saúde (2024)",
    "tags": [
      "saúde coletiva",
      "vigilância epidemiológica",
      "SUS"
    ]
  },
  {
    "id": "silvestre2026-83",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Saúde Coletiva",
    "text": "Homem, 47a, assalariado com carteira de trabalho. Procura atendimento médico em Unidade Básica de Saúde por dor no ombro direito há um ano, com piora há seis meses. História ocupacional: operador industrial há 20 anos, seu trabalho consiste em retirar 1200 peças (de 2 a 8 Kg) por turno, de um carrinho abaixo da cintura e colocá-las em uma máquina brunidora acima dos ombros. Exame físico: arco doloroso de Simmonds positivo a 90°; teste de Jobe positivo à direita. PARA A ABERTURA DE CAT VOCÊ DEVE:",
    "options": [
      "(A) Encaminhar para o Centro de Referência de Saúde do trabalhador.",
      "(B) Encaminhar ao INSS.",
      "(C) Emitir relatório médico para a empresa.",
      "(D) Solicitar ultrassonografia de ombro direito.",
      "(E) Iniciar anti-inflamatórios e realizar tomografia para confirmar diagnóstico."
    ],
    "correctAnswer": 2,
    "explanation": "Trabalhador com tendinopatia de manguito rotador (Jobe e arco doloroso positivos) relacionada a movimentos repetitivos acima dos ombros: doença ocupacional (LER/DORT). Para a abertura da CAT pela empresa, o médico assistente fornece o relatório/atestado com o diagnóstico e a suspeita de nexo com o trabalho.",
    "commentary": "Encaminhar ao CEREST (A): o CEREST apoia casos complexos e a vigilância, mas não é etapa obrigatória para a CAT.\n\nEncaminhar ao INSS (B): o INSS recebe a CAT e faz a perícia; não emite a comunicação.\n\nUltrassonografia (D) ou tomografia (E): a suspeita clínica de doença relacionada ao trabalho já obriga a CAT; não é preciso confirmar com imagem.\n\nObservação: a CAT pode ser emitida também pelo próprio trabalhador, pelo sindicato, pelo médico assistente ou por qualquer autoridade pública, se a empresa não o fizer (Lei 8.213/91, art. 22).",
    "reference": "Lei 8.213/1991 (art. 22) / Ministério da Saúde — Doenças Relacionadas ao Trabalho: Manual de Procedimentos",
    "tags": [
      "saúde do trabalhador",
      "CAT",
      "LER/DORT",
      "doença ocupacional"
    ]
  },
  {
    "id": "silvestre2026-84",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Saúde Coletiva",
    "text": "A doença ocupacional relacionado ao mesotelioma é:",
    "options": [
      "(A) A Silicose",
      "(B) A Beriliose",
      "(C) O Saturnismo",
      "(D) O Hidrargirismo",
      "(E) A Asbestose"
    ],
    "correctAnswer": 4,
    "explanation": "O mesotelioma de pleura (e de peritônio) está fortemente associado à exposição ao asbesto (amianto), a mesma exposição que causa a asbestose. O mesotelioma pode surgir décadas depois, mesmo com exposição pequena.",
    "commentary": "Silicose (A): sílica; associa-se a tuberculose e câncer de pulmão, não a mesotelioma.\n\nBeriliose (B): doença granulomatosa pelo berílio.\n\nSaturnismo (C): intoxicação por chumbo.\n\nHidrargirismo (D): intoxicação por mercúrio.",
    "reference": "Ministério da Saúde — Doenças Relacionadas ao Trabalho: Manual de Procedimentos / INCA — Ambiente, trabalho e câncer",
    "tags": [
      "saúde do trabalhador",
      "mesotelioma",
      "asbesto",
      "pneumoconioses"
    ]
  },
  {
    "id": "silvestre2026-85",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Homem, 62 anos, morador da cidade de São Gonçalo, obeso, diabético e hipertenso compareceu à unidade básica de saúde para rastreio do câncer de próstata e para imunização e atualização do cartão de vacina. Tais procedimentos correspondem, respectivamente, a qual nível de prevenção?",
    "options": [
      "(A) Primária - primária.",
      "(B) Primária - secundária.",
      "(C) Secundária - terciária.",
      "(D) Terciária - secundária.",
      "(E) Secundária - primária"
    ],
    "correctAnswer": 4,
    "explanation": "Rastreamento é detecção precoce de doença já existente em fase assintomática: prevenção secundária. Vacinação impede que a doença ocorra: prevenção primária (proteção específica).",
    "commentary": "Primária-primária (A) e primária-secundária (B): o rastreamento não é primário.\n\nSecundária-terciária (C) e terciária-secundária (D): a terciária é reabilitação e redução de sequelas; a vacina é primária.",
    "reference": "Leavell & Clark — Níveis de prevenção / Rouquayrol — Epidemiologia & Saúde",
    "tags": [
      "saúde coletiva",
      "níveis de prevenção",
      "rastreamento",
      "vacinação"
    ]
  },
  {
    "id": "silvestre2026-86",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "O Conselho de Saúde é órgão colegiado, deliberativo e permanente do Sistema Único de Saúde (SUS) em cada esfera de governo. Sua composição, organização e competência são fixadas pela Lei N° 8.142/90. Qual das alternativas abaixo representa atribuição deste Conselho?",
    "options": [
      "(A) Formular princípios e diretrizes da política de saúde, de sua esfera correspondente de governo.",
      "(B) Formular e propor estratégias, assim como controlar a execução das políticas de saúde, inclusive nos seus aspectos econômicos e financeiros.",
      "(C) Executar ações que visem implantar a política de saúde na sua esfera de atuação.",
      "(D) Decidir a alocação dos recursos financeiros, de acordo com as prioridades definidas em suas reuniões ordinárias.",
      "(E) Formular investigações sobre conselhos de medicina e enfermagens em seus respectivos estados."
    ],
    "correctAnswer": 1,
    "explanation": "Pela Lei 8.142/90, o Conselho de Saúde atua na formulação de estratégias e no controle da execução da política de saúde na instância correspondente, inclusive nos aspectos econômicos e financeiros; suas decisões são homologadas pelo chefe do poder legalmente constituído.",
    "commentary": "Formular princípios e diretrizes (A): propor diretrizes é papel da Conferência de Saúde; os princípios do SUS estão na Constituição e na Lei 8.080.\n\nExecutar ações (C): execução é função do gestor.\n\nDecidir sozinho a alocação dos recursos (D): o conselho delibera e fiscaliza, mas a gestão orçamentária é do gestor, e as decisões dependem de homologação.\n\nInvestigar conselhos profissionais (E): não é atribuição do Conselho de Saúde.",
    "reference": "Lei 8.142/1990 / Resolução CNS 453/2012",
    "tags": [
      "saúde coletiva",
      "conselhos de saúde",
      "controle social",
      "SUS"
    ]
  },
  {
    "id": "silvestre2026-87",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Desde a implantação do Sistema Único de Saúde (SUS) no Brasil, foram criados Conselhos de Saúde e realizadas diversas Conferências de Saúde, ampliando o controle social sobre as políticas de saúde no país. Sobre essa participação popular no SUS e prevista em lei, assinale a alternativa CORRETA.",
    "options": [
      "(A) As Conferências de Saúde são momentos importantes para a discussão, análise e apontamentos para políticas públicas, mas não são deliberativas e, sim, consultivas.",
      "(B) Os Conselhos de Saúde existem em todos os níveis de governo e é opção dos gestores criá-los, não havendo qualquer consequência caso eles não existam.",
      "(C) Os Conselhos de Saúde têm o poder de sugerir ações concretas para o gestor, mas não têm papel de fiscalização.",
      "(D) As Conferências de Saúde não existiam antes do SUS, sendo a primeira realizada em 1990, em Brasília.",
      "(E) Ainda que se preveja a participação popular no SUS, não há atualmente mecanismos que permitam a participação de profissionais de saúde nas Conferências e nos Conselhos de Saúde."
    ],
    "correctAnswer": 0,
    "explanation": "Pela Lei 8.142/90, as Conferências de Saúde se reúnem a cada quatro anos para avaliar a situação de saúde e propor diretrizes para a formulação da política; não têm o caráter permanente e deliberativo atribuído aos Conselhos. Por isso a banca as classificou como consultivas/propositivas.",
    "commentary": "Criação opcional dos Conselhos (B): a existência de conselho é requisito para receber recursos do Fundo Nacional de Saúde (Lei 8.142, art. 4º).\n\nConselhos sem papel de fiscalização (C): controlar a execução da política é atribuição central dos conselhos.\n\nConferências criadas em 1990 (D): a 1ª Conferência Nacional de Saúde foi em 1941; a 8ª, em 1986, embasou a criação do SUS.\n\nSem participação de profissionais (E): conselhos e conferências têm 50% de usuários, 25% de trabalhadores e 25% de gestores/prestadores.",
    "reference": "Lei 8.142/1990 / Resolução CNS 453/2012",
    "tags": [
      "saúde coletiva",
      "conferências de saúde",
      "controle social",
      "SUS"
    ]
  },
  {
    "id": "silvestre2026-88",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "De acordo com o Decreto 7.508 de 2011, o espaço geográfico contínuo constituído por agrupamentos de municípios limítrofes, delimitado a partir de identidades culturais, econômicas e sociais e de redes de comunicação e infraestrutura de transportes compartilhados, com a finalidade de integrar a organização, o planejamento e a execução de ações e serviços de saúde\" refere-se à(ao):",
    "options": [
      "(A) Contrato organizativo da ação pública da saúde.",
      "(B) Mapa da saúde.",
      "(C) Região de saúde.",
      "(D) Rede de atenção à saúde.",
      "(E) Área crítica de saúde."
    ],
    "correctAnswer": 2,
    "explanation": "O Decreto 7.508/2011 define Região de Saúde como o espaço geográfico contínuo formado por municípios limítrofes, delimitado por identidades culturais, econômicas e sociais e por redes de comunicação e transporte compartilhadas, para integrar organização, planejamento e execução das ações de saúde.",
    "commentary": "Contrato Organizativo da Ação Pública (A): acordo entre entes federativos para organizar a rede numa região.\n\nMapa da Saúde (B): descrição geográfica da distribuição de recursos e serviços.\n\nRede de Atenção à Saúde (D): conjunto de ações e serviços articulados em níveis de complexidade crescente.\n\nÁrea crítica de saúde (E): termo não definido no decreto.",
    "reference": "Decreto 7.508/2011",
    "tags": [
      "saúde coletiva",
      "decreto 7.508",
      "regionalização",
      "SUS"
    ]
  },
  {
    "id": "silvestre2026-89",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Considere as assertivas a seguir sobre as Conferências de Saúde do sistema único, em cada esfera de governo:\n\nI - Avaliam a situação de saúde;\nII- Propõem diretrizes para a formulação da política de saúde\nIII- Possuem caráter permanente e deliberativo.\n\nQuais delas estão de acordo com a legislação vigente?",
    "options": [
      "(A) Apenas I.",
      "(B) Apenas II.",
      "(C) Apenas III.",
      "(D) Apenas I e II.",
      "(E) I, II e III."
    ],
    "correctAnswer": 3,
    "explanation": "Segundo a Lei 8.142/90, a Conferência de Saúde avalia a situação de saúde (I) e propõe diretrizes para a formulação da política (II). Caráter permanente e deliberativo (III) é do Conselho de Saúde, não da Conferência.",
    "commentary": "Apenas I (A) ou apenas II (B): ambas estão corretas.\n\nApenas III (C) e I, II e III (E): a III descreve o Conselho; a Conferência se reúne a cada quatro anos.",
    "reference": "Lei 8.142/1990",
    "tags": [
      "saúde coletiva",
      "conferências de saúde",
      "controle social"
    ]
  },
  {
    "id": "silvestre2026-90",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Lei que dispõe sobre a participação da comunidade na gestão do Sistema Único de Saúde (SUS) e sobre as transferências intergovernamentais de recursos financeiros na área da saúde e dá outras providências.",
    "options": [
      "(A) 8.080/90.",
      "(B) 8.069/90.",
      "(C) 8.142/90.",
      "(D) 7.508/11.",
      "(E) 8.170/92."
    ],
    "correctAnswer": 2,
    "explanation": "A Lei 8.142/1990 dispõe sobre a participação da comunidade na gestão do SUS (Conferências e Conselhos) e sobre as transferências intergovernamentais de recursos financeiros.",
    "commentary": "Lei 8.080/90 (A): Lei Orgânica da Saúde — organização e funcionamento do SUS.\n\nLei 8.069/90 (B): Estatuto da Criança e do Adolescente.\n\nDecreto 7.508/11 (D): regulamenta a Lei 8.080 (regiões de saúde, COAP).\n\nLei 8.170/92 (E): não trata do SUS.",
    "reference": "Lei 8.142/1990",
    "tags": [
      "saúde coletiva",
      "legislação do SUS",
      "lei 8.142"
    ]
  },
  {
    "id": "silvestre2026-91",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Um estudo de coorte investigou uma possível associação entre tabagismo na gestação e baixo peso ao nascer. Foram seguidas 1.000 gestantes tabagistas e 1.000 gestantes não tabagistas. A pesagem do recém nascido evidenciou baixo peso em 100 filhos de mães fumantes e 10 filhos de não fumantes. O risco relativo nesta coorte foi de:",
    "options": [
      "(A) 5.",
      "(B) 10.",
      "(C) 15.",
      "(D) 20.",
      "(E) 2."
    ],
    "correctAnswer": 1,
    "explanation": "Risco relativo = incidência nos expostos ÷ incidência nos não expostos = (100/1.000) ÷ (10/1.000) = 0,10 ÷ 0,01 = 10. Filhos de fumantes tiveram risco de baixo peso 10 vezes maior.",
    "commentary": "5 (A), 15 (C), 20 (D) e 2 (E): não correspondem à razão entre as incidências (10% ÷ 1%).",
    "reference": "Rouquayrol — Epidemiologia & Saúde / Medronho — Epidemiologia",
    "tags": [
      "epidemiologia",
      "risco relativo",
      "estudo de coorte",
      "medidas de associação"
    ]
  },
  {
    "id": "silvestre2026-92",
    "topography": "15",
    "topic": "Bioestatística",
    "module": "Saúde Coletiva",
    "text": "Medidas de tendência central são muito utilizadas e estudos epidemiológicos visam identificar um valor representativo em torno do qual se agrupam os valores observados em uma amostra. Nesse âmbito, a medida que NÃO sofre interferência de valores extremos é:",
    "options": [
      "(A) A média.",
      "(B) A mediana.",
      "(C) O desvio-padrão.",
      "(D) O coeficiente de variação.",
      "(E) Moda"
    ],
    "correctAnswer": 1,
    "explanation": "A mediana é o valor central da série ordenada; depende só da posição dos dados, por isso não se altera com valores extremos (outliers). É a medida preferida em distribuições assimétricas.",
    "commentary": "Média (A): é a mais influenciada por valores extremos.\n\nDesvio-padrão (C) e coeficiente de variação (D): são medidas de dispersão, não de tendência central, e também são afetados por outliers.\n\nModa (E): é o valor mais frequente e, a rigor, também não sofre interferência de valores extremos isolados. A resposta clássica de prova é a mediana, mas a moda é defensável — por isso aparece como discutível.",
    "reference": "Medronho — Epidemiologia / Vieira — Introdução à Bioestatística",
    "tags": [
      "bioestatística",
      "medidas de tendência central",
      "mediana"
    ],
    "disputed": [
      4
    ]
  },
  {
    "id": "silvestre2026-93",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Assinale a alternativa que contém uma vantagem do estudo de coorte.",
    "options": [
      "(A) Permite estabelecer taxa de incidência de uma doença em uma determinada população.",
      "(B) É de fácil execução.",
      "(C) Pode avaliar a relação entre a doença e exposição a muitos fatores.",
      "(D) Pode ser desenvolvido com baixo custo.",
      "(E) E indicado para casos de doenças raras."
    ],
    "correctAnswer": 0,
    "explanation": "A coorte acompanha expostos e não expostos ao longo do tempo até o desfecho, o que permite calcular incidência e risco relativo e estabelecer a sequência temporal entre exposição e doença.",
    "commentary": "Fácil execução (B) e baixo custo (D): coortes são longas, caras e sujeitas a perdas de seguimento.\n\nVários fatores de exposição (C): vantagem do caso-controle; a coorte avalia vários desfechos de uma exposição.\n\nDoenças raras (E): o caso-controle é o desenho indicado.",
    "reference": "Medronho — Epidemiologia / Fletcher — Epidemiologia Clínica",
    "tags": [
      "epidemiologia",
      "estudo de coorte",
      "desenhos de estudo",
      "incidência"
    ]
  },
  {
    "id": "silvestre2026-94",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Qual é o valor do NNT (Número Necessário para Tratar) para um estudo que apresenta uma Redução Absoluta do Risco = 0,30?",
    "options": [
      "(A) 0,3.",
      "(B) 3,33.",
      "(C) 1,43.",
      "(D) 2,33.",
      "(E) 1,3."
    ],
    "correctAnswer": 1,
    "explanation": "NNT = 1 ÷ redução absoluta do risco = 1 ÷ 0,30 ≈ 3,33. Na prática arredonda-se para cima: é preciso tratar 4 pacientes para evitar um desfecho.",
    "commentary": "0,3 (A): é a própria RAR.\n\n1,43 (C), 2,33 (D) e 1,3 (E): resultados de contas incorretas (por exemplo, 1 ÷ 0,7 = 1,43).",
    "reference": "Fletcher — Epidemiologia Clínica / Medronho — Epidemiologia",
    "tags": [
      "epidemiologia",
      "NNT",
      "redução absoluta do risco",
      "medicina baseada em evidências"
    ]
  },
  {
    "id": "silvestre2026-95",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Foi realizado um estudo que consistiu na revisão de histórias clínicas de 240 pacientes com diagnóstico de meningite bacteriana aguda, admitidos em hospital terciário. A taxa de letalidade foi de 20%. Após a análise multivariada, concluiu-se que rebaixamento do nível de consciência foi a única variável associada ao óbito durante a internação. O desenho do estudo é:",
    "options": [
      "(A) Ensaio clínico randomizado.",
      "(B) Série de casos.",
      "(C) Caso-controle.",
      "(D) Coorte prospectivo.",
      "(E) Ecológico."
    ],
    "correctAnswer": 1,
    "explanation": "Estudo que descreve um grupo de pacientes com a mesma doença (240 casos de meningite), a partir de prontuários, sem grupo de comparação sem a doença: a banca classificou como série de casos.",
    "commentary": "Ensaio clínico randomizado (A): exige intervenção alocada pelo pesquisador.\n\nCaso-controle (C): compararia doentes com não doentes.\n\nCoorte prospectiva (D): seguiria os pacientes a partir de agora; aqui os dados são de prontuários antigos.\n\nEcológico (E): a unidade de análise seria a população, não o indivíduo.\n\nObservação: como houve análise multivariada de fatores associados ao óbito dentro do grupo, alguns autores classificariam como coorte retrospectiva (histórica); o gabarito ficou com série de casos.",
    "reference": "Medronho — Epidemiologia / Fletcher — Epidemiologia Clínica",
    "tags": [
      "epidemiologia",
      "desenhos de estudo",
      "série de casos"
    ]
  },
  {
    "id": "silvestre2026-96",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Qual das alternativas abaixo descreve melhor a hierarquia das evidências, considerando a sequência do menor para o maior nível de evidência?",
    "options": [
      "(A) Opinião dos especialistas → relatos de casos → série de casos → estudos de corte transversal → estudos de caso-controle → estudo de coorte → estudo clínico aleatório → estudo clínico randomizado → metanálise.",
      "(B) Opinião dos especialistas → relatos de casos → série de casos → estudos de corte transversal → estudo de coorte → estudos de caso-controle → estudo clínico randomizado→ estudo clínico aleatório → metanálise.",
      "(C) Opinião dos especialistas → relatos de casos → série de casos → estudo de coorte → estudos de corte transversal → estudos de caso-controle → estudo clínico aleatório →estudo clínico randomizado → metanálise.",
      "(D) Opinião dos especialistas → relatos de casos → série de casos → estudos de corte transversal → estudos de caso-controle → estudo de coorte → estudo clínico randomizado→ estudo clínico aleatório → metanálise.",
      "(E) Opinião dos especialistas → relatos de casos → série de casos → estudos de corte transversal → estudo de coorte → estudos de caso-controle → estudo clínico aleatório estudo clínico randomizado → metanálise."
    ],
    "correctAnswer": 0,
    "explanation": "A banca adotou a sequência opinião de especialista → relato de caso → série de casos → transversal → caso-controle → coorte → ensaios clínicos → metanálise (de ensaios randomizados), da menor para a maior força de evidência.",
    "commentary": "Coorte antes do caso-controle (B, C e E): invertem a ordem; a coorte tem nível de evidência maior por estabelecer temporalidade e incidência.\n\nAlternativa D: tem exatamente a mesma ordem da A, só trocando \"estudo clínico aleatório\" e \"estudo clínico randomizado\", que são a mesma coisa — por isso é aceita também.",
    "reference": "Oxford Centre for Evidence-Based Medicine — Levels of Evidence / Ministério da Saúde — Diretrizes metodológicas",
    "tags": [
      "epidemiologia",
      "medicina baseada em evidências",
      "níveis de evidência"
    ],
    "alert": "Atenção: as alternativas A e D só diferem na ordem entre \"estudo clínico aleatório\" e \"estudo clínico randomizado\", que são sinônimos. A banca marcou A. Neste simulado, a alternativa D também é aceita como correta.",
    "alsoAccepted": [
      3
    ]
  },
  {
    "id": "silvestre2026-97",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "O indicador que expressa a razão entre nascidos vivos e população é:",
    "options": [
      "(A) Coeficiente de natalidade geral.",
      "(B) Coeficiente geral de fecundidade.",
      "(C) Coeficiente de maternidade.",
      "(D) Coeficiente específico de fecundidade.",
      "(E) Percentual de nascidos vivos."
    ],
    "correctAnswer": 0,
    "explanation": "O coeficiente (taxa) de natalidade geral é o número de nascidos vivos em um período dividido pela população total no meio do período, geralmente por 1.000 habitantes.",
    "commentary": "Fecundidade geral (B): nascidos vivos ÷ mulheres de 15 a 49 anos.\n\nCoeficiente de maternidade (C): não é indicador padronizado.\n\nFecundidade específica (D): nascidos vivos de mães de uma faixa etária ÷ mulheres dessa faixa.\n\nPercentual de nascidos vivos (E): não é indicador demográfico definido.",
    "reference": "RIPSA — Indicadores Básicos para a Saúde no Brasil (2008)",
    "tags": [
      "saúde coletiva",
      "indicadores demográficos",
      "natalidade"
    ]
  },
  {
    "id": "silvestre2026-98",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "O índice de envelhecimento populacional é calculado pela razão entre o:",
    "options": [
      "(A) Número de habitantes com idade ≥ 60 anos e o número de habitantes de 0 a 14 anos, multiplicado por 100",
      "(B) Número de habitantes com idade ≥ 65 anos e o número de habitantes de 0 a 20 anos, multiplicado por 100.",
      "(C) Número de habitantes com idade ≥ 65 anos e o número de habitantes de 0 a 14 anos, multiplicado por 100.",
      "(D) Número de habitantes com idade ≥ 60 anos e o número de habitantes de 0 a 20 anos, multiplicado por 100.",
      "(E) Número de habitantes com idade ≥ 70 anos e o número de habitantes de 0 a 14 anos, multiplicado por 100."
    ],
    "correctAnswer": 0,
    "explanation": "Pela RIPSA, o índice de envelhecimento é o número de pessoas com 60 anos ou mais para cada 100 pessoas com menos de 15 anos (0 a 14 anos).",
    "commentary": "≥ 65 sobre 0–20 (B), ≥ 60 sobre 0–20 (D) e ≥ 70 sobre 0–14 (E): faixas etárias incorretas.\n\n≥ 65 sobre 0–14 (C): é usado por alguns organismos internacionais, mas o indicador brasileiro (RIPSA) adota 60 anos, conforme o Estatuto da Pessoa Idosa.",
    "reference": "RIPSA — Indicadores Básicos para a Saúde no Brasil (2008)",
    "tags": [
      "saúde coletiva",
      "indicadores demográficos",
      "envelhecimento populacional"
    ]
  },
  {
    "id": "silvestre2026-99",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Dentre os grandes grupos de causas de mortalidade, o que responde pelo maior número de anos potenciais de vida perdidos é o seguinte:",
    "options": [
      "(A) Neoplasias.",
      "(B) Doenças infecciosas e parasitárias.",
      "(C) Causas externas.",
      "(D) Doenças cardiovasculares.",
      "(E) Doenças crônicas não infecciosas."
    ],
    "correctAnswer": 2,
    "explanation": "Anos potenciais de vida perdidos dão mais peso às mortes precoces. As causas externas (homicídios, acidentes de trânsito, suicídios) atingem sobretudo jovens e por isso lideram os APVP no Brasil, mesmo não sendo a principal causa de óbito em números absolutos.",
    "commentary": "Neoplasias (A) e doenças cardiovasculares (D): matam mais em números absolutos, mas em idades mais avançadas.\n\nDoenças infecciosas e parasitárias (B): perderam importância com a transição epidemiológica.\n\nDoenças crônicas não infecciosas (E): grupo amplo e concentrado em idosos.",
    "reference": "Ministério da Saúde — Saúde Brasil / Medronho — Epidemiologia",
    "tags": [
      "saúde coletiva",
      "anos potenciais de vida perdidos",
      "causas externas",
      "mortalidade"
    ]
  },
  {
    "id": "silvestre2026-100",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Um estudo, aliando o nível de saúde de uma população, escolheu cinco grupos etários para estudar a mortalidade proporcional (os óbitos infantis; pré-escolares; escolares e adolescentes; adultos jovens; adultos de meia-idade e velhos) e criar a Curva de Nelson Moraes para o período estudado. Obteve como resultado uma curva em forma de \"Jota\" invertido, o que indica um nível sanitário:",
    "options": [
      "(A) Elevado.",
      "(B) Bom.",
      "(C) Regular.",
      "(D) Baixo.",
      "(E) Muito baixo."
    ],
    "correctAnswer": 3,
    "explanation": "Na curva de mortalidade proporcional de Nelson de Moraes, tipo I (muito baixo) tem forma de N invertido; tipo II (baixo), de L ou J invertido, com mortalidade infantil alta; tipo III (regular), de U ou V; tipo IV (elevado), de J, com óbitos concentrados nos idosos.",
    "commentary": "Elevado (A): curva em J.\n\nBom (B): não é categoria da classificação.\n\nRegular (C): curva em U/V.\n\nMuito baixo (E): curva em N invertido.",
    "reference": "Rouquayrol — Epidemiologia & Saúde / Medronho — Epidemiologia",
    "tags": [
      "saúde coletiva",
      "curva de Nelson de Moraes",
      "mortalidade proporcional",
      "indicadores de saúde"
    ]
  }
];
