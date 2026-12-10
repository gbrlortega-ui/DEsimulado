import { Question } from '../types';

// IAMSPE 2026 (SP) — residência médica. 100 questões, 5 alternativas.
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
export const IAMSPE_2026_QUESTIONS: Question[] = [
  {
    "id": "iamspe2026-1",
    "topography": "2.2",
    "topic": "Fibrilação atrial",
    "module": "Clínica Médica",
    "text": "Um médico plantonista recebe um paciente de 68 anos com queixa de palpitações e dispneia leve há 3 horas. O paciente é hipertenso em uso regular de losartana. Ao exame físico, pressão arterial de 130/80 mmHg, frequência cardíaca irregular de aproximadamente 110 bpm, ausculta pulmonar sem alterações. O eletrocardiograma de 12 derivações evidencia ausência de ondas P identificáveis, intervalos RR completamente irregulares e complexos QRS estreitos. Identifique a arritmia apresentada pelo paciente:",
    "options": [
      "Flutter atrial com bloqueio variável.",
      "Taquicardia atrial multifocal.",
      "Fibrilação atrial.",
      "Taquicardia sinusal com extrassístoles atriais frequentes.",
      "Taquicardia paroxística supraventricular por reentrada nodal."
    ],
    "correctAnswer": 2,
    "explanation": "Ausência de ondas P, intervalos RR irregularmente irregulares e QRS estreito definem fibrilação atrial. No idoso hipertenso, é a arritmia sustentada mais comum.",
    "commentary": "Flutter com bloqueio variável (A): há ondas F em \"dente de serra\", visíveis em DII, DIII e aVF.\n\nTaquicardia atrial multifocal (B): ritmo irregular, mas com ondas P de pelo menos três morfologias; típica de DPOC descompensado.\n\nTaquicardia sinusal com extrassístoles (D): há ondas P sinusais antes dos QRS.\n\nReentrada nodal (E): ritmo regular, geralmente 150–250 bpm.",
    "tip": "Irregularmente irregular sem P = FA; regular a 150 bpm = pense em flutter 2:1.",
    "reference": "Diretrizes Brasileiras de Fibrilação Atrial (SBC, 2016) e atualização. ESC Guidelines for AF, 2024.",
    "tags": [
      "fibrilação atrial",
      "eletrocardiograma",
      "arritmia",
      "cardiologia"
    ]
  },
  {
    "id": "iamspe2026-2",
    "topography": "2.2",
    "topic": "Arritmias",
    "module": "Clínica Médica",
    "text": "Paciente de 72 anos é atendido no pronto-socorro com história de síncope. Refere episódios prévios de tonturas. É portador de cardiopatia chagásica. Ao exame físico encontra-se lúcido, normotenso, bradicárdico. O eletrocardiograma evidencia ondas P com frequência de 75 bpm e complexos QRS largos com frequência de 35 bpm, sem relação entre as ondas P e os complexos QRS. O intervalo PP é regular, assim como o intervalo RR. Identifique o tipo de bloqueio atrioventricular apresentado:",
    "options": [
      "Bloqueio atrioventricular de primeiro grau.",
      "Bloqueio atrioventricular de segundo grau Mobitz I.",
      "Bloqueio atrioventricular de segundo grau Mobitz II 2:1.",
      "Bloqueio atrioventricular total com escape ventricular.",
      "Bloqueio sinoatrial tipo II."
    ],
    "correctAnswer": 3,
    "explanation": "Ondas P regulares (75 bpm) e QRS regulares e mais lentos (35 bpm), sem relação entre eles (dissociação AV), com QRS largo: bloqueio AV total com ritmo de escape ventricular. Na doença de Chagas, o sistema de condução é acometido com frequência; síncope pede marca-passo.",
    "commentary": "Primeiro grau (A): todas as P conduzem, só com PR > 200 ms.\n\nMobitz I (B): PR se alarga progressivamente até uma P bloqueada.\n\nMobitz II 2:1 (C): há relação fixa — uma P conduz e outra não, com PR constante.\n\nBloqueio sinoatrial (E): ausência de onda P (pausa), não dissociação.",
    "tip": "BAVT: PP regular, RR regular e nenhuma relação entre eles. QRS largo = escape ventricular (pior prognóstico).",
    "reference": "Diretrizes Brasileiras de Dispositivos Cardíacos Eletrônicos Implantáveis (SBC, 2023). SBC — Diretriz de Cardiomiopatia Chagásica, 2023.",
    "tags": [
      "bloqueio atrioventricular total",
      "doença de Chagas",
      "síncope",
      "marca-passo"
    ]
  },
  {
    "id": "iamspe2026-3",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Clínica Médica",
    "text": "Um paciente de 72 anos, hipertenso e diabético, é admitido no pronto-socorro com dor torácica opressiva há 40 minutos. O médico solicita um eletrocardiograma para avaliação inicial. Analise o traçado considerando os critérios de sobrecarga ventricular esquerda:",
    "options": [
      "Onda R em aVL > 13 mm.",
      "Critério de Cornell: SV3 + RaVL ≥ 28 mm (homem) ou ≥ 20 mm (mulher).",
      "Índice de Sokolow-Lyon: SV1 + RV5 ou RV6 ≥ 25 mm.",
      "Duração do QRS > 120 ms.",
      "Desvio do eixo elétrico para a esquerda < −30°."
    ],
    "correctAnswer": 1,
    "explanation": "O caderno não traz o traçado, então a questão se resume a reconhecer o critério de sobrecarga ventricular esquerda corretamente descrito. O critério de Cornell (voltagem) é SV3 + RaVL > 28 mm em homens e > 20 mm em mulheres.",
    "commentary": "R em aVL > 13 mm (A): o critério usual é R em aVL > 11 mm.\n\nSokolow-Lyon ≥ 25 mm (C): o valor correto é ≥ 35 mm.\n\nQRS > 120 ms (D): define bloqueio de ramo, não sobrecarga.\n\nEixo < −30° (E): define hemibloqueio anterior esquerdo; não é critério de SVE.",
    "tip": "SVE: Sokolow-Lyon ≥ 35 mm; Cornell > 28 (H) / > 20 (M).",
    "reference": "Diretriz da SBC sobre Análise e Emissão de Laudos Eletrocardiográficos, 2022.",
    "tags": [
      "sobrecarga ventricular esquerda",
      "eletrocardiograma",
      "critério de Cornell",
      "Sokolow-Lyon"
    ]
  },
  {
    "id": "iamspe2026-4",
    "topography": "2.2",
    "topic": "Infarto agudo do miocárdio",
    "module": "Clínica Médica",
    "text": "Médico plantonista atende paciente de 55 anos, sexo masculino, admitido com quadro de dor torácica típica há 2 horas. Ao exame físico apresenta-se ansioso, sudoreico, com pressão arterial de 150/90 mmHg e frequência cardíaca de 95 bpm. O eletrocardiograma de admissão revela supradesnivelamento do segmento ST nas derivações DII, DIII e aVF. Considerando a necessidade de investigar possível acometimento do ventrículo direito, determine quais derivações adicionais devem ser solicitadas.",
    "options": [
      "V7 e V8.",
      "V3R e V4R.",
      "V1 e V2.",
      "D1 e aVL.",
      "V5 e V6."
    ],
    "correctAnswer": 1,
    "explanation": "Infarto de parede inferior (supra em DII, DIII, aVF) pode envolver o ventrículo direito, já que ambos costumam ser irrigados pela coronária direita. Pesquisa-se com derivações direitas: V3R e V4R; supra ≥ 1 mm em V4R confirma acometimento do VD.",
    "commentary": "V7 e V8 (A): avaliam a parede posterior (dorsal).\n\nV1 e V2 (C): são derivações padrão; podem mostrar imagem em espelho da parede posterior.\n\nD1 e aVL (D): parede lateral alta.\n\nV5 e V6 (E): parede lateral.",
    "tip": "IAM inferior → V3R/V4R; se VD acometido, evitar nitrato e diurético e dar volume.",
    "reference": "Diretriz da SBC sobre tratamento do IAM com supradesnível de ST, 2015. ESC Guidelines for ACS, 2023.",
    "tags": [
      "infarto do ventrículo direito",
      "infarto inferior",
      "derivações direitas",
      "eletrocardiograma"
    ]
  },
  {
    "id": "iamspe2026-5",
    "topography": "2.1",
    "topic": "DPOC",
    "module": "Clínica Médica",
    "text": "Um homem de 50 anos, com histórico de doença pulmonar obstrutiva crônica (DPOC) há 15 anos, realiza um eletrocardiograma de rotina. O laudo menciona achados sugestivos de sobrecarga atrial direita. Identifique o achado eletrocardiográfico característico desta condição:",
    "options": [
      "Onda P com duração > 120 ms e entalhe em DII (P mitrale).",
      "Onda P com amplitude > 0,25 mV em DII (P pulmonale).",
      "Porção final negativa da onda P em V1 com área > 40 ms x 0,1 mV (Índice de Morris).",
      "Desvio do eixo da onda P para a esquerda, entre –30° e –45°.",
      "Onda P positiva e apiculada, seguida de segmento PR isoelétrico."
    ],
    "correctAnswer": 1,
    "explanation": "A sobrecarga atrial direita (comum no cor pulmonale da DPOC) gera onda P apiculada com amplitude > 2,5 mm (0,25 mV) em DII, DIII e aVF — a \"P pulmonale\".",
    "commentary": "P > 120 ms com entalhe (A): P mitrale, sobrecarga atrial esquerda.\n\nÍndice de Morris (C): também indica sobrecarga atrial esquerda.\n\nEixo da P à esquerda (D): sugere ritmo atrial ectópico ou SAE; na SAD o eixo da P desvia para a direita.\n\nP positiva seguida de PR isoelétrico (E): descreve uma onda P normal.",
    "tip": "P pulmonale: alta (> 2,5 mm); P mitrale: larga (> 120 ms) e bífida.",
    "reference": "Diretriz da SBC sobre Análise e Emissão de Laudos Eletrocardiográficos, 2022.",
    "tags": [
      "sobrecarga atrial direita",
      "P pulmonale",
      "DPOC",
      "eletrocardiograma"
    ]
  },
  {
    "id": "iamspe2026-6",
    "topography": "2.2",
    "topic": "Arritmias",
    "module": "Clínica Médica",
    "text": "Paciente de 45 anos, previamente hígido, é levado ao pronto-socorro após episódio sincopal. Familiares referem que o paciente apresentou movimentos tônico-clônicos generalizados. Ao exame físico encontra-se consciente, orientado, normotenso. O eletrocardiograma evidencia ritmo cardíaco com frequência de aproximadamente 180 bpm, ausência de ondas P identificáveis, complexos QRS estreitos e regulares, com presença de pseudo-S em DII, DIII e aVF, e pseudo-R em V1. Identifique o diagnóstico eletrocardiográfico mais provável.",
    "options": [
      "Taquicardia paroxística supraventricular por reentrada nodal.",
      "Taquicardia ventricular monomórfica sustentada.",
      "Flutter atrial com condução 2:1.",
      "Taquicardia atrial unifocal.",
      "Fibrilação atrial com resposta ventricular rápida."
    ],
    "correctAnswer": 0,
    "explanation": "Taquicardia regular de QRS estreito a 180 bpm, sem P visíveis, com pseudo-S em parede inferior e pseudo-R' em V1 (ondas P retrógradas logo após o QRS): taquicardia por reentrada nodal (TRN), a taquicardia supraventricular paroxística mais comum. A síncope com abalos pode ser convulsiva por baixo débito.",
    "commentary": "TV monomórfica (B): o QRS seria largo.\n\nFlutter 2:1 (C): frequência típica de ~150 bpm e ondas F em dente de serra.\n\nTaquicardia atrial (D): ondas P visíveis antes do QRS, com morfologia diferente da sinusal.\n\nFA (E): ritmo irregular.",
    "tip": "Pseudo-r' em V1 + pseudo-S inferior = reentrada nodal típica.",
    "reference": "Diretriz Brasileira de Arritmias Cardíacas (SBC). ESC Guidelines for SVT, 2019.",
    "tags": [
      "taquicardia por reentrada nodal",
      "taquicardia supraventricular",
      "eletrocardiograma",
      "síncope"
    ]
  },
  {
    "id": "iamspe2026-7",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Cirurgia",
    "text": "Um paciente é diagnosticado com pancreatite aguda e evolui com piora do quadro clínico.\n\nIdentifique o marcador laboratorial cuja elevação está mais consistentemente associada a um prognóstico grave e a maior risco de complicações nesta condição:",
    "options": [
      "Amilase sérica.",
      "Lipase sérica.",
      "Proteína C-reativa.",
      "Desidrogenase lática (DHL).",
      "Gama-glutamil transferase (GGT)."
    ],
    "correctAnswer": 2,
    "explanation": "Entre as opções, a proteína C-reativa é o marcador laboratorial isolado com melhor correlação com gravidade: PCR > 150 mg/L após 48 h associa-se a pancreatite grave e necrose. Amilase e lipase servem para diagnóstico, não para prognóstico.",
    "commentary": "Amilase (A): o nível não se correlaciona com gravidade.\n\nLipase (B): idem.\n\nDHL (D): faz parte do escore de Ranson, mas não é o marcador isolado mais consistente.\n\nGGT (E): sugere etiologia biliar, não gravidade.",
    "tip": "Pancreatite: amilase/lipase diagnosticam; PCR > 150 mg/L em 48 h e escores (BISAP, Ranson) dão a gravidade.",
    "reference": "ACG Guideline — Management of Acute Pancreatitis, 2024. Revised Atlanta Classification, 2012.",
    "tags": [
      "pancreatite aguda",
      "proteína C-reativa",
      "prognóstico",
      "marcadores de gravidade"
    ]
  },
  {
    "id": "iamspe2026-8",
    "topography": "2.1",
    "topic": "Pneumonia comunitária",
    "module": "Clínica Médica",
    "text": "Um adulto de meia-idade, previamente hígido, inicia quadro abrupto de febre, calafrios, tosse e dispneia, evoluindo com dor torácica e opacidade radiográfica focal. Estabeleça a conduta diagnóstica inicial mais adequada no manejo sindrômico desse caso, considerando etiologias usuais e achados cardinais:",
    "options": [
      "Priorize diagnóstico de tuberculose pulmonar e solicite baciloscopia seriada como primeiro passo.",
      "Considere pneumonia adquirida na comunidade e estruture a avaliação clínica com confirmação radiográfica inicial.",
      "Presuma broncoespasmo alérgico e indique apenas broncodilatador de curta duração.",
      "Hipotetize hemorragia alveolar difusa e solicite lavado broncoalveolar como teste inicial.",
      "Classifique como pneumonia hospitalar e inicie cobertura para bacilos multirresistentes."
    ],
    "correctAnswer": 1,
    "explanation": "Quadro agudo de febre, calafrios, tosse, dispneia, dor pleurítica e opacidade focal em adulto previamente hígido, fora do hospital: pneumonia adquirida na comunidade. A avaliação inclui confirmação radiográfica e estratificação de gravidade (CURB-65) para decidir local e tratamento.",
    "commentary": "Tuberculose primeiro (A): o início abrupto não sugere TB.\n\nBroncoespasmo alérgico (C): não explica febre e consolidação.\n\nHemorragia alveolar (D): rara, com hemoptise e infiltrado difuso; lavado não é teste inicial.\n\nPneumonia hospitalar (E): o paciente não estava internado.",
    "tip": "PAC: diagnóstico clínico + radiológico; CURB-65 decide onde tratar.",
    "reference": "Diretrizes Brasileiras para Pneumonia Adquirida na Comunidade em Adultos (SBPT, 2018).",
    "tags": [
      "pneumonia adquirida na comunidade",
      "radiografia de tórax",
      "CURB-65",
      "pneumologia"
    ]
  },
  {
    "id": "iamspe2026-9",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "Em um paciente com insuficiência cardíaca descompensada e hipoperfusão periférica refratária à terapia inicial com diuréticos, indique a droga vasoativa de escolha que possui efeito inotrópico positivo puro, sem ação vasoconstritora significativa:",
    "options": [
      "Dobutamina.",
      "Noradrenalina.",
      "Dopamina.",
      "Adrenalina.",
      "Vasopressina."
    ],
    "correctAnswer": 0,
    "explanation": "A dobutamina é agonista β1 predominante, com efeito inotrópico positivo e leve vasodilatação (β2), sem vasoconstrição significativa. É a droga de escolha na IC descompensada com baixo débito/hipoperfusão (perfil frio), desde que a pressão permita.",
    "commentary": "Noradrenalina (B): vasopressor (α1), usada se houver hipotensão importante.\n\nDopamina (C): efeito dose-dependente, com vasoconstrição em doses altas e mais arritmias.\n\nAdrenalina (D): inotrópica e vasoconstritora, mais arritmogênica.\n\nVasopressina (E): vasoconstritora pura, sem efeito inotrópico.",
    "tip": "Frio e seco/úmido com PA adequada → dobutamina; frio e hipotenso → noradrenalina + dobutamina.",
    "reference": "Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda (SBC, 2018).",
    "tags": [
      "dobutamina",
      "insuficiência cardíaca descompensada",
      "inotrópicos",
      "choque cardiogênico"
    ]
  },
  {
    "id": "iamspe2026-10",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "Um paciente idoso com história de dispneia progressiva, ortopneia e edemas em membros inferiores é avaliado com crepitações pulmonares e turgência jugular. Organize o diagnóstico sindrômico de insuficiência cardíaca, segundo critérios validados para prática clínica:",
    "options": [
      "Utilize somente BNP elevado como critério isolado de confirmação.",
      "Baseie-se em um escore de Duke modificado para coronariopatia crônica.",
      "Confirme por tomografia de tórax com contraste em todos os casos.",
      "Aplique critérios de Framingham e/ou pontuação de Boston para definir o diagnóstico clínico.",
      "Apoie o diagnóstico na estimativa clínica subjetiva do examinador."
    ],
    "correctAnswer": 3,
    "explanation": "O diagnóstico clínico de insuficiência cardíaca usa critérios validados, como os de Framingham (2 maiores ou 1 maior + 2 menores) e o escore de Boston. O BNP e o ecocardiograma complementam a confirmação.",
    "commentary": "BNP isolado (A): ajuda, mas não deve ser usado isoladamente.\n\nEscore de Duke (B): é para endocardite (ou teste ergométrico), não para IC.\n\nTC de tórax em todos (C): não faz parte do diagnóstico.\n\nImpressão subjetiva (E): a questão pede critérios validados.",
    "tip": "Framingham: 2 maiores, ou 1 maior + 2 menores.",
    "reference": "Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda (SBC, 2018).",
    "tags": [
      "insuficiência cardíaca",
      "critérios de Framingham",
      "critérios de Boston",
      "diagnóstico"
    ]
  },
  {
    "id": "iamspe2026-11",
    "topography": "6.1",
    "topic": "Artrite reumatoide",
    "module": "Clínica Médica",
    "text": "Um paciente do sexo masculino, 58 anos, é avaliado no ambulatório com queixa de rigidez articular matinal que persiste por 90 minutos após o despertar, acompanhada de edema e calor articular em articulações de pequenas articulações das mãos. Ao exame físico, identifica-se   poliartrite  simétrica     acometendo     interfalangeanas     proximais   e metacarpofalangeanas, sem evidências de eroses ósseas ao radiograma. Solicitados exames laboratoriais que revelam elevação de marcadores inflamatórios. Analise a sequência de manifestações clínicas e características apresentadas e identifique qual aspecto é compatível com o padrão de apresentação de uma doença articular reumática:",
    "options": [
      "Presença de eroses ósseas e limitação de movimento com reversibilidade das deformidades articulares.",
      "Rigidez matinal que persiste por mais de uma hora associada a poliartrite crônica simétrica e aditiva acometendo preferencialmente nos punhos e joelhos.",
      "Lesão discoide fotossensível com possibilidade de reversibilidade sem alterações estruturais permanentes das articulações.",
      "Manifestação isolada em grande articulação com deformidades irreversíveis do tipo \"em ziguezague\" nas interfalangeanas.",
      "Sintomatologia atenuada pela madrugada com melhora importante durante o repouso prolongado e ausência de calor articular ao toque."
    ],
    "correctAnswer": 1,
    "explanation": "Rigidez matinal prolongada (> 1 hora) com poliartrite simétrica, aditiva e crônica de pequenas articulações (IFP, MCF e punhos) é o padrão da artrite reumatoide. Foi a alternativa considerada correta.",
    "commentary": "Erosões com deformidades reversíveis (A): erosões indicam dano estrutural irreversível; deformidades redutíveis são típicas da artropatia de Jaccoud (lúpus).\n\nLesão discoide (C): manifestação cutânea do lúpus.\n\nMonoartrite de grande articulação (D): padrão diferente; o \"zigue-zague\" é da AR nas mãos.\n\nMelhora com repouso (E): dor inflamatória piora com repouso e melhora com movimento.",
    "alert": "A alternativa B cita \"preferencialmente punhos e joelhos\"; na AR o acometimento preferencial é de mãos (IFP, MCF) e punhos. Ainda assim é a única compatível.",
    "tip": "Dor inflamatória: rigidez matinal > 1 h, melhora com movimento.",
    "reference": "ACR/EULAR 2010 Classification Criteria for Rheumatoid Arthritis. SBR — Recomendações para AR, 2022.",
    "tags": [
      "artrite reumatoide",
      "rigidez matinal",
      "poliartrite",
      "reumatologia"
    ]
  },
  {
    "id": "iamspe2026-12",
    "topography": "6.1",
    "topic": "Lúpus eritematoso sistêmico",
    "module": "Clínica Médica",
    "text": "Uma paciente com diagnóstico confirmado de lúpus eritematoso sistêmico em acompanhamento ambulatorial refere desenvolvimento insidioso de edema em membros inferiores, hematúria e redução gradual de acuidade visual nos últimos três meses. A avaliação laboratorial revela proteinúria significativa, elevação de creatinina sérica e redução de complemento C3 e C4. Biópsia renal é realizada para confirmação diagnóstica. Qual classificação histológica de glomerulonefrite lúpica é mais frequentemente associada com prognóstico mais grave e maior necessidade de terapia imunossupressora agressiva?",
    "options": [
      "Mesangial mínima com envolvimento predominantemente endotelial e preservação da arquitetura glomerular.",
      "Proliferativa segmentar e focal, com ciclos alternados de atividade e remissão com prognóstico intermediário.",
      "Proliferativa difusa, caracterizada por aumento celular em mais de 50% dos glomérulos com potencial de progressão rápida para insuficiência renal.",
      "Membranosa pura sem sinais de proliferação celular e sem redução apreciável de complemento sérico.",
      "Esclerose glomerular avançada com fibrose intersticial associada a redução irreversível da função renal precoce."
    ],
    "correctAnswer": 2,
    "explanation": "A nefrite lúpica classe IV (proliferativa difusa, > 50% dos glomérulos) é a forma mais comum e mais grave, com hematúria, proteinúria, consumo de complemento e risco de progressão rápida. Exige indução com imunossupressão intensa (micofenolato ou ciclofosfamida + corticoide).",
    "commentary": "Mesangial mínima (A): classe I, prognóstico excelente.\n\nProliferativa focal (B): classe III (< 50% dos glomérulos), também grave, mas menos que a IV.\n\nMembranosa (D): classe V, síndrome nefrótica, prognóstico melhor.\n\nEsclerose avançada (E): classe VI, sem atividade inflamatória — não se beneficia de imunossupressão.",
    "tip": "Nefrite lúpica: III e IV (proliferativas) = tratar agressivamente; VI = só suporte renal.",
    "reference": "KDIGO Clinical Practice Guideline for Lupus Nephritis, 2024. Classificação ISN/RPS 2003 (revisada 2018).",
    "tags": [
      "nefrite lúpica",
      "lúpus eritematoso sistêmico",
      "glomerulonefrite",
      "classificação ISN/RPS"
    ]
  },
  {
    "id": "iamspe2026-13",
    "topography": "2.2",
    "topic": "Fibrilação atrial",
    "module": "Clínica Médica",
    "text": "Um paciente com histórico de fibrilação atrial é admitido na emergência com um novo episódio de arritmia. Após estabilização inicial, a equipe médica opta por iniciar a infusão de amiodarona. Diante do caso, avalie a correta administração do fármaco:",
    "options": [
      "Diluir a dose prescrita em 100 mL de soro fisiológico 0,9%.",
      "A medicação pode ser administrada em bolus, sem diluição, em situações de urgência.",
      "É recomendado diluir a dose em 250 mL de soro glicosado 5%.",
      "Orientar o paciente sobre o risco de hipertensão e insônia como reações comuns.",
      "A amiodarona injetável deve ser administrada exclusivamente por via intramuscular profunda."
    ],
    "correctAnswer": 2,
    "explanation": "A amiodarona endovenosa deve ser diluída em soro glicosado 5%, com que é estável; em solução salina pode precipitar. Para infusão contínua usa-se SG 5% (ex.: 250 mL), preferencialmente em acesso central quando a concentração é alta, para reduzir flebite.",
    "commentary": "Diluir em SF 0,9% (A): a diluição recomendada é em SG 5%.\n\nBolus sem diluição (B): mesmo na PCR, é dada em bolus de 300 mg; em pacientes com pulso, em 10–20 minutos diluída, pelo risco de hipotensão.\n\nHipertensão e insônia (D): os efeitos agudos são hipotensão e bradicardia.\n\nVia intramuscular (E): não é via de uso.",
    "tip": "Amiodarona EV: sempre em SG 5%; risco de flebite e hipotensão.",
    "reference": "Bula da amiodarona injetável (Anvisa). ACLS/AHA 2020.",
    "tags": [
      "amiodarona",
      "fibrilação atrial",
      "diluição de medicamentos",
      "antiarrítmicos"
    ]
  },
  {
    "id": "iamspe2026-14",
    "topography": "2.1",
    "topic": "Asma",
    "module": "Clínica Médica",
    "text": "Um adulto com episódios recorrentes de dispneia, tosse e sibilos, sem alterações estruturais prévias, chega assintomático à consulta de seguimento. Defina o procedimento diagnóstico prioritário para comprovar obstrução variável ao fluxo aéreo, quando necessário para classificação do caso:",
    "options": [
      "Solicitar radiografia de tórax para confirmar hiperinsuflação como critério definidor.",
      "Priorizar dosagem de IgE total como marcador único de confirmação.",
      "Adotar gasometria arterial de rotina para documentar alcalose respiratória como prova diagnóstica.",
      "Realizar pletismografia corporal para estimar volumes e concluir o diagnóstico inicial.",
      "Aplicar espirometria com prova broncodilatadora positiva como principal critério de confirmação."
    ],
    "correctAnswer": 4,
    "explanation": "Em adulto com sintomas recorrentes sugestivos de asma, a confirmação da limitação variável ao fluxo aéreo é feita por espirometria com prova broncodilatadora (aumento do VEF1 ≥ 12% e ≥ 200 mL). Se normal, pode-se usar variabilidade do PFE ou broncoprovocação.",
    "commentary": "Radiografia (A): costuma ser normal e não define asma.\n\nIgE total (B): pode indicar atopia, mas não confirma asma.\n\nGasometria (C): não tem papel diagnóstico fora da crise.\n\nPletismografia (D): mede volumes, não é exame inicial.",
    "tip": "Asma: espirometria com broncodilatador é o exame confirmatório inicial.",
    "reference": "GINA 2024. SBPT — Recomendações para o manejo da asma, 2020.",
    "tags": [
      "asma",
      "espirometria",
      "prova broncodilatadora",
      "diagnóstico"
    ]
  },
  {
    "id": "iamspe2026-15",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Cirurgia",
    "text": "Um paciente apresenta dor súbita em andar superior do abdome com irradiação dorsal, náuseas e vômitos, sinais inflamatórios e instabilidade inicial. Estabeleça os elementos necessários para firmar o diagnóstico de pancreatite aguda no atendimento inicial:",
    "options": [
      "Indicar colangiopancreatografia endoscópica retrógrada (CPRE) imediata como único parâmetro para confirmação etiológica.",
      "Priorizar ultrassonografia hepática isolada para concluir o diagnóstico.",
      "Solicitar testes de gordura fecal para fundamentar o diagnóstico agudo.",
      "Confirmar por TC contrastada sempre antes de qualquer outro exame laboratorial.",
      "Reconhecer o quadro clínico típico e demonstrar elevação de amilase ou lipase ≥ 3× o limite superior, associando método de imagem compatível quando indicado."
    ],
    "correctAnswer": 4,
    "explanation": "O diagnóstico de pancreatite aguda exige 2 de 3 critérios (Atlanta revisado): dor abdominal típica, amilase ou lipase ≥ 3 vezes o limite superior e achados de imagem compatíveis. A imagem só é necessária se faltar um dos outros critérios ou houver dúvida.",
    "commentary": "CPRE imediata (A): é terapêutica em colangite ou obstrução persistente, não diagnóstica.\n\nUltrassom isolado (B): serve para pesquisar etiologia biliar, não fecha o diagnóstico.\n\nGordura fecal (C): avalia insuficiência exócrina crônica.\n\nTC sempre (D): a TC precoce não é rotina; é reservada para dúvida diagnóstica ou após 72 h se houver piora.",
    "tip": "Pancreatite: 2 de 3 — dor típica, enzimas ≥ 3×, imagem.",
    "reference": "Revised Atlanta Classification, 2012. ACG Guideline — Acute Pancreatitis, 2024.",
    "tags": [
      "pancreatite aguda",
      "critérios de Atlanta",
      "lipase",
      "diagnóstico"
    ]
  },
  {
    "id": "iamspe2026-16",
    "topography": "2.2",
    "topic": "Síndrome coronariana aguda",
    "module": "Clínica Médica",
    "text": "Um paciente apresenta-se ao pronto-socorro com dor precordial retroesternal em aperto há 45 minutos, acompanhada de diaforese profusa, náuseas e sensação de morte iminente. O sintoma foi desencadeado durante repouso, sem esforço físico prévio, e persiste apesar do repouso contínuo. O eletrocardiograma evidencia ondas T invertidas difusas com discreto infradesnivelamento do segmento ST. Identifique a classificação de síndrome coronariana aguda correspondente a este padrão de apresentação:",
    "options": [
      "Angina estável, pois a dor é desencadeada preferencialmente em repouso e desaparece após poucos minutos de inatividade contínua.",
      "Angina de Prinzmetal, ocorrendo tipicamente durante situações de repouso noturno ou matutino em pacientes jovens sem fatores de risco coronariano significativo.",
      "Infarto agudo do miocárdio com supradesnivelamento do segmento ST, caracterizado por alterações eletrocardiográficas difusas com ondas T invertidas.",
      "Angina variante, apresentando desconforto retroesternal não aliviado completamente pelo repouso ou nitratos, acompanhado de alterações eletrocardiográficas dinâmicas sugestivas de isquemia miocárdica.",
      "Infarto agudo do miocárdio sem supradesnivelamento do segmento ST, em que a dor persiste além de 30 minutos, pouco afetada pelo repouso ou nitratos, associado a infradesnivelamento de ST."
    ],
    "correctAnswer": 4,
    "explanation": "Dor torácica típica em repouso, prolongada (> 20–30 min) e persistente, com infradesnivelamento de ST e inversão de T, sem supra de ST: síndrome coronariana aguda sem supra. A presença de dor prolongada e intensa sugere infarto sem supra (IAMSSST), que se confirma com troponina.",
    "commentary": "Angina estável (A): é desencadeada por esforço e cede com repouso.\n\nPrinzmetal (B): cursa com supra de ST transitório durante o espasmo.\n\nIAM com supra (C): exigiria supradesnivelamento de ST.\n\nAngina variante (D): é sinônimo de Prinzmetal; a descrição dada mistura com angina instável.",
    "tip": "Diferenciar IAMSSST de angina instável = troponina.",
    "reference": "Diretrizes da SBC sobre Angina Instável e IAM sem Supradesnível de ST, 2021.",
    "tags": [
      "síndrome coronariana aguda",
      "infarto sem supradesnivelamento de ST",
      "troponina",
      "dor torácica"
    ]
  },
  {
    "id": "iamspe2026-17",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "Uma mulher de 45 anos com história clínica de insuficiência cardíaca é internada com dispneia paroxística noturna há três noites consecutivas, edema bilateral de tornozelos ao final do dia com melhora após repouso noturno, hepatomegalia dolorosa à palpação profunda e refluxo hepatojugular positivo. Radiografia de tórax evidencia cardiomegalia (índice cardiotorácico > 0,5) e linhas B de Kerley. Selecione o critério diagnóstico de insuficiência cardíaca adequadamente representado neste caso clínico:",
    "options": [
      "Dois critérios maiores (dispneia paroxística noturna e cardiomegalia radiográfica) já confirmam o diagnóstico segundo os critérios de Framingham.",
      "Presença isolada de edema periférico e taquicardia leve totaliza dois critérios menores, suficientes para confirmação diagnóstica.",
      "Cardiomegalia radiográfica isolada com linhas B de Kerley e hepatomegalia representa diagnóstico definitivo sem critérios adicionais.",
      "Hepatomegalia é critério maior, somando-se à dispneia paroxística noturna, cardiomegalia e refluxo hepatojugular para diagnóstico definitivo.",
      "Achados clínicos e radiográficos obrigam o uso dos critérios de Boston, em substituição aos de Framingham, para confirmação diagnóstica."
    ],
    "correctAnswer": 0,
    "explanation": "Pelos critérios de Framingham, o diagnóstico exige 2 critérios maiores, ou 1 maior + 2 menores. Dispneia paroxística noturna e cardiomegalia radiográfica são critérios maiores, e já bastam. O caso tem ainda refluxo hepatojugular (maior) e edema de tornozelos e hepatomegalia (menores).",
    "commentary": "Edema e taquicardia (B): dois critérios menores sem um maior não bastam.\n\nAchados radiográficos sem critérios adicionais (C): o diagnóstico é feito pela soma de critérios.\n\nHepatomegalia como maior (D): é critério menor.\n\nUso obrigatório de Boston (E): não há obrigatoriedade.",
    "tip": "Framingham — maiores: DPN, turgência jugular, estertores, cardiomegalia, EAP, B3, refluxo hepatojugular, PVC > 16; menores: edema, tosse noturna, dispneia de esforço, hepatomegalia, derrame pleural, taquicardia > 120.",
    "reference": "Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda (SBC, 2018).",
    "tags": [
      "insuficiência cardíaca",
      "critérios de Framingham",
      "dispneia paroxística noturna",
      "cardiomegalia"
    ]
  },
  {
    "id": "iamspe2026-18",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Ciências Básicas",
    "text": "Paciente de 62 anos, com diagnóstico de hipertensão arterial e histórico de taquicardia supraventricular, inicia tratamento com um fármaco que também é utilizado para controle de tremores essenciais. A melhora do quadro hipertensivo se dá pela redução do débito cardíaco e da resistência vascular periférica. Assinale a alternativa que descreve o mecanismo de ação principal do propranolol:",
    "options": [
      "Inibição da enzima conversora de angiotensina, impedindo a formação de angiotensina II.",
      "Atuação como diurético de alça, aumentando a excreção de sódio e água nos túbulos renais.",
      "Antagonismo não seletivo dos receptores beta-adrenérgicos, bloqueando os efeitos da adrenalina e noradrenalina.",
      "Bloqueio dos canais de cálcio nas células musculares lisas dos vasos, resultando em vasodilatação.",
      "Estímulo de receptores alfa-2 adrenérgicos centrais, diminuindo o fluxo simpático para a periferia."
    ],
    "correctAnswer": 2,
    "explanation": "O propranolol é betabloqueador não seletivo (β1 e β2): reduz frequência e contratilidade (débito cardíaco) e a liberação de renina. Por bloquear β2, é útil no tremor essencial, na profilaxia de enxaqueca e na hipertensão portal, mas é contraindicado na asma.",
    "commentary": "Inibição da ECA (A): mecanismo de captopril e enalapril.\n\nDiurético de alça (B): furosemida.\n\nBloqueio de canais de cálcio (D): anlodipino, nifedipino.\n\nAgonista α2 central (E): clonidina, metildopa.",
    "tip": "Propranolol: não seletivo, lipofílico — tremor, enxaqueca, varizes de esôfago, tireotoxicose.",
    "reference": "Goodman & Gilman — As Bases Farmacológicas da Terapêutica, 13ª ed.",
    "tags": [
      "propranolol",
      "betabloqueador",
      "hipertensão",
      "farmacologia"
    ]
  },
  {
    "id": "iamspe2026-19",
    "topography": "14",
    "topic": "Intoxicações",
    "module": "Ciências Básicas",
    "text": "Um paciente é trazido ao serviço de emergência com depressão respiratória, miose puntiforme e rebaixamento do nível de consciência. A suspeita clínica é de intoxicação exógena por analgésicos narcóticos. Um fármaco é prontamente administrado por via endovenosa, resultando em melhora rápida e significativa do padrão respiratório e do estado de alerta do paciente. Indique o mecanismo de ação do fármaco de primeira escolha para reverter este quadro:",
    "options": [
      "Bloqueio da recaptação de serotonina e noradrenalina no sistema nervoso central.",
      "Antagonismo competitivo nos receptores benzodiazepínicos, revertendo a sedação.",
      "Inibição da enzima acetilcolinesterase nos terminais nervosos.",
      "Competição e deslocamento do agente tóxico dos receptores opioides.",
      "Ação como agonista adrenérgico para estimular o centro respiratório."
    ],
    "correctAnswer": 3,
    "explanation": "Depressão respiratória, miose puntiforme e rebaixamento sugerem intoxicação por opioide. O antídoto é a naloxona, antagonista competitivo dos receptores opioides (μ, κ, δ), que desloca o opioide e reverte rapidamente os efeitos. A meia-vida curta pode exigir doses repetidas ou infusão.",
    "commentary": "Bloqueio de recaptação de serotonina e noradrenalina (A): mecanismo de antidepressivos duais.\n\nAntagonista benzodiazepínico (B): flumazenil, que não reverte opioides.\n\nInibição da acetilcolinesterase (C): neostigmina/fisostigmina.\n\nAgonista adrenérgico (E): não é antídoto de opioide.",
    "tip": "Tríade do opioide: miose, depressão respiratória e coma → naloxona.",
    "reference": "Goldfrank's Toxicologic Emergencies, 11ª ed. AHA 2020 — Emergências associadas a opioides.",
    "tags": [
      "intoxicação por opioides",
      "naloxona",
      "toxicologia",
      "antídotos"
    ]
  },
  {
    "id": "iamspe2026-20",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente gestante, com 32 semanas, é admitida na sala de emergência com diagnóstico de pré-eclâmpsia grave, apresentando cefaleia, escotomas visuais e níveis pressóricos elevados. A equipe médica decide iniciar a infusão de sulfato de magnésio 10% para neuroproteção e prevenção de eclâmpsia. Determine o parâmetro de monitoramento e a via de administração adequados durante a terapia:",
    "options": [
      "A infusão endovenosa (EV) deve ser rápida, a uma taxa de 150 mg por segundo, para atingir o nível sérico terapêutico.",
      "O monitoramento deve incluir Sinais Vitais (SSVV), Eletrocardiograma (ECG), reflexos tendinosos profundos e função renal.",
      "A administração intramuscular (IM) é preferível, devendo ser utilizada mesmo se um acesso EV estiver disponível.",
      "A principal reação adversa esperada é a hipercalcemia, que deve ser monitorada e tratada preventivamente.",
      "A solução a 10% não pode ser administrada em pediatria, sendo de uso exclusivo em adultos."
    ],
    "correctAnswer": 1,
    "explanation": "Durante o uso de sulfato de magnésio, monitoram-se sinais vitais (especialmente frequência respiratória), reflexos patelares (a hiporreflexia é o primeiro sinal de toxicidade), diurese e função renal (o magnésio é eliminado pelo rim). Pode-se monitorar o ECG. O antídoto é o gluconato de cálcio.",
    "commentary": "Infusão rápida (A): o ataque é de 4–6 g EV em 15–20 minutos; infusão rápida causa toxicidade.\n\nIM preferível (C): a via IM (Pritchard) é alternativa quando não há acesso EV ou bomba.\n\nHipercalcemia (D): o efeito adverso é a hipermagnesemia; pode até ocorrer hipocalcemia.\n\nProibido em pediatria (E): o sulfato de magnésio é usado em pediatria (asma grave, hipomagnesemia).",
    "tip": "Toxicidade do MgSO₄: reflexo patelar abolido → FR < 12 → parada. Antídoto: gluconato de cálcio 10%.",
    "reference": "Ministério da Saúde — Manual de Gestação de Alto Risco, 2022. FEBRASGO — Pré-eclâmpsia, 2023.",
    "tags": [
      "sulfato de magnésio",
      "pré-eclâmpsia",
      "eclâmpsia",
      "monitorização"
    ]
  },
  {
    "id": "iamspe2026-21",
    "topography": "10",
    "topic": "Raiva",
    "module": "Clínica Médica",
    "text": "Chega no seu plantão em Unidade de Pronto Atendimento em São Paulo um adolescente de 16 anos com ferimento cortocontuso de 2 cm em face por mordedura de sagui doméstico pertencente à família. A respeito da sua conduta, aponte a alternativa mais adequada:",
    "options": [
      "Deve-se realizar limpeza e desbridamento de tecidos desvitalizados e coleta de cultura do ferimento.",
      "Lesões menores de 2,5 cm em face são pequenas, e consideradas lesões leves.",
      "Em sendo animal observável e saudável, não está indicada vacina antitetânica.",
      "Apesar de ser animal observável, existe indicação de sorovacinação antirrábica.",
      "Deve-se fazer limpeza com Clorexidina e sutura primária do ferimento aproximando por camadas o subcutâneo e a pele."
    ],
    "correctAnswer": 3,
    "explanation": "Mordedura por primata não humano (sagui), mesmo domiciliado, é considerada de alto risco para raiva no protocolo do Ministério da Saúde: esses animais não são considerados observáveis. Ferimento na face também é grave. Indica-se sorovacinação (vacina + soro ou imunoglobulina antirrábica).",
    "commentary": "Cultura do ferimento (A): não é rotina; a limpeza é feita com água e sabão.\n\nLesão < 2,5 cm em face é leve (B): ferimentos em face, cabeça, mãos e pés são graves independentemente do tamanho.\n\nSem antitetânica (C): a profilaxia do tétano depende do estado vacinal, não do animal.\n\nSutura primária por camadas (E): mordeduras não devem ser suturadas de rotina; se necessário, aproximação e após infiltração do soro.",
    "tip": "Morcego e primatas não humanos = sempre sorovacinação, mesmo se o animal estiver sadio.",
    "reference": "Ministério da Saúde — Protocolo de Profilaxia Pré, Pós e Reexposição da Raiva Humana no Brasil, 2022.",
    "tags": [
      "raiva",
      "profilaxia antirrábica",
      "mordedura de animal",
      "primatas"
    ]
  },
  {
    "id": "iamspe2026-22",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Durante consulta de seguimento habitual de Hipertensão Arterial na Unidade Básica de Saúde, seu paciente masculino de 67 anos pede sua avaliação sobre ferimento em sua perna. Ele teve um trauma leve há cerca de 7 dias com área de 3 cm de afastamento de bordos cutâneos, com exposição de tecido subcutâneo. No momento, a ferida apresenta-se seca, bordos ligeiramente elevados e róseos claros, com uma crosta sobre cicatrização da ferida. Aponte a alternativa correta:",
    "options": [
      "Um curativo oclusivo sobre o ferimento proporciona um pH levemente ácido e com baixa tensão de oxigênio na superfície da ferida.",
      "A taxa de epitelização de ferida sob um curativo oclusivo é semelhante à de uma ferida deixada descoberta.",
      "Por manter a borda afastada mesmo após 7 dias, está indicado o fechamento primário para acelerar cicatrização.",
      "A profilaxia antitetânica é importante, mas como o paciente não apresenta ferimento causado por objeto enferrujado ou animal, não há risco de tétano neste caso.",
      "Neste caso, há indicação de antibioticoterapia oral neste momento."
    ],
    "correctAnswer": 0,
    "explanation": "Ferida aberta cicatrizando por segunda intenção. Curativos oclusivos mantêm meio úmido, com pH levemente ácido e baixa tensão de oxigênio na superfície, o que estimula angiogênese, migração de queratinócitos e atividade fibroblástica, favorecendo a cicatrização.",
    "commentary": "Epitelização semelhante (B): sob curativo oclusivo úmido a epitelização é mais rápida (até 40–50%).\n\nFechamento primário após 7 dias (C): ferida antiga e colonizada não deve ser fechada primariamente.\n\nSem risco de tétano (D): qualquer ferida tem risco; a profilaxia depende do estado vacinal.\n\nAntibiótico oral (E): não há sinais de infecção.",
    "tip": "Meio úmido acelera a cicatrização; a crosta atrasa a epitelização.",
    "reference": "Sabiston Textbook of Surgery, 21ª ed. — Cicatrização de feridas.",
    "tags": [
      "cicatrização",
      "curativo oclusivo",
      "feridas",
      "segunda intenção"
    ]
  },
  {
    "id": "iamspe2026-23",
    "topography": "2.1",
    "topic": "Pneumotórax",
    "module": "Cirurgia",
    "text": "Homem, 32 anos, piloto de avião, procura o pronto socorro com dor leve em hemitórax direito há cerca de 2 horas, de início súbito, sem dispneia ou história de trauma. Na admissão, apresenta pouca dor, sem uso de musculatura acessória ou turgência jugular. Na suspeita de pneumotórax espontâneo, aponte a alternativa correta para este caso:",
    "options": [
      "O exame padrão-ouro para diagnóstico é a radiografia simples de tórax em duas posições.",
      "A ultrassonografia de tórax com transdutor linear de alta frequência tem valor preditivo negativo de até 100% para pneumotórax.",
      "Ao diagnóstico de pneumotórax, o tratamento imediato deve ser a inserção de agulha no segundo espaço costal ipsilateral, linha hemiclavicular.",
      "A resolução do quadro em até 2 dias descarta necessidade de procedimento cirúrgico.",
      "A redução do murmúrio vesicular do lado afetado é essencial para o diagnóstico."
    ],
    "correctAnswer": 1,
    "explanation": "A ultrassonografia de tórax (sinal do deslizamento pleural e linhas B) tem alta sensibilidade para pneumotórax; a presença de deslizamento pleural tem valor preditivo negativo próximo de 100%, excluindo pneumotórax naquele ponto.",
    "commentary": "Radiografia como padrão-ouro (A): o padrão-ouro é a tomografia.\n\nPunção com agulha (C): é para pneumotórax hipertensivo, não para o estável.\n\nResolução descarta cirurgia (D): a profissão de piloto (exposição a variações de pressão) é indicação de cirurgia preventiva mesmo após o primeiro episódio.\n\nMurmúrio reduzido essencial (E): pneumotórax pequeno pode ter exame normal.",
    "tip": "Pneumotórax espontâneo em piloto ou mergulhador: considerar cirurgia já no primeiro episódio.",
    "reference": "BTS Guideline for pleural disease, 2023. ATLS, 10ª ed.",
    "tags": [
      "pneumotórax espontâneo",
      "ultrassonografia de tórax",
      "sinal do deslizamento pleural",
      "cirurgia torácica"
    ]
  },
  {
    "id": "iamspe2026-24",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Dumping é um complexo de sintomas causado pelo rápido esvaziamento gástrico pós-prandial. Sobre o Dumping, assinale a alternativa correta:",
    "options": [
      "O Dumping precoce ocorre entre 2 e 3 horas da ingesta alimentar.",
      "O Dumping Tardio se manifesta por sintomas de hipoglicemia.",
      "Cintilografia de esvaziamento gástrico é exame de escolha para diagnóstico de Dumping.",
      "No Dumping precoce, a ingesta de alimento hipotônico induz um deslocamento do líquido intraluminal para o espaço extracelular.",
      "É mais comum após reconstrução em Y-de-Roux que em Billroth II."
    ],
    "correctAnswer": 1,
    "explanation": "O dumping tardio ocorre 1 a 3 horas após a refeição: a chegada rápida de carboidratos ao intestino causa pico glicêmico e liberação exagerada de insulina, seguida de hipoglicemia (sudorese, tremor, confusão).",
    "commentary": "Dumping precoce em 2–3 h (A): o precoce ocorre em 15–30 minutos.\n\nCintilografia como escolha (C): o diagnóstico é clínico (escore de Sigstad) e pode ser confirmado por teste de tolerância à glicose.\n\nAlimento hipotônico no precoce (D): é o conteúdo hiperosmolar que puxa líquido do extracelular para a luz intestinal.\n\nMais comum após Y-de-Roux que após Billroth II (E): é mais comum após Billroth II/gastrectomias com perda do piloro.",
    "tip": "Dumping precoce (15–30 min) = osmótico/vasomotor; tardio (1–3 h) = hipoglicemia.",
    "reference": "Sabiston Textbook of Surgery, 21ª ed. — Estômago. Scarpellini E et al. International consensus on dumping syndrome, 2020.",
    "tags": [
      "síndrome de dumping",
      "hipoglicemia",
      "gastrectomia",
      "cirurgia bariátrica"
    ]
  },
  {
    "id": "iamspe2026-25",
    "topography": "3.1",
    "topic": "Hemorragia digestiva alta",
    "module": "Cirurgia",
    "text": "Mulher, 57 anos, com fraqueza e mal-estar há 1 dia, sem náusea ou vômito, procura pronto atendimento hoje após episódio de evacuação enegrecida de odor intenso. À entrada, tem pressão arterial 100 x 70 mmhg, pulso 106 bpm, contactuando, consciente, orientada. Considerando a principal hipótese diagnóstica, assinale a alternativa correta:",
    "options": [
      "A visualização de coágulo em dedo de luva em meio a fezes escurecidas corrobora com o diagnóstico de hemorragia digestiva alta.",
      "À entrada, devem ser puncionados acessos venosos calibrosos, passada sonda nasogástrica de rotina para diagnóstico e monitorizada diurese.",
      "A supressão ácida gástrica é importante, com os antagonistas de receptores H2 apresentando taxas de ressangramento semelhantes aos inibidores de bomba de prótons.",
      "O uso de antibióticos pode reduzir o risco de sangramento recorrente em pacientes internados por varizes de esôfago.",
      "Na ausência de sinais de sangramento ativo ou recente à endoscopia, está indicada a angiografia por tomografia com preparo intestinal."
    ],
    "correctAnswer": 3,
    "explanation": "Melena com taquicardia sugere hemorragia digestiva alta. Entre as afirmativas, é correto que antibiótico profilático (ceftriaxona) reduz infecções, ressangramento e mortalidade em cirróticos com hemorragia por varizes.",
    "commentary": "Coágulo no toque retal (A): coágulos sugerem sangramento baixo ou alto maciço; melena é que corrobora HDA.\n\nSonda nasogástrica de rotina (B): não é recomendada de rotina para diagnóstico.\n\nAnti-H2 igual a IBP (C): os IBPs são superiores para reduzir ressangramento.\n\nAngiotomografia com preparo intestinal (E): em HDA sem sangramento ativo não há indicação; angiotomografia não exige preparo.",
    "tip": "HDA varicosa: ceftriaxona + terlipressina/octreotide + EDA em 12 h.",
    "reference": "Baveno VII, 2022. ACG Clinical Guideline — Upper GI and ulcer bleeding, 2021.",
    "tags": [
      "hemorragia digestiva alta",
      "varizes de esôfago",
      "antibiótico profilático",
      "melena"
    ]
  },
  {
    "id": "iamspe2026-26",
    "topography": "16",
    "topic": "Obstrução intestinal",
    "module": "Cirurgia",
    "text": "Homem de 62 anos se apresenta no pronto socorro com dor mesogástrica e distensão abdominal, náusea com vômitos incoercíveis há 1 dia. Fumante de alta carga tabágica, tem antecedente de hipertensão arterial, pré-diabetes e dislipidemia. Nega procedimentos cirúrgicos abdominais. À entrada, apresenta Pressão Arterial 120 x 80 mmHg, pulso 92 bpm, glicemia capilar 123 mg/dL. À avaliação e conduta de entrada, assinale a melhor alternativa neste momento:",
    "options": [
      "A parede abdominal deve ser explorada para exclusão de hérnia de Petersen.",
      "A hipótese de pancreatite aguda deve ser testada pela realização de dosagem de amilase associada à realização de tomografia computadorizada de abdome.",
      "Ao encontrar uma hérnia encarcerada irredutível, é preconizada a realização de ultrassonografia para avaliar o conteúdo e a devida viabilidade desse.",
      "A ultrassonografia de abdome está indicada para avaliação de possíveis pontos de obstrução intestinal.",
      "Ressuscitação com cristaloide balanceado deve ser iniciada; a passagem de sonda nasogástrica para descompressão gástrica serve para controle de sintomas e como indicador de resposta terapêutica."
    ],
    "correctAnswer": 4,
    "explanation": "Quadro de obstrução intestinal (dor, distensão, vômitos incoercíveis). A conduta inicial é ressuscitação volêmica com cristaloide balanceado, correção eletrolítica e sonda nasogástrica para descompressão — que alivia sintomas e permite medir o débito como indicador de resposta.",
    "commentary": "Hérnia de Petersen na parede (A): é hérnia interna após Y-de-Roux; não se avalia pelo exame da parede e o paciente não tem cirurgia prévia.\n\nPancreatite com amilase e TC (B): o quadro sugere obstrução; a TC é útil, mas para a obstrução.\n\nUSG na hérnia encarcerada irredutível (C): a conduta é cirúrgica, não ultrassonográfica.\n\nUSG para pontos de obstrução (D): o exame de escolha é a tomografia com contraste.",
    "tip": "Obstrução intestinal: \"drip and suck\" (hidratação + sonda) e TC para causa e sofrimento.",
    "reference": "WSES — Bologna guidelines for adhesive small bowel obstruction, 2017/2018.",
    "tags": [
      "obstrução intestinal",
      "sonda nasogástrica",
      "ressuscitação volêmica",
      "abdome agudo obstrutivo"
    ]
  },
  {
    "id": "iamspe2026-27",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Cirurgia",
    "text": "A neoplasia de próstata é o câncer mais frequente no homem, quando não consideramos tumores de pele. No Brasil, devido estado atual de cobertura de detecção e assistência, cerca de um quarto dos pacientes vão morrer da doença. O rastreamento tem como objetivo identificar a doença em estágio localizado, o que está associado a taxas de cura superiores a 90%, contribuindo para modificar significativamente o atual panorama da condição. Para o rastreamento de câncer de próstata, assinale a alternativa correta:",
    "options": [
      "Em indivíduos em grupo de alto risco, é recomendado iniciar aos 50 anos e ser realizado anualmente.",
      "Indivíduos saudáveis e com mais de 10 anos de expectativa de vida podem repetir exames de rastreamento em 2-4 anos.",
      "Ao encontrar valor baixo de PSA em indivíduos com mais de 50 anos, há necessidade de associar o toque retal para exclusão de câncer de próstata.",
      "Familiares de portadores de polipose adenomatosa familiar são pacientes em alto risco para câncer de próstata.",
      "Diferente do câncer de bexiga, o câncer de próstata não tem relação com tabagismo."
    ],
    "correctAnswer": 1,
    "explanation": "Pela recomendação da Sociedade Brasileira de Urologia, homens saudáveis com expectativa de vida > 10 anos podem fazer rastreamento com PSA e toque a partir dos 50 anos (45 se alto risco) após decisão compartilhada; com PSA baixo, o intervalo pode ser ampliado para 2–4 anos.",
    "commentary": "Alto risco a partir dos 50 (A): negros e com parente de 1º grau iniciam aos 45 anos.\n\nPSA baixo exige toque (C): o toque é recomendado junto com o PSA, mas não \"para excluir câncer\" diante de PSA baixo.\n\nPolipose adenomatosa familiar (D): aumenta o risco de câncer colorretal; alto risco para próstata é BRCA2, Lynch, história familiar.\n\nSem relação com tabaco (E): o tabagismo se associa a pior prognóstico do câncer de próstata.",
    "alert": "O Ministério da Saúde/INCA não recomenda rastreamento populacional do câncer de próstata; a questão segue a posição da SBU.",
    "tip": "SBU: rastreamento a partir de 50 anos (45 em negros ou com história familiar), com decisão compartilhada.",
    "reference": "Sociedade Brasileira de Urologia — Recomendações sobre rastreamento do câncer de próstata, 2023. INCA, 2023.",
    "tags": [
      "câncer de próstata",
      "rastreamento",
      "PSA",
      "urologia"
    ]
  },
  {
    "id": "iamspe2026-28",
    "topography": "16",
    "topic": "Trauma abdominal",
    "module": "Cirurgia",
    "text": "Paciente masculino de 26 anos de idade, vítima de acidente de moto contra anteparo fixo (árvore na via pública), em uso de capacete, com velocidade aproximada de 80 Km/h, foi socorrido por equipe especializada e encaminhado ao hospital. Recebido em sala de emergência, queixando-se de forte dor abdominal, realizado avaliação inicial, com via aérea pérvia, sem cervicalgia, mantido colar cervical, saturação de 94% em ar ambiente, frequência respiratória de 20 ipm, frequência cardíaca de 96 bpm, pressão arterial de 100/70 mmHg, abdome plano, tenso, com dor à palpação difusa, pior em quadrante superior esquerdo, escala de Glasgow 15, pupilas isofotorreagentes, ausência de lesões externas relacionadas ao trauma. Submetido a exames laboratoriais com hemoglobina em 12,9 g/dL, hematócrito 40%, demais sem outras alterações. Assinale a alternativa que apresenta a melhor conduta a ser realizada na sequência:",
    "options": [
      "Manter paciente em observação por 4 horas, realizar analgesia e dar alta hospitalar após.",
      "Intubar o paciente e solicitar avaliação do cirurgião.",
      "Analgesia, solicitar radiografia de coluna cervical, tórax, abdome e pelve.",
      "Analgesia e solicitar tomografia computadorizada de corpo inteiro, sem contraste endovenoso.",
      "Analgesia e solicitar tomografia computadorizada de coluna cervical e tórax sem contraste e de abdome total com contraste endovenoso."
    ],
    "correctAnswer": 4,
    "explanation": "Trauma de alta energia com dor abdominal difusa, pior em quadrante superior esquerdo (suspeita de lesão esplênica), mas hemodinamicamente estável. O paciente estável deve ser investigado com tomografia: coluna cervical e tórax sem contraste (ou com) e abdome total com contraste endovenoso, para definir lesões de órgãos sólidos.",
    "commentary": "Observação e alta (A): mecanismo e exame exigem investigação.\n\nIntubar (B): via aérea pérvia e Glasgow 15 não indicam IOT.\n\nRadiografias (C): não avaliam lesão de víscera abdominal.\n\nTC sem contraste (D): o contraste EV é necessário para avaliar vísceras sólidas e sangramento ativo.",
    "tip": "Trauma abdominal fechado: instável → FAST/laparotomia; estável → TC com contraste.",
    "reference": "ATLS, 10ª ed. — Trauma abdominal e pélvico.",
    "tags": [
      "trauma abdominal fechado",
      "tomografia",
      "lesão esplênica",
      "ATLS"
    ]
  },
  {
    "id": "iamspe2026-29",
    "topography": "6.2",
    "topic": "Pé diabético",
    "module": "Cirurgia",
    "text": "Paciente feminina de 56 anos de idade, com antecedente de Hipertensão Arterial e Diabetes Mellitus, faz uso irregular de losartana e insulina. Vai ao pronto socorro do hospital acompanhada de sua filha, com relato de mal-estar geral e febre de 38,6 °C com 2 dias de evolução, relata que observou ferida no pé direito, com saída de secreção purulenta escassa, e que sente pouca dor no local. Em avaliação inicial paciente consciente, frequência respiratória de 22 ipm, frequência cardíaca de 106 bpm, pressão arterial de 130/87 mmHg. Membro inferior direito com edema no pé até terço médio da perna associado com hiperemia em todo pé estendendo até tornozelo, úlcera em região plantar do antepé direito com centro necrótico e saída de secreção purulenta à expressão. Exames laboratoriais com leucograma em 2.000/mm3, hemoglobina 11g/dL, proteína C reativa 28mg/dL (V.R. <1,0 mg/dL), creatinina 2,5mg/dL, ureia 130 mg/dL, glicemia 356 mg/dL. Radiografia simples de pé direito sem sinais de osteomielite. Assinale alternativa reúne a melhor conduta a seguir:",
    "options": [
      "Iniciar antibióticos via oral, aumentar a dose da insulina, orientar melhor hidratação oral, curativo com antibiótico tópico, acompanhamento ambulatorial semanal.",
      "Internação hospitalar, iniciar antibiótico amplo espectro via oral, insulina, hidratação com ringer lactato, solicitar tomografia computadorizada do pé direito.",
      "Internação hospitalar, iniciar antibiótico via parenteral, abordagem cirúrgica do pé direito, insulina, suspender losartana e hidratação com soro fisiológico.",
      "Internação hospitalar, iniciar antibiótico via parenteral, abordagem cirúrgica do pé direito com amputação, metformina e hidratação com coloides.",
      "Iniciar antibióticos via parenteral sob regime ambulatorial, curativo com antibiótico tópico, solicitar tomografia ambulatorial após melhora da função renal."
    ],
    "correctAnswer": 2,
    "explanation": "Pé diabético com infecção grave (SIRS: febre, taquicardia, taquipneia, leucopenia), úlcera necrótica com pus e celulite extensa, lesão renal aguda e hiperglicemia: infecção grave (IWGDF/IDSA 4). Requer internação, antibiótico parenteral de amplo espectro, desbridamento cirúrgico precoce, insulina, suspensão da losartana (LRA) e hidratação com cristaloide.",
    "commentary": "Tratamento ambulatorial oral (A): inadequado para infecção grave com sepse.\n\nAntibiótico oral e TC (B): na infecção grave o antibiótico é parenteral e a drenagem é urgente.\n\nAmputação, metformina e coloides (D): amputação não é a primeira escolha; metformina é contraindicada na LRA; coloides não são preferidos.\n\nParenteral ambulatorial (E): paciente séptico deve ser internado.",
    "tip": "Pé diabético grave: internar, antibiótico EV, desbridar e drenar logo.",
    "reference": "IWGDF/IDSA Guidelines on the diagnosis and treatment of diabetes-related foot infections, 2023.",
    "tags": [
      "pé diabético",
      "infecção grave",
      "desbridamento",
      "sepse"
    ]
  },
  {
    "id": "iamspe2026-30",
    "topography": "1.1",
    "topic": "TCE",
    "module": "Cirurgia",
    "text": "Paciente feminina de 63 anos de idade, faz uso de rivaroxabana. Procura o pronto socorro do hospital por queda após tropeçar em desnível da calçada com trauma em região frontal direita. Via aérea pérvia, sem cervicalgia, mantém expansibilidade torácica normal com frequência respiratória de 19 ipm, saturação de 97% em ar ambiente, pressão arterial de 134/70 mmHg, frequência cardíaca de 85 bpm, escala de Glasgow 15, pupilas isofotorreagentes, presença de escoriações e edema em região frontal direita. Assinale a alternativa com a melhor conduta a seguir:",
    "options": [
      "Radiografia de crânio.",
      "Analgesia e alta, orientar retorno se apresentar sintoma neurológico.",
      "Tomografia computadorizada de crânio.",
      "Solicitar coagulograma. Se alterado, prosseguir investigação.",
      "Internar e observar por 72 horas."
    ],
    "correctAnswer": 2,
    "explanation": "Paciente em uso de anticoagulante (rivaroxabana) com trauma craniano, mesmo com Glasgow 15 e sem sintomas, tem alto risco de hemorragia intracraniana: indica-se tomografia de crânio.",
    "commentary": "Radiografia de crânio (A): não avalia lesões intracranianas.\n\nAlta com orientações (B): inadequada em anticoagulado.\n\nCoagulograma (D): não mede bem o efeito dos DOACs e não substitui a imagem.\n\nInternar 72 h (E): a decisão depende da TC.",
    "tip": "TCE + anticoagulante = TC de crânio, mesmo com Glasgow 15.",
    "reference": "ATLS, 10ª ed. NICE Guideline NG232 — Head injury, 2023.",
    "tags": [
      "trauma cranioencefálico",
      "anticoagulação",
      "rivaroxabana",
      "tomografia de crânio"
    ]
  },
  {
    "id": "iamspe2026-31",
    "topography": "3.1",
    "topic": "Hemorragia digestiva alta",
    "module": "Cirurgia",
    "text": "Paciente feminina de 68 anos de idade, procura o pronto socorro por quadro de vômitos escuros hoje e fezes pretas há 3 dias. Refere ser o primeiro episódio. Tem antecedente de Hipertensão Arterial, Diabetes Mellitus e Dislipidemia, faz uso contínuo de losartana, dapaglifozina e atorvastatina. Após avaliar e corrigir alterações hemodinâmica, assinale a alternativa com melhor sequência de atendimento inicial:",
    "options": [
      "Realizar toque retal, jejum via oral, iniciar inibidor de bomba de prótons com dose de ataque e solicitar endoscopia digestiva alta.",
      "Jejum via oral, iniciar inibidor de bomba de prótons e antibióticos para Helicobacter pylori, em caso de novo episódio de hematêmese solicitar endoscopia digestiva alta.",
      "Realizar toque retal, iniciar procinéticos e antibióticos para Helicobacter pylori.",
      "Realizar toque retal, jejum via oral, iniciar antagonista H2, passar sonda nasogástrica para avaliar sangramento e solicitar colonoscopia.",
      "Solicitar endoscopia e colonoscopia ambulatorial."
    ],
    "correctAnswer": 0,
    "explanation": "Hematêmese e melena: hemorragia digestiva alta. Após estabilização: toque retal (confirma melena), jejum, IBP em dose de ataque (80 mg EV) e endoscopia digestiva alta em até 24 horas, que é diagnóstica e terapêutica.",
    "commentary": "Tratar H. pylori e só fazer EDA se novo episódio (B): a EDA é obrigatória na HDA.\n\nProcinéticos e antibióticos (C): procinético (eritromicina) pode ser usado antes da EDA, mas sem a endoscopia não há tratamento adequado.\n\nAnti-H2 e colonoscopia (D): o IBP é preferível e o sangramento é alto.\n\nExames ambulatoriais (E): HDA exige avaliação hospitalar.",
    "tip": "HDA não varicosa: IBP EV + EDA em até 24 h (12 h se alto risco).",
    "reference": "ACG Clinical Guideline — Upper GI and ulcer bleeding, 2021. ESGE, 2021.",
    "tags": [
      "hemorragia digestiva alta",
      "inibidor de bomba de prótons",
      "endoscopia digestiva alta",
      "úlcera péptica"
    ]
  },
  {
    "id": "iamspe2026-32",
    "topography": "14",
    "topic": "Queimaduras",
    "module": "Cirurgia",
    "text": "Paciente masculino de 46 anos de idade, chega ao pronto socorro do hospital, trazido por seus familiares por relato de haver sofrido acidente com água fervente após cair panela sobre seu dorso há cerca de 2 horas, apresenta-se consciente, com via aérea pérvia, sem cervicalgia, boa expansibilidade torácica, frequência respiratória 24 ipm, pulsos cheios, pressão arterial de 150/90 mmHg, frequência cardíaca 110 bpm, escala de Glasgow 15, com pupilas isofotorreagentes. Ao realizar exposição, observa-se as seguintes lesões: queimadura com eritema, muito dolorosa e sem bolha em região anterior do tórax; queimadura com fundo rosado, com bolhas, dolorosas, associado a áreas mais opacas, sem bolha em toda região do dorso; queimadura com aspecto amarronzado, áspero e sem dor em região cervical posterior estendendo se para ombro direito. Assinale a alternativa correta:",
    "options": [
      "As lesões em dorso são de espessura parcial, a fórmula para calcular a hidratação venosa nas 24 horas iniciais é de 2 ml x Kg x % de superfície corporal queimada, objetivando diurese de 0,5 ml/kg/h.",
      "As lesões na região anterior do tórax são queimaduras de espessura parcial e devem ser incluídas no cálculo de superfície corporal queimada.",
      "As lesões na região cervical posterior e ombro são de espessura parcial e por ser uma área pequena não precisa ser encaminhado a unidade de pacientes queimados.",
      "As lesões na região cervical posterior são de espessura total, a fórmula para calcular a hidratação venosa nas 24 horas iniciais é de 4 ml x kg x % de superfície corporal queimada, e deve iniciar antibiótico profilático intravenoso com cefazolina.",
      "As lesões na região anterior do tórax são queimaduras superficiais, devem ser incluídas no cálculo de superfície corporal queimada e a fórmula para calcular a hidratação venosa nas 24 horas iniciais é de 4 ml x Kg x % de superfície corporal queimada."
    ],
    "correctAnswer": 0,
    "explanation": "No dorso: bolhas, fundo rosado e doloroso com áreas opacas = espessura parcial (2º grau superficial e profundo). Segundo o ATLS 10ª edição, a reposição inicial em adultos é de 2 mL × kg × %SCQ de Ringer lactato nas primeiras 24 h (metade nas 8 primeiras horas), com meta de diurese de 0,5 mL/kg/h.",
    "commentary": "Tórax anterior de espessura parcial (B): eritema doloroso sem bolhas é queimadura superficial (1º grau), que não entra no cálculo.\n\nCervical e ombro de espessura parcial (C): aspecto marrom, áspero e indolor é espessura total; além disso, queimaduras de 3º grau indicam centro de queimados.\n\n4 mL e antibiótico profilático (D): o ATLS atual usa 2 mL, e antibiótico profilático não é indicado.\n\nTórax incluído no cálculo (E): queimaduras de 1º grau não entram na SCQ.",
    "tip": "Superficial (1º grau) não entra no cálculo; ATLS 10: 2 mL × kg × %SCQ (adultos), diurese 0,5 mL/kg/h.",
    "reference": "ATLS, 10ª ed. — Queimaduras. Ministério da Saúde — Cartilha para tratamento de emergência das queimaduras, 2012.",
    "tags": [
      "queimaduras",
      "reposição volêmica",
      "superfície corporal queimada",
      "ATLS"
    ]
  },
  {
    "id": "iamspe2026-33",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Mulher de 36 anos, dois partos normais, refere dor leve e abaulamento na linha média supraumbilical. Ultrassonografia confirma hérnia epigástrica de 1,5 cm. Qual alternativa é verdadeira?",
    "options": [
      "O tratamento cirúrgico é indicado devido ao risco de encarceramento, especialmente se sintomática.",
      "Deve-se sempre abordar por via laparoscópica.",
      "As hérnias epigástricas são secundárias a incisões cirúrgicas.",
      "A conduta expectante é preferida.",
      "A tela é contraindicada em hérnias epigástricas."
    ],
    "correctAnswer": 0,
    "explanation": "Hérnia epigástrica (defeito na linha alba entre umbigo e xifoide) sintomática não regride e pode encarcerar, sobretudo por conter gordura pré-peritoneal em anel estreito. O tratamento cirúrgico está indicado, em especial nas sintomáticas.",
    "commentary": "Sempre laparoscópica (B): defeitos pequenos podem ser corrigidos por via aberta.\n\nSecundárias a incisões (C): essas são as incisionais; as epigástricas são primárias.\n\nConduta expectante (D): pode ser considerada em pequenas assintomáticas, mas não neste caso sintomático.\n\nTela contraindicada (E): a tela é recomendada para defeitos ≥ 1 cm, reduzindo recidiva.",
    "tip": "Hérnia ventral primária ≥ 1 cm: reparo com tela.",
    "reference": "European Hernia Society/Americas Hernia Society Guidelines — Umbilical and epigastric hernias, 2020.",
    "tags": [
      "hérnia epigástrica",
      "hérnia ventral",
      "herniorrafia",
      "tela cirúrgica"
    ]
  },
  {
    "id": "iamspe2026-34",
    "topography": "8",
    "topic": "Obesidade",
    "module": "Cirurgia",
    "text": "Homem de 42 anos, IMC 41 kg/m², com refluxo gastroesofágico sintomático documentado por endoscopia (esofagite grau C de Los Angeles) e pHmetria positiva. Sem cirurgias prévias. Deseja tratamento cirúrgico para obesidade. Qual o melhor procedimento?",
    "options": [
      "Gastrectomia vertical (sleeve), pois é menos complexa tecnicamente.",
      "Banda gástrica ajustável, pela reversibilidade.",
      "Bypass gástrico em Y de Roux, por tratar obesidade e refluxo concomitantemente.",
      "Derivação biliopancreática, pela maior perda ponderal.",
      "Mini-bypass gástrico (one anastomosis), pela menor taxa de fístula."
    ],
    "correctAnswer": 2,
    "explanation": "Em obeso grau III com DRGE e esofagite grau C, o bypass gástrico em Y de Roux é a cirurgia de escolha: trata a obesidade e é muito eficaz contra o refluxo (desvia o ácido e a bile). A gastrectomia vertical (sleeve) tende a piorar ou causar DRGE e é relativamente contraindicada nessa situação.",
    "commentary": "Sleeve (A): piora o refluxo; esofagite grave é contraindicação relativa.\n\nBanda gástrica (B): eficácia ponderal baixa e complicações; praticamente abandonada.\n\nDerivação biliopancreática (D): disabsortiva, com mais desnutrição; não é a escolha para IMC 41 com DRGE.\n\nMini-bypass (E): associa-se a refluxo biliar.",
    "tip": "Obesidade + DRGE/esofagite = bypass em Y de Roux.",
    "reference": "IFSO/ASMBS 2022 — Indications for metabolic and bariatric surgery. SBCBM — Diretrizes.",
    "tags": [
      "cirurgia bariátrica",
      "bypass gástrico em Y de Roux",
      "doença do refluxo gastroesofágico",
      "obesidade"
    ]
  },
  {
    "id": "iamspe2026-35",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Dentre as indicações de gastrostomia, destaca-se:",
    "options": [
      "Drenagem biliar em obstruções de via hepática.",
      "Descompressão de intestino delgado em obstruções distais.",
      "Reposição volêmica em pacientes desidratados ou com hemorragia digestiva alta.",
      "Criação de via de alimentação em casos de obstrução alta ou disfagia neurológica.",
      "Tumores gástricos na região da transição esôfago gástrica e cárdia."
    ],
    "correctAnswer": 3,
    "explanation": "A gastrostomia é uma via de acesso ao estômago usada principalmente para alimentação enteral de longo prazo quando a via oral não é possível (disfagia neurológica, obstrução de cabeça e pescoço ou esôfago) e, às vezes, para descompressão gástrica.",
    "commentary": "Drenagem biliar (A): feita por CPRE, drenagem percutânea ou derivação biliodigestiva.\n\nDescompressão de delgado distal (B): a gastrostomia não descomprime obstruções distais do delgado.\n\nReposição volêmica (C): faz-se por via venosa.\n\nTumores da cárdia (E): o tumor da transição pode ser indicação de jejunostomia (não de gastrostomia), já que o estômago pode ser usado na reconstrução.",
    "tip": "Disfagia neurológica crônica → gastrostomia (preferencialmente endoscópica).",
    "reference": "ESPEN Guideline on home enteral nutrition, 2020. ASGE — Role of endoscopy in enteral feeding, 2021.",
    "tags": [
      "gastrostomia",
      "nutrição enteral",
      "disfagia",
      "cirurgia do aparelho digestivo"
    ]
  },
  {
    "id": "iamspe2026-36",
    "topography": "3.3",
    "topic": "Pancreatite biliar",
    "module": "Cirurgia",
    "text": "Mulher de 50 anos é internada com um dia de história de dor epigástrica intensa associada a náuseas e vômitos, com hemograma normal e amílase 1189 U/L (normal até 100 U/L), e achado de colelitíase à ultrassonografia. Melhora da dor e retorno do apetite após 24 horas de tratamento clínico, aceitando dieta. Qual a conduta definitiva para prevenir recidiva?",
    "options": [
      "CPRE com papilotomia.",
      "Colecistectomia videolaparoscópica na mesma internação.",
      "Colecistectomia após 6 meses.",
      "Uso prolongado de ácido ursodesoxicólico.",
      "Nenhuma intervenção."
    ],
    "correctAnswer": 1,
    "explanation": "Pancreatite aguda biliar leve (melhora em 24 h, hemograma normal) em paciente com colelitíase. Para evitar recidiva, indica-se colecistectomia videolaparoscópica na mesma internação, após a resolução do quadro. Adiar aumenta o risco de novo episódio (até 30% em poucas semanas).",
    "commentary": "CPRE com papilotomia (A): indicada em colangite ou obstrução biliar persistente; não substitui a colecistectomia.\n\nCirurgia após 6 meses (C): o atraso expõe a recorrência; só se adia nas formas graves com coleções.\n\nÁcido ursodesoxicólico (D): não previne recidiva da pancreatite biliar.\n\nNenhuma intervenção (E): o risco de recorrência é alto.",
    "tip": "Pancreatite biliar leve → colecistectomia na mesma internação.",
    "reference": "ACG Guideline — Management of Acute Pancreatitis, 2024. IAP/APA Guidelines, 2013.",
    "tags": [
      "pancreatite biliar",
      "colecistectomia videolaparoscópica",
      "colelitíase",
      "pancreatite aguda"
    ]
  },
  {
    "id": "iamspe2026-37",
    "topography": "3.1",
    "topic": "Câncer colorretal",
    "module": "Cirurgia",
    "text": "Em relação aos pólipos colônicos, assinale a alternativa INCORRETA:",
    "options": [
      "A síndrome de Peutz-Jeghers é caracterizada por pólipos adenomatosos intestinais.",
      "A polipose adenomatosa familiar é uma doença autossômica dominante.",
      "Os pólipos hiperplásicos são lesões benignas.",
      "Os adenomas tubulares apresentam menor chance de abrigar um câncer que os adenomas vilosos.",
      "Os pólipos juvenis são hamartomatosos."
    ],
    "correctAnswer": 0,
    "explanation": "A afirmativa incorreta é a A: a síndrome de Peutz-Jeghers cursa com pólipos hamartomatosos (não adenomatosos) no trato gastrointestinal, associados a manchas melânicas periorais e risco aumentado de vários cânceres.",
    "commentary": "PAF autossômica dominante (B): correta; mutação do gene APC.\n\nHiperplásicos benignos (C): correta para os pequenos do retossigmoide (os serrilhados sésseis têm potencial maligno).\n\nTubulares com menor risco que vilosos (D): correta.\n\nJuvenis hamartomatosos (E): correta.",
    "tip": "Hamartomatosos: Peutz-Jeghers, juvenil, Cowden. Adenomatosos: PAF, Gardner, Turcot.",
    "reference": "Sabiston Textbook of Surgery, 21ª ed. — Cólon e reto. NCCN — Genetic/Familial High-Risk Assessment: Colorectal, 2024.",
    "tags": [
      "pólipos colônicos",
      "síndrome de Peutz-Jeghers",
      "polipose adenomatosa familiar",
      "coloproctologia"
    ]
  },
  {
    "id": "iamspe2026-38",
    "topography": "3.1",
    "topic": "Doença hemorroidária",
    "module": "Cirurgia",
    "text": "Em relação à doença hemorroidária é correto afirmar:",
    "options": [
      "A ligadura elástica do mamilo hemorroidário externo é uma das opções de tratamento ambulatorial.",
      "O mamilo hemorroidário interno que prolapsa durante o ato evacuatório e é reduzido com manobra digital é classificado como doença hemorroidária grau IV.",
      "A trombose hemorroidária externa raramente causa dor.",
      "Quando as hemorróidas internas são a principal fonte do problema, os principais sintomas são sangramento e prolapso.",
      "Mudanças nos hábitos alimentares, aumento da ingesta de água e suplementação com fibras são indicados na prevenção da doença hemorroidária, não apresentando impacto no tratamento da mesma."
    ],
    "correctAnswer": 3,
    "explanation": "As hemorroidas internas (acima da linha pectínea, sem inervação somática) manifestam-se principalmente por sangramento vermelho-vivo indolor e prolapso. Dor intensa sugere trombose de hemorroida externa ou fissura.",
    "commentary": "Ligadura elástica de externo (A): é contraindicada em mamilos externos (inervação somática, dor intensa); serve para internos.\n\nProlapso com redução manual = grau IV (B): é grau III; grau IV é irredutível.\n\nTrombose externa raramente dói (C): é muito dolorosa.\n\nFibras sem impacto no tratamento (E): fibras e água fazem parte do tratamento, reduzindo sangramento e sintomas.",
    "tip": "Graus: I sangra; II prolapsa e volta só; III volta com a mão; IV não volta.",
    "reference": "ASCRS Clinical Practice Guidelines — Hemorrhoids, 2018. SBCP.",
    "tags": [
      "doença hemorroidária",
      "hemorroidas internas",
      "ligadura elástica",
      "coloproctologia"
    ]
  },
  {
    "id": "iamspe2026-39",
    "topography": "3.1",
    "topic": "Câncer colorretal",
    "module": "Cirurgia",
    "text": "Assinale a alternativa INCORRETA em relação ao câncer colorretal:",
    "options": [
      "Pólipos adenomatosos são precursores do câncer e, por meio de sua remoção precoce, o carcinoma pode ser prevenido.",
      "A colonoscopia tem limitações para fornecer a localização exata do tumor.",
      "O antígeno carcinoembrionário (CEA) é uma ferramenta importante no rastreio do câncer colorretal uma vez que sua elevação pode ser a primeira indicação da presença do câncer.",
      "A presença de invasão linfovascular, perineural e \"budding\" tumoral estão associados a um pior prognóstico.",
      "Os locais mais comuns de metástases são: fígado, pulmão e peritónio."
    ],
    "correctAnswer": 2,
    "explanation": "A afirmativa incorreta é a C: o CEA não é usado para rastreamento de câncer colorretal, pois tem baixa sensibilidade e especificidade (eleva-se em tabagistas, doenças inflamatórias, cirrose). Serve para prognóstico e seguimento após o tratamento.",
    "commentary": "Adenomas como precursores (A): correta; base do rastreamento por colonoscopia.\n\nLimitação da colonoscopia na localização (B): correta; por isso se tatua a lesão ou se usa TC.\n\nInvasão linfovascular, perineural e budding (D): correta; fatores de pior prognóstico.\n\nMetástases em fígado, pulmão e peritônio (E): correta.",
    "tip": "CEA: seguimento e prognóstico, nunca rastreamento.",
    "reference": "NCCN Guidelines — Colon Cancer, 2024. INCA.",
    "tags": [
      "câncer colorretal",
      "CEA",
      "rastreamento",
      "fatores prognósticos"
    ]
  },
  {
    "id": "iamspe2026-40",
    "topography": "3.1",
    "topic": "Diverticulose/diverticulite",
    "module": "Cirurgia",
    "text": "Paciente do sexo masculino, 62 anos, com quadro de dor abdominal, febre e leucocitose. Ao exame físico, PA 90 x 60 mmHg e FC 110 bpm, com dor à palpação difusa do abdome e descompressão brusca positiva. A tomografia computadoriza apresenta divertículos em cólon sigmoide e espessamento de sua parede, além de grande quantidade de líquido livre no abdome. A melhor conduta neste caso é:",
    "options": [
      "dieta oral sem resíduos, antibioticoterapia de amplo espectro e repetir tomografia computadorizada em 72 horas.",
      "antibioticoterapia e punção guiada por radiointervenção.",
      "antibioticoterapia e cirurgia de urgência.",
      "colonoscopia, pois não é possível afastar câncer.",
      "jejum, dieta parenteral, antibioticoterapia e observação."
    ],
    "correctAnswer": 2,
    "explanation": "Diverticulite com peritonite difusa (descompressão positiva difusa), instabilidade hemodinâmica e grande quantidade de líquido livre: Hinchey III/IV. A conduta é ressuscitação, antibiótico de amplo espectro e cirurgia de urgência (cirurgia de Hartmann ou ressecção com anastomose, conforme o caso).",
    "commentary": "Dieta sem resíduos e repetir TC (A): é conduta da diverticulite não complicada.\n\nPunção guiada (B): serve para abscesso localizado, não para peritonite difusa.\n\nColonoscopia (D): contraindicada na fase aguda.\n\nJejum, NPT e observação (E): não trata a peritonite.",
    "tip": "Diverticulite com peritonite difusa ou instabilidade → cirurgia de urgência.",
    "reference": "WSES Guidelines for left colon acute diverticulitis, 2020.",
    "tags": [
      "diverticulite aguda",
      "peritonite",
      "cirurgia de Hartmann",
      "classificação de Hinchey"
    ]
  },
  {
    "id": "iamspe2026-41",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "A figura abaixo representa          malformações   uterinas   que   podem   ser   classificadas respectivamente como:",
    "options": [
      "septado, didelfo e bicorno",
      "unicorno, didelfo e bicorno",
      "bicorno, septado e didelfo",
      "didelfo, bicorno e septado",
      "septado, bicorno e didelfo"
    ],
    "correctAnswer": 4,
    "image": "/images/iamspe2026-41.webp",
    "explanation": "Na figura: o primeiro útero tem contorno externo do fundo normal com septo dividindo a cavidade (útero septado); o segundo tem fundo com reentrância externa e dois cornos unidos inferiormente (bicorno); o terceiro tem dois úteros completamente separados, cada um com seu colo (didelfo).",
    "commentary": "Septado, didelfo, bicorno (A): troca a segunda e a terceira figuras.\n\nUnicorno (B): o unicorno tem um só corno, o que não aparece.\n\nBicorno, septado, didelfo (C): a primeira figura tem fundo externo plano, típico do septado.\n\nDidelfo, bicorno, septado (D): ordem inversa.",
    "tip": "Contorno externo do fundo: plano = septado; com reentrância = bicorno.",
    "reference": "ESHRE/ESGE — Classificação das anomalias congênitas do trato genital feminino, 2013. ASRM Müllerian Anomalies Classification, 2021.",
    "tags": [
      "malformações uterinas",
      "útero septado",
      "útero bicorno",
      "útero didelfo"
    ]
  },
  {
    "id": "iamspe2026-42",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "A portaria conjunta SAES/SECTICS nº 13, de 29 de julho de 2025 aprovou as novas diretrizes brasileiras para o rastreamento do câncer de colo do útero, utilizando testes moleculares para detecção de DNA-HPV oncogênico. Segundo essa atualização, como rastreamento primário, as mulheres consideradas como de risco padrão devem:",
    "options": [
      "Realizar colpocitologia oncótica (exame de Papanicolaou), a partir dos 21 anos, repetir a cada 3 anos. Realizar teste de detecção DNA-HPV oncogênico caso citologia alterada.",
      "Realizar teste de detecção DNA-HPV oncogênico a partir dos 21 anos, repetir a cada 5 anos, desde que nenhum tipo oncogênico de DNA-HPV tenha sido detectado.",
      "Realizar teste de deteção DNA-HPV oncogênico a partir dos 25 anos, repetir a cada 3 anos, desde que nenhum tipo oncogênico de DNA-HPV tenha sido detectado.",
      "Realizar teste de deteção DNA-HPV oncogênico a partir dos 25 anos, repetir a cada 5 anos, desde que nenhum tipo oncogênico de DNA-HPV tenha sido detectado.",
      "Realizar colpocitologia oncótica (exame de Papanicolaou) a partir dos 25 anos, repetir a cada 3 anos. Realizar teste de detecção DNA-HPV oncogênico caso citologia alterada."
    ],
    "correctAnswer": 3,
    "explanation": "As Diretrizes Brasileiras de 2025 (Portaria Conjunta SAES/SECTICS nº 13/2025) adotaram o teste de DNA-HPV oncogênico como rastreamento primário para mulheres de risco padrão a partir dos 25 anos até os 64 anos, com repetição a cada 5 anos se o resultado for negativo.",
    "commentary": "Citologia a cada 3 anos a partir dos 21 (A): não segue a nova diretriz.\n\nDNA-HPV a partir dos 21 (B): o início é aos 25 anos.\n\nDNA-HPV a cada 3 anos (C): o intervalo com teste negativo é de 5 anos.\n\nCitologia como primária (E): foi substituída pelo teste molecular.",
    "tip": "Rastreamento do colo 2025: DNA-HPV dos 25 aos 64 anos, a cada 5 anos se negativo.",
    "reference": "Ministério da Saúde — Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero (Portaria Conjunta SAES/SECTICS nº 13, de 29/07/2025).",
    "tags": [
      "câncer de colo do útero",
      "rastreamento",
      "teste de DNA-HPV",
      "MS"
    ]
  },
  {
    "id": "iamspe2026-43",
    "topography": "5.1",
    "topic": "Mioma uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 32 anos, nuligesta, procura seu ginecologista com queixa de sangramento uterino anormal, refratário ao tratamento clínico medicamentoso nos últimos 3 anos. Está tentando engravidar nesse período sem sucesso. Investigação de infertilidade do parceiro não identificou alterações. Realizou histeroscopia diagnóstica evidenciando: útero pouco aumentado de volume, com mioma submucoso único, classificação da FIGO tipo 1, medindo 1,5 cm. A base do nódulo ocupa 1/3 da cavidade endometrial e está localizada na parede lateral direita, terço médio da cavidade. Segundo a classificação proposta por Lasmar, conhecida como STEP - W (Size, Topography, Extension, Penetration - lateral Wall), qual é a melhor conduta para essa paciente?",
    "options": [
      "Inserção de DIU medicado com progesterona.",
      "Miomectomia histeroscópica em tempo único, pois trata-se de miomectomia com baixa complexidade",
      "Miomectomia histeroscópica precedida de preparo com análogo do GnRH e/ou cirurgia em 2 tempos, trata-se de miomectomia complexa.",
      "Miomectomia por via não histeroscópica.",
      "Iniciar indução da ovulação com clomifeno, sem indicação de cirurgia para tratamento do mioma."
    ],
    "correctAnswer": 1,
    "explanation": "Pela classificação STEP-W: tamanho 1,5 cm (≤ 2 cm = 0), terço médio (1), base ocupando 1/3 (0), penetração FIGO 1 (≤ 50% = 1) e parede lateral (+1). Total = 3 (grupo I, 0–4): miomectomia histeroscópica de baixa complexidade em tempo único. Mioma submucoso em paciente infértil deve ser ressecado.",
    "commentary": "DIU hormonal (A): não trata o mioma e impede a gestação.\n\nPreparo com GnRH/dois tempos (C): indicado para escore 5–6.\n\nVia não histeroscópica (D): para escore ≥ 7.\n\nClomifeno sem cirurgia (E): a paciente ovula; o mioma submucoso é a causa provável de sangramento e infertilidade.",
    "tip": "Mioma submucoso + infertilidade = ressecção histeroscópica.",
    "reference": "Lasmar RB et al. STEPW classification, 2005/2012. FEBRASGO — Miomatose uterina, 2021.",
    "tags": [
      "mioma submucoso",
      "classificação STEP-W",
      "histeroscopia",
      "infertilidade"
    ]
  },
  {
    "id": "iamspe2026-44",
    "topography": "5.1",
    "topic": "Vaginose bacteriana",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente com queixa de corrimento vaginal de odor fétido, que piora durante a menstruação. Ao exame observado corrimento abundante, branco acinzentado e com pequenas bolhas. Após adição de KOH a 10% sobre uma gota do conteúdo vaginal notou-se odor semelhante a peixe cru. Qual o provável agente etiológico?",
    "options": [
      "Trichomonas vaginalis",
      "Candida albicans",
      "Gardnerella vaginalis",
      "E. coli",
      "HPV"
    ],
    "correctAnswer": 2,
    "explanation": "Corrimento branco-acinzentado, bolhoso, com odor de peixe que piora após a menstruação e no teste das aminas (KOH 10%): vaginose bacteriana, associada à Gardnerella vaginalis (e outras anaeróbias).",
    "commentary": "Trichomonas (A): corrimento amarelo-esverdeado, bolhoso, com colpite em framboesa; o teste das aminas pode ser positivo, mas o quadro típico é outro.\n\nCandida (B): corrimento grumoso, sem odor, com prurido.\n\nE. coli (D): não é agente de vaginite habitual.\n\nHPV (E): não causa corrimento.",
    "tip": "Amsel (3 de 4): corrimento homogêneo, pH > 4,5, teste das aminas positivo, clue cells.",
    "reference": "Ministério da Saúde — PCDT IST, 2022. FEBRASGO — Vulvovaginites, 2021.",
    "tags": [
      "vaginose bacteriana",
      "gardnerella",
      "teste das aminas",
      "corrimento vaginal"
    ]
  },
  {
    "id": "iamspe2026-45",
    "topography": "15",
    "topic": "Imunização",
    "module": "Ginecologia e Obstetrícia",
    "text": "O câncer de colo do útero é o segundo mais frequente em mulheres que vivem em regiões em desenvolvimento. Como prevenção, a Organização Mundial de Saúde (OMS) recomenda a prática sexual segura, incluindo educação para jovens e promoção do uso e fornecimento de preservativos para pessoas que já iniciaram atividade sexual. Contudo, a prevenção mais eficaz e eficiente – indicada pela OMS – é a vacinação contra o HPV. Segundo a recomendação do Programa Nacional de Imunizações, deve-se vacinar os seguintes grupos, EXCETO:",
    "options": [
      "meninas e meninos de 9 a 14 anos.",
      "mulheres e homens que vivem com HIV, transplantados de órgãos sólidos, de medula óssea ou pacientes oncológicos na faixa etária de 9 a 45 anos.",
      "vítimas de abuso sexual, imunocompetentes, de 15 a 45 anos (homens e mulheres) que não tenham tomado a vacina HPV ou estejam com esquema incompleto.",
      "usuários de Profilaxia Pré-Exposição (PrEP) de HIV, com idade de 15 a 45 anos, que não tenham tomado a vacina HPV ou estejam com esquema incompleto (de acordo com esquema preconizado para idade ou situação especial).",
      "gestantes com lesões genitais HPV induzidas, visando reduzir a transmissão neonatal do HPV e a ocorrência de papilomatose respiratória recorrente infantil."
    ],
    "correctAnswer": 4,
    "explanation": "A vacina HPV não é recomendada na gestação (vírus não vivo, mas por falta de dados de segurança); se a mulher engravidar durante o esquema, as doses restantes são adiadas para o pós-parto. Assim, gestantes com lesões HPV-induzidas não estão entre os grupos vacinados.",
    "commentary": "9 a 14 anos (A): grupo de rotina.\n\nHIV, transplantados e oncológicos de 9 a 45 anos (B): grupo especial (3 doses).\n\nVítimas de violência sexual de 15 a 45 anos (C): incluídas pelo PNI.\n\nUsuários de PrEP de 15 a 45 anos (D): incluídos pelo PNI.",
    "tip": "Vacina HPV na gestação: não aplicar; completar o esquema no puerpério.",
    "reference": "Ministério da Saúde — Nota Técnica nº 41/2024 e Manual dos CRIE, 2023.",
    "tags": [
      "vacina HPV",
      "PNI",
      "gestação",
      "imunização"
    ]
  },
  {
    "id": "iamspe2026-46",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Ginecologia e Obstetrícia",
    "text": "O rastreamento do câncer de mama no Brasil é feito principalmente por meio da mamografia, sendo que as recomendações variam entre as diretrizes oficiais do Ministério da Saúde e as de entidades médicas, como a Sociedade Brasileira de Mastologia. O objetivo é detectar a doença em estágio inicial, aumentando as chances de cura. Em setembro de 2025, o Ministério da Saúde atualizou a recomendação para o rastreamento do câncer de mama no Brasil, alinhando-se a orientações internacionais. Sobre o rastreamento mamográfico no SUS, segundo o protocolo do Ministério da Saúde, assinale a alternativa CORRETA:",
    "options": [
      "Para mulheres entre 50 e 69 anos a mamografia bienal (a cada dois anos) é recomendada como estratégia populacional.",
      "Para mulheres entre 40 e 49 anos a mamografia é garantida pelo SUS mediante avaliação e indicação médica, considerando os riscos e benefícios individuais.",
      "Mulheres com histórico familiar de câncer de mama devem realizar mamografia de rastreamento anualmente, independentemente da idade.",
      "O Ministério da Saúde não recomenda rastreamento mamográfico de rotina para mulheres acima de 70 anos",
      "A realização de mamografia de rastreamento deve ser feita somente em mulheres que apresentam sinais ou sintomas suspeitos de câncer de mama."
    ],
    "correctAnswer": 1,
    "explanation": "Em setembro de 2025, o Ministério da Saúde atualizou o rastreamento: mamografia bienal para mulheres de 50 a 74 anos como estratégia populacional, e acesso garantido à mamografia para mulheres de 40 a 49 anos mediante avaliação e decisão compartilhada com o médico.",
    "commentary": "50 a 69 anos (A): a faixa populacional foi ampliada até os 74 anos.\n\nHistórico familiar anual em qualquer idade (C): o alto risco tem conduta individualizada, não \"em qualquer idade\".\n\nNão recomenda acima de 70 (D): agora recomenda até 74 anos.\n\nSó sintomáticas (E): isso é diagnóstico, não rastreamento.",
    "tip": "MS 2025: 50–74 anos bienal; 40–49 sob demanda com decisão compartilhada.",
    "reference": "Ministério da Saúde — Atualização das recomendações de rastreamento do câncer de mama, setembro de 2025.",
    "tags": [
      "câncer de mama",
      "rastreamento",
      "mamografia",
      "MS"
    ]
  },
  {
    "id": "iamspe2026-47",
    "topography": "5.1",
    "topic": "Endometriose",
    "module": "Ginecologia e Obstetrícia",
    "text": "Nuligesta, 32 anos com dor pélvica cíclica limitante, associada à dispareunia de profundidade, tentando engravidar há 2 anos sem sucesso. Investigação de infertilidade do parceiro sem alterações. Relata presença de sangue nas fezes no período menstrual nos últimos 6 meses. Procurou o ginecologista que solicitou USG transvaginal com preparo intestinal para pesquisa de endometriose que mostrou sinais de endometriose profunda em compartimento posterior da pelve. Fez colonoscopia evidenciando lesão sugestiva de endometriose intestinal a 12 cm da borda anal, comprometendo ao redor de 20% da luz da alça, com extensão de 2,0 cm no maior diâmetro. Biópsia da lesão confirmou presença de células endometriais na amostra avaliada. Dosagens hormonais dentro da normalidade, sugerindo manutenção da ovulação. A melhor conduta no caso seria:",
    "options": [
      "Remoção dos focos de endometriose e salpingectomia bilateral. Dessa forma consegue-se melhorar resultado de fertilização “in vitro”, que deve ocorrer logo após a cirurgia.",
      "Fertilização “in vitro” (FIV) como medida isolada, pois trata-se de endometriose profunda de compartimento posterior. Nesse caso as tubas já se encontram obstruídas e a possibilidade de gestação espontânea não existe, não havendo benefício com tratamento cirúrgico.",
      "Cirurgia para tratamento da endometriose com ressecção de todos os focos da doença, além de retossigmoidectomia discoide com grampeamento circular. Bloqueio curto da menstruação com análogo do GnRH e, na sequência, tentar engravidar.",
      "Cirurgia para tratamento da endometriose com ressecção de todos os focos da doença, retossigmoidectomia segmentar com anastomose primária. Liberar a gestação logo após a cirurgia.",
      "Cirurgia para tratamento da endometriose com ressecção de todos os focos, retossigmoidectomia segmentar com ileostomia protetora e reconstrução intestinal em 6 meses. FIV após reconstrução intestinal."
    ],
    "correctAnswer": 2,
    "explanation": "Endometriose profunda com nódulo intestinal no retossigmoide (12 cm da borda anal), sintomática (dor, hematoquezia catamenial) e com infertilidade. Nódulo < 3 cm, ocupando < 50% da circunferência, pode ser tratado com ressecção discoide com grampeador circular, menos mórbida que a segmentar. Após a cirurgia, bloqueio curto com análogo do GnRH e tentativa de gestação.",
    "commentary": "Salpingectomia e FIV (A): não há hidrossalpinge nem indicação de retirar as tubas.\n\nFIV isolada (B): a doença intestinal sintomática justifica cirurgia, e não há prova de obstrução tubária.\n\nRetossigmoidectomia segmentar (D): indicada para lesões maiores (> 3 cm ou > 50% da circunferência ou multifocais).\n\nSegmentar com ileostomia (E): agressividade desproporcional.",
    "tip": "Endometriose intestinal < 3 cm e < 50% da luz → shaving ou ressecção discoide; maior → segmentar.",
    "reference": "ESHRE Guideline — Endometriosis, 2022. FEBRASGO — Endometriose, 2021.",
    "tags": [
      "endometriose profunda",
      "endometriose intestinal",
      "ressecção discoide",
      "infertilidade"
    ]
  },
  {
    "id": "iamspe2026-48",
    "topography": "5.1",
    "topic": "Doença inflamatória pélvica",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 25 anos, previamente sem queixas ginecológicas, procura o PS de Ginecologia com quadro de dor em baixo-ventre de forte intensidade associada à febre nos últimos 3 dias. Vida sexual ativa, sem método contraceptivo no momento. Na admissão apresentava-se normotensa, temperatura axilar de 38,5 °C, frequência cardíaca de 100 bpm. No exame físico tinha descompressão brusca abdominal dolorosa, dor à mobilização de colo uterino ao toque bimanual e à palpação de fundo de saco de Douglas, além de cervicite mucopurulenta no exame especular. Presença de leucocitose com desvio à esquerda e aumento de 5 vezes o valor de referência laboratorial para PCR. USG transvaginal mostrava imagens anexiais bilaterais, 7 cm à direita e 9 cm à esquerda, com conteúdo heterogêneo e debris no seu interior, sem fluxo vascular ao doppler, com moderada quantidade de líquido livre na cavidade pélvica. Qual a principal hipótese diagnóstica e a melhor conduta nesse caso?",
    "options": [
      "Doença inflamatória pélvica aguda grau III (abcesso tubo ovariano roto) - internação para antibioticoterapia de amplo espectro e drenagem de abcesso tubo ovariano por videolaparoscopia.",
      "Tumor de ovário estadiamento IIIC (doença extra-pélvica). Indicado laparoscopia diagnóstica para drenagem de ascite e realização de biópsia de congelação. Confirmando malignidade na congelação, avaliar citorredução primária (debulking).",
      "Doença inflamatória pélvica aguda grau I/II - antibiótico de amplo espectro domiciliar. Retorno se piora ou manutenção da febre por mais 48-72 h para reavaliação.",
      "Endometriose profunda com endometriomas ovarianos bilaterais. Medicar com analgésicos e AINEs, bloquear menstruação com anticoncepcionais orais combinados e referenciar à centro especializado em endometriose.",
      "Torção anexial aguda. Indicado cirurgia de urgência para tentativa de distorção ovariana e preservação gonadal."
    ],
    "correctAnswer": 0,
    "explanation": "DIP com peritonite, febre, leucocitose, PCR elevada e massas anexiais bilaterais complexas (7 e 9 cm) com debris e líquido livre: abscesso tubo-ovariano (DIP grau III, com sinais sugestivos de ruptura). Indica-se internação, antibiótico parenteral de amplo espectro e drenagem cirúrgica (videolaparoscopia), pois abscessos grandes e peritonite raramente respondem só ao antibiótico.",
    "commentary": "Tumor de ovário (B): o quadro infeccioso agudo e as massas sem fluxo apontam abscesso.\n\nDIP grau I/II domiciliar (C): há abscesso e peritonite.\n\nEndometriose (D): não explica febre e leucocitose.\n\nTorção anexial (E): não é bilateral nem febril dessa forma.",
    "tip": "Abscesso tubo-ovariano > 7–8 cm, roto ou sem resposta em 48–72 h → drenagem.",
    "reference": "Ministério da Saúde — PCDT IST, 2022. CDC STI Treatment Guidelines, 2021.",
    "tags": [
      "doença inflamatória pélvica",
      "abscesso tubo-ovariano",
      "videolaparoscopia",
      "ginecologia"
    ]
  },
  {
    "id": "iamspe2026-49",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "A drenagem venosa do infundíbulo pélvico à esquerda se dá para:",
    "options": [
      "Veia renal esquerda",
      "Veia cava",
      "Veia ilíaca comum esquerda",
      "Veia ilíaca interna esquerda",
      "Veia ilíaca externa esquerda"
    ],
    "correctAnswer": 0,
    "explanation": "A veia ovariana (no infundíbulo pélvico) direita drena diretamente na veia cava inferior; a esquerda drena na veia renal esquerda. Isso explica por que a síndrome de congestão pélvica e varicocele são mais comuns à esquerda.",
    "commentary": "Veia cava (B): é o destino da veia ovariana direita.\n\nIlíaca comum esquerda (C): não recebe a veia ovariana.\n\nIlíaca interna (D): drena vísceras pélvicas, não o ovário.\n\nIlíaca externa (E): drena o membro inferior.",
    "tip": "Gonadal direita → cava; gonadal esquerda → renal esquerda.",
    "reference": "Netter — Atlas de Anatomia Humana. Moore — Anatomia Orientada para a Clínica, 8ª ed.",
    "tags": [
      "veia ovariana",
      "ligamento infundíbulo-pélvico",
      "anatomia pélvica",
      "ginecologia"
    ]
  },
  {
    "id": "iamspe2026-50",
    "topography": "4.2",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 55 anos, refere sensação de desconforto pélvico, principalmente quando a bexiga está cheia, com sensação de alívio após a micção. Esses sintomas iniciaram há 1 ano, com piora progressiva desde então. Tem disúria associada a episódios de hematúria, urgência miccional e urge-incontinência. Depois da realização de exames laboratoriais e de imagem sem conseguir esclarecer a causa dos sintomas, seu ginecologista solicitou uma cistoscopia com biópsia que evidenciou úlceras de Hunner na parede vesical. Qual a principal hipótese diagnóstica?",
    "options": [
      "Infecção do trato urinário de repetição",
      "Bexiga hiperativa",
      "Incontinência urinária mista",
      "Síndrome da bexiga dolorosa",
      "Câncer de bexiga"
    ],
    "correctAnswer": 3,
    "explanation": "Dor ou desconforto vesical que piora com enchimento e melhora com a micção, associado a urgência e frequência, sem infecção ou outra causa, com úlceras de Hunner à cistoscopia: síndrome da bexiga dolorosa (cistite intersticial), fenótipo ulcerativo.",
    "commentary": "ITU de repetição (A): exames não mostram infecção.\n\nBexiga hiperativa (B): urgência sem dor como sintoma central e sem úlceras.\n\nIncontinência mista (C): não explica dor e úlceras.\n\nCâncer de bexiga (E): a biópsia mostrou úlceras de Hunner, não neoplasia.",
    "tip": "Dor vesical que alivia ao urinar + úlcera de Hunner = cistite intersticial.",
    "reference": "AUA Guideline — Interstitial Cystitis/Bladder Pain Syndrome, 2022. EAU Guidelines on Chronic Pelvic Pain.",
    "tags": [
      "síndrome da bexiga dolorosa",
      "cistite intersticial",
      "úlceras de Hunner",
      "uroginecologia"
    ]
  },
  {
    "id": "iamspe2026-51",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "A cirurgia fetal antenatal para correção de espinha bífida (meningomielocele fetal) é considerada atualmente o padrão ouro para tratamento da doença. Sabe-se que ela pode não só dobrar as chances do acometido deambular sem auxílio de aparelhos, como também reduzir a necessidade de colocação de válvula de derivação ventrículo peritoneal para tratamento de hidrocefalia em mais de 50% dos casos, assim como melhorar o prognóstico urológico e intestinal, quando comparada ao tratamento pós-natal neurocirúrgico convencional. Sobre a cirurgia fetal pela técnica SAFER (Skin-over biocellulose for Antenatal FEtoscopic Repair) para correção de meningomielocele, assinale a alternativa CORRETA:",
    "options": [
      "É contraindicada para pacientes com cicatriz uterina prévia (cesariana ou miomectomia anterior).",
      "Deve ser realizada obrigatoriamente antes de 25 semanas de gestação.",
      "É absolutamente segura e não apresenta nenhum risco ao gêmeo não afetado.",
      "Trata-se de técnica antenatal possível de ser realizada em gestações gemelares.",
      "A principal complicação pós-cirúrgica observada é a rotura uterina."
    ],
    "correctAnswer": 3,
    "explanation": "A técnica SAFER, desenvolvida no Brasil, é fetoscópica (percutânea), com menor risco de rotura uterina e de parto prematuro que a cirurgia aberta, e já foi realizada com sucesso em gestações gemelares.",
    "commentary": "Contraindicada com cicatriz uterina (A): a via fetoscópica não é limitada por cesárea prévia como a cirurgia aberta.\n\nObrigatoriamente antes de 25 semanas (B): é feita entre 24 e 28 semanas, aproximadamente.\n\nAbsolutamente segura para o gêmeo (C): nenhum procedimento fetal é isento de risco.\n\nRotura uterina como principal complicação (E): a principal complicação da fetoscopia é a rotura prematura de membranas/parto prematuro.",
    "tip": "Cirurgia fetal aberta: risco de rotura uterina; fetoscopia: risco de rotura de membranas.",
    "reference": "Lapa DA et al. SAFER technique for fetoscopic repair of spina bifida. Ultrasound Obstet Gynecol, 2021.",
    "tags": [
      "meningomielocele",
      "cirurgia fetal",
      "fetoscopia",
      "medicina fetal"
    ]
  },
  {
    "id": "iamspe2026-52",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante, 3G1P(N)1A, IG 39 semanas e 3 dias, dá entrada na maternidade referindo contrações uterinas rítmicas há 2 horas. Nega sangramento ou perda de líquido. Pré-natal realizado sem intercorrências, não apresenta comorbidades. Ao exame tem dilatação cervical de 4,0 cm, colo médio, medionizado, feto em apresentação cefálica, bolsa íntegra, amnioscopia com líquido claro com grumos. Abaixo vemos a cardiotocografia realizada na admissão. Qual a melhor conduta?",
    "options": [
      "Iniciar ocitocina para controle das contrações uterinas",
      "Rotura artificial de membranas",
      "Cesariana de urgência",
      "Conduta expectante, ausculta fetal intermitente",
      "Iniciar maturação do colo com misoprostol"
    ],
    "correctAnswer": 3,
    "image": "/images/iamspe2026-52.webp",
    "explanation": "Gestante de termo em fase ativa inicial (4 cm), sem intercorrências, com líquido claro com grumos (vérnix, sinal de maturidade). A cardiotocografia mostra linha de base normal, boa variabilidade e desacelerações que acompanham as contrações (precoces, por compressão cefálica), padrão tranquilizador (categoria I). A conduta é expectante com ausculta intermitente.",
    "commentary": "Ocitocina (A): as contrações já são rítmicas e eficazes.\n\nAmniotomia (B): não deve ser rotina.\n\nCesárea de urgência (C): não há sinal de sofrimento fetal.\n\nMisoprostol (E): a paciente já está em trabalho de parto ativo.",
    "tip": "Desaceleração precoce (espelho da contração) = compressão cefálica, benigna.",
    "reference": "Ministério da Saúde — Diretrizes Nacionais de Assistência ao Parto Normal, 2017. FIGO 2015.",
    "tags": [
      "cardiotocografia",
      "trabalho de parto",
      "ausculta intermitente",
      "desaceleração precoce"
    ]
  },
  {
    "id": "iamspe2026-53",
    "topography": "5.2",
    "topic": "Isoimunização Rh",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 21 anos descobre gravidez após procurar PS de ginecologia referindo aumento do volume abdominal e atraso menstrual de aproximadamente 4 meses. Ciclos sempre irregulares, sem método contraceptivo, vida sexual ativa. Nega acompanhamento ginecológico nos últimos 3 anos, desde que teve um abortamento, ocorrido com 9 semanas de gestação e sem necessidade de curetagem. Ao exame apresenta abdome gravídico, compatível com 22 semanas de gravidez, BCF 144bpm. Foram solicitados exames de rotina e encaminhado a paciente para consulta de pré-natal. Na consulta ela traz os exames realizados, sorologias negativas, tipagem sanguínea O Rh negativo, Coombs indireto positivo, anti-D com titulação 1:8, demais exames laboratoriais sem alterações significativas. Realiza USG morfológico que confirma gestação de aproximadamente 22 semanas, morfológico normal, cujo doppler fetal mostra aumento da velocidade do pico sistólico da artéria cerebral média (1,7 MoM), sem outras alterações. A principal hipótese diagnóstica e a conduta neste caso seria:",
    "options": [
      "Deficiência da 2ª onda de migração trofoblástica, risco aumentado para hipertensão gestacional, repetir doppler em 2 semanas, controle rigoroso de PA.",
      "Isoimunização Rh com anemia fetal, realizar cordocentese para avaliação de Hb/Ht fetal, necessidade de transfusão sanguínea fetal intrauterina conforme resultado.",
      "Restrição de crescimento intrauterino, iniciar AAS 100mg/dia, controle rigoroso de pressão arterial.",
      "Isoimunização Rh sem sinais de anemia fetal, repetir doppler em 2 semanas.",
      "Risco aumentado para isoimunização Rh, aplicar imunoglobulina anti-D."
    ],
    "correctAnswer": 1,
    "explanation": "Gestante Rh negativo com Coombs indireto positivo (anti-D 1:8) já está aloimunizada. O pico sistólico da artéria cerebral média > 1,5 MoM indica anemia fetal moderada a grave, com indicação de cordocentese para medir hemoglobina/hematócrito e transfusão intrauterina conforme o resultado.",
    "commentary": "Deficiência de invasão trofoblástica (A): avaliada pelas artérias uterinas.\n\nRestrição de crescimento (C): o morfológico está normal.\n\nSem anemia (D): ACM > 1,5 MoM indica anemia.\n\nAplicar imunoglobulina (E): já há aloimunização; a imunoglobulina só previne.",
    "tip": "Aloimunização: ACM-PVS > 1,5 MoM → cordocentese ± transfusão intrauterina.",
    "reference": "FEBRASGO — Aloimunização Rh, 2021. Zugaib — Obstetrícia, 4ª ed.",
    "tags": [
      "aloimunização Rh",
      "anemia fetal",
      "artéria cerebral média",
      "cordocentese"
    ]
  },
  {
    "id": "iamspe2026-54",
    "topography": "5.2",
    "topic": "Hemorragia pós-parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 27 anos, primigesta nulípara procurou a maternidade com gravidez de 39 semanas e bolsa rota há 3 horas. Sinais vitais sem alterações. Ao exame físico apresentava altura uterina de 35 cm, feto único, batimentos cardíacos fetais de 148/min, colo dilatado para 2,0 cm, 50% esvaecido, apresentação cefálica no plano 0 de De Lee, escoamento espontâneo de líquido amniótico claro com grumos grossos pela vagina. Optou-se por indução de parto que teve sucesso, com parto normal, recém-nascido do sexo feminino, peso 3120 g, Apgar 8 e 10 respectivamente no primeiro e no quinto minutos, dequitação espontânea. Teve alta após 3 dias, sem queixas. No sétimo dia de pós-parto apresentou sangramento vaginal importante e retornou ao hospital. Estava com mucosas descoradas, PA de 90X60 mmHg, pulso 100 bpm, útero 3,0 cm abaixo da cicatriz umbilical, colo dilatado para 3,0 cm, sangramento vaginal ativo em moderada quantidade. Qual o mais provável diagnóstico e qual a melhor conduta?",
    "options": [
      "Hipotonia uterina, administrar ocitocina venosa associado à misoprostol via retal.",
      "Laceração do canal de parto, realizar revisão sob analgesia e sutura.",
      "Restos placentários, proceder com curetagem.",
      "Endomiometrite puerperal, iniciar antibioticoterapia de amplo espectro.",
      "Restos placentários, administrar ocitocina venosa."
    ],
    "correctAnswer": 2,
    "explanation": "Hemorragia puerperal tardia (7º dia) com útero subinvoluído e colo aberto sugere restos placentários. A conduta é esvaziamento uterino (curetagem ou aspiração), associado a uterotônicos e, se houver febre, antibiótico.",
    "commentary": "Hipotonia (A): é causa de hemorragia nas primeiras 24 horas.\n\nLaceração (B): sangraria desde o parto.\n\nEndomiometrite (D): exigiria febre e útero doloroso; o quadro principal é sangramento com colo aberto.\n\nSó ocitocina (E): não remove os restos.",
    "tip": "Hemorragia pós-parto tardia (24 h a 12 semanas): restos placentários e subinvolução são as causas mais comuns.",
    "reference": "FEBRASGO — Hemorragia pós-parto, 2022. OPAS — Recomendações assistenciais para prevenção, diagnóstico e tratamento da HPP, 2018.",
    "tags": [
      "hemorragia pós-parto tardia",
      "restos placentários",
      "curetagem",
      "puerpério"
    ]
  },
  {
    "id": "iamspe2026-55",
    "topography": "5.2",
    "topic": "Diabetes gestacional",
    "module": "Ginecologia e Obstetrícia",
    "text": "Considerando o consenso da International Association of Diabetes in Pregnancy Study Group (IADPSG), referendado pela Organização Mundial da Saúde (OMS), dentro de uma situação de viabilidade financeira e disponibilidade técnica total, para diagnóstico adequado das alterações glicêmicas durante a gravidez, assinale a alternativa INCORRETA:",
    "options": [
      "Overt Diabetes, ou diabetes Mellitus diagnosticado na gravidez, corresponde a situação em que a gestante apresenta na primeira consulta de pré-natal critérios de diagnóstico iguais àqueles pré-determinados para o diagnóstico de diabetes fora da gestação (Hemoglobina glicada ≥ 6,5%; glicemia de jejum ≥ 126mg/dL; ou glicemia em qualquer momento ≥ 200mg/dL).",
      "Glicemia de jejum ≥ 92mg/ dL e ≤ 125mg/dL confirma o diagnóstico do diabetes Mellitus gestacional (DMG).",
      "O diagnóstico do diabetes Mellitus gestacional (DMG) é firmado quando pelo menos um dos valores do TOTG com 75 g, realizado entre 24 e 28 semanas de idade gestacional, for ≥ a 92mg/dL no jejum, ≥ a 180mg/dL na primeira hora, ≥ a 153mg/dL e ≤ a 199 mg/dL na segunda hora.",
      "O TOTG 75 g é preconizado para todas as gestantes, realizado idealmente entre 24 e 28 semanas de gravidez, quando os exames no início da gravidez foram considerados normais.",
      "Gestantes com glicemia de jejum acima de 126 mg/dL devem realizar o TOTG entre 24 e 28 semanas para confirmação do diagnóstico de Overt Diabetes."
    ],
    "correctAnswer": 4,
    "explanation": "A afirmativa incorreta é a E: glicemia de jejum ≥ 126 mg/dL já confirma overt diabetes (DM diagnosticado na gestação), sem necessidade de TOTG. As demais descrevem corretamente os critérios IADPSG/OMS.",
    "commentary": "Critérios de overt diabetes (A): correta.\n\nJejum 92–125 confirma DMG (B): correta.\n\nValores do TOTG (C): correta (jejum ≥ 92; 1 h ≥ 180; 2 h 153–199).\n\nTOTG entre 24 e 28 semanas (D): correta.",
    "tip": "Jejum ≥ 126 na gestação = overt diabetes; TOTG dispensável.",
    "reference": "OPAS/MS/FEBRASGO/SBD — Rastreamento e diagnóstico de DMG no Brasil, 2016. IADPSG, 2010.",
    "tags": [
      "diabetes gestacional",
      "overt diabetes",
      "TOTG",
      "IADPSG"
    ]
  },
  {
    "id": "iamspe2026-56",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Anomalias cromossômicas ocorrem em 0,1% a 0,2% dos nascidos vivos, sendo a aneuploidia clinicamente significativa mais comum entre os recém-nascidos vivos a síndrome de Down (trissomia 21). Os marcadores ultrassonográficos de aneuploidia fetal podem indicar um risco aumentado, mas não são diagnósticos por si só, pois também podem aparecer em fetos saudáveis.\n\nFrente a cálculo de risco aumentado, pode ser discutido com a gestante a possibilidade de testes mais específicos ou invasivos, como por exemplo cariótipo fetal em amostra de líquido amniótico. As alternativas abaixo indicam marcadores ultrassonográficos de aneuploidia fetal observados no primeiro trimestre de gravidez, EXCETO:",
    "options": [
      "Osso nasal ausente ou hipoplásico",
      "Translucência nucal aumentada",
      "Regurgitação tricúspide",
      "Dilatação do trato urinário",
      "Aumento do ângulo frontomaxilar"
    ],
    "correctAnswer": 3,
    "explanation": "Os marcadores de aneuploidia do primeiro trimestre (11–14 semanas) incluem translucência nucal aumentada, osso nasal ausente/hipoplásico, regurgitação tricúspide, ducto venoso com onda A reversa e ângulo frontomaxilar aumentado. A dilatação do trato urinário (pielectasia) é marcador menor do segundo trimestre.",
    "commentary": "Osso nasal (A): marcador de primeiro trimestre.\n\nTranslucência nucal (B): o principal marcador do primeiro trimestre.\n\nRegurgitação tricúspide (C): marcador de primeiro trimestre.\n\nÂngulo frontomaxilar (E): marcador de primeiro trimestre.",
    "tip": "1º trimestre: TN, osso nasal, ducto venoso, tricúspide; 2º trimestre: pielectasia, foco hiperecogênico, intestino hiperecogênico.",
    "reference": "Fetal Medicine Foundation — The 11–13 weeks scan. Zugaib — Obstetrícia, 4ª ed.",
    "tags": [
      "aneuploidias",
      "translucência nucal",
      "marcadores ultrassonográficos",
      "medicina fetal"
    ]
  },
  {
    "id": "iamspe2026-57",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Sobre estática fetal, a variedade de posição representada na figura abaixo é:",
    "options": [
      "Podálica direita anterior",
      "Sacro direita posterior",
      "Sacro esquerda anterior",
      "Podálica esquerda anterior",
      "Sacro direita anterior"
    ],
    "correctAnswer": 1,
    "image": "/images/iamspe2026-57.webp",
    "explanation": "A figura mostra feto em apresentação pélvica, com o sacro (ponto de referência) voltado para o lado direito e posterior da pelve materna: sacro direita posterior (SDP).",
    "commentary": "Podálica direita anterior (A): na pélvica o ponto de referência é o sacro, e a variedade não é anterior.\n\nSacro esquerda anterior (C): o sacro está à direita e posterior.\n\nPodálica esquerda anterior (D): nomenclatura e posição incorretas.\n\nSacro direita anterior (E): o sacro está posterior.",
    "tip": "Pélvica: referência = sacro; a variedade se nomeia pela posição do sacro na pelve materna.",
    "reference": "Zugaib — Obstetrícia, 4ª ed. — Estática fetal. Rezende — Obstetrícia Fundamental, 14ª ed.",
    "tags": [
      "estática fetal",
      "apresentação pélvica",
      "variedade de posição",
      "obstetrícia"
    ]
  },
  {
    "id": "iamspe2026-58",
    "topography": "5.2",
    "module": "Ginecologia e Obstetrícia",
    "text": "São causas possíveis de polidrâmnio, EXCETO:",
    "options": [
      "Pós-datismo",
      "Isoimunização Rh",
      "Atresia de esôfago",
      "Toxoplasmose, rubéola ou citomegalovírus",
      "Síndrome de transfusão feto fetal em gêmeos"
    ],
    "correctAnswer": 0,
    "explanation": "Pós-datismo associa-se a oligoidrâmnio (redução da função placentária), não a polidrâmnio. As demais são causas reconhecidas de polidrâmnio.",
    "commentary": "Isoimunização Rh (B): hidropisia fetal causa polidrâmnio.\n\nAtresia de esôfago (C): o feto não deglute o líquido.\n\nInfecções congênitas (D): TORCH pode causar polidrâmnio.\n\nTransfusão feto-fetal (E): polidrâmnio no receptor.",
    "tip": "Pós-datismo = oligoidrâmnio; atresia de esôfago = polidrâmnio.",
    "reference": "Zugaib — Obstetrícia, 4ª ed. — Distúrbios do líquido amniótico.",
    "tags": [
      "polidrâmnio",
      "oligoidrâmnio",
      "pós-datismo",
      "líquido amniótico"
    ]
  },
  {
    "id": "iamspe2026-59",
    "topography": "5.2",
    "topic": "Hemorragia pós-parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "A hemorragia puerperal é uma perda sanguínea excessiva após o parto, geralmente definida como a perda de mais de 500 ml após um parto vaginal ou 1000 ml após uma cesárea. É uma emergência obstétrica e a principal causa de morte materna no mundo, podendo ocorrer nas primeiras 24 horas ou até seis semanas após o parto. As principais causas incluem atonia uterina, trauma do canal de parto, retenção de restos placentários e distúrbios de coagulação. A figura abaixo representa um procedimento obstétrico bastante útil para controlar a hemorragia pós-parto grave causada pela atonia uterina. Consiste em uma sutura compressiva para pressionar mecanicamente o útero, ajudando-o a contrair e cessar o sangramento sem a necessidade de cirurgia pélvica maior. É uma opção eficaz que pode ajudar a preservar o útero e a fertilidade da paciente. Assinale a alternativa a que a figura se refere:",
    "options": [
      "Sutura de Cho",
      "Sutura de Hayman",
      "Ligadura de artérias uterinas",
      "Ligadura de artérias hipogástricas",
      "Sutura de B-Lynch"
    ],
    "correctAnswer": 4,
    "image": "/images/iamspe2026-59.webp",
    "explanation": "A figura mostra a sutura de B-Lynch: sutura compressiva em suspensório, que passa pela face anterior e posterior do útero após histerotomia segmentar, comprimindo-o verticalmente. É usada na atonia refratária a uterotônicos, preservando o útero.",
    "commentary": "Sutura de Cho (A): múltiplas suturas quadradas transfixando o útero.\n\nSutura de Hayman (B): suturas verticais compressivas sem histerotomia.\n\nLigadura de uterinas (C): ligadura vascular, não sutura compressiva.\n\nLigadura de hipogástricas (D): também vascular e mais complexa.",
    "tip": "Atonia refratária: balão de tamponamento → suturas compressivas (B-Lynch) → ligaduras → histerectomia.",
    "reference": "OPAS — Recomendações assistenciais para HPP, 2018. FEBRASGO — Hemorragia pós-parto, 2022.",
    "tags": [
      "sutura de B-Lynch",
      "hemorragia pós-parto",
      "atonia uterina",
      "obstetrícia"
    ]
  },
  {
    "id": "iamspe2026-60",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 25 anos, sem comorbidades, gestante de 8 semanas, na sua primeira consulta de pré natal relata ao seu obstetra estar preocupada com o risco de hipertensão gestacional, visto que sua mãe teve pré-eclâmpsia na gravidez de sua irmã. Para melhor avaliar o risco de desenvolvimento de pré-eclâmpsia durante a gravidez, seu obstetra utiliza uma combinação de parâmetros maternos, segundo o modelo de predição de desenvolvimento de pré-eclâmpsia da Fetal Medicine Foundation (FMF) e, após análise dos exames colhidos na 12ª semana de gravidez, opta por prescrever AAS, início imediato, devendo ela manter a medicação até 36 semanas. Sobre o algoritmo proposto pela FMF, referendado pela Federação Internacional de Ginecologia e Obstetrícia (FIGO), inclusive para uso no Brasil, podemos afirmar que:",
    "options": [
      "O algoritmo proposto inclui dosagem de homocisteína no plasma materno, colhido entre 11 e 13 semanas de gestação.",
      "A história da mãe da paciente não é fator significativo no cálculo do risco, segundo o algoritmo utilizado.",
      "A velocidade da artéria cerebral média na dopplervelocimetria fetal no primeiro trimestre é fator determinante no cálculo de risco proposto.",
      "Quando o risco calculado é superior a 1:100 a gestante é considerada de alto risco para desenvolvimento de pré-eclâmpsia, sendo indicado uso de AAS, conforme prescrito pelo obstetra.",
      "Frente a resultado de alto risco para desenvolvimento de pré-eclâmpsia, a medicação de escolha a ser prescrita é a heparina de baixo peso molecular, sendo contraindicado o uso do AAS durante a gravidez."
    ],
    "correctAnswer": 3,
    "explanation": "O modelo da FMF combina fatores maternos (incluindo história familiar), pressão arterial média, Doppler das artérias uterinas e PlGF entre 11 e 13 semanas. Risco ≥ 1:100 indica alto risco e AAS (150 mg/noite) iniciado antes de 16 semanas até 36 semanas.",
    "commentary": "Homocisteína (A): não faz parte do algoritmo.\n\nHistória materna irrelevante (B): mãe com pré-eclâmpsia é fator de risco considerado.\n\nACM fetal (C): o Doppler usado é das artérias uterinas maternas.\n\nHeparina em vez de AAS (E): o AAS é a medicação de escolha.",
    "tip": "Pré-eclâmpsia: rastreio FMF 11–13 semanas; risco ≥ 1:100 → AAS 150 mg à noite até 36 semanas.",
    "reference": "FIGO Initiative on pre-eclampsia, 2019. FEBRASGO — Pré-eclâmpsia, 2023.",
    "tags": [
      "pré-eclâmpsia",
      "rastreamento",
      "ácido acetilsalicílico",
      "algoritmo da FMF"
    ]
  },
  {
    "id": "iamspe2026-61",
    "topography": "11",
    "topic": "Síndrome do desconforto respiratório neonatal",
    "module": "Pediatria",
    "text": "Lactente de 2 dias de vida, nascido a termo por cesariana eletiva, apresenta taquipneia de 80 irpm, batimento de aletas nasais e necessidade de oxigênio suplementar com FiO2 de 40%. Radiografia de tórax mostra volume pulmonar aumentado, estrias peri-hilares e líquido nas fissuras. Identifique a fisiopatologia responsável pelo quadro apresentado:",
    "options": [
      "Deficiência de surfactante com aumento da tensão superficial alveolar.",
      "Retardo na absorção do fluido pulmonar fetal pelo sistema linfático.",
      "Obstrução de vias aéreas por mecônio com pneumonite química.",
      "Infecção bacteriana ascendente com ativação da cascata inflamatória.",
      "Muscularização anormal de arteríolas pulmonares com vasoconstrição persistente."
    ],
    "correctAnswer": 1,
    "explanation": "RN a termo por cesárea eletiva (sem trabalho de parto) com taquipneia nas primeiras horas, radiografia com hiperinsuflação, estrias peri-hilares e líquido nas cisuras: taquipneia transitória do RN, por retardo na absorção do líquido pulmonar fetal (canais de sódio epiteliais e drenagem linfática).",
    "commentary": "Deficiência de surfactante (A): doença da membrana hialina, típica do prematuro, com volume pulmonar reduzido e infiltrado reticulogranular.\n\nMecônio (C): exige líquido meconial e mostra áreas de hiperinsuflação e atelectasia.\n\nInfecção (D): pneumonia neonatal, com fatores de risco infecciosos.\n\nHipertensão pulmonar persistente (E): cursa com hipoxemia grave e pulmão pouco alterado.",
    "tip": "Cesárea eletiva + taquipneia + líquido em cisuras = taquipneia transitória.",
    "reference": "Sociedade Brasileira de Pediatria — Tratado de Pediatria, 5ª ed. — Distúrbios respiratórios do RN.",
    "tags": [
      "taquipneia transitória do recém-nascido",
      "cesariana eletiva",
      "desconforto respiratório",
      "neonatologia"
    ]
  },
  {
    "id": "iamspe2026-62",
    "topography": "11",
    "topic": "Síndrome do desconforto respiratório neonatal",
    "module": "Pediatria",
    "text": "Recém-nascido de 6 horas de vida apresenta desconforto respiratório progressivo, com taquipneia persistente superior a uma semana. Nasceu a termo com líquido amniótico meconial espesso. Radiografia evidencia infiltrado bilateral, volume pulmonar aumentado e áreas de hiperinsuflação alternadas com hipotransparência. Analise o mecanismo fisiopatológico que explica a hiperinsuflação observada na radiografia:",
    "options": [
      "Edema intersticial pulmonar reduzindo a complacência e aumentando o volume residual.",
      "Deficiência de surfactante causando colapso alveolar com aprisionamento de ar compensatório.",
      "Obstrução parcial de vias aéreas permitindo entrada de ar, mas impedindo sua saída.",
      "Vasoconstrição pulmonar aumentando a resistência vascular e redistribuindo o fluxo aéreo.",
      "Inflamação do parênquima com liberação de mediadores broncodilatadores."
    ],
    "correctAnswer": 2,
    "explanation": "Na síndrome de aspiração meconial, partículas de mecônio obstruem parcialmente as vias aéreas, criando mecanismo valvular: o ar entra na inspiração, mas não sai na expiração, gerando hiperinsuflação (e risco de pneumotórax). Obstruções completas geram atelectasias — daí o padrão alternado.",
    "commentary": "Edema intersticial (A): explica a taquipneia transitória.\n\nDeficiência de surfactante com aprisionamento compensatório (B): o mecônio inativa surfactante, mas a hiperinsuflação vem do efeito valvular.\n\nVasoconstrição pulmonar (D): causa hipertensão pulmonar, não hiperinsuflação.\n\nMediadores broncodilatadores (E): não é o mecanismo.",
    "tip": "Aspiração meconial: efeito valvular → hiperinsuflação, atelectasia e pneumotórax.",
    "reference": "Sociedade Brasileira de Pediatria — Programa de Reanimação Neonatal, 2022. Tratado de Pediatria, 5ª ed.",
    "tags": [
      "síndrome de aspiração meconial",
      "hiperinsuflação",
      "recém-nascido",
      "neonatologia"
    ]
  },
  {
    "id": "iamspe2026-63",
    "topography": "11",
    "topic": "Prematuridade",
    "module": "Pediatria",
    "text": "Recém-nascido prematuro de 30 semanas apresenta episódios recorrentes de cessação do fluxo respiratório por mais de 20 segundos, acompanhados de bradicardia e cianose. Durante a investigação, foram descartadas infecção, distúrbios metabólicos e patologias do sistema nervoso central. Estabeleça o tratamento farmacológico de primeira escolha e seu mecanismo de ação:",
    "options": [
      "Citrato de cafeína aumentando a sensibilidade dos centros respiratórios ao CO2 e estimulando o diafragma.",
      "Doxapram endovenoso promovendo estimulação direta dos quimiorreceptores periféricos.",
      "Dexametasona melhorando a maturação pulmonar e reduzindo a resistência das vias aéreas.",
      "Surfactante exógeno diminuindo a tensão superficial alveolar e estabilizando os alvéolos.",
      "Furosemida reduzindo o edema intersticial pulmonar e melhorando a mecânica ventilatória."
    ],
    "correctAnswer": 0,
    "explanation": "Apneia da prematuridade (pausas > 20 s com bradicardia/cianose, sem outra causa) é tratada com citrato de cafeína, uma metilxantina que bloqueia receptores de adenosina, aumentando a sensibilidade do centro respiratório ao CO₂ e a contratilidade diafragmática.",
    "commentary": "Doxapram (B): uso restrito, com efeitos adversos; não é primeira escolha.\n\nDexametasona (C): não trata apneia.\n\nSurfactante (D): trata doença da membrana hialina.\n\nFurosemida (E): não age no controle respiratório.",
    "tip": "Apneia da prematuridade: cafeína (ataque 20 mg/kg; manutenção 5–10 mg/kg/dia de citrato).",
    "reference": "Sociedade Brasileira de Pediatria — Tratado de Pediatria, 5ª ed. — Apneia da prematuridade.",
    "tags": [
      "apneia da prematuridade",
      "cafeína",
      "prematuridade",
      "neonatologia"
    ]
  },
  {
    "id": "iamspe2026-64",
    "topography": "11",
    "module": "Pediatria",
    "text": "Recém-nascido a termo com 12 horas de vida apresenta cianose refratária e desconforto respiratório progressivo. História de sofrimento fetal durante o trabalho de parto. Gasometria arterial pré-ductal mostra saturação de 75% e pós-ductal de 68%. Ecocardiograma revela pressões na artéria pulmonar superiores às pressões sistêmicas com shunt direito-esquerdo pelo canal arterial. Determine a estratégia terapêutica vasodilatadora específica recomendada:",
    "options": [
      "Sildenafil oral na dose de 1 mg/kg a cada 8 horas.",
      "Tolazolina endovenosa em infusão contínua de 2 mg/kg/hora.",
      "Prostaciclina nebulizada na dose de 50 mcg/kg a cada 6 horas.",
      "Óxido nítrico inalatório iniciando com 20 ppm e reduzindo para 5 ppm.",
      "Bosentana oral na dose de 2 mg/kg duas vezes ao dia."
    ],
    "correctAnswer": 3,
    "explanation": "Hipertensão pulmonar persistente do RN (diferença de saturação pré e pós-ductal, shunt direita-esquerda pelo canal arterial). O vasodilatador pulmonar seletivo de escolha é o óxido nítrico inalatório, iniciado em 20 ppm e reduzido gradualmente (até 5 ppm e retirada).",
    "commentary": "Sildenafil oral (A): opção quando não há óxido nítrico ou para desmame, não primeira escolha.\n\nTolazolina (B): vasodilatador não seletivo, causa hipotensão; em desuso.\n\nProstaciclina nebulizada (C): uso em pesquisa/resgate.\n\nBosentana (E): sem papel na fase aguda.",
    "tip": "HPPRN: saturação pré-ductal > pós-ductal; tratamento com óxido nítrico inalatório 20 ppm.",
    "reference": "Sociedade Brasileira de Pediatria — Hipertensão pulmonar persistente neonatal. AHA/ATS Pediatric PH Guidelines, 2015.",
    "tags": [
      "hipertensão pulmonar persistente do recém-nascido",
      "óxido nítrico inalatório",
      "shunt direita-esquerda",
      "neonatologia"
    ]
  },
  {
    "id": "iamspe2026-65",
    "topography": "11",
    "topic": "Icterícia neonatal",
    "module": "Pediatria",
    "text": "RN a termo, 48 h de vida, em aleitamento materno exclusivo, bom estado geral, sem colúria ou acolia. Exame físico com icterícia até tronco. Bilirrubina total 11,8 mg/dL, direta 0,4 mg/dL. Indique o mecanismo fisiopatológico predominante para o quadro descrito:",
    "options": [
      "Aumentar hemólise por defeito intrínseco eritrocitário hereditário.",
      "Reduzir conjugação hepática por deficiência enzimática severa de UGT1A1.",
      "Aumentar circulação entero-hepática por desconjugação intestinal e reabsorção de bilirrubina.",
      "Obstruir fluxo biliar por colestase neonatal extra-hepática.",
      "Induzir icterícia por hipotireoidismo congênito como causa principal."
    ],
    "correctAnswer": 2,
    "explanation": "Icterícia fisiológica em RN a termo de 48 h, em aleitamento exclusivo, com hiperbilirrubinemia indireta moderada (11,8 mg/dL; zona 3 de Kramer). Entre as opções, o mecanismo predominante é o aumento da circulação êntero-hepática: a β-glicuronidase intestinal desconjuga a bilirrubina, que é reabsorvida — fenômeno acentuado quando a ingesta é menor nos primeiros dias.",
    "commentary": "Hemólise hereditária (A): esferocitose ou G6PD cursariam com anemia e reticulocitose.\n\nDeficiência grave de UGT1A1 (B): síndrome de Crigler-Najjar, rara e com níveis muito altos.\n\nColestase (D): haveria bilirrubina direta elevada, colúria e acolia.\n\nHipotireoidismo (E): causa icterícia prolongada, não é a principal causa aos 2 dias.",
    "tip": "Icterícia por baixa ingesta no aleitamento: 1ª semana, ↑ circulação êntero-hepática — corrigir a técnica da amamentação.",
    "reference": "Sociedade Brasileira de Pediatria — Icterícia no RN com idade gestacional ≥ 35 semanas, 2021.",
    "tags": [
      "icterícia neonatal",
      "circulação êntero-hepática",
      "aleitamento materno",
      "neonatologia"
    ]
  },
  {
    "id": "iamspe2026-66",
    "topography": "11",
    "topic": "Convulsão febril",
    "module": "Pediatria",
    "text": "Menino de 10 meses, previamente hígido e com vacinação incerta, apresenta crise tônico-clônica generalizada de curta duração associada a febre alta no primeiro dia de doença respiratória. Chega ao PS em bom estado geral, sem sinais meníngeos, exame neurológico sem déficits. Definir a conduta diagnóstica quanto à necessidade de punção lombar, neuroimagem e EEG, considerando idade, características da crise e status vacinal:",
    "options": [
      "Solicitar neuroimagem de rotina em toda convulsão febril simples e dispensar punção lombar.",
      "Indicar punção lombar em qualquer convulsão febril simples entre 6 e 60 meses, independentemente do contexto clínico.",
      "Solicitar EEG imediato para todo primeiro episódio febril por risco elevado de epilepsia estrutural.",
      "Indicar punção lombar em convulsão febril simples entre 6 e 12 meses se o esquema vacinal for desconhecido/incompleto e considerar neuroimagem em caso de déficit pós-ictal/estado de mal; reservar EEG para crise febril complexa ou recorrência.",
      "Postergar toda a investigação por 48 h e orientar retorno apenas se houver nova crise."
    ],
    "correctAnswer": 3,
    "explanation": "Convulsão febril simples (generalizada, curta, sem recorrência em 24 h) em lactente de 6 a 12 meses: a punção lombar é considerada se a vacinação contra Haemophilus e pneumococo é incompleta ou desconhecida, ou se houve antibiótico prévio. Neuroimagem só se houver déficit focal ou estado de mal; EEG não é rotina na crise simples.",
    "commentary": "Neuroimagem de rotina (A): não indicada na crise simples.\n\nPunção em todos (B): reservada para sinais meníngeos ou situações específicas.\n\nEEG imediato para todos (C): não muda conduta na crise simples.\n\nAdiar toda investigação (E): a avaliação clínica é imediata, e a punção pode ser necessária.",
    "tip": "Convulsão febril simples: investigar a causa da febre; PL só se sinais meníngeos, 6–12 meses sem vacina ou antibiótico prévio.",
    "reference": "AAP Clinical Practice Guideline — Simple Febrile Seizures, 2011. SBP — Convulsão febril.",
    "tags": [
      "convulsão febril",
      "punção lombar",
      "pediatria",
      "vacinação"
    ]
  },
  {
    "id": "iamspe2026-67",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "Lactente de 3 meses, no 4º dia de sintomas respiratórios altos, evolui com taquipneia, tiragens subcostais e sibilância diffusa; saturação em ar ambiente 90%. Sem comorbidades conhecidas. Indique a conduta imediata mais apropriada na admissão:",
    "options": [
      "Solicitar radiografia de tórax e indicar alta após resultado.",
      "Prescrever broncodilatador inalatório de rotina e liberar domicílio.",
      "Solicitar PCR viral e manter observação domiciliar por 24 h.",
      "Iniciar oxigenoterapia e indicar internação por hipoxemia.",
      "Iniciar antibiótico empírico por via oral e reavaliar em 48 h."
    ],
    "correctAnswer": 3,
    "explanation": "Lactente de 3 meses com bronquiolite e hipoxemia (saturação 90%), taquipneia e tiragem: tem indicação de internação e oxigenoterapia (alvo ≥ 90–92%). A idade < 3 meses e o desconforto também são critérios de gravidade.",
    "commentary": "Radiografia e alta (A): radiografia não é rotina e a criança não pode ir para casa hipoxêmica.\n\nBroncodilatador e alta (B): broncodilatador não é recomendado de rotina na bronquiolite.\n\nPCR viral e observação domiciliar (C): não muda a conduta e a criança precisa de oxigênio.\n\nAntibiótico oral (E): a bronquiolite é viral.",
    "tip": "Bronquiolite: internar se SpO₂ < 90–92%, < 3 meses com desconforto, apneia ou baixa ingesta.",
    "reference": "Sociedade Brasileira de Pediatria — Diretrizes para o manejo da bronquiolite viral aguda, 2017. AAP 2014.",
    "tags": [
      "bronquiolite viral aguda",
      "hipoxemia",
      "oxigenoterapia",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2026-68",
    "topography": "11",
    "topic": "Diarreia aguda",
    "module": "Pediatria",
    "text": "Lactente de 8 meses inicia fezes líquidas e ácidas logo após reintrodução de fórmula com lactose após quadro viral recente; há dermatite perianal e melhora parcial com jejum curto, piora após mamadas. Sem sangue nas fezes, sem toxemia. Estabelecer o mecanismo fisiopatológico predominante para o quadro e sua base conceitual:",
    "options": [
      "Promover hipersecreção de íons para a luz intestinal como evento primário.",
      "Desencadear inflamação invasiva da mucosa com exsudação proteica.",
      "Acelerar o trânsito intestinal por hiperatividade do reflexo gastrocólico como fator principal.",
      "Ativar toxinas bacterianas enterotóxicas e manter perdas hídricas independentemente da ingesta.",
      "Acumular solutos intraluminais não absorvidos e aumentar a osmolaridade intestinal, produzindo diarreia que melhora com jejum."
    ],
    "correctAnswer": 4,
    "explanation": "Após gastroenterite viral, a lesão das vilosidades reduz a lactase (intolerância secundária à lactose). A lactose não absorvida permanece na luz, aumentando a osmolaridade e atraindo água (diarreia osmótica); fermentada pelas bactérias, gera fezes ácidas e dermatite perianal. A diarreia osmótica melhora com o jejum.",
    "commentary": "Hipersecreção de íons (A): mecanismo da diarreia secretora (cólera), que persiste no jejum.\n\nInflamação invasiva (B): diarreia inflamatória, com sangue e muco.\n\nTrânsito acelerado (C): não é o mecanismo principal.\n\nToxinas com perdas independentes da ingesta (D): descreve diarreia secretora.",
    "tip": "Diarreia que para com jejum = osmótica; que persiste = secretora.",
    "reference": "Sociedade Brasileira de Pediatria — Tratado de Pediatria, 5ª ed. — Diarreia persistente e intolerância à lactose.",
    "tags": [
      "intolerância à lactose",
      "diarreia osmótica",
      "gastroenterite",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2026-69",
    "topography": "11",
    "topic": "Pneumonia infantil",
    "module": "Pediatria",
    "text": "Menino de 3 anos, febre baixa, tosse e taquipneia leve, sem sinais de gravidade, com boa aceitação de líquidos e sem alergias medicamentosas; ausculta com estertores localizados e FR dentro do ponto de corte para idade. Definir o esquema antibiótico de primeira linha no ambulatório:",
    "options": [
      "Prescrever amoxicilina 50 mg/kg/dia em 8/8 h ou 12/12 h.",
      "Indicar ceftriaxona intramuscular diária em domicílio.",
      "Introduzir amoxicilina/clavulanato como escolha inicial de rotina.",
      "Iniciar macrolídeo isolado para ampla cobertura empírica.",
      "Reservar antibioticoterapia e aguardar reavaliação sem fármaco."
    ],
    "correctAnswer": 0,
    "explanation": "Pneumonia adquirida na comunidade não grave em pré-escolar (febre, tosse, taquipneia leve, estertores localizados, boa aceitação). O tratamento ambulatorial de primeira linha é amoxicilina oral (50 mg/kg/dia, de 8/8 ou 12/12 h, por 5–7 dias), que cobre o pneumococo, principal agente bacteriano.",
    "commentary": "Ceftriaxona IM domiciliar (B): reservada para casos que exigem via parenteral.\n\nAmoxicilina-clavulanato de rotina (C): segunda linha (falha, suspeita de Haemophilus produtor de betalactamase).\n\nMacrolídeo isolado (D): usado na suspeita de atípicos (mais em escolares), não como primeira linha.\n\nNão tratar (E): há sinais de pneumonia bacteriana.",
    "tip": "PAC pediátrica ambulatorial: amoxicilina; macrolídeo se suspeita de atípico (> 5 anos).",
    "reference": "Sociedade Brasileira de Pediatria — Pneumonia adquirida na comunidade na infância, 2018/2022.",
    "tags": [
      "pneumonia adquirida na comunidade",
      "amoxicilina",
      "antibioticoterapia",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2026-70",
    "topography": "11",
    "topic": "Desidratação",
    "module": "Pediatria",
    "text": "Um lactente de 4 meses é levado ao pronto socorro com diarreia aquosa e vômitos há 24 horas. Ao exame, o médico nota que a criança está letárgica, hipotônica, com olhos muito fundos e secos, e não é capaz de beber a solução de reidratação oferecida. O enchimento capilar está muito prejudicado (acima de 5 segundos). Identifique a classificação do estado de hidratação e o plano terapêutico imediato:",
    "options": [
      "Desidratação grave (Plano C), indicando terapia de reidratação parenteral.",
      "Desidratação (Plano B), devendo iniciar SRO 50-100 mL/kg em 4-6 horas na unidade.",
      "Ausência de desidratação (Plano A), indicando apenas suplementação de zinco e líquidos caseiros.",
      "Desidratação (Plano B) com falha da via oral, indicando reidratação por sonda nasogástrica (gastróclise).",
      "Desidratação leve (Plano A), pois o sinal da prega cutânea não foi mencionado."
    ],
    "correctAnswer": 0,
    "explanation": "Letargia, olhos muito fundos, incapacidade de beber e enchimento capilar muito lentificado são sinais de desidratação grave: Plano C, com reidratação venosa imediata (fase rápida de expansão com cristaloide).",
    "commentary": "Plano B (B): há sinais de gravidade (letargia, não consegue beber).\n\nPlano A (C): a criança está claramente desidratada.\n\nGastróclise (D): opção no plano B quando há vômitos persistentes; na desidratação grave a via é venosa.\n\nPlano A por falta da prega (E): os demais sinais já definem gravidade.",
    "tip": "Letárgica + não bebe + TEC > 5 s = Plano C (venoso).",
    "reference": "Ministério da Saúde — Manejo do paciente com diarreia (cartaz), 2023. OMS — The treatment of diarrhoea, 2005.",
    "tags": [
      "desidratação",
      "diarreia aguda",
      "plano C",
      "reidratação venosa"
    ]
  },
  {
    "id": "iamspe2026-71",
    "topography": "11",
    "topic": "Desidratação",
    "module": "Pediatria",
    "text": "Um pediatra atende uma criança de 2 anos com diagnóstico de diarreia aguda aquosa, classificada como Plano A. Além da terapia de reidratação oral e manutenção da dieta, o médico avalia o uso de terapias coadjuvantes. Determine a conduta correta em relação ao uso de antieméticos e probióticos:",
    "options": [
      "Os antieméticos, como a Ondansetrona, não são recomendados pela OMS, mas a ESPGHAN considera seu uso para reduzir a frequência de vômitos.",
      "A OMS e o Ministério da Saúde (MS) do Brasil recomendam formalmente o uso de probióticos, como o Lactobacillus GG, para reduzir as perdas diarreicas.",
      "A Loperamida é contraindicada, mas a Racecadotrila pode ser usada em menores de 3 meses para diminuir a motilidade intestinal.",
      "O uso de antibióticos está indicado em todos os casos de diarreia aquosa para diminuir a duração do quadro, assim como os probióticos.",
      "A ESPGHAN e a diretriz Ibero-Latinoamericana não recomendam probióticos, pois não há demonstração de que eles diminuam as perdas diarreicas."
    ],
    "correctAnswer": 0,
    "explanation": "A OMS não recomenda antieméticos de rotina na diarreia aguda, mas a ESPGHAN admite ondansetrona (dose única) em crianças com vômitos que dificultam a reidratação oral, pois reduz vômitos e a necessidade de soro venoso.",
    "commentary": "OMS e MS recomendam probióticos formalmente (B): não há recomendação formal da OMS/MS; a ESPGHAN admite algumas cepas.\n\nRacecadotrila em menores de 3 meses (C): não é indicada nessa faixa, e ela é antissecretora, não reduz motilidade.\n\nAntibióticos em todos (D): a diarreia aquosa é geralmente viral.\n\nESPGHAN não recomenda probióticos (E): a ESPGHAN recomenda algumas cepas (L. rhamnosus GG, S. boulardii).",
    "tip": "Diarreia aguda: soro, dieta e zinco; ondansetrona se vômitos impedem a TRO.",
    "reference": "ESPGHAN/ESPID Guidelines for acute gastroenteritis, 2014. SBP — Diarreia aguda, 2017.",
    "tags": [
      "diarreia aguda",
      "ondansetrona",
      "probióticos",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2026-72",
    "topography": "11",
    "topic": "Asma infantil",
    "module": "Pediatria",
    "text": "Criança de 7 anos com sibilância e dispneia aos esforços há 24 h, sem febre, saturação 96% em ar ambiente, bom estado geral e sem sinais de exaustão. Estabelecer a medida farmacológica inicial na sala de atendimento:",
    "options": [
      "Iniciar brometo de ipratrópio isolado como primeira medida.",
      "Administrar β2 de curta duração 4–10 puffs a cada 20 min e reavaliar resposta.",
      "Prescrever corticoide oral isolado em dose plena e dispensar broncodilatador.",
      "Ofertar oxigenênio suplementar de rotina com saturação ≥ 93%.",
      "Solicitar radiografia de tórax antes de qualquer intervenção farmacológica."
    ],
    "correctAnswer": 1,
    "explanation": "Crise de asma leve a moderada (saturação 96%, bom estado geral). A medida inicial é β2-agonista de curta duração por spray com espaçador (4–10 jatos de salbutamol a cada 20 minutos na primeira hora), com reavaliação; corticoide sistêmico é associado se a resposta for incompleta ou na crise moderada.",
    "commentary": "Ipratrópio isolado (A): é adjuvante na crise grave, não a primeira medida.\n\nCorticoide sem broncodilatador (C): o broncodilatador é a base do tratamento.\n\nOxigênio de rotina (D): só se SpO₂ < 94%.\n\nRadiografia antes (E): não é necessária.",
    "tip": "Crise de asma: salbutamol spray + espaçador a cada 20 min por 1 h; reavaliar.",
    "reference": "GINA 2024. SBP — Asma na infância, 2021.",
    "tags": [
      "crise de asma",
      "salbutamol",
      "broncodilatador",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2026-73",
    "topography": "11",
    "topic": "Diarreia aguda",
    "module": "Pediatria",
    "text": "Um médico avalia um lactente com quadro de diarreia aguda. A maioria dos casos é autolimitada e de etiologia viral, não necessitando de terapia antimicrobiana. Determine a situação clínica em que a antibioticoterapia está indicada:",
    "options": [
      "Em todos os pacientes menores de 2 meses, como profilaxia de sepse, mesmo em diarreia aquosa.",
      "Em casos de diarreia aquosa com desidratação grave (Plano C) que necessitam de internação hospitalar.",
      "Em pacientes com diarreia aguda com sangue (disenteria) ou infecção comprovada por Giardia lamblia.",
      "Em pacientes com intolerância secundária à lactose, utilizando fórmula láctea sem lactose.",
      "Em todos os casos de diarreia aguda, pois os antibióticos reduzem a duração do quadro em 24 horas."
    ],
    "correctAnswer": 2,
    "explanation": "Antibiótico na diarreia aguda é indicado na disenteria (sangue nas fezes, suspeita de Shigella), na cólera grave e em infecções parasitárias comprovadas (giardíase, amebíase), além de imunossuprimidos e sepse.",
    "commentary": "Menores de 2 meses sem sinais de sepse (A): não é indicação automática.\n\nPlano C (B): a desidratação grave exige reidratação, não antibiótico.\n\nIntolerância à lactose (D): não há indicação de antibiótico.\n\nTodos os casos (E): a maioria é viral e autolimitada.",
    "tip": "Diarreia com sangue = antibiótico (ex.: azitromicina ou ciprofloxacino conforme idade e protocolo).",
    "reference": "Ministério da Saúde — Manejo do paciente com diarreia, 2023. OMS, 2005.",
    "tags": [
      "diarreia aguda",
      "disenteria",
      "antibioticoterapia",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2026-74",
    "topography": "11",
    "topic": "Calendário vacinal",
    "module": "Pediatria",
    "text": "Uma criança de 4 meses comparece à unidade básica de saúde acompanhada pela mãe para atualização do calendário vacinal. A mãe relata que a criança já recebeu as vacinas aos 2 meses de idade conforme orientação do serviço. O enfermeiro verifica a caderneta de vacinação e observa registro das doses realizadas no segundo mês de vida. Indique o esquema vacinal preconizado pelo Calendário Nacional de Vacinação para esta faixa etária:",
    "options": [
      "Pentavalente, VIP, VORH, pneumocócica 10 valente e meningocócica C.",
      "BCG, hepatite B, pentavalente e VIP exclusivamente.",
      "Tríplice viral, hepatite A, VIP reforço e pneumocócica 10 reforço.",
      "DTP reforço, tetra viral, varicela e febre amarela reforço.",
      "Meningocócica ACWY, HPV dose única e dupla adulto."
    ],
    "correctAnswer": 0,
    "explanation": "Aos 4 meses, o Calendário Nacional prevê a 2ª dose de pentavalente, VIP, rotavírus (VORH) e pneumocócica conjugada. A meningocócica C é aplicada aos 3 e 5 meses, de modo que a alternativa A é a mais próxima do calendário, sendo a considerada correta.",
    "commentary": "BCG e hepatite B (B): são vacinas do nascimento.\n\nTríplice viral e hepatite A (C): aplicadas aos 12 e 15 meses.\n\nDTP reforço, tetra viral, varicela (D): vacinas dos 15 meses e 4 anos.\n\nACWY, HPV e dupla adulto (E): vacinas de adolescentes.",
    "alert": "A meningocócica C não é aplicada aos 4 meses (é aos 3 e 5); a alternativa A é a mais compatível com o calendário.",
    "tip": "2 e 4 meses: penta + VIP + VORH + pneumo; 3 e 5 meses: meningo C.",
    "reference": "Ministério da Saúde — Calendário Nacional de Vacinação, 2024/2025.",
    "tags": [
      "calendário vacinal",
      "PNI",
      "lactente",
      "imunização"
    ]
  },
  {
    "id": "iamspe2026-75",
    "topography": "15",
    "topic": "Imunização",
    "module": "Pediatria",
    "text": "Um adolescente de 12 anos procura a unidade de saúde para atualização da carteira de vacinação. A equipe de enfermagem identifica que o paciente não recebeu nenhuma vacina desde os 9 anos de idade e o encaminha ao pediatra. Considerando as recomendações do Calendário Nacional de Vacinação para adolescentes, determine qual vacina está indicada especificamente para a faixa etária de 11 a 14 anos como dose única:",
    "options": [
      "Tríplice viral com duas doses obrigatórias para proteção contra sarampo, caxumba e rubéola.",
      "Pentavalente em três doses para proteção contra difteria, tétano, coqueluche, hepatite B e Haemophilus influenzae tipo b.",
      "Febre amarela dose de reforço obrigatória para todos os adolescentes nesta faixa etária.",
      "Hepatite A dose única para prevenção de hepatite viral tipo A.",
      "Meningocócica ACWY conjugada em dose única para proteção contra doenças invasivas causadas por Neisseria meningitidis dos sorogrupos A, C, W e Y."
    ],
    "correctAnswer": 4,
    "explanation": "Para adolescentes de 11 a 14 anos, o Calendário Nacional recomenda a vacina meningocócica ACWY conjugada em dose única (reforço/ampliação de proteção), além da HPV.",
    "commentary": "Tríplice viral (A): é atualizada se o esquema estiver incompleto, mas não é específica desta faixa como dose única.\n\nPentavalente (B): é vacina infantil.\n\nFebre amarela reforço obrigatório (C): não há reforço para todos nessa faixa.\n\nHepatite A (D): faz parte do calendário infantil (15 meses).",
    "tip": "Adolescente 11–14 anos: HPV (dose única) e meningocócica ACWY.",
    "reference": "Ministério da Saúde — Calendário Nacional de Vacinação do Adolescente, 2024/2025.",
    "tags": [
      "vacina meningocócica ACWY",
      "calendário do adolescente",
      "imunização",
      "PNI"
    ]
  },
  {
    "id": "iamspe2026-76",
    "topography": "11",
    "topic": "Calendário vacinal",
    "module": "Pediatria",
    "text": "Uma criança de 12 meses comparece à unidade de saúde com sua mãe para consulta de vacinação. A mãe refere que a criança recebeu as vacinas conforme protocolo até os 9 meses de idade. Identifique as vacinas que devem ser administradas neste momento:",
    "options": [
      "SCRV tetra viral em dose única para proteção contra sarampo, caxumba, rubéola e varicela com cobertura de 95% dos imunizados.",
      "Meningocócica C reforço, VIP reforço, hepatite A dose única e DTP primeiro reforço.",
      "Influenza primeira dose, febre amarela primeira dose e pneumocócica 10 reforço exclusivamente.",
      "BCG reforço, rotavírus oral segunda dose e pentavalente terceira dose obrigatoriamente.",
      "Hepatite B terceira dose, tríplice viral primeira dose e varicela primeira dose conforme esquema de 12 meses."
    ],
    "correctAnswer": 4,
    "explanation": "Aos 12 meses o Calendário Nacional prevê tríplice viral (1ª dose), reforço da pneumocócica conjugada e reforço da meningocócica C (ou ACWY). O gabarito oficial apontou a alternativa E, que cita a tríplice viral, mas inclui hepatite B 3ª dose (feita aos 6 meses, como pentavalente) e varicela (dada aos 15 meses, na tetra viral).",
    "commentary": "Tetra viral (A): aplicada aos 15 meses.\n\nMeningo C reforço, VIP, hepatite A e DTP (B): o reforço da meningo C é aos 12 meses, mas os demais são aos 15 meses.\n\nInfluenza, febre amarela e pneumo (C): influenza é a partir de 6 meses e febre amarela aos 9 meses.\n\nBCG, rotavírus e penta (D): vacinas dos primeiros meses.",
    "alert": "Gabarito discutível: nenhuma alternativa reproduz exatamente o calendário dos 12 meses (tríplice viral + pneumocócica reforço + meningocócica reforço); a oficial (E) acerta apenas a tríplice viral.",
    "tip": "12 meses: tríplice viral + pneumo reforço + meningo reforço; 15 meses: DTP, VIP/VOP, hepatite A, tetra viral.",
    "reference": "Ministério da Saúde — Calendário Nacional de Vacinação, 2024/2025.",
    "tags": [
      "calendário vacinal",
      "tríplice viral",
      "imunização",
      "PNI"
    ]
  },
  {
    "id": "iamspe2026-77",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "Menina de 2 anos e 2 meses vem sendo acompanhada desde o primeiro ano de vida com medidas deitadas. Na consulta atual, a equipe decide iniciar a aferição em pé e calcular a velocidade no período. Qual é a conduta técnica correta para evitar erro sistemático na curva e na velocidade anual?",
    "options": [
      "Manter somente a medida em pé e comparar diretamente com a medida deitada anterior.",
      "Acrescentar 1,0 cm ao valor em pé e usar esse número na curva de forma definitiva.",
      "Realizar as duas aferições (deitada e em pé) na transição, aplicar o ajuste de 0,7 cm entre posições e comparar a velocidade usando o mesmo método nas medidas consecutivas.",
      "Priorizar estimar a velocidade pelo IMC e dispensar ajustes de posição.",
      "Repetir a medida apenas se a diferença ultrapassar 1,0 cm entre as aferições."
    ],
    "correctAnswer": 2,
    "explanation": "Ao passar da medida deitada (comprimento) para a em pé (estatura), por volta dos 2 anos, a estatura em pé é cerca de 0,7 cm menor. Para evitar erro na curva e na velocidade, faz-se as duas medidas na transição, aplica-se o ajuste de 0,7 cm e compara-se a velocidade usando sempre o mesmo método.",
    "commentary": "Comparar diretamente em pé com deitada (A): cria falsa desaceleração.\n\nSomar 1,0 cm (B): o ajuste da OMS é 0,7 cm.\n\nVelocidade pelo IMC (D): o IMC não mede crescimento linear.\n\nRepetir só se > 1 cm (E): não corrige o erro sistemático.",
    "tip": "< 2 anos: deitado; ≥ 2 anos: em pé; diferença ≈ 0,7 cm.",
    "reference": "OMS — WHO Child Growth Standards, 2006. Ministério da Saúde — Caderneta da Criança.",
    "tags": [
      "crescimento",
      "antropometria",
      "velocidade de crescimento",
      "puericultura"
    ]
  },
  {
    "id": "iamspe2026-78",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "Menino de 7 anos, previamente no P50 de altura, apresenta queda progressiva para P10 em 18 meses, sem doença crônica aparente. Pais medem 176 cm (pai) e 165 cm (mãe). Estabelecer a interpretação correta do achado e a conduta inicial recomendada na atenção primária:",
    "options": [
      "Considerar normalidade por estar ainda entre P2,5 e P97,5 e adiar reavaliação por 12 meses.",
      "Solicitar painéis hormonais amplos de rotina e desconsiderar a curva.",
      "Classificar baixa estatura de imediato e encaminhar sem análise da altura-alvo.",
      "Registrar medidas em gráfico apropriado, avaliar velocidade de crescimento e canal familiar, e investigar a queda de percentil antes de o paciente sair da faixa de normalidade.",
      "Utilizar apenas um ponto atual na curva para definir o diagnóstico final."
    ],
    "correctAnswer": 3,
    "explanation": "Queda do P50 para o P10 em 18 meses é cruzamento de canais de crescimento, sinal de alerta mesmo dentro da faixa normal. A altura-alvo (pai 176 e mãe 165 → ~177 cm) está próxima do P50. Deve-se registrar no gráfico, calcular velocidade de crescimento, comparar com o canal familiar e investigar a causa da desaceleração.",
    "commentary": "Considerar normal e adiar (A): desaceleração exige investigação.\n\nPainéis hormonais amplos sem curva (B): a curva é o principal instrumento.\n\nClassificar baixa estatura de imediato (C): ainda não está abaixo do P3, e a altura-alvo deve ser considerada.\n\nUm único ponto (E): a velocidade exige pelo menos dois pontos no tempo.",
    "tip": "Cruzar dois canais de percentil = investigar, mesmo dentro da normalidade.",
    "reference": "Sociedade Brasileira de Pediatria — Avaliação do crescimento, 2021. SBEM — Baixa estatura.",
    "tags": [
      "crescimento",
      "baixa estatura",
      "velocidade de crescimento",
      "puericultura"
    ]
  },
  {
    "id": "iamspe2026-79",
    "topography": "11",
    "topic": "Anemia ferropriva",
    "module": "Pediatria",
    "text": "Um recém-nascido prematuro com peso de 950 gramas ao nascer encontra-se em acompanhamento ambulatorial. A mãe questiona sobre a necessidade de suplementação de ferro para prevenção de anemia ferropriva. Considerando as recomendações do Consenso sobre Anemia Ferropriva da Sociedade Brasileira de Pediatria, determine a dose profilática de ferro elementar indicada para esse paciente.",
    "options": [
      "1 mg de ferro elementar/kg/dia iniciando aos 6 meses de vida até o 24º mês.",
      "2 mg de ferro elementar/kg/dia iniciando com 30 dias de vida durante um ano, após 1 mg/kg/dia mais um ano.",
      "3 mg de ferro elementar/kg/dia iniciando com 30 dias de vida durante um ano, após 1 mg/kg/dia mais um ano.",
      "4 mg de ferro elementar/kg/dia iniciando com 30 dias de vida durante um ano, após 1 mg/kg/dia mais um ano.",
      "Avaliar individualmente pois pode não necessitar de suplementação se recebeu concentrado de hemácias maior que 100 mL."
    ],
    "correctAnswer": 3,
    "explanation": "Pelo Consenso da SBP sobre anemia ferropriva (2021), prematuros com peso < 1.000 g recebem 4 mg/kg/dia de ferro elementar a partir de 30 dias de vida durante um ano, depois 1 mg/kg/dia por mais um ano.",
    "commentary": "1 mg/kg a partir de 6 meses (A): esquema de RN a termo de peso adequado sem fatores de risco (início aos 3 meses na SBP).\n\n2 mg/kg (B): prematuros de 1.500 a 2.500 g.\n\n3 mg/kg (C): prematuros de 1.000 a 1.500 g.\n\nDispensar após transfusão (E): a transfusão não dispensa a profilaxia.",
    "tip": "Ferro profilático no prematuro: 2.500–1.500 g = 2 mg/kg; 1.500–1.000 g = 3 mg/kg; < 1.000 g = 4 mg/kg.",
    "reference": "Sociedade Brasileira de Pediatria — Consenso sobre anemia ferropriva, 2021.",
    "tags": [
      "anemia ferropriva",
      "prematuridade",
      "suplementação de ferro",
      "pediatria"
    ]
  },
  {
    "id": "iamspe2026-80",
    "topography": "11",
    "topic": "Anemia ferropriva",
    "module": "Pediatria",
    "text": "Uma lactente de 18 meses em tratamento para anemia ferropriva recebe suplementação de ferro oral há 35 dias na dose de 4 mg/kg/dia. A mãe retorna à consulta para reavaliação laboratorial conforme orientação médica. Identifique o parâmetro que deve demonstrar resposta terapêutica adequada ao tratamento instituído:",
    "options": [
      "Redução da hemoglobina em pelo menos 0,5 g/dL indicando redistribuição do ferro nos tecidos hematopoiéticos.",
      "Aumento da hemoglobina em pelo menos 1,0 g/dL e elevação dos níveis de reticulócitos demonstrando resposta eritropoiética.",
      "Normalização completa da ferritina sérica com manutenção dos níveis de hemoglobina inalterados após 30 dias.",
      "Diminuição dos reticulócitos com estabilização do volume corpuscular médio sem alteração significativa da hemoglobina.",
      "Saturação da transferrina reduzida acompanhada de aumento discreto do ferro sérico sem modificação do hemograma"
    ],
    "correctAnswer": 1,
    "explanation": "A resposta ao ferro oral aparece com reticulocitose em 5–10 dias e aumento da hemoglobina de pelo menos 1 g/dL em cerca de 30 dias. A ferritina normaliza mais tarde, por isso o tratamento continua por 2–3 meses após corrigir a hemoglobina.",
    "commentary": "Queda da hemoglobina (A): indicaria falha ou perda.\n\nFerritina normal com Hb inalterada (C): a ferritina sobe depois da hemoglobina.\n\nQueda dos reticulócitos (D): indica falha de resposta.\n\nSaturação reduzida sem mudança no hemograma (E): não demonstra resposta.",
    "tip": "Ferro oral: reticulócitos sobem em 1 semana; Hb +1 g/dL em 1 mês.",
    "reference": "Sociedade Brasileira de Pediatria — Consenso sobre anemia ferropriva, 2021.",
    "tags": [
      "anemia ferropriva",
      "ferro oral",
      "reticulócitos",
      "resposta terapêutica"
    ]
  },
  {
    "id": "iamspe2026-81",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Um Médico de Saúde da Família, atuando em uma área rural, identifica vários casos de infecções cutâneas por Staphylococcus e, simultaneamente, é notificado pela equipe do Núcleo de Apoio à Saúde da Família (NASF) sobre um surto de mastite no gado leiteiro da região. Ao correlacionar os casos, ele levanta a hipótese de uma zoonose. Com base na classificação das zoonoses, identifique o tipo de transmissão que ocorre quando a doença circula de maneira igualmente distribuída entre humanos e outros animais.",
    "options": [
      "Antropozoonose.",
      "Zooantropozoonose.",
      "Metazoonose.",
      "Saprozoonose.",
      "Anfixenose."
    ],
    "correctAnswer": 4,
    "explanation": "Anfixenose é a zoonose que circula igualmente entre humanos e animais, ambos funcionando como hospedeiros, como as infecções estafilocócicas (ex.: Staphylococcus aureus em pessoas e na mastite bovina).",
    "commentary": "Antropozoonose (A): doença primariamente de animais que eventualmente atinge humanos (raiva).\n\nZooantropozoonose (B): doença primariamente humana que atinge animais (tuberculose humana em bovinos).\n\nMetazoonose (C): exige hospedeiro invertebrado (vetor) no ciclo.\n\nSaprozoonose (D): depende de reservatório inanimado (solo, matéria orgânica).",
    "tip": "Anfixenose = \"mão dupla\" equilibrada entre humanos e animais.",
    "reference": "OMS/FAO — Classificação das zoonoses. Rouquayrol — Epidemiologia & Saúde, 8ª ed.",
    "tags": [
      "zoonoses",
      "anfixenose",
      "saúde única",
      "vigilância em saúde"
    ]
  },
  {
    "id": "iamspe2026-82",
    "topography": "15",
    "module": "Saúde Coletiva",
    "text": "Um Médico de Saúde da Família discute com sua equipe a alta prevalência de resistência antimicrobiana em infecções comunitárias na sua área de abrangência. Ele propõe uma abordagem baseada no conceito de Saúde Única (One Health) para compreender o problema. Indique o fator que, segundo essa abordagem, é um pilar do problema global da resistência antimicrobiana:",
    "options": [
      "A interação gênica restrita às microbiotas intraespecíficas, impedindo a troca de genes entre espécies.",
      "O uso massivo de antimicrobianos limitado ao tratamento de infecções exclusivamente no homem.",
      "A falta de estudos integrados que considerem simultaneamente a interação da tríade humanos, animais e ecossistemas.",
      "A diminuição da mobilidade humana global, que tem isolado os genes de resistência em nichos específicos.",
      "A erradicação de doenças infecciosas emergentes, que aumentou a pressão seletiva sobre bactérias comensais."
    ],
    "correctAnswer": 2,
    "explanation": "Pela abordagem Saúde Única, a resistência antimicrobiana é um problema que envolve humanos, animais e ambiente: uso de antimicrobianos na produção animal, contaminação ambiental e trânsito de genes entre espécies. A falta de estudos e ações integrados nessa tríade é um pilar do problema.",
    "commentary": "Interação gênica restrita (A): os genes de resistência circulam entre espécies (transferência horizontal).\n\nUso limitado ao homem (B): o uso em animais é enorme.\n\nMenor mobilidade humana (D): a mobilidade global dissemina resistência.\n\nErradicação de doenças emergentes (E): não faz sentido como causa.",
    "tip": "Saúde Única: humanos + animais + ambiente, de forma integrada.",
    "reference": "OMS — Global Action Plan on Antimicrobial Resistance, 2015. Quadripartite One Health Joint Plan of Action, 2022.",
    "tags": [
      "saúde única",
      "resistência antimicrobiana",
      "one health",
      "saúde coletiva"
    ]
  },
  {
    "id": "iamspe2026-83",
    "topography": "15",
    "module": "Saúde Coletiva",
    "text": "Um médico epidemiologista, ao analisar a emergência da COVID-19 (SARS-CoV2) e surtos anteriores como Ebola (2013) e H1N1 (2009), reconhece a necessidade de uma abordagem interdisciplinar. Ele busca fundamentar suas recomendações de vigilância nos \"Princípios de Manhattan\", que estruturam as bases da Saúde Única. Determine qual dos princípios abaixo é uma das diretrizes fundamentais estabelecidas nesse documento:",
    "options": [
      "Restringir o abate em massa de animais silvestres somente a casos em que haja consenso científico internacional de ameaça significativa.",
      "Priorizar os programas de saúde humana, que devem operar de forma independente dos esforços de conservação ambiental.",
      "Focar a vigilância em animais domésticos (produção e companhia), pois representam a principal interface de transmissão.",
      "Reduzir o investimento na infraestrutura global de saúde animal para direcionar recursos à saúde humana em pandemias.",
      "Incentivar o comércio de carne de caça como alternativa proteica, desde que regulamentado por agências locais."
    ],
    "correctAnswer": 0,
    "explanation": "Os Princípios de Manhattan (2004), base do conceito \"Um Mundo, Uma Saúde\", incluem evitar o abate em massa de animais silvestres como medida de controle, reservando-o para quando houver consenso científico de ameaça significativa.",
    "commentary": "Saúde humana independente da conservação (B): o princípio central é integrar saúde humana, animal e ambiental.\n\nVigilância só em domésticos (C): os princípios valorizam a fauna silvestre.\n\nReduzir investimento em saúde animal (D): defendem aumentar.\n\nIncentivar comércio de carne de caça (E): defendem reduzir/regular o comércio de vida silvestre.",
    "tip": "Manhattan 2004 → \"One World, One Health\".",
    "reference": "Wildlife Conservation Society — The Manhattan Principles on \"One World, One Health\", 2004.",
    "tags": [
      "saúde única",
      "princípios de Manhattan",
      "zoonoses",
      "saúde coletiva"
    ]
  },
  {
    "id": "iamspe2026-84",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Durante a investigação de um surto de Leishmaniose Visceral em uma área periurbana, um médico de saúde da família e um médico veterinário do NASF debatem o ciclo da doença. Eles observam a presença de hospedeiros vertebrados (humanos e cães) e do vetor invertebrado (o flebotomíneo). Indique a classificação correta da zoonose baseada no ciclo de manutenção do agente:",
    "options": [
      "Zoonose direta.",
      "Ciclozoonose.",
      "Saprozoonose.",
      "Metazoonose.",
      "Anfixenose."
    ],
    "correctAnswer": 3,
    "explanation": "Metazoonose é a zoonose cujo ciclo exige hospedeiros vertebrados e um invertebrado (vetor), no qual o agente se multiplica ou se desenvolve. Na leishmaniose visceral: cão e homem (vertebrados) e flebotomíneo (vetor).",
    "commentary": "Zoonose direta (A): transmitida sem vetor (raiva).\n\nCiclozoonose (B): exige mais de uma espécie de vertebrado, sem invertebrado (teníase/cisticercose).\n\nSaprozoonose (C): depende de reservatório inanimado.\n\nAnfixenose (E): circula igualmente entre humanos e animais.",
    "tip": "Vetor invertebrado no ciclo = metazoonose.",
    "reference": "OMS/FAO — Classificação das zoonoses. Rouquayrol — Epidemiologia & Saúde, 8ª ed.",
    "tags": [
      "zoonoses",
      "metazoonose",
      "leishmaniose visceral",
      "vigilância em saúde"
    ]
  },
  {
    "id": "iamspe2026-85",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Um gestor de saúde, ao revisar os fundamentos do Sistema Único de Saúde (SUS), analisa a diferença conceitual entre Saúde Pública e Saúde Coletiva, visto que a segunda inspirou a Reforma Sanitária brasileira. Determine a distinção epistemológica fundamental entre os dois movimentos.",
    "options": [
      "A Saúde Pública foca na medicina preventiva e na visão biopsicossocial, enquanto a Saúde Coletiva se atém às campanhas sanitárias.",
      "A Saúde Coletiva está institucionalizada nos serviços triviais do SUS, enquanto a Saúde Pública permanece como alternativa contra o biologismo.",
      "A Saúde Pública, originada na França, foca na medicina social, enquanto a Saúde Coletiva, originada na Inglaterra, foca no saneamento ambiental.",
      "A Saúde Pública tem a doença e a morte como ponto de partida, enquanto a Saúde Coletiva propõe o estudo da saúde e da vida.",
      "A Saúde Coletiva é uma operacionalização do preventivismo acadêmico, enquanto a Saúde Pública é um movimento subversivo do preventivismo."
    ],
    "correctAnswer": 3,
    "explanation": "A Saúde Pública tradicional parte da doença e da morte (controle de agravos, campanhas sanitárias), enquanto a Saúde Coletiva, movimento latino-americano que inspirou a Reforma Sanitária, propõe estudar a saúde, a vida e sua determinação social, integrando ciências sociais, epidemiologia e planejamento.",
    "commentary": "Pública biopsicossocial e Coletiva campanhista (A): inverte os papéis.\n\nColetiva nos serviços triviais (B): descrição sem sentido.\n\nOrigem França/Inglaterra (C): a Saúde Coletiva é brasileira/latino-americana.\n\nColetiva como operacionalização do preventivismo (E): a Saúde Coletiva surge como crítica ao preventivismo.",
    "tip": "Saúde Coletiva: brasileira, crítica, determinação social, base da Reforma Sanitária.",
    "reference": "Paim JS, Almeida Filho N. Saúde Coletiva: Teoria e Prática, 2014.",
    "tags": [
      "saúde coletiva",
      "saúde pública",
      "reforma sanitária",
      "SUS"
    ]
  },
  {
    "id": "iamspe2026-86",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Um médico epidemiologista investiga a emergência de zoonoses em uma região que sofreu rápida urbanização e desmatamento. A análise busca identificar os fatores que facilitam o \"salto\" de patógenos entre espécies, baseando-se no conceito de Saúde Única. Indique os fatores que alteram a dinâmica dos vetores e o contato com reservatórios animais, favorecendo a emergência de zoonoses:",
    "options": [
      "A implementação de programas de saúde pública veterinária e a melhoria da nutrição e higiene global.",
      "A redução da movimentação de pessoas e produtos agropecuários entre continentes.",
      "O crescimento das populações humanas e animais, a modificação dos ecossistemas e as alterações climáticas.",
      "A transição da medicina comparada para a medicina preventiva como foco principal das agências de saúde.",
      "A restrição do uso de antimicrobianos na produção animal e o aumento da biodiversidade local."
    ],
    "correctAnswer": 2,
    "explanation": "A emergência de zoonoses é favorecida pelo crescimento populacional humano e animal, modificação de ecossistemas (desmatamento, urbanização, expansão agropecuária) e mudanças climáticas, que aproximam pessoas de reservatórios e alteram a distribuição dos vetores.",
    "commentary": "Programas veterinários e melhor higiene (A): são fatores de proteção.\n\nRedução da movimentação (B): o aumento do trânsito é que facilita a emergência.\n\nTransição da medicina comparada (D): não altera a dinâmica dos vetores.\n\nRestrição de antimicrobianos e aumento da biodiversidade (E): são fatores de proteção.",
    "tip": "Desmatamento + urbanização + clima = mais zoonoses emergentes.",
    "reference": "OMS — One Health. Jones KE et al. Global trends in emerging infectious diseases. Nature, 2008.",
    "tags": [
      "zoonoses emergentes",
      "saúde única",
      "mudanças climáticas",
      "saúde coletiva"
    ]
  },
  {
    "id": "iamspe2026-87",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Um paciente de 45 anos retorna à consulta com queixas de insônia e ansiedade, refratárias ao tratamento inicial. Durante a anamnese, ele relata intenso estresse relacionado ao \"peso\" de ser o único cuidador de seus pais idosos e, ao mesmo tempo, ter que lidar com a \"distância\" de seus filhos adolescentes. O médico de família decide avaliar a estrutura e as relações familiares. Indique o instrumento de abordagem familiar mais adequado para visualizar a estrutura familiar, as relações entre os membros e os padrões de adoecimento ao longo das gerações:",
    "options": [
      "O Diagnóstico de Demanda.",
      "O ECOMAPA.",
      "O Genograma.",
      "A Escala de Coelho.",
      "A Estimativa Rápida Participativa."
    ],
    "correctAnswer": 2,
    "explanation": "O genograma representa graficamente a estrutura familiar de pelo menos três gerações, as relações entre os membros (próximas, conflituosas, distantes) e padrões de doença repetidos. É o instrumento ideal para o caso, que envolve sobrecarga com os pais idosos e distanciamento dos filhos.",
    "commentary": "Diagnóstico de demanda (A): não é ferramenta de abordagem familiar estruturada.\n\nEcomapa (B): mostra as relações da família com o meio externo (rede de apoio, instituições).\n\nEscala de Coelho (D): classifica o risco familiar a partir da ficha A, para planejar visitas.\n\nEstimativa rápida participativa (E): é diagnóstico comunitário.",
    "tip": "Genograma = dentro da família (gerações e relações); ecomapa = família e mundo externo.",
    "reference": "Gusso G, Lopes JMC — Tratado de Medicina de Família e Comunidade, 2ª ed. — Ferramentas de abordagem familiar.",
    "tags": [
      "genograma",
      "abordagem familiar",
      "medicina de família e comunidade",
      "ferramentas de avaliação familiar"
    ]
  },
  {
    "id": "iamspe2026-88",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Saúde Coletiva",
    "text": "Um paciente do sexo masculino, 52 anos, assintomático e sem histórico familiar relevante, procura a Unidade de Saúde da Família solicitando \"todos os exames de check-up\", incluindo a dosagem do PSA, pois está preocupado com câncer de próstata. O médico de família explica os potenciais benefícios e malefícios do rastreamento. Determine a competência clínica que envolve a análise crítica deste pedido, visando evitar intervenções desnecessárias:",
    "options": [
      "Dominar a abordagem preventiva de fatores de risco cardiovasculares, como tabagismo e obesidade.",
      "Analisar o fenômeno do sobrediagnóstico e sobretratamento que ocorre com o processo de rastreamento.",
      "Dominar a realização da anamnese e exame físico focados nos problemas musculoesqueléticos mais frequentes.",
      "Coordenar a busca ativa de contactantes e realizar bloqueios em casos de surtos ou endemias.",
      "Dominar os fluxos da vigilância epidemiológica de doenças infecciosas."
    ],
    "correctAnswer": 1,
    "explanation": "Diante do pedido de \"check-up\" e PSA, a competência central é analisar criticamente o rastreamento, reconhecendo o sobrediagnóstico (detectar doenças que nunca causariam dano) e o sobretratamento — base da prevenção quaternária e da decisão compartilhada.",
    "commentary": "Fatores de risco cardiovascular (A): importante, mas não responde ao dilema do PSA.\n\nAnamnese musculoesquelética (C): não tem relação.\n\nBusca de contactantes (D): vigilância de doenças transmissíveis.\n\nFluxos de vigilância (E): não se aplica.",
    "tip": "Prevenção quaternária: proteger o paciente de intervenções desnecessárias.",
    "reference": "INCA — Rastreamento do câncer de próstata, nota técnica, 2023. Gusso G, Lopes JMC — Tratado de MFC.",
    "tags": [
      "sobrediagnóstico",
      "prevenção quaternária",
      "rastreamento",
      "PSA"
    ]
  },
  {
    "id": "iamspe2026-89",
    "topography": "11",
    "topic": "Calendário vacinal",
    "module": "Pediatria",
    "text": "O Programa Nacional de Imunizações (PNI), criado em 1973, representa uma das políticas públicas de saúde mais bem-sucedidas do Brasil, sendo responsável pela erradicação e controle de diversas doenças imunopreveníveis. O calendário vacinal estabelecido pelo Ministério da Saúde define os imunobiológicos que devem ser administrados em cada faixa etária, garantindo proteção adequada desde os primeiros dias de vida. A vacinação precoce é fundamental para proteger o recém-nascido contra doenças graves, considerando a imaturidade do sistema imunológico nessa fase. De acordo com o calendário vacinal do PNI vigente, as vacinas que a criança deverá receber no primeiro mês de vida (ao nascer) são:",
    "options": [
      "BCG e Hepatite B.",
      "Hepatite B e VIP.",
      "BCG, Hepatite B e Rotavírus.",
      "Hepatite A, BCG e Tríplice viral.",
      "Pneumocócica 10 e BCG."
    ],
    "correctAnswer": 0,
    "explanation": "Ao nascer, o Calendário Nacional prevê BCG (dose única) e hepatite B (primeira dose, idealmente nas primeiras 12–24 horas).",
    "commentary": "Hepatite B e VIP (B): a VIP começa aos 2 meses.\n\nRotavírus (C): começa aos 2 meses.\n\nHepatite A e tríplice viral (D): a partir de 12–15 meses.\n\nPneumocócica (E): começa aos 2 meses.",
    "tip": "Ao nascer: BCG + hepatite B (nas primeiras 12 h).",
    "reference": "Ministério da Saúde — Calendário Nacional de Vacinação, 2024/2025.",
    "tags": [
      "calendário vacinal",
      "BCG",
      "hepatite B",
      "recém-nascido"
    ]
  },
  {
    "id": "iamspe2026-90",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "A Lei n.º 8.080/90 dispõe sobre as condições para a promoção, proteção e recuperação da saúde, a organização e o funcionamento dos serviços correspondentes e dá outras providências. Com base no Art. 7º, que traz os princípios do Sistema Único de Saúde – SUS, o uso da epidemiologia (inciso VII), como princípio do sistema, é indicado para:",
    "options": [
      "regionalização e hierarquização da rede de serviços de saúde.",
      "organização dos serviços públicos de modo a evitar duplicidade de meios para fins idênticos.",
      "conjugação dos recursos financeiros, tecnológicos, materiais e humanos da União, dos Estados, do Distrito Federal e dos Municípios na prestação de serviços de assistência à saúde da população.",
      "divulgação de informações quanto ao potencial dos serviços de saúde e a sua utilização pelo usuário.",
      "o estabelecimento de prioridades, a alocação de recursos e a orientação programática"
    ],
    "correctAnswer": 4,
    "explanation": "O Art. 7º, inciso VII, da Lei 8.080/90 estabelece a \"utilização da epidemiologia para o estabelecimento de prioridades, a alocação de recursos e a orientação programática\".",
    "commentary": "Regionalização e hierarquização (A): é a alínea b do inciso IX (descentralização político-administrativa).\n\nEvitar duplicidade de meios (B): inciso XIII.\n\nConjugação de recursos (C): inciso XI.\n\nDivulgação de informações (D): inciso VI.",
    "tip": "Epidemiologia na Lei 8.080: prioridades, recursos e orientação programática.",
    "reference": "Brasil. Lei nº 8.080, de 19 de setembro de 1990, Art. 7º.",
    "tags": [
      "lei 8.080",
      "princípios do SUS",
      "epidemiologia",
      "legislação do SUS"
    ]
  },
  {
    "id": "iamspe2026-91",
    "topography": "13",
    "topic": "Esquizofrenia",
    "module": "Clínica Médica",
    "text": "Um paciente apresenta-se ao ambulatório com relato de estar recebendo mensagens codificadas através da televisão e do rádio, que o orientam sobre conspirações contra sua vida. Refere que essas mensagens são exclusivamente direcionadas a ele, sendo capaz de descodificá-las apenas através de sua inteligência especial. O paciente mantém crítica relativa à natureza da vivência, reconhecendo que outras pessoas não conseguem captar tais mensagens. Identifique o fenômeno psicopatológico que melhor caracteriza essa apresentação clínica:",
    "options": [
      "Prosopagnosia, no qual o reconhecimento de faces humanas está prejudicado ou abolido e há incapacidade de reconhecer membros específicos de determinada classe semântica.",
      "Delírio sistematizado de perseguição com conteúdo místico-religioso, no qual o paciente apresenta estrutura lógica complexa mas sem nenhuma crítica sobre a vivência delirante.",
      "Pseudoalucinação ou alucinose, caracterizada pela percepção do paciente da experiência alucinatória como estranha a sua pessoa, o sujeito é adequadamente crítico, reconhecendo seu caráter patológico.",
      "Amnésia dissociativa, ou psicogênica, há perda de elementos mnêmicos seletivos. O indivíduo esquece, por exemplo, uma fase ou um evento de sua vida, mas consegue lembrar de tudo que ocorreu “ao seu redor”.",
      "Alucinação extracampina multimodal combinada com delírio não sistematizado, mantendo ausência completa de crítica e integração das vivências psicopatológicas."
    ],
    "correctAnswer": 2,
    "explanation": "O gabarito considerou pseudoalucinação, por haver crítica parcial do paciente, que reconhece que outros não captam as mensagens. Na pseudoalucinação, a experiência é vivida no espaço interno (subjetivo), sem a nitidez sensorial de uma percepção real, e pode haver algum grau de crítica.",
    "commentary": "Prosopagnosia (A): incapacidade de reconhecer rostos, sem relação.\n\nDelírio sistematizado sem crítica (B): o enunciado afirma crítica relativa.\n\nAmnésia dissociativa (D): perda seletiva de memória, sem relação.\n\nAlucinação extracampina com ausência de crítica (E): contraria a crítica descrita.",
    "alert": "O conteúdo descrito (mensagens dirigidas a ele pela TV e rádio, decodificadas por inteligência especial) é mais típico de delírio de referência/interpretação; a alternativa oficial (C) apoia-se apenas na crítica parcial relatada.",
    "tip": "Pseudoalucinação: vivida \"dentro da cabeça\", menos nítida, às vezes com crítica.",
    "reference": "Dalgalarrondo P. Psicopatologia e Semiologia dos Transtornos Mentais, 3ª ed.",
    "tags": [
      "psicopatologia",
      "pseudoalucinação",
      "delírio",
      "esquizofrenia"
    ]
  },
  {
    "id": "iamspe2026-92",
    "topography": "13",
    "topic": "Esquizofrenia",
    "module": "Clínica Médica",
    "text": "Uma mulher de 42 anos, em surto agudo de esquizofrenia, relata transformação profunda de sua vivência temporal. Descreve que o tempo parece encolhido, não passa normalmente, e que experimenta fragmentação completa de sua percepção do fluxo temporal junto com vivências de estranhamento radical do tempo passado e futuro. Refere ainda perda de controle sobre sua percepção temporal, como se alguém externo controlasse o passar do tempo. Analise o mecanismo fisiopatológico subjacente a essa alteração da vivência temporal.",
    "options": [
      "Alteração da vivência do tempo característica de depressão grave, na qual a lentificação enorme das atividades acompanha compressão temporal subjetiva.",
      "Desarticulação e quebra do aspecto natural pré-reflexivo que caracteriza a vivência normal do tempo, marcada por fragmentação da percepção do fluir temporal e vivências anormais relacionadas a delírios.",
      "Transtorno do tempo vinculado ao transtorno obsessivo-compulsivo, no qual há bloqueio ritualístico das atividades gerando falsa percepção de fluxo temporal anormal.",
      "Aceleração extrema da velocidade temporal subjetiva com impressão de que o tempo passa rapidamente demais, típica de estados maníacos franco.",
      "Alteração de cenestesia e percepção de movimento corporal que interfere secundariamente na vivência do fluxo temporal de forma independente."
    ],
    "correctAnswer": 1,
    "explanation": "Na esquizofrenia, a vivência do tempo perde seu caráter natural e pré-reflexivo: há fragmentação do fluxo temporal, estranhamento do passado e do futuro e vivências de controle externo, ligadas às experiências delirantes.",
    "commentary": "Depressão grave (A): o tempo parece lento, arrastado, sem fragmentação nem controle externo.\n\nTOC (C): não produz essa alteração.\n\nMania (D): o tempo parece passar rápido, sem estranhamento radical.\n\nCenestesia (E): alteração da percepção corporal, não do tempo.",
    "tip": "Tempo arrastado = depressão; acelerado = mania; fragmentado e estranho = esquizofrenia.",
    "reference": "Dalgalarrondo P. Psicopatologia e Semiologia dos Transtornos Mentais, 3ª ed. — Vivência do tempo.",
    "tags": [
      "psicopatologia",
      "esquizofrenia",
      "vivência do tempo",
      "fenomenologia"
    ]
  },
  {
    "id": "iamspe2026-93",
    "topography": "13",
    "topic": "Transtornos de ansiedade",
    "module": "Clínica Médica",
    "text": "Um paciente com diagnóstico estabelecido de fobia específica apresenta medo intenso desencadeado pela exposição a seringas ou agulhas. Reconhece plenamente o caráter irracional e desproporcional de seu medo, porém apresenta comportamento de evitação persistente. Identifique a característica fundamental que diferencia esta fobia específica de outras manifestações psicopatológicas de medo:",
    "options": [
      "Medo intenso, persistente e irracional desproporcionado ao perigo objetivo, com reconhecimento da irracionalidade e comportamento de evitação estruturado.",
      "Medo racional e fundamentado em ameaça concreta, sem componente de evitação ou prejuízo funcional importante.",
      "Medo generalizado em múltiplas situações causando sintomas ansiosos constantes durante meses sem circunscrição a objetos específicos.",
      "Medo episódico sem padrão definido, ocorrendo exclusivamente durante crises de pânico com amnésia dos episódios.",
      "Medo social vinculado a situações de exposição interpessoal, com foco em avaliação negativa de terceiros."
    ],
    "correctAnswer": 0,
    "explanation": "A fobia específica é um medo intenso e persistente, desproporcional ao perigo real, circunscrito a um objeto ou situação (agulhas), com reconhecimento da irracionalidade e evitação estruturada que causa sofrimento ou prejuízo.",
    "commentary": "Medo racional sem evitação (B): é medo normal.\n\nMedo generalizado (C): transtorno de ansiedade generalizada.\n\nMedo só nas crises de pânico (D): descreve pânico, e não há amnésia.\n\nMedo de avaliação negativa (E): fobia social.",
    "tip": "Fobia de sangue-injeção: resposta vasovagal (desmaio), diferente das outras fobias.",
    "reference": "DSM-5-TR. Dalgalarrondo P. Psicopatologia e Semiologia dos Transtornos Mentais, 3ª ed.",
    "tags": [
      "fobia específica",
      "transtornos de ansiedade",
      "evitação",
      "psiquiatria"
    ]
  },
  {
    "id": "iamspe2026-94",
    "topography": "13",
    "module": "Clínica Médica",
    "text": "Um homem de 35 anos, diagnosticado com transtorno dissociativo de identidade, apresenta dois estados distintos de personalidade recorrentes que controlam alternadamente sua consciência e comportamento. Refere amnésia durante transições entre os estados. Analise o mecanismo psicopatológico central que caracteriza este transtorno:",
    "options": [
      "Fragmentação da memória anterógrada vinculada a evento traumático único autolimitado sem ruptura de identidade.",
      "Ruptura da identidade com presença de dois ou mais estados de personalidade distintos assumindo controle da consciência com descontinuidade do senso de si mesmo.",
      "Perda de memória retrograda seletiva relacionada a conteúdo psicologicamente inaceitável sem alteração da identidade pessoal.",
      "Dissociação transitória induzida por estresse agudo com recuperação completa da identidade após cessação do agente estressor.",
      "Despersonalização primária com estranhamento em relação ao próprio self, mantendo continuidade da identidade pessoal e estrutura de personalidade."
    ],
    "correctAnswer": 1,
    "explanation": "No transtorno dissociativo de identidade há ruptura da identidade, com dois ou mais estados de personalidade distintos que assumem alternadamente o controle, descontinuidade do senso de si e lacunas de memória (amnésia) entre os estados.",
    "commentary": "Memória anterógrada sem ruptura de identidade (A): não descreve o TDI.\n\nAmnésia retrógrada seletiva sem alteração de identidade (C): descreve amnésia dissociativa.\n\nDissociação transitória por estresse (D): reação aguda ao estresse.\n\nDespersonalização com identidade preservada (E): transtorno de despersonalização/desrealização.",
    "tip": "TDI: múltiplas identidades + amnésia entre elas.",
    "reference": "DSM-5-TR — Transtornos dissociativos.",
    "tags": [
      "transtorno dissociativo de identidade",
      "dissociação",
      "amnésia",
      "psiquiatria"
    ]
  },
  {
    "id": "iamspe2026-95",
    "topography": "13",
    "topic": "Esquizofrenia",
    "module": "Clínica Médica",
    "text": "Um paciente com esquizofrenia em fase crônica apresenta progressivo isolamento social, ausência de iniciativa para realizar atividades, incapacidade de sentir prazer em atividades que antes o gratificavam e fala cada vez mais reduzida e monótona. Identifique o conjunto de sintomas negativos que caracteriza este padrão de apresentação clínica crônica:",
    "options": [
      "Abulia, alogia, anedonia e embotamento afetivo com retração social e empobrecimento global da vida psíquica, cognitiva e social do indivíduo.",
      "Apatia isolada sem comprometimento das funções linguísticas e mantendo capacidade de sentir prazer com atividades específicas do ambiente.",
      "Sintomas positivos residuais com alucinações auditivas persistentes que explicam secundariamente o isolamento social observado.",
      "Ausência de crítica com recusa absoluta de todas as formas de interação sem prejuízo da fluência verbal e produção de linguagem.",
      "Hipomodulação afetiva restrita apenas à esfera emocional sem atingir aspectos volitivos ou da linguagem."
    ],
    "correctAnswer": 0,
    "explanation": "Os sintomas negativos da esquizofrenia são abulia (falta de vontade e iniciativa), alogia (pobreza do discurso), anedonia (perda do prazer), embotamento afetivo e retração social, com empobrecimento global da vida psíquica — o quadro descrito.",
    "commentary": "Apatia isolada com prazer preservado (B): contradiz a anedonia descrita.\n\nSintomas positivos residuais (C): o quadro é de déficit, não de alucinações.\n\nRecusa de interação com fala preservada (D): a fala está reduzida.\n\nHipomodulação restrita (E): há comprometimento volitivo e da linguagem.",
    "tip": "Sintomas negativos: os \"5 A\" — afeto embotado, alogia, abulia, anedonia, associabilidade.",
    "reference": "DSM-5-TR. Dalgalarrondo P. Psicopatologia e Semiologia dos Transtornos Mentais, 3ª ed.",
    "tags": [
      "esquizofrenia",
      "sintomas negativos",
      "anedonia",
      "psiquiatria"
    ]
  },
  {
    "id": "iamspe2026-96",
    "topography": "14",
    "topic": "Crise hipertensiva",
    "module": "Clínica Médica",
    "text": "Paciente de 58 anos, hipertenso há 15 anos em uso irregular de enalapril, comparece ao pronto-socorro referindo cefaleia intensa de início há 2 horas. À admissão, apresenta PA de 210/130 mmHg em ambos os membros superiores, confirmada após três aferições. Ao exame físico, encontra-se consciente, orientado, sem déficits neurológicos focais, ausculta cardiopulmonar sem alterações e sem sinais de edema periférico. Eletrocardiograma mostra ritmo sinusal sem alterações isquêmicas e radiografia de tórax com área cardíaca normal. Estabeleça o diagnóstico e o tratamento inicial adequado para esse caso.",
    "options": [
      "Emergência hipertensiva; iniciar nitroprussiato de sódio intravenoso em unidade de terapia intensiva, visando redução de 25% da pressão arterial média em uma hora.",
      "Urgência hipertensiva; iniciar captopril via oral em baixas doses, com tempo de pico de ação de 60 a 90 minutos.",
      "Emergência hipertensiva; administrar nifedipino de liberação rápida sublingual para redução imediata da pressão arterial.",
      "Urgência hipertensiva; iniciar furosemida intravenosa como agente de primeira escolha para controle pressórico.",
      "Emergência hipertensiva; iniciar clonidina via oral com pico de ação em 30 a 60 minutos."
    ],
    "correctAnswer": 1,
    "explanation": "PA muito elevada (210/130 mmHg) com cefaleia, sem lesão aguda de órgão-alvo (exame neurológico normal, ECG e radiografia normais): urgência hipertensiva. O tratamento é com anti-hipertensivo oral (ex.: captopril, pico de ação em 60–90 minutos) e redução gradual da PA em 24–48 h, com retorno ambulatorial.",
    "commentary": "Emergência com nitroprussiato (A): não há lesão de órgão-alvo.\n\nNifedipino sublingual (C): proscrito por quedas abruptas da PA e risco de isquemia.\n\nFurosemida EV (D): não é primeira escolha sem congestão.\n\nEmergência com clonidina (E): não é emergência; clonidina pode ser usada na urgência, mas o diagnóstico está errado.",
    "tip": "Urgência = PA alta sem lesão aguda de órgão-alvo → via oral; emergência = com lesão → EV.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial, 2020. Posicionamento SBC sobre crises hipertensivas.",
    "tags": [
      "urgência hipertensiva",
      "captopril",
      "crise hipertensiva",
      "hipertensão"
    ]
  },
  {
    "id": "iamspe2026-97",
    "topography": "2.2",
    "topic": "Infarto agudo do miocárdio",
    "module": "Clínica Médica",
    "text": "Homem de 62 anos com história de diabetes mellitus e dislipidemia é atendido na emergência com queixa de dor torácica em aperto retroesternal com irradiação para membro superior esquerdo, iniciada há 40 minutos durante atividade física leve. O eletrocardiograma realizado 8 minutos após admissão evidencia elevação do segmento ST de 3 mm em V2 e V3, e de 1,5 mm em V4, V5 e V6. Identifique a classificação do quadro e a localização da parede cardíaca acometida:",
    "options": [
      "Infarto agudo do miocárdio com supradesnivelamento de ST; parede lateral.",
      "Síndrome coronariana aguda sem supradesnivelamento de ST; parede anterosseptal.",
      "Infarto agudo do miocárdio com supradesnivelamento de ST; parede anterior extensa.",
      "Síndrome coronariana aguda sem supradesnivelamento de ST; parede inferior.",
      "Infarto agudo do miocárdio com supradesnivelamento de ST; parede inferolateral."
    ],
    "correctAnswer": 2,
    "explanation": "Dor típica com supradesnível de ST em V2–V3 (anterosseptal) e V4–V6 (anterior e lateral): IAM com supra de ST de parede anterior extensa, geralmente por oclusão da artéria descendente anterior proximal.",
    "commentary": "Parede lateral (A): seria só V5–V6, DI e aVL.\n\nSCA sem supra anterosseptal (B): há supradesnivelamento.\n\nSCA sem supra inferior (D): o supra está nas precordiais.\n\nInferolateral (E): exigiria DII, DIII e aVF.",
    "tip": "V1–V2 septal; V3–V4 anterior; V5–V6 lateral; V1–V6 = anterior extensa.",
    "reference": "Diretriz da SBC sobre IAM com supradesnível de ST, 2015. ESC Guidelines for ACS, 2023.",
    "tags": [
      "infarto agudo do miocárdio com supradesnivelamento de ST",
      "parede anterior",
      "eletrocardiograma",
      "descendente anterior"
    ]
  },
  {
    "id": "iamspe2026-98",
    "topography": "2.2",
    "topic": "Síndrome coronariana aguda",
    "module": "Clínica Médica",
    "text": "Paciente de 54 anos, tabagista, é admitida no pronto-socorro com queixa de dor torácica em aperto iniciada há 1 hora, durante caminhada leve. Relata história de hipertensão arterial e dislipidemia em tratamento irregular. É realizado eletrocardiograma que evidencia depressão do segmento ST em derivações precordiais e dosagem de troponina convencional na admissão com resultado de 0,8 ng/mL (limite superior: 0,04 ng/mL). Nova dosagem de troponina 3 horas após apresenta valor de 1,5 ng/mL. Determine a classificação diagnóstica e a interpretação da variação dos biomarcadores neste caso:",
    "options": [
      "Infarto agudo do miocárdio sem supradesnivelamento de ST; curva de troponina negativa com variação de 87,5% entre as dosagens.",
      "Angina instável; curva de troponina positiva indicando lesão miocárdica progressiva.",
      "Infarto agudo do miocárdio com supradesnivelamento de ST; marcadores de necrose elevados confirmando infarto transmural.",
      "Síndrome coronariana aguda sem supradesnivelamento de ST; curva de troponina positiva com variação superior a 20% entre vale e pico.",
      "Angina estável classe II da Canadian Cardiovascular Society; troponina elevada por esforço físico habitual."
    ],
    "correctAnswer": 3,
    "explanation": "Dor torácica com infradesnível de ST e troponina elevada com curva ascendente (variação > 20% entre as dosagens, de 0,8 para 1,5 ng/mL): síndrome coronariana aguda sem supra de ST, com curva positiva — infarto sem supradesnivelamento.",
    "commentary": "Curva negativa (A): a variação de 87,5% é positiva.\n\nAngina instável (B): por definição, troponina normal.\n\nIAM com supra (C): não há supradesnivelamento.\n\nAngina estável (E): dor de repouso/pequenos esforços com troponina em ascensão não é estável.",
    "tip": "Troponina convencional: variação > 20% com valor acima do P99 = lesão aguda.",
    "reference": "Diretrizes da SBC sobre Angina Instável e IAM sem Supradesnível de ST, 2021. Fourth Universal Definition of MI, 2018.",
    "tags": [
      "síndrome coronariana aguda",
      "troponina",
      "infarto sem supradesnivelamento de ST",
      "dor torácica"
    ]
  },
  {
    "id": "iamspe2026-99",
    "topography": "2.1",
    "topic": "Embolia pulmonar",
    "module": "Clínica Médica",
    "text": "Homem de 67 anos é levado ao serviço de emergência com quadro de dispneia súbita e dor torácica pleurítica iniciadas há 2 horas. Apresenta história de neoplasia de próstata em tratamento quimioterápico. Ao exame físico: FR=28 irpm, FC=110 bpm, PA=100/60 mmHg, SatO2=91% em ar ambiente, sem edema ou sinais flogísticos em membros inferiores. É realizado eletrocardiograma que evidencia onda S em D1, onda Q em D3 e inversão de onda T em D3. Identifique o achado eletrocardiográfico encontrado e sua relação com a fisiopatologia do quadro clínico:",
    "options": [
      "Padrão S1-Q3-T3, encontrado em 10 a 15% dos pacientes, sinal indireto de sobrecarga de câmaras direitas sugestivo de tromboembolismo pulmonar.",
      "Padrão S1-Q3-T3, presente em 60 a 70% dos casos, indicador específico de tromboembolismo pulmonar maciço.",
      "Bloqueio de ramo direito completo, achado em 40% dos casos, patognomônico de embolia pulmonar com instabilidade hemodinâmica.",
      "Sinal de Westermark eletrocardiográfico, observado em 25% dos pacientes, confirmando diagnóstico de tromboembolismo pulmonar segmentar.",
      "Padrão de McConnell, visualizado em 30 a 40% dos casos, indicativo de hipertensão pulmonar crônica secundária a múltiplos episódios embólicos."
    ],
    "correctAnswer": 0,
    "explanation": "Paciente oncológico com dispneia súbita, dor pleurítica, taquicardia e hipoxemia: tromboembolismo pulmonar. O padrão S1Q3T3 (McGinn-White) reflete sobrecarga aguda do ventrículo direito; é pouco sensível, presente em cerca de 10–15% dos casos.",
    "commentary": "S1Q3T3 em 60–70% (B): é achado pouco frequente; o mais comum é taquicardia sinusal.\n\nBRD patognomônico (C): o BRD pode ocorrer, mas não é patognomônico.\n\nWestermark eletrocardiográfico (D): Westermark é sinal radiológico (oligoemia).\n\nMcConnell (E): sinal ecocardiográfico (acinesia da parede livre do VD com ápice preservado) da sobrecarga aguda.",
    "tip": "TEP no ECG: taquicardia sinusal é o mais comum; S1Q3T3 é clássico, mas raro.",
    "reference": "ESC Guidelines for acute pulmonary embolism, 2019.",
    "tags": [
      "tromboembolismo pulmonar",
      "padrão S1Q3T3",
      "eletrocardiograma",
      "sobrecarga de ventrículo direito"
    ]
  },
  {
    "id": "iamspe2026-100",
    "topography": "8",
    "topic": "Estado hiperosmolar",
    "module": "Clínica Médica",
    "text": "Médica plantonista atende dois pacientes diabéticos com descompensação metabólica na mesma madrugada. O primeiro apresenta glicemia de 450 mg/dL, pH 7,15, cetonemia acentuada e padrão respiratório de Kussmaul. O segundo paciente exibe glicemia de 1100 mg/dL, pH 7,32, ausência de cetoacidose, rebaixamento do nível de consciência e desidratação grave. Estabeleça as principais características que diferenciam o estado hiperglicêmico hiperosmolar da cetoacidose diabética:",
    "options": [
      "Hiperglicemia moderada, cetoacidose intensa, padrão respiratório alterado e evolução de poucas horas.",
      "Glicemia abaixo de 800 mg/dL, cetonemia discreta, sinais neurológicos ausentes e desidratação leve.",
      "Hiperglicemia leve, ausência de cetonemia, padrão respiratório de Cheyne-Stokes e evolução aguda em horas.",
      "Glicemia entre 600 e 800 mg/dL, cetoacidose moderada, consciência preservada e tempo de evolução de 12 horas.",
      "Hiperglicemia muito elevada podendo exceder 1000 mg/dL, padrão respiratório normal, leve cetonemia ou ausência de cetoacidose, sinais neurológicos frequentes e desidratação muito importante."
    ],
    "correctAnswer": 4,
    "explanation": "O estado hiperglicêmico hiperosmolar tem glicemia muito alta (> 600 mg/dL, podendo passar de 1.000), osmolalidade > 320 mOsm/kg, pH > 7,30, cetonemia ausente ou discreta, desidratação intensa e alterações neurológicas frequentes, com evolução de dias. A cetoacidose tem glicemia menor, acidose metabólica com cetose e respiração de Kussmaul.",
    "commentary": "Hiperglicemia moderada e cetoacidose intensa (A): descreve a CAD.\n\nGlicemia < 800, sem sinais neurológicos (B): não caracteriza o EHH.\n\nCheyne-Stokes e evolução aguda (C): o EHH evolui em dias e sem padrão respiratório característico.\n\nCetoacidose moderada (D): o EHH não cursa com cetoacidose significativa.",
    "tip": "EHH: glicose > 600, osmolalidade > 320, pH > 7,30, cetonas mínimas.",
    "reference": "ADA Consensus Report — Hyperglycemic Crises in Adults with Diabetes, 2024. Diretriz SBD, 2024.",
    "tags": [
      "estado hiperglicêmico hiperosmolar",
      "cetoacidose diabética",
      "emergências em diabetes",
      "hiperglicemia"
    ]
  }
];
