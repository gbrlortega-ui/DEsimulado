import { Question } from '../types';

// OPTY 2027 — prova de residência médica (DF). 100 questões, 4 alternativas (3 anuladas: 49, 58, 85).
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
export const OPTY_2027_QUESTIONS: Question[] = [
  {
    "id": "opty2027-1",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Clínica Médica",
    "text": "A classificação da pressão arterial orienta o diagnóstico e o manejo da hipertensão no adulto, com faixas definidas de pressão sistólica e diastólica. Conforme a Diretriz Brasileira de Hipertensão Arterial de 2020, quanto à classificação da pressão arterial, é CORRETO afirmar:",
    "options": [
      "(A) A pressão arterial ótima corresponde à sistólica de 130-139 mmHg e/ou diastólica de 85-89 mmHg.",
      "(B) A hipertensão estágio 2 corresponde à sistólica de 140-159 mmHg e/ou diastólica de 90-99 mmHg.",
      "(C) A hipertensão estágio 3 corresponde à sistólica de 160-179 mmHg e/ou diastólica de 100-109 mmHg.",
      "(D) A hipertensão estágio 1 corresponde à sistólica de 140-159 mmHg e/ou diastólica de 90-99 mmHg."
    ],
    "correctAnswer": 3,
    "explanation": "Na Diretriz Brasileira de Hipertensão de 2020: PA ótima < 120/80; normal 120–129/80–84; pré-hipertensão 130–139/85–89; estágio 1 140–159/90–99; estágio 2 160–179/100–109; estágio 3 ≥ 180/110 mmHg. Quando sistólica e diastólica caem em categorias diferentes, vale a mais alta.",
    "commentary": "PA ótima (A): 130–139/85–89 é pré-hipertensão; ótima é < 120/80.\n\nEstágio 2 (B): 140–159/90–99 é estágio 1.\n\nEstágio 3 (C): 160–179/100–109 é estágio 2; o estágio 3 começa em 180/110.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial — 2020",
    "tags": [
      "hipertensão arterial",
      "classificação da pressão arterial"
    ]
  },
  {
    "id": "opty2027-2",
    "topography": "8",
    "topic": "Cetoacidose diabética",
    "module": "Clínica Médica",
    "text": "Paciente, sexo feminino, 22 anos, diabética tipo 1, chega ao pronto-socorro com dor abdominal, vômitos e respiração de Kussmaul, após interrupção da insulinoterapia há 3 dias. Os exames mostram glicemia de 480 mg/dL, pH de 7,12, bicarbonato de 8 mEq/L, cetonúria 4+ e potássio sérico de 5,4 mEq/L. Nesse caso, a conduta inicial CORRETA é:",
    "options": [
      "(A) Reposição volêmica com salina isotônica e insulina regular endovenosa em infusão contínua.",
      "(B) Bicarbonato de sódio endovenoso em altas doses para pronta correção da acidose metabólica.",
      "(C) Insulina regular em bolus endovenoso antes da reposição volêmica, com correção rápida da glicemia.",
      "(D) Insulina NPH subcutânea em dose elevada com hidratação por via oral para correção do quadro."
    ],
    "correctAnswer": 0,
    "explanation": "Glicemia de 480 mg/dL, pH 7,12, bicarbonato 8 mEq/L e cetonúria após suspensão da insulina: cetoacidose diabética grave. O tratamento inicial é hidratação com salina isotônica (15–20 mL/kg na 1ª hora) e insulina regular endovenosa em infusão contínua; com K⁺ de 5,4 mEq/L (> 3,3) a insulina pode ser iniciada sem atraso, monitorando o potássio, que cai com o tratamento.",
    "commentary": "Bicarbonato em altas doses (B): só se considera com pH < 6,9, pelo risco de hipocalemia e edema cerebral.\n\nInsulina antes da volemia (C): a hidratação é prioritária; a glicemia deve cair de forma gradual (50–75 mg/dL/h).\n\nNPH subcutânea com hidratação oral (D): inadequada para quadro grave com vômitos e acidose importante.",
    "reference": "Sociedade Brasileira de Diabetes — Diretriz 2024: crises hiperglicêmicas; ADA Consensus Report on Hyperglycemic Crises, 2024",
    "tags": [
      "cetoacidose diabética",
      "diabetes tipo 1",
      "insulina endovenosa"
    ]
  },
  {
    "id": "opty2027-3",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "O tratamento da insuficiência cardíaca com fração de ejeção reduzida no paciente estável apoia-se em classes farmacológicas que modificam o prognóstico. Conforme a Diretriz Brasileira de Insuficiência Cardíaca, a alternativa que apresenta o tratamento de base CORRETO é:",
    "options": [
      "(A) Bloqueadores dos canais de cálcio di-hidropiridínicos, diuréticos de alça, digitálicos e nitratos compõem o tratamento de base.",
      "(B) Inibidores do sistema renina-angiotensina, betabloqueadores, antagonistas mineralocorticoides e inibidores do SGLT2 compõem o tratamento de base.",
      "(C) Antagonistas dos receptores de endotelina, diuréticos tiazídicos, ivabradina e amiodarona compõem o tratamento de base.",
      "(D) Estatinas de alta potência, antiagregantes plaquetários, vasodilatadores diretos e digitálicos compõem o tratamento de base."
    ],
    "correctAnswer": 1,
    "explanation": "O tratamento de base da IC com fração de ejeção reduzida que muda prognóstico tem quatro pilares: inibidor do sistema renina-angiotensina (preferencialmente sacubitril-valsartana, ou IECA/BRA), betabloqueador (carvedilol, bisoprolol, succinato de metoprolol), antagonista mineralocorticoide e inibidor do SGLT2.",
    "commentary": "Alternativa A: diuréticos de alça e digitálicos aliviam sintomas mas não reduzem mortalidade; bloqueadores de cálcio di-hidropiridínicos não têm benefício e nitratos não são base.\n\nAlternativa C: antagonistas de endotelina, tiazídicos e amiodarona não fazem parte do tratamento de base; ivabradina é adicional em casos selecionados.\n\nAlternativa D: estatinas e antiagregantes tratam a doença coronariana subjacente, não a IC em si.",
    "reference": "Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda, 2018, e atualização de 2021 (SBC)",
    "tags": [
      "insuficiência cardíaca",
      "fração de ejeção reduzida",
      "inibidores do SGLT2"
    ]
  },
  {
    "id": "opty2027-4",
    "topography": "2.2",
    "topic": "Infarto agudo do miocárdio",
    "module": "Clínica Médica",
    "text": "Paciente, sexo masculino, 58 anos, tabagista e hipertenso, apresenta dor torácica retroesternal em aperto há 40 minutos, hemodinamicamente estável, atendido em hospital com unidade de hemodinâmica plenamente disponível. O eletrocardiograma evidencia supradesnivelamento do segmento ST de 3 mm de V2 a V5. Diante desse quadro, a alternativa que indica a estratégia de reperfusão a ser priorizada é:",
    "options": [
      "(A) Trombólise química com alteplase em dose plena.",
      "(B) Anticoagulação isolada com heparina não fracionada.",
      "(C) Cirurgia de revascularização miocárdica eletiva.",
      "(D) Angioplastia coronariana primária com implante de stent."
    ],
    "correctAnswer": 3,
    "explanation": "IAM com supradesnivelamento de ST com 40 minutos de dor, em hospital com hemodinâmica disponível: a estratégia preferencial é a angioplastia primária com stent, com tempo porta-balão de até 90 minutos.",
    "commentary": "Trombólise (A): é a opção quando não há angioplastia disponível em até 120 minutos.\n\nHeparina isolada (B): não é terapia de reperfusão.\n\nRevascularização cirúrgica eletiva (C): não é estratégia de reperfusão na fase aguda.",
    "reference": "Diretriz da SBC sobre tratamento do IAM com supradesnível do segmento ST, 2015; ESC Guidelines for ACS, 2023",
    "tags": [
      "infarto agudo do miocárdio",
      "supradesnivelamento de ST",
      "angioplastia primária"
    ]
  },
  {
    "id": "opty2027-5",
    "topography": "2.2",
    "topic": "Fibrilação atrial",
    "module": "Clínica Médica",
    "text": "A fibrilação atrial é a arritmia sustentada mais frequente na prática clínica. A respeito dessa condição, analise as sentenças:\n\n1. O escore CHA₂DS₂-VASc estratifica o risco tromboembólico na fibrilação atrial não valvar.\n\n2. Na fibrilação atrial aguda com instabilidade hemodinâmica, a conduta de escolha é o controle farmacológico da frequência cardíaca com betabloqueador endovenoso.\n\n3. O traçado eletrocardiográfico clássico apresenta ausência de ondas P e intervalos RR irregulares.\n\nConsiderando-se as alternativas como verdadeiras (V) ou falsas (F), a alternativa CORRETA é:",
    "options": [
      "(A) 1-V, 2-V, 3-F.",
      "(B) 1-F, 2-V, 3-V.",
      "(C) 1-V, 2-F, 3-V.",
      "(D) 1-V, 2-F, 3-F."
    ],
    "correctAnswer": 2,
    "explanation": "1 (V): o CHA₂DS₂-VASc estratifica o risco de AVC na FA não valvar e orienta a anticoagulação. 2 (F): FA com instabilidade hemodinâmica exige cardioversão elétrica sincronizada imediata. 3 (V): o ECG mostra ausência de ondas P (ondas f) e RR irregularmente irregular.",
    "commentary": "A e B: consideram verdadeira a sentença 2, mas betabloqueador em paciente instável pode piorar a hipotensão; a conduta é cardioversão elétrica.\n\nD: considera falsa a sentença 3, que descreve o ECG clássico da FA.",
    "reference": "Diretrizes Brasileiras de Fibrilação Atrial (SBC), 2016; ESC Guidelines for AF, 2024",
    "tags": [
      "fibrilação atrial",
      "CHA2DS2-VASc",
      "cardioversão elétrica"
    ]
  },
  {
    "id": "opty2027-6",
    "topography": "2.1",
    "topic": "DPOC",
    "module": "Clínica Médica",
    "text": "O diagnóstico funcional da doença pulmonar obstrutiva crônica baseia-se em parâmetro espirométrico aferido após broncodilatador. Conforme a Iniciativa Global para Doença Pulmonar Obstrutiva Crônica (GOLD), a opção que define corretamente esse critério é:",
    "options": [
      "(A) Relação VEF1/CVF pós-broncodilatador inferior a 0,60 em paciente sintomático com fatores de risco.",
      "(B) Relação VEF1/CVF pré-broncodilatador inferior a 0,80 em paciente sintomático com fatores de risco.",
      "(C) Relação VEF1/CVF pré-broncodilatador inferior a 0,75 em paciente sintomático com fatores de risco.",
      "(D) Relação VEF1/CVF pós-broncodilatador inferior a 0,70 em paciente sintomático com fatores de risco."
    ],
    "correctAnswer": 3,
    "explanation": "O GOLD confirma DPOC pela espirometria com relação VEF1/CVF pós-broncodilatador < 0,70 em paciente com sintomas e exposição a fatores de risco.",
    "commentary": "< 0,60 (A): ponto de corte errado.\n\nPré-broncodilatador (B e C): o critério exige valor pós-broncodilatador, para excluir obstrução reversível; e os pontos de corte citados estão errados.",
    "reference": "GOLD Report 2024",
    "tags": [
      "DPOC",
      "espirometria",
      "GOLD"
    ]
  },
  {
    "id": "opty2027-7",
    "topography": "2.1",
    "topic": "Asma",
    "module": "Clínica Médica",
    "text": "Paciente, sexo masculino, 28 anos, asmático em uso irregular de medicação, apresenta dispneia intensa, sibilos difusos, SatO₂ de 89% em ar ambiente, FR de 32 irpm e pico de fluxo expiratório de 45% do previsto. Com base nesse quadro, a opção que apresenta a conduta inicial adequada é:",
    "options": [
      "(A) Oxigênio suplementar, beta-2-agonista de curta ação associado a brometo de ipratrópio e corticoide sistêmico.",
      "(B) Oxigênio suplementar, beta-2-agonista de longa ação associado a corticoide inalatório e antileucotrieno oral.",
      "(C) Oxigênio suplementar, anticolinérgico de longa ação associado a corticoide inalatório e teofilina oral.",
      "(D) Oxigênio suplementar, beta-2-agonista de curta ação associado a omalizumabe e antibioticoterapia empírica."
    ],
    "correctAnswer": 0,
    "explanation": "Crise asmática grave (SatO₂ 89%, FR 32, PFE 45% do previsto). Conduta: oxigênio (alvo 93–95%), beta-2-agonista de curta ação repetido associado a brometo de ipratrópio e corticoide sistêmico precoce; considerar sulfato de magnésio se refratária.",
    "commentary": "Alternativa B: LABA e antileucotrieno não são tratamento da crise.\n\nAlternativa C: LAMA, corticoide inalatório e teofilina não fazem parte do resgate inicial.\n\nAlternativa D: omalizumabe é imunobiológico de manutenção; antibiótico só se houver infecção bacteriana.",
    "reference": "GINA 2024; SBPT — Recomendações para o manejo da asma, 2020",
    "tags": [
      "asma",
      "crise asmática",
      "broncodilatador"
    ]
  },
  {
    "id": "opty2027-8",
    "topography": "2.1",
    "topic": "Pneumonia comunitária",
    "module": "Clínica Médica",
    "text": "A estratificação de gravidade da pneumonia adquirida na comunidade utiliza escores compostos por variáveis clínicas e laboratoriais simples. Quanto a um desses escores validados, a alternativa que apresenta corretamente esses critérios é:",
    "options": [
      "(A) Febre, leucometria, frequência cardíaca, saturação periférica e idade.",
      "(B) Hemocultura, derrame pleural, proteína C-reativa, lactato e idade.",
      "(C) Confusão mental, ureia, frequência respiratória, pressão arterial e idade.",
      "(D) Hemoglobina, sódio sérico, glicemia, creatinina e idade."
    ],
    "correctAnswer": 2,
    "explanation": "O CURB-65 soma um ponto para Confusão mental, Ureia > 50 mg/dL (≈ 7 mmol/L), frequência Respiratória ≥ 30 irpm, pressão arterial Baixa (PAS < 90 ou PAD ≤ 60 mmHg) e idade ≥ 65 anos. Orienta o local de tratamento da pneumonia comunitária.",
    "commentary": "Alternativas A, B e D: listam variáveis que não compõem o CURB-65 (febre, leucometria, hemocultura, PCR, lactato, hemoglobina, sódio, glicemia — algumas estão no PSI, que é mais extenso).",
    "reference": "SBPT — Recomendações para o manejo da pneumonia adquirida na comunidade, 2018",
    "tags": [
      "pneumonia adquirida na comunidade",
      "CURB-65"
    ]
  },
  {
    "id": "opty2027-9",
    "topography": "2.1",
    "topic": "Embolia pulmonar",
    "module": "Clínica Médica",
    "text": "Paciente, sexo feminino, 65 anos, no 7º dia pós-operatório de artroplastia de quadril, apresenta dispneia súbita, dor torácica pleurítica, FC de 118 bpm, PA de 110 x 70 mmHg, SatO₂ de 90% e eletrocardiograma com padrão S1Q3T3; o D-dímero está elevado e a função renal preservada. Nesse caso, a alternativa que apresenta a conduta CORRETA é:",
    "options": [
      "(A) Arteriografia pulmonar como exame inicial, antes do início da anticoagulação.",
      "(B) Angiotomografia de tórax e início de anticoagulação plena com heparina de baixo peso molecular.",
      "(C) Trombólise sistêmica com alteplase de imediato, sem realização prévia de exame de imagem.",
      "(D) Nova dosagem de D-dímero em 24 horas antes da realização de exame de imagem de tórax."
    ],
    "correctAnswer": 1,
    "explanation": "Dispneia súbita, dor pleurítica, taquicardia e hipoxemia no pós-operatório de artroplastia: alta probabilidade de tromboembolismo pulmonar. Paciente estável (PA 110/70) e com função renal preservada: confirma-se com angiotomografia de tórax e inicia-se anticoagulação plena (HBPM) já na suspeita, se não houver contraindicação.",
    "commentary": "Arteriografia (A): é invasiva e não é exame inicial.\n\nTrombólise (C): reservada a TEP de alto risco (choque/hipotensão), e não se faz sem confirmação quando o paciente pode ir à imagem.\n\nRepetir D-dímero (D): com alta probabilidade clínica, o D-dímero nem é necessário; deve-se ir direto à imagem.",
    "reference": "ESC Guidelines on Acute Pulmonary Embolism, 2019; SBPT — Recomendações sobre TEP",
    "tags": [
      "tromboembolismo pulmonar",
      "angiotomografia",
      "anticoagulação"
    ]
  },
  {
    "id": "opty2027-10",
    "topography": "4.1",
    "topic": "Lesão renal aguda",
    "module": "Clínica Médica",
    "text": "O diagnóstico de injúria renal aguda apoia-se em variações da creatinina sérica dentro de janelas de tempo definidas. Conforme os critérios KDIGO, a alternativa que apresenta o critério CORRETO é:",
    "options": [
      "(A) Elevação da creatinina sérica em 0,3 mg/dL em até 48 horas em relação ao valor basal.",
      "(B) Elevação da creatinina sérica em 0,5 mg/dL em até 72 horas em relação ao valor basal.",
      "(C) Elevação da creatinina sérica em 1,0 mg/dL em até 48 horas em relação ao valor basal.",
      "(D) Elevação da creatinina sérica em 0,2 mg/dL em até 24 horas em relação ao valor basal."
    ],
    "correctAnswer": 0,
    "explanation": "Pelo KDIGO, injúria renal aguda é: aumento da creatinina ≥ 0,3 mg/dL em 48 horas, ou aumento ≥ 1,5 vez o basal nos últimos 7 dias, ou débito urinário < 0,5 mL/kg/h por 6 horas.",
    "commentary": "Alternativas B, C e D: trazem valores ou janelas de tempo que não constam da definição KDIGO.",
    "reference": "KDIGO Clinical Practice Guideline for Acute Kidney Injury, 2012",
    "tags": [
      "injúria renal aguda",
      "KDIGO",
      "creatinina"
    ]
  },
  {
    "id": "opty2027-11",
    "topography": "4.1",
    "topic": "Distúrbios hidroeletrolíticos",
    "module": "Clínica Médica",
    "text": "Os distúrbios hidroeletrolíticos e acidobásicos são frequentes em pacientes hospitalizados e exigem reconhecimento e correção criteriosos. Diante disso, analise as afirmações:\n\nI. Na hiponatremia crônica grave, a correção da natremia em velocidade superior a 12 mEq/L em 24 horas é considerada conduta segura e recomendada.\n\nII. Na hipercalemia grave com alterações eletrocardiográficas, o gluconato de cálcio endovenoso é indicado para estabilização da membrana miocárdica.\n\nIII. A acidose metabólica com ânion gap aumentado pode decorrer de cetoacidose diabética, acidose lática, uremia e intoxicação por metanol ou etilenoglicol.\n\nDessa forma, é CORRETO afirmar:",
    "options": [
      "(A) Apenas a proposição I está correta.",
      "(B) Apenas as proposições I e II estão corretas.",
      "(C) Apenas as proposições I e III estão corretas.",
      "(D) Apenas as proposições II e III estão corretas."
    ],
    "correctAnswer": 3,
    "explanation": "I (incorreta): na hiponatremia crônica, corrigir mais de 10–12 mEq/L em 24 horas aumenta o risco de síndrome de desmielinização osmótica. II (correta): na hipercalemia com alteração no ECG, gluconato de cálcio estabiliza a membrana miocárdica. III (correta): cetoacidose, acidose lática, uremia e intoxicação por metanol ou etilenoglicol causam acidose com ânion gap aumentado.",
    "commentary": "Alternativas A, B e C: incluem a afirmativa I, que descreve uma velocidade de correção perigosa.",
    "reference": "European Clinical Practice Guideline on Hyponatraemia, 2014; KDIGO Controversies Conference on Potassium, 2020",
    "tags": [
      "hiponatremia",
      "hipercalemia",
      "acidose metabólica",
      "ânion gap"
    ]
  },
  {
    "id": "opty2027-12",
    "topography": "3.2",
    "topic": "Peritonite bacteriana espontânea",
    "module": "Clínica Médica",
    "text": "Paciente, sexo masculino, 55 anos, etilista crônico, é admitido com ascite volumosa, flapping e sonolência. A paracentese diagnóstica revela GASA de 1,5 g/dL, proteínas totais de 1,0 g/dL e contagem de neutrófilos de 280/mm³. Com base nesses achados, a alternativa que apresenta a hipótese diagnóstica principal e a conduta inicial é:",
    "options": [
      "(A) Ascite cirrótica não complicada com encefalopatia leve; restrição hídrica e dieta hipossódica isoladas.",
      "(B) Peritonite bacteriana espontânea com encefalopatia; cefalosporina de terceira geração, albumina e lactulose.",
      "(C) Síndrome hepatorrenal pré-renal; expansão volêmica vigorosa com cristaloides em altas doses.",
      "(D) Ascite carcinomatosa por hepatocarcinoma; paracenteses de alívio seriadas e cuidados paliativos."
    ],
    "correctAnswer": 1,
    "explanation": "Cirrótico com ascite de GASA ≥ 1,1 (hipertensão portal), proteína baixa e neutrófilos ≥ 250/mm³: peritonite bacteriana espontânea, que precipitou encefalopatia (flapping e sonolência). Conduta: cefalosporina de 3ª geração (ceftriaxona/cefotaxima), albumina (1,5 g/kg no D1 e 1 g/kg no D3) para prevenir síndrome hepatorrenal, e lactulose.",
    "commentary": "Ascite não complicada (A): neutrófilos ≥ 250 definem PBE.\n\nSíndrome hepatorrenal (C): não há dados de lesão renal; e o tratamento é albumina com vasoconstritor, não cristaloide em altas doses.\n\nAscite carcinomatosa (D): teria GASA < 1,1 e proteína alta.",
    "reference": "Sociedade Brasileira de Hepatologia; EASL Guidelines on decompensated cirrhosis, 2018",
    "tags": [
      "peritonite bacteriana espontânea",
      "cirrose",
      "encefalopatia hepática"
    ]
  },
  {
    "id": "opty2027-13",
    "topography": "3.1",
    "topic": "Hemorragia digestiva alta",
    "module": "Clínica Médica",
    "text": "A hemorragia digestiva alta não varicosa tem causa mais frequente, momento de abordagem endoscópica e metas transfusionais bem estabelecidos. A respeito dessa condição no adulto, a alternativa CORRETA é:",
    "options": [
      "(A) Doença ulcerosa péptica como causa mais frequente, com inibidor da bomba de prótons em altas doses.",
      "(B) Esofagite erosiva grau D associada a refluxo gastroesofágico crônico como causa mais frequente.",
      "(C) Endoscopia digestiva alta realizada após 72 horas do início do quadro, com paciente estabilizado.",
      "(D) Transfusão de concentrado de hemácias indicada com hemoglobina sérica acima de 9 g/dL."
    ],
    "correctAnswer": 0,
    "explanation": "A úlcera péptica é a causa mais frequente de hemorragia digestiva alta não varicosa. O tratamento inclui IBP em altas doses (bolus e infusão ou doses intermitentes altas), endoscopia em até 24 horas após estabilização e transfusão restritiva (Hb < 7 g/dL, ou < 8 em coronariopatas).",
    "commentary": "Esofagite (B): é causa menos frequente.\n\nEndoscopia após 72 h (C): deve ser feita em até 24 horas.\n\nTransfusão com Hb > 9 (D): a estratégia restritiva (alvo 7–9 g/dL) reduz mortalidade e ressangramento.",
    "reference": "ESGE Guideline on non-variceal upper GI hemorrhage, 2021; Federação Brasileira de Gastroenterologia",
    "tags": [
      "hemorragia digestiva alta",
      "úlcera péptica",
      "inibidor da bomba de prótons"
    ]
  },
  {
    "id": "opty2027-14",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Cirurgia",
    "text": "Paciente, sexo feminino, 48 anos, obesa, apresenta dor no andar superior do abdome irradiada para o dorso, amilase de 1.250 U/L, lipase de 980 U/L, transaminases elevadas e ultrassonografia com colelitíase sem dilatação das vias biliares. Encontra-se hemodinamicamente estável, sem disfunção orgânica e com escore prognóstico na faixa de baixo risco. Diante desse quadro, a opção que apresenta a conduta adequada é:",
    "options": [
      "(A) Suporte clínico com hidratação venosa e analgesia, com colecistectomia videolaparoscópica programada após 6 meses.",
      "(B) Nutrição parenteral total prolongada com retardo da abordagem cirúrgica da via biliar para outra internação.",
      "(C) Suporte clínico com hidratação venosa e analgesia, com colecistectomia videolaparoscópica na mesma internação.",
      "(D) Antibioticoprofilaxia de amplo espectro associada a colangiopancreatografia retrógrada endoscópica de rotina."
    ],
    "correctAnswer": 2,
    "explanation": "Pancreatite aguda biliar leve (sem disfunção orgânica, escore de baixo risco, sem colangite nem dilatação de via biliar): suporte com hidratação e analgesia e colecistectomia videolaparoscópica na mesma internação, para evitar recidiva.",
    "commentary": "Colecistectomia após 6 meses (A): eleva o risco de novo episódio de pancreatite; adiar só se justifica na pancreatite grave com coleções.\n\nNutrição parenteral prolongada (B): a dieta oral/enteral precoce é preferível.\n\nAntibiótico profilático e CPRE de rotina (D): não estão indicados; CPRE só com colangite ou obstrução biliar persistente.",
    "reference": "American College of Gastroenterology — Management of Acute Pancreatitis, 2024; IAP/APA Guidelines",
    "tags": [
      "pancreatite aguda",
      "colecistectomia",
      "pancreatite biliar"
    ]
  },
  {
    "id": "opty2027-15",
    "topography": "9",
    "topic": "Anemia ferropriva",
    "module": "Clínica Médica",
    "text": "A anemia ferropriva apresenta um perfil laboratorial característico, que envolve índices hematimétricos e marcadores do metabolismo do ferro. Quanto a esse perfil clássico no adulto, a opção CORRETA é:",
    "options": [
      "(A) VCM reduzido, ferritina sérica elevada e capacidade total de ligação de ferro normal.",
      "(B) VCM elevado, ferritina sérica baixa e capacidade total de ligação de ferro reduzida.",
      "(C) VCM normal, ferritina sérica elevada e capacidade total de ligação de ferro reduzida.",
      "(D) VCM reduzido, ferritina sérica baixa e capacidade total de ligação de ferro elevada."
    ],
    "correctAnswer": 3,
    "explanation": "A anemia ferropriva clássica é microcítica e hipocrômica: VCM reduzido, ferritina baixa (estoques esgotados) e capacidade total de ligação do ferro (transferrina) aumentada, com saturação de transferrina baixa.",
    "commentary": "Ferritina elevada (A e C): sugere anemia de doença crônica ou inflamação.\n\nVCM elevado (B): sugere anemia megaloblástica; e a CTLF estaria normal ou baixa.",
    "reference": "Associação Brasileira de Hematologia, Hemoterapia e Terapia Celular — Anemia ferropriva",
    "tags": [
      "anemia ferropriva",
      "ferritina",
      "índices hematimétricos"
    ]
  },
  {
    "id": "opty2027-16",
    "topography": "14",
    "topic": "Sepse e choque séptico",
    "module": "Clínica Médica",
    "text": "A definição de sepse foi atualizada para incorporar a disfunção orgânica decorrente de resposta desregulada do hospedeiro à infecção. Conforme o consenso internacional vigente, a alternativa que define corretamente a sepse é:",
    "options": [
      "(A) Infecção suspeita ou confirmada associada a hemocultura positiva e elevação da proteína C-reativa.",
      "(B) Infecção suspeita ou confirmada associada a pelo menos dois critérios de resposta inflamatória sistêmica.",
      "(C) Infecção suspeita ou confirmada associada a aumento agudo de 2 ou mais pontos no escore Sequential Organ Failure Assesment (SOFA).",
      "(D) Infecção suspeita ou confirmada associada a hipotensão refratária à reposição volêmica adequada."
    ],
    "correctAnswer": 2,
    "explanation": "O consenso Sepsis-3 define sepse como disfunção orgânica ameaçadora à vida causada por resposta desregulada à infecção, operacionalizada como infecção suspeita ou confirmada com aumento agudo ≥ 2 pontos no SOFA.",
    "commentary": "Hemocultura positiva e PCR (A): não fazem parte da definição; a sepse pode ter culturas negativas.\n\nCritérios de SIRS (B): eram a definição antiga (Sepsis-1/2), abandonada por baixa especificidade.\n\nHipotensão refratária (D): descreve o choque séptico (vasopressor para PAM ≥ 65 e lactato > 2).",
    "reference": "Singer M et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3), JAMA 2016",
    "tags": [
      "sepse",
      "SOFA",
      "Sepsis-3"
    ]
  },
  {
    "id": "opty2027-17",
    "topography": "6.1",
    "topic": "Lúpus eritematoso sistêmico",
    "module": "Clínica Médica",
    "text": "O lúpus eritematoso sistêmico cursa com diferentes autoanticorpos, que variam em sensibilidade e especificidade diagnóstica. A respeito dessa doença no adulto, analise as afirmações:\n\n1. O Anticorpo Antinuclear (FAN) apresenta alta sensibilidade no lúpus eritematoso sistêmico, com especificidade limitada.\n\n2. Os anticorpos anti-DNA dupla fita e anti-Sm apresentam alta especificidade para o lúpus eritematoso sistêmico.\n\n3. O fator reumatoide é o autoanticorpo de maior especificidade para o diagnóstico de lúpus eritematoso sistêmico.\n\nConsiderando-se as afirmativas como verdadeiras (V) ou falsas (F), a alternativa CORRETA é:",
    "options": [
      "(A) 1-V, 2-F, 3-V.",
      "(B) 1-V, 2-V, 3-F.",
      "(C) 1-F, 2-V, 3-V.",
      "(D) 1-F, 2-V, 3-F."
    ],
    "correctAnswer": 1,
    "explanation": "1 (V): o FAN é positivo em mais de 95% dos pacientes com lúpus, mas aparece em outras doenças e em pessoas saudáveis. 2 (V): anti-DNA dupla fita e anti-Sm são muito específicos. 3 (F): o fator reumatoide é inespecífico e não é marcador de lúpus.",
    "commentary": "A e C: consideram verdadeira a sentença 3 sobre o fator reumatoide.\n\nD: considera falsa a sentença 1, mas o FAN é o teste mais sensível (por isso é critério de entrada nos critérios EULAR/ACR 2019).",
    "reference": "Critérios de classificação EULAR/ACR 2019 para LES; SBR",
    "tags": [
      "lúpus eritematoso sistêmico",
      "FAN",
      "autoanticorpos"
    ]
  },
  {
    "id": "opty2027-18",
    "topography": "12",
    "topic": "Síndrome da fragilidade",
    "module": "Clínica Médica",
    "text": "A síndrome da fragilidade no idoso é definida por um conjunto de componentes clínicos objetivos e mensuráveis. Conforme os critérios de Fried, a alternativa CORRETA quanto a esses componentes é:",
    "options": [
      "(A) Perda auditiva, perda visual progressiva, polifarmácia, depressão maior e demência leve.",
      "(B) Hipertensão arterial sistêmica, diabetes mellitus, dislipidemia, obesidade central e tabagismo.",
      "(C) Isolamento social, baixa escolaridade, baixa renda familiar, viuvez e dependência funcional.",
      "(D) Perda ponderal não intencional, exaustão, fraqueza, lentidão da marcha e baixa atividade física."
    ],
    "correctAnswer": 3,
    "explanation": "O fenótipo de fragilidade de Fried tem cinco componentes: perda de peso não intencional, exaustão autorrelatada, fraqueza (força de preensão reduzida), lentidão da marcha e baixa atividade física. Três ou mais = frágil; um ou dois = pré-frágil.",
    "commentary": "Alternativas A, B e C: listam condições clínicas, fatores de risco cardiovascular ou determinantes sociais que podem se associar à fragilidade, mas não são os critérios de Fried.",
    "reference": "Fried LP et al. J Gerontol 2001; SBGG — Consenso brasileiro de fragilidade",
    "tags": [
      "fragilidade",
      "critérios de Fried",
      "geriatria"
    ]
  },
  {
    "id": "opty2027-19",
    "topography": "8",
    "topic": "Estado hiperosmolar",
    "module": "Clínica Médica",
    "text": "As emergências endocrinológicas exigem reconhecimento rápido e condutas específicas para reduzir a mortalidade. Diante disso, analise as sentenças:\n\nI. O estado hiperglicêmico hiperosmolar cursa com glicemia acentuadamente elevada e hiperosmolaridade, com cetoacidose ausente ou apenas discreta.\n\nII. Na crise adrenal, a reposição de hidrocortisona endovenosa deve ser adiada até a confirmação laboratorial do cortisol sérico basal.\n\nIII. O coma mixedematoso é tratado com reposição de hormônio tireoidiano endovenoso, suporte intensivo e hidrocortisona endovenosa, pela possibilidade de insuficiência adrenal associada.\n\nDessa forma, é CORRETO afirmar:",
    "options": [
      "(A) Apenas a proposição II está correta.",
      "(B) Apenas as proposições I e II estão corretas.",
      "(C) Apenas as proposições I e III estão corretas.",
      "(D) Todas as proposições estão corretas."
    ],
    "correctAnswer": 2,
    "explanation": "I (correta): o estado hiperglicêmico hiperosmolar tem glicemia muito alta (> 600 mg/dL) e osmolaridade > 320, com cetose ausente ou leve. II (incorreta): na suspeita de crise adrenal, a hidrocortisona é dada de imediato, sem esperar o cortisol (colhe-se a amostra antes, se possível). III (correta): o coma mixedematoso é tratado com levotiroxina EV, suporte intensivo e hidrocortisona até excluir insuficiência adrenal.",
    "commentary": "Alternativas A, B e D: incluem a afirmativa II, que atrasaria um tratamento que salva vidas.",
    "reference": "Sociedade Brasileira de Diabetes — Diretriz 2024; Endocrine Society Guideline on Primary Adrenal Insufficiency, 2016; ATA Guidelines on Hypothyroidism, 2014",
    "tags": [
      "estado hiperglicêmico hiperosmolar",
      "crise adrenal",
      "coma mixedematoso"
    ]
  },
  {
    "id": "opty2027-20",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Saúde Coletiva",
    "text": "O rastreamento de câncer colorretal em adultos de risco habitual no Sistema Único de Saúde define o exame inicial e a conduta diante de resultado alterado. Conforme as recomendações do Instituto Nacional de Câncer, a alternativa que descreve corretamente essa estratégia é:",
    "options": [
      "(A) Pesquisa de sangue oculto nas fezes por método imunoquímico, com tomografia abdominal diante de resultado positivo.",
      "(B) Pesquisa de sangue oculto nas fezes por método imunoquímico, com colonoscopia diante de resultado positivo.",
      "(C) Pesquisa de marcador tumoral CEA sérico, com colonoscopia diante de elevação acima do valor de referência.",
      "(D) Pesquisa de marcador tumoral CA 19-9 sérico, com retossigmoidoscopia diante de elevação acima do valor de referência."
    ],
    "correctAnswer": 1,
    "explanation": "No rastreamento do câncer colorretal em pessoas de risco habitual, o exame inicial recomendado é a pesquisa de sangue oculto nas fezes por método imunoquímico (FIT); se positivo, segue-se a colonoscopia.",
    "commentary": "Tomografia (A): não é exame de seguimento de FIT positivo; a colonoscopia permite ver e biopsiar.\n\nCEA (C) e CA 19-9 (D): marcadores tumorais não servem para rastreamento; são usados no seguimento de doença já diagnosticada.",
    "reference": "INCA — Detecção precoce do câncer colorretal; Ministério da Saúde",
    "tags": [
      "câncer colorretal",
      "rastreamento",
      "sangue oculto nas fezes"
    ]
  },
  {
    "id": "opty2027-21",
    "topography": "11",
    "topic": "Aleitamento materno",
    "module": "Pediatria",
    "text": "O aleitamento materno tem tempo de exclusividade e de manutenção recomendados por diretrizes nacionais. Conforme a Sociedade Brasileira de Pediatria e o Ministério da Saúde, a alternativa que apresenta corretamente essas recomendações é:",
    "options": [
      "(A) Aleitamento materno exclusivo recomendado até o quarto mês, com manutenção até um ano de idade.",
      "(B) Aleitamento materno exclusivo recomendado até o décimo segundo mês, com manutenção até cinco anos de idade ou mais.",
      "(C) Aleitamento materno exclusivo recomendado até o terceiro mês, com manutenção até seis meses de idade.",
      "(D) Aleitamento materno exclusivo recomendado até o sexto mês de vida, com manutenção até dois anos de idade ou mais."
    ],
    "correctAnswer": 3,
    "explanation": "OMS, Ministério da Saúde e SBP recomendam aleitamento materno exclusivo até 6 meses e manutenção, com alimentação complementar, até 2 anos ou mais.",
    "commentary": "Alternativas A, B e C: trazem tempos de exclusividade ou de manutenção diferentes do recomendado (4 meses, 12 meses, 3 meses).",
    "reference": "Ministério da Saúde — Guia alimentar para crianças brasileiras menores de 2 anos, 2019; SBP",
    "tags": [
      "aleitamento materno",
      "alimentação infantil"
    ]
  },
  {
    "id": "opty2027-22",
    "topography": "11",
    "topic": "Desidratação",
    "module": "Pediatria",
    "text": "Lactente de 10 meses, previamente hígido, apresenta diarreia aquosa há 48 horas, com mais de seis evacuações ao dia e episódios de vômitos. Ao exame: irritado, mucosas secas, olhos fundos, turgor cutâneo reduzido, enchimento capilar de 2 segundos, sem sinais de choque. Com base no quadro e conforme o Ministério da Saúde, a alternativa que apresenta o grau de desidratação e a conduta inicial é:",
    "options": [
      "(A) Desidratação leve a moderada; terapia de reidratação oral com sais de reidratação na unidade de saúde.",
      "(B) Desidratação grave com choque; expansão venosa imediata com soro fisiológico em bolus repetidos.",
      "(C) Desidratação grave com perfusão preservada; reposição venosa de manutenção com soro glicofisiológico ajustado ao peso.",
      "(D) Sem desidratação; orientação dietética com manutenção do aleitamento e líquidos habituais em domicílio."
    ],
    "correctAnswer": 0,
    "explanation": "Criança irritada, com olhos fundos, mucosas secas e sinal da prega, mas sem sinais de choque e com enchimento capilar normal: tem desidratação (\"alguma desidratação\") — Plano B do Ministério da Saúde: terapia de reidratação oral com SRO na unidade de saúde, 50–100 mL/kg em 4–6 horas, com reavaliação.",
    "commentary": "Desidratação grave com choque (B): não há letargia, pulso fraco ou enchimento lento.\n\nGrave com perfusão preservada e soro de manutenção (C): a classificação e a conduta estão erradas; desidratação grave pede expansão (Plano C).\n\nSem desidratação (D): há vários sinais de desidratação.",
    "reference": "Ministério da Saúde — Manejo do paciente com diarreia, 2023",
    "tags": [
      "diarreia aguda",
      "desidratação",
      "terapia de reidratação oral"
    ]
  },
  {
    "id": "opty2027-23",
    "topography": "11",
    "topic": "Calendário vacinal",
    "module": "Pediatria",
    "text": "Algumas vacinas são aplicadas já na maternidade, ao nascimento. Conforme o calendário do Programa Nacional de Imunizações, a alternativa que apresenta corretamente as vacinas administradas ao recém-nascido é:",
    "options": [
      "(A) Pentavalente e poliomielite inativada são as vacinas administradas ao recém-nascido em maternidade.",
      "(B) Tríplice viral e febre amarela são as vacinas administradas ao recém-nascido em maternidade.",
      "(C) BCG e hepatite B são as vacinas administradas ao recém-nascido em maternidade.",
      "(D) Meningocócica C conjugada e rotavírus são as vacinas administradas ao recém-nascido em maternidade."
    ],
    "correctAnswer": 2,
    "explanation": "Ao nascer, ainda na maternidade, o PNI aplica BCG (dose única) e a primeira dose da vacina hepatite B, preferencialmente nas primeiras 12–24 horas de vida.",
    "commentary": "Pentavalente e VIP (A): iniciam aos 2 meses.\n\nTríplice viral e febre amarela (B): aos 12 e aos 9 meses, respectivamente.\n\nMeningocócica C e rotavírus (D): aos 3 e aos 2 meses, respectivamente.",
    "reference": "Ministério da Saúde — Calendário Nacional de Vacinação da Criança, 2024",
    "tags": [
      "vacinação",
      "calendário vacinal",
      "recém-nascido"
    ]
  },
  {
    "id": "opty2027-24",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "Lactente de 4 meses, sem comorbidades, com coriza e tosse há 3 dias, evolui com dispneia, sibilância difusa, taquipneia e tiragem subcostal. Ao exame: FR 62 irpm, SatO₂ 92% em ar ambiente, sibilos e crepitações difusas, sem sinais de gravidade que indiquem terapia intensiva. Diante desse quadro, a alternativa que apresenta a conduta inicial adequada é:",
    "options": [
      "(A) Antibioticoterapia com amoxicilina-clavulanato, oxigenoterapia e hidratação adequada como medida principal.",
      "(B) Corticoide sistêmico em dose elevada, broncodilatador inalatório e hidratação adequada como medida principal.",
      "(C) Adrenalina nebulizada em doses repetidas, corticoide inalatório e oxigenoterapia como manejo principal.",
      "(D) Suporte clínico com oxigenoterapia, hidratação adequada e monitoração, sem indicação rotineira de antibiótico."
    ],
    "correctAnswer": 3,
    "explanation": "Lactente de 4 meses com pródromo de vias aéreas superiores seguido de sibilância, crepitações e desconforto respiratório: bronquiolite viral aguda. O tratamento é de suporte: oxigênio se SatO₂ < 90–92%, hidratação/alimentação, desobstrução nasal e monitorização. Antibiótico, corticoide e broncodilatador não são recomendados de rotina.",
    "commentary": "Antibiótico (A): a etiologia é viral (VSR).\n\nCorticoide sistêmico e broncodilatador (B): não mudam desfechos na bronquiolite.\n\nAdrenalina nebulizada e corticoide inalatório (C): não são recomendados de rotina.",
    "reference": "SBP — Diretrizes para o manejo da infecção causada pelo vírus sincicial respiratório, 2017; AAP Clinical Practice Guideline on Bronchiolitis, 2014",
    "tags": [
      "bronquiolite",
      "vírus sincicial respiratório",
      "lactente"
    ]
  },
  {
    "id": "opty2027-25",
    "topography": "11",
    "module": "Pediatria",
    "text": "As doenças exantemáticas da infância têm agentes e achados clínicos característicos. A respeito desse tema, analise as afirmações:\n\n1. As manchas de Koplik surgem somente após o desaparecimento completo do exantema do sarampo e não possuem valor diagnóstico.\n\n2. A escarlatina, causada pelo estreptococo beta-hemolítico do grupo A, cursa com língua em framboesa, exantema micropapular áspero e sinal de Pastia nas dobras cutâneas.\n\n3. O exantema súbito (roséola infantil) caracteriza-se por febre alta que cede com o surgimento do exantema e associa-se ao herpes-vírus humano tipo 6.\n\nConsiderando-se as afirmativas como verdadeiras (V) ou falsas (F), a alternativa CORRETA é:",
    "options": [
      "(A) 1-V, 2-V, 3-V.",
      "(B) 1-F, 2-V, 3-V.",
      "(C) 1-V, 2-F, 3-V.",
      "(D) 1-F, 2-V, 3-F."
    ],
    "correctAnswer": 1,
    "explanation": "1 (F): as manchas de Koplik surgem no período prodrômico, antes do exantema, e são patognomônicas do sarampo. 2 (V): a escarlatina (estreptococo do grupo A) tem língua em framboesa, exantema micropapular áspero (em lixa) e sinal de Pastia. 3 (V): no exantema súbito (HHV-6), a febre alta cede quando aparece o exantema.",
    "commentary": "A e C: consideram verdadeira a sentença 1.\n\nD: considera falsa a sentença 3, que descreve corretamente o exantema súbito.",
    "reference": "SBP — Doenças exantemáticas; Tratado de Pediatria SBP, 5ª ed.",
    "tags": [
      "doenças exantemáticas",
      "sarampo",
      "escarlatina",
      "exantema súbito"
    ]
  },
  {
    "id": "opty2027-26",
    "topography": "1.3",
    "topic": "Otite média aguda",
    "module": "Pediatria",
    "text": "O diagnóstico e o tratamento da otite média aguda seguem recomendações específicas quanto ao exame e à escolha do antibiótico. Conforme as diretrizes brasileiras de pediatria, é CORRETO afirmar:",
    "options": [
      "(A) O diagnóstico é confirmado por timpanograma como exame de primeira escolha, mesmo na ausência de otoscopia.",
      "(B) A primeira linha de antibioticoterapia, quando indicada, é a azitromicina em dose única, por seu amplo espectro.",
      "(C) A amoxicilina é a primeira linha de antibioticoterapia quando indicada, baseada nos agentes mais prevalentes.",
      "(D) A timpanocentese de rotina é indicada em todo episódio agudo, com finalidade diagnóstica e terapêutica."
    ],
    "correctAnswer": 2,
    "explanation": "O diagnóstico de otite média aguda é clínico, pela otoscopia (membrana timpânica abaulada, hiperemiada, com otalgia). Quando indicado antibiótico, a primeira linha é a amoxicilina (40–50 a 80–90 mg/kg/dia), dirigida a pneumococo, Haemophilus e Moraxella.",
    "commentary": "Timpanograma (A): não substitui a otoscopia.\n\nAzitromicina (B): é alternativa para alérgicos, com cobertura pneumocócica inferior.\n\nTimpanocentese de rotina (D): reservada a falha terapêutica, complicação ou imunodeprimidos.",
    "reference": "SBP — Otite média aguda, 2021; Associação Brasileira de Otorrinolaringologia",
    "tags": [
      "otite média aguda",
      "amoxicilina",
      "otorrinolaringologia"
    ]
  },
  {
    "id": "opty2027-27",
    "topography": "11",
    "topic": "Pneumonia infantil",
    "module": "Pediatria",
    "text": "Pré-escolar de 3 anos, previamente hígido, com febre alta há 3 dias, tosse e dispneia. Ao exame: FR 52 irpm, tiragem subcostal e estertores crepitantes em base direita; a radiografia mostra opacidade alveolar em lobo inferior direito, sem derrame pleural significativo. Conforme o Ministério da Saúde e a Sociedade Brasileira de Pediatria, a alternativa que apresenta a conduta inicial adequada é:",
    "options": [
      "(A) Manejo domiciliar com amoxicilina em dose habitual como primeira escolha antibiótica.",
      "(B) Manejo domiciliar com azitromicina por cinco dias como primeira escolha antibiótica.",
      "(C) Internação hospitalar com ceftriaxona e claritromicina como esquema empírico inicial.",
      "(D) Internação hospitalar com amoxicilina ou penicilina cristalina como antibioticoterapia empírica."
    ],
    "correctAnswer": 3,
    "explanation": "Pneumonia em pré-escolar com tiragem subcostal: pela classificação do MS/OMS, é pneumonia grave, com indicação de internação. O tratamento empírico é penicilina cristalina ou ampicilina endovenosa (em geral, a amoxicilina oral em dose alta também é aceita se tolerar via oral).",
    "commentary": "Manejo domiciliar com amoxicilina (A): seria correto na pneumonia sem tiragem.\n\nAzitromicina domiciliar (B): macrolídeo não é primeira escolha (pensar em atípico só a partir dos 5 anos ou em quadro sugestivo).\n\nCeftriaxona + claritromicina (C): esquema para casos muito graves ou com fatores de risco, não para início rotineiro.",
    "reference": "SBP — Pneumonia adquirida na comunidade na infância, 2018; Ministério da Saúde — AIDPI",
    "tags": [
      "pneumonia adquirida na comunidade",
      "pediatria",
      "antibioticoterapia"
    ]
  },
  {
    "id": "opty2027-28",
    "topography": "11",
    "topic": "Desenvolvimento neuropsicomotor",
    "module": "Pediatria",
    "text": "A Caderneta da Criança lista os marcos do desenvolvimento esperados em cada idade. A alternativa CORRETA, quanto aos marcos esperados aos 12 meses, é:",
    "options": [
      "(A) Ficar em pé com apoio, dar os primeiros passos, pinça fina, dizer mamã ou papá com significado e responder ao próprio nome.",
      "(B) Sustentação cefálica recém-adquirida, sorriso social, fixação visual em objetos em movimento, vocalizações guturais e preensão palmar reflexa.",
      "(C) Sentar sem apoio, transferir objetos entre as mãos, balbucios consonantais, alcance dirigido e atenção a sons familiares.",
      "(D) Marcha firme sem apoio, frases de duas a três palavras, controle esfincteriano diurno, uso da colher e identificação de partes do corpo."
    ],
    "correctAnswer": 0,
    "explanation": "Aos 12 meses espera-se: ficar em pé com apoio e dar os primeiros passos, pinça fina (polegar-indicador), falar \"mamã\"/\"papá\" com significado e atender ao chamado pelo nome.",
    "commentary": "Alternativa B: marcos de 2–3 meses.\n\nAlternativa C: marcos de 6–9 meses.\n\nAlternativa D: marcos de 2 anos ou mais.",
    "reference": "Ministério da Saúde — Caderneta da Criança, 2024",
    "tags": [
      "desenvolvimento infantil",
      "marcos do desenvolvimento",
      "caderneta da criança"
    ]
  },
  {
    "id": "opty2027-29",
    "topography": "11",
    "topic": "Sepse neonatal",
    "module": "Pediatria",
    "text": "Recém-nascido a termo, com 36 horas de vida, apresenta hipoatividade, recusa alimentar, taquipneia e instabilidade térmica; a mãe teve bolsa rota há 22 horas, sem profilaxia intraparto para Streptococcus do grupo B. Diante da suspeita de sepse neonatal precoce, a alternativa que apresenta a conduta inicial é:",
    "options": [
      "(A) Coleta de hemocultura e demais exames de triagem, com início de antibioticoterapia empírica com cefotaxima em monoterapia.",
      "(B) Início imediato de antibioticoterapia empírica com vancomicina e cefepime como primeira linha em sepse neonatal precoce.",
      "(C) Coleta de hemocultura e demais exames de triagem, com início imediato de antibioticoterapia empírica com ampicilina e gentamicina.",
      "(D) Coleta de hemocultura e demais exames de triagem, com início de antibioticoterapia empírica com oxacilina e amicacina."
    ],
    "correctAnswer": 2,
    "explanation": "RN com sinais clínicos de sepse nas primeiras 72 horas de vida, com fator de risco (bolsa rota ≥ 18 horas sem profilaxia para estreptococo do grupo B): sepse neonatal precoce. Conduta: colher hemocultura e exames e iniciar imediatamente ampicilina + gentamicina, cobrindo GBS, E. coli e Listeria.",
    "commentary": "Cefotaxima em monoterapia (A): não cobre Listeria.\n\nVancomicina + cefepime (B): esquema de sepse tardia hospitalar, não de primeira linha na precoce.\n\nOxacilina + amicacina (D): esquema para sepse tardia com suspeita estafilocócica.",
    "reference": "SBP — Sepse neonatal precoce; Ministério da Saúde — Atenção à saúde do recém-nascido, vol. 2",
    "tags": [
      "sepse neonatal",
      "estreptococo do grupo B",
      "neonatologia"
    ]
  },
  {
    "id": "opty2027-30",
    "topography": "11",
    "topic": "Asma infantil",
    "module": "Pediatria",
    "text": "O manejo da crise asmática moderada na criança em pronto atendimento segue etapas definidas. Conforme as diretrizes brasileiras e o Global Initiative for Asthma (GINA), a alternativa que apresenta corretamente esse manejo é:",
    "options": [
      "(A) Adrenalina subcutânea, anti-histamínico oral e nebulização com soro fisiológico como medida principal.",
      "(B) Beta-2-agonista de curta ação inalatório em doses repetidas, corticoide sistêmico precoce e oxigênio quando indicado.",
      "(C) Antibioticoterapia empírica, corticoide inalatório de manutenção e antitussígeno como medida principal.",
      "(D) Beta-2-agonista de longa ação inalatório, montelucaste oral e oxigênio quando indicado como medida principal."
    ],
    "correctAnswer": 1,
    "explanation": "Na crise asmática moderada na criança: beta-2-agonista de curta ação inalatório (spray com espaçador) em doses repetidas na primeira hora, corticoide sistêmico precoce e oxigênio para manter SatO₂ ≥ 94%.",
    "commentary": "Adrenalina SC e anti-histamínico (A): não são tratamento da crise asmática.\n\nAntibiótico e antitussígeno (C): não têm papel na crise.\n\nLABA e montelucaste (D): são tratamento de manutenção, não de resgate.",
    "reference": "GINA 2024; SBP — Asma na criança",
    "tags": [
      "asma",
      "crise asmática",
      "pediatria"
    ]
  },
  {
    "id": "opty2027-31",
    "topography": "11",
    "module": "Pediatria",
    "text": "A reanimação neonatal em sala de parto segue uma sequência de avaliação e intervenções. Conforme as diretrizes da Sociedade Brasileira de Pediatria, analise as afirmações:\n\nI. A frequência cardíaca é o principal parâmetro para indicar e orientar as manobras de reanimação do recém-nascido em sala de parto.\n\nII. A ventilação com pressão positiva está contraindicada nos primeiros minutos de vida, devendo-se priorizar a massagem cardíaca isolada.\n\nIII. A massagem cardíaca externa deve ser iniciada em todo recém-nascido que não chora ao nascer, antes de qualquer ventilação.\n\nDessa forma, é CORRETO afirmar:",
    "options": [
      "(A) Apenas a proposição I está correta.",
      "(B) Apenas as proposições I e II estão corretas.",
      "(C) Apenas as proposições I e III estão corretas.",
      "(D) Apenas as proposições II e III estão corretas."
    ],
    "correctAnswer": 0,
    "explanation": "I (correta): a frequência cardíaca é o principal parâmetro para decidir e avaliar as manobras. II (incorreta): a ventilação com pressão positiva é a intervenção mais importante e deve começar no primeiro minuto (\"minuto de ouro\") se o RN não respira ou tem FC < 100. III (incorreta): a massagem só é iniciada se FC < 60 bpm após 30 segundos de ventilação adequada.",
    "commentary": "Alternativas B, C e D: incluem as afirmativas II e/ou III, que invertem a sequência da reanimação.",
    "reference": "SBP — Programa de Reanimação Neonatal: diretrizes 2022",
    "tags": [
      "reanimação neonatal",
      "ventilação com pressão positiva",
      "neonatologia"
    ]
  },
  {
    "id": "opty2027-32",
    "topography": "11",
    "topic": "Convulsão febril",
    "module": "Pediatria",
    "text": "Lactente de 18 meses, previamente hígido, apresenta crise tônico-clônica generalizada com duração inferior a 5 minutos durante quadro febril por infecção de vias aéreas superiores; recupera a consciência após a crise, com exame neurológico sem alterações focais e sem rigidez de nuca. Com base nesse quadro, a alternativa que apresenta o diagnóstico mais provável e a conduta é:",
    "options": [
      "(A) Convulsão febril complexa; investigação ampliada e início de profilaxia antiepiléptica contínua.",
      "(B) Convulsão febril simples; orientação à família, tratamento da febre e investigação direcionada por sinais clínicos.",
      "(C) Meningite bacteriana provável; antibioticoterapia empírica imediata após punção lombar diagnóstica.",
      "(D) Epilepsia estrutural; eletroencefalograma de urgência e início imediato de ácido valproico como conduta."
    ],
    "correctAnswer": 1,
    "explanation": "Crise generalizada, com menos de 15 minutos, única em 24 horas, durante febre, em criança de 6 meses a 5 anos, com recuperação completa e exame normal: convulsão febril simples. Conduta: orientar a família, tratar a causa da febre e investigar apenas conforme sinais clínicos; não há indicação de EEG, neuroimagem ou anticonvulsivante.",
    "commentary": "Complexa com profilaxia (A): crise complexa é focal, > 15 min ou recorrente em 24 h; profilaxia contínua não é indicada.\n\nMeningite (C): não há rigidez de nuca, alteração persistente da consciência ou sinais focais.\n\nEpilepsia estrutural (D): não há base para o diagnóstico.",
    "reference": "SBP — Crise febril; AAP Clinical Practice Guideline on Febrile Seizures, 2011",
    "tags": [
      "convulsão febril",
      "pediatria",
      "neurologia infantil"
    ]
  },
  {
    "id": "opty2027-33",
    "topography": "11",
    "topic": "Icterícia neonatal",
    "module": "Pediatria",
    "text": "Alguns achados diferenciam a icterícia neonatal patológica da fisiológica. Conforme a Sociedade Brasileira de Pediatria, a alternativa CORRETA quanto aos critérios que sugerem icterícia patológica é:",
    "options": [
      "(A) Início após 72 horas de vida em recém-nascido a termo, com bilirrubina indireta em níveis muito baixos.",
      "(B) Predomínio de bilirrubina indireta isolado, com transaminases hepáticas em valores muito elevados.",
      "(C) Resolução espontânea em até 48 horas após o nascimento, sem necessidade de avaliação adicional.",
      "(D) Início nas primeiras 24 horas de vida ou aumento rápido de bilirrubina superior a 5 mg/dL ao dia."
    ],
    "correctAnswer": 3,
    "explanation": "Sugerem icterícia patológica: início nas primeiras 24 horas de vida, aumento rápido (> 5 mg/dL ao dia ou > 0,2 mg/dL/h), níveis acima da curva de fototerapia, bilirrubina direta elevada e persistência além de 2 semanas no termo.",
    "commentary": "Início após 72 h com níveis baixos (A): padrão compatível com icterícia fisiológica.\n\nTransaminases muito elevadas com BI isolada (B): incoerente; disfunção hepática costuma elevar a bilirrubina direta.\n\nResolução espontânea em 48 h (C): não descreve icterícia patológica.",
    "reference": "SBP — Hiperbilirrubinemia indireta no período neonatal, 2021",
    "tags": [
      "icterícia neonatal",
      "hiperbilirrubinemia",
      "neonatologia"
    ]
  },
  {
    "id": "opty2027-34",
    "topography": "11",
    "topic": "ITU pediátrica",
    "module": "Pediatria",
    "text": "Lactente do sexo feminino, 8 meses, com febre há 48 horas sem foco aparente, irritabilidade e recusa alimentar; o sumário de urina por sondagem vesical mostra nitrito positivo, esterase leucocitária positiva e leucocitúria significativa, com urocultura em andamento. Conforme a Sociedade Brasileira de Pediatria, a alternativa que apresenta a conduta inicial e o seguimento é:",
    "options": [
      "(A) Antibioticoterapia empírica oral por 3 dias como esquema padrão para essa faixa etária.",
      "(B) Antibioticoterapia empírica adequada e posterior investigação de imagem do trato urinário.",
      "(C) Antibioticoterapia tópica vesical como primeira linha, sem investigação de imagem do trato urinário.",
      "(D) Aguardar resultado da urocultura por 72 horas antes do início de antibioticoterapia empírica."
    ],
    "correctAnswer": 1,
    "explanation": "Lactente febril sem foco, com urina colhida por sondagem mostrando nitrito, esterase e leucocitúria: ITU febril (pielonefrite presumida). Conduta: antibiótico empírico adequado (oral, como cefalosporina, se em bom estado; parenteral se toxemiado) por 7–14 dias, e investigação por imagem (ultrassonografia de rins e vias urinárias) após o primeiro episódio febril.",
    "commentary": "Esquema de 3 dias (A): curto demais para ITU febril em lactente.\n\nAntibiótico tópico vesical (C): não existe essa indicação.\n\nEsperar a urocultura (D): atrasar o tratamento aumenta o risco de cicatriz renal.",
    "reference": "SBP — Infecção do trato urinário na infância, 2021",
    "tags": [
      "infecção urinária",
      "lactente",
      "pielonefrite"
    ]
  },
  {
    "id": "opty2027-35",
    "topography": "11",
    "topic": "Anemia ferropriva",
    "module": "Pediatria",
    "text": "A anemia ferropriva do lactente tem perfil laboratorial e tratamento bem definidos. Conforme a Sociedade Brasileira de Pediatria, a alternativa que descreve corretamente esse perfil e o tratamento é:",
    "options": [
      "(A) VCM normal, ferritina sérica elevada e tratamento com transfusão de hemácias de rotina.",
      "(B) VCM elevado, ferritina sérica baixa e tratamento com vitamina B12 parenteral como medida principal.",
      "(C) VCM e HCM reduzidos, ferritina sérica baixa e tratamento com sulfato ferroso por via oral em dose terapêutica.",
      "(D) VCM reduzido, ferritina sérica elevada e tratamento com eritropoetina recombinante como primeira linha."
    ],
    "correctAnswer": 2,
    "explanation": "Anemia ferropriva no lactente: microcitose e hipocromia (VCM e HCM reduzidos), ferritina baixa; tratamento com sulfato ferroso oral 3–5 mg/kg/dia de ferro elementar, por tempo suficiente para repor estoques.",
    "commentary": "Transfusão de rotina (A): só em anemia grave com instabilidade; e ferritina elevada não é o perfil.\n\nVCM elevado e B12 (B): descrevem anemia megaloblástica.\n\nEritropoetina (D): não é tratamento da ferropenia; ferritina alta também não é o perfil.",
    "reference": "SBP — Consenso sobre anemia ferropriva, 2021",
    "tags": [
      "anemia ferropriva",
      "sulfato ferroso",
      "lactente"
    ]
  },
  {
    "id": "opty2027-36",
    "topography": "11",
    "topic": "Maus-tratos infantis",
    "module": "Pediatria",
    "text": "Diante de suspeita ou confirmação de maus-tratos contra criança ou adolescente, o médico tem deveres legais específicos. Conforme o Estatuto da Criança e do Adolescente, um dos deveres legais é:",
    "options": [
      "(A) Comunicação ao Conselho Tutelar diante de suspeita fundamentada de maus-tratos, sob pena de responsabilização administrativa.",
      "(B) Comunicação ao Conselho Tutelar dependente da gravidade percebida do caso, a critério do profissional assistente.",
      "(C) Comunicação ao Conselho Tutelar dependente de confirmação prévia por laudo pericial específico.",
      "(D) Comunicação ao Conselho Tutelar dispensada diante de negativa dos responsáveis legais quanto à ocorrência."
    ],
    "correctAnswer": 0,
    "explanation": "O ECA (art. 13 e art. 245) obriga médicos e demais profissionais de saúde a comunicar ao Conselho Tutelar os casos de suspeita ou confirmação de maus-tratos; deixar de comunicar é infração administrativa sujeita a multa.",
    "commentary": "A critério do profissional pela gravidade (B): a comunicação é obrigatória, independentemente da gravidade percebida.\n\nConfirmação por laudo (C): basta a suspeita; não se espera perícia.\n\nNegativa dos responsáveis (D): não dispensa a comunicação — os responsáveis podem ser os próprios agressores.",
    "reference": "Estatuto da Criança e do Adolescente (Lei 8.069/1990), arts. 13 e 245",
    "tags": [
      "maus-tratos",
      "ECA",
      "conselho tutelar",
      "notificação"
    ]
  },
  {
    "id": "opty2027-37",
    "topography": "11",
    "topic": "Cardiopatias congênitas",
    "module": "Pediatria",
    "text": "O rastreio de cardiopatias congênitas críticas no recém-nascido é feito por método padronizado. A respeito desse rastreio, analise as sentenças:\n\n1. O teste do coraçãozinho consiste na aferição da saturação periférica de oxigênio no membro superior direito e em um dos membros inferiores, entre 24 e 48 horas de vida.\n\n2. O resultado é considerado normal mesmo com saturação inferior a 85% nas medidas, dispensando qualquer reavaliação ou exame complementar.\n\n3. Diante de um resultado alterado, está indicada a realização de ecocardiograma para investigação de cardiopatia congênita crítica.\n\nConsiderando-se as afirmativas como verdadeiras (V) ou falsas (F), a alternativa CORRETA é:",
    "options": [
      "(A) 1-F, 2-F, 3-V.",
      "(B) 1-F, 2-V, 3-V.",
      "(C) 1-V, 2-V, 3-F.",
      "(D) 1-V, 2-F, 3-V."
    ],
    "correctAnswer": 3,
    "explanation": "1 (V): o teste do coraçãozinho mede a SatO₂ no membro superior direito e em um membro inferior entre 24 e 48 horas de vida. 2 (F): o teste é normal quando ambas as medidas são ≥ 95% e a diferença entre elas é < 3%; valores menores exigem repetição em 1 hora e, se persistirem, ecocardiograma — saturação < 85% nunca é normal. 3 (V): resultado alterado indica ecocardiograma (e o RN não deve ter alta antes da avaliação).",
    "commentary": "A e B: consideram falsa a sentença 1, que descreve corretamente o teste.\n\nB e C: consideram verdadeira a sentença 2; saturação baixa nunca é resultado normal.",
    "reference": "SBP — Teste do coraçãozinho: diagnóstico precoce de cardiopatia congênita crítica, 2022; Ministério da Saúde — Portaria 20/2014",
    "tags": [
      "teste do coraçãozinho",
      "cardiopatia congênita",
      "triagem neonatal"
    ]
  },
  {
    "id": "opty2027-38",
    "topography": "11",
    "topic": "Prematuridade",
    "module": "Pediatria",
    "text": "O recém-nascido pré-termo é classificado em subgrupos conforme a idade gestacional. Quanto a essa classificação, a alternativa CORRETA é:",
    "options": [
      "(A) Pré-termo extremo: menos de 32 semanas; muito pré-termo: 32 a 33 semanas; pré-termo moderado a tardio: 34 a 36 semanas.",
      "(B) Pré-termo extremo: menos de 30 semanas; muito pré-termo: 30 a 33 semanas; pré-termo moderado a tardio: 34 a 36 semanas.",
      "(C) Pré-termo extremo: menos de 28 semanas; muito pré-termo: 28 a 31 semanas; pré-termo moderado a tardio: 32 a 36 semanas.",
      "(D) Pré-termo extremo: menos de 26 semanas; muito pré-termo: 26 a 29 semanas; pré-termo moderado a tardio: 30 a 36 semanas."
    ],
    "correctAnswer": 2,
    "explanation": "Pela OMS, o pré-termo (< 37 semanas) divide-se em: extremo (< 28 semanas), muito pré-termo (28 a 31 semanas e 6 dias) e moderado a tardio (32 a 36 semanas e 6 dias); o tardio, isoladamente, é 34 a 36 semanas.",
    "commentary": "Alternativas A, B e D: usam pontos de corte que não correspondem à classificação da OMS.",
    "reference": "OMS — Preterm birth (2023); SBP — Prematuridade",
    "tags": [
      "prematuridade",
      "classificação do recém-nascido",
      "neonatologia"
    ]
  },
  {
    "id": "opty2027-39",
    "topography": "11",
    "topic": "Maus-tratos infantis",
    "module": "Pediatria",
    "text": "O Estatuto da Criança e do Adolescente estabelece definições e direitos com reflexo no atendimento pediátrico no SUS. A respeito desse tema, analise as afirmações:\n\nI. Considera-se criança a pessoa até doze anos de idade incompletos e adolescente aquela entre doze e dezoito anos de idade, conforme o Estatuto da Criança e do Adolescente.\n\nII. Os profissionais de saúde têm o dever de comunicar ao Conselho Tutelar os casos de suspeita ou confirmação de maus-tratos contra criança ou adolescente, sob pena de responsabilização.\n\nIII. A criança e o adolescente internados têm direito a acompanhante durante todo o período de internação hospitalar, conforme o Estatuto da Criança e do Adolescente.\n\nDessa forma, é CORRETO afirmar:",
    "options": [
      "(A) Todas as proposições estão corretas.",
      "(B) Apenas as proposições I e II estão corretas.",
      "(C) Apenas as proposições II e III estão corretas.",
      "(D) Apenas a proposição I está correta."
    ],
    "correctAnswer": 0,
    "explanation": "I (correta): o ECA define criança até 12 anos incompletos e adolescente de 12 a 18 anos. II (correta): comunicar ao Conselho Tutelar suspeita ou confirmação de maus-tratos é dever do profissional, sob pena de responsabilização. III (correta): o ECA garante acompanhante em tempo integral durante a internação (art. 12).",
    "commentary": "Alternativas B, C e D: deixam de fora uma ou mais afirmativas corretas.",
    "reference": "Estatuto da Criança e do Adolescente (Lei 8.069/1990), arts. 2º, 12, 13 e 245",
    "tags": [
      "ECA",
      "direitos da criança",
      "atenção à saúde da criança"
    ]
  },
  {
    "id": "opty2027-40",
    "topography": "11",
    "topic": "Desenvolvimento neuropsicomotor",
    "module": "Pediatria",
    "text": "Alguns sinais no segundo ano de vida sugerem precocemente o Transtorno do Espectro Autista (TEA). Conforme a Sociedade Brasileira de Pediatria, a alternativa que apresenta corretamente esses sinais é:",
    "options": [
      "(A) Hiperatividade marcante, impulsividade, oposição a comandos e dificuldade de atenção sustentada como sinais cardinais.",
      "(B) Marcha tardia, regressão de marcos motores adquiridos, perda de habilidades de linguagem e atraso global como sinais cardinais.",
      "(C) Ausência ou alteração do contato visual, atraso da linguagem, comportamentos repetitivos e interesses restritos.",
      "(D) Hipersensibilidade auditiva, seletividade alimentar acentuada, distúrbio do sono persistente e ansiedade de separação como sinais cardinais."
    ],
    "correctAnswer": 2,
    "explanation": "Os sinais precoces de TEA no segundo ano de vida envolvem a comunicação social e o comportamento: ausência ou pouco contato visual, não atender pelo nome, falta de atenção compartilhada e de gesto de apontar, atraso de linguagem, comportamentos repetitivos e interesses restritos.",
    "commentary": "Hiperatividade e impulsividade (A): sugerem TDAH.\n\nRegressão motora e atraso global (B): sugerem doença neurológica ou metabólica; a regressão no TEA é sobretudo de linguagem e interação.\n\nHipersensibilidade auditiva, seletividade alimentar e sono (D): podem ocorrer no TEA, mas não são os sinais cardinais.",
    "reference": "SBP — Manual de orientação: Transtorno do Espectro do Autismo, 2019",
    "tags": [
      "transtorno do espectro autista",
      "desenvolvimento infantil",
      "sinais de alerta"
    ]
  },
  {
    "id": "opty2027-41",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "As feridas cutâneas no adulto cicatrizam por fases sequenciais e sobrepostas, cada uma com eventos celulares e bioquímicos próprios. Considerando esse processo, é CORRETO afirmar:",
    "options": [
      "(A) A fase inflamatória predomina entre o 14º e o 21º dia, com depósito intenso de colágeno tipo I.",
      "(B) A fase proliferativa caracteriza-se por angiogênese, fibroplasia e formação do tecido de granulação.",
      "(C) A fase de maturação inicia-se nas primeiras 24 horas e tem por característica principal o predomínio neutrofílico.",
      "(D) A força tênsil da ferida é determinada principalmente pela quantidade de tecido adiposo no leito da lesão."
    ],
    "correctAnswer": 1,
    "explanation": "A cicatrização ocorre em fases: hemostasia/inflamatória (primeiros dias, com neutrófilos e depois macrófagos), proliferativa (aprox. 4º a 21º dia: angiogênese, fibroplasia, tecido de granulação, epitelização) e maturação/remodelamento (de 3 semanas a 1 ano ou mais, com troca de colágeno III por I e ganho de força tênsil).",
    "commentary": "Inflamatória no 14º–21º dia (A): a inflamação é dos primeiros dias; o depósito intenso de colágeno é da fase proliferativa e da maturação.\n\nMaturação nas primeiras 24 h com neutrófilos (C): descreve a fase inflamatória.\n\nForça tênsil e tecido adiposo (D): a força tênsil depende do colágeno e de suas ligações cruzadas.",
    "reference": "Sabiston Textbook of Surgery, 21ª ed. — Cicatrização de feridas",
    "tags": [
      "cicatrização",
      "feridas",
      "cirurgia geral"
    ]
  },
  {
    "id": "opty2027-42",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "Paciente, sexo masculino, 25 anos, previamente hígido, apresenta dor abdominal de início periumbilical há 18 horas, com migração para a fossa ilíaca direita, associada a náuseas, anorexia e febre baixa. Ao exame, evidenciam-se defesa muscular voluntária e dor à descompressão na fossa ilíaca direita, com leucocitose e desvio à esquerda. Considerando o quadro descrito, a alternativa que apresenta o diagnóstico mais provável e a conduta indicada é:",
    "options": [
      "(A) Diverticulite aguda; antibioticoterapia ambulatorial com ciprofloxacino e metronidazol como conduta inicial.",
      "(B) Adenite mesentérica; hidratação venosa, sintomáticos e observação clínica em unidade de saúde.",
      "(C) Cólica renal direita; analgesia parenteral e ultrassonografia de vias urinárias como conduta inicial.",
      "(D) Apendicite aguda; apendicectomia videolaparoscópica como conduta de eleição."
    ],
    "correctAnswer": 3,
    "explanation": "Dor periumbilical que migra para a fossa ilíaca direita, anorexia, náuseas, febre baixa, defesa e descompressão dolorosa na FID com leucocitose e desvio: apendicite aguda (escore de Alvarado alto). Tratamento: apendicectomia, preferencialmente videolaparoscópica.",
    "commentary": "Diverticulite (A): acomete tipicamente o sigmoide (fossa ilíaca esquerda) e pacientes mais velhos.\n\nAdenite mesentérica (B): mais comum em crianças, após infecção viral, sem peritonite.\n\nCólica renal (C): dor lombar em cólica irradiada para a virilha, sem irritação peritoneal.",
    "reference": "WSES Jerusalem Guidelines for Acute Appendicitis, 2020",
    "tags": [
      "apendicite aguda",
      "abdome agudo inflamatório",
      "apendicectomia"
    ]
  },
  {
    "id": "opty2027-43",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "As hérnias da parede abdominal apresentam trajetos e pontos de fraqueza anatômicos próprios, que orientam o diagnóstico e a conduta. A partir dessas características, é CORRETO afirmar:",
    "options": [
      "(A) A hérnia inguinal indireta atravessa o anel inguinal interno, lateralmente aos vasos epigástricos inferiores.",
      "(B) A hérnia inguinal direta protrui pelo anel inguinal interno, lateralmente aos vasos epigástricos inferiores.",
      "(C) A hérnia femoral é mais frequente em homens e protrui acima do ligamento inguinal.",
      "(D) A hérnia umbilical em adulto é menor do que 1 cm e a conduta de eleição é o seguimento clínico sem cirurgia."
    ],
    "correctAnswer": 0,
    "explanation": "A hérnia inguinal indireta entra pelo anel inguinal interno (profundo), lateral aos vasos epigástricos inferiores, e percorre o canal inguinal. A direta protrui pelo triângulo de Hesselbach, medial aos vasos epigástricos.",
    "commentary": "Direta pelo anel interno (B): descreve a indireta; a direta é medial aos vasos epigástricos.\n\nHérnia femoral (C): é mais frequente em mulheres e protrui abaixo do ligamento inguinal.\n\nHérnia umbilical (D): em adultos tende a crescer e encarcerar; a cirurgia costuma ser indicada.",
    "reference": "HerniaSurge Group — International guidelines for groin hernia management, 2018",
    "tags": [
      "hérnia inguinal",
      "anatomia da região inguinal",
      "parede abdominal"
    ]
  },
  {
    "id": "opty2027-44",
    "topography": "16",
    "topic": "Perfuração de víscera oca",
    "module": "Cirurgia",
    "text": "Paciente, sexo masculino, 50 anos, etilista e em uso crônico de anti-inflamatórios não esteroidais, chega ao pronto-socorro com dor de início súbito e intensa no andar superior do abdome há 8 horas. Ao exame, apresenta fácies de dor, abdome rígido em tábua e ruídos hidroaéreos abolidos. Diante desse quadro, a alternativa que reúne a hipótese diagnóstica e a conduta inicial é:",
    "options": [
      "(A) Colecistite aguda; antibioticoterapia venosa, analgesia e colecistectomia videolaparoscópica programada.",
      "(B) Pancreatite aguda; hidratação venosa, analgesia e jejum com observação clínica seriada.",
      "(C) Diverticulite aguda complicada; tomografia computadorizada de abdome, antibioticoterapia venosa e avaliação cirúrgica.",
      "(D) Úlcera péptica perfurada; radiografia de tórax em ortostase, antibioticoterapia venosa e laparotomia exploradora."
    ],
    "correctAnswer": 3,
    "explanation": "Dor epigástrica súbita e intensa, abdome em tábua e silêncio abdominal em etilista usuário crônico de AINE: úlcera péptica perfurada. Radiografia de tórax em ortostase mostra pneumoperitônio; conduta: reposição volêmica, antibiótico venoso, IBP e laparotomia (ou laparoscopia) para rafia com omentoplastia.",
    "commentary": "Colecistite (A): dor em hipocôndrio direito, Murphy positivo, sem abdome em tábua.\n\nPancreatite (B): dor em faixa, sem peritonite generalizada súbita.\n\nDiverticulite complicada (C): dor em fossa ilíaca esquerda, em geral de evolução mais lenta.",
    "reference": "WSES Guidelines on Perforated and Bleeding Peptic Ulcer, 2020",
    "tags": [
      "úlcera perfurada",
      "abdome agudo perfurativo",
      "pneumoperitônio"
    ]
  },
  {
    "id": "opty2027-45",
    "topography": "16",
    "topic": "Trauma abdominal",
    "module": "Cirurgia",
    "text": "O atendimento ao trauma abdominal no adulto segue prioridades definidas pelo Advanced Trauma Life Support (ATLS), que orientam a escolha dos métodos diagnósticos conforme a estabilidade hemodinâmica. A respeito desse tema, analise as sentenças:\n\n1. No trauma abdominal contuso, o baço é o órgão sólido mais frequentemente lesado.\n\n2. O lavado peritoneal diagnóstico substituiu a tomografia computadorizada como exame de eleição no paciente estável.\n\n3. O FAST é um exame inicial útil para detectar líquido livre intracavitário no paciente instável.\n\nConsiderando-se as afirmativas como verdadeiras (V) ou falsas (F), a alternativa CORRETA é:",
    "options": [
      "(A) 1-V, 2-V, 3-F.",
      "(B) 1-V, 2-F, 3-V.",
      "(C) 1-F, 2-V, 3-V.",
      "(D) 1-V, 2-F, 3-F."
    ],
    "correctAnswer": 1,
    "explanation": "1 (V): no trauma contuso, o baço é o órgão sólido mais lesado (seguido do fígado). 2 (F): a tomografia é o exame de eleição no paciente estável; o lavado peritoneal caiu em desuso. 3 (V): o FAST é rápido, à beira do leito, e detecta líquido livre no paciente instável.",
    "commentary": "A e C: consideram verdadeira a sentença 2, que inverte os papéis do lavado e da tomografia.\n\nD: considera falsa a sentença 3; o FAST é justamente o exame inicial no instável.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª ed.",
    "tags": [
      "trauma abdominal",
      "FAST",
      "ATLS"
    ]
  },
  {
    "id": "opty2027-46",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "A estimativa da perda volêmica orienta a reposição e a previsão de gravidade no choque hemorrágico do adulto, segundo a classificação do Advanced Trauma Life Support (ATLS). Com base nessa classificação, é CORRETO afirmar:",
    "options": [
      "(A) Classe I corresponde a perda volêmica superior a 40% e cursa com hipotensão grave e oligúria significativa.",
      "(B) Classe II corresponde a perda volêmica superior a 30% e cursa com confusão mental e enchimento capilar lentificado.",
      "(C) Classe III corresponde a perda volêmica de 30% a 40% e cursa com taquicardia significativa, hipotensão e queda do débito urinário.",
      "(D) Classe IV corresponde a perda volêmica de 15% a 30% e cursa com pressão arterial preservada e diurese mantida."
    ],
    "correctAnswer": 2,
    "explanation": "Classificação do ATLS: classe I < 15% de perda (sinais quase normais); II 15–30% (taquicardia leve, PA normal); III 31–40% (taquicardia significativa, hipotensão, queda da diurese, confusão); IV > 40% (taquicardia/bradicardia, hipotensão grave, diurese mínima, letargia).",
    "commentary": "Classe I > 40% (A), classe II > 30% (B) e classe IV 15–30% (D): trocam as faixas de perda volêmica.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª ed.",
    "tags": [
      "choque hemorrágico",
      "ATLS",
      "trauma"
    ]
  },
  {
    "id": "opty2027-47",
    "topography": "3.3",
    "topic": "Colangite aguda",
    "module": "Cirurgia",
    "text": "Paciente, sexo feminino, 52 anos, chega ao pronto-socorro com dor em hipocôndrio direito, febre com calafrios e icterícia. Ao exame, apresenta FC de 118 bpm, PA de 90 x 60 mmHg e confusão mental. A ultrassonografia de abdome evidencia dilatação das vias biliares e imagem sugestiva de cálculo no colédoco distal. Diante desse quadro, a alternativa que contempla a conduta indicada é:",
    "options": [
      "(A) Internação em UTI, antibioticoterapia venosa e colangiopancreatografia retrógrada endoscópica de urgência.",
      "(B) Hidratação venosa, antibioticoterapia oral e colecistectomia videolaparoscópica em curto prazo após estabilização.",
      "(C) Hidratação venosa, analgesia parenteral e colangiorressonância nuclear magnética para investigação diagnóstica.",
      "(D) Hidratação venosa, antibioticoterapia venosa de amplo espectro e nova ultrassonografia abdominal em 48 horas."
    ],
    "correctAnswer": 0,
    "explanation": "Tríade de Charcot (dor, febre com calafrios, icterícia) com hipotensão e confusão mental (pêntade de Reynolds) e coledocolitíase: colangite aguda grave (grau III de Tóquio). Conduta: suporte em UTI, antibiótico venoso e drenagem biliar de urgência, preferencialmente por CPRE.",
    "commentary": "Antibiótico oral e colecistectomia (B): não drena a via biliar obstruída.\n\nColangiorressonância (C): o diagnóstico já está estabelecido; investigar adiaria a drenagem.\n\nNova ultrassonografia em 48 h (D): o paciente grave precisa de drenagem urgente.",
    "reference": "Tokyo Guidelines 2018 (TG18) para colangite aguda",
    "tags": [
      "colangite aguda",
      "pêntade de Reynolds",
      "CPRE"
    ]
  },
  {
    "id": "opty2027-48",
    "topography": "16",
    "topic": "Trauma torácico",
    "module": "Cirurgia",
    "text": "A drenagem torácica com selo d'água é indicada em situações específicas de acometimento pleural, distintas de quadros que dispensam o procedimento. Quanto a essas indicações no adulto, a opção que apresenta a indicação CORRETA é:",
    "options": [
      "(A) Pneumotórax laminar pós-traumático, derrame pleural transudativo crônico e pneumonia bacteriana sem complicação.",
      "(B) Derrame pleural transudativo de pequeno volume, contusão pulmonar isolada e pneumotórax laminar assintomático.",
      "(C) Pneumotórax laminar assintomático, atelectasia pós-operatória e atrito pleural sem derrame associado.",
      "(D) Hemotórax volumoso, pneumotórax aberto e pneumotórax após descompressão de pneumotórax hipertensivo."
    ],
    "correctAnswer": 3,
    "explanation": "A drenagem torácica em selo d'água é indicada em hemotórax volumoso, pneumotórax aberto (após curativo de três pontas) e após descompressão por agulha de pneumotórax hipertensivo, além de empiema e pneumotórax volumoso ou sintomático.",
    "commentary": "Alternativas A, B e C: reúnem situações que dispensam drenagem — pneumotórax laminar assintomático, transudato crônico ou pequeno, pneumonia não complicada, contusão pulmonar isolada, atelectasia, atrito pleural.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª ed.; BTS Pleural Disease Guideline, 2023",
    "tags": [
      "drenagem torácica",
      "hemotórax",
      "pneumotórax"
    ]
  },
  {
    "id": "opty2027-49",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Cirurgia",
    "text": "Paciente, sexo masculino, 60 anos, obeso, apresenta dor no andar superior do abdome irradiada para o dorso, vômitos e desidratação. Os exames revelam amilase de 1.800 U/L, lipase de 1.500 U/L, leucócitos de 18.000/mm³, proteína C-reativa de 240 mg/L e ureia de 65 mg/dL; a ultrassonografia demonstra colelitíase, sem dilatação das vias biliares. Com base nesses achados, a alternativa que apresenta a classificação de gravidade e a conduta inicial é:",
    "options": [
      "(A) Pancreatite aguda leve; internação em enfermaria, hidratação venosa e analgesia parenteral em regime hospitalar.",
      "(B) Pancreatite aguda grave; internação em terapia intensiva, hidratação venosa vigorosa e monitoração contínua.",
      "(C) Pancreatite crônica agudizada; internação hospitalar, hidratação venosa e analgesia parenteral em regime hospitalar.",
      "(D) Colecistite aguda complicada; antibioticoterapia venosa, hidratação venosa e colecistectomia videolaparoscópica em curto prazo."
    ],
    "correctAnswer": 1,
    "explanation": "Pancreatite aguda biliar com sinais de gravidade: PCR de 240 mg/L (> 150 mg/L após 48 h prediz gravidade), ureia elevada (sugere hipovolemia/disfunção renal), leucocitose e desidratação em idoso obeso. Deve ser conduzida como pancreatite potencialmente grave, com internação em terapia intensiva, hidratação vigorosa e controlada e monitorização contínua.",
    "commentary": "Pancreatite leve (A): os marcadores apontam gravidade.\n\nPancreatite crônica agudizada (C): não há história de dor crônica, calcificações ou insuficiência pancreática.\n\nColecistite (D): amilase e lipase acima de 3 vezes o normal definem pancreatite.",
    "reference": "American College of Gastroenterology — Management of Acute Pancreatitis, 2024; Atlanta revisada, 2012",
    "tags": [
      "pancreatite aguda",
      "pancreatite grave",
      "PCR"
    ],
    "alert": "Questão anulada pela banca (motivo não divulgado). Provável causa: pela classificação de Atlanta revisada, pancreatite grave exige falência orgânica persistente por mais de 48 horas, o que o enunciado não descreve. A alternativa B era a do gabarito preliminar e segue como melhor resposta técnica.",
    "annulled": true
  },
  {
    "id": "opty2027-50",
    "topography": "3.1",
    "topic": "Diverticulose/diverticulite",
    "module": "Cirurgia",
    "text": "A doença diverticular do cólon tem distribuição anatômica preferencial e formas de apresentação que definem a conduta, do manejo conservador à indicação cirúrgica. Quanto a essa afecção no adulto, é CORRETO afirmar:",
    "options": [
      "(A) Localização preferencial em ceco e cólon ascendente, e a diverticulite não complicada pode ser tratada com colectomia eletiva.",
      "(B) Localização preferencial em ceco e cólon ascendente, e a diverticulite não complicada pode ser tratada com observação clínica isolada.",
      "(C) Localização preferencial no sigmoide, e a diverticulite não complicada pode ser tratada com antibioticoterapia.",
      "(D) Localização preferencial no sigmoide, e a diverticulite não complicada deve ser tratada com colectomia segmentar precoce."
    ],
    "correctAnswer": 2,
    "explanation": "No Ocidente, a doença diverticular predomina no sigmoide (divertículos de pulsão). A diverticulite não complicada é tratada clinicamente; antibiótico é usado em pacientes selecionados (comorbidades, imunossupressão, sinais sistêmicos), e as diretrizes atuais permitem até observação sem antibiótico em casos leves.",
    "commentary": "Ceco e cólon ascendente (A e B): é o padrão das populações asiáticas, não o predominante.\n\nColectomia precoce na não complicada (D): a cirurgia é reservada às formas complicadas ou recorrentes com impacto na qualidade de vida.",
    "reference": "Sociedade Brasileira de Coloproctologia; ASCRS Clinical Practice Guidelines for Left-sided Colonic Diverticulitis, 2020",
    "tags": [
      "doença diverticular",
      "diverticulite",
      "coloproctologia"
    ]
  },
  {
    "id": "opty2027-51",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "A correção das hérnias inguinais no adulto pode ser feita por diferentes técnicas, com ou sem tela e por via aberta ou laparoscópica. Diante disso, analise as afirmações:\n\nI. A técnica de Bassini fundamenta-se no reparo livre de tensão com tela de polipropileno, sendo considerada o padrão-ouro contemporâneo.\n\nII. A técnica de Lichtenstein emprega tela de polipropileno para reforço da parede posterior do canal inguinal, configurando reparo livre de tensão.\n\nIII. As abordagens laparoscópicas para a herniorrafia inguinal incluem o Acesso Transabdominal Pré-Peritoneal (TAPP) e o Acesso Totalmente Extraperitoneal (TEP).\n\nDessa forma, é CORRETO afirmar:",
    "options": [
      "(A) Apenas a proposição I está correta.",
      "(B) Apenas as proposições I e II estão corretas.",
      "(C) Apenas as proposições I e III estão corretas.",
      "(D) Apenas as proposições II e III estão corretas."
    ],
    "correctAnswer": 3,
    "explanation": "I (incorreta): Bassini é técnica de reparo tecidual com tensão (sutura do tendão conjunto ao ligamento inguinal), sem tela. II (correta): Lichtenstein usa tela de polipropileno para reforçar a parede posterior — reparo livre de tensão, padrão na via aberta. III (correta): as vias laparoscópicas são TAPP e TEP.",
    "commentary": "Alternativas A, B e C: incluem a afirmativa I, que atribui à técnica de Bassini características do reparo com tela.",
    "reference": "HerniaSurge Group — International guidelines for groin hernia management, 2018",
    "tags": [
      "hérnia inguinal",
      "técnica de Lichtenstein",
      "herniorrafia laparoscópica"
    ]
  },
  {
    "id": "opty2027-52",
    "topography": "16",
    "topic": "Obstrução intestinal",
    "module": "Cirurgia",
    "text": "Paciente, sexo feminino, 68 anos, com antecedente de laparotomia prévia, procura o pronto-socorro com dor abdominal em cólica, parada da eliminação de gases e fezes há 36 horas, distensão abdominal e vômitos biliosos. A radiografia simples de abdome demonstra distensão de alças do delgado com níveis hidroaéreos dispostos em escada. Diante do quadro, a alternativa que apresenta a etiologia mais provável e a conduta inicial é:",
    "options": [
      "(A) Obstrução intestinal por bridas; sondagem nasogástrica, hidratação venosa e laparotomia em caso de não resolução.",
      "(B) Volvo de sigmoide; colonoscopia descompressiva de urgência como primeira linha, sem hidratação venosa prévia.",
      "(C) Íleo paralítico secundário; sondagem nasogástrica, hidratação venosa e correção de distúrbios hidroeletrolíticos.",
      "(D) Tumor obstrutivo de cólon; tomografia computadorizada de abdome, hidratação venosa e avaliação cirúrgica eletiva."
    ],
    "correctAnswer": 0,
    "explanation": "Laparotomia prévia, cólicas, parada de eliminação de gases e fezes, vômitos biliosos e níveis hidroaéreos em escada no delgado: obstrução intestinal por bridas (aderências), a causa mais comum de obstrução de delgado. Sem sinais de estrangulamento, o tratamento inicial é conservador: jejum, sonda nasogástrica, hidratação e correção eletrolítica (pode-se usar contraste hidrossolúvel), com cirurgia se não houver resolução ou surgirem sinais de sofrimento.",
    "commentary": "Volvo de sigmoide (B): distende o cólon (imagem em grão de café); e hidratação é sempre necessária.\n\nÍleo paralítico (C): não tem cólica nem níveis em escada, e há ruídos diminuídos sem obstrução mecânica.\n\nTumor de cólon (D): causa obstrução colônica, com quadro mais insidioso.",
    "reference": "WSES Bologna Guidelines on Adhesive Small Bowel Obstruction, 2017 (atualização 2018)",
    "tags": [
      "obstrução intestinal",
      "bridas",
      "abdome agudo obstrutivo"
    ]
  },
  {
    "id": "opty2027-53",
    "topography": "3.1",
    "topic": "Hemorragia digestiva alta",
    "module": "Clínica Médica",
    "text": "O sangramento por varizes esofágicas no paciente cirrótico exige medidas combinadas de suporte hemodinâmico, controle endoscópico e prevenção de complicações. A respeito desse manejo, é CORRETO afirmar:",
    "options": [
      "(A) A terlipressina e a somatostatina compõem o manejo padrão isolado, dispensando o tratamento endoscópico precoce após estabilização.",
      "(B) Drogas vasoativas (terlipressina ou octreotide) associadas a tratamento endoscópico (ligadura elástica) compõem o manejo padrão.",
      "(C) A antibioticoprofilaxia é indicada apenas após confirmação de infecção ativa, com início após hemocultura positiva.",
      "(D) A transfusão de hemácias deve ser realizada com alvo de hemoglobina em torno de 10 g/dL, pelo risco de ressangramento."
    ],
    "correctAnswer": 1,
    "explanation": "No sangramento por varizes esofágicas, o manejo padrão combina droga vasoativa (terlipressina, somatostatina ou octreotide) iniciada já na suspeita, endoscopia em até 12 horas com ligadura elástica, antibioticoprofilaxia (ceftriaxona) e transfusão restritiva.",
    "commentary": "Droga isolada sem endoscopia (A): a ligadura é parte essencial do tratamento.\n\nAntibiótico só com infecção confirmada (C): a profilaxia é indicada para todo cirrótico com hemorragia digestiva, pois reduz infecção, ressangramento e mortalidade.\n\nAlvo de Hb de 10 (D): transfusão liberal aumenta a pressão portal e o ressangramento; o alvo é 7–8 g/dL.",
    "reference": "Baveno VII Consensus, 2022; Sociedade Brasileira de Hepatologia",
    "tags": [
      "varizes esofágicas",
      "hemorragia digestiva alta",
      "cirrose",
      "terlipressina"
    ]
  },
  {
    "id": "opty2027-54",
    "topography": "16",
    "topic": "Trauma torácico",
    "module": "Cirurgia",
    "text": "Paciente, sexo masculino, 35 anos, vítima de colisão automobilística, chega ao pronto-socorro com dispneia intensa, taquicardia, hipotensão e desconforto respiratório progressivo. À ausculta, o murmúrio vesicular está abolido no hemitórax direito, com timpanismo à percussão, turgência jugular e desvio da traqueia para o lado contralateral. Diante desse quadro, a alternativa que reúne o diagnóstico mais provável e a conduta imediata é:",
    "options": [
      "(A) Tamponamento cardíaco; pericardiocentese de urgência e suporte hemodinâmico em sala de emergência.",
      "(B) Hemotórax maciço; drenagem torácica em selo d'água e reposição volêmica vigorosa em sala de emergência.",
      "(C) Contusão pulmonar grave; suporte ventilatório, analgesia e monitoração em unidade de terapia intensiva.",
      "(D) Pneumotórax hipertensivo; descompressão imediata por punção, seguida de drenagem torácica em selo d'água."
    ],
    "correctAnswer": 3,
    "explanation": "Após trauma, dispneia, hipotensão, murmúrio abolido com timpanismo, turgência jugular e desvio de traqueia para o lado oposto: pneumotórax hipertensivo. O diagnóstico é clínico; a conduta é descompressão imediata por agulha (5º espaço intercostal entre linhas axilares anterior e média, no adulto) seguida de drenagem torácica.",
    "commentary": "Tamponamento (A): também causa hipotensão e turgência jugular, mas o murmúrio está preservado e não há desvio de traqueia.\n\nHemotórax maciço (B): a percussão é maciça, e as jugulares costumam estar colabadas.\n\nContusão pulmonar (C): não causa timpanismo nem desvio de traqueia.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª ed.",
    "tags": [
      "pneumotórax hipertensivo",
      "trauma torácico",
      "ATLS"
    ]
  },
  {
    "id": "opty2027-55",
    "topography": "3.1",
    "topic": "Úlcera péptica",
    "module": "Cirurgia",
    "text": "O adenocarcinoma gástrico associa-se a condições predisponentes e a lesões que antecedem sua instalação, relevantes para o rastreamento. No que se refere a esses fatores de risco e lesões precursoras, é CORRETO afirmar:",
    "options": [
      "(A) Infecção crônica por Helicobacter pylori, gastrite atrófica, metaplasia intestinal e displasia gástrica são fatores de risco e/ou lesões precursoras reconhecidas.",
      "(B) Lipoma gástrico, pólipo hiperplásico, pólipo hamartomatoso e cisto de retenção são as principais lesões precursoras do adenocarcinoma gástrico.",
      "(C) Doença do refluxo gastroesofágico erosiva, esôfago de Barrett, hérnia hiatal e esofagite eosinofílica são os principais fatores de risco para adenocarcinoma gástrico.",
      "(D) Síndrome de Lynch, polipose adenomatosa familiar, doença celíaca e síndrome do intestino irritável são fatores de risco modificáveis para adenocarcinoma gástrico."
    ],
    "correctAnswer": 0,
    "explanation": "O adenocarcinoma gástrico do tipo intestinal segue a cascata de Correa: infecção crônica por H. pylori → gastrite atrófica → metaplasia intestinal → displasia → câncer. São fatores de risco e lesões precursoras reconhecidos.",
    "commentary": "Lipoma, pólipo hiperplásico, hamartomatoso e cisto (B): têm potencial maligno baixo ou nulo.\n\nDRGE, Barrett e esofagite (C): são fatores de risco para adenocarcinoma de esôfago/junção, não gástrico distal.\n\nLynch e PAF (D): elevam o risco, mas são condições genéticas, não modificáveis; doença celíaca e intestino irritável não são fatores de risco relevantes.",
    "reference": "INCA — Câncer de estômago; Diretrizes da Sociedade Brasileira de Cirurgia Oncológica",
    "tags": [
      "câncer gástrico",
      "infecção por Helicobacter pylori",
      "lesões precursoras"
    ]
  },
  {
    "id": "opty2027-56",
    "topography": "3.1",
    "topic": "Câncer colorretal",
    "module": "Cirurgia",
    "text": "O tratamento cirúrgico do adenocarcinoma colorretal localizado obedece a princípios oncológicos de margem, abordagem linfonodal e particularidades do reto. Conforme as diretrizes brasileiras de coloproctologia, a alternativa CORRETA é:",
    "options": [
      "(A) Ressecções segmentares com margem oncológica inferior a 1 cm, linfadenectomia restrita e dispensa da excisão do mesorreto no reto.",
      "(B) Ressecção do tumor primário com margens adequadas, linfadenectomia regional e excisão total do mesorreto no reto.",
      "(C) Ressecção tumoral, linfadenectomia restrita e dispensa de quimioterapia adjuvante mesmo em estágio III.",
      "(D) Ressecção tumoral com margens reduzidas, linfadenectomia restrita e dispensa da radioterapia neoadjuvante mesmo em câncer de reto localmente avançado."
    ],
    "correctAnswer": 1,
    "explanation": "A cirurgia curativa do câncer colorretal exige ressecção do tumor com margens adequadas, linfadenectomia regional com ligadura vascular na origem (pelo menos 12 linfonodos examinados) e, no reto, excisão total do mesorreto.",
    "commentary": "Margem < 1 cm e linfadenectomia restrita (A e D): comprometem o resultado oncológico; no reto localmente avançado, a neoadjuvância é indicada.\n\nSem adjuvância no estágio III (C): o estágio III tem indicação de quimioterapia adjuvante.",
    "reference": "Sociedade Brasileira de Coloproctologia; NCCN Guidelines Colon and Rectal Cancer, 2024",
    "tags": [
      "câncer colorretal",
      "excisão total do mesorreto",
      "cirurgia oncológica"
    ]
  },
  {
    "id": "opty2027-57",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "A tireoidectomia total pode cursar com complicações relacionadas a estruturas nervosas, ao metabolismo do cálcio e ao controle hormonal, que exigem reconhecimento precoce. A respeito dessas complicações, analise as sentenças:\n\n1. A lesão do nervo laríngeo recorrente unilateral cursa com rouquidão por paralisia da prega vocal ipsilateral.\n\n2. O hipoparatireoidismo pós-operatório pode manifestar-se por hipocalcemia, parestesias e sinais de Chvostek e Trousseau.\n\n3. A crise tireotóxica pós-operatória é tratada com reposição empírica de levotiroxina endovenosa em altas doses como conduta principal.\n\nConsiderando-se as afirmativas como verdadeiras (V) ou falsas (F), a alternativa CORRETA é:",
    "options": [
      "(A) 1-V, 2-F, 3-V.",
      "(B) 1-F, 2-V, 3-V.",
      "(C) 1-V, 2-V, 3-F.",
      "(D) 1-F, 2-V, 3-F."
    ],
    "correctAnswer": 2,
    "explanation": "1 (V): lesão unilateral do laríngeo recorrente paralisa a prega vocal ipsilateral e causa rouquidão (bilateral pode causar obstrução de via aérea). 2 (V): o hipoparatireoidismo pós-operatório causa hipocalcemia, parestesias periorais e sinais de Chvostek e Trousseau. 3 (F): a crise tireotóxica é tratada com betabloqueador, tionamida, iodo (após a tionamida), corticoide e suporte — levotiroxina pioraria o quadro.",
    "commentary": "A e B: consideram verdadeira a sentença 3, que propõe dar hormônio tireoidiano numa crise de excesso de hormônio.\n\nD: considera falsa a sentença 1, que descreve corretamente a lesão do recorrente.",
    "reference": "Sociedade Brasileira de Cirurgia de Cabeça e Pescoço; ATA Guidelines for Hyperthyroidism, 2016",
    "tags": [
      "tireoidectomia",
      "hipoparatireoidismo",
      "nervo laríngeo recorrente"
    ]
  },
  {
    "id": "opty2027-58",
    "topography": "8",
    "topic": "Obesidade",
    "module": "Cirurgia",
    "text": "A indicação de cirurgia bariátrica no adulto baseia-se no índice de massa corporal, na presença de comorbidades e na resposta ao tratamento clínico prévio. Conforme as indicações clássicas do Conselho Federal de Medicina e da Sociedade Brasileira de Cirurgia Bariátrica e Metabólica, a opção que apresenta os critérios CORRETOS é:",
    "options": [
      "(A) IMC entre 25 e 29,9 kg/m² ou IMC ≥ 30 kg/m² associado a comorbidades, em adultos com falha do tratamento clínico por no mínimo 1 ano.",
      "(B) IMC ≥ 30 kg/m² ou IMC ≥ 32 kg/m² associado a comorbidades, em adultos com falha do tratamento clínico por no mínimo 6 meses.",
      "(C) IMC ≥ 35 kg/m² ou IMC ≥ 30 kg/m² associado a comorbidades, em adultos com falha do tratamento clínico por no mínimo 3 meses.",
      "(D) IMC ≥ 40 kg/m² ou IMC ≥ 35 kg/m² associado a comorbidades, em adultos com falha do tratamento clínico por no mínimo 2 anos."
    ],
    "correctAnswer": 3,
    "explanation": "Pelas indicações clássicas (Resolução CFM 2.131/2015 e SBCBM), a cirurgia bariátrica é indicada com IMC ≥ 40 kg/m², ou IMC ≥ 35 kg/m² com comorbidades, após pelo menos 2 anos de tratamento clínico sem sucesso. A resolução CFM 2.429/2025 ampliou as indicações (IMC ≥ 30 com comorbidades graves em casos selecionados), mas a questão pede as indicações clássicas.",
    "commentary": "Alternativas A, B e C: trazem IMC e tempos de tratamento clínico que não correspondem aos critérios clássicos.",
    "reference": "Resolução CFM nº 2.131/2015; SBCBM",
    "tags": [
      "cirurgia bariátrica",
      "obesidade",
      "indicações cirúrgicas"
    ],
    "alert": "Questão anulada pela banca (motivo não divulgado). Provável causa: a Resolução CFM nº 2.429/2025 revogou as resoluções de 2015 e 2017 e ampliou as indicações de cirurgia bariátrica. A alternativa D reproduz os critérios clássicos e era a do gabarito preliminar.",
    "annulled": true
  },
  {
    "id": "opty2027-59",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "As complicações pós-operatórias em cirurgia geral englobam eventos da ferida, infecções do sítio cirúrgico e repercussões respiratórias, com critérios próprios de classificação. Diante disso, analise as afirmações:\n\nI. A deiscência da ferida operatória pode decorrer de falha técnica do fechamento, infecção, aumento da pressão intra-abdominal e fatores que comprometem a cicatrização.\n\nII. A infecção do sítio cirúrgico superficial, segundo o CDC, acomete a fáscia e o plano muscular.\n\nIII. A atelectasia é causa frequente de febre nas primeiras 48 horas do pós-operatório de cirurgia abdominal.\n\nDessa forma, é CORRETO afirmar:",
    "options": [
      "(A) Apenas a proposição II está correta.",
      "(B) Apenas as proposições I e II estão corretas.",
      "(C) Apenas as proposições I e III estão corretas.",
      "(D) Todas as proposições estão corretas."
    ],
    "correctAnswer": 2,
    "explanation": "I (correta): deiscência decorre de falha técnica, infecção, aumento da pressão intra-abdominal e fatores que prejudicam a cicatrização (desnutrição, corticoide, diabetes). II (incorreta): a infecção superficial, pelo CDC, acomete apenas pele e subcutâneo; fáscia e músculo definem a infecção profunda. III (correta): a atelectasia é causa frequente de febre nas primeiras 48 horas (embora a associação causal seja discutida).",
    "commentary": "Alternativas A, B e D: incluem a afirmativa II, que descreve a infecção incisional profunda e não a superficial.",
    "reference": "CDC/NHSN — Surgical Site Infection Event, 2024; ANVISA — Critérios diagnósticos de IRAS",
    "tags": [
      "complicações pós-operatórias",
      "infecção do sítio cirúrgico",
      "febre pós-operatória"
    ]
  },
  {
    "id": "opty2027-60",
    "topography": "2.1",
    "topic": "Embolia pulmonar",
    "module": "Cirurgia",
    "text": "A prevenção do tromboembolismo venoso no paciente cirúrgico considera a estratificação de risco e a escolha entre métodos farmacológicos e mecânicos. Conforme as diretrizes brasileiras e o escore de Caprini, é CORRETO afirmar:",
    "options": [
      "(A) A profilaxia farmacológica com heparina de baixo peso molecular ou heparina não fracionada é indicada em pacientes de risco moderado a alto, na ausência de contraindicações.",
      "(B) A profilaxia farmacológica com fondaparinux subcutâneo é a primeira escolha em pacientes cirúrgicos de risco moderado a alto.",
      "(C) Os métodos mecânicos (compressão pneumática intermitente, meias elásticas) substituem a profilaxia farmacológica em pacientes de alto risco.",
      "(D) A deambulação precoce no pós-operatório dispensa o uso de métodos mecânicos adjuvantes em pacientes de alto risco hemorrágico."
    ],
    "correctAnswer": 0,
    "explanation": "Pela estratificação de Caprini, pacientes de risco moderado a alto, sem contraindicação, recebem profilaxia farmacológica com heparina de baixo peso molecular ou heparina não fracionada; métodos mecânicos são associados no alto risco ou usados isoladamente quando há risco hemorrágico.",
    "commentary": "Fondaparinux como primeira escolha (B): é alternativa, não primeira linha.\n\nMétodos mecânicos substituindo a farmacológica no alto risco (C): são complementares; substituem apenas quando há contraindicação à anticoagulação.\n\nDeambulação dispensando métodos mecânicos no alto risco hemorrágico (D): nesse cenário os métodos mecânicos são justamente a profilaxia indicada.",
    "reference": "ACCP/CHEST Prevention of VTE in Nonorthopedic Surgical Patients, 2012; Diretrizes brasileiras de profilaxia de TEV (SBACV)",
    "tags": [
      "tromboembolismo venoso",
      "profilaxia",
      "escore de Caprini"
    ]
  },
  {
    "id": "opty2027-61",
    "topography": "5.1",
    "topic": "Infertilidade",
    "module": "Ginecologia e Obstetrícia",
    "text": "O ciclo menstrual resulta da interação coordenada entre o eixo hipotálamo-hipófise-ovariano e o endométrio, com eventos hormonais sequenciais. A respeito do ciclo menstrual normal da mulher em idade reprodutiva, é CORRETO afirmar:",
    "options": [
      "(A) A fase folicular é marcada pelo predomínio da progesterona, secretada pelo corpo lúteo após a ovulação.",
      "(B) O pico de LH é o evento desencadeador da ovulação, ocorrendo aproximadamente 24 a 36 horas antes da liberação ovular.",
      "(C) A fase lútea é marcada pelo crescimento folicular e pela elevação dos níveis séricos de estradiol como evento principal.",
      "(D) A duração média da fase lútea apresenta variabilidade ampla entre os ciclos e entre as mulheres, em geral de 5 a 7 dias."
    ],
    "correctAnswer": 1,
    "explanation": "O pico de LH desencadeia a ovulação, que ocorre cerca de 24 a 36 horas após o início do pico (10–12 horas após o pico máximo).",
    "commentary": "Fase folicular com progesterona (A): a progesterona predomina na fase lútea; a folicular é estrogênica.\n\nFase lútea com crescimento folicular (C): o crescimento folicular e a subida do estradiol caracterizam a fase folicular.\n\nFase lútea de 5–7 dias e variável (D): a fase lútea é a mais constante, em torno de 14 dias; a variabilidade do ciclo vem da fase folicular.",
    "reference": "Speroff Clinical Gynecologic Endocrinology, 9ª ed.; FEBRASGO",
    "tags": [
      "ciclo menstrual",
      "ovulação",
      "LH"
    ]
  },
  {
    "id": "opty2027-62",
    "topography": "5.1",
    "topic": "Síndrome dos ovários policísticos",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, sexo feminino, 24 anos, com ciclos menstruais irregulares há 4 anos, acne facial, hirsutismo (escore de Ferriman-Gallwey de 12) e IMC de 31 kg/m². A ultrassonografia transvaginal demonstra ovários com múltiplos folículos antrais (mais de 20 por ovário) e volume ovariano de 12 cm³. Com base nesse quadro, a alternativa que apresenta o diagnóstico mais provável e a conduta é:",
    "options": [
      "(A) Síndrome dos ovários policísticos; mudança de estilo de vida e contraceptivo combinado oral.",
      "(B) Insuficiência ovariana primária; dosagem de FSH em duas amostras e reposição hormonal conforme critérios.",
      "(C) Hiperprolactinemia idiopática; dosagem seriada de prolactina e agonista dopaminérgico em casos confirmados.",
      "(D) Hiperplasia adrenal congênita de início tardio; dosagem de 17-hidroxiprogesterona e corticoterapia em casos confirmados."
    ],
    "correctAnswer": 0,
    "explanation": "Ciclos irregulares (disfunção ovulatória), hiperandrogenismo clínico (acne, hirsutismo com Ferriman-Gallwey 12) e morfologia policística (≥ 20 folículos por ovário, volume > 10 cm³): preenche os três critérios de Rotterdam para síndrome dos ovários policísticos. Sem desejo de gestação, a conduta é mudança de estilo de vida (perda de peso) e contraceptivo combinado oral, que regula o ciclo e reduz o hiperandrogenismo.",
    "commentary": "Insuficiência ovariana primária (B): cursa com amenorreia e hipoestrogenismo, ovários com poucos folículos.\n\nHiperprolactinemia (C): causa irregularidade menstrual e galactorreia, sem hiperandrogenismo nem ovários policísticos.\n\nHAC não clássica (D): é diagnóstico diferencial a excluir com 17-OH-progesterona, mas o quadro completo sugere SOP.",
    "reference": "International Evidence-based Guideline for PCOS, 2023; FEBRASGO",
    "tags": [
      "síndrome dos ovários policísticos",
      "critérios de Rotterdam",
      "hirsutismo"
    ]
  },
  {
    "id": "opty2027-63",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Os métodos contraceptivos disponíveis no SUS variam quanto à duração, à composição hormonal e às indicações específicas. Conforme a FEBRASGO e o Ministério da Saúde, quanto a esses métodos, é CORRETO afirmar:",
    "options": [
      "(A) A laqueadura tubária é considerada método reversível, com elevada eficácia em mulheres que desejam contracepção temporária.",
      "(B) Os anticoncepcionais combinados orais são indicados de rotina em tabagistas com mais de 35 anos, sem restrições.",
      "(C) O implante subdérmico de etonogestrel é método hormonal de curta duração, com eficácia comparável aos preservativos.",
      "(D) O DIU de cobre é método de longa duração, não hormonal, com elevada eficácia contraceptiva e duração de até 10 anos."
    ],
    "correctAnswer": 3,
    "explanation": "O DIU de cobre é contraceptivo reversível de longa duração (LARC), não hormonal, com falha < 1% ao ano e duração de até 10 anos (TCu 380A), disponível no SUS.",
    "commentary": "Laqueadura reversível (A): é método definitivo.\n\nCOC em tabagistas > 35 anos (B): é categoria 3–4 da OMS (contraindicado), pelo risco cardiovascular.\n\nImplante de curta duração (C): o implante de etonogestrel dura 3 anos e é o método reversível mais eficaz, muito superior ao preservativo.",
    "reference": "FEBRASGO — Manual de anticoncepção, 2021; OMS — Critérios médicos de elegibilidade, 2015",
    "tags": [
      "anticoncepção",
      "DIU de cobre",
      "LARC"
    ]
  },
  {
    "id": "opty2027-64",
    "topography": "5.1",
    "topic": "Doença inflamatória pélvica",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, sexo feminino, 22 anos, sexualmente ativa e sem uso de método de barreira, apresenta dor pélvica há 5 dias, febre, leucorreia purulenta, dor à mobilização do colo uterino e dor à palpação dos anexos, sem sinais de irritação peritoneal generalizada nem massas anexiais à ultrassonografia. Conforme as diretrizes brasileiras, a alternativa que apresenta a conduta inicial adequada é:",
    "options": [
      "(A) Antibioticoterapia oral em monoterapia com penicilina benzatina, com seguimento ambulatorial em 30 dias.",
      "(B) Antibioticoterapia empírica de amplo espectro com cobertura para Neisseria gonorrhoeae, Chlamydia trachomatis e anaeróbios.",
      "(C) Antibioticoterapia empírica com cobertura restrita a Escherichia coli, sem associação a anti-anaeróbio.",
      "(D) Antibioticoterapia empírica em monoterapia com cefalexina oral, com seguimento ambulatorial em 7 dias."
    ],
    "correctAnswer": 1,
    "explanation": "Dor pélvica, febre, corrimento purulento, dor à mobilização do colo e anexos: doença inflamatória pélvica, sem critérios de gravidade (sem abscesso ou peritonite). O tratamento empírico deve cobrir gonococo, clamídia e anaeróbios — ex.: ceftriaxona 500 mg IM dose única + doxiciclina 100 mg 12/12 h por 14 dias + metronidazol 500 mg 12/12 h por 14 dias.",
    "commentary": "Penicilina benzatina (A): trata sífilis, não DIP.\n\nCobertura só para E. coli (C) e cefalexina isolada (D): não cobrem os principais agentes (gonococo, clamídia, anaeróbios).",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST, 2022",
    "tags": [
      "doença inflamatória pélvica",
      "IST",
      "antibioticoterapia"
    ]
  },
  {
    "id": "opty2027-65",
    "topography": "5.1",
    "topic": "Vaginose bacteriana",
    "module": "Ginecologia e Obstetrícia",
    "text": "As vulvovaginites estão entre as queixas ginecológicas mais frequentes e têm apresentação clínica e etiologia distintas. A respeito das vulvovaginites mais frequentes na mulher em idade reprodutiva, analise as sentenças:\n\n1. A tricomoníase é causada por fungo do gênero Candida e cursa classicamente com corrimento branco e grumoso, tipo leite coalhado, e prurido vulvar intenso.\n\n2. A candidíase vulvovaginal cursa com prurido vulvar intenso e corrimento branco e grumoso (tipo leite coalhado), sem odor fétido, e tem como tratamento de primeira linha os antifúngicos azólicos.\n\n3. A vaginose bacteriana cursa com corrimento acinzentado e fluido, odor fétido (peixe podre), teste das aminas positivo e presença de clue cells à bacterioscopia.\n\nConsiderando-se as afirmativas como verdadeiras (V) ou falsas (F), a alternativa CORRETA é:",
    "options": [
      "(A) 1-V, 2-F, 3-V.",
      "(B) 1-V, 2-V, 3-F.",
      "(C) 1-F, 2-V, 3-V.",
      "(D) 1-F, 2-V, 3-F."
    ],
    "correctAnswer": 2,
    "explanation": "1 (F): a tricomoníase é causada pelo protozoário Trichomonas vaginalis, com corrimento amarelo-esverdeado bolhoso e colo em framboesa; o corrimento grumoso descrito é da candidíase. 2 (V): candidíase tem prurido intenso, corrimento branco grumoso sem odor e trata-se com azólicos. 3 (V): vaginose bacteriana tem corrimento acinzentado fluido, odor de peixe, teste das aminas positivo e clue cells (critérios de Amsel).",
    "commentary": "A e B: consideram verdadeira a sentença 1, que atribui à tricomoníase o agente e o quadro da candidíase.\n\nD: considera falsa a sentença 3, que descreve corretamente a vaginose.",
    "reference": "Ministério da Saúde — PCDT IST, 2022; FEBRASGO — Vulvovaginites",
    "tags": [
      "vulvovaginites",
      "candidíase",
      "vaginose bacteriana",
      "tricomoníase"
    ]
  },
  {
    "id": "opty2027-66",
    "topography": "5.1",
    "topic": "Climatério e menopausa",
    "module": "Ginecologia e Obstetrícia",
    "text": "O climatério decorre do declínio progressivo da função ovariana e cursa com alterações hormonais e clínicas características. Quanto a essas alterações na mulher, é CORRETO afirmar:",
    "options": [
      "(A) O climatério caracteriza-se por queda da função ovariana, com redução do estradiol e elevação do FSH na pós-menopausa.",
      "(B) A insuficiência ovariana primária é definida pela ausência de ciclos menstruais por mais de 12 meses após os 50 anos.",
      "(C) A menopausa fisiológica ocorre habitualmente entre 35 e 40 anos de idade, com queda do estradiol e elevação do FSH.",
      "(D) Os fogachos são manifestações classicamente relacionadas ao climatério, decorrentes de elevação aguda da progesterona sérica."
    ],
    "correctAnswer": 0,
    "explanation": "O climatério resulta do esgotamento folicular: o estradiol cai e, pela perda do feedback negativo (e da inibina), o FSH se eleva — achado marcante na pós-menopausa.",
    "commentary": "Insuficiência ovariana primária (B): é a perda da função ovariana antes dos 40 anos.\n\nMenopausa entre 35 e 40 anos (C): a idade média é por volta de 50 anos (45–55).\n\nFogachos por elevação da progesterona (D): decorrem da queda do estrogênio, que altera o centro termorregulador hipotalâmico.",
    "reference": "FEBRASGO — Climatério; North American Menopause Society, 2022",
    "tags": [
      "climatério",
      "menopausa",
      "FSH"
    ]
  },
  {
    "id": "opty2027-67",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, sexo feminino, 32 anos, sem antecedentes familiares de câncer de mama, apresenta há 3 meses nódulo mamário palpável, móvel, de consistência fibroelástica, contornos regulares e indolor, no quadrante superolateral da mama esquerda. A ultrassonografia mamária demonstra nódulo sólido, oval, paralelo à pele, com margens circunscritas, classificado como BI-RADS 3. Diante desse quadro, a alternativa CORRETA quanto à conduta é:",
    "options": [
      "(A) Biópsia incisional por agulha grossa imediata, dada a presença de nódulo palpável em mulher jovem.",
      "(B) Acompanhamento clínico e ultrassonográfico em 6 meses, considerando a baixa probabilidade de malignidade.",
      "(C) Punção aspirativa por agulha fina seguida de quimioterapia neoadjuvante diante de citologia atípica.",
      "(D) Ressonância magnética de mama de urgência seguida de biópsia direcionada pelo achado de imagem."
    ],
    "correctAnswer": 1,
    "explanation": "Nódulo mamário móvel, fibroelástico, de contornos regulares em mulher de 32 anos, com ultrassonografia BI-RADS 3 (oval, paralelo à pele, margens circunscritas — provável fibroadenoma): risco de malignidade ≤ 2%. A conduta é controle clínico e ultrassonográfico em 6 meses.",
    "commentary": "Biópsia imediata (A): pode ser considerada por preferência da paciente ou crescimento da lesão, mas não é a conduta padrão para BI-RADS 3.\n\nPAAF e quimioterapia (C): conduta desproporcional e sem base diagnóstica.\n\nRessonância urgente (D): não é indicada para lesão provavelmente benigna.",
    "reference": "ACR BI-RADS Atlas, 5ª ed.; FEBRASGO — Nódulos mamários",
    "tags": [
      "nódulo mamário",
      "BI-RADS",
      "fibroadenoma"
    ]
  },
  {
    "id": "opty2027-68",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "O rastreamento do câncer do colo uterino no Brasil define a população-alvo, o método e a periodicidade do exame. Conforme as diretrizes do Instituto Nacional do Câncer (INCA) e do Ministério da Saúde, a alternativa que descreve corretamente esse rastreamento é:",
    "options": [
      "(A) Citologia oncótica em mulheres de 25 a 64 anos com vida sexual ativa, com periodicidade trienal após dois exames anuais normais.",
      "(B) Citologia oncótica em mulheres de 35 a 70 anos com vida sexual ativa, com periodicidade semestral após dois exames anuais normais.",
      "(C) Citologia oncótica em mulheres de 15 a 50 anos com vida sexual ativa, com periodicidade bienal após dois exames anuais normais.",
      "(D) Citologia oncótica em mulheres de 18 a 60 anos com vida sexual ativa, com periodicidade anual após dois exames anuais normais."
    ],
    "correctAnswer": 0,
    "explanation": "Pelas diretrizes do INCA (2016), o rastreamento citológico é feito em mulheres de 25 a 64 anos que já iniciaram vida sexual, a cada 3 anos após dois exames anuais consecutivos normais.",
    "commentary": "Alternativas B, C e D: trazem faixas etárias e intervalos que não correspondem às diretrizes.",
    "reference": "INCA — Diretrizes brasileiras para o rastreamento do câncer do colo do útero, 2ª ed., 2016",
    "tags": [
      "câncer do colo do útero",
      "rastreamento",
      "citologia oncótica"
    ],
    "alert": "Atualização: em 2025 o Ministério da Saúde começou a substituir a citologia pelo teste de DNA-HPV (25 a 64 anos, a cada 5 anos se negativo). A questão cobra a diretriz citológica de 2016."
  },
  {
    "id": "opty2027-69",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, sexo feminino, 48 anos, apresenta sangramento pós-coital há 2 meses, secreção vaginal serossanguinolenta e dor pélvica. O exame especular evidencia lesão exofítica friável no colo uterino, com sangramento ao toque, e a biópsia confirma carcinoma escamoso invasivo do colo uterino. Com base nesse quadro, a alternativa que apresenta a conduta inicial é:",
    "options": [
      "(A) Histerectomia simples extrafascial após estadiamento clínico, mesmo em estágios localmente avançados.",
      "(B) Quimioterapia adjuvante isolada após estadiamento, sem indicação de radioterapia em estágios localmente avançados.",
      "(C) Estadiamento clínico (Federação Internacional de Ginecologia e Obstetrícia) com exames de imagem e laboratoriais, e tratamento conforme o estágio clínico.",
      "(D) Conização do colo uterino como conduta definitiva, mesmo em estágios mais avançados do câncer invasor."
    ],
    "correctAnswer": 2,
    "explanation": "Diante de câncer de colo invasivo confirmado por biópsia, o passo inicial é o estadiamento FIGO (exame clínico complementado por imagem — ressonância pélvica, tomografia ou PET — e exames laboratoriais), e o tratamento é definido pelo estágio: cirurgia nos estágios iniciais, quimiorradiação nos localmente avançados.",
    "commentary": "Histerectomia simples em doença avançada (A): estágios localmente avançados são tratados com quimiorradiação.\n\nQuimioterapia adjuvante isolada sem radioterapia (B): o padrão nos localmente avançados é quimiorradioterapia concomitante.\n\nConização definitiva (D): só cabe em estágio IA1 selecionado.",
    "reference": "FIGO Staging of Cancer of the Cervix Uteri, 2018; INCA",
    "tags": [
      "câncer do colo do útero",
      "estadiamento FIGO",
      "oncologia ginecológica"
    ]
  },
  {
    "id": "opty2027-70",
    "topography": "5.1",
    "topic": "Endometriose",
    "module": "Ginecologia e Obstetrícia",
    "text": "A endometriose pélvica cursa com dor e infertilidade e exige abordagem diagnóstica e terapêutica criteriosa. Conforme a FEBRASGO, a alternativa CORRETA a respeito do diagnóstico e do tratamento da endometriose na mulher em idade reprodutiva é:",
    "options": [
      "(A) Trata-se de afecção sem relação com o estímulo estrogênico, cujas manifestações independem do ciclo menstrual e não regridem após a menopausa.",
      "(B) Tratamento clínico com hormônios; cirurgia indicada em casos refratários ou em situações clínicas específicas.",
      "(C) Ressonância magnética como exame inicial preferencial, com ultrassonografia pélvica especializada reservada à confirmação diagnóstica.",
      "(D) Laparotomia exploradora como abordagem inicial em casos com dor pélvica crônica, antes do tratamento clínico."
    ],
    "correctAnswer": 1,
    "explanation": "A endometriose é estrogênio-dependente. O tratamento de primeira linha da dor é clínico (progestagênios, contraceptivos combinados contínuos, DIU de levonorgestrel); a cirurgia (laparoscópica) fica para refratários, endometriomas volumosos, lesões que comprometem órgãos (intestino, ureter) ou infertilidade em situações específicas.",
    "commentary": "Sem relação com estrogênio (A): a doença depende do estrogênio e tende a regredir após a menopausa.\n\nRessonância como exame inicial (C): a ultrassonografia transvaginal com preparo intestinal é o exame de primeira linha; a ressonância é complementar.\n\nLaparotomia inicial (D): não é a abordagem inicial; quando necessária, a cirurgia é laparoscópica.",
    "reference": "FEBRASGO — Endometriose, 2021; ESHRE Guideline: Endometriosis, 2022",
    "tags": [
      "endometriose",
      "dor pélvica crônica",
      "progestagênios"
    ]
  },
  {
    "id": "opty2027-71",
    "topography": "5.1",
    "topic": "Sangramento uterino anormal",
    "module": "Ginecologia e Obstetrícia",
    "text": "O sangramento uterino anormal na mulher em idade reprodutiva é sistematizado pela classificação PALM-COEIN da Federação Internacional de Ginecologia e Obstetrícia (FIGO). Diante disso, analise as afirmações:\n\nI. A classificação PALM-COEIN contempla tanto causas estruturais quanto não estruturais do sangramento uterino anormal.\n\nII. As causas estruturais (PALM) incluem pólipo, adenomiose, leiomioma e malignidade/hiperplasia endometrial.\n\nIII. As causas não estruturais (COEIN) limitam-se à coagulopatia e à disfunção ovulatória, não incluindo causas iatrogênicas ou endometriais.\n\nDessa forma, é CORRETO afirmar:",
    "options": [
      "(A) Apenas a proposição I está correta.",
      "(B) Apenas a proposição II está correta.",
      "(C) Apenas as proposições I e II estão corretas.",
      "(D) Apenas as proposições II e III estão corretas."
    ],
    "correctAnswer": 2,
    "explanation": "I (correta): o sistema PALM-COEIN separa causas estruturais (PALM) das não estruturais (COEIN). II (correta): PALM = Pólipo, Adenomiose, Leiomioma, Malignidade/hiperplasia. III (incorreta): COEIN = Coagulopatia, disfunção Ovulatória, Endometrial, Iatrogênica e Não classificada.",
    "commentary": "Alternativas A, B e D: deixam de considerar uma afirmativa correta (I ou II) ou incluem a III, que omite as causas endometriais e iatrogênicas.",
    "reference": "Munro MG et al. FIGO classification system (PALM-COEIN), 2018; FEBRASGO",
    "tags": [
      "sangramento uterino anormal",
      "PALM-COEIN"
    ]
  },
  {
    "id": "opty2027-72",
    "topography": "5.1",
    "topic": "Câncer de endométrio",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, sexo feminino, 62 anos, pós-menopáusica há 12 anos, obesa, hipertensa e diabética, refere sangramento vaginal há 2 meses. A ultrassonografia transvaginal demonstra eco endometrial de 12 mm. Com base nesse quadro, a alternativa que apresenta a hipótese diagnóstica principal e a conduta inicial é:",
    "options": [
      "(A) Mioma submucoso pediculado; histerossonografia diagnóstica e ressecção histeroscópica como conduta inicial.",
      "(B) Câncer de endométrio como hipótese principal; histeroscopia diagnóstica com biópsia endometrial como conduta inicial.",
      "(C) Atrofia endometrial fisiológica; histeroscopia diagnóstica com biópsia endometrial para confirmação histopatológica.",
      "(D) Pólipo endometrial benigno; polipectomia histeroscópica diagnóstica e terapêutica como conduta inicial."
    ],
    "correctAnswer": 1,
    "explanation": "Sangramento pós-menopausa em mulher obesa, hipertensa e diabética (fatores de risco por exposição estrogênica) com eco endometrial de 12 mm (> 4 mm): a principal hipótese é câncer de endométrio, e a conduta é obter histologia — histeroscopia com biópsia dirigida.",
    "commentary": "Mioma submucoso (A) e pólipo (D): são diferenciais, mas o perfil de risco e a necessidade de excluir câncer orientam a investigação histológica, não uma conduta terapêutica direta.\n\nAtrofia (C): costuma ter endométrio fino (≤ 4 mm); com 12 mm a atrofia não é a hipótese principal.",
    "reference": "FEBRASGO — Câncer de endométrio; ACOG Committee Opinion 734",
    "tags": [
      "câncer de endométrio",
      "sangramento pós-menopausa",
      "histeroscopia"
    ]
  },
  {
    "id": "opty2027-73",
    "topography": "5.1",
    "topic": "Mioma uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "A miomatose uterina varia em localização, tamanho e repercussão clínica, o que orienta a conduta. Quanto à miomatose uterina na mulher em idade reprodutiva, é CORRETO afirmar:",
    "options": [
      "(A) Os miomas submucosos são frequentemente associados a sangramento uterino anormal e infertilidade, conforme a localização e o tamanho.",
      "(B) A ressonância magnética é exame inicial de rotina em mulheres assintomáticas, antes da ultrassonografia pélvica.",
      "(C) A histerectomia total é tratamento de primeira linha em mulheres jovens com prole incompleta e miomas sintomáticos.",
      "(D) Os miomas intramurais são fortemente associados a infertilidade primária, mesmo quando inferiores a 3 cm e sem distorção da cavidade."
    ],
    "correctAnswer": 0,
    "explanation": "Os miomas submucosos (que deformam a cavidade) são os mais associados a sangramento uterino aumentado e a infertilidade/abortamento; a ressecção histeroscópica melhora esses desfechos.",
    "commentary": "Ressonância como exame inicial (B): a ultrassonografia pélvica é o exame inicial; a RM é complementar.\n\nHisterectomia em jovens com prole incompleta (C): o tratamento deve preservar a fertilidade (miomectomia, tratamento clínico).\n\nIntramurais pequenos (D): miomas intramurais pequenos, sem distorção da cavidade, têm efeito incerto ou pequeno na fertilidade.",
    "reference": "FEBRASGO — Miomatose uterina, 2021",
    "tags": [
      "miomatose uterina",
      "mioma submucoso",
      "infertilidade"
    ]
  },
  {
    "id": "opty2027-74",
    "topography": "5.1",
    "topic": "Câncer de ovário",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, sexo feminino, 65 anos, pós-menopáusica, apresenta distensão abdominal progressiva há 4 meses, saciedade precoce, perda ponderal e ascite ao exame físico. A ultrassonografia transvaginal demonstra massa anexial complexa, sólido-cística, com componente sólido predominante, e o CA-125 sérico está significativamente elevado. Diante desse quadro, a alternativa CORRETA quanto à hipótese diagnóstica e à conduta inicial é:",
    "options": [
      "(A) Tumor ovariano benigno (cistoadenoma seroso); anexectomia laparoscópica programada sem estadiamento oncológico.",
      "(B) Tumor ovariano borderline; anexectomia unilateral isolada sem avaliação oncológica complementar.",
      "(C) Tumor ovariano metastático de origem digestiva; quimioterapia paliativa isolada sem avaliação cirúrgica.",
      "(D) Câncer de ovário epitelial; encaminhamento à oncologia ginecológica para estadiamento cirúrgico com citorredução."
    ],
    "correctAnswer": 3,
    "explanation": "Mulher pós-menopausa com distensão abdominal, saciedade precoce, perda de peso, ascite, massa anexial complexa predominantemente sólida e CA-125 muito elevado: câncer epitelial de ovário avançado. Conduta: encaminhar à oncologia ginecológica para estadiamento cirúrgico e citorredução máxima (ou quimioterapia neoadjuvante seguida de cirurgia de intervalo, quando a ressecção primária não é viável).",
    "commentary": "Cistoadenoma benigno (A) e tumor borderline (B): o quadro com ascite, componente sólido e CA-125 alto aponta para malignidade; cirurgia sem estadiamento é inadequada.\n\nMetástase digestiva com quimioterapia isolada (C): é diferencial (tumor de Krukenberg), mas exige avaliação; dispensar a cirurgia não é a conduta inicial.",
    "reference": "FEBRASGO — Câncer de ovário; NCCN Guidelines Ovarian Cancer, 2024",
    "tags": [
      "câncer de ovário",
      "CA-125",
      "massa anexial"
    ]
  },
  {
    "id": "opty2027-75",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Ginecologia e Obstetrícia",
    "text": "O rastreamento populacional do câncer de mama no SUS estabelece o método de imagem, a faixa etária e a periodicidade. Conforme as diretrizes do Ministério da Saúde, a alternativa CORRETA quanto a esse rastreamento em mulheres de risco habitual é:",
    "options": [
      "(A) Ultrassonografia mamária bienal em mulheres entre 50 e 69 anos como método de imagem populacional.",
      "(B) Mamografia anual de rastreamento em mulheres entre 50 e 69 anos como método de imagem populacional.",
      "(C) Mamografia bienal de rastreamento em mulheres entre 50 e 69 anos como método de imagem populacional.",
      "(D) Ressonância magnética mamária bienal em mulheres entre 50 e 69 anos como método de imagem populacional."
    ],
    "correctAnswer": 2,
    "explanation": "O Ministério da Saúde/INCA recomenda mamografia de rastreamento a cada 2 anos para mulheres de 50 a 69 anos de risco habitual.",
    "commentary": "Ultrassonografia (A) e ressonância (D): não são métodos de rastreamento populacional.\n\nMamografia anual (B): a periodicidade recomendada pelo MS é bienal.",
    "reference": "INCA — Diretrizes para a detecção precoce do câncer de mama no Brasil, 2015",
    "tags": [
      "câncer de mama",
      "rastreamento",
      "mamografia"
    ]
  },
  {
    "id": "opty2027-76",
    "topography": "5.1",
    "topic": "Infertilidade",
    "module": "Ginecologia e Obstetrícia",
    "text": "A investigação do casal infértil tem início definido conforme a idade da mulher e o tempo de tentativa. Conforme a FEBRASGO e a Sociedade Brasileira de Reprodução Assistida, a alternativa que apresenta corretamente esse início é:",
    "options": [
      "(A) Investigação iniciada após 12 meses de tentativa em mulheres com menos de 35 anos, ou após 6 meses em mulheres com 35 anos ou mais, com avaliação do casal.",
      "(B) Investigação iniciada após 24 meses de tentativa em mulheres com menos de 35 anos, com avaliação do casal.",
      "(C) Investigação iniciada após 18 meses de tentativa em mulheres de qualquer faixa etária, com avaliação do casal.",
      "(D) Investigação iniciada após 6 meses de tentativa em mulheres com menos de 30 anos, com avaliação do casal."
    ],
    "correctAnswer": 0,
    "explanation": "Investiga-se o casal infértil após 12 meses de relações regulares sem contracepção quando a mulher tem menos de 35 anos, ou após 6 meses se tiver 35 anos ou mais (e imediatamente se ≥ 40 anos ou se houver causa conhecida). A avaliação inclui os dois parceiros.",
    "commentary": "Alternativas B, C e D: trazem prazos que atrasam ou antecipam indevidamente a investigação e ignoram o recorte etário de 35 anos.",
    "reference": "FEBRASGO — Infertilidade conjugal; ASRM Committee Opinion, 2020",
    "tags": [
      "infertilidade",
      "investigação do casal infértil"
    ]
  },
  {
    "id": "opty2027-77",
    "topography": "5.1",
    "topic": "Prolapso genital",
    "module": "Ginecologia e Obstetrícia",
    "text": "Os prolapsos genitais e a incontinência urinária têm classificação e abordagem terapêutica próprias. A respeito desses quadros na mulher, analise as sentenças:\n\n1. A classificação POP-Q da Sociedade Internacional de Continência (ICS) quantifica o prolapso de órgãos pélvicos apenas pela presença ou ausência de sintomas, sem utilizar pontos anatômicos de referência.\n\n2. A incontinência urinária de urgência caracteriza-se por perda de urina associada exclusivamente aos esforços físicos, como tosse e espirro, sem componente de urgência miccional.\n\n3. A incontinência urinária de esforço pode ser tratada com fisioterapia do assoalho pélvico e, em casos selecionados, com sling suburetral.\n\nConsiderando-se as alternativas como verdadeiras (V) ou falsas (F), a alternativa CORRETA é:",
    "options": [
      "(A) 1-V, 2-F, 3-F.",
      "(B) 1-F, 2-F, 3-V.",
      "(C) 1-F, 2-V, 3-F.",
      "(D) 1-V, 2-F, 3-V."
    ],
    "correctAnswer": 1,
    "explanation": "1 (F): o POP-Q é um sistema objetivo, que mede pontos anatômicos (Aa, Ba, C, D, Ap, Bp, hiato genital, corpo perineal, comprimento vaginal) em relação ao hímen. 2 (F): a definição dada é a de incontinência de esforço; a de urgência é perda associada à urgência miccional. 3 (V): a incontinência de esforço é tratada com fisioterapia do assoalho pélvico e, se refratária, com sling suburetral.",
    "commentary": "A e D: consideram verdadeira a sentença 1.\n\nC: considera verdadeira a sentença 2 e falsa a 3.",
    "reference": "ICS/IUGA — Terminologia e POP-Q; FEBRASGO — Incontinência urinária",
    "tags": [
      "prolapso genital",
      "POP-Q",
      "incontinência urinária"
    ]
  },
  {
    "id": "opty2027-78",
    "topography": "5.1",
    "topic": "Planejamento reprodutivo",
    "module": "Ginecologia e Obstetrícia",
    "text": "A laqueadura tubária no SUS está submetida a critérios legais de idade, prole e prazo. Conforme a Lei nº 9.263/1996 e suas alterações, a alternativa que define corretamente esses critérios é:",
    "options": [
      "(A) Realização autorizada a partir dos 21 anos de idade ou com pelo menos 2 filhos vivos, com prazo mínimo de 60 dias entre a manifestação de vontade e a cirurgia.",
      "(B) Realização autorizada a partir dos 18 anos de idade ou com pelo menos 1 filho vivo, com prazo mínimo de 60 dias entre a manifestação de vontade e a cirurgia.",
      "(C) Realização autorizada a partir dos 30 anos de idade ou com pelo menos 4 filhos vivos, com prazo mínimo de 90 dias entre a manifestação de vontade e a cirurgia.",
      "(D) Realização autorizada a partir dos 35 anos de idade ou com pelo menos 3 filhos vivos, com prazo mínimo de 30 dias entre a manifestação de vontade e a cirurgia."
    ],
    "correctAnswer": 0,
    "explanation": "Após a Lei 14.443/2022, a esterilização voluntária é permitida a pessoas com capacidade civil plena maiores de 21 anos ou com pelo menos 2 filhos vivos, respeitado prazo mínimo de 60 dias entre a manifestação da vontade e a cirurgia; o consentimento do cônjuge deixou de ser exigido.",
    "commentary": "Alternativas B, C e D: trazem idades, número de filhos e prazos diferentes dos previstos em lei.",
    "reference": "Lei nº 9.263/1996, alterada pela Lei nº 14.443/2022",
    "tags": [
      "laqueadura tubária",
      "planejamento familiar",
      "legislação"
    ]
  },
  {
    "id": "opty2027-79",
    "topography": "15",
    "topic": "Saúde da mulher",
    "module": "Ginecologia e Obstetrícia",
    "text": "O atendimento à mulher em situação de violência sexual no SUS segue protocolos de acolhimento, profilaxia e amparo legal. Diante disso, analise as afirmações:\n\nI. O atendimento médico e a oferta de profilaxias e da contracepção de emergência independem da realização de exame pericial ou de registro de boletim de ocorrência.\n\nII. A profilaxia para infecções sexualmente transmissíveis (HIV, sífilis, gonorreia, clamídia e hepatites virais) integra o atendimento padrão no serviço de referência.\n\nIII. O aborto previsto em lei (Código Penal, art. 128) inclui as hipóteses de risco de morte materna e de gestação resultante de estupro.\n\nDessa forma, é CORRETO afirmar:",
    "options": [
      "(A) Apenas a proposição I está correta.",
      "(B) Apenas as proposições I e II estão corretas.",
      "(C) Apenas as proposições II e III estão corretas.",
      "(D) Todas as proposições estão corretas."
    ],
    "correctAnswer": 3,
    "explanation": "I (correta): atendimento, profilaxias e contracepção de emergência não dependem de boletim de ocorrência nem de exame pericial. II (correta): a profilaxia de HIV (PEP), sífilis, gonorreia, clamídia, tricomoníase e hepatite B faz parte do atendimento. III (correta): o art. 128 do Código Penal não pune o aborto necessário (risco de morte da gestante) e o de gravidez resultante de estupro.",
    "commentary": "Alternativas A, B e C: excluem afirmativas corretas.",
    "reference": "Ministério da Saúde — Atenção humanizada às pessoas em situação de violência sexual, 2015; Código Penal, art. 128",
    "tags": [
      "violência sexual",
      "profilaxia pós-exposição",
      "aborto legal"
    ]
  },
  {
    "id": "opty2027-80",
    "topography": "5.1",
    "topic": "Climatério e menopausa",
    "module": "Ginecologia e Obstetrícia",
    "text": "A terapia hormonal na pós-menopausa tem indicações precisas e contraindicações que exigem avaliação individualizada. Conforme a FEBRASGO, a alternativa CORRETA quanto às indicações e contraindicações da terapia hormonal é:",
    "options": [
      "(A) Indicada para mulheres com câncer de mama em tratamento como medida coadjuvante da quimioterapia adjuvante.",
      "(B) Indicada para mulheres com sintomas vasomotores leves e isolados como medida farmacológica de primeira linha em uso prolongado.",
      "(C) Indicada para mulheres com sintomas vasomotores moderados a intensos e/ou síndrome geniturinária, ponderando-se riscos individuais e contraindicações.",
      "(D) Indicada para mulheres com mais de 70 anos ou com mais de 10 anos de menopausa como medida farmacológica de primeira linha."
    ],
    "correctAnswer": 2,
    "explanation": "A terapia hormonal é indicada para sintomas vasomotores moderados a intensos e para síndrome geniturinária (nesta, preferencialmente estrogênio vaginal), com avaliação individual de riscos e contraindicações, idealmente iniciada antes dos 60 anos ou nos primeiros 10 anos de menopausa (janela de oportunidade).",
    "commentary": "Câncer de mama (A): é contraindicação.\n\nSintomas leves com uso prolongado de rotina (B): sintomas leves podem ser manejados com medidas não farmacológicas; a dose e o tempo devem ser individualizados.\n\nMais de 70 anos ou > 10 anos de menopausa (D): fora da janela de oportunidade, o risco cardiovascular supera o benefício.",
    "reference": "FEBRASGO — Consenso de terapia hormonal da menopausa, 2018; The 2022 Hormone Therapy Position Statement (NAMS)",
    "tags": [
      "terapia hormonal",
      "menopausa",
      "sintomas vasomotores"
    ]
  },
  {
    "id": "opty2027-81",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Os princípios do Sistema Único de Saúde costumam ser organizados em doutrinários e organizativos, com fundamentos distintos. Conforme a Constituição Federal de 1988 e a Lei nº 8.080/1990, a alternativa que apresenta corretamente essa classificação é:",
    "options": [
      "(A) Universalidade, integralidade e equidade compõem os princípios doutrinários do SUS; descentralização, regionalização, hierarquização e participação social compõem os princípios organizativos.",
      "(B) Universalidade, equidade e integralidade compõem os princípios organizativos, enquanto descentralização e regionalização compõem os princípios doutrinários.",
      "(C) Universalidade compreende a garantia de acesso financeiro, integralidade e descentralização compõem os princípios organizativos do SUS.",
      "(D) Equidade, hierarquização e regionalização compõem os princípios doutrinários do SUS, conforme a Lei Orgânica da Saúde."
    ],
    "correctAnswer": 0,
    "explanation": "Na organização didática dos princípios do SUS: doutrinários (ético-políticos) — universalidade, integralidade e equidade; organizativos — descentralização (com direção única em cada esfera), regionalização, hierarquização e participação da comunidade.",
    "commentary": "Alternativas B, C e D: trocam princípios doutrinários por organizativos ou vice-versa.",
    "reference": "Constituição Federal de 1988, art. 198; Lei nº 8.080/1990, art. 7º",
    "tags": [
      "princípios do SUS",
      "lei 8.080",
      "SUS"
    ]
  },
  {
    "id": "opty2027-82",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Um pesquisador deseja avaliar a associação entre exposição ao tabagismo e ocorrência de câncer de pulmão. Para isso, seleciona 500 pacientes com diagnóstico de câncer de pulmão e 500 indivíduos sem a doença, pareados por idade e sexo, e investiga retrospectivamente a exposição ao tabagismo nos dois grupos. Com base nesse desenho, a alternativa que apresenta o tipo de estudo e a medida de associação correspondentes é:",
    "options": [
      "(A) Estudo de coorte prospectivo, com cálculo do risco relativo como medida de associação principal.",
      "(B) Ensaio clínico randomizado controlado, com cálculo da redução de risco absoluto entre os grupos.",
      "(C) Estudo caso-controle, com cálculo da razão de chances (odds ratio) como medida de associação.",
      "(D) Estudo ecológico, com cálculo do coeficiente de correlação entre exposição e doença na população."
    ],
    "correctAnswer": 2,
    "explanation": "O pesquisador parte do desfecho (doentes e não doentes) e investiga a exposição no passado: estudo caso-controle. Como não se conhece a incidência, a medida de associação é a razão de chances (odds ratio).",
    "commentary": "Coorte prospectivo (A): partiria da exposição e acompanharia a incidência.\n\nEnsaio clínico (B): exigiria intervenção alocada pelo pesquisador.\n\nEstudo ecológico (D): usa dados agregados de populações, não de indivíduos.",
    "reference": "Medronho RA. Epidemiologia, 2ª ed.; Fletcher RH. Epidemiologia Clínica",
    "tags": [
      "epidemiologia",
      "estudo caso-controle",
      "odds ratio"
    ]
  },
  {
    "id": "opty2027-83",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "A Estratégia Saúde da Família organiza a atenção básica em torno de uma equipe multiprofissional com território e população definidos. Conforme a Política Nacional de Atenção Básica, a alternativa CORRETA quanto à composição dessa equipe é:",
    "options": [
      "(A) A equipe mínima é composta por médico e enfermeiro, com adscrição territorial e populacional definida, dispensados os agentes comunitários de saúde.",
      "(B) A equipe mínima é composta por médico, enfermeiro, técnico ou auxiliar de enfermagem e agentes comunitários de saúde, com adscrição territorial e populacional definida.",
      "(C) A equipe mínima é composta por médico, enfermeiro e agentes comunitários de saúde, com adscrição territorial dispensada para favorecer a livre escolha do usuário.",
      "(D) A equipe mínima é composta por médico, enfermeiro, técnico de enfermagem e agentes comunitários de saúde, com população máxima fixada em 1.000 indivíduos."
    ],
    "correctAnswer": 1,
    "explanation": "Pela PNAB (2017), a equipe de Saúde da Família tem no mínimo médico, enfermeiro, auxiliar ou técnico de enfermagem e agentes comunitários de saúde, com território adscrito e população definida (2.000 a 3.500 pessoas por equipe).",
    "commentary": "Sem agentes comunitários (A): os ACS são parte obrigatória da eSF.\n\nSem adscrição territorial (C): a adscrição é diretriz da atenção básica.\n\nPopulação máxima de 1.000 pessoas (D): a referência é 2.000 a 3.500 pessoas.",
    "reference": "Política Nacional de Atenção Básica — Portaria nº 2.436/2017",
    "tags": [
      "estratégia saúde da família",
      "PNAB",
      "atenção primária"
    ]
  },
  {
    "id": "opty2027-84",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "Em uma população com prevalência de 1% de determinada doença, avaliou-se um teste diagnóstico com sensibilidade de 99% e especificidade de 95%. A respeito das propriedades do teste e do efeito da prevalência sobre os valores preditivos, é CORRETO afirmar:",
    "options": [
      "(A) O valor preditivo positivo do teste será elevado, próximo de 99%, dado o alto valor da sensibilidade do teste.",
      "(B) O valor preditivo positivo do teste será elevado, dado que a especificidade é o principal determinante desse parâmetro.",
      "(C) O valor preditivo positivo do teste será elevado, próximo de 95%, dado o alto valor da especificidade e da prevalência baixa da doença.",
      "(D) O valor preditivo positivo será relativamente baixo, mesmo com sensibilidade e especificidade elevadas, dada a baixa prevalência da doença na população."
    ],
    "correctAnswer": 3,
    "explanation": "Em 10.000 pessoas com prevalência de 1%: 100 doentes, dos quais 99 positivos (sensibilidade 99%); 9.900 sadios, dos quais 495 falso-positivos (especificidade 95%). VPP = 99/(99 + 495) ≈ 17%. Com prevalência baixa, mesmo um bom teste tem VPP baixo, porque os falso-positivos superam os verdadeiro-positivos.",
    "commentary": "Alternativas A, B e C: afirmam que o VPP será elevado, mas ele depende fortemente da prevalência e aqui fica em torno de 17%.",
    "reference": "Fletcher RH. Epidemiologia Clínica, 5ª ed.",
    "tags": [
      "valor preditivo positivo",
      "prevalência",
      "testes diagnósticos"
    ]
  },
  {
    "id": "opty2027-85",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Os determinantes sociais da saúde explicam parte das diferenças no estado de saúde entre grupos populacionais. A respeito desse tema, conforme o modelo de Dahlgren e Whitehead adotado pelo Ministério da Saúde, analise as sentenças:\n\n1. Os determinantes sociais da saúde incluem condições de vida e trabalho, redes sociais e comunitárias, educação, habitação e renda.\n\n2. No modelo de Dahlgren e Whitehead, os fatores genéticos individuais constituem o principal e único elemento explicativo das diferenças no estado de saúde dos grupos populacionais.\n\n3. A iniquidade em saúde corresponde a quaisquer diferenças no estado de saúde entre indivíduos, independentemente de serem sistemáticas, injustas ou evitáveis.\n\nConsiderando-se as alternativas como verdadeiras (V) ou falsas (F), a alternativa CORRETA é:",
    "options": [
      "(A) 1-V, 2-V, 3-F.",
      "(B) 1-F, 2-V, 3-F.",
      "(C) 1-V, 3-F, 3-F.",
      "(D) 1-V, 2-F, 3-V."
    ],
    "correctAnswer": 2,
    "explanation": "1 (V): condições de vida e trabalho, redes sociais e comunitárias, educação, habitação e renda são determinantes sociais. 2 (F): no modelo de Dahlgren e Whitehead, fatores individuais (idade, sexo, genética) estão no centro, mas cercados por camadas de estilo de vida, redes sociais, condições de vida e trabalho e determinantes macro; não são o único elemento. 3 (F): iniquidade são diferenças sistemáticas, injustas e evitáveis — não qualquer diferença.",
    "commentary": "A e B: consideram verdadeira a sentença 2.\n\nD: considera verdadeira a sentença 3, que confunde desigualdade com iniquidade.",
    "reference": "Comissão Nacional sobre Determinantes Sociais da Saúde (CNDSS), 2008; Whitehead M, 1992",
    "tags": [
      "determinantes sociais da saúde",
      "modelo de Dahlgren e Whitehead",
      "iniquidade"
    ],
    "alert": "Questão anulada pela banca (motivo não divulgado). Provável causa: erro de digitação na alternativa C, impressa como \"1-V, 3-F, 3-F\" — a sequência correta (1-V, 2-F, 3-F) não aparece exatamente em nenhuma alternativa. A alternativa C era a do gabarito preliminar.",
    "annulled": true
  },
  {
    "id": "opty2027-86",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Os sistemas de informação em saúde do Ministério da Saúde registram dados distintos, alimentados por documentos próprios. Quanto a esses sistemas, a alternativa que apresenta a correspondência CORRETA é:",
    "options": [
      "(A) O Sistema de Informação de Agravos de Notificação (SINAN) registra os casos de agravos e doenças de notificação compulsória, alimentado pela ficha de notificação.",
      "(B) O Sistema de Informações sobre Nascidos Vivos (SINASC) registra os óbitos ocorridos no país, alimentado pela Declaração de Óbito (DO).",
      "(C) O Sistema de Informações sobre Mortalidade (SIM) registra os dados de nascidos vivos do Brasil, alimentado pela Declaração de Nascido Vivo (DNV).",
      "(D) O Sistema de Informações Hospitalares (SIH) registra os atendimentos ambulatoriais no SUS, sem incluir as internações ou procedimentos hospitalares."
    ],
    "correctAnswer": 0,
    "explanation": "O SINAN registra os casos de doenças e agravos de notificação compulsória, alimentado pela ficha de notificação/investigação.",
    "commentary": "SINASC (B): registra nascidos vivos, pela Declaração de Nascido Vivo.\n\nSIM (C): registra óbitos, pela Declaração de Óbito.\n\nSIH (D): registra internações hospitalares do SUS (pela AIH); atendimentos ambulatoriais ficam no SIA.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde, 6ª ed., 2023",
    "tags": [
      "sistemas de informação em saúde",
      "SINAN",
      "vigilância epidemiológica"
    ]
  },
  {
    "id": "opty2027-87",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Clínica Médica",
    "text": "Paciente, sexo masculino, 35 anos, morador de área urbana de alta densidade populacional, apresenta tosse produtiva há 4 semanas, febre vespertina, sudorese noturna, perda ponderal de 5 kg e hemoptoicos; a radiografia de tórax demonstra infiltrado em lobo superior direito com cavitação. Conforme o Ministério da Saúde, a alternativa que apresenta a conduta inicial adequada é:",
    "options": [
      "(A) Solicitar tomografia computadorizada de tórax e cultura de escarro para micobactérias como exames iniciais para confirmação diagnóstica.",
      "(B) Solicitar Baciloscopia de Escarro (BAAR) e iniciar tratamento empírico com antibioticoterapia para pneumonia comunitária.",
      "(C) Solicitar sorologia para HIV e cultura de escarro como exames iniciais, dispensando o teste rápido molecular para tuberculose.",
      "(D) Solicitar Baciloscopia de Escarro (BAAR) e Teste Rápido Molecular para Tuberculose (TRM-TB) como exames iniciais para confirmação diagnóstica."
    ],
    "correctAnswer": 3,
    "explanation": "Tosse há mais de 3 semanas, febre vespertina, sudorese noturna, perda de peso, hemoptoicos e cavitação em lobo superior: tuberculose pulmonar. O diagnóstico inicial recomendado pelo MS é bacteriológico: teste rápido molecular (TRM-TB), que também detecta resistência à rifampicina, e baciloscopia, com cultura conforme indicação; oferecer também teste para HIV.",
    "commentary": "Tomografia e cultura como iniciais (A): a TC não é necessária, e a cultura demora semanas; o TRM-TB é o exame inicial.\n\nTratamento de pneumonia comunitária (B): atrasaria o diagnóstico; fluoroquinolonas podem mascarar a TB.\n\nDispensar o TRM-TB (C): é justamente o exame de escolha.",
    "reference": "Ministério da Saúde — Manual de recomendações para o controle da tuberculose no Brasil, 2ª ed., 2019 (atualizado)",
    "tags": [
      "tuberculose",
      "teste rápido molecular",
      "baciloscopia"
    ]
  },
  {
    "id": "opty2027-88",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "A notificação compulsória de doenças e agravos segue uma lista nacional e prazos definidos. Conforme a Portaria GM/MS nº 264/2020 e suas atualizações, a alternativa que descreve corretamente essa notificação é:",
    "options": [
      "(A) Notificação compulsória de casos suspeitos ou confirmados, com periodicidade definida conforme o agravo (imediata em 24 horas ou semanal).",
      "(B) Notificação compulsória de casos confirmados, com periodicidade imediata em até 72 horas para qualquer agravo da lista nacional.",
      "(C) Notificação compulsória de casos suspeitos ou confirmados, com periodicidade mensal para qualquer agravo da lista nacional.",
      "(D) Notificação compulsória de casos confirmados laboratorialmente, com periodicidade semanal para qualquer agravo da lista nacional."
    ],
    "correctAnswer": 0,
    "explanation": "A notificação compulsória inclui casos suspeitos ou confirmados dos agravos da lista nacional, com periodicidade definida por agravo: imediata (em até 24 horas) ou semanal.",
    "commentary": "Apenas confirmados em 72 horas (B), periodicidade mensal (C) e confirmação laboratorial com notificação semanal (D): não correspondem à portaria — notifica-se a suspeita, e os prazos variam conforme o agravo.",
    "reference": "Portaria GM/MS nº 264/2020 e Portaria GM/MS nº 217/2023 (Lista Nacional de Notificação Compulsória)",
    "tags": [
      "notificação compulsória",
      "vigilância epidemiológica",
      "SINAN"
    ]
  },
  {
    "id": "opty2027-89",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Em um estudo de coorte com 1.000 indivíduos expostos e 1.000 não expostos, observou-se incidência cumulativa do desfecho de 20% no grupo exposto e de 5% no grupo não exposto. Com base nesses dados, a alternativa que apresenta as medidas de associação e de impacto CORRETAS é:",
    "options": [
      "(A) Risco relativo de 0,25 e risco atribuível de 25%, indicando efeito protetor da exposição sobre o desfecho avaliado.",
      "(B) Risco relativo de 0,15 e risco atribuível de 5%, com indicação de associação inversa entre exposição e desfecho.",
      "(C) Razão de chances (odds ratio) de 0,5, calculada como medida principal de associação para estudos de coorte.",
      "(D) Risco relativo de 4,0 e risco atribuível na população exposta de 15 pontos percentuais (15%)."
    ],
    "correctAnswer": 3,
    "explanation": "Risco relativo = incidência nos expostos / incidência nos não expostos = 20% / 5% = 4,0. Risco atribuível (diferença de riscos) nos expostos = 20% − 5% = 15 pontos percentuais.",
    "commentary": "RR de 0,25 ou 0,15 (A e B): inverteram ou calcularam errado a razão; a exposição é fator de risco, não protetor.\n\nOdds ratio como medida principal na coorte (C): em coorte, a medida principal é o risco relativo; e o OR aqui seria (0,2/0,8)/(0,05/0,95) ≈ 4,75.",
    "reference": "Medronho RA. Epidemiologia, 2ª ed.",
    "tags": [
      "risco relativo",
      "risco atribuível",
      "estudo de coorte"
    ]
  },
  {
    "id": "opty2027-90",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Os indicadores de saúde traduzem, por meio de razões e taxas, a ocorrência de eventos em uma população. Quanto aos principais indicadores usados na vigilância em saúde pública, a alternativa que apresenta a definição CORRETA é:",
    "options": [
      "(A) A taxa de mortalidade infantil refere-se aos óbitos de crianças menores de 1 ano por 100.000 nascidos vivos em determinado período.",
      "(B) A razão de mortalidade materna é calculada por 1.000 nascidos vivos, com componentes obstétrico direto e obstétrico indireto.",
      "(C) A taxa de mortalidade infantil refere-se aos óbitos de crianças menores de 1 ano por 1.000 nascidos vivos, com componentes neonatal e pós-neonatal.",
      "(D) A taxa de letalidade refere-se ao número de óbitos de uma doença, dividido pela população geral da área em determinado período."
    ],
    "correctAnswer": 2,
    "explanation": "A taxa de mortalidade infantil é o número de óbitos de menores de 1 ano por 1.000 nascidos vivos, dividida em componentes neonatal (0–27 dias: precoce e tardio) e pós-neonatal (28–364 dias).",
    "commentary": "Por 100.000 nascidos vivos (A): o denominador correto é por 1.000.\n\nRazão de mortalidade materna por 1.000 (B): é expressa por 100.000 nascidos vivos.\n\nLetalidade (D): é o número de óbitos pela doença dividido pelo número de casos da doença, não pela população geral (isso seria mortalidade específica).",
    "reference": "RIPSA — Indicadores básicos para a saúde no Brasil, 2ª ed., 2008",
    "tags": [
      "indicadores de saúde",
      "mortalidade infantil",
      "letalidade"
    ]
  },
  {
    "id": "opty2027-91",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "A vigilância em saúde no Brasil organiza-se em áreas com objetos e atribuições próprios. Conforme o Ministério da Saúde, analise as afirmações:\n\nI. A vigilância epidemiológica restringe-se ao controle de produtos, serviços e bens de interesse à saúde, sem ações de monitoramento de doenças e agravos.\n\nII. A vigilância sanitária tem por objetivo principal a investigação de surtos e a notificação compulsória de doenças transmissíveis na população.\n\nIII. A vigilância em saúde do trabalhador contempla a atenção à saúde dos trabalhadores, incluindo a notificação de acidentes e de doenças relacionadas ao trabalho.\n\nDessa forma, é CORRETO afirmar:",
    "options": [
      "(A) Apenas a proposição I está correta.",
      "(B) Apenas a proposição III está correta.",
      "(C) Apenas as proposições I e II estão corretas.",
      "(D) Apenas as proposições I e III estão corretas."
    ],
    "correctAnswer": 1,
    "explanation": "I (incorreta): o controle de produtos, serviços e bens de interesse à saúde é atribuição da vigilância sanitária; a epidemiológica monitora doenças e agravos. II (incorreta): investigação de surtos e notificação compulsória são atribuições da vigilância epidemiológica. III (correta): a vigilância em saúde do trabalhador inclui atenção aos trabalhadores e notificação de acidentes e doenças relacionadas ao trabalho.",
    "commentary": "Alternativas A, C e D: consideram corretas as afirmativas I ou II, que trocam as atribuições das vigilâncias epidemiológica e sanitária.",
    "reference": "Lei nº 8.080/1990, art. 6º; Política Nacional de Vigilância em Saúde (Resolução CNS nº 588/2018)",
    "tags": [
      "vigilância em saúde",
      "vigilância sanitária",
      "saúde do trabalhador"
    ]
  },
  {
    "id": "opty2027-92",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Saúde Coletiva",
    "text": "Trabalhador de 45 anos, com 20 anos de exposição ocupacional a poeira de sílica em indústria de cerâmica, apresenta dispneia progressiva, tosse seca e tomografia de tórax com nódulos pulmonares predominantes em lobos superiores e linfonodopatia hilar bilateral. Com base nesse quadro, a alternativa que apresenta a hipótese diagnóstica, a notificação e a conduta é:",
    "options": [
      "(A) Pneumonia adquirida na comunidade; antibioticoterapia oral, seguimento ambulatorial em curto prazo e dispensa da notificação ao SINAN.",
      "(B) Silicose ocupacional; notificação ao SINAN, emissão da Comunicação de Acidente do Trabalho (CAT) e encaminhamento ao Centro de Referência em Saúde do Trabalhador (CEREST).",
      "(C) Asma brônquica não ocupacional; tratamento clínico com broncodilatadores, cessação da exposição e dispensa da Comunicação de Acidente de Trabalho.",
      "(D) DPOC tabágica isolada; cessação do tabagismo, broncodilatadores inalatórios e dispensa da Comunicação de Acidente de Trabalho."
    ],
    "correctAnswer": 1,
    "explanation": "Exposição prolongada à sílica, dispneia progressiva, nódulos em lobos superiores e linfonodomegalia hilar (às vezes com calcificação em casca de ovo): silicose. É doença relacionada ao trabalho: notificar no SINAN (pneumoconiose é agravo de notificação), emitir a CAT e encaminhar ao CEREST, além de afastar da exposição.",
    "commentary": "Pneumonia comunitária (A), asma não ocupacional (C) e DPOC tabágica (D): não explicam o quadro com exposição ocupacional e padrão de imagem típico, e dispensam indevidamente a notificação e a CAT.",
    "reference": "Ministério da Saúde — Pneumoconioses: Saúde do Trabalhador, Protocolos de Complexidade Diferenciada, 2006; Portaria GM/MS nº 217/2023",
    "tags": [
      "silicose",
      "pneumoconiose",
      "saúde do trabalhador",
      "CAT"
    ]
  },
  {
    "id": "opty2027-93",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "O acompanhamento pré-natal da gestante de risco habitual tem número mínimo de consultas e periodicidade definidos. Conforme o Ministério da Saúde, a alternativa CORRETA quanto a esse número mínimo de consultas é:",
    "options": [
      "(A) Mínimo de 3 consultas durante a gestação, com intervalos livres conforme a disponibilidade da gestante.",
      "(B) Mínimo de 12 consultas durante a gestação, com periodicidade semanal em todos os trimestres.",
      "(C) Mínimo de 10 consultas durante a gestação, com periodicidade quinzenal em qualquer trimestre da gravidez.",
      "(D) Mínimo de 6 consultas durante a gestação, com início precoce no primeiro trimestre e periodicidade conforme a idade gestacional."
    ],
    "correctAnswer": 3,
    "explanation": "O Ministério da Saúde recomenda no mínimo 6 consultas de pré-natal (a Rede Alyne/OMS sugerem 7–8 ou mais), com início no primeiro trimestre: mensais até 28 semanas, quinzenais de 28 a 36 e semanais a partir de 36 semanas.",
    "commentary": "3 consultas (A): insuficiente.\n\n12 consultas semanais (B) e 10 consultas quinzenais (C): não correspondem ao calendário recomendado, cuja periodicidade varia com a idade gestacional.",
    "reference": "Ministério da Saúde — Atenção ao pré-natal de baixo risco, Cadernos de Atenção Básica nº 32",
    "tags": [
      "pré-natal",
      "consultas",
      "atenção primária"
    ]
  },
  {
    "id": "opty2027-94",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Paciente, sexo masculino, 28 anos, com transtorno mental grave e uso prejudicial de álcool e crack há 5 anos, múltiplas internações psiquiátricas, em situação de rua e com ruptura de vínculos familiares. Diante desse quadro, a alternativa que apresenta o ponto da Rede de Atenção Psicossocial (RAPS) mais adequado para o acompanhamento longitudinal é:",
    "options": [
      "(A) Centro de Atenção Psicossocial Álcool e Drogas (CAPS AD), articulado com Consultório na Rua e outros pontos da RAPS, com cuidado longitudinal e territorializado.",
      "(B) Unidade de pronto atendimento e emergência hospitalar geral, articulada com leitos de retaguarda em hospital psiquiátrico, com cuidado pontual e episódico.",
      "(C) Consultório particular de psiquiatria articulado com comunidade terapêutica privada e clínica de internação especializada, com cuidado fragmentado por componentes.",
      "(D) Hospital psiquiátrico de longa permanência, articulado com residência terapêutica e centro de convivência, com internação prolongada como cuidado longitudinal."
    ],
    "correctAnswer": 0,
    "explanation": "Usuário com transtorno grave por uso de álcool e crack, em situação de rua e sem vínculos: o ponto da RAPS para cuidado longitudinal e territorial é o CAPS AD (de preferência CAPS AD III, 24 horas), articulado ao Consultório na Rua, à atenção básica, às unidades de acolhimento e aos leitos em hospital geral quando necessário.",
    "commentary": "Pronto atendimento e hospital psiquiátrico (B): oferecem cuidado pontual, sem vínculo longitudinal.\n\nConsultório privado e comunidade terapêutica (C): não é o eixo da RAPS no SUS, e o cuidado fica fragmentado.\n\nInternação de longa permanência (D): contraria a Reforma Psiquiátrica (Lei 10.216/2001); residências terapêuticas servem a egressos de longas internações.",
    "reference": "Portaria GM/MS nº 3.088/2011 (Rede de Atenção Psicossocial); Lei nº 10.216/2001",
    "tags": [
      "RAPS",
      "CAPS AD",
      "saúde mental",
      "consultório na rua"
    ]
  },
  {
    "id": "opty2027-95",
    "topography": "15",
    "topic": "Imunização",
    "module": "Saúde Coletiva",
    "text": "O Programa Nacional de Imunizações inclui a vigilância dos eventos adversos pós-vacinação. Quanto a esse programa e a essa vigilância no Brasil, é CORRETO afirmar:",
    "options": [
      "(A) A cobertura vacinal nacional acima de 70% é considerada meta plenamente satisfatória para a maioria das vacinas do calendário infantil.",
      "(B) Os eventos adversos pós-vacinação são objeto de vigilância passiva, restrita aos casos graves e com letalidade documentada na investigação inicial.",
      "(C) Os eventos adversos pós-vacinação são objeto de vigilância ativa, com notificação ao sistema específico (e-SUS Notifica/SIPNI) e investigação conforme a gravidade.",
      "(D) O Programa Nacional de Imunizações é gerido com financiamento exclusivamente federal, sem aporte de recursos estaduais ou municipais."
    ],
    "correctAnswer": 2,
    "explanation": "A vigilância dos eventos supostamente atribuíveis à vacinação ou imunização (ESAVI) é feita com notificação em sistema próprio (e-SUS Notifica) e investigação conforme a gravidade; a banca a descreveu como vigilância ativa, em oposição à alternativa que a restringe a casos graves.",
    "commentary": "Meta de 70% (A): as metas são de 90% a 95% conforme a vacina.\n\nVigilância passiva restrita a casos graves (B): devem ser notificados também eventos não graves, erros de imunização e eventos inesperados.\n\nFinanciamento exclusivamente federal (D): o financiamento do SUS é tripartite; a União compra os imunobiológicos, mas estados e municípios custeiam rede de frio e salas de vacina.",
    "reference": "Ministério da Saúde — Manual de vigilância epidemiológica de eventos supostamente atribuíveis à vacinação ou imunização, 4ª ed., 2021",
    "tags": [
      "programa nacional de imunizações",
      "ESAVI",
      "vacinação"
    ],
    "alert": "Observação: a vigilância de ESAVI no Brasil é, na prática, predominantemente passiva (depende da notificação espontânea), com componentes ativos em situações específicas. A banca considerou C correta."
  },
  {
    "id": "opty2027-96",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "O financiamento do SUS é tripartite e prevê percentuais mínimos de aplicação de recursos por ente federado. Conforme a Constituição Federal e a Lei Complementar nº 141/2012, a alternativa que apresenta corretamente essas regras é:",
    "options": [
      "(A) O financiamento do SUS é responsabilidade exclusiva do governo federal, sem obrigação de aplicação mínima de recursos por estados e municípios.",
      "(B) A União aplica em saúde apenas o valor empenhado no orçamento anual, sem qualquer regra constitucional ou legal de aplicação mínima de recursos.",
      "(C) Estados devem aplicar no mínimo 5% e municípios no mínimo 8% das receitas de impostos em ações e serviços públicos de saúde, sem outras vinculações constitucionais.",
      "(D) Estados devem aplicar no mínimo 12% e municípios no mínimo 15% das receitas de impostos em ações e serviços públicos de saúde, conforme a Lei Complementar nº 141/2012."
    ],
    "correctAnswer": 3,
    "explanation": "Pela LC 141/2012: estados aplicam no mínimo 12% e municípios no mínimo 15% da receita de impostos e transferências em ações e serviços públicos de saúde. A União segue regra própria (atualmente 15% da receita corrente líquida, pela EC 86/2015, após o fim do teto da EC 95).",
    "commentary": "Responsabilidade exclusiva federal (A) e ausência de regra para a União (B): o financiamento é tripartite e há pisos constitucionais.\n\n5% e 8% (C): percentuais errados.",
    "reference": "Constituição Federal, art. 198; Lei Complementar nº 141/2012",
    "tags": [
      "financiamento do SUS",
      "lei complementar 141",
      "gestão em saúde"
    ]
  },
  {
    "id": "opty2027-97",
    "topography": "15",
    "topic": "Bioética",
    "module": "Saúde Coletiva",
    "text": "Os princípios bioéticos clássicos orientam a tomada de decisão na prática médica. A respeito desses princípios, conforme Beauchamp e Childress, analise as sentenças:\n\n1. A justiça, em bioética, consiste em oferecer tratamento idêntico a todo paciente, sem ponderar necessidades ou vulnerabilidades individuais e populacionais.\n\n2. A beneficência e a não maleficência (primum non nocere) são princípios complementares, com a obrigação ética de promover o bem do paciente e de evitar danos.\n\n3. A autonomia do paciente é absoluta e dispensa o consentimento livre e esclarecido nas decisões sobre os cuidados em saúde.\n\nConsiderando-se as alternativas como verdadeiras (V) ou falsas (F), a alternativa CORRETA é:",
    "options": [
      "(A) 1-V, 2-V, 3-F.",
      "(B) 1-F, 2-V, 3-F.",
      "(C) 1-F, 2-F, 3-V.",
      "(D) 1-V, 2-F, 3-F."
    ],
    "correctAnswer": 1,
    "explanation": "1 (F): justiça é distribuir recursos de forma equitativa, considerando necessidades e vulnerabilidades — não tratamento idêntico para todos. 2 (V): beneficência (fazer o bem) e não maleficência (não causar dano) são complementares. 3 (F): a autonomia não é absoluta e se exerce justamente pelo consentimento livre e esclarecido.",
    "commentary": "A e D: consideram verdadeira a sentença 1, que confunde justiça com igualdade formal.\n\nC: considera verdadeira a sentença 3 e falsa a 2.",
    "reference": "Beauchamp TL, Childress JF. Princípios de Ética Biomédica; Código de Ética Médica (Resolução CFM nº 2.217/2018)",
    "tags": [
      "bioética",
      "princípios bioéticos",
      "autonomia"
    ]
  },
  {
    "id": "opty2027-98",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "A Política Nacional de Humanização propõe diretrizes para qualificar o cuidado e a gestão no SUS. Quanto a essas diretrizes, a alternativa que apresenta corretamente esse conjunto é:",
    "options": [
      "(A) Acolhimento com triagem administrativa, ambiência hospitalar padronizada, clínica direcionada por especialidade e gestão centralizada dos processos.",
      "(B) Acolhimento por ordem de chegada, ambiência adequada, clínica direcionada por queixa principal e gestão por níveis hierárquicos.",
      "(C) Acolhimento com classificação de risco apenas em portas de entrada de urgência e emergência, ambiência padronizada e cogestão restrita à equipe gestora.",
      "(D) Acolhimento com classificação de risco, ambiência adequada, clínica ampliada e cogestão dos processos de trabalho."
    ],
    "correctAnswer": 3,
    "explanation": "As diretrizes da Política Nacional de Humanização (HumanizaSUS) incluem acolhimento (com avaliação e classificação de risco), ambiência, clínica ampliada e compartilhada, cogestão, valorização do trabalhador e defesa dos direitos dos usuários.",
    "commentary": "Triagem administrativa e gestão centralizada (A), ordem de chegada e gestão hierárquica (B) e cogestão restrita à equipe gestora (C): contrariam a proposta de acolhimento com escuta qualificada e de gestão participativa.",
    "reference": "Ministério da Saúde — Política Nacional de Humanização (HumanizaSUS), 2013",
    "tags": [
      "política nacional de humanização",
      "acolhimento",
      "clínica ampliada"
    ]
  },
  {
    "id": "opty2027-99",
    "topography": "11",
    "topic": "Maus-tratos infantis",
    "module": "Saúde Coletiva",
    "text": "A notificação de violências integra a Política Nacional de Redução da Morbimortalidade por Acidentes e Violências. Conforme o Ministério da Saúde, analise as afirmações:\n\nI. A notificação de violência interpessoal e autoprovocada é facultativa para os serviços de saúde, ficando a critério do profissional decidir pela comunicação ao Sistema de Informação de Agravos de Notificação (SINAN).\n\nII. A notificação de violência interpessoal contra criança, adolescente, mulher, pessoa idosa, pessoa com deficiência ou indígena é compulsória, com registro em ficha específica e notificação ao Sistema de Informação de Agravos de Notificação (SINAN).\n\nIII. A comunicação ao Conselho Tutelar dos casos de violência contra criança e adolescente é facultativa e depende de autorização judicial prévia.\n\nDessa forma, é CORRETO afirmar:",
    "options": [
      "(A) Apenas a proposição I está correta.",
      "(B) Apenas a proposição II está correta.",
      "(C) Apenas as proposições I e II estão corretas.",
      "(D) Apenas as proposições II e III estão corretas."
    ],
    "correctAnswer": 1,
    "explanation": "I (incorreta): a notificação de violência interpessoal e autoprovocada é compulsória, não facultativa. II (correta): violência contra criança, adolescente, mulher, pessoa idosa, pessoa com deficiência e indígena é de notificação compulsória, em ficha específica do SINAN. III (incorreta): a comunicação ao Conselho Tutelar é obrigatória (ECA, art. 13) e independe de autorização judicial.",
    "commentary": "Alternativas A, C e D: incluem as afirmativas I ou III, que tratam como facultativas comunicações obrigatórias.",
    "reference": "Ministério da Saúde — Viva: instrutivo de notificação de violência interpessoal e autoprovocada, 2ª ed., 2016; ECA, art. 13",
    "tags": [
      "notificação de violência",
      "SINAN",
      "conselho tutelar"
    ]
  },
  {
    "id": "opty2027-100",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Saúde Coletiva",
    "text": "A decisão de implantar um programa de rastreamento populacional apoia-se em critérios consagrados que ponderam a doença, o teste e o tratamento. Conforme os critérios de Wilson e Jungner adotados pela OMS, a alternativa que apresenta corretamente esses critérios é:",
    "options": [
      "(A) A doença deve constituir problema de saúde pública relevante, com fase pré-clínica de longa duração; o teste deve ser aceitável e específico; o tratamento precoce é desnecessário em situações estáveis.",
      "(B) A doença deve constituir problema de saúde pública relevante, com história natural pouco conhecida; o teste deve ser de alta complexidade, validado e disponível na rede; o tratamento eficaz é dispensável.",
      "(C) A doença deve constituir problema de saúde pública relevante, com história natural conhecida e fase pré-clínica detectável; o teste deve ser aceitável, válido e custo-efetivo; deve haver tratamento eficaz disponível.",
      "(D) A doença deve apresentar incidência elevada na população geral; o teste deve ser de alta especificidade; o tratamento eficaz é critério secundário diante de programas com baixo custo operacional."
    ],
    "correctAnswer": 2,
    "explanation": "Os critérios de Wilson e Jungner (OMS, 1968) exigem: doença que seja problema de saúde importante, com história natural conhecida e fase latente ou pré-clínica detectável; teste adequado, aceitável e válido; tratamento eficaz disponível e aceito; recursos para diagnóstico e tratamento; custo do programa equilibrado; e processo contínuo.",
    "commentary": "Tratamento precoce desnecessário (A), história natural pouco conhecida e tratamento dispensável (B), tratamento eficaz como critério secundário (D): contrariam os critérios — sem tratamento eficaz não há benefício em detectar cedo.",
    "reference": "Wilson JMG, Jungner G. Principles and practice of screening for disease. OMS, 1968",
    "tags": [
      "rastreamento",
      "critérios de Wilson e Jungner",
      "prevenção"
    ]
  }
];
