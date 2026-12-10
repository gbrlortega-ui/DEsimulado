import { Question } from '../types';

// IPSEMG 2025 (MG) — residência médica (acesso direto). 100 questões, 4 alternativas.
// Gabarito conferido no gabarito do AjudaMédico; explicações com texto próprio.
export const IPSEMG_2025_QUESTIONS: Question[] = [
  {
    "id": "ipsemg2025-1",
    "topography": "3.3",
    "topic": "Colangite aguda",
    "module": "Cirurgia",
    "text": "Paciente com dor intensa no hipocôndrio direito, febre e icterícia. Qual é o diagnóstico mais provável?",
    "options": [
      "Colelitíase.",
      "Colecistite aguda.",
      "Colangite.",
      "Pancreatite."
    ],
    "correctAnswer": 2,
    "explanation": "Dor em hipocôndrio direito, febre e icterícia formam a tríade de Charcot, característica da colangite aguda (infecção da via biliar obstruída, geralmente por coledocolitíase). Com confusão mental e hipotensão, completa-se a pêntade de Reynolds (colangite grave). O tratamento envolve antibiótico e drenagem biliar (CPRE).",
    "commentary": "Colelitíase (A): cálculos na vesícula; quando sintomática dá cólica biliar, sem febre ou icterícia.\n\nColecistite aguda (B): dor em hipocôndrio direito com febre e sinal de Murphy, mas sem icterícia significativa (a via biliar principal está livre).\n\nPancreatite (D): dor epigástrica em faixa, irradiada para o dorso, com amilase/lipase elevadas.",
    "reference": "Tokyo Guidelines 2018 (TG18) – Acute cholangitis",
    "tags": [
      "colangite aguda",
      "tríade de Charcot",
      "cirurgia geral"
    ],
    "tip": "Charcot = dor + febre + icterícia; Reynolds = + confusão + hipotensão."
  },
  {
    "id": "ipsemg2025-2",
    "topography": "7.1",
    "topic": "Aneurisma de aorta abdominal",
    "module": "Cirurgia",
    "text": "Homem com história de dor abdominal intensa e imagem de aneurisma da aorta abdominal na tomografia. Qual é a conduta?",
    "options": [
      "Observação.",
      "Intervenção cirúrgica imediata.",
      "Administração de heparina.",
      "Administração de antibióticos."
    ],
    "correctAnswer": 1,
    "explanation": "Aneurisma de aorta abdominal associado a dor abdominal intensa é considerado sintomático (expansão aguda ou ruptura contida/iminente), situação de alto risco de ruptura e morte. A conduta é reparo imediato (cirurgia aberta ou endovascular — EVAR), independentemente do diâmetro.",
    "commentary": "Observação (A): reservada a aneurismas assintomáticos pequenos (< 5,5 cm em homens), com seguimento por imagem.\n\nHeparina (C): não trata aneurisma e aumentaria o risco de sangramento.\n\nAntibióticos (D): só teriam papel em aneurisma micótico, o que não é sugerido.",
    "reference": "SVS – Practice Guidelines on the care of patients with an abdominal aortic aneurysm (2018)",
    "tags": [
      "aneurisma de aorta abdominal",
      "cirurgia vascular"
    ],
    "tip": "AAA sintomático (dor) ou roto = reparo imediato."
  },
  {
    "id": "ipsemg2025-3",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "Paciente apresenta dor em fossa ilíaca direita com febre e anorexia. O exame físico revela dor à descompressão brusca. Qual é o diagnóstico mais provável?",
    "options": [
      "Apendicite aguda.",
      "Colecistite.",
      "Pancreatite.",
      "Diverticulite."
    ],
    "correctAnswer": 0,
    "explanation": "Dor em fossa ilíaca direita com febre, anorexia e descompressão brusca dolorosa (sinal de Blumberg) é o quadro clássico de apendicite aguda. A escala de Alvarado reúne esses achados (migração da dor, anorexia, náuseas, dor em FID, descompressão, febre, leucocitose e desvio à esquerda).",
    "commentary": "Colecistite (B): dor em hipocôndrio direito, sinal de Murphy.\n\nPancreatite (C): dor epigástrica em faixa, enzimas pancreáticas elevadas.\n\nDiverticulite (D): dor em fossa ilíaca esquerda (sigmoide), em idosos.",
    "reference": "Di Saverio et al. – WSES Jerusalem guidelines for diagnosis and treatment of acute appendicitis (2020)",
    "tags": [
      "apendicite aguda",
      "abdome agudo inflamatório",
      "cirurgia geral"
    ],
    "tip": "FID + anorexia + febre + Blumberg = apendicite."
  },
  {
    "id": "ipsemg2025-4",
    "topography": "3.1",
    "topic": "Hemorragia digestiva alta",
    "module": "Cirurgia",
    "text": "Paciente com diagnóstico de úlcera duodenal complicada apresenta sangramento. Qual é o manejo inicial?",
    "options": [
      "Observação.",
      "Administração de IBP e reposição de volume.",
      "Cirurgia imediata.",
      "Antibioticoterapia."
    ],
    "correctAnswer": 1,
    "explanation": "Na hemorragia digestiva alta por úlcera péptica, o manejo inicial é a estabilização hemodinâmica (acessos calibrosos, reposição volêmica, transfusão restritiva com alvo de Hb ≥ 7–8 g/dL) e inibidor de bomba de prótons IV em dose alta. Em seguida, endoscopia nas primeiras 24 horas para diagnóstico e hemostasia; cirurgia fica para falha endoscópica.",
    "commentary": "Observação (A): HDA exige ressuscitação e investigação.\n\nCirurgia imediata (C): só após falha da hemostasia endoscópica (e angiográfica) ou instabilidade refratária.\n\nAntibioticoterapia (D): erradicar H. pylori é importante depois, para prevenir recidiva, mas não é o manejo inicial do sangramento.",
    "reference": "ACG Clinical Guideline: Upper GI and Ulcer Bleeding (2021); ESGE (2021)",
    "tags": [
      "hemorragia digestiva alta",
      "úlcera péptica",
      "inibidor de bomba de prótons",
      "cirurgia geral"
    ],
    "tip": "HDA: ressuscitar + IBP IV + EDA em 24 h."
  },
  {
    "id": "ipsemg2025-5",
    "topography": "7.1",
    "topic": "Aneurisma de aorta abdominal",
    "module": "Cirurgia",
    "text": "Homem com histórico de tabagismo apresenta massa abdominal pulsátil. O próximo exame indicado é:",
    "options": [
      "Tomografia de abdome.",
      "Ultrassonografia abdominal.",
      "Colonoscopia.",
      "Ressonância magnética."
    ],
    "correctAnswer": 1,
    "explanation": "Massa abdominal pulsátil em tabagista sugere aneurisma de aorta abdominal. O exame inicial é a ultrassonografia de abdome: barata, sem radiação, com alta sensibilidade para diagnóstico e medida do diâmetro, sendo também o método de rastreamento (homens de 65–75 anos que já fumaram). A angiotomografia é feita depois para planejar o tratamento.",
    "commentary": "Tomografia (A): usada para planejamento cirúrgico ou na suspeita de ruptura em paciente estável, não como primeiro exame.\n\nColonoscopia (C): não avalia a aorta.\n\nRessonância (D): alternativa quando há contraindicação a contraste, mas não é exame inicial.",
    "reference": "SVS – Practice Guidelines on AAA (2018); USPSTF – AAA Screening (2019)",
    "tags": [
      "aneurisma de aorta abdominal",
      "ultrassonografia",
      "cirurgia vascular"
    ],
    "tip": "Massa pulsátil: USG primeiro; angio-TC para planejar."
  },
  {
    "id": "ipsemg2025-6",
    "topography": "16",
    "topic": "Trauma abdominal",
    "module": "Cirurgia",
    "text": "Paciente com história de trauma abdominal apresenta dor e instabilidade hemodinâmica. A conduta inicial é:",
    "options": [
      "Tomografia de abdome.",
      "Observação.",
      "Cirurgia exploradora.",
      "Drenagem percutânea."
    ],
    "correctAnswer": 2,
    "explanation": "Trauma abdominal com instabilidade hemodinâmica e dor sugere hemorragia intra-abdominal. Pelo ATLS, paciente instável com trauma abdominal (sobretudo com FAST positivo) deve ser levado à laparotomia exploradora, sem perder tempo com tomografia.",
    "commentary": "Tomografia (A): reservada a pacientes estáveis; levar o instável ao tomógrafo é perigoso.\n\nObservação (B): só para pacientes estáveis, sem peritonite, em tratamento não operatório.\n\nDrenagem percutânea (D): trata coleções/abscessos, não hemorragia ativa.",
    "reference": "ATLS – Advanced Trauma Life Support (10ª ed.), cap. Trauma abdominal e pélvico",
    "tags": [
      "trauma abdominal",
      "laparotomia exploradora",
      "ATLS",
      "cirurgia do trauma"
    ],
    "tip": "Trauma abdominal + instabilidade = centro cirúrgico."
  },
  {
    "id": "ipsemg2025-7",
    "topography": "3.3",
    "topic": "Colelitíase",
    "module": "Cirurgia",
    "text": "Mulher com dor em hipocôndrio direito e ultrassonografia que revela cálculos na vesícula biliar sem sinais de inflamação. Qual é o próximo passo?",
    "options": [
      "Colecistectomia eletiva.",
      "Antibióticos.",
      "Colecistectomia de urgência.",
      "Nenhuma intervenção."
    ],
    "correctAnswer": 0,
    "explanation": "Colelitíase sintomática (dor biliar) sem sinais de inflamação indica colecistectomia videolaparoscópica eletiva, pelo risco de novas cólicas e de complicações (colecistite, coledocolitíase, colangite, pancreatite). Colecistectomia em assintomáticos é reservada a situações específicas (vesícula em porcelana, cálculos > 2,5–3 cm, pólipos > 1 cm, anemia hemolítica etc.).",
    "commentary": "Antibióticos (B): não há infecção.\n\nColecistectomia de urgência (C): indicada na colecistite aguda, não na cólica biliar sem inflamação.\n\nNenhuma intervenção (D): seria a conduta na colelitíase assintomática; a paciente tem dor.",
    "reference": "SAGES – Guidelines for the clinical application of laparoscopic biliary tract surgery (2010); Sabiston (21ª ed.)",
    "tags": [
      "colelitíase",
      "colecistectomia",
      "cirurgia geral"
    ],
    "tip": "Colelitíase sintomática = colecistectomia eletiva."
  },
  {
    "id": "ipsemg2025-8",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Paciente com dor intensa no quadrante inferior direito e diagnóstico de apendicite é tratado com apendicectomia. Qual é a complicação mais comum?",
    "options": [
      "Infecção de ferida cirúrgica.",
      "Peritonite.",
      "Fístula entérica.",
      "Obstrução intestinal."
    ],
    "correctAnswer": 0,
    "explanation": "A complicação mais comum após apendicectomia é a infecção de sítio cirúrgico (ferida operatória), sobretudo na apendicite complicada (perfurada/gangrenosa) e na via aberta. Abscesso intracavitário é a segunda mais frequente. A videolaparoscopia reduz a infecção de ferida.",
    "commentary": "Peritonite (B): é complicação da apendicite perfurada, não a mais comum do pós-operatório.\n\nFístula entérica (C) e obstrução intestinal (D): complicações raras ou tardias (bridas).",
    "reference": "WSES Jerusalem guidelines for acute appendicitis (2020); Sabiston (21ª ed.)",
    "tags": [
      "apendicectomia",
      "infecção de sítio cirúrgico",
      "complicações pós-operatórias",
      "cirurgia geral"
    ],
    "tip": "Pós-apendicectomia: a complicação mais comum é infecção de ferida."
  },
  {
    "id": "ipsemg2025-9",
    "topography": "16",
    "topic": "Perfuração de víscera oca",
    "module": "Cirurgia",
    "text": "Homem de 50 anos com história de úlcera péptica apresenta dor súbita e intensa em epigástrio. Qual é o diagnóstico mais provável?",
    "options": [
      "Peritonite bacteriana.",
      "Perfuração de úlcera.",
      "Pancreatite aguda.",
      "Infarto mesentérico."
    ],
    "correctAnswer": 1,
    "explanation": "Dor epigástrica súbita, intensa ('em punhalada'), em paciente com doença ulcerosa péptica sugere úlcera perfurada, com peritonite química e abdome em tábua. A radiografia de tórax em pé mostra pneumoperitônio (sinal de Popper/Jobert ao exame). Tratamento: cirurgia (rafia com omentoplastia).",
    "commentary": "Peritonite bacteriana (A): na espontânea, ocorre em cirróticos com ascite e tem início insidioso.\n\nPancreatite aguda (C): dor em faixa, progressiva, com vômitos; mais associada a cálculos e álcool.\n\nInfarto mesentérico (D): dor desproporcional ao exame, em idosos com fibrilação atrial ou aterosclerose.",
    "reference": "WSES guidelines for the management of perforated peptic ulcer (2020)",
    "tags": [
      "úlcera péptica perfurada",
      "abdome agudo perfurativo",
      "cirurgia geral"
    ],
    "tip": "Dor epigástrica súbita em ulceroso = perfuração (pneumoperitônio)."
  },
  {
    "id": "ipsemg2025-10",
    "topography": "3.3",
    "topic": "Colangiocarcinoma",
    "module": "Cirurgia",
    "text": "Paciente com icterícia obstrutiva é diagnosticado com colangiocarcinoma. Qual é a abordagem mais indicada?",
    "options": [
      "Quimioterapia.",
      "Ressecção cirúrgica.",
      "Observação.",
      "Radioterapia."
    ],
    "correctAnswer": 1,
    "explanation": "No colangiocarcinoma, a ressecção cirúrgica com margens livres é o único tratamento potencialmente curativo (hepatectomia associada para tumores hilares/intra-hepáticos; duodenopancreatectomia para os distais). Infelizmente, muitos são irressecáveis ao diagnóstico, quando se recorre à drenagem biliar e quimioterapia paliativa.",
    "commentary": "Quimioterapia (A) e radioterapia (D): têm papel adjuvante (capecitabina) ou paliativo, não curativo isoladamente.\n\nObservação (C): inaceitável em tumor potencialmente ressecável com icterícia obstrutiva.",
    "reference": "NCCN Guidelines – Biliary Tract Cancers; ESMO (2022)",
    "tags": [
      "colangiocarcinoma",
      "icterícia obstrutiva",
      "cirurgia oncológica"
    ],
    "tip": "Colangiocarcinoma: só a ressecção R0 cura."
  },
  {
    "id": "ipsemg2025-11",
    "module": "Ciências Básicas",
    "text": "A fase de resolução da inflamação envolve a liberação de mediadores específicos para limitar o processo inflamatório e promover a cicatrização. Qual é o papel das resolvinas nesse processo?",
    "options": [
      "Estimular a produção de prostaglandinas.",
      "Promover a quimiotaxia de neutrófilos.",
      "Limitar a infiltração de leucócitos e promover a resolução da inflamação.",
      "Induzir a vasodilatação e aumentar a permeabilidade vascular."
    ],
    "correctAnswer": 2,
    "explanation": "As resolvinas, junto com lipoxinas, protectinas e maresinas, são mediadores lipídicos pró-resolução derivados de ácidos graxos ômega-3 (EPA e DHA). Atuam ativamente no fim da inflamação: limitam o recrutamento e a infiltração de neutrófilos, estimulam a eferocitose (remoção de células apoptóticas por macrófagos) e favorecem o reparo tecidual.",
    "commentary": "Estimular prostaglandinas (A): as prostaglandinas (via COX) são pró-inflamatórias na fase aguda; as resolvinas não as estimulam.\n\nQuimiotaxia de neutrófilos (B): é o oposto — as resolvinas reduzem a migração de neutrófilos.\n\nVasodilatação e permeabilidade (D): efeitos de histamina, bradicinina e prostaglandinas na fase aguda.",
    "reference": "Robbins & Cotran – Patologia: Bases Patológicas das Doenças (10ª ed.), cap. Inflamação",
    "tags": [
      "inflamação",
      "resolvinas",
      "mediadores inflamatórios",
      "patologia"
    ],
    "tip": "Resolvinas (ômega-3) = freio da inflamação."
  },
  {
    "id": "ipsemg2025-12",
    "topography": "3.4",
    "topic": "Câncer de pâncreas",
    "module": "Cirurgia",
    "text": "Na cirurgia de Whipple (pancreatoduodenectomia), quais estruturas são comumente removidas?",
    "options": [
      "Cabeça do pâncreas, duodeno, vesícula biliar e uma parte do estômago.",
      "Corpo e cauda do pâncreas, baço e duodeno.",
      "Vesícula biliar, fígado e parte do jejuno.",
      "Cabeça e cauda do pâncreas, duodeno e vesícula biliar."
    ],
    "correctAnswer": 0,
    "explanation": "A duodenopancreatectomia (cirurgia de Whipple), indicada em tumores periampulares e da cabeça do pâncreas, remove a cabeça do pâncreas, o duodeno, a vesícula biliar, o colédoco distal, o antro gástrico (na técnica clássica — a variante de Traverso-Longmire preserva o piloro) e linfonodos regionais. A reconstrução envolve pancreaticojejunostomia, hepaticojejunostomia e gastrojejunostomia.",
    "commentary": "Corpo e cauda com baço (B): descreve a pancreatectomia distal com esplenectomia.\n\nVesícula, fígado e jejuno (C): não corresponde a nenhuma cirurgia pancreática padrão.\n\nCabeça e cauda do pâncreas (D): a Whipple preserva corpo e cauda; retirá-los seria pancreatectomia total.",
    "reference": "Sabiston – Tratado de Cirurgia (21ª ed.), cap. Pâncreas exócrino",
    "tags": [
      "duodenopancreatectomia",
      "cirurgia de Whipple",
      "cirurgia oncológica"
    ],
    "tip": "Whipple: cabeça do pâncreas + duodeno + vesícula + colédoco distal + antro."
  },
  {
    "id": "ipsemg2025-13",
    "topography": "3.1",
    "topic": "Diverticulose/diverticulite",
    "module": "Cirurgia",
    "text": "Paciente apresenta dor intensa no quadrante inferior esquerdo do abdome e febre. A tomografia revela inflamação do cólon sigmoide. Qual é o diagnóstico mais provável?",
    "options": [
      "Diverticulite.",
      "Apendicite.",
      "Colecistite.",
      "Pancreatite."
    ],
    "correctAnswer": 0,
    "explanation": "Dor em fossa ilíaca esquerda com febre e tomografia mostrando inflamação do sigmoide (espessamento parietal, densificação da gordura) é diverticulite aguda, a principal causa de abdome agudo inflamatório no idoso. A tomografia com contraste é o exame de escolha e permite classificar a gravidade (Hinchey).",
    "commentary": "Apendicite (B): dor em fossa ilíaca direita.\n\nColecistite (C): dor em hipocôndrio direito.\n\nPancreatite (D): dor epigástrica em faixa.",
    "reference": "WSES guidelines for the management of acute left sided colonic diverticulitis (2020)",
    "tags": [
      "diverticulite aguda",
      "abdome agudo inflamatório",
      "coloproctologia"
    ],
    "tip": "FIE + febre no idoso = diverticulite (TC; Hinchey)."
  },
  {
    "id": "ipsemg2025-14",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Homem de 65 anos com queixa de disfagia progressiva é diagnosticado com carcinoma esofágico. Qual é o tipo histológico mais comum em pacientes com histórico de tabagismo e etilismo?",
    "options": [
      "Carcinoma de pequenas células.",
      "Adenocarcinoma.",
      "Carcinoma espinocelular.",
      "Linfoma de Hodgkin."
    ],
    "correctAnswer": 2,
    "explanation": "O carcinoma espinocelular (epidermoide) de esôfago está fortemente associado a tabagismo e etilismo (além de acalasia, ingestão de cáusticos, bebidas muito quentes, tilose) e localiza-se predominantemente nos terços médio e superior. No Brasil, ainda é o tipo mais comum. O adenocarcinoma associa-se a DRGE, Barrett e obesidade e ocorre no terço distal.",
    "commentary": "Pequenas células (A): tumor neuroendócrino raro no esôfago.\n\nAdenocarcinoma (B): ligado a refluxo, Barrett e obesidade; predomina em países ocidentais desenvolvidos.\n\nLinfoma de Hodgkin (D): não é neoplasia primária do esôfago.",
    "reference": "INCA – Câncer de esôfago; NCCN Guidelines – Esophageal Cancer",
    "tags": [
      "câncer de esôfago",
      "carcinoma espinocelular",
      "cirurgia do aparelho digestivo"
    ],
    "tip": "Esôfago: fumo + álcool = espinocelular; refluxo/Barrett = adenocarcinoma."
  },
  {
    "id": "ipsemg2025-15",
    "topography": "16",
    "topic": "Perfuração de víscera oca",
    "module": "Cirurgia",
    "text": "Paciente com dor súbita e intensa no epigástrio, acompanhada de rigidez abdominal. A tomografia revela ar livre na cavidade abdominal. Qual é a causa mais provável?",
    "options": [
      "Perfuração de úlcera péptica.",
      "Pancreatite aguda.",
      "Ruptura de aneurisma abdominal.",
      "Obstrução intestinal."
    ],
    "correctAnswer": 0,
    "explanation": "Dor epigástrica súbita com rigidez abdominal (abdome em tábua) e pneumoperitônio na tomografia indica perfuração de víscera oca, sendo a úlcera péptica perfurada a causa mais comum no andar superior. Conduta: suporte, antibiótico, IBP e cirurgia (rafia com patch de omento).",
    "commentary": "Pancreatite aguda (B): pode dar irritação peritoneal, mas não ar livre.\n\nRuptura de aneurisma (C): causa choque hemorrágico e hematoma retroperitoneal, não pneumoperitônio.\n\nObstrução intestinal (D): distensão, vômitos e parada de eliminação; ar livre só se perfurar.",
    "reference": "WSES guidelines for the management of perforated peptic ulcer (2020)",
    "tags": [
      "úlcera péptica perfurada",
      "pneumoperitônio",
      "cirurgia geral"
    ],
    "tip": "Ar livre + dor epigástrica súbita = úlcera perfurada."
  },
  {
    "id": "ipsemg2025-16",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "No manejo da sepse abdominal, quais são as principais diretrizes para o controle de foco e suporte hemodinâmico inicial?",
    "options": [
      "Apenas a administração de antibióticos de amplo espectro.",
      "Drenagem do foco infeccioso e controle de fluidos e vasopressores conforme necessário.",
      "Cirurgia eletiva após estabilização do paciente.",
      "Exclusivamente antibioticoterapia sem intervenção cirúrgica."
    ],
    "correctAnswer": 1,
    "explanation": "Na sepse de origem abdominal, os pilares são: antibiótico de amplo espectro na primeira hora, ressuscitação com cristaloides (30 mL/kg em hipoperfusão), vasopressores (noradrenalina) para PAM ≥ 65 mmHg e controle do foco infeccioso (drenagem de abscesso, ressecção, rafia) o mais cedo possível, idealmente em até 6–12 horas.",
    "commentary": "Apenas antibióticos (A) e exclusivamente antibiótico (D): sem controle de foco, a sepse abdominal não se resolve.\n\nCirurgia eletiva após estabilizar (C): o controle de foco é urgente, não eletivo.",
    "reference": "Surviving Sepsis Campaign – International Guidelines (2021); WSES – Intra-abdominal infections (2017)",
    "tags": [
      "sepse abdominal",
      "controle de foco",
      "terapia intensiva",
      "cirurgia geral"
    ],
    "tip": "Sepse abdominal: antibiótico precoce + ressuscitação + controle do foco."
  },
  {
    "id": "ipsemg2025-17",
    "topography": "3.1",
    "topic": "Doença inflamatória intestinal",
    "module": "Cirurgia",
    "text": "Paciente com história de doença de Crohn apresenta dor abdominal intensa, febre e sinais de peritonite. Qual é a complicação mais provável?",
    "options": [
      "Perfuração intestinal.",
      "Apendicite.",
      "Colite pseudomembranosa.",
      "Isquemia mesentérica."
    ],
    "correctAnswer": 0,
    "explanation": "Paciente com doença de Crohn que desenvolve dor abdominal intensa, febre e sinais de peritonite tem como complicação mais provável a perfuração intestinal (livre), que exige cirurgia de urgência. O Crohn é transmural, predispondo a fístulas, abscessos, estenoses e, mais raramente, perfuração livre.",
    "commentary": "Apendicite (B): pode ocorrer, mas não é a complicação típica do Crohn.\n\nColite pseudomembranosa (C): associada a antibióticos (C. difficile), com diarreia; raramente peritonite.\n\nIsquemia mesentérica (D): mais comum em idosos com doença vascular; não é complicação característica do Crohn.",
    "reference": "ECCO Guidelines on Therapeutics in Crohn's Disease: surgical treatment (2020)",
    "tags": [
      "doença de Crohn",
      "perfuração intestinal",
      "gastroenterologia"
    ],
    "tip": "Crohn + peritonite = perfuração."
  },
  {
    "id": "ipsemg2025-18",
    "topography": "3.1",
    "topic": "Hemorragia digestiva baixa",
    "module": "Cirurgia",
    "text": "Homem de 70 anos apresenta sangramento retal intenso e hipotensão. A colonoscopia revela um divertículo sangrante. Qual é a conduta inicial mais indicada?",
    "options": [
      "Ressecção de segmento intestinal.",
      "Colonoscopia terapêutica com hemostasia.",
      "Administração de antibióticos profiláticos.",
      "Observação clínica."
    ],
    "correctAnswer": 1,
    "explanation": "Sangramento diverticular é a principal causa de hemorragia digestiva baixa em idosos. Após ressuscitação, a colonoscopia identifica o divertículo sangrante e permite hemostasia endoscópica (clipes, injeção de adrenalina, ligadura elástica). Se falhar, segue-se angiografia com embolização; a colectomia fica para sangramento persistente ou recorrente.",
    "commentary": "Ressecção intestinal (A): só após falha endoscópica e angiográfica ou instabilidade refratária.\n\nAntibióticos profiláticos (C): não têm papel no sangramento diverticular.\n\nObservação (D): o sangramento é intenso, com hipotensão; com o foco identificado, deve-se tratar.",
    "reference": "ACG Clinical Guideline: Management of Patients With Acute Lower GI Bleeding (2023)",
    "tags": [
      "hemorragia digestiva baixa",
      "doença diverticular",
      "coloproctologia"
    ],
    "tip": "HDB diverticular: ressuscitar → colonoscopia com hemostasia → angio → cirurgia."
  },
  {
    "id": "ipsemg2025-19",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Paciente com colecistite aguda calculosa é submetido à colecistectomia. Qual das seguintes complicações é mais comumente associada ao procedimento?",
    "options": [
      "Lesão de ducto biliar.",
      "Fístula enterocutânea.",
      "Hemorragia retroperitoneal.",
      "Isquemia mesentérica."
    ],
    "correctAnswer": 0,
    "explanation": "A lesão de via biliar é a complicação mais temida e característica da colecistectomia, com incidência de 0,3–0,6% na via laparoscópica (maior que na aberta). A técnica da 'visão crítica de segurança' (Strasberg) reduz esse risco. Embora seja rara, é a complicação específica do procedimento destacada pela banca.",
    "commentary": "Fístula enterocutânea (B), hemorragia retroperitoneal (C) e isquemia mesentérica (D): não são complicações típicas da colecistectomia.",
    "reference": "SAGES – Safe Cholecystectomy Program; Strasberg – Critical view of safety (1995)",
    "tags": [
      "colecistectomia",
      "lesão de via biliar",
      "complicações pós-operatórias",
      "cirurgia geral"
    ],
    "tip": "Visão crítica de segurança evita lesão de via biliar."
  },
  {
    "id": "ipsemg2025-20",
    "topography": "3.1",
    "topic": "Hemorragia digestiva alta",
    "module": "Clínica Médica",
    "text": "Homem com histórico de etilismo crônico apresenta hematêmese e hipotensão. A endoscopia revela varizes esofágicas. Qual é a primeira medida terapêutica?",
    "options": [
      "Ligadura elástica das varizes.",
      "Administração de IBP intravenoso.",
      "Radioterapia.",
      "Ressecção esofágica."
    ],
    "correctAnswer": 0,
    "explanation": "Hemorragia digestiva alta varicosa em etilista: após ressuscitação hemodinâmica (transfusão restritiva), vasoconstritor esplâncnico (terlipressina, octreotide) e antibioticoprofilaxia (ceftriaxona), a terapêutica definitiva é a ligadura elástica endoscópica das varizes, idealmente nas primeiras 12 horas. Entre as alternativas, é a medida terapêutica específica correta.",
    "commentary": "IBP intravenoso (B): indicado na HDA péptica; na varicosa tem papel secundário (úlceras pós-ligadura).\n\nRadioterapia (C) e ressecção esofágica (D): sem papel no tratamento de varizes.",
    "reference": "Baveno VII – Renewing consensus in portal hypertension (2022)",
    "tags": [
      "varizes esofágicas",
      "hemorragia digestiva alta varicosa",
      "ligadura elástica",
      "gastroenterologia"
    ],
    "tip": "HDA varicosa: terlipressina + ceftriaxona + ligadura elástica em até 12 h."
  },
  {
    "id": "ipsemg2025-21",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "Na insuficiência cardíaca com fração de ejeção reduzida, qual é o papel dos Inibidores da Enzima Conversora de Angiotensina (IECA) no remodelamento cardíaco?",
    "options": [
      "IECA promovem vasoconstrição, aumentando a pressão arterial.",
      "IECA reduzem o volume de ejeção do ventrículo.",
      "IECA diminuem a sobrecarga de pressão e o remodelamento ventricular, melhorando a função cardíaca.",
      "IECA aumentam a resistência vascular periférica, reduzindo o retorno venoso."
    ],
    "correctAnswer": 2,
    "explanation": "Na ICFEr, os IECA bloqueiam a formação de angiotensina II, reduzindo a vasoconstrição, a pós-carga, a retenção de sódio e água (via aldosterona) e os efeitos tróficos e fibróticos diretos da angiotensina sobre o miocárdio. Com isso, diminuem a sobrecarga ventricular e o remodelamento, melhoram a função cardíaca e reduzem mortalidade e internações.",
    "commentary": "Vasoconstrição (A) e aumento da resistência vascular (D): os IECA causam vasodilatação e reduzem a resistência periférica.\n\nReduzir o volume de ejeção (B): ao reduzir a pós-carga, os IECA tendem a aumentar o volume sistólico.",
    "reference": "Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda – SBC (2018, atualização 2021)",
    "tags": [
      "insuficiência cardíaca",
      "IECA",
      "remodelamento ventricular",
      "cardiologia"
    ],
    "tip": "IECA na ICFEr: menos angiotensina II = menos remodelamento e mortalidade."
  },
  {
    "id": "ipsemg2025-22",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Em pacientes com diabetes mellitus tipo 2, qual é o mecanismo de ação dos inibidores da SGLT2 e sua principal vantagem terapêutica?",
    "options": [
      "Aumentam a secreção de insulina, melhorando a glicose pós-prandial.",
      "Diminuem a reabsorção de glicose nos túbulos renais, promovendo perda de glicose na urina.",
      "Inibem a produção hepática de glicose, diminuindo a glicemia de jejum.",
      "Aumentam a sensibilidade à insulina no músculo esquelético."
    ],
    "correctAnswer": 1,
    "explanation": "Os inibidores do SGLT2 (dapagliflozina, empagliflozina) bloqueiam o cotransportador sódio-glicose 2 no túbulo proximal, reduzindo a reabsorção de glicose e causando glicosúria, de forma independente da insulina. Além do controle glicêmico, perda de peso e redução da PA, reduzem eventos cardiovasculares, internação por insuficiência cardíaca e progressão da doença renal.",
    "commentary": "Aumentar a secreção de insulina (A): mecanismo de sulfonilureias, glinidas, agonistas de GLP-1 e inibidores de DPP-4.\n\nInibir a produção hepática (C): principal mecanismo da metformina.\n\nSensibilidade no músculo (D): mecanismo das glitazonas.",
    "reference": "Sociedade Brasileira de Diabetes – Diretriz 2024",
    "tags": [
      "inibidores de SGLT2",
      "diabetes mellitus tipo 2",
      "farmacologia",
      "endocrinologia"
    ],
    "tip": "iSGLT2: glicosúria + proteção cardiorrenal."
  },
  {
    "id": "ipsemg2025-23",
    "topography": "2.2",
    "topic": "Infarto agudo do miocárdio",
    "module": "Clínica Médica",
    "text": "Homem de 65 anos apresenta dor torácica intensa irradiando para o braço esquerdo, sudorese e náuseas. O ECG mostra elevação do segmento ST. Qual é o diagnóstico mais provável?",
    "options": [
      "Angina estável.",
      "Infarto agudo do miocárdio.",
      "Pericardite aguda.",
      "Dissecção aórtica."
    ],
    "correctAnswer": 1,
    "explanation": "Dor torácica intensa irradiada para o braço esquerdo, com sudorese e náuseas, em homem de 65 anos, com supradesnivelamento do segmento ST no ECG: infarto agudo do miocárdio com supra de ST. Exige reperfusão imediata (angioplastia primária em até 90–120 minutos ou fibrinólise em até 30 minutos).",
    "commentary": "Angina estável (A): dor desencadeada por esforço, aliviada com repouso, sem supra de ST.\n\nPericardite (C): dor pleurítica que melhora sentado e inclinado para frente, com supra de ST difuso côncavo e infradesnível de PR.\n\nDissecção aórtica (D): dor lancinante irradiada para o dorso, com assimetria de pulsos.",
    "reference": "Diretriz da SBC sobre Tratamento do IAM com Supradesnível do Segmento ST (2015); ESC (2023)",
    "tags": [
      "infarto agudo do miocárdio",
      "supradesnivelamento do segmento ST",
      "cardiologia"
    ],
    "tip": "Dor típica + supra de ST = IAMCSST: reperfundir já."
  },
  {
    "id": "ipsemg2025-24",
    "topography": "4.1",
    "topic": "Doença renal crônica",
    "module": "Clínica Médica",
    "text": "Paciente com insuficiência renal crônica apresenta anemia normocítica e normocrômica. Qual é a causa mais comum dessa anemia?",
    "options": [
      "Deficiência de ferro.",
      "Deficiência de vitamina B12.",
      "Deficiência de eritropoetina.",
      "Hemólise."
    ],
    "correctAnswer": 2,
    "explanation": "Na doença renal crônica, a anemia normocítica e normocrômica decorre principalmente da produção insuficiente de eritropoetina pelas células peritubulares renais. Contribuem também deficiência de ferro, inflamação (hepcidina), perdas sanguíneas e redução da sobrevida das hemácias. O tratamento inclui repor ferro e usar agentes estimuladores da eritropoese.",
    "commentary": "Deficiência de ferro (A): é comum e contribui, mas tipicamente causa anemia microcítica; não é a causa principal.\n\nDeficiência de B12 (B): causa anemia macrocítica.\n\nHemólise (D): a sobrevida das hemácias está discretamente reduzida na uremia, mas não é o mecanismo principal.",
    "reference": "KDIGO – Clinical Practice Guideline for Anemia in CKD (2012)",
    "tags": [
      "anemia da doença renal crônica",
      "eritropoetina",
      "nefrologia"
    ],
    "tip": "Anemia da DRC = falta de eritropoetina (normo/normo)."
  },
  {
    "id": "ipsemg2025-25",
    "topography": "6.1",
    "topic": "Artrite reumatoide",
    "module": "Clínica Médica",
    "text": "Uma mulher de 50 anos apresenta dor em joelho e quadril, rigidez matinal que dura cerca de 30 minutos e nódulos em pequenas articulações das mãos. Qual é o diagnóstico mais provável?",
    "options": [
      "Artrite reumatoide.",
      "Osteoartrite.",
      "Gota.",
      "Lúpus eritematoso sistêmico."
    ],
    "correctAnswer": 0,
    "explanation": "O gabarito oficial é artrite reumatoide, atribuindo os 'nódulos' a nódulos reumatoides e valorizando a rigidez matinal. Contudo, os dados clínicos favorecem osteoartrite: acometimento de articulações de carga (joelho e quadril), rigidez matinal curta (≤ 30 minutos — na AR costuma passar de 1 hora) e nódulos em pequenas articulações das mãos, que correspondem aos nódulos de Heberden (interfalângicas distais) e Bouchard (proximais), osteófitos típicos da artrose. Nódulos reumatoides são subcutâneos, em superfícies extensoras (olécrano), e não 'em pequenas articulações'.",
    "commentary": "Osteoartrite (B): é a hipótese mais compatível com os dados (articulações de carga, rigidez curta, nódulos de Heberden/Bouchard); aceita aqui como correta.\n\nGota (C): crises de monoartrite aguda (podagra), com tofos em casos crônicos.\n\nLúpus (D): artrite não erosiva com manifestações sistêmicas (cutâneas, renais, hematológicas).",
    "reference": "Sociedade Brasileira de Reumatologia – Recomendações para o diagnóstico e tratamento da osteoartrite e da artrite reumatoide; ACR/EULAR (2010)",
    "tags": [
      "artrite reumatoide",
      "osteoartrite",
      "nódulos de Heberden",
      "reumatologia"
    ],
    "tip": "Rigidez < 30 min + Heberden/Bouchard = artrose; > 1 h + simetria em mãos = AR.",
    "alert": "Gabarito oficial discutível: a banca deu artrite reumatoide (A), mas dor em joelho e quadril, rigidez matinal de cerca de 30 minutos e nódulos nas pequenas articulações das mãos (Heberden e Bouchard) apontam para osteoartrite. A alternativa B também é aceita como correta aqui.",
    "alsoAccepted": [
      1
    ]
  },
  {
    "id": "ipsemg2025-26",
    "topography": "2.1",
    "topic": "Pneumonia comunitária",
    "module": "Clínica Médica",
    "text": "No tratamento de pneumonia adquirida na comunidade em adultos hospitalizados, quais são os fatores de risco que indicam a necessidade de cobertura para Pseudomonas aeruginosa?",
    "options": [
      "Presença de comorbidades como diabetes e hipertensão.",
      "História recente de uso de antibióticos e hospitalizações.",
      "Idade acima de 50 anos.",
      "Síndrome gripal associada."
    ],
    "correctAnswer": 1,
    "explanation": "Na pneumonia adquirida na comunidade, a cobertura para Pseudomonas aeruginosa (e MRSA) é indicada quando há isolamento prévio desses germes ou fatores de risco validados localmente: hospitalização com uso de antibiótico IV nos últimos 90 dias, uso recente de antibióticos, além de doença pulmonar estrutural (bronquiectasias, DPOC grave) e imunossupressão.",
    "commentary": "Diabetes e hipertensão (A): comorbidades que podem aumentar gravidade, mas não indicam cobertura antipseudomonas.\n\nIdade > 50 anos (C) e síndrome gripal (D): não são fatores de risco para Pseudomonas; a influenza associa-se mais a S. aureus.",
    "reference": "ATS/IDSA – Diagnosis and Treatment of Adults with Community-acquired Pneumonia (2019); SBPT (2018)",
    "tags": [
      "pneumonia adquirida na comunidade",
      "pneumologia"
    ],
    "tip": "Antibiótico IV/internação nos últimos 90 dias → cobrir Pseudomonas/MRSA."
  },
  {
    "id": "ipsemg2025-27",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "Um homem de 70 anos com histórico de hipertensão e diabetes é diagnosticado com insuficiência cardíaca congestiva.\n\nQual das seguintes classes de medicamentos é fundamental para melhorar o prognóstico desses pacientes?",
    "options": [
      "Diuréticos de alça.",
      "Betabloqueadores.",
      "Anticoagulantes.",
      "Anti-inflamatórios não esteroidais."
    ],
    "correctAnswer": 1,
    "explanation": "Na insuficiência cardíaca com fração de ejeção reduzida, os betabloqueadores com benefício comprovado (carvedilol, bisoprolol, succinato de metoprolol) reduzem mortalidade e internações, fazendo parte dos quatro pilares do tratamento, junto com IECA/BRA/sacubitril-valsartana, antagonistas mineralocorticoides e iSGLT2.",
    "commentary": "Diuréticos de alça (A): aliviam a congestão e os sintomas, mas não melhoram a sobrevida.\n\nAnticoagulantes (C): indicados em fibrilação atrial ou trombo intracavitário, não rotineiramente.\n\nAINEs (D): pioram a IC (retenção de sódio, piora renal) e devem ser evitados.",
    "reference": "Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda – SBC (2018, atualização 2021)",
    "tags": [
      "insuficiência cardíaca",
      "betabloqueadores",
      "cardiologia"
    ],
    "tip": "ICFEr: 4 pilares — BB, IECA/BRA/INRA, ARM, iSGLT2."
  },
  {
    "id": "ipsemg2025-28",
    "topography": "2.1",
    "topic": "DPOC",
    "module": "Clínica Médica",
    "text": "Paciente com Doença Pulmonar Obstrutiva Crônica (DPOC) apresenta dispneia e sibilância ao esforço. Qual é o tratamento de escolha para manejo sintomático?",
    "options": [
      "Oxigenoterapia contínua.",
      "Corticoides orais de manutenção.",
      "Broncodilatadores de longa ação.",
      "Antibióticos profiláticos."
    ],
    "correctAnswer": 2,
    "explanation": "No DPOC sintomático, o tratamento farmacológico de base são os broncodilatadores de longa ação (LAMA e/ou LABA), que melhoram dispneia, tolerância ao exercício e qualidade de vida e reduzem exacerbações. A combinação LAMA + LABA é preferida nos mais sintomáticos (GOLD 2024/2025).",
    "commentary": "Oxigenoterapia contínua (A): indicada na hipoxemia crônica grave (PaO₂ ≤ 55 mmHg ou SatO₂ ≤ 88%), não para controle de sintomas em geral.\n\nCorticoide oral de manutenção (B): não é recomendado (efeitos adversos sem benefício).\n\nAntibióticos profiláticos (D): azitromicina contínua é opção apenas para exacerbadores frequentes selecionados.",
    "reference": "GOLD – Global Strategy for the Diagnosis, Management and Prevention of COPD (2025); SBPT (2021)",
    "tags": [
      "DPOC",
      "broncodilatadores de longa ação",
      "pneumologia"
    ],
    "tip": "DPOC sintomático: LAMA ± LABA."
  },
  {
    "id": "ipsemg2025-29",
    "topography": "2.1",
    "topic": "Câncer de pulmão",
    "module": "Clínica Médica",
    "text": "Uma mulher de 60 anos, tabagista, apresenta tosse persistente e perda de peso. A tomografia computadorizada de tórax revela lesão de 3 cm no lobo superior direito.\n\nQual é o próximo passo para o diagnóstico?",
    "options": [
      "Radiografia de tórax.",
      "Broncoscopia com biópsia.",
      "Lavado broncoalveolar.",
      "Observação e controle de sintomas."
    ],
    "correctAnswer": 1,
    "explanation": "Tabagista com tosse e perda de peso e nódulo/massa de 3 cm em lobo superior: alta suspeita de câncer de pulmão. É necessário diagnóstico histológico, idealmente pelo método menos invasivo que também estadie. A broncoscopia com biópsia é adequada para lesões centrais (e a EBUS estadia o mediastino); para lesões periféricas, a biópsia transtorácica guiada por TC é alternativa frequente.",
    "commentary": "Radiografia (A): menos informativa que a TC que já foi feita.\n\nLavado broncoalveolar isolado (C): tem baixo rendimento para diagnóstico de neoplasia em relação à biópsia.\n\nObservação (D): lesão de 3 cm em tabagista sintomático exige investigação imediata.",
    "reference": "SBPT – Recomendações para o manejo do nódulo pulmonar; NCCN – Non-Small Cell Lung Cancer",
    "tags": [
      "câncer de pulmão",
      "broncoscopia",
      "nódulo pulmonar",
      "pneumologia"
    ],
    "tip": "Lesão suspeita: biópsia (broncoscopia se central; transtorácica se periférica)."
  },
  {
    "id": "ipsemg2025-30",
    "topography": "2.1",
    "topic": "Pneumonia comunitária",
    "module": "Clínica Médica",
    "text": "Homem de 50 anos apresenta febre, tosse produtiva e dor torácica. A radiografia de tórax mostra consolidação no lobo inferior esquerdo. Qual é o tratamento empírico inicial mais indicado?",
    "options": [
      "Antibióticos de amplo espectro.",
      "Broncodilatadores.",
      "Corticoides inalatórios.",
      "Observação clínica."
    ],
    "correctAnswer": 0,
    "explanation": "Febre, tosse produtiva, dor torácica e consolidação lobar: pneumonia bacteriana. O tratamento empírico com antibiótico deve ser iniciado prontamente, escolhido conforme gravidade (CURB-65) e fatores de risco: amoxicilina ou macrolídeo no ambulatório; betalactâmico + macrolídeo ou quinolona respiratória em internados. A banca usou 'amplo espectro' de forma genérica.",
    "commentary": "Broncodilatadores (B), corticoides inalatórios (C) e observação (D): não tratam a infecção bacteriana.",
    "reference": "SBPT – Recomendações para o manejo da pneumonia adquirida na comunidade (2018)",
    "tags": [
      "pneumonia adquirida na comunidade",
      "antibioticoterapia",
      "pneumologia"
    ],
    "tip": "Consolidação + febre + tosse = antibiótico empírico já."
  },
  {
    "id": "ipsemg2025-31",
    "topography": "4.1",
    "topic": "Doença renal crônica",
    "module": "Clínica Médica",
    "text": "No contexto da Insuficiência Renal Crônica (IRC), como o hiperparatireoidismo secundário se desenvolve e quais são as consequências ósseas associadas?",
    "options": [
      "Aumento da absorção de cálcio e desenvolvimento de osteopetrose.",
      "Acúmulo de fosfato e deficiência de vitamina D, levando a osteíte fibrosa cística.",
      "Excesso de cálcio no sangue, resultando em calcificação vascular.",
      "Produção aumentada de eritropoetina, promovendo anemia."
    ],
    "correctAnswer": 1,
    "explanation": "Na DRC, a menor excreção de fosfato e a menor produção de calcitriol (1-alfa-hidroxilação renal), somadas à hipocalcemia e ao aumento do FGF-23, estimulam continuamente as paratireoides: hiperparatireoidismo secundário. O PTH elevado aumenta a reabsorção óssea, levando à osteíte fibrosa cística (doença óssea de alto remanejamento), parte do distúrbio mineral e ósseo da DRC.",
    "commentary": "Absorção de cálcio e osteopetrose (A): na DRC a absorção de cálcio cai (falta de calcitriol); osteopetrose é doença genética.\n\nExcesso de cálcio (C): a calcificação vascular ocorre pelo produto cálcio × fósforo elevado, mas o mecanismo inicial é a hiperfosfatemia com hipocalcemia.\n\nEritropoetina aumentada (D): na DRC ela está reduzida, e isso causa anemia, não o hiperparatireoidismo.",
    "reference": "KDIGO – CKD-MBD Clinical Practice Guideline Update (2017)",
    "tags": [
      "hiperparatireoidismo secundário",
      "distúrbio mineral e ósseo da DRC",
      "osteíte fibrosa cística",
      "nefrologia"
    ],
    "tip": "DRC: fósforo alto + calcitriol baixo → PTH alto → osteíte fibrosa."
  },
  {
    "id": "ipsemg2025-32",
    "topography": "2.2",
    "topic": "Fibrilação atrial",
    "module": "Clínica Médica",
    "text": "Paciente de 55 anos com diagnóstico de fibrilação atrial crônica é indicado para uso de anticoagulante oral. Qual exame de acompanhamento é necessário para ajustar a dose?",
    "options": [
      "Hemograma completo.",
      "Tempo de protrombina (TP/INR).",
      "Eletrocardiograma (ECG).",
      "Creatinina sérica."
    ],
    "correctAnswer": 1,
    "explanation": "Considerando o anticoagulante oral clássico (varfarina, antagonista da vitamina K), a dose é ajustada pelo tempo de protrombina expresso em INR, com alvo de 2,0–3,0 na fibrilação atrial não valvar. Observação: os anticoagulantes orais diretos (apixabana, rivaroxabana, dabigatrana, edoxabana) não exigem monitorização do INR, apenas avaliação periódica de função renal e hemograma.",
    "commentary": "Hemograma (A): monitora sangramento/anemia, mas não ajusta dose.\n\nECG (C): acompanha o ritmo, sem relação com a dose do anticoagulante.\n\nCreatinina (D): ajusta a dose dos anticoagulantes diretos, não da varfarina; a banca pensou no INR.",
    "reference": "Diretrizes Brasileiras de Fibrilação Atrial – SBC (2016, atualização 2025)",
    "tags": [
      "fibrilação atrial",
      "varfarina",
      "INR",
      "anticoagulação",
      "cardiologia"
    ],
    "tip": "Varfarina: INR 2–3; DOACs não precisam de INR."
  },
  {
    "id": "ipsemg2025-33",
    "topography": "13",
    "topic": "Dependência química",
    "module": "Clínica Médica",
    "text": "Uma mulher de 45 anos com histórico de alcoolismo apresenta confusão mental e ataxia. Qual é a deficiência de vitamina mais provável?",
    "options": [
      "Vitamina B1 (tiamina).",
      "Vitamina B12.",
      "Ácido fólico.",
      "Vitamina D."
    ],
    "correctAnswer": 0,
    "explanation": "Etilista com confusão mental e ataxia (com ou sem oftalmoplegia) tem encefalopatia de Wernicke, causada por deficiência de tiamina (vitamina B1). É emergência: administra-se tiamina parenteral em dose alta, antes da glicose, para não precipitar ou agravar o quadro. Sem tratamento, pode evoluir para síndrome de Korsakoff (amnésia com confabulação).",
    "commentary": "Vitamina B12 (B): causa degeneração combinada subaguda da medula (ataxia sensitiva) e anemia megaloblástica, de instalação lenta.\n\nÁcido fólico (C): anemia megaloblástica, sem a tríade de Wernicke.\n\nVitamina D (D): osteomalácia e fraqueza muscular proximal.",
    "reference": "EFNS Guidelines for diagnosis, therapy and prevention of Wernicke encephalopathy (2010)",
    "tags": [
      "encefalopatia de Wernicke",
      "tiamina",
      "alcoolismo",
      "neurologia"
    ],
    "tip": "Etilista + confusão + ataxia: tiamina antes da glicose."
  },
  {
    "id": "ipsemg2025-34",
    "topography": "2.1",
    "topic": "Câncer de pulmão",
    "module": "Clínica Médica",
    "text": "Homem de 70 anos, tabagista, apresenta perda de peso e dor torácica. A tomografia revela massa no mediastino. Qual é a etiologia mais provável?",
    "options": [
      "Tuberculose.",
      "Neoplasia pulmonar.",
      "Sarcoidose.",
      "Pneumonia."
    ],
    "correctAnswer": 1,
    "explanation": "Idoso, tabagista, com perda de peso, dor torácica e massa mediastinal: a hipótese mais provável é neoplasia pulmonar (com adenopatia mediastinal ou tumor central), especialmente carcinoma de pequenas células ou espinocelular. Linfomas e tumores de células germinativas e timomas são considerados conforme idade e compartimento mediastinal.",
    "commentary": "Tuberculose (A): pode causar adenopatia mediastinal, mas com febre, sudorese noturna e mais comum em jovens.\n\nSarcoidose (C): adenopatia hilar bilateral em adultos jovens, geralmente assintomática.\n\nPneumonia (D): consolidação parenquimatosa com febre e tosse, não massa mediastinal.",
    "reference": "INCA – Câncer de pulmão; NCCN – Lung Cancer",
    "tags": [
      "câncer de pulmão",
      "massa mediastinal",
      "pneumologia"
    ],
    "tip": "Tabagista idoso + perda de peso + massa = câncer até prova em contrário."
  },
  {
    "id": "ipsemg2025-35",
    "topography": "2.1",
    "topic": "DPOC",
    "module": "Clínica Médica",
    "text": "Um paciente com DPOC avançada apresenta dispneia aos mínimos esforços. Qual é o tratamento indicado para prolongar a sobrevida em pacientes com hipoxemia crônica?",
    "options": [
      "Broncodilatadores de longa ação.",
      "Oxigenoterapia domiciliar de longa duração.",
      "Corticoides inalatórios.",
      "Antibióticos profiláticos."
    ],
    "correctAnswer": 1,
    "explanation": "No DPOC com hipoxemia crônica grave em repouso (PaO₂ ≤ 55 mmHg ou SatO₂ ≤ 88%, ou PaO₂ 56–59 mmHg com cor pulmonale, policitemia ou hipertensão pulmonar), a oxigenoterapia domiciliar de longa duração (≥ 15 horas/dia) aumenta a sobrevida. Além dela, a cessação do tabagismo e a ventilação não invasiva em hipercápnicos selecionados também reduzem mortalidade.",
    "commentary": "Broncodilatadores de longa ação (A) e corticoides inalatórios (C): melhoram sintomas e reduzem exacerbações, mas não comprovaram aumento de sobrevida de forma isolada.\n\nAntibióticos profiláticos (D): reduzem exacerbações em subgrupos, sem efeito na sobrevida.",
    "reference": "GOLD – Global Strategy for COPD (2025); SBPT – Oxigenoterapia domiciliar prolongada",
    "tags": [
      "DPOC",
      "oxigenoterapia domiciliar",
      "hipoxemia crônica",
      "pneumologia"
    ],
    "tip": "DPOC: O₂ ≥ 15 h/dia (PaO₂ ≤ 55) e parar de fumar aumentam sobrevida."
  },
  {
    "id": "ipsemg2025-36",
    "topography": "3.2",
    "topic": "Hepatites virais",
    "module": "Clínica Médica",
    "text": "Na hepatite C crônica, qual é o papel do tratamento antiviral direto em comparação aos tratamentos convencionais, e qual é seu principal benefício?",
    "options": [
      "Aumentar a carga viral do HCV para desenvolver imunidade.",
      "Curar a infecção em altas taxas e reduzir a progressão para cirrose e carcinoma hepatocelular.",
      "Reduzir temporariamente os sintomas sem alterar a replicação viral.",
      "Substituir o interferon peguilado sem necessidade de acompanhamento."
    ],
    "correctAnswer": 1,
    "explanation": "Os antivirais de ação direta (sofosbuvir, daclatasvir, ledipasvir, velpatasvir, glecaprevir/pibrentasvir) substituíram o interferon peguilado + ribavirina: são orais, bem tolerados, de curta duração (8–12 semanas) e curam (resposta virológica sustentada) mais de 95% dos pacientes, reduzindo a progressão para cirrose, descompensação e carcinoma hepatocelular.",
    "commentary": "Aumentar a carga viral (A): absurdo; o objetivo é eliminar o vírus.\n\nReduzir sintomas sem alterar replicação (C): os DAAs inibem diretamente a replicação viral (NS3/4A, NS5A, NS5B).\n\nSubstituir o interferon sem acompanhamento (D): pacientes com fibrose avançada/cirrose seguem em rastreamento de carcinoma hepatocelular mesmo após a cura.",
    "reference": "Ministério da Saúde – PCDT Hepatite C e Coinfecções (2019, atualizações)",
    "tags": [
      "hepatite C",
      "antivirais de ação direta",
      "hepatologia",
      "infectologia"
    ],
    "tip": "Hepatite C hoje: DAA oral 8–12 semanas, cura > 95%."
  },
  {
    "id": "ipsemg2025-37",
    "topography": "6.1",
    "topic": "Lúpus eritematoso sistêmico",
    "module": "Clínica Médica",
    "text": "Paciente com diagnóstico de lúpus eritematoso sistêmico apresenta febre, anemia e lesões renais. Qual exame é fundamental para avaliar o comprometimento renal?",
    "options": [
      "Biópsia renal.",
      "Eletrocardiograma.",
      "Tomografia computadorizada.",
      "Espirometria."
    ],
    "correctAnswer": 0,
    "explanation": "No lúpus com acometimento renal (proteinúria > 0,5 g/24 h, sedimento ativo, elevação de creatinina), a biópsia renal é fundamental: define a classe histológica da nefrite lúpica (ISN/RPS I–VI) e os índices de atividade e cronicidade, que orientam a terapia imunossupressora (indução com micofenolato ou ciclofosfamida nas classes III/IV/V).",
    "commentary": "ECG (B), TC (C) e espirometria (D): não avaliam o parênquima renal nem a classe da nefrite.",
    "reference": "EULAR/ERA-EDTA – Recommendations for the management of lupus nephritis (2019); KDIGO (2024)",
    "tags": [
      "lúpus eritematoso sistêmico",
      "nefrite lúpica",
      "biópsia renal",
      "reumatologia"
    ],
    "tip": "Nefrite lúpica: biópsia define a classe e o tratamento."
  },
  {
    "id": "ipsemg2025-38",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Clínica Médica",
    "text": "Um homem de 40 anos é diagnosticado com hipertensão renovascular. Qual é o exame de imagem de escolha para investigar a etiologia?",
    "options": [
      "Radiografia simples de abdome.",
      "Doppler de artérias renais.",
      "Cintilografia renal.",
      "Ultrassonografia abdominal simples."
    ],
    "correctAnswer": 1,
    "explanation": "Na suspeita de hipertensão renovascular (estenose de artéria renal por aterosclerose ou displasia fibromuscular), o Doppler das artérias renais é o exame inicial não invasivo de escolha: barato, sem contraste, com boa sensibilidade em mãos experientes. Angio-TC ou angio-RM confirmam; a arteriografia é padrão-ouro e terapêutica.",
    "commentary": "Radiografia de abdome (A): não avalia artérias renais.\n\nCintilografia renal com captopril (C): método antigo, de menor acurácia, praticamente abandonado.\n\nUltrassonografia simples (D): mostra assimetria renal, mas não avalia fluxo arterial.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial – SBC (2020), cap. Hipertensão secundária",
    "tags": [
      "hipertensão renovascular",
      "hipertensão secundária",
      "nefrologia"
    ],
    "tip": "Renovascular: Doppler primeiro; angio-TC/RM confirma."
  },
  {
    "id": "ipsemg2025-39",
    "topography": "6.1",
    "topic": "Osteoporose",
    "module": "Clínica Médica",
    "text": "Uma mulher de 65 anos com osteoporose é indicada para iniciar bifosfonatos. Qual é o principal efeito adverso associado a longo prazo com esse tratamento?",
    "options": [
      "Hipercalcemia.",
      "Fraturas atípicas de fêmur.",
      "Aumento da densidade óssea em membros superiores.",
      "Redução da massa muscular."
    ],
    "correctAnswer": 1,
    "explanation": "O uso prolongado de bifosfonatos (geralmente > 5 anos) associa-se a efeitos adversos raros, porém graves: fraturas atípicas de fêmur (subtrocantéricas/diafisárias, transversas, por supressão excessiva do remodelamento) e osteonecrose de mandíbula. Por isso, recomenda-se reavaliar e considerar 'férias terapêuticas' após 3–5 anos em pacientes de menor risco.",
    "commentary": "Hipercalcemia (A): bifosfonatos reduzem a calcemia (são usados para tratar hipercalcemia); podem causar hipocalcemia.\n\nAumento de densidade em membros superiores (C): não é efeito adverso.\n\nRedução de massa muscular (D): não é efeito associado.",
    "reference": "FEBRASGO – Osteoporose (2021); ASBMR Task Force on Atypical Femoral Fractures (2014)",
    "tags": [
      "bifosfonatos",
      "fratura atípica de fêmur",
      "osteoporose",
      "endocrinologia"
    ],
    "tip": "Bifosfonato longo prazo: fratura atípica de fêmur e osteonecrose de mandíbula."
  },
  {
    "id": "ipsemg2025-40",
    "topography": "3.2",
    "topic": "Encefalopatia hepática",
    "module": "Clínica Médica",
    "text": "Homem de 60 anos com história de alcoolismo crônico apresenta confusão mental e tremores. Qual é a principal suspeita diagnóstica?",
    "options": [
      "Doença de Alzheimer.",
      "Encefalopatia hepática.",
      "Síndrome de Korsakoff.",
      "Transtorno de ansiedade."
    ],
    "correctAnswer": 1,
    "explanation": "Em etilista crônico (com provável cirrose), confusão mental com tremores (asterixis, 'flapping') sugere encefalopatia hepática, gerada pelo acúmulo de amônia e outras neurotoxinas que o fígado não depura. O diagnóstico é clínico após excluir outras causas, e trata-se com lactulose e busca do fator precipitante. No etilista confuso, também é obrigatório considerar abstinência alcoólica e encefalopatia de Wernicke.",
    "commentary": "Alzheimer (A): demência de evolução lenta, sem tremor agudo, sem relação com o álcool.\n\nSíndrome de Korsakoff (C): amnésia anterógrada com confabulação, sequela crônica da deficiência de tiamina, não confusão aguda com tremores.\n\nTranstorno de ansiedade (D): não causa confusão mental.",
    "reference": "AASLD/EASL – Hepatic Encephalopathy Practice Guideline (2014)",
    "tags": [
      "encefalopatia hepática",
      "alcoolismo",
      "cirrose hepática",
      "hepatologia"
    ],
    "tip": "Etilista + confusão + flapping = encefalopatia hepática (lactulose)."
  },
  {
    "id": "ipsemg2025-41",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "No manejo da pré-eclâmpsia, qual é o mecanismo de ação do sulfato de magnésio e seu papel na prevenção de complicações?",
    "options": [
      "Vasodilatação periférica para reduzir a pressão arterial.",
      "Aumento da diurese para reduzir o edema.",
      "Bloqueio da atividade neuromuscular para prevenir convulsões.",
      "Redução da produção de angiotensina II."
    ],
    "correctAnswer": 2,
    "explanation": "O sulfato de magnésio é o fármaco de escolha para prevenir e tratar convulsões na pré-eclâmpsia grave e na eclâmpsia. Atua como antagonista do cálcio (inclusive em receptores NMDA no SNC), elevando o limiar convulsivo, e reduz a liberação de acetilcolina na junção neuromuscular — base da resposta da banca. Também causa vasodilatação cerebral. Monitora-se reflexo patelar, diurese e frequência respiratória (toxicidade), com gluconato de cálcio como antídoto.",
    "commentary": "Vasodilatação periférica para reduzir a PA (A): o MgSO₄ não é anti-hipertensivo eficaz; usa-se hidralazina, nifedipino ou labetalol.\n\nAumento da diurese (B): não é diurético e o edema não é alvo de tratamento.\n\nRedução da angiotensina II (D): mecanismo dos IECA, contraindicados na gestação.",
    "reference": "Ministério da Saúde – Manual de Gestação de Alto Risco (2022); FEBRASGO – Pré-eclâmpsia (2021)",
    "tags": [
      "sulfato de magnésio",
      "pré-eclâmpsia",
      "eclâmpsia",
      "obstetrícia"
    ],
    "tip": "MgSO₄ previne convulsão, não trata PA; toxicidade: reflexo patelar abolido."
  },
  {
    "id": "ipsemg2025-42",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Qual é o papel do ácido fólico no pré-natal, e quais são os benefícios de sua suplementação antes da concepção?",
    "options": [
      "Aumentar a produção de células vermelhas para prevenir anemia gestacional.",
      "Diminuir o risco de malformações cardíacas congênitas.",
      "Prevenir defeitos do tubo neural, como espinha bífida.",
      "Reduzir o risco de parto prematuro."
    ],
    "correctAnswer": 2,
    "explanation": "A suplementação de ácido fólico (400 µg/dia, ou 4–5 mg/dia em alto risco, como antecedente de defeito do tubo neural ou uso de anticonvulsivantes) pelo menos 30 dias antes da concepção e até o fim do 1º trimestre reduz em até 70% o risco de defeitos do tubo neural (espinha bífida, anencefalia), pois o fechamento do tubo neural ocorre por volta da 4ª semana.",
    "commentary": "Prevenir anemia gestacional (A): o folato participa da eritropoese, mas a anemia da gestação é sobretudo ferropriva; não é o objetivo principal da suplementação pré-concepcional.\n\nMalformações cardíacas (B): há dados sugestivos, mas o benefício estabelecido é sobre o tubo neural.\n\nParto prematuro (D): sem benefício comprovado.",
    "reference": "Ministério da Saúde – Cadernos de Atenção Básica nº 32: Atenção ao Pré-natal de Baixo Risco; FEBRASGO",
    "tags": [
      "ácido fólico",
      "defeitos do tubo neural",
      "pré-natal",
      "obstetrícia"
    ],
    "tip": "Ácido fólico 30 dias antes de engravidar até 12 semanas."
  },
  {
    "id": "ipsemg2025-43",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma gestante com 36 semanas apresenta prurido generalizado, principalmente em mãos e pés. O diagnóstico mais provável é:",
    "options": [
      "Colestase intra-hepática da gravidez.",
      "Pré-eclâmpsia.",
      "Infecção por estreptococo do grupo B.",
      "Hipertireoidismo."
    ],
    "correctAnswer": 0,
    "explanation": "Prurido generalizado no 3º trimestre, predominando em palmas e plantas e pior à noite, sem lesões cutâneas primárias, é a apresentação típica da colestase intra-hepática da gravidez. O diagnóstico é confirmado por ácidos biliares séricos elevados (≥ 10 µmol/L), às vezes com aumento de transaminases. Associa-se a risco de óbito fetal, sobretudo com ácidos biliares ≥ 100; trata-se com ácido ursodesoxicólico.",
    "commentary": "Pré-eclâmpsia (B): hipertensão com proteinúria ou lesão de órgão-alvo, sem prurido característico.\n\nEstreptococo do grupo B (C): colonização assintomática, rastreada entre 35 e 37 semanas.\n\nHipertireoidismo (D): pode dar prurido, mas com taquicardia, perda de peso e tremores.",
    "reference": "FEBRASGO – Colestase intra-hepática da gestação; RCOG Green-top Guideline nº 43 (2022)",
    "tags": [
      "colestase intra-hepática da gestação",
      "prurido na gestação",
      "obstetrícia"
    ],
    "tip": "Prurido palmoplantar no 3º trimestre = colestase gestacional (ácidos biliares)."
  },
  {
    "id": "ipsemg2025-44",
    "topography": "5.1",
    "topic": "Endometriose",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 30 anos apresenta dor pélvica crônica e dismenorreia intensa. A laparoscopia revela presença de implantes endometriais no peritônio. Qual é o diagnóstico?",
    "options": [
      "Miomatose uterina.",
      "Adenomiose.",
      "Endometriose.",
      "Síndrome dos ovários policísticos."
    ],
    "correctAnswer": 2,
    "explanation": "Dor pélvica crônica e dismenorreia intensa com implantes de tecido endometrial no peritônio visualizados na laparoscopia caracterizam endometriose (presença de glândulas e estroma endometriais fora da cavidade uterina). A laparoscopia com biópsia era o padrão-ouro; hoje a ultrassonografia transvaginal com preparo e a RM permitem diagnóstico não invasivo em muitos casos.",
    "commentary": "Miomatose (A): tumores benignos do miométrio, com sangramento aumentado e útero aumentado.\n\nAdenomiose (B): tecido endometrial dentro do miométrio, não no peritônio.\n\nSOP (D): anovulação e hiperandrogenismo, sem implantes peritoneais.",
    "reference": "FEBRASGO – Endometriose (2021); ESHRE Guideline: Endometriosis (2022)",
    "tags": [
      "endometriose",
      "dor pélvica crônica",
      "dismenorreia",
      "ginecologia"
    ],
    "tip": "Implante endometrial fora do útero = endometriose; dentro do miométrio = adenomiose."
  },
  {
    "id": "ipsemg2025-45",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma mulher com 28 semanas de gestação apresenta pressão arterial elevada e proteinúria. Qual é o diagnóstico mais provável?",
    "options": [
      "Hipertensão gestacional.",
      "Pré-eclâmpsia.",
      "Eclâmpsia.",
      "Síndrome HELLP."
    ],
    "correctAnswer": 1,
    "explanation": "Hipertensão (≥ 140 x 90 mmHg) surgida após 20 semanas de gestação associada a proteinúria (≥ 300 mg/24 h ou relação proteína/creatinina ≥ 0,3) define pré-eclâmpsia. Mesmo sem proteinúria, o diagnóstico pode ser feito na presença de disfunção de órgão-alvo (plaquetopenia, lesão renal ou hepática, sintomas neurológicos, edema pulmonar).",
    "commentary": "Hipertensão gestacional (A): hipertensão após 20 semanas sem proteinúria nem lesão de órgão-alvo.\n\nEclâmpsia (C): pré-eclâmpsia com convulsões tônico-clônicas.\n\nSíndrome HELLP (D): hemólise, enzimas hepáticas elevadas e plaquetopenia.",
    "reference": "FEBRASGO – Pré-eclâmpsia nos seus diversos aspectos (2021); ISSHP (2021)",
    "tags": [
      "pré-eclâmpsia",
      "síndromes hipertensivas da gestação",
      "obstetrícia"
    ],
    "tip": "HAS após 20 sem + proteinúria = pré-eclâmpsia."
  },
  {
    "id": "ipsemg2025-46",
    "topography": "5.2",
    "topic": "Hemorragia pós-parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Na hemorragia pós-parto (HPP), quais são as quatro principais causas, conhecidas como os “4 Ts”, e como cada uma contribui para a condição?",
    "options": [
      "Tecido, Tônus, Trombina e Trauma; cada uma representa um fator que pode contribuir para a perda excessiva de sangue.",
      "Tônus, Trombina, Trauma e Transfusão; todos os fatores estão relacionados à coagulação.",
      "Trauma, Trombina, Tecido e Transfusão; indicam a necessidade de intervenção cirúrgica imediata.",
      "Tônus, Tecido, Trombo e Tireóide; cada fator está relacionado a complicações hormonais."
    ],
    "correctAnswer": 0,
    "explanation": "As causas de hemorragia pós-parto são resumidas nos 4 Ts: Tônus (atonia uterina, a mais comum, ~70%), Trauma (lacerações, rotura uterina, inversão), Tecido (restos placentários, acretismo) e Trombina (coagulopatias). A banca não exige detalhar como cada uma contribui, apenas identificar os quatro.",
    "commentary": "Alternativa B e C: 'transfusão' não é causa de HPP.\n\nAlternativa D: 'tireoide' não faz parte dos 4 Ts e as causas não são hormonais.",
    "reference": "OPAS – Recomendações assistenciais para prevenção, diagnóstico e tratamento da hemorragia obstétrica (2018)",
    "tags": [
      "hemorragia pós-parto",
      "4 Ts",
      "atonia uterina",
      "obstetrícia"
    ],
    "tip": "HPP: Tônus (70%), Trauma, Tecido, Trombina."
  },
  {
    "id": "ipsemg2025-47",
    "topography": "5.1",
    "topic": "Sangramento uterino anormal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente apresenta-se com sangramento vaginal anormal e dor pélvica. A ultrassonografia revela espessamento endometrial. Qual é o diagnóstico inicial mais provável?",
    "options": [
      "Endometriose.",
      "Hiperplasia endometrial.",
      "Miomatose uterina.",
      "Adenomiose."
    ],
    "correctAnswer": 1,
    "explanation": "Sangramento uterino anormal com espessamento endometrial ao ultrassom levanta a hipótese de hiperplasia endometrial (ou pólipo e, em pós-menopausa, carcinoma de endométrio). O espessamento endometrial reflete estímulo estrogênico sem oposição progestagênica. A investigação é feita por histeroscopia com biópsia dirigida.",
    "commentary": "Endometriose (A): implantes extrauterinos, sem espessamento endometrial ao ultrassom.\n\nMiomatose (C): nódulos miometriais, não espessamento endometrial difuso.\n\nAdenomiose (D): útero globoso com miométrio heterogêneo, sem espessamento endometrial típico.",
    "reference": "FEBRASGO – Sangramento uterino anormal (2021); FIGO PALM-COEIN (2018)",
    "tags": [
      "hiperplasia endometrial",
      "sangramento uterino anormal",
      "ginecologia"
    ],
    "tip": "SUA + endométrio espesso = biópsia (histeroscopia)."
  },
  {
    "id": "ipsemg2025-48",
    "topography": "5.1",
    "topic": "Síndrome dos ovários policísticos",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 32 anos com diagnóstico de síndrome dos ovários policísticos apresenta hirsutismo e ciclos menstruais irregulares. Qual é a primeira linha de tratamento recomendada?",
    "options": [
      "Anticoncepcionais orais combinados.",
      "Terapia com corticosteroides.",
      "Histerectomia.",
      "Antibióticos de amplo espectro."
    ],
    "correctAnswer": 0,
    "explanation": "Na SOP com irregularidade menstrual e hirsutismo, sem desejo de gestação, os anticoncepcionais orais combinados são primeira linha: o estrogênio aumenta a SHBG (reduz testosterona livre), o progestagênio suprime LH e protege o endométrio, regularizando os ciclos. Associa-se mudança de estilo de vida; espironolactona pode ser adicionada para hirsutismo após 6 meses.",
    "commentary": "Corticosteroides (B): usados na hiperplasia adrenal congênita, não na SOP.\n\nHisterectomia (C): absolutamente desproporcional.\n\nAntibióticos (D): sem relação com a fisiopatologia da SOP.",
    "reference": "International evidence-based guideline for the assessment and management of PCOS (2023); FEBRASGO",
    "tags": [
      "síndrome dos ovários policísticos",
      "hirsutismo",
      "anticoncepcional oral combinado",
      "ginecologia endócrina"
    ],
    "tip": "SOP sem desejo de gestar: ACO combinado."
  },
  {
    "id": "ipsemg2025-49",
    "topography": "5.1",
    "topic": "Candidíase vaginal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente apresenta candidíase vaginal recorrente. Qual é o tratamento de manutenção recomendado para reduzir as recorrências?",
    "options": [
      "Antifúngico tópico diário.",
      "Antifúngico oral semanal.",
      "Antibiótico profilático mensal.",
      "Lavagem vaginal frequente."
    ],
    "correctAnswer": 1,
    "explanation": "Candidíase vulvovaginal recorrente (≥ 3–4 episódios/ano) é tratada com indução (fluconazol 150 mg nos dias 1, 4 e 7) seguida de manutenção com fluconazol 150 mg uma vez por semana por 6 meses, além de investigar fatores predisponentes (diabetes, imunossupressão, antibióticos).",
    "commentary": "Antifúngico tópico diário (A): manutenção tópica é possível em esquemas semanais, não diários.\n\nAntibiótico profilático (C): antibióticos predispõem à candidíase.\n\nDuchas vaginais (D): alteram a flora e aumentam infecções.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "candidíase vulvovaginal recorrente",
      "fluconazol",
      "ginecologia"
    ],
    "tip": "Candidíase recorrente: fluconazol 150 mg semanal por 6 meses."
  },
  {
    "id": "ipsemg2025-50",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 12 semanas apresenta sorologia positiva para toxoplasmose. Qual é o próximo passo mais indicado para avaliar a infecção fetal?",
    "options": [
      "Realizar amniocentese para análise do líquido amniótico.",
      "Iniciar tratamento antibiótico profilático.",
      "Suspender qualquer intervenção.",
      "Repetir a sorologia no terceiro trimestre."
    ],
    "correctAnswer": 1,
    "explanation": "Diante de suspeita de toxoplasmose aguda na gestação (IgM e IgG positivas, avidez baixa ou indisponível), inicia-se espiramicina para reduzir a transmissão vertical, enquanto se investiga a infecção fetal (PCR no líquido amniótico após 18 semanas). A banca considerou o início do tratamento 'profilático' (espiramicina) como próximo passo. Na prática, antes de 16 semanas, o ideal é fazer avidez de IgG na mesma amostra: alta avidez indica infecção antiga e dispensa tratamento.",
    "commentary": "Amniocentese (A): só tem boa sensibilidade após 18 semanas e 4 semanas após a infecção; com 12 semanas, não é o próximo passo.\n\nSuspender intervenções (C): pode haver infecção aguda com risco fetal.\n\nRepetir no 3º trimestre (D): atraso inaceitável diante de possível infecção aguda.",
    "reference": "Ministério da Saúde – Protocolo de Notificação e Investigação: Toxoplasmose Gestacional e Congênita (2018)",
    "tags": [
      "toxoplasmose na gestação",
      "espiramicina",
      "pré-natal",
      "obstetrícia"
    ],
    "tip": "Toxo aguda na gestação: espiramicina; PCR no líquido após 18 semanas."
  },
  {
    "id": "ipsemg2025-51",
    "topography": "5.2",
    "topic": "Síndrome HELLP",
    "module": "Ginecologia e Obstetrícia",
    "text": "Na síndrome HELLP, quais são as manifestações clínicas e laboratoriais típicas, e como cada uma contribui para o diagnóstico?",
    "options": [
      "Hiperbilirrubinemia, elevação da creatinina e leucocitose; indicam insuficiência hepática.",
      "Hemólise, elevação de enzimas hepáticas e plaquetopenia; cada um dos componentes reflete uma das letras do acrônimo.",
      "Hipoglicemia, elevação da proteína C reativa e leucocitose; representam inflamação e infecção.",
      "Hematúria, elevação do cálcio sérico e plaquetas elevadas; indicam alteração na coagulação."
    ],
    "correctAnswer": 1,
    "explanation": "HELLP é acrônimo de Hemolysis (hemólise: esquizócitos, DHL ≥ 600 U/L, bilirrubina ≥ 1,2 mg/dL, haptoglobina baixa), Elevated Liver enzymes (AST/ALT ≥ 2 vezes o normal, geralmente ≥ 70 U/L) e Low Platelets (plaquetas < 100.000/mm³). É forma grave de pré-eclâmpsia, com dor em epigástrio/hipocôndrio direito e risco de rotura hepática.",
    "commentary": "Alternativa A: hiperbilirrubinemia e creatinina podem ocorrer, mas leucocitose não faz parte do acrônimo.\n\nAlternativa C: hipoglicemia e PCR não definem HELLP (hipoglicemia sugere esteatose aguda da gravidez).\n\nAlternativa D: hematúria, hipercalcemia e plaquetose não fazem parte do quadro.",
    "reference": "FEBRASGO – Pré-eclâmpsia nos seus diversos aspectos (2021)",
    "tags": [
      "síndrome HELLP",
      "pré-eclâmpsia",
      "obstetrícia"
    ],
    "tip": "HELLP: hemólise + enzimas hepáticas altas + plaquetas < 100 mil."
  },
  {
    "id": "ipsemg2025-52",
    "topography": "5.2",
    "topic": "Diabetes gestacional",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma mulher de 25 anos, grávida de 28 semanas, apresenta glicemia elevada em jejum. Qual teste adicional é indicado para confirmação de diabetes gestacional?",
    "options": [
      "Teste de tolerância à glicose oral com 75 g de glicose.",
      "Hemoglobina glicada.",
      "Exame de urina.",
      "Ultrassonografia fetal."
    ],
    "correctAnswer": 0,
    "explanation": "Entre 24 e 28 semanas, o diagnóstico de diabetes gestacional é feito pelo TOTG com 75 g (jejum ≥ 92, 1 h ≥ 180 ou 2 h ≥ 153 mg/dL; um valor alterado basta). É o teste indicado pela banca. Ressalva: pelo critério brasileiro (OPAS/MS/FEBRASGO 2017), uma glicemia de jejum entre 92 e 125 mg/dL em qualquer momento da gestação já diagnostica DMG sem necessidade de TOTG; se ≥ 126 mg/dL, é diabetes franco.",
    "commentary": "Hemoglobina glicada (B): não é recomendada para diagnosticar DMG (baixa sensibilidade, alterações fisiológicas da gestação).\n\nExame de urina (C): glicosúria é comum na gestação e não diagnostica DMG.\n\nUltrassonografia fetal (D): avalia crescimento e líquido, não confirma diabetes.",
    "reference": "OPAS/MS/FEBRASGO/SBD – Rastreamento e diagnóstico de diabetes mellitus gestacional no Brasil (2017)",
    "tags": [
      "diabetes mellitus gestacional",
      "TOTG",
      "pré-natal",
      "obstetrícia"
    ],
    "tip": "TOTG 75 g: 92 / 180 / 153 (um alterado = DMG)."
  },
  {
    "id": "ipsemg2025-53",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente com história de hipertensão arterial crônica é diagnosticada com pré-eclâmpsia. Qual é a complicação mais temida associada a essa condição?",
    "options": [
      "Diabetes gestacional.",
      "Eclâmpsia.",
      "Hipotireoidismo.",
      "Anemia."
    ],
    "correctAnswer": 1,
    "explanation": "Na pré-eclâmpsia (inclusive sobreposta à hipertensão crônica), a complicação mais temida citada é a eclâmpsia — convulsões tônico-clônicas generalizadas, com risco de morte materna por AVC hemorrágico, aspiração e hipóxia. Outras complicações graves são síndrome HELLP, descolamento de placenta, edema agudo de pulmão e insuficiência renal.",
    "commentary": "Diabetes gestacional (A), hipotireoidismo (C) e anemia (D): não são complicações da pré-eclâmpsia.",
    "reference": "FEBRASGO – Pré-eclâmpsia nos seus diversos aspectos (2021)",
    "tags": [
      "pré-eclâmpsia sobreposta",
      "eclâmpsia",
      "obstetrícia"
    ],
    "tip": "Pré-eclâmpsia: sulfato de magnésio previne eclâmpsia."
  },
  {
    "id": "ipsemg2025-54",
    "topography": "5.2",
    "topic": "Restrição de crescimento fetal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante com 32 semanas de gestação apresenta líquido amniótico reduzido e restrição de crescimento fetal. Qual é o termo para essa condição?",
    "options": [
      "Oligoidrâmnio.",
      "Polidrâmnio.",
      "Anidramnia.",
      "Corioamnionite."
    ],
    "correctAnswer": 0,
    "explanation": "Oligoidrâmnio é a redução do líquido amniótico (ILA ≤ 5 cm ou maior bolsão vertical < 2 cm). Associado à restrição de crescimento fetal, reflete insuficiência placentária com centralização fetal e redução da perfusão renal (menos urina fetal). Exige avaliação da vitalidade com Doppler.",
    "commentary": "Polidrâmnio (B): excesso de líquido (ILA ≥ 25 cm), associado a diabetes e malformações.\n\nAnidramnia (C): ausência completa de líquido.\n\nCorioamnionite (D): infecção das membranas, com febre materna e taquicardia fetal.",
    "reference": "Zugaib – Obstetrícia (5ª ed.); FEBRASGO – Restrição de crescimento fetal",
    "tags": [
      "oligoidrâmnio",
      "restrição de crescimento fetal",
      "obstetrícia"
    ],
    "tip": "RCF + oligoidrâmnio = insuficiência placentária (Doppler)."
  },
  {
    "id": "ipsemg2025-55",
    "topography": "5.1",
    "topic": "Endometriose",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente de 29 anos com diagnóstico de endometriose apresenta dor intensa e infertilidade. Qual é o tratamento inicial recomendado?",
    "options": [
      "Terapia hormonal com anticoncepcional oral.",
      "Antibiótico profilático.",
      "Cirurgia exploradora imediata.",
      "Histerectomia."
    ],
    "correctAnswer": 0,
    "explanation": "Na endometriose sintomática, o tratamento inicial da dor é clínico: progestagênios (dienogeste, desogestrel, SIU-LNG) ou anticoncepcionais combinados, de preferência contínuos, induzindo bloqueio ovariano. Quando o objetivo principal é a infertilidade, a supressão hormonal não melhora a fertilidade; considera-se cirurgia ou reprodução assistida. A banca focou o tratamento inicial da dor.",
    "commentary": "Antibiótico (B): endometriose não é infecciosa.\n\nCirurgia exploradora imediata (C): a cirurgia é indicada em falha do tratamento clínico, endometriomas volumosos, lesões que comprometem órgãos ou infertilidade selecionada, não de forma imediata.\n\nHisterectomia (D): tratamento definitivo para mulheres com prole completa e refratárias, nunca em quem deseja gestar.",
    "reference": "FEBRASGO – Endometriose (2021); ESHRE Guideline: Endometriosis (2022)",
    "tags": [
      "endometriose",
      "tratamento hormonal",
      "ginecologia"
    ],
    "tip": "Endometriose com dor: hormonal contínuo primeiro."
  },
  {
    "id": "ipsemg2025-56",
    "topography": "5.2",
    "topic": "Descolamento prematuro de placenta",
    "module": "Ginecologia e Obstetrícia",
    "text": "Qual é a principal diferença entre placenta prévia e descolamento prematuro de placenta, considerando a apresentação clínica e o manejo?",
    "options": [
      "Placenta prévia causa dor intensa, enquanto descolamento não causa dor.",
      "Descolamento prematuro está associado a sangramento doloroso, enquanto placenta prévia causa sangramento indolor.",
      "Placenta prévia requer parto imediato, enquanto descolamento é manejado de forma expectante.",
      "Descolamento prematuro é indolor e sem risco para o feto."
    ],
    "correctAnswer": 1,
    "explanation": "A principal diferença clínica é a dor: o descolamento prematuro de placenta causa sangramento doloroso (sangue escuro, útero hipertônico, sofrimento fetal, associação com hipertensão), enquanto a placenta prévia causa sangramento indolor, vermelho vivo, de repetição, com útero de tônus normal e feto geralmente bem.",
    "commentary": "Prévia dolorosa e DPP indolor (A) e DPP indolor sem risco fetal (D): invertem as características; o DPP é a principal causa de óbito fetal entre os sangramentos do 3º trimestre.\n\nPrévia exige parto imediato e DPP é expectante (C): é o contrário — o DPP com feto vivo costuma exigir resolução rápida, e a prévia estável admite conduta expectante.",
    "reference": "FEBRASGO – Hemorragias da segunda metade da gestação; Ministério da Saúde – Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "descolamento prematuro de placenta",
      "placenta prévia",
      "hemorragia da segunda metade",
      "obstetrícia"
    ],
    "tip": "DPP dói; prévia não dói."
  },
  {
    "id": "ipsemg2025-57",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma mulher de 33 anos apresenta carcinoma de colo uterino em estágio inicial. Qual é o tratamento de escolha para preservar a fertilidade?",
    "options": [
      "Histerectomia radical.",
      "Conização do colo uterino.",
      "Radioterapia pélvica.",
      "Quimioterapia exclusiva."
    ],
    "correctAnswer": 1,
    "explanation": "No carcinoma de colo uterino em estágio muito inicial (IA1 sem invasão linfovascular), a conização com margens livres é tratamento adequado e preserva a fertilidade. Em estádios IA2–IB1 pequenos (≤ 2 cm), a opção conservadora é a traquelectomia radical com linfadenectomia. A banca, ao falar em 'estágio inicial', considerou a conização.",
    "commentary": "Histerectomia radical (A): tratamento padrão do IB1–IB2, mas elimina a fertilidade.\n\nRadioterapia pélvica (C): causa falência ovariana e impossibilita gestação.\n\nQuimioterapia exclusiva (D): não é tratamento curativo do câncer de colo.",
    "reference": "FIGO – Cancer of the cervix uteri (2018); NCCN – Cervical Cancer",
    "tags": [
      "câncer de colo do útero",
      "preservação da fertilidade",
      "conização",
      "ginecologia oncológica"
    ],
    "tip": "IA1: conização; IA2–IB1 ≤ 2 cm querendo gestar: traquelectomia radical."
  },
  {
    "id": "ipsemg2025-58",
    "topography": "5.2",
    "topic": "Descolamento prematuro de placenta",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 30 semanas com sangramento vaginal e dor uterina é diagnosticada com descolamento prematuro de placenta. Qual é o próximo passo no manejo?",
    "options": [
      "Aguardar o início do trabalho de parto espontâneo.",
      "Administração de corticoides e considerar parto imediato.",
      "Iniciar antibióticos profiláticos.",
      "Realizar cesárea de urgência sem considerar idade gestacional."
    ],
    "correctAnswer": 1,
    "explanation": "No DPP com 30 semanas, a conduta depende do estado materno e fetal. Com feto vivo, a regra é resolver a gestação pela via mais rápida (geralmente cesariana), após estabilização materna; havendo tempo e estabilidade (DPP parcial sem sofrimento), pode-se administrar corticoide para maturação pulmonar (< 34 semanas). A banca valorizou a combinação 'corticoide e considerar parto imediato'.",
    "commentary": "Aguardar trabalho de parto espontâneo (A): o DPP pode progredir rapidamente, com óbito fetal e coagulopatia materna.\n\nAntibiótico profilático (C): não há infecção.\n\nCesárea sem considerar idade gestacional (D): a idade gestacional e a vitalidade orientam medidas como corticoide e preparo neonatal.",
    "reference": "FEBRASGO – Descolamento prematuro de placenta; Zugaib – Obstetrícia (5ª ed.)",
    "tags": [
      "descolamento prematuro de placenta",
      "corticoide antenatal",
      "obstetrícia"
    ],
    "tip": "DPP com feto vivo: estabilizar e resolver; < 34 semanas, corticoide se houver tempo."
  },
  {
    "id": "ipsemg2025-59",
    "topography": "5.1",
    "topic": "Tricomoníase",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 24 anos apresenta corrimento vaginal e prurido. O exame microscópico revela tricomoníase. Qual é o tratamento indicado?",
    "options": [
      "Antifúngico oral.",
      "Metronidazol.",
      "Antibiótico tópico.",
      "Antivirais."
    ],
    "correctAnswer": 1,
    "explanation": "A tricomoníase (Trichomonas vaginalis) é IST com corrimento amarelo-esverdeado, bolhoso, odor fétido, prurido e colo 'em framboesa'. O tratamento é metronidazol oral (2 g em dose única ou 500 mg 12/12 h por 7 dias — este preferido em mulheres), com tratamento obrigatório da parceria sexual e abstinência de álcool.",
    "commentary": "Antifúngico oral (A): trata candidíase.\n\nAntibiótico tópico (C): o tratamento tópico é menos eficaz e não alcança uretra e glândulas.\n\nAntivirais (D): tratam herpes, não protozoários.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "tricomoníase",
      "metronidazol",
      "IST",
      "ginecologia"
    ],
    "tip": "Tricomoníase: metronidazol + tratar a parceria."
  },
  {
    "id": "ipsemg2025-60",
    "topography": "5.1",
    "topic": "Climatério e menopausa",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma mulher de 50 anos apresenta fogachos e sintomas de menopausa. Qual é o tratamento não hormonal recomendado para aliviar os sintomas?",
    "options": [
      "Estrogênios tópicos.",
      "Inibidores Seletivos de Recaptação de Serotonina (ISRS).",
      "Progesterona oral.",
      "Terapia com testosterona."
    ],
    "correctAnswer": 1,
    "explanation": "Para mulheres com sintomas vasomotores que não podem ou não querem usar terapia hormonal, as opções não hormonais com eficácia comprovada incluem ISRS (paroxetina em baixa dose, escitalopram), IRSN (venlafaxina, desvenlafaxina), gabapentina, clonidina e, mais recentemente, fezolinetante (antagonista do receptor de neurocinina 3).",
    "commentary": "Estrogênio tópico (A): é hormonal e trata sobretudo a síndrome geniturinária, não os fogachos.\n\nProgesterona oral (C): é terapia hormonal.\n\nTestosterona (D): hormonal, indicada apenas no desejo sexual hipoativo selecionado.",
    "reference": "The North American Menopause Society – Nonhormone therapy position statement (2023); FEBRASGO",
    "tags": [
      "climatério",
      "sintomas vasomotores",
      "terapia não hormonal",
      "ginecologia"
    ],
    "tip": "Fogachos sem hormônio: ISRS/IRSN, gabapentina, fezolinetante."
  },
  {
    "id": "ipsemg2025-61",
    "topography": "15",
    "topic": "Imunização",
    "module": "Saúde Coletiva",
    "text": "Na avaliação de um programa de vacinação em massa, qual é o papel dos indicadores de cobertura vacinal e como eles influenciam a política de saúde pública?",
    "options": [
      "Medem a eficiência administrativa sem influenciar a política de saúde pública.",
      "Indicam a proporção da população imunizada, auxiliando na identificação de áreas com baixa cobertura para intervenções.",
      "Avaliam a satisfação da população com o sistema de saúde.",
      "Monitoram exclusivamente os custos operacionais."
    ],
    "correctAnswer": 1,
    "explanation": "A cobertura vacinal (doses aplicadas na população-alvo / população-alvo × 100) mostra a proporção de pessoas vacinadas e permite identificar territórios e grupos com baixa cobertura e risco de surtos (bolsões de suscetíveis), orientando intensificações, busca ativa e campanhas. As metas do PNI são de 90–95%, conforme a vacina.",
    "commentary": "Eficiência administrativa sem influência (A), satisfação (C) e custos (D): o indicador mede proteção da população e orienta diretamente a política de imunização.",
    "reference": "Ministério da Saúde – Programa Nacional de Imunizações; RIPSA – Indicadores Básicos para a Saúde no Brasil",
    "tags": [
      "cobertura vacinal",
      "indicadores de saúde",
      "imunizações",
      "saúde coletiva"
    ],
    "tip": "Cobertura baixa = bolsão de suscetíveis = risco de surto."
  },
  {
    "id": "ipsemg2025-62",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Qual é a diferença entre as ações de prevenção primária, secundária e terciária no controle de doenças crônicas?",
    "options": [
      "Prevenção primária visa o tratamento de casos avançados; secundária, o diagnóstico precoce; e terciária, a promoção de saúde.",
      "Prevenção primária evita a ocorrência da doença; secundária detecta precocemente; e terciária reduz complicações.",
      "Prevenção primária foca em tratamento hospitalar; secundária em reabilitação; e terciária em diagnóstico laboratorial.",
      "Todas as fases visam exclusivamente a promoção de saúde sem diagnóstico."
    ],
    "correctAnswer": 1,
    "explanation": "Pelo modelo de Leavell e Clark: prevenção primária evita que a doença ocorra (promoção da saúde e proteção específica, como vacinação e cessação do tabagismo); secundária detecta e trata precocemente (rastreamento, diagnóstico precoce); terciária reduz complicações, sequelas e incapacidades da doença já estabelecida (reabilitação). A quaternária evita danos por intervenções excessivas.",
    "commentary": "Alternativa A: inverte os conceitos — tratamento de casos avançados e reabilitação são terciários; promoção é primária.\n\nAlternativa C: atribui níveis de forma aleatória.\n\nAlternativa D: os níveis incluem diagnóstico e tratamento, não só promoção.",
    "reference": "Leavell & Clark – Medicina Preventiva (1976); Rouquayrol – Epidemiologia & Saúde",
    "tags": [
      "níveis de prevenção",
      "saúde coletiva"
    ],
    "tip": "1ª evita; 2ª detecta cedo; 3ª reduz sequelas; 4ª evita excesso."
  },
  {
    "id": "ipsemg2025-63",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Saúde Coletiva",
    "text": "Uma paciente com histórico de tabagismo é diagnosticada com câncer de pulmão. Em qual nível de prevenção a cessação do tabagismo está incluída?",
    "options": [
      "Prevenção primária.",
      "Prevenção secundária.",
      "Prevenção terciária.",
      "Prevenção quaternária."
    ],
    "correctAnswer": 2,
    "explanation": "Quando o paciente já tem câncer de pulmão, a cessação do tabagismo visa reduzir complicações e progressão (melhora resposta ao tratamento, cicatrização, sobrevida e reduz segundos tumores), caracterizando prevenção terciária. Em quem não tem a doença, parar de fumar seria prevenção primária.",
    "commentary": "Primária (A): seria se a pessoa não tivesse câncer.\n\nSecundária (B): rastreamento e diagnóstico precoce (ex.: TC de baixa dose em tabagistas).\n\nQuaternária (D): evitar intervenções desnecessárias.",
    "reference": "Leavell & Clark – Medicina Preventiva; INCA – Tabagismo",
    "tags": [
      "níveis de prevenção",
      "tabagismo",
      "câncer de pulmão",
      "saúde coletiva"
    ],
    "tip": "Mesma ação muda de nível conforme a doença já existir."
  },
  {
    "id": "ipsemg2025-64",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Em relação aos estudos epidemiológicos, qual é a principal vantagem de um estudo de coorte?",
    "options": [
      "Permite determinar a prevalência de doenças.",
      "Avalia a relação causal entre fatores de risco e o desenvolvimento de doenças.",
      "É o mais econômico entre os estudos epidemiológicos.",
      "Avalia o efeito de tratamento em ensaios clínicos."
    ],
    "correctAnswer": 1,
    "explanation": "O estudo de coorte parte da exposição e acompanha os indivíduos ao longo do tempo para observar o surgimento da doença. Por estabelecer a temporalidade (exposição antes do desfecho) e permitir calcular incidência e risco relativo, é o melhor desenho observacional para avaliar associações causais entre fatores de risco e doenças.",
    "commentary": "Determinar prevalência (A): função do estudo transversal.\n\nO mais econômico (C): coortes são caras e demoradas; estudos ecológicos e transversais são mais baratos.\n\nEfeito de tratamento em ensaios (D): é próprio dos ensaios clínicos (experimentais).",
    "reference": "Medronho – Epidemiologia (2ª ed.)",
    "tags": [
      "estudo de coorte",
      "desenhos de estudo",
      "epidemiologia"
    ],
    "tip": "Coorte: exposição → desfecho; incidência e RR."
  },
  {
    "id": "ipsemg2025-65",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "O uso excessivo de exames de rastreamento em pacientes sem sintomas, que pode levar a danos e tratamentos desnecessários, refere-se a qual conceito?",
    "options": [
      "Prevenção secundária.",
      "Prevenção quaternária.",
      "Prevenção terciária.",
      "Promoção da saúde."
    ],
    "correctAnswer": 1,
    "explanation": "Prevenção quaternária (Jamoulle) é o conjunto de ações para identificar pessoas em risco de sobremedicalização e protegê-las de intervenções desnecessárias ou excessivas, como rastreamentos sem indicação, que levam a sobrediagnóstico, falso-positivos, cascatas de exames e tratamentos com dano.",
    "commentary": "Prevenção secundária (A): rastreamento e diagnóstico precoce com indicação adequada; o uso excessivo é justamente o que a quaternária combate.\n\nTerciária (C): reabilitação e redução de sequelas.\n\nPromoção da saúde (D): ações sobre determinantes e estilo de vida.",
    "reference": "Jamoulle M. – Prevenção quaternária; Norman & Tesser – Prevenção quaternária na APS (Cad Saúde Pública, 2009)",
    "tags": [
      "prevenção quaternária",
      "sobrediagnóstico",
      "atenção primária",
      "saúde coletiva"
    ],
    "tip": "Excesso de exames/rastreamento = prevenção quaternária."
  },
  {
    "id": "ipsemg2025-66",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Em saúde pública, qual é a importância dos indicadores de morbidade e mortalidade para o planejamento de ações e políticas de saúde?",
    "options": [
      "Servem apenas para avaliação econômica de programas.",
      "Permitem identificar as principais causas de adoecimento e morte, orientando ações de prevenção e controle.",
      "Avaliam exclusivamente a qualidade dos serviços hospitalares.",
      "Indicadores de morbidade são dispensáveis para planejamento."
    ],
    "correctAnswer": 1,
    "explanation": "Os indicadores de morbidade (incidência, prevalência, internações) e de mortalidade (coeficientes gerais e específicos, mortalidade proporcional) revelam as principais causas de adoecimento e morte de uma população, permitindo definir prioridades, planejar ações de prevenção e controle e avaliar o impacto de políticas.",
    "commentary": "Apenas avaliação econômica (A), só qualidade hospitalar (C) e morbidade dispensável (D): restringem indevidamente o uso desses indicadores, que são a base do diagnóstico de saúde da população.",
    "reference": "RIPSA – Indicadores Básicos para a Saúde no Brasil (2ª ed., 2008)",
    "tags": [
      "indicadores de saúde",
      "morbidade e mortalidade",
      "planejamento em saúde",
      "saúde coletiva"
    ],
    "tip": "Indicadores de morbimortalidade orientam prioridades."
  },
  {
    "id": "ipsemg2025-67",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "No contexto das doenças crônicas não transmissíveis, qual é o principal objetivo das ações de promoção de saúde?",
    "options": [
      "Reduzir a incidência de doenças infecciosas.",
      "Aumentar a prevalência de condições crônicas para controle populacional.",
      "Melhorar o estilo de vida e reduzir os fatores de risco para doenças crônicas.",
      "Promover o uso de medicamentos de forma generalizada."
    ],
    "correctAnswer": 2,
    "explanation": "Nas doenças crônicas não transmissíveis (cardiovasculares, câncer, diabetes, respiratórias crônicas), a promoção da saúde busca melhorar estilos e condições de vida e reduzir os fatores de risco modificáveis: tabagismo, alimentação inadequada, inatividade física e uso nocivo de álcool, além de ações sobre determinantes sociais (Plano de Ações Estratégicas para DCNT 2021–2030).",
    "commentary": "Doenças infecciosas (A): não são o foco das DCNT.\n\nAumentar a prevalência (B): absurdo.\n\nUso generalizado de medicamentos (D): contraria a promoção da saúde e favorece a medicalização.",
    "reference": "Ministério da Saúde – Plano de Ações Estratégicas para o Enfrentamento das DCNT no Brasil 2021–2030",
    "tags": [
      "doenças crônicas não transmissíveis",
      "promoção da saúde",
      "fatores de risco",
      "saúde coletiva"
    ],
    "tip": "DCNT: fumo, dieta, sedentarismo e álcool são os alvos."
  },
  {
    "id": "ipsemg2025-68",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Qual é a característica principal de um ensaio clínico randomizado?",
    "options": [
      "Avaliar dados de prevalência.",
      "Selecionar participantes baseados em exposição e desfecho.",
      "Dividir aleatoriamente os participantes em grupos para avaliar a eficácia de uma intervenção.",
      "Registrar apenas dados de pacientes hospitalizados."
    ],
    "correctAnswer": 2,
    "explanation": "O ensaio clínico randomizado é um estudo experimental em que os participantes são alocados aleatoriamente entre intervenção e controle. A randomização distribui igualmente os fatores de confusão (conhecidos e desconhecidos), tornando-o o padrão-ouro para avaliar eficácia de intervenções; o cegamento reduz vieses de aferição.",
    "commentary": "Avaliar prevalência (A): estudo transversal.\n\nSelecionar por exposição e desfecho (B): estudos observacionais (coorte parte da exposição; caso-controle, do desfecho).\n\nApenas hospitalizados (D): não é característica definidora.",
    "reference": "Medronho – Epidemiologia (2ª ed.); Fletcher – Epidemiologia Clínica (5ª ed.)",
    "tags": [
      "ensaio clínico randomizado",
      "desenhos de estudo",
      "epidemiologia"
    ],
    "tip": "ECR: randomização controla confundidores."
  },
  {
    "id": "ipsemg2025-69",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Na vigilância epidemiológica, qual é o principal objetivo do sistema de notificação compulsória de doenças?",
    "options": [
      "Coletar dados exclusivamente para estudos acadêmicos.",
      "Identificar e controlar rapidamente surtos e epidemias de doenças de interesse público.",
      "Registrar apenas casos graves que necessitem de internação.",
      "Avaliar o atendimento hospitalar."
    ],
    "correctAnswer": 1,
    "explanation": "A notificação compulsória tem como objetivo principal permitir a detecção oportuna de casos de doenças e agravos de importância para a saúde pública, desencadeando investigação e medidas de controle (bloqueio vacinal, quimioprofilaxia, controle de vetores) para conter surtos e epidemias, além de gerar informação para planejamento.",
    "commentary": "Apenas estudos acadêmicos (A): a finalidade é a ação de saúde pública.\n\nSó casos graves internados (C): a notificação inclui casos suspeitos, ambulatoriais e leves.\n\nAvaliar atendimento hospitalar (D): não é a finalidade.",
    "reference": "Ministério da Saúde – Guia de Vigilância em Saúde (2024)",
    "tags": [
      "notificação compulsória",
      "vigilância epidemiológica",
      "saúde coletiva"
    ],
    "tip": "Notificar = informação para ação."
  },
  {
    "id": "ipsemg2025-70",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "O conceito de “determinantes sociais da saúde” inclui fatores como:",
    "options": [
      "Condições econômicas, ambientais e sociais que influenciam a saúde das pessoas.",
      "Exclusivamente hábitos individuais, como dieta e atividade física.",
      "Apenas a genética da população.",
      "Fatores biológicos isolados."
    ],
    "correctAnswer": 0,
    "explanation": "Determinantes sociais da saúde são as condições em que as pessoas nascem, crescem, vivem, trabalham e envelhecem: renda, educação, emprego, habitação, saneamento, alimentação, ambiente, acesso a serviços, redes sociais e comunitárias. O modelo de Dahlgren e Whitehead (adotado pela CNDSS) os organiza em camadas, dos fatores individuais aos macrodeterminantes.",
    "commentary": "Exclusivamente hábitos individuais (B), apenas genética (C) e fatores biológicos isolados (D): fazem parte do modelo, mas o conceito enfatiza justamente as condições sociais, econômicas e ambientais.",
    "reference": "Comissão Nacional sobre Determinantes Sociais da Saúde – As causas sociais das iniquidades em saúde no Brasil (2008)",
    "tags": [
      "determinantes sociais da saúde",
      "saúde coletiva"
    ],
    "tip": "Determinantes sociais: onde se nasce, vive e trabalha."
  },
  {
    "id": "ipsemg2025-71",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Em epidemiologia, qual é a diferença entre Risco Relativo (RR) e Odds Ratio (OR), e em quais estudos cada um é mais comumente utilizado?",
    "options": [
      "O RR é usado para estudos de coorte, enquanto o OR é utilizado em estudos de caso-controle.",
      "Ambos são aplicáveis apenas em estudos transversais.",
      "O OR é utilizado para medir a prevalência de doenças, enquanto o RR mede a incidência.",
      "Ambos são aplicáveis exclusivamente em estudos de intervenção."
    ],
    "correctAnswer": 0,
    "explanation": "O risco relativo (incidência nos expostos / incidência nos não expostos) é calculado em estudos de coorte (e ensaios clínicos), que medem incidência. No caso-controle, como os participantes são selecionados pelo desfecho, não se calcula incidência e usa-se a odds ratio (razão de chances de exposição), que se aproxima do RR quando a doença é rara.",
    "commentary": "Apenas transversais (B): no transversal calcula-se razão de prevalências (ou OR de prevalência).\n\nOR mede prevalência e RR incidência (C): a OR é medida de associação, não de frequência.\n\nSó estudos de intervenção (D): RR é usado em coortes e ECR; OR em caso-controle.",
    "reference": "Medronho – Epidemiologia (2ª ed.)",
    "tags": [
      "risco relativo",
      "odds ratio",
      "medidas de associação",
      "epidemiologia"
    ],
    "tip": "Coorte → RR; caso-controle → OR."
  },
  {
    "id": "ipsemg2025-72",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Saúde Coletiva",
    "text": "Qual é a principal finalidade de um programa de rastreamento de câncer de colo do útero?",
    "options": [
      "Detectar câncer em estágio avançado.",
      "Reduzir a incidência e a mortalidade por meio da detecção precoce de lesões precursoras.",
      "Tratar lesões infecciosas sem relação com câncer.",
      "Avaliar a resposta a tratamentos oncológicos."
    ],
    "correctAnswer": 1,
    "explanation": "O rastreamento do câncer do colo do útero (citologia oncótica ou, mais recentemente, teste de DNA-HPV) busca detectar lesões precursoras (NIC 2/3) e tratá-las antes da progressão, reduzindo a incidência e a mortalidade pelo câncer. No Brasil, o público-alvo da citologia são mulheres de 25 a 64 anos, a cada 3 anos após dois exames anuais normais.",
    "commentary": "Detectar câncer avançado (A): o objetivo é exatamente o oposto.\n\nTratar lesões infecciosas sem relação com câncer (C): não é o propósito do programa.\n\nAvaliar resposta a tratamentos (D): é seguimento oncológico, não rastreamento.",
    "reference": "INCA/MS – Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero (2016)",
    "tags": [
      "rastreamento do câncer de colo do útero",
      "prevenção secundária",
      "saúde coletiva"
    ],
    "tip": "Rastrear colo = achar e tratar NIC antes do câncer."
  },
  {
    "id": "ipsemg2025-73",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Em uma população exposta a um fator de risco específico, o que significa um risco atribuível elevado?",
    "options": [
      "Que o fator de risco tem pouca influência na população.",
      "Que uma grande proporção dos casos de doença pode ser evitada pela remoção do fator de risco.",
      "Que a doença é exclusivamente causada por esse fator.",
      "Que o fator de risco não está associado à doença."
    ],
    "correctAnswer": 1,
    "explanation": "O risco atribuível (diferença de riscos entre expostos e não expostos) e sua fração atribuível populacional indicam quanto da doença se deve ao fator de risco. Risco atribuível elevado significa que uma grande proporção dos casos poderia ser evitada com a remoção do fator — medida útil para priorizar intervenções de saúde pública.",
    "commentary": "Pouca influência (A) e sem associação (D): contrariam o significado de risco atribuível alto.\n\nCausa exclusiva (C): a doença pode ter outras causas; o risco atribuível indica a parcela atribuível ao fator, não exclusividade.",
    "reference": "Medronho – Epidemiologia (2ª ed.); Rouquayrol – Epidemiologia & Saúde",
    "tags": [
      "risco atribuível",
      "medidas de impacto",
      "epidemiologia"
    ],
    "tip": "Risco atribuível alto = muitos casos evitáveis removendo o fator."
  },
  {
    "id": "ipsemg2025-74",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Na formulação de uma política de saúde, qual é o papel das análises de custo-efetividade?",
    "options": [
      "Determinar quais tratamentos são mais lucrativos.",
      "Avaliar o impacto econômico e a eficácia de intervenções para otimizar recursos.",
      "Medir a satisfação do paciente com o tratamento recebido.",
      "Promover o uso indiscriminado de novas tecnologias."
    ],
    "correctAnswer": 1,
    "explanation": "A análise de custo-efetividade compara intervenções pelo custo por unidade de desfecho em saúde (anos de vida ganhos, QALY), expresso pela razão de custo-efetividade incremental. No SUS, subsidia decisões de incorporação de tecnologias (CONITEC), buscando o maior benefício com recursos limitados.",
    "commentary": "Mais lucrativos (A): o objetivo é eficiência em saúde, não lucro.\n\nSatisfação do paciente (C): não é o desfecho dessa análise.\n\nUso indiscriminado de tecnologias (D): ao contrário, a análise racionaliza a incorporação.",
    "reference": "Ministério da Saúde – Diretrizes Metodológicas: Diretriz de Avaliação Econômica (2ª ed., 2014)",
    "tags": [
      "avaliação econômica em saúde",
      "custo-efetividade",
      "CONITEC",
      "saúde coletiva"
    ],
    "tip": "Custo-efetividade = custo por desfecho em saúde (CONITEC)."
  },
  {
    "id": "ipsemg2025-75",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Em um programa de controle de doenças infecciosas, qual é o objetivo principal da quarentena?",
    "options": [
      "Promover a imunização ativa da população exposta.",
      "Isolar e monitorar indivíduos que foram expostos ao patógeno para evitar a propagação da infecção.",
      "Diagnosticar pacientes já sintomáticos.",
      "Aumentar a taxa de mortalidade da doença."
    ],
    "correctAnswer": 1,
    "explanation": "Quarentena é a restrição de atividades e o monitoramento de pessoas saudáveis expostas a um agente infeccioso durante o período de incubação, para impedir a transmissão caso adoeçam. Difere do isolamento, que separa pessoas já doentes/infectadas.",
    "commentary": "Imunização ativa (A): é vacinação.\n\nDiagnosticar sintomáticos (C): os sintomáticos são isolados e investigados; quarentena é para expostos assintomáticos.\n\nAumentar mortalidade (D): absurdo.",
    "reference": "Ministério da Saúde – Guia de Vigilância em Saúde (2024)",
    "tags": [
      "quarentena",
      "isolamento",
      "controle de doenças transmissíveis",
      "saúde coletiva"
    ],
    "tip": "Quarentena = expostos sãos; isolamento = doentes."
  },
  {
    "id": "ipsemg2025-76",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Quais são as principais características de um sistema de vigilância epidemiológica eficiente e como ele contribui para o controle de surtos?",
    "options": [
      "Um sistema de vigilância eficiente depende exclusivamente de coleta passiva de dados, sem ações preventivas.",
      "Deve incluir coleta de dados em tempo real, resposta rápida a surtos e análise contínua de informações para prevenção e controle.",
      "Foca apenas na notificação de doenças infecciosas em hospitais, sem abrangência na comunidade.",
      "É composto exclusivamente por ações de intervenção durante surtos."
    ],
    "correctAnswer": 1,
    "explanation": "Um sistema de vigilância epidemiológica eficiente combina coleta oportuna e contínua de dados (passiva e ativa), análise e interpretação sistemáticas, divulgação da informação e resposta rápida, recomendando e executando medidas de prevenção e controle. Atributos avaliados incluem oportunidade, sensibilidade, representatividade, simplicidade e flexibilidade.",
    "commentary": "Exclusivamente passiva (A): a vigilância ativa é essencial em várias situações e o sistema deve gerar ação.\n\nSó hospitais (C): a vigilância abrange toda a rede e a comunidade.\n\nSó intervenção em surtos (D): a vigilância é contínua, inclusive fora de surtos.",
    "reference": "Ministério da Saúde – Guia de Vigilância em Saúde (2024); CDC – Updated Guidelines for Evaluating Public Health Surveillance Systems",
    "tags": [
      "vigilância epidemiológica",
      "controle de surtos",
      "saúde coletiva"
    ],
    "tip": "Vigilância: informação contínua para ação rápida."
  },
  {
    "id": "ipsemg2025-77",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "No contexto da promoção de saúde, qual é o papel das ações intersetoriais?",
    "options": [
      "Isolar as ações de saúde em setores específicos, como hospitais.",
      "Coordenar ações entre diversos setores (saúde, educação, trabalho) para abordar os determinantes sociais da saúde.",
      "Concentrar os recursos exclusivamente em tratamento médico.",
      "Evitar a participação de setores fora do sistema de saúde."
    ],
    "correctAnswer": 1,
    "explanation": "A intersetorialidade articula saúde, educação, assistência social, trabalho, saneamento, habitação e outros setores para agir sobre os determinantes sociais da saúde, que estão em grande parte fora do setor saúde. É eixo da Política Nacional de Promoção da Saúde (ex.: Programa Saúde na Escola).",
    "commentary": "Isolar ações em hospitais (A), concentrar em tratamento médico (C) e evitar outros setores (D): são o oposto da intersetorialidade.",
    "reference": "Ministério da Saúde – Política Nacional de Promoção da Saúde (PNPS, 2014/2018)",
    "tags": [
      "intersetorialidade",
      "promoção da saúde",
      "determinantes sociais da saúde",
      "saúde coletiva"
    ],
    "tip": "Intersetorial = saúde + educação + assistência + saneamento…"
  },
  {
    "id": "ipsemg2025-78",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Um estudo revela que 90% dos casos de uma doença estão concentrados em uma área geográfica específica. Qual é o termo epidemiológico utilizado para descrever essa situação?",
    "options": [
      "Endemia.",
      "Epidemia.",
      "Pandemia.",
      "Surto."
    ],
    "correctAnswer": 0,
    "explanation": "Endemia é a ocorrência habitual de uma doença em uma área geográfica delimitada, com incidência relativamente constante e esperada. A banca associou a concentração da doença em uma área específica ao conceito de endemia. O enunciado é impreciso (não informa se a frequência é estável ou se houve aumento), mas, entre as alternativas, endemia é a que traduz o caráter geograficamente restrito e habitual.",
    "commentary": "Epidemia (B): aumento da incidência acima do esperado (limiar endêmico) em um período.\n\nPandemia (C): epidemia de grande extensão, atingindo vários países/continentes.\n\nSurto (D): epidemia localizada, em grupo restrito (escola, hospital), com casos relacionados no tempo.",
    "reference": "Rouquayrol – Epidemiologia & Saúde (8ª ed.); Medronho – Epidemiologia (2ª ed.)",
    "tags": [
      "endemia",
      "epidemia",
      "distribuição das doenças",
      "epidemiologia"
    ],
    "tip": "Endemia = habitual e esperada numa área; epidemia = acima do esperado."
  },
  {
    "id": "ipsemg2025-79",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Em qual situação é recomendada a vacinação de bloqueio?",
    "options": [
      "Em resposta a um surto de uma doença evitável por vacina, para impedir a propagação.",
      "Em campanhas de vacinação de rotina em todo o país.",
      "Exclusivamente em crianças menores de 5 anos.",
      "Para controle de doenças não transmissíveis."
    ],
    "correctAnswer": 0,
    "explanation": "A vacinação de bloqueio é feita diante de caso suspeito ou surto de doença imunoprevenível (sarampo, rubéola, varicela, difteria, coqueluche, febre amarela etc.), vacinando seletivamente os contatos suscetíveis na área de circulação do caso, em até 72 horas para o sarampo, para interromper a cadeia de transmissão.",
    "commentary": "Campanhas de rotina (B): são vacinações de massa/indiscriminadas, não bloqueio.\n\nSó menores de 5 anos (C): o bloqueio abrange todos os contatos suscetíveis, independentemente da idade (respeitando indicações).\n\nDoenças não transmissíveis (D): não há bloqueio sem transmissão.",
    "reference": "Ministério da Saúde – Guia de Vigilância em Saúde (2024)",
    "tags": [
      "vacinação de bloqueio",
      "vigilância epidemiológica",
      "imunizações",
      "saúde coletiva"
    ],
    "tip": "Bloqueio vacinal: contatos de caso suspeito, rápido (sarampo: 72 h)."
  },
  {
    "id": "ipsemg2025-80",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Qual é o objetivo principal das ações de prevenção quaternária?",
    "options": [
      "Promover a medicalização excessiva para prevenção de doenças.",
      "Evitar intervenções desnecessárias e proteger o paciente de danos relacionados ao excesso de exames e tratamentos.",
      "Focar apenas em intervenções farmacológicas preventivas.",
      "Introduzir novos medicamentos sem estudos adicionais."
    ],
    "correctAnswer": 1,
    "explanation": "A prevenção quaternária visa evitar intervenções médicas desnecessárias e proteger o paciente dos danos do excesso de exames, rastreamentos, diagnósticos e tratamentos (sobremedicalização), propondo alternativas eticamente aceitáveis e priorizando o 'primum non nocere'.",
    "commentary": "Promover medicalização (A), focar só em fármacos (C) e introduzir medicamentos sem estudos (D): são justamente o que a prevenção quaternária busca evitar.",
    "reference": "Jamoulle M. – Prevenção quaternária; SBMFC",
    "tags": [
      "prevenção quaternária",
      "sobremedicalização",
      "atenção primária",
      "saúde coletiva"
    ],
    "tip": "P4: primeiro não causar dano."
  },
  {
    "id": "ipsemg2025-81",
    "topography": "11",
    "topic": "Desnutrição",
    "module": "Pediatria",
    "text": "Na avaliação da desnutrição infantil, quais são os principais indicadores antropométricos utilizados, e como cada um contribui para o diagnóstico?",
    "options": [
      "Peso e altura apenas, sem comparação com referências de crescimento.",
      "Peso para a idade, altura para a idade e índice de massa corporal, que indicam desnutrição aguda, crônica e obesidade.",
      "Altura para a idade exclusivamente, desconsiderando o peso.",
      "Medidas de perímetro cefálico e envergadura dos braços."
    ],
    "correctAnswer": 1,
    "explanation": "A avaliação nutricional infantil usa índices antropométricos comparados às curvas da OMS (escore-z): peso para idade (estado nutricional global), estatura para idade (déficit indica desnutrição crônica — baixa estatura), peso para estatura e IMC para idade (déficit indica desnutrição aguda — magreza; excesso indica sobrepeso/obesidade).",
    "commentary": "Peso e altura sem referência (A): sem comparação com curvas padronizadas, não há classificação.\n\nApenas estatura para idade (C): só detecta desnutrição crônica.\n\nPerímetro cefálico e envergadura (D): o PC avalia crescimento cerebral até 2 anos, não estado nutricional.",
    "reference": "Ministério da Saúde – Orientações para coleta e análise de dados antropométricos (SISVAN, 2011); OMS (2006/2007)",
    "tags": [
      "avaliação nutricional",
      "curvas de crescimento",
      "desnutrição infantil",
      "pediatria"
    ],
    "tip": "Estatura/idade baixa = crônica; IMC ou peso/estatura baixo = aguda."
  },
  {
    "id": "ipsemg2025-82",
    "topography": "11",
    "topic": "Sepse neonatal",
    "module": "Pediatria",
    "text": "Quais são os critérios clínicos para diagnóstico de sepse neonatal, e qual é a importância de sua identificação precoce?",
    "options": [
      "Febre, taquicardia e irritabilidade, com baixa importância clínica.",
      "Hipotermia, letargia e apneia, indicando necessidade de tratamento imediato devido ao risco de complicações graves.",
      "Tosse, febre e dor de garganta, indicando infecção leve.",
      "Úlceras na boca e diarreia, que sugerem doenças virais."
    ],
    "correctAnswer": 1,
    "explanation": "A sepse neonatal tem manifestações inespecíficas: instabilidade térmica (hipotermia é mais comum que febre em RN, sobretudo prematuros), letargia/hipoatividade, apneia, dificuldade alimentar, desconforto respiratório, má perfusão, icterícia e distensão abdominal. A identificação precoce é crucial, pois a progressão para choque e meningite é rápida; inicia-se antibiótico empírico (ampicilina + gentamicina na precoce) após culturas.",
    "commentary": "Febre, taquicardia e irritabilidade de baixa importância (A): a sepse neonatal é grave e de alta mortalidade.\n\nTosse e dor de garganta (C): sintomas de IVAS em crianças maiores.\n\nÚlceras orais e diarreia (D): sugerem outras infecções virais, não os sinais típicos de sepse.",
    "reference": "Ministério da Saúde – Atenção à Saúde do Recém-Nascido, vol. 2 (2014); SBP",
    "tags": [
      "sepse neonatal",
      "neonatologia",
      "pediatria"
    ],
    "tip": "RN: sepse dá hipotermia, letargia e apneia — tratar cedo."
  },
  {
    "id": "ipsemg2025-83",
    "topography": "11",
    "module": "Pediatria",
    "text": "Uma criança apresenta febre alta e súbita, lesões na boca e erupção vesicular nas mãos e nos pés. Qual é o diagnóstico mais provável?",
    "options": [
      "Varicela.",
      "Doença mão-pé-boca.",
      "Escarlatina.",
      "Mononucleose infecciosa."
    ],
    "correctAnswer": 1,
    "explanation": "Febre seguida de lesões orais (vesículas e úlceras em mucosa, língua e palato) e erupção vesicular/papular em mãos, pés (palmas e plantas) e às vezes nádegas: doença mão-pé-boca, causada por enterovírus (Coxsackie A16, enterovírus 71). Acomete principalmente menores de 5 anos, é autolimitada e trata-se com sintomáticos e hidratação.",
    "commentary": "Varicela (A): vesículas em diferentes estágios, de distribuição centrípeta (tronco), com prurido; palmas e plantas geralmente poupadas.\n\nEscarlatina (C): exantema micropapular áspero ('lixa'), língua em framboesa, sinal de Pastia, com faringite estreptocócica.\n\nMononucleose (D): febre, faringite exsudativa, linfadenopatia e esplenomegalia.",
    "reference": "Ministério da Saúde – Doença mão-pé-boca; SBP – Doenças exantemáticas",
    "tags": [
      "doença mão-pé-boca",
      "enterovírus",
      "doenças exantemáticas",
      "pediatria"
    ],
    "tip": "Vesículas em boca + mãos + pés = Coxsackie."
  },
  {
    "id": "ipsemg2025-84",
    "topography": "3.1",
    "topic": "Doença celíaca",
    "module": "Pediatria",
    "text": "Criança de 3 anos com história de diarreia crônica e distensão abdominal é diagnosticada com má absorção. Qual exame é indicado para diagnóstico de doença celíaca?",
    "options": [
      "Radiografia de abdome.",
      "Teste de intolerância à lactose.",
      "Dosagem de anticorpos anti-transglutaminase.",
      "Ultrassonografia abdominal."
    ],
    "correctAnswer": 2,
    "explanation": "Para diagnóstico de doença celíaca, o exame inicial é a dosagem de anticorpo antitransglutaminase tecidual IgA (com IgA total, para excluir deficiência de IgA), realizada em vigência de dieta com glúten. A confirmação é feita por biópsia duodenal; em crianças com anti-tTG > 10 vezes o limite superior e antiendomísio positivo, a ESPGHAN permite diagnóstico sem biópsia.",
    "commentary": "Radiografia de abdome (A) e ultrassonografia (D): não diagnosticam doença celíaca.\n\nTeste de intolerância à lactose (B): a intolerância à lactose pode ser secundária à celíaca, mas o teste não diagnostica a doença de base.",
    "reference": "ESPGHAN – Guidelines for diagnosing coeliac disease (2020); Ministério da Saúde – PCDT Doença Celíaca",
    "tags": [
      "doença celíaca",
      "antitransglutaminase",
      "gastroenterologia pediátrica",
      "pediatria"
    ],
    "tip": "Celíaca: anti-tTG IgA + IgA total, com glúten na dieta."
  },
  {
    "id": "ipsemg2025-85",
    "topography": "11",
    "topic": "Síndrome do desconforto respiratório neonatal",
    "module": "Pediatria",
    "text": "Um recém-nascido com gemência e dificuldade respiratória é diagnosticado com síndrome do desconforto respiratório neonatal. Qual é o tratamento inicial mais indicado?",
    "options": [
      "Administração de surfactante exógeno.",
      "Uso de antibióticos profiláticos.",
      "Ventilação não invasiva apenas.",
      "Nutrição parenteral imediata."
    ],
    "correctAnswer": 2,
    "explanation": "Na síndrome do desconforto respiratório do recém-nascido (deficiência de surfactante no prematuro), a estratégia inicial atual é o suporte não invasivo com CPAP precoce desde a sala de parto. O surfactante é administrado se houver piora, com necessidade de FiO₂ > 30% em CPAP de 6 cmH₂O, preferencialmente por técnica minimamente invasiva (LISA/MIST). A banca considerou a ventilação não invasiva como tratamento inicial.",
    "commentary": "Surfactante exógeno (A): é fundamental, mas indicado de forma seletiva (FiO₂ > 30% em CPAP) — o uso profilático rotineiro foi abandonado; daí a banca não o considerar o passo inicial.\n\nAntibióticos profiláticos (B): podem ser indicados se houver risco infeccioso, mas não tratam a SDR.\n\nNutrição parenteral imediata (D): é suporte complementar, não tratamento da insuficiência respiratória.",
    "reference": "European Consensus Guidelines on the Management of RDS (2022); SBP – Reanimação do prematuro < 34 semanas (2022)",
    "tags": [
      "síndrome do desconforto respiratório do recém-nascido",
      "CPAP",
      "surfactante",
      "neonatologia"
    ],
    "tip": "SDR: CPAP precoce; surfactante se FiO₂ > 30%."
  },
  {
    "id": "ipsemg2025-86",
    "topography": "11",
    "topic": "Asma infantil",
    "module": "Pediatria",
    "text": "No manejo da asma em crianças, quais são os principais fatores de risco para exacerbações graves e como o tratamento profilático pode prevenir crises?",
    "options": [
      "Fatores de risco incluem apenas infecções virais; o tratamento profilático não é recomendado.",
      "História de asma grave, exposição a alérgenos e infecções respiratórias; o tratamento profilático com corticoides inalatórios reduz exacerbações.",
      "Apenas fatores ambientais; o uso de broncodilatadores de ação curta previne crises.",
      "Exposição ao tabagismo passivo apenas; o tratamento profilático com corticoides sistêmicos é essencial."
    ],
    "correctAnswer": 1,
    "explanation": "Fatores de risco para exacerbações graves de asma em crianças incluem crises graves prévias (internação, UTI, intubação), sintomas não controlados, uso excessivo de broncodilatador de resgate, baixa adesão, exposição a alérgenos e fumaça de tabaco e infecções virais. O tratamento de manutenção com corticoide inalatório reduz inflamação, exacerbações, internações e mortalidade.",
    "commentary": "Só infecções virais e sem profilaxia (A): há múltiplos fatores e o corticoide inalatório é a base do controle.\n\nSABA previne crises (C): o broncodilatador de curta ação alivia sintomas, mas não previne exacerbações; o uso isolado aumenta risco.\n\nCorticoide sistêmico como profilaxia (D): é usado nas crises, não como manutenção (efeitos adversos).",
    "reference": "GINA – Global Strategy for Asthma Management and Prevention (2024); SBP",
    "tags": [
      "asma",
      "corticoide inalatório",
      "pneumologia pediátrica",
      "pediatria"
    ],
    "tip": "Asma: corticoide inalatório previne crises; SABA só alivia."
  },
  {
    "id": "ipsemg2025-87",
    "topography": "11",
    "topic": "Convulsão febril",
    "module": "Pediatria",
    "text": "Uma criança de 2 anos apresenta febre alta e convulsão febril. Qual é a conduta inicial mais apropriada?",
    "options": [
      "Administrar antitérmico e monitorar.",
      "Iniciar anticonvulsivante de longo prazo.",
      "Indicar punção lombar imediata.",
      "Realizar tomografia de crânio de emergência."
    ],
    "correctAnswer": 0,
    "explanation": "Na crise convulsiva febril simples em criança de 2 anos (já cessada), a conduta é tratar a febre e sua causa, observar e orientar a família. Se a crise durar mais de 5 minutos, usa-se benzodiazepínico. Não há indicação de anticonvulsivante contínuo nem exames de imagem de rotina; punção lombar apenas com sinais meníngeos ou suspeita de infecção do SNC (mais considerada em < 12 meses).",
    "commentary": "Anticonvulsivante de longo prazo (B): não indicado na crise febril simples; os riscos superam os benefícios.\n\nPunção lombar imediata (C): só com suspeita clínica de meningite.\n\nTC de emergência (D): sem sinais focais ou rebaixamento persistente, não há indicação.",
    "reference": "AAP – Febrile Seizures: Guideline for the Neurodiagnostic Evaluation (2011) e Long-term Management (2008); SBP",
    "tags": [
      "crise febril",
      "convulsão febril simples",
      "neurologia pediátrica",
      "pediatria"
    ],
    "tip": "Crise febril simples: antitérmico, observar, tranquilizar."
  },
  {
    "id": "ipsemg2025-88",
    "topography": "11",
    "topic": "Calendário vacinal",
    "module": "Pediatria",
    "text": "Qual é a vacina indicada ao nascimento para prevenção de tuberculose em áreas de alta prevalência?",
    "options": [
      "Vacina BCG.",
      "Vacina DTP.",
      "Vacina pneumocócica.",
      "Vacina tríplice viral."
    ],
    "correctAnswer": 0,
    "explanation": "A vacina BCG (bacilo de Calmette-Guérin, cepa atenuada de Mycobacterium bovis) é aplicada ao nascer, em dose única intradérmica no braço direito, e protege principalmente contra as formas graves de tuberculose na infância (miliar e meníngea). Pode ser aplicada até os 4 anos, 11 meses e 29 dias em não vacinados.",
    "commentary": "DTP (B): difteria, tétano e coqueluche, a partir de 2 meses (pentavalente).\n\nPneumocócica (C): pneumococo, aos 2, 4 e 12 meses.\n\nTríplice viral (D): sarampo, caxumba e rubéola, aos 12 meses.",
    "reference": "Ministério da Saúde – Calendário Nacional de Vacinação (2024/2025)",
    "tags": [
      "vacina BCG",
      "tuberculose",
      "imunizações",
      "pediatria"
    ],
    "tip": "BCG ao nascer: protege das formas graves (miliar e meníngea)."
  },
  {
    "id": "ipsemg2025-89",
    "topography": "11",
    "topic": "Desidratação",
    "module": "Pediatria",
    "text": "Um lactente apresenta sintomas de diarreia e sinais de desidratação leve. Qual é a recomendação inicial de reidratação?",
    "options": [
      "Reidratação venosa com solução salina.",
      "Reidratação oral com Soro de Reidratação Oral (SRO).",
      "Administração de antibióticos profiláticos.",
      "Reidratação com suco de frutas."
    ],
    "correctAnswer": 1,
    "explanation": "Na desidratação leve a moderada ('alguma desidratação', Plano B), a reidratação deve ser oral com sais de reidratação oral (SRO de osmolaridade reduzida), 50–100 mL/kg em 4–6 horas na unidade de saúde, reavaliando periodicamente. A via venosa fica para desidratação grave, falha da TRO, vômitos incoercíveis ou íleo.",
    "commentary": "Reidratação venosa (A): reservada à desidratação grave (Plano C) ou falha da via oral.\n\nAntibióticos (C): não indicados de rotina na diarreia aguda.\n\nSuco de frutas (D): hiperosmolar, pode piorar a diarreia; não repõe eletrólitos adequadamente.",
    "reference": "Ministério da Saúde – Manejo do paciente com diarreia (2023); OMS",
    "tags": [
      "diarreia aguda",
      "desidratação",
      "terapia de reidratação oral",
      "pediatria"
    ],
    "tip": "Desidratação leve/moderada: SRO (Plano B)."
  },
  {
    "id": "ipsemg2025-90",
    "topography": "1.3",
    "topic": "Amigdalite/faringoamigdalite",
    "module": "Pediatria",
    "text": "Criança de 5 anos com febre e dor de garganta é diagnosticada com faringite estreptocócica. Qual é o antibiótico de primeira linha indicado?",
    "options": [
      "Amoxicilina.",
      "Azitromicina.",
      "Cefalexina.",
      "Claritromicina."
    ],
    "correctAnswer": 0,
    "explanation": "Na faringoamigdalite estreptocócica (S. pyogenes), o tratamento de primeira linha é penicilina: amoxicilina oral por 10 dias ou penicilina G benzatina IM em dose única. O objetivo principal é prevenir febre reumática, além de reduzir sintomas, transmissão e complicações supurativas. Macrolídeos ficam para alérgicos à penicilina.",
    "commentary": "Azitromicina (B) e claritromicina (D): alternativas para alérgicos; há resistência crescente do estreptococo a macrolídeos.\n\nCefalexina (C): cefalosporina de 1ª geração, eficaz, mas reservada a alérgicos sem reação anafilática; não é primeira linha.",
    "reference": "SBP – Faringoamigdalites agudas; AHA – Prevention of Rheumatic Fever (2009)",
    "tags": [
      "faringite estreptocócica",
      "amoxicilina",
      "febre reumática",
      "pediatria"
    ],
    "tip": "Faringite estreptocócica: amoxicilina 10 dias ou benzatina."
  },
  {
    "id": "ipsemg2025-91",
    "topography": "11",
    "topic": "Desenvolvimento neuropsicomotor",
    "module": "Pediatria",
    "text": "Quais são os principais sinais de alerta para suspeita de autismo em uma criança de 2 anos, e qual é a importância da intervenção precoce?",
    "options": [
      "Dificuldade apenas em caminhar, sem impacto no desenvolvimento social; intervenção precoce não é essencial.",
      "Atraso na fala, dificuldade em interação social e movimentos repetitivos; a intervenção precoce melhora o desenvolvimento social e comportamental.",
      "Febre persistente e falta de apetite; a intervenção precoce previne doenças infecciosas.",
      "Atraso no controle esfincteriano; intervenção precoce evita a regressão do desenvolvimento motor."
    ],
    "correctAnswer": 1,
    "explanation": "Sinais de alerta para transtorno do espectro autista aos 2 anos incluem atraso ou ausência de fala, pouco contato visual, não responder ao nome, ausência de atenção compartilhada e de apontar, brincadeira pouco funcional, interesses restritos e movimentos repetitivos (estereotipias). O rastreio com M-CHAT-R/F é recomendado entre 16 e 30 meses, e a intervenção precoce (antes dos 3 anos) melhora comunicação, interação social e comportamento.",
    "commentary": "Só dificuldade de caminhar (A): o TEA afeta comunicação e interação social, e a intervenção precoce é essencial.\n\nFebre e falta de apetite (C): não são sinais de TEA.\n\nControle esfincteriano (D): não é sinal de alerta específico.",
    "reference": "SBP – Manual de Orientação: Transtorno do Espectro do Autismo (2019); Ministério da Saúde – Diretrizes de Atenção à Reabilitação da Pessoa com TEA",
    "tags": [
      "transtorno do espectro autista",
      "M-CHAT",
      "desenvolvimento infantil",
      "pediatria"
    ],
    "tip": "TEA: rastrear com M-CHAT entre 16 e 30 meses."
  },
  {
    "id": "ipsemg2025-92",
    "topography": "9",
    "topic": "Anemia hemolítica",
    "module": "Pediatria",
    "text": "Criança de 3 meses apresenta palidez, icterícia e hepatoesplenomegalia. Qual é o diagnóstico mais provável?",
    "options": [
      "Infecção viral leve.",
      "Anemia hemolítica congênita.",
      "Deficiência de vitamina D.",
      "Hipotireoidismo congênito."
    ],
    "correctAnswer": 1,
    "explanation": "Lactente com palidez (anemia), icterícia (hiperbilirrubinemia indireta) e hepatoesplenomegalia (hematopoese extramedular e sequestro de hemácias) sugere anemia hemolítica congênita, como esferocitose hereditária, deficiência de G6PD, deficiência de piruvato-quinase ou hemoglobinopatias (talassemia major manifesta-se a partir de 3–6 meses).",
    "commentary": "Infecção viral leve (A): não explica a tríade anemia + icterícia + visceromegalia.\n\nDeficiência de vitamina D (C): causa raquitismo, sem hemólise.\n\nHipotireoidismo congênito (D): pode prolongar a icterícia, mas cursa com hipotonia, macroglossia, hérnia umbilical e constipação, sem hepatoesplenomegalia.",
    "reference": "Nelson – Tratado de Pediatria (21ª ed.), cap. Anemias hemolíticas",
    "tags": [
      "anemia hemolítica",
      "esferocitose hereditária",
      "hematologia pediátrica",
      "pediatria"
    ],
    "tip": "Palidez + icterícia + esplenomegalia = hemólise."
  },
  {
    "id": "ipsemg2025-93",
    "topography": "1.3",
    "topic": "Amigdalite/faringoamigdalite",
    "module": "Pediatria",
    "text": "Uma criança com suspeita de infecção por mononucleose apresenta fadiga intensa e linfadenopatia generalizada. Qual é o agente etiológico mais provável?",
    "options": [
      "Citomegalovírus.",
      "Epstein-Barr vírus.",
      "Streptococcus pyogenes.",
      "Varicela-zoster vírus."
    ],
    "correctAnswer": 1,
    "explanation": "A mononucleose infecciosa é causada principalmente pelo vírus Epstein-Barr (EBV, herpesvírus 4): febre, faringite (muitas vezes exsudativa), linfadenopatia generalizada (sobretudo cervical posterior), esplenomegalia e fadiga intensa, com linfocitose atípica. Amoxicilina pode desencadear exantema.",
    "commentary": "Citomegalovírus (A): causa síndrome mononucleose-símile, geralmente com menos faringite e linfadenopatia.\n\nStreptococcus pyogenes (C): faringite bacteriana, sem linfadenopatia generalizada e esplenomegalia.\n\nVaricela-zóster (D): exantema vesicular.",
    "reference": "Nelson – Tratado de Pediatria (21ª ed.), cap. Vírus Epstein-Barr",
    "tags": [
      "mononucleose infecciosa",
      "vírus Epstein-Barr",
      "infectologia pediátrica",
      "pediatria"
    ],
    "tip": "Mononucleose = EBV; amoxicilina dá rash."
  },
  {
    "id": "ipsemg2025-94",
    "topography": "11",
    "topic": "Calendário vacinal",
    "module": "Pediatria",
    "text": "Qual é a idade recomendada para a primeira dose da vacina tríplice viral (sarampo, caxumba e rubéola)?",
    "options": [
      "Ao nascimento.",
      "6 meses.",
      "12 meses.",
      "24 meses."
    ],
    "correctAnswer": 2,
    "explanation": "No calendário do PNI, a primeira dose da tríplice viral (sarampo, caxumba, rubéola) é aplicada aos 12 meses, e a segunda dose aos 15 meses na forma de tetraviral (com varicela). Em situações de surto de sarampo, pode-se aplicar a 'dose zero' entre 6 e 11 meses, que não conta para o esquema.",
    "commentary": "Ao nascimento (A): no nascimento são aplicadas BCG e hepatite B.\n\n6 meses (B): apenas 'dose zero' em surtos, que não substitui a dos 12 meses.\n\n24 meses (D): atrasaria a proteção.",
    "reference": "Ministério da Saúde – Calendário Nacional de Vacinação (2024/2025)",
    "tags": [
      "tríplice viral",
      "calendário vacinal",
      "imunizações",
      "pediatria"
    ],
    "tip": "Tríplice viral aos 12 meses; tetraviral aos 15."
  },
  {
    "id": "ipsemg2025-95",
    "topography": "11",
    "topic": "Púrpura de Henoch-Schönlein",
    "module": "Pediatria",
    "text": "Uma criança de 5 anos apresenta febre, dor abdominal e artralgia. O exame revela púrpura palpável nos membros inferiores. Qual é o diagnóstico mais provável?",
    "options": [
      "Púrpura trombocitopênica idiopática.",
      "Púrpura de Henoch-Schönlein.",
      "Artrite reumatoide juvenil.",
      "Lúpus eritematoso sistêmico."
    ],
    "correctAnswer": 1,
    "explanation": "Criança com púrpura palpável em membros inferiores e nádegas (com plaquetas normais), dor abdominal e artralgia/artrite: púrpura de Henoch-Schönlein (vasculite por IgA), a vasculite mais comum da infância. Pode acometer os rins (hematúria, proteinúria), exigindo seguimento com exame de urina e PA por 6–12 meses.",
    "commentary": "PTI (A): petéquias não palpáveis com plaquetopenia, sem dor abdominal ou artralgia.\n\nArtrite idiopática juvenil (C): artrite crônica (> 6 semanas), sem púrpura palpável.\n\nLúpus (D): incomum aos 5 anos; manifestações sistêmicas variadas, com autoanticorpos.",
    "reference": "EULAR/PRINTO/PRES – Criteria for IgA vasculitis (2010); SBP",
    "tags": [
      "púrpura de Henoch-Schönlein",
      "vasculite por IgA",
      "reumatologia pediátrica",
      "pediatria"
    ],
    "tip": "Púrpura palpável + dor abdominal + artralgia + plaquetas normais = Henoch-Schönlein."
  },
  {
    "id": "ipsemg2025-96",
    "topography": "11",
    "topic": "Icterícia neonatal",
    "module": "Pediatria",
    "text": "Em recém-nascidos com icterícia, quais são as principais diferenças entre icterícia fisiológica e patológica, e qual é o momento ideal para investigação?",
    "options": [
      "A icterícia fisiológica surge após a primeira semana de vida e é sempre grave; a patológica aparece em menos de 24 horas e exige investigação imediata.",
      "A icterícia fisiológica ocorre geralmente após 24 horas e resolve-se espontaneamente; a patológica surge nas primeiras 24 horas e requer investigação precoce.",
      "A icterícia patológica é comum e autolimitada; a fisiológica requer intervenção.",
      "Ambas são benignas e não precisam de acompanhamento."
    ],
    "correctAnswer": 1,
    "explanation": "A icterícia fisiológica surge após 24 horas de vida (pico entre o 3º e o 5º dia no termo), com bilirrubina indireta em níveis moderados, e resolve-se espontaneamente em até 2 semanas. A icterícia nas primeiras 24 horas é sempre patológica (geralmente hemolítica: incompatibilidade Rh/ABO, G6PD) e exige investigação imediata, assim como icterícia prolongada, aumento rápido ou bilirrubina direta elevada.",
    "commentary": "Fisiológica após 1 semana e sempre grave (A): a fisiológica surge após 24 horas e é benigna.\n\nPatológica autolimitada e fisiológica requer intervenção (C): inverte os conceitos.\n\nAmbas benignas sem acompanhamento (D): a icterícia patológica pode causar kernicterus.",
    "reference": "SBP – Icterícia no recém-nascido com idade gestacional ≥ 35 semanas (2021)",
    "tags": [
      "icterícia neonatal",
      "hiperbilirrubinemia",
      "neonatologia"
    ],
    "tip": "Icterícia < 24 h de vida = patológica sempre."
  },
  {
    "id": "ipsemg2025-97",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "Criança de 6 meses apresenta irritabilidade, perda de apetite e febre baixa, além de gengivas avermelhadas. Qual é a causa provável desses sintomas?",
    "options": [
      "Infecção urinária.",
      "Erupção dentária.",
      "Gripe.",
      "Otite média."
    ],
    "correctAnswer": 1,
    "explanation": "Por volta dos 6 meses, a erupção dos primeiros dentes (incisivos centrais inferiores) pode causar irritabilidade, salivação excessiva, gengivas avermelhadas e edemaciadas, vontade de morder e redução do apetite, às vezes com febre baixa (< 38,5 °C). Febre alta ou outros sintomas não devem ser atribuídos à dentição sem investigar outras causas.",
    "commentary": "Infecção urinária (A): seria suspeita diante de febre sem foco, mas não explica as gengivas avermelhadas.\n\nGripe (C): coriza, tosse e febre.\n\nOtite média (D): otalgia (puxar a orelha), febre e membrana timpânica abaulada.",
    "reference": "SBP – Erupção dentária: mitos e verdades; Nelson – Tratado de Pediatria (21ª ed.)",
    "tags": [
      "erupção dentária",
      "lactente",
      "pediatria"
    ],
    "tip": "Dentição: no máximo febre baixa; febre alta → procurar outra causa."
  },
  {
    "id": "ipsemg2025-98",
    "topography": "11",
    "topic": "Desenvolvimento neuropsicomotor",
    "module": "Pediatria",
    "text": "Qual é o primeiro reflexo a desaparecer durante o desenvolvimento normal de um lactente?",
    "options": [
      "Reflexo de preensão palmar.",
      "Reflexo de Moro.",
      "Reflexo de sucção.",
      "Reflexo de marcha."
    ],
    "correctAnswer": 3,
    "explanation": "Os reflexos primitivos desaparecem em idades típicas: marcha reflexa (automática) por volta de 1–2 meses; Moro entre 4 e 6 meses; preensão palmar entre 4 e 6 meses; sucção substituída pela sucção voluntária por volta de 4–6 meses; preensão plantar entre 9 e 15 meses. Assim, o primeiro a desaparecer é o reflexo de marcha.",
    "commentary": "Preensão palmar (A): desaparece aos 4–6 meses.\n\nMoro (B): desaparece aos 4–6 meses.\n\nSucção (C): torna-se voluntária por volta dos 4–6 meses.",
    "reference": "SBP – Desenvolvimento neuropsicomotor; Ministério da Saúde – Caderneta da Criança",
    "tags": [
      "reflexos primitivos",
      "desenvolvimento neuropsicomotor",
      "pediatria"
    ],
    "tip": "Marcha reflexa some primeiro (~2 meses); preensão plantar por último."
  },
  {
    "id": "ipsemg2025-99",
    "topography": "11",
    "topic": "Pneumonia infantil",
    "module": "Pediatria",
    "text": "Uma criança apresenta febre, tosse e taquipneia. A radiografia de tórax mostra consolidação no lobo superior direito. Qual é o diagnóstico mais provável?",
    "options": [
      "Tuberculose.",
      "Bronquiolite.",
      "Pneumonia.",
      "Asma."
    ],
    "correctAnswer": 2,
    "explanation": "Febre, tosse e taquipneia com consolidação lobar na radiografia de tórax caracterizam pneumonia, mais provavelmente bacteriana (pneumococo). A taquipneia é o sinal clínico mais sensível de pneumonia em crianças (OMS). Tratamento: amoxicilina oral nos casos sem sinais de gravidade.",
    "commentary": "Tuberculose (A): em crianças, quadro arrastado (> 2 semanas), com adenopatia hilar e contato com adulto bacilífero.\n\nBronquiolite (B): lactentes < 2 anos com sibilância e hiperinsuflação, sem consolidação lobar.\n\nAsma (D): sibilância recorrente, sem febre e consolidação.",
    "reference": "SBP – Diretrizes para o manejo da pneumonia adquirida na comunidade na infância",
    "tags": [
      "pneumonia na infância",
      "consolidação pulmonar",
      "pneumologia pediátrica",
      "pediatria"
    ],
    "tip": "Criança com febre + taquipneia + consolidação = pneumonia (amoxicilina)."
  },
  {
    "id": "ipsemg2025-100",
    "topography": "11",
    "module": "Pediatria",
    "text": "Uma criança apresenta manchas de Koplik na mucosa oral e erupção cutânea. Qual é o agente etiológico dessa condição?",
    "options": [
      "Vírus da rubéola.",
      "Vírus do sarampo.",
      "Vírus Epstein-Barr.",
      "Streptococcus pyogenes."
    ],
    "correctAnswer": 1,
    "explanation": "As manchas de Koplik (pontos branco-acinzentados sobre base eritematosa na mucosa jugal, junto aos molares) são patognomônicas do sarampo e aparecem no período prodrômico, antes do exantema maculopapular craniocaudal. O agente é o vírus do sarampo (Morbillivirus). É doença de notificação imediata.",
    "commentary": "Rubéola (A): exantema róseo, linfadenopatia retroauricular e occipital; manchas de Forchheimer (palato), não Koplik.\n\nEpstein-Barr (C): mononucleose, com faringite e linfadenopatia.\n\nStreptococcus pyogenes (D): escarlatina, com exantema em lixa e língua em framboesa.",
    "reference": "Ministério da Saúde – Guia de Vigilância em Saúde (2024), cap. Sarampo",
    "tags": [
      "sarampo",
      "manchas de Koplik",
      "doenças exantemáticas",
      "pediatria"
    ],
    "tip": "Koplik = sarampo (patognomônico)."
  }
];
