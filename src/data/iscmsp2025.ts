import { Question } from '../types';

// ISCMSP 2025 (Irmandade da Santa Casa de Misericórdia de São Paulo) — residência médica (acesso direto).
// 100 questões, 5 alternativas (algumas com 4). Gabarito conferido no gabarito comentado do AjudaMédico;
// explicações e comentários com texto próprio.

export const ISCMSP_2025_QUESTIONS: Question[] = [
  {
    "id": "iscmsp2025-1",
    "topography": "4.1",
    "topic": "Distúrbios hidroeletrolíticos",
    "module": "Clínica Médica",
    "text": "Foram avaliados pacientes com alterações na tomografia computadorizada de tórax (neoplasia pulmonar, abscesso de pulmão, doença granulomatosa) ou alterações tomográficas em sistema nervoso central (tumor primário ou metastático, abscesso encefálico) que preencheram critério diagnóstico para Síndrome da secreção inapropriada de hormônio antidiurético. O achado mais provável é",
    "options": [
      "pressão arterial sistólica < 100 mmHg.",
      "sódio urinário inferior a 3 mEq/L.",
      "sódio sérico superior a 155 mEq/L.",
      "osmolaridade urinária inapropriadamente aumentada.",
      "aumento de osmolaridade plasmática."
    ],
    "correctAnswer": 3,
    "explanation": "Na SIADH há liberação de ADH sem estímulo osmótico ou volêmico adequado: o rim retém água livre e concentra a urina. O achado típico é hiponatremia hipotônica com osmolaridade urinária inapropriadamente alta (> 100 mOsm/kg, em geral acima da plasmática) e sódio urinário > 30–40 mEq/L, em paciente euvolêmico. Doenças pulmonares (neoplasia, abscesso, granulomatoses) e do SNC (tumores, abscessos) estão entre as causas clássicas.",
    "commentary": "Pressão sistólica < 100 mmHg (A): a SIADH cursa com euvolemia; hipotensão sugere hipovolemia ou insuficiência adrenal.\n\nSódio urinário < 3 mEq/L (B): sódio urinário baixo indica hipovolemia/avidez renal por sódio; na SIADH ele é tipicamente > 30–40 mEq/L.\n\nSódio sérico > 155 mEq/L (C): a SIADH causa hiponatremia, não hipernatremia.\n\nAumento da osmolaridade plasmática (E): a retenção de água livre reduz a osmolaridade plasmática (< 275 mOsm/kg).",
    "reference": "Spasovski G et al. – Clinical practice guideline on diagnosis and treatment of hyponatraemia (ESE/ESICM/ERBP), 2014",
    "tags": [
      "SIADH",
      "hiponatremia",
      "distúrbios hidroeletrolíticos"
    ],
    "tip": "SIADH: Na sérico baixo, Osm plasmática baixa, Osm urinária alta, Na urinário alto, euvolemia."
  },
  {
    "id": "iscmsp2025-2",
    "topography": "4.1",
    "topic": "Distúrbios ácido-base",
    "module": "Clínica Médica",
    "text": "Considere a gasometria arterial em ar ambiente com os seguintes parâmetros: pH: 7,52; pO2: 94 mmHg; pCO2: 22 mmHg e bicarbonato: 20 mEq/L. Tal exame será encontrado com maior probabilidade em",
    "options": [
      "mulher com myasthenia gravis.",
      "mulher com vômitos incoercíveis.",
      "jovem em tratamento de transtorno de ansiedade.",
      "idoso usando altas doses de furosemida.",
      "jovem com broncoespasmo grave."
    ],
    "correctAnswer": 2,
    "explanation": "pH 7,52 = alcalemia. pCO₂ 22 mmHg (baixa) explica a alcalose: é alcalose respiratória. O bicarbonato de 20 mEq/L está levemente reduzido, compatível com compensação aguda (cai ~2 mEq/L para cada 10 mmHg de queda da pCO₂). pO₂ normal em ar ambiente afasta doença pulmonar hipoxêmica. A causa mais provável é hiperventilação psicogênica — crise de ansiedade.",
    "commentary": "Miastenia gravis (A): a fraqueza da musculatura respiratória causa hipoventilação, com acidose respiratória (pCO₂ alta).\n\nVômitos incoercíveis (B): perda de HCl gera alcalose metabólica, com bicarbonato elevado e pCO₂ normal ou aumentada por compensação.\n\nFurosemida em altas doses (D): alcalose metabólica de contração, com bicarbonato alto.\n\nBroncoespasmo grave (E): na crise grave há fadiga e retenção de CO₂ com hipoxemia; a pO₂ normal não combina.",
    "reference": "Berend K, de Vries APJ, Gans ROB – Physiological approach to assessment of acid–base disturbances. N Engl J Med 2014",
    "tags": [
      "gasometria",
      "alcalose respiratória",
      "distúrbios ácido-base",
      "ansiedade"
    ],
    "tip": "pH alto + pCO₂ baixa = alcalose respiratória; pO₂ normal → pense em hiperventilação (ansiedade)."
  },
  {
    "id": "iscmsp2025-3",
    "topography": "8",
    "topic": "Insuficiência adrenal",
    "module": "Clínica Médica",
    "text": "Homem de 37 anos apresenta nos últimos meses quadro de cansaço, emagrecimento, náuseas, escurecimento de pele e mucosas e tontura ao levantar-se. A pressão arterial deitado é 134 x 76 mmHg e em pé 84 x 62 mmHg. Dos abaixo, os níveis séricos mais prováveis de sódio e potássio são, em mEq/L, respectivamente",
    "options": [
      "140 e 4,5.",
      "128 e 6,5.",
      "152 e 2,5.",
      "128 e 2,5.",
      "152 e 6,5."
    ],
    "correctAnswer": 1,
    "explanation": "Astenia, emagrecimento, náuseas, hiperpigmentação de pele e mucosas e hipotensão postural compõem o quadro de insuficiência adrenal primária (doença de Addison). A falta de mineralocorticoide (aldosterona) leva a perda renal de sódio e retenção de potássio: hiponatremia com hipercalemia — Na 128 e K 6,5 mEq/L. A hiperpigmentação indica ACTH elevado, típico da forma primária.",
    "commentary": "140 e 4,5 (A): valores normais não explicariam hipotensão postural importante e não são o esperado na Addison.\n\n152 e 2,5 (C): hipernatremia com hipocalemia é o padrão do excesso de mineralocorticoide (hiperaldosteronismo, Cushing).\n\n128 e 2,5 (D): hiponatremia com hipocalemia sugere vômitos, diuréticos ou outra causa; na Addison o potássio sobe.\n\n152 e 6,5 (E): combinação pouco fisiológica; na deficiência de aldosterona o sódio cai.",
    "reference": "Bornstein SR et al. – Diagnosis and treatment of primary adrenal insufficiency: Endocrine Society Clinical Practice Guideline, 2016",
    "tags": [
      "insuficiência adrenal",
      "doença de Addison",
      "hipercalemia",
      "hiponatremia"
    ],
    "tip": "Hiperpigmentação + hipotensão + Na baixo + K alto = Addison."
  },
  {
    "id": "iscmsp2025-4",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Para substituir a insulina NPH por um análogo, as opções mais indicadas são",
    "options": [
      "detemir ou asparte.",
      "degludeca ou glulisina.",
      "lispro ou detemir.",
      "asparte ou glargina.",
      "degludeca ou glargina."
    ],
    "correctAnswer": 4,
    "explanation": "A NPH é insulina basal de ação intermediária. Para substituí-la usam-se análogos de ação longa (basais): glargina (U100 ou U300), detemir e degludeca. A única alternativa que reúne dois análogos basais é degludeca ou glargina.",
    "commentary": "Detemir ou asparte (A): detemir é basal, mas asparte é análogo de ação ultrarrápida (prandial).\n\nDegludeca ou glulisina (B): glulisina é ultrarrápida.\n\nLispro ou detemir (C): lispro é ultrarrápida.\n\nAsparte ou glargina (D): asparte é ultrarrápida.",
    "reference": "Diretriz da Sociedade Brasileira de Diabetes 2024 – Insulinoterapia no DM",
    "tags": [
      "insulina",
      "diabetes mellitus",
      "análogos de insulina"
    ],
    "tip": "Basais: glargina, detemir, degludeca. Ultrarrápidas: lispro, asparte, glulisina."
  },
  {
    "id": "iscmsp2025-5",
    "topography": "9",
    "topic": "Linfomas",
    "module": "Clínica Médica",
    "text": "Homem de 55 anos apresenta febre, emagrecimento e adenomegalia axilar esquerda, cuja biópsia confirmou linfoma de Hodgkin. A avaliação completa concluiu estadiamento II-B. Além do acometimento axilar é mais provável o PET-CT mostrar aumento de captação em",
    "options": [
      "mediastino.",
      "retroperitonio.",
      "hilo hepático.",
      "fossa ilíaca direita.",
      "medula óssea."
    ],
    "correctAnswer": 0,
    "explanation": "Estádio II de Ann Arbor = duas ou mais cadeias linfonodais do mesmo lado do diafragma; o 'B' indica sintomas sistêmicos (febre, sudorese, emagrecimento). Com axila acometida, a segunda área deve estar acima do diafragma. O linfoma de Hodgkin se espalha por contiguidade e acomete o mediastino com muita frequência (sobretudo na esclerose nodular), sendo o sítio mais provável.",
    "commentary": "Retroperitônio (B), hilo hepático (C) e fossa ilíaca direita (D): estão abaixo do diafragma; o acometimento junto com a axila configuraria estádio III.\n\nMedula óssea (E): o acometimento medular é doença extranodal disseminada (estádio IV).",
    "reference": "Cheson BD et al. – Lugano classification for staging of Hodgkin and non-Hodgkin lymphoma. J Clin Oncol 2014",
    "tags": [
      "linfoma de Hodgkin",
      "estadiamento",
      "estadiamento de Ann Arbor",
      "PET-CT"
    ],
    "tip": "Estádio II = mesmo lado do diafragma; no Hodgkin, o vizinho mais comum é o mediastino."
  },
  {
    "id": "iscmsp2025-6",
    "topography": "9",
    "topic": "Anemia hemolítica",
    "module": "Clínica Médica",
    "text": "Mulher de 30 anos apresenta astenia, icterícia e esplenomegalia. Os exames iniciais mostram Hb: 7,5 g/dL, reticulócitos aumentados, e níveis elevados de bilirrubina indireta e DHL. O volume corpuscular médio e a haptoglobina estarão respectivamente",
    "options": [
      "normal e normal.",
      "reduzido e reduzida.",
      "reduzido e aumentada.",
      "aumentado e aumentada.",
      "aumentado e reduzida."
    ],
    "correctAnswer": 4,
    "explanation": "Anemia com reticulocitose, hiperbilirrubinemia indireta, DHL elevada, icterícia e esplenomegalia = anemia hemolítica. A reticulocitose eleva o VCM (reticulócitos são células maiores), e a haptoglobina cai porque se liga à hemoglobina livre e é depurada.",
    "commentary": "Normal e normal (A): na hemólise a haptoglobina está consumida.\n\nReduzido e reduzida (B): VCM baixo sugere ferropenia ou talassemia; a reticulocitose tende a aumentá-lo.\n\nReduzido e aumentada (C) e aumentado e aumentada (D): haptoglobina aumentada fala contra hemólise (é proteína de fase aguda).",
    "reference": "Phillips J, Henderson AC – Hemolytic anemia: evaluation and differential diagnosis. Am Fam Physician 2018",
    "tags": [
      "anemia hemolítica",
      "haptoglobina",
      "reticulócitos"
    ],
    "tip": "Hemólise: reticulócitos ↑, DHL ↑, BI ↑, haptoglobina ↓."
  },
  {
    "id": "iscmsp2025-7",
    "topography": "9",
    "topic": "Mieloma múltiplo",
    "module": "Clínica Médica",
    "text": "Mulher de 64 anos apresenta quadro de fraqueza e lombalgia há 4 meses. Emagreceu 4 kg no período. Está descorada e a avaliação laboratorial mostra hemoglobina: 7,5 g/dL, cálcio sérico elevado e creatinina sérica: 2,1 mg/dL. A radiografia de coluna vertebral mostra rarefação óssea. O exame com maior probabilidade de orientar o diagnóstico é:",
    "options": [
      "Eletroforese de proteínas.",
      "Ultrassonografia de rins e vias urinárias.",
      "Eletroforese de hemoglobina.",
      "Mutação do gene JAK2.",
      "Cintilografia óssea."
    ],
    "correctAnswer": 0,
    "explanation": "Idosa com anemia, hipercalcemia, insuficiência renal e lesão óssea (rarefação, lombalgia) — os critérios CRAB — sugere mieloma múltiplo. O exame inicial que orienta o diagnóstico é a eletroforese de proteínas séricas (com imunofixação), que mostra o pico monoclonal (componente M).",
    "commentary": "Ultrassonografia de rins (B): avalia obstrução e tamanho renal, mas não esclarece a causa sistêmica.\n\nEletroforese de hemoglobina (C): investiga hemoglobinopatias, que não explicam hipercalcemia e lesão óssea.\n\nMutação JAK2 (D): marcador de neoplasias mieloproliferativas (policitemia vera, trombocitemia), que não cursam com esse quadro.\n\nCintilografia óssea (E): as lesões líticas do mieloma não captam bem o radiofármaco (pouca atividade osteoblástica); é pouco sensível.",
    "reference": "Rajkumar SV et al. – International Myeloma Working Group updated criteria for the diagnosis of multiple myeloma. Lancet Oncol 2014",
    "tags": [
      "mieloma múltiplo",
      "hipercalcemia",
      "eletroforese de proteínas"
    ],
    "tip": "CRAB (Cálcio, Renal, Anemia, Bone) → eletroforese de proteínas."
  },
  {
    "id": "iscmsp2025-8",
    "topography": "4.1",
    "topic": "Distúrbios ácido-base",
    "module": "Clínica Médica",
    "text": "Mulher de 47 anos apresenta quadro arrastado de astenia, soluços, náusea e edema de membros inferiores. Está pálida, a PA: 154 x 110 mmHg. Laboratorialmente apresenta ureia: 110 mg/dL, creatinina: 4,8 mg/dL e hemoglobina: 7,9 g/dL. Neste caso, são prováveis os seguintes achados:",
    "options": [
      "Hiperfosfatemia e alcalemia.",
      "Hipocalcemia e hipofosfatemia.",
      "Hipercalcemia e hiponatremia.",
      "pCO2 reduzido e anion-gap aumentado.",
      "Hipernatremia e hipercalemia."
    ],
    "correctAnswer": 3,
    "explanation": "Quadro arrastado com anemia, hipertensão, edema, soluços e náuseas (sintomas urêmicos) e creatinina 4,8 sugere doença renal crônica avançada. Na DRC avançada surge acidose metabólica com ânion-gap aumentado (retenção de fosfato, sulfato e outros ânions), com compensação respiratória — pCO₂ reduzida.",
    "commentary": "Hiperfosfatemia e alcalemia (A): há hiperfosfatemia, mas o distúrbio ácido-base é acidose, não alcalemia.\n\nHipocalcemia e hipofosfatemia (B): o fósforo sobe na DRC por queda da excreção.\n\nHipercalcemia e hiponatremia (C): o cálcio tende a cair (deficiência de calcitriol, hiperfosfatemia).\n\nHipernatremia e hipercalemia (E): a hipercalemia pode ocorrer, mas hipernatremia não é esperada.",
    "reference": "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease",
    "tags": [
      "doença renal crônica",
      "uremia",
      "acidose metabólica",
      "ânion-gap"
    ],
    "tip": "DRC avançada: acidose com AG ↑, fósforo ↑, cálcio ↓, PTH ↑."
  },
  {
    "id": "iscmsp2025-9",
    "topography": "4.1",
    "topic": "Síndrome nefrótica",
    "module": "Clínica Médica",
    "text": "Jovem de 19 anos apresenta urina espumosa e edema de membros inferiores. PA: 120 x 70 mmHg. Laboratorialmente temos creatinina sérica: 0,8 mg/dL, albumina sérica: 1,9 g/dL e proteinúria de 5,4 gramas em 24 horas. A biópsia renal mostra anátomo patológico sem alterações significativas. No exame de urina típico desta situação o mais provável é encontrarmos cilindros",
    "options": [
      "hemáticos.",
      "gordurosos.",
      "hialinos.",
      "leucocitários.",
      "granulosos."
    ],
    "correctAnswer": 1,
    "explanation": "Jovem com síndrome nefrótica (proteinúria > 3,5 g/24 h, albumina baixa, edema), função renal e PA normais e biópsia sem alterações à microscopia óptica = doença de lesões mínimas. Na síndrome nefrótica, a lipidúria aparece como corpos gordurosos ovalados e cilindros gordurosos (imagem em 'cruz de malta' à luz polarizada).",
    "commentary": "Cilindros hemáticos (A): marcam síndrome nefrítica (glomerulonefrite proliferativa).\n\nCilindros hialinos (C): inespecíficos, aparecem até em pessoas saudáveis, desidratação ou após exercício.\n\nCilindros leucocitários (D): sugerem pielonefrite ou nefrite intersticial.\n\nCilindros granulosos (E): 'marrom-barrentos', típicos de necrose tubular aguda.",
    "reference": "Kidney Disease: Improving Global Outcomes (KDIGO) – Clinical Practice Guideline for the Management of Glomerular Diseases, 2021",
    "tags": [
      "síndrome nefrótica",
      "doença de lesões mínimas",
      "sedimento urinário"
    ],
    "tip": "Nefrótica = cilindros gordurosos (cruz de malta); nefrítica = cilindros hemáticos."
  },
  {
    "id": "iscmsp2025-10",
    "topography": "4.1",
    "topic": "Lesão renal aguda",
    "module": "Clínica Médica",
    "text": "Teremos critério KDIGO (kidney disease: improving global outcomes) estágio 1 na seguinte situação:",
    "options": [
      "Início de terapia de substituição renal.",
      "Aumento na creatinina sérica em 2 a 2,9 vezes o basal.",
      "Débito urinário inferior a 0,5 mL/kg/hora por 12 a 24 horas.",
      "Débito urinário inferior a 0,5 mL/kg/hora por 6 a 12 horas.",
      "Anúria por 12 ou mais horas."
    ],
    "correctAnswer": 3,
    "explanation": "KDIGO estágio 1 de lesão renal aguda: creatinina 1,5–1,9 vez o basal (ou aumento ≥ 0,3 mg/dL em 48 h) OU débito urinário < 0,5 mL/kg/h por 6–12 horas.",
    "commentary": "Início de terapia de substituição renal (A): define estágio 3.\n\nCreatinina 2–2,9 vezes o basal (B): estágio 2.\n\nDébito < 0,5 mL/kg/h por 12–24 h (C): estágio 2 (≥ 12 h).\n\nAnúria ≥ 12 h (E): estágio 3 (assim como < 0,3 mL/kg/h por ≥ 24 h).",
    "reference": "KDIGO Clinical Practice Guideline for Acute Kidney Injury, 2012",
    "tags": [
      "lesão renal aguda",
      "KDIGO",
      "oligúria"
    ],
    "tip": "Diurese < 0,5 mL/kg/h: 6–12 h = KDIGO 1; ≥ 12 h = KDIGO 2."
  },
  {
    "id": "iscmsp2025-11",
    "topography": "13",
    "topic": "Abstinência alcoólica",
    "module": "Clínica Médica",
    "text": "Um homem de 34 anos, com alcoolismo grave, é internado devido a politraumatismo com várias fraturas, sendo que uma delas requer tratamento cirúrgico, que deverá ser realizado em 24 horas. Decorridas 18 horas da internação, paciente passa a apresentar alucinações visuais e grande agitação psicomotora. A droga de escolha nesse momento é",
    "options": [
      "propofol.",
      "quetiapina.",
      "benzodiazepínico.",
      "morfina.",
      "cetamina."
    ],
    "correctAnswer": 2,
    "explanation": "Etilista grave internado, sem acesso ao álcool, que desenvolve alucinações visuais e agitação psicomotora intensa: síndrome de abstinência alcoólica grave (iniciando delirium tremens). O tratamento de escolha são os benzodiazepínicos (diazepam, lorazepam/midazolam se hepatopatia), que agem no mesmo receptor GABA-A do álcool e previnem convulsões. Associar tiamina antes da glicose.",
    "commentary": "Propofol (A): reservado para abstinência refratária a altas doses de benzodiazepínicos, já em intubação.\n\nQuetiapina (B): antipsicóticos podem complementar o controle de alucinações, mas reduzem o limiar convulsivo e não tratam a abstinência isoladamente.\n\nMorfina (D): analgésico; não trata abstinência e pode piorar o rebaixamento.\n\nCetamina (E): adjuvante em casos refratários, não primeira escolha.",
    "reference": "Associação Brasileira de Psiquiatria / AMB – Diretrizes: Abuso e dependência do álcool (síndrome de abstinência); ASAM Clinical Practice Guideline on Alcohol Withdrawal Management, 2020",
    "tags": [
      "síndrome de abstinência alcoólica",
      "delirium tremens",
      "benzodiazepínicos",
      "alcoolismo"
    ],
    "tip": "Abstinência alcoólica: benzodiazepínico + tiamina."
  },
  {
    "id": "iscmsp2025-12",
    "topography": "3.1",
    "topic": "Diarreia aguda",
    "module": "Clínica Médica",
    "text": "Um mulher de 38 anos, diabética, em uso de hipoglicemiantes orais, hospitalizada, no quinto dia de tratamento de pneumonia aspirativa, sem sintomas gastrointestinais, apresenta exame positivo para toxinas de Clostridioides difficile, exame colhido como protocolo do hospital para todos os pacientes que estejam recebendo antibióticos endovenosos há mais de 3 dias. A conduta correta é",
    "options": [
      "suspender os antibióticos atuais e repetir o exame para C. difficile em 48 horas.",
      "não tratar a nova infecção detectada.",
      "acrescentar vancomicina EV.",
      "iniciar simultaneamente antibioticoterapia específica para C. difficile.",
      "suspender os antibióticos atuais e iniciar vancomicina VO."
    ],
    "correctAnswer": 1,
    "explanation": "Toxina de C. difficile positiva em paciente sem diarreia (pesquisa de rotina/protocolo) representa colonização, não infecção. Não se deve testar nem tratar assintomáticos: o diagnóstico de infecção exige ≥ 3 evacuações não formadas em 24 h (ou íleo/megacólon) somado a teste positivo.",
    "commentary": "Suspender antibióticos e repetir o exame (A): a pneumonia aspirativa continua precisando de tratamento; repetir teste em assintomático não tem utilidade.\n\nVancomicina EV (C): a vancomicina endovenosa não atinge a luz colônica; nem há infecção a tratar.\n\nTratamento específico simultâneo (D): tratar colonização não traz benefício e favorece resistência.\n\nSuspender antibióticos e iniciar vancomicina VO (E): seria a conduta numa colite por C. difficile sintomática.",
    "reference": "IDSA/SHEA – Clinical Practice Guidelines for Clostridioides difficile Infection in Adults, 2017 (atualização 2021)",
    "tags": [
      "infecção por Clostridioides difficile",
      "colonização",
      "antibioticoterapia"
    ],
    "tip": "C. difficile: só testa e trata quem tem diarreia."
  },
  {
    "id": "iscmsp2025-13",
    "topography": "2.1",
    "topic": "DPOC",
    "module": "Clínica Médica",
    "text": "Um homem de 56 anos, tossidor crônico, tabagista de 60 maços/ano, procurou atendimento médico porque passou a apresentar desconforto respiratório em repouso. Já faz uso de medicações inalatórias de forma adequada. Provavelmente se beneficiará do uso contínuo de oxigênio domiciliar, cuja indicação ocorre com pressão arterial de O2 e saturação de oxigênio, respectivamente de:",
    "options": [
      "≤ 60 mmHg e <88%.",
      "< 55 mmHg е <88%.",
      "≤ 60 mmHg e ≤90%.",
      "≤ 59 mmHg e ≤ 89%.",
      "≤55 mmHg e ≤90%."
    ],
    "correctAnswer": 3,
    "explanation": "Na DPOC, a oxigenoterapia domiciliar prolongada está indicada com PaO₂ ≤ 55 mmHg ou SatO₂ ≤ 88% em repouso, ou com PaO₂ entre 56 e 59 mmHg (SatO₂ ≈ 89%) quando há cor pulmonale, hipertensão pulmonar, edema ou policitemia (Ht > 55%). O gabarito oficial ficou com a faixa ≤ 59 mmHg e ≤ 89%, que corresponde ao critério ampliado (com sinais de repercussão).",
    "commentary": "≤ 60 mmHg e < 88% (A), ≤ 60 mmHg e ≤ 90% (C): 60 mmHg/90% são os alvos do tratamento, não o limiar de indicação.\n\n< 55 mmHg e < 88% (B), ≤ 55 mmHg e ≤ 90% (E): os números não reproduzem o critério (PaO₂ ≤ 55 e SatO₂ ≤ 88%).\n\nQuestão discutível: o critério clássico isolado é PaO₂ ≤ 55 mmHg/SatO₂ ≤ 88%, que não aparece exatamente em nenhuma alternativa; a banca adotou o limite do critério ampliado (56–59 mmHg/89%), que exige sinais de cor pulmonale ou policitemia — dado não citado no enunciado.",
    "reference": "GOLD 2024 – Global Strategy for the Diagnosis, Management and Prevention of COPD; SBPT – Recomendações para o tratamento farmacológico da DPOC, 2023",
    "tags": [
      "DPOC",
      "oxigenoterapia domiciliar",
      "hipoxemia"
    ],
    "tip": "O₂ domiciliar: PaO₂ ≤ 55 (Sat ≤ 88%) ou 56–59 (Sat 89%) com cor pulmonale/policitemia."
  },
  {
    "id": "iscmsp2025-14",
    "topography": "10",
    "topic": "Sífilis",
    "module": "Clínica Médica",
    "text": "Um homem de 25 anos recebeu há 2 semanas tratamento para uretrite gonocócica, com sucesso. Atualmente, procura atendimento médico por estar há 2 dias com febre, mal estar e lesões cutâneas eritematosas, máculas e pápulas, difusamente presentes no tórax, palma das mãos e planta dos pés, não pruriginosas e poliadenomegalia acometendo região cervical, axilas e inguinais. Não se lembra de ter apresentado ulceração na região genital, mas refere ter tido ulceração na mucosa oral que pensou ser uma afta. Resultado de exames sorológicos só estarão disponíveis em 72 horas. O médico opta por tratamento empírico baseado nos dados clínicos e de história. A conduta mais adequada é",
    "options": [
      "penicilina benzatina 2,4 milhões U IM, dose única.",
      "penicilina G benzatina 2,4 milhões U IM, 1x por semana, durante 3 semanas.",
      "ceftriaxona 2 g EV ou IM, 1x por dia, durante 3 dias.",
      "azitromicina 1 g VO no primeiro dia e, a seguir, 500 mg/dia por 14 dias.",
      "doxiciclina 100 mg VO, 2x ao dia, por 1 semana."
    ],
    "correctAnswer": 0,
    "explanation": "Exantema maculopapular difuso, com acometimento palmoplantar, febre, linfadenopatia generalizada e lesão oral (placa mucosa) semanas após exposição sexual = sífilis secundária. É sífilis recente (< 1 ano), tratada com penicilina G benzatina 2,4 milhões UI IM em dose única (1,2 milhão em cada glúteo).",
    "commentary": "Benzatina 1x/semana por 3 semanas (B): esquema da sífilis tardia ou de duração ignorada.\n\nCeftriaxona por 3 dias (C): esquema inadequado; ceftriaxona é alternativa só em situações específicas e por 10–14 dias.\n\nAzitromicina (D): não é recomendada (resistência do treponema a macrolídeos) e o esquema citado não existe.\n\nDoxiciclina por 1 semana (E): alternativa para alérgicos não gestantes seria 100 mg 12/12 h por 15 dias na sífilis recente.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST, 2022",
    "tags": [
      "sífilis secundária",
      "penicilina benzatina",
      "IST"
    ],
    "tip": "Sífilis recente (primária, secundária, latente < 1 ano): benzatina 2,4 milhões UI, dose única."
  },
  {
    "id": "iscmsp2025-15",
    "topography": "6.1",
    "topic": "Vasculites",
    "module": "Clínica Médica",
    "text": "Uma mulher de 64 anos previamente hígida apresenta há cerca de 1 mês cefaleia intensa que não cede com analgésicos comuns, febre baixa, quase diária. A biópsia de uma artéria craniana diagnosticou arterite de células gigantes, afecção na qual podem ocorrer as alterações abaixo, EXCETO",
    "options": [
      "perda súbita da visão monocular.",
      "acometimento quase exclusivo em pessoas com mais de 50 anos.",
      "claudicação mandibular.",
      "inflamação restrita às artérias originadas do arco aórtico.",
      "anemia e febre de origem obscura."
    ],
    "correctAnswer": 3,
    "explanation": "A arterite de células gigantes é uma vasculite de grandes e médios vasos que acomete quase exclusivamente pessoas > 50 anos. Causa cefaleia, claudicação mandibular, amaurose súbita (neuropatia óptica isquêmica), febre de origem obscura e anemia. Não se limita às artérias que saem do arco aórtico: pode acometer a própria aorta (aortite, aneurismas torácicos e abdominais) e outros ramos. Por isso a afirmação falsa é a D.",
    "commentary": "Perda visual monocular súbita (A): complicação temida, exige corticoide imediato.\n\nIdade > 50 anos (B): critério classificatório; é rara antes dessa idade.\n\nClaudicação mandibular (C): sintoma muito específico.\n\nAnemia e febre de origem obscura (E): a ACG é causa clássica de FOO no idoso, com anemia de doença crônica e VHS/PCR elevadas.",
    "reference": "ACR/EULAR 2022 Classification Criteria for Giant Cell Arteritis; Sociedade Brasileira de Reumatologia – Consenso sobre vasculites",
    "tags": [
      "arterite de células gigantes",
      "vasculite",
      "arterite temporal"
    ],
    "tip": "ACG: > 50 anos, cefaleia, claudicação de mandíbula, amaurose, VHS alto — pode acometer aorta."
  },
  {
    "id": "iscmsp2025-16",
    "topography": "2.2",
    "topic": "Fibrilação atrial",
    "module": "Clínica Médica",
    "text": "Uma mulher de 54 anos, sem antecedentes cardiovasculares, procura o pronto-socorro com queixa de palpitações há 18 horas acompanhadas de ortopneia e dispneia aos pequenos esforços. Apresenta pulso rápido e irregular, PA: 90 x 68 mmHg e estertores nas bases pulmonares. Antes de se tentar a reversão, elétrica ou medicamentosa da arritmia, é indicada a administração de:",
    "options": [
      "Enoxaparina dose profilática.",
      "Clopidogrel.",
      "Rivaroxabana.",
      "AAS.",
      "Clopidogrel + AAS."
    ],
    "correctAnswer": 2,
    "explanation": "FA com mais de 12–18 h de duração, sem anticoagulação prévia: antes de cardioverter (elétrica ou química) eletivamente, deve-se iniciar anticoagulação plena, de preferência com DOAC (rivaroxabana, apixabana etc.) ou heparina em dose plena. Se a FA tem < 48 h e baixo risco, cardioverte-se após iniciar anticoagulação; se > 48 h, anticoagula-se por 3 semanas ou faz-se ETE. Antiagregantes não protegem contra o tromboembolismo da cardioversão.",
    "commentary": "Enoxaparina em dose profilática (A): a dose profilática não anticoagula adequadamente; seria necessária dose plena (1 mg/kg 12/12 h).\n\nClopidogrel (B), AAS (D) e clopidogrel + AAS (E): antiagregação não previne o trombo atrial de estase da FA.",
    "reference": "Diretriz Brasileira de Fibrilação Atrial – SBC 2016 (atualização 2023); ESC 2024 Guidelines for the management of atrial fibrillation",
    "tags": [
      "fibrilação atrial",
      "cardioversão",
      "anticoagulação",
      "DOAC"
    ],
    "tip": "Antes de cardioverter FA: anticoagulação plena (DOAC ou heparina plena), nunca antiagregante."
  },
  {
    "id": "iscmsp2025-17",
    "topography": "3.2",
    "topic": "Peritonite bacteriana espontânea",
    "module": "Clínica Médica",
    "text": "A paracentese diagnóstica realizada no pronto atendimento, em um homem de 44 anos acompanhado ambulatorialmente por hepatite C crônica, hemodinamicamente estável, com icterícia, ascite, dor abdominal, febre e sonolência, mostrou líquido ascítico levemente turvo com presença de 900 células/mm³, sendo 30% leucocitos polimorfonucleares. A conduta mais adequada é",
    "options": [
      "iniciar vancomicina e gentamicina.",
      "aguardar cultura e iniciar antibioticoterapia empírica, se houver desestabilização do paciente.",
      "iniciar ampicilina, oxacilina e metronidazol EV.",
      "manutenção hidroeletrolítica e aguardar resultado da cultura e antibiograma do líquido ascítico.",
      "iniciar cefalosporina de terceira geração EV."
    ],
    "correctAnswer": 4,
    "explanation": "Cirrótico (hepatite C) com ascite, febre, dor abdominal e encefalopatia: suspeita de peritonite bacteriana espontânea. O diagnóstico é feito com polimorfonucleares ≥ 250/mm³ no líquido ascítico: 900 × 30% = 270 PMN/mm³. Deve-se iniciar imediatamente cefalosporina de 3ª geração EV (ceftriaxona ou cefotaxima), sem esperar a cultura, associada a albumina (1,5 g/kg no D1 e 1 g/kg no D3) nos casos de maior risco.",
    "commentary": "Vancomicina + gentamicina (A): aminoglicosídeo é nefrotóxico e deve ser evitado no cirrótico; a cobertura de gram-negativos entéricos é o foco.\n\nAguardar cultura (B, D): a PBE é diagnosticada pela contagem de PMN e o atraso no antibiótico aumenta a mortalidade.\n\nAmpicilina, oxacilina e metronidazol (C): esquema sem lógica para PBE (predominam E. coli e Klebsiella, monomicrobiana).",
    "reference": "EASL Clinical Practice Guidelines for the management of patients with decompensated cirrhosis, 2018; Sociedade Brasileira de Hepatologia – Consenso sobre complicações da cirrose",
    "tags": [
      "peritonite bacteriana espontânea",
      "cirrose",
      "ascite",
      "ceftriaxona"
    ],
    "tip": "PBE: PMN ≥ 250/mm³ → cefalosporina de 3ª geração + albumina."
  },
  {
    "id": "iscmsp2025-18",
    "topography": "7.1",
    "topic": "Dissecção de aorta",
    "module": "Clínica Médica",
    "text": "Um homem de 68 anos, em tratamento irregular de hipertensão arterial, é admitido na sala de emergência de um pronto-socorro com queixa de dor torácica e dorsal intensas. Baseado no quadro clínico e exames de imagem anteriores a suspeita é de dissecção de aorta torácica. Em uma análise de 258 pacientes com dor torácica ou dorsal foram identificados 128 com dissecção de aorta torácica, utilizando-se para o diagnóstico de exames de imagem sofisticados, ou achados de necropsia; mais de 90% poderiam ser diagnosticados baseando-se em achados clínicos, laboratoriais ou de imagem mais simples, porém significativos. NÃO faz parte desses achados:",
    "options": [
      "Dosagem de D-dimeros elevada, acima de 500 ng/mL, que apresenta valor preditivo positivo acima de 90%.",
      "Alargamento aórtico ou de mediastino na radiografia de tórax.",
      "Ausência de pulso palpável em uma das extremidades proximais.",
      "Diferença de PA > 20 mmHg entre o braço esquerdo e direito.",
      "Ausência de pulso carotídeo palpável."
    ],
    "correctAnswer": 0,
    "explanation": "O estudo citado (von Kodolitsch et al.) identificou três achados clínicos que, combinados, detectam a maioria das dissecções: dor de início súbito e caráter dilacerante, déficit de pulso e/ou diferença de PA entre os membros superiores > 20 mmHg, e alargamento de mediastino/aorta na radiografia de tórax. O D-dímero não fazia parte do modelo e, além disso, seu valor está na alta sensibilidade (valor preditivo negativo), não em valor preditivo positivo > 90% — é muito inespecífico.",
    "commentary": "Alargamento aórtico/mediastinal (B), déficit de pulso (C, E) e diferença de PA > 20 mmHg (D): são os achados clássicos de alta probabilidade de dissecção.",
    "reference": "von Kodolitsch Y et al. – Clinical prediction of acute aortic dissection. Arch Intern Med 2000; ESC 2024 Guidelines for peripheral arterial and aortic diseases",
    "tags": [
      "dissecção de aorta",
      "D-dímero",
      "dor torácica"
    ],
    "tip": "D-dímero na dissecção serve para afastar (VPN), não para confirmar."
  },
  {
    "id": "iscmsp2025-19",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Clínica Médica",
    "text": "Um paciente de 48 anos, tabagista de 60 anos-maço, na investigação de tosse por mais de 3 meses foi diagnosticado com mesotelioma pleural maligno, com pouca chance de cura pelo estado avançado. O principal fator de risco para esse tipo de tumor é",
    "options": [
      "trabalho em minas de carvão.",
      "contato frequente com gás CFC (freon).",
      "radioterapia prévia de tórax ou de pescoço.",
      "tabagismo acima de 30 anos-maço.",
      "exposição, ainda que remota no tempo, a asbestos."
    ],
    "correctAnswer": 4,
    "explanation": "O mesotelioma pleural maligno tem como principal fator de risco a exposição ao asbesto (amianto), mesmo remota — a latência costuma ser de 20 a 40 anos. O tabagismo não aumenta de forma significativa o risco de mesotelioma (embora potencialize o risco de câncer de pulmão no exposto ao asbesto).",
    "commentary": "Minas de carvão (A): associadas à pneumoconiose dos mineiros de carvão, não ao mesotelioma.\n\nGás CFC (B): sem associação com mesotelioma.\n\nRadioterapia prévia (C): é fator de risco descrito, mas raro e secundário.\n\nTabagismo (D): não é fator de risco relevante para mesotelioma.",
    "reference": "INCA – Câncer relacionado ao trabalho: mesotelioma e amianto; NCCN Guidelines – Mesothelioma: Pleural",
    "tags": [
      "mesotelioma",
      "asbesto",
      "doenças ocupacionais",
      "oncologia"
    ],
    "tip": "Mesotelioma = asbesto (amianto), latência longa."
  },
  {
    "id": "iscmsp2025-20",
    "topography": "2.2",
    "topic": "Fibrilação atrial",
    "module": "Clínica Médica",
    "text": "Um homem de 58 anos, tabagista, sem antecedentes cardiovasculares, apresentou fibrilação atrial aguda de alta resposta ventricular; a avaliação cardíaca não demonstrou alterações estruturais significativas. Foi realizada cardioversão elétrica com sucesso. O médico decide, a seguir, pela administração de medicação voltada para a manutenção do ritmo sinusal. A droga mais apropriada, dentre as abaixo, é",
    "options": [
      "bisoprolol.",
      "propafenona.",
      "digoxina.",
      "verapamil.",
      "metoprolol."
    ],
    "correctAnswer": 1,
    "explanation": "Para manter o ritmo sinusal após cardioversão em paciente sem cardiopatia estrutural, os antiarrítmicos indicados são da classe IC (propafenona, flecainida) — a propafenona é a disponível no Brasil — além de sotalol, dronedarona ou amiodarona (esta última reservada a quem tem cardiopatia estrutural, pelo perfil de efeitos adversos).",
    "commentary": "Bisoprolol (A) e metoprolol (E): betabloqueadores controlam a frequência; têm efeito antiarrítmico modesto para manter ritmo.\n\nDigoxina (C): controla frequência; não mantém ritmo sinusal.\n\nVerapamil (D): bloqueador de canal de cálcio para controle de frequência.",
    "reference": "Diretriz Brasileira de Fibrilação Atrial – SBC 2016; ESC 2024 Guidelines for the management of atrial fibrillation",
    "tags": [
      "fibrilação atrial",
      "controle de ritmo",
      "propafenona",
      "antiarrítmicos"
    ],
    "tip": "Coração estruturalmente normal: propafenona para controle de ritmo."
  },
  {
    "id": "iscmsp2025-21",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "Uma paciente de 22 anos se apresenta no pronto-socorro com dor abdominal, de início insidioso, que começou na região do hipogástrio e irradiou-se para o quadrante inferior direito nas últimas 12 horas. Ela também relata náuseas, febre leve e anorexia. Diz estar fazendo tratamento para candidíase vaginal. Ao exame físico, há dor à palpação em fossa ilíaca direita, além de defesa muscular. Exame de sangue revela leucocitose acima de 15.000 mm³ O diagnóstico mais provável, dentre os abaixo, é:",
    "options": [
      "Ileite terminal.",
      "Cisto roto de ovário.",
      "Apendicite aguda.",
      "Salpingite.",
      "Gravidez ectópica."
    ],
    "correctAnswer": 2,
    "explanation": "Dor que começa em hipogástrio/periumbilical e migra para a fossa ilíaca direita, com anorexia, náuseas, febre baixa, defesa localizada e leucocitose: quadro típico de apendicite aguda (escore de Alvarado alto). A candidíase vaginal é um distrator — não sobe para o trato genital superior.",
    "commentary": "Ileíte terminal (A): costuma ter história de diarreia, dor crônica e emagrecimento (doença de Crohn) ou quadro infeccioso entérico.\n\nCisto roto de ovário (B): dor súbita, geralmente no meio do ciclo, sem febre e sem a migração típica.\n\nSalpingite (D): dor pélvica bilateral, corrimento, dor à mobilização do colo; candidíase não causa DIP.\n\nGravidez ectópica (E): atraso menstrual, sangramento, beta-hCG positivo e, se rota, instabilidade, sem febre.",
    "reference": "Di Saverio S et al. – Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines",
    "tags": [
      "apendicite aguda",
      "abdome agudo",
      "escore de Alvarado"
    ],
    "tip": "Dor que migra para FID + anorexia + leucocitose = apendicite."
  },
  {
    "id": "iscmsp2025-22",
    "topography": "3.3",
    "topic": "Colecistite aguda",
    "module": "Cirurgia",
    "text": "Uma mulher de 45 anos, diabética tipo II controlada com insulina NPH, apresenta dor no quadrante superior direito há 24 horas, acompanhada de febre e vômitos. O exame físico revela dor à palpação no quadrante superior direito. O ultrassom abdominal mostra cálculos na vesícula biliar e espessamento da parede da vesícula. O próximo passo mais adequado no manejo desta paciente, dentre os abaixo, é:",
    "options": [
      "Colecistostomia.",
      "Observação e alta com analgésicos.",
      "Antibióticos e alta para acompanhamento ambulatorial.",
      "Colecistectomia laparoscópica eletiva.",
      "Colecistectomia laparoscópica de urgência."
    ],
    "correctAnswer": 4,
    "explanation": "Dor no hipocôndrio direito há 24 h com febre, vômitos e ultrassonografia com cálculos e espessamento da parede vesicular: colecistite aguda litiásica. O tratamento recomendado é antibiótico e colecistectomia laparoscópica precoce (idealmente nas primeiras 72 h a 7 dias da internação), na mesma internação. O diabetes aumenta o risco de complicações (gangrena, enfisema), reforçando a cirurgia precoce.",
    "commentary": "Colecistostomia (A): reservada a pacientes graves sem condição cirúrgica (Tóquio grau III ou alto risco).\n\nAlta com analgésicos (B) ou antibiótico e alta (C): a colecistite aguda exige internação e tratamento definitivo.\n\nColecistectomia eletiva (D): adiar a cirurgia aumenta readmissões e complicações; a cirurgia precoce é preferida.",
    "reference": "Tokyo Guidelines 2018 (TG18) – Management of acute cholecystitis",
    "tags": [
      "colecistite aguda",
      "colecistectomia",
      "diretrizes de Tóquio"
    ],
    "tip": "Colecistite aguda: colecistectomia videolaparoscópica precoce, na mesma internação."
  },
  {
    "id": "iscmsp2025-23",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Um homem de 60 anos é atendido no pronto-socorro queixando-se de dor na região inguinal direita onde apresenta uma massa redutível que aumenta de tamanho ao esforço físico e melhora ao repouso. Ele não relata dor significativa, mas refere desconforto ocasional. Nega alteração de hábito intestinal e tem uma colonoscopia, realizada há 3 meses, normal. Melhor conduta a ser adotada neste momento:",
    "options": [
      "Ultrassonografia abdominal.",
      "Observação e reavaliação em 6 meses.",
      "Cirurgia de urgência.",
      "Reparação cirúrgica eletiva.",
      "Tomografia de abdômen e pelve."
    ],
    "correctAnswer": 3,
    "explanation": "Hérnia inguinal redutível e pouco sintomática, diagnosticada pelo exame físico, sem sinais de encarceramento ou estrangulamento. A conduta é a correção cirúrgica eletiva (técnica de Lichtenstein ou laparoscópica). A colonoscopia normal afasta neoplasia associada ao aumento de pressão abdominal. A espera vigilante pode ser considerada em homens assintomáticos, mas o paciente tem desconforto.",
    "commentary": "Ultrassonografia abdominal (A) e tomografia (E): o diagnóstico é clínico; imagem só se houver dúvida diagnóstica.\n\nObservação por 6 meses (B): possível apenas em hérnias assintomáticas/minimamente sintomáticas; o paciente tem dor e desconforto, então se indica correção.\n\nCirurgia de urgência (C): reservada a hérnia encarcerada ou estrangulada.",
    "reference": "HerniaSurge Group – International guidelines for groin hernia management. Hernia 2018",
    "tags": [
      "hérnia inguinal",
      "herniorrafia",
      "cirurgia eletiva"
    ],
    "tip": "Hérnia inguinal redutível sintomática: cirurgia eletiva."
  },
  {
    "id": "iscmsp2025-24",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Cirurgia",
    "text": "Um homem de 50 anos apresenta dor abdominal súbita e intensa no epigástrio, irradiando para o dorso. A dor piora ao deitar-se de costas e melhora ao se inclinar para frente. Ele também relata náuseas e vômitos. Exames laboratoriais mostram elevação de amilase de 1040 U/L. O fator etiológico mais comum para este quadro é:",
    "options": [
      "Colelitíase.",
      "Infecção bacteriana.",
      "Trauma abdominal.",
      "Uso de anti-inflamatórios.",
      "Consumo excessivo de álcool."
    ],
    "correctAnswer": 0,
    "explanation": "Dor epigástrica súbita em faixa, irradiada para o dorso, com melhora ao inclinar-se para frente e amilase > 3 vezes o limite superior: pancreatite aguda. A causa mais comum no mundo e no Brasil é a litíase biliar (microlitíase incluída), seguida pelo álcool.",
    "commentary": "Infecção bacteriana (B), trauma (C) e anti-inflamatórios (D): são causas raras de pancreatite.\n\nConsumo excessivo de álcool (E): é a segunda causa mais comum (em alguns serviços predomina em homens), mas na média a litíase biliar lidera.",
    "reference": "Tenner S et al. – American College of Gastroenterology Guideline: Management of Acute Pancreatitis, 2024",
    "tags": [
      "pancreatite aguda",
      "colelitíase",
      "abdome agudo"
    ],
    "tip": "Pancreatite: 1º cálculo biliar, 2º álcool."
  },
  {
    "id": "iscmsp2025-25",
    "topography": "16",
    "topic": "Perfuração de víscera oca",
    "module": "Cirurgia",
    "text": "Um paciente de 60 anos é atendido no pronto-socorro histórico de úlcera péptica e apresenta dor abdominal súbita sem sinais de peritonite. A radiografia de tórax mostra pequena quantidade de ar no hipocôndrio esquerdo. Paciente mantém estabilidade hemodinâmica O próximo passo no manejo deste paciente deve ser:",
    "options": [
      "Solicitação de endoscopia digestiva alta.",
      "Tomografia computadorizada abdominal com contraste EV.",
      "Administração de antiácidos e observação.",
      "Cirurgia de urgência.",
      "Tratamento com inibidores de bomba de prótons."
    ],
    "correctAnswer": 1,
    "explanation": "Paciente com história de úlcera péptica, dor súbita e pneumoperitônio na radiografia, porém estável e sem peritonite. Antes de decidir entre cirurgia e tratamento não operatório (Taylor), a tomografia com contraste confirma o pneumoperitônio, localiza a perfuração, avalia extravasamento de contraste e líquido livre. Atenção: 'ar no hipocôndrio esquerdo' pode ser só a bolha gástrica — a TC esclarece.",
    "commentary": "Endoscopia (A): contraindicada na suspeita de perfuração (a insuflação aumenta o vazamento).\n\nAntiácidos e observação (C) ou IBP isolado (E): sem confirmação diagnóstica não se pode adotar conduta conservadora.\n\nCirurgia de urgência (D): indicada em peritonite ou instabilidade; aqui o quadro está bloqueado/estável, e a confirmação por TC vem antes.",
    "reference": "Tarasconi A et al. – Perforated and bleeding peptic ulcer: WSES guidelines. World J Emerg Surg 2020",
    "tags": [
      "úlcera péptica perfurada",
      "pneumoperitônio",
      "tomografia"
    ],
    "tip": "Suspeita de perfuração com paciente estável: TC de abdome antes de decidir."
  },
  {
    "id": "iscmsp2025-26",
    "topography": "6.2",
    "topic": "Pé diabético",
    "module": "Cirurgia",
    "text": "Um homem de 65 anos, diabético, apresenta uma úlcera no pé há uma semana. A lesão está rodeada de tecido necrosado e a área é dolorosa e com secreção purulenta. O exame físico revela eritema que se estende até a panturrilha. Há sinais de toxemia e febre de 39 °C. O paciente foi previamente tratado com antibiótico oral. O próximo passo mais adequado no manejo deste paciente deve ser:",
    "options": [
      "Administrar corticoide sistêmico para reduzir a inflamação.",
      "Aumentar a dose do antibiótico oral.",
      "Aplicar curativo de carvão ativado e acompanhar.",
      "Realizar desbridamento cirúrgico e iniciar antibiótico intravenoso.",
      "Iniciar fisioterapia para melhorar a circulação."
    ],
    "correctAnswer": 3,
    "explanation": "Pé diabético com úlcera, necrose, secreção purulenta, celulite que sobe até a panturrilha, toxemia e febre, já sem resposta a antibiótico oral: infecção grave (IWGDF/IDSA grau 4, com SIRS). Exige internação, antibiótico intravenoso de amplo espectro e desbridamento cirúrgico precoce de todo tecido necrótico/drenagem de coleções.",
    "commentary": "Corticoide sistêmico (A): não tem papel e piora controle glicêmico e infecção.\n\nAumentar a dose do antibiótico oral (B): infecção grave com toxemia exige via EV e controle cirúrgico do foco.\n\nCurativo de carvão ativado (C): cuidado local não resolve infecção profunda com necrose.\n\nFisioterapia (E): sem papel na fase aguda infecciosa.",
    "reference": "IWGDF/IDSA – Guidelines on the diagnosis and treatment of diabetes-related foot infections, 2023",
    "tags": [
      "pé diabético",
      "infecção de partes moles",
      "desbridamento"
    ],
    "tip": "Pé diabético com toxemia: antibiótico EV + desbridamento cirúrgico."
  },
  {
    "id": "iscmsp2025-27",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Um paciente de 70 anos, hipertenso e com insuficiência renal crônica, é admitido com uma infecção extensa e dolorosa na coxa, após uma pequena lesão cutânea. Ele tem febre de 38,5 °C e sinais de toxemia. O exame físico mostra uma área eritematosa, com necrose e drenagem de secreção malcheirosa. Há dor refratária A infecção mais provável nesse paciente é:",
    "options": [
      "Fasceite necrosante.",
      "Erisipela.",
      "Abscesso subcutâneo.",
      "Celulite.",
      "Miosite infecciosa."
    ],
    "correctAnswer": 0,
    "explanation": "Infecção de partes moles após pequena lesão, com toxemia, necrose, secreção fétida ('água de lavar pratos') e dor desproporcional/refratária em paciente com comorbidades (IRC): fasceíte necrosante. É emergência cirúrgica: desbridamento amplo e precoce + antibiótico de amplo espectro (incluindo clindamicina pela ação antitoxina).",
    "commentary": "Erisipela (B): infecção superficial (derme), com bordas nítidas e elevadas, sem necrose.\n\nAbscesso subcutâneo (C): coleção localizada, flutuante, sem necrose extensa nem toxemia importante.\n\nCelulite (D): eritema difuso sem necrose nem dor desproporcional.\n\nMiosite infecciosa (E): acometimento muscular (piomiosite), menos compatível com a necrose cutânea e secreção fétida descritas.",
    "reference": "Stevens DL et al. – Practice guidelines for the diagnosis and management of skin and soft tissue infections: IDSA 2014",
    "tags": [
      "fasceíte necrosante",
      "infecção de partes moles",
      "emergência cirúrgica"
    ],
    "tip": "Dor desproporcional + toxemia + necrose = fasceíte necrosante → desbridamento já."
  },
  {
    "id": "iscmsp2025-28",
    "topography": "16",
    "topic": "Nutrição cirúrgica",
    "module": "Cirurgia",
    "text": "Paciente masculino, 54 anos, foi admitido ao hospital para uma cirurgia de ressecção intestinal por complicações de doença de Crohn. Ele tem um histórico de perda de peso significativa nos últimos cinco meses (aproximadamente 12 kg), apresentando atualmente um IMC: 17,5 kg/m². No exame físico, observa-se massa muscular diminuída e sinais de hipovitaminose. O paciente também relata fadiga constante e episódios de diarreia frequente. Após a cirurgia, ele foi submetido à nutrição enteral, mas apresentou intolerância, necessitando de nutrição parenteral total (NPT), por sete dias. Durante este período, houve dificuldades no controle dos eletrólitos e distúrbios metabólicos.",
    "options": [
      "Suspender completamente a NPT ao primeiro sinal de tolerância à nutrição enteral, para evitar complicações hepáticas associadas à nutrição parenteral de longa duração.",
      "Introduzir nutrição oral precoce, mesmo com sinais de intolerância à enteral, para reduzir o risco de infecções relacionadas à nutrição parenteral prolongada.",
      "Manter a nutrição parenteral total (NPT), por tempo indeterminado, até que o paciente apresente melhora clínica significativa e normalização dos eletrólitos, independentemente da reintrodução gradual de nutrição enteral.",
      "Ajustar a nutrição parenteral total (NPT), com foco na redução da quantidade de carboidratos e aumento da oferta lipídica, considerando o risco de síndrome de realimentação em pacientes com desnutrição severa.",
      "Realizar monitoramento rigoroso dos níveis de fósforo, magnésio e potássio durante a transição da NPT para a nutrição enteral e oral, visando prevenir complicações como síndrome de realimentação e distúrbios eletrolíticos."
    ],
    "correctAnswer": 4,
    "explanation": "Paciente gravemente desnutrido (perda de 12 kg, IMC 17,5) que recebeu NPT e terá transição para dieta enteral/oral: alto risco de síndrome de realimentação. A conduta é monitorizar fósforo, magnésio e potássio (e tiamina) com frequência durante a reintrodução, repondo-os conforme necessário e progredindo o aporte de forma gradual.",
    "commentary": "Suspender a NPT ao primeiro sinal de tolerância (A): a transição deve ser gradual, mantendo a NPT até a via enteral cobrir ~60% das necessidades.\n\nNutrição oral precoce com intolerância (B): ofertar dieta a quem não tolera aumenta complicações; a intolerância precisa ser manejada.\n\nNPT por tempo indeterminado (C): deve-se usar o trato digestivo assim que possível; NPT prolongada tem riscos hepáticos e infecciosos.\n\nReduzir carboidrato e aumentar lipídio (D): na prevenção da realimentação reduz-se o aporte calórico total inicial (10–15 kcal/kg) e progride-se devagar; a troca de macronutrientes não é a medida-chave.\n\nObservação: o enunciado do caderno não traz a frase da pergunta; pelo contexto, pede-se a conduta mais adequada.",
    "reference": "ASPEN Consensus Recommendations for Refeeding Syndrome, 2020; BRASPEN – Diretriz de Terapia Nutricional no Paciente Grave",
    "tags": [
      "síndrome de realimentação",
      "nutrição parenteral",
      "desnutrição",
      "hipofosfatemia"
    ],
    "tip": "Desnutrido grave: monitorar P, Mg e K na reintrodução da dieta."
  },
  {
    "id": "iscmsp2025-29",
    "topography": "14",
    "topic": "Emergências obstétricas",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma mulher grávida de 32 semanas se envolve em um acidente de carro e chega ao pronto socorro consciente, com dor abdominal leve, sem sangramento vaginal. A frequência cardíaca fetal está normal e a paciente apresenta sinais vitais estáveis. Após o atendimento inicial, a paciente é submetida a uma ultrassonografia, que não demonstra descolamento placentário. Seu tipo sanguíneo é A positivo. A conduta mais adequada para essa paciente é:",
    "options": [
      "Administração de imunoglobulina anti-Rh(D).",
      "Alta imediata, pois a paciente e o feto estão estáveis.",
      "Observação hospitalar por 24 horas, monitorando sinais maternos e fetais.",
      "Realizar cesariana de urgência devido ao risco de trauma.",
      "Administração de corticosteroides para maturação fetal."
    ],
    "correctAnswer": 2,
    "explanation": "Gestante de 32 semanas vítima de trauma automobilístico, estável, com feto bem e sem descolamento à ultrassonografia. A ultrassonografia tem baixa sensibilidade para descolamento prematuro de placenta, que pode se manifestar horas depois. Recomenda-se monitorização materno-fetal (cardiotocografia contínua) por pelo menos 4–6 horas, estendendo-se para 24 h se houver contrações, dor, sangramento ou alterações. A banca adotou a observação por 24 h.",
    "commentary": "Imunoglobulina anti-D (A): a paciente é Rh positivo; não há indicação.\n\nAlta imediata (B): o descolamento pode ser tardio; é obrigatória a observação.\n\nCesariana de urgência (D): sem sofrimento fetal ou descolamento, não há indicação.\n\nCorticoide (E): sem previsão de parto prematuro iminente, não se indica.",
    "reference": "ATLS 10ª ed. – Trauma na gestante; ACOG – Guidelines for diagnostic imaging and trauma during pregnancy",
    "tags": [
      "trauma na gestação",
      "descolamento prematuro de placenta",
      "cardiotocografia"
    ],
    "tip": "Trauma na gestante ≥ 20–24 semanas: monitorização fetal mínima de 4–6 h, mesmo com tudo normal."
  },
  {
    "id": "iscmsp2025-30",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Uma idosa de 82 anos foi atropelada enquanto atravessava a rua e foi levada ao pronto socorro. Ela apresenta fraturas múltiplas, incluindo de pelve e costelas. A paciente está consciente, com 15 pontos na escala de Glasgow, mas com dor intensa. As prioridades no manejo inicial dessa paciente devem ser:",
    "options": [
      "Administração de antibióticos profiláticos para prevenir infecções.",
      "Controle da dor e observação em casa.",
      "Estabilização das fraturas e encaminhamento para tomografia de corpo inteiro.",
      "Ventilação e circulação, seguida de controle da dor.",
      "Avaliação ortopédica e do cirurgião de tórax."
    ],
    "correctAnswer": 3,
    "explanation": "Idosa politraumatizada (fratura de pelve e costelas): o atendimento segue o ATLS (ABCDE). Mesmo consciente, as prioridades são via aérea com proteção de coluna, ventilação (fraturas de costelas podem gerar tórax instável/pneumotórax) e circulação (fratura de pelve causa choque hemorrágico). Depois, analgesia — essencial em fraturas de costela no idoso para evitar complicações respiratórias.",
    "commentary": "Antibiótico profilático (A): não é prioridade do atendimento inicial.\n\nControle da dor e observação em casa (B): idosa politraumatizada com fratura de pelve deve ser internada.\n\nEstabilizar fraturas e tomografia (C): antes vêm A, B e C; a TC só em paciente estabilizado.\n\nAvaliação ortopédica e torácica (E): vem depois da avaliação primária.",
    "reference": "American College of Surgeons – ATLS, 10ª ed. (2018)",
    "tags": [
      "politrauma",
      "ATLS",
      "trauma no idoso",
      "fratura de pelve"
    ],
    "tip": "Trauma: sempre ABCDE antes de qualquer outra coisa."
  },
  {
    "id": "iscmsp2025-31",
    "topography": "4.1",
    "topic": "Distúrbios hidroeletrolíticos",
    "module": "Clínica Médica",
    "text": "Paciente com diagnóstico de câncer de pulmão de pequenas células, chega ao pronto socorro apresentando confusão mental, náuseas, vômitos e fadiga intensa. Ao exame físico, nota-se edema generalizado. Exames laboratoriais revelam sódio sérico: 120 mEq/L. O diagnóstico mais provável para esse quadro é:",
    "options": [
      "Insuficiência renal aguda.",
      "Síndrome de lise tumoral.",
      "Metástase cerebral.",
      "Hipercalcemia maligna.",
      "Hiponatremia por síndrome de secreção inapropriada de ADH (SIADH)."
    ],
    "correctAnswer": 4,
    "explanation": "O carcinoma de pequenas células do pulmão é a principal neoplasia associada à secreção ectópica de ADH (SIADH). Confusão mental, náuseas, vômitos e fadiga com sódio de 120 mEq/L configuram hiponatremia sintomática por SIADH.",
    "commentary": "Insuficiência renal aguda (A): sem dados laboratoriais de função renal que a sustentem.\n\nSíndrome de lise tumoral (B): típica após quimioterapia de tumores muito proliferativos, com hipercalemia, hiperfosfatemia e hiperuricemia.\n\nMetástase cerebral (C): pode causar confusão, mas não explica o sódio de 120.\n\nHipercalcemia maligna (D): mais associada ao carcinoma epidermoide (PTHrP); o dado laboratorial fornecido é a hiponatremia.\n\nObservação: o 'edema generalizado' do enunciado não é típico da SIADH, que é euvolêmica — ponto de imprecisão da questão, mas a associação pequenas células + hiponatremia aponta para SIADH.",
    "reference": "Spasovski G et al. – Clinical practice guideline on diagnosis and treatment of hyponatraemia, 2014",
    "tags": [
      "SIADH",
      "carcinoma de pequenas células",
      "hiponatremia",
      "síndrome paraneoplásica"
    ],
    "tip": "Pequenas células = SIADH (e Cushing ectópico); epidermoide = hipercalcemia."
  },
  {
    "id": "iscmsp2025-32",
    "topography": "14",
    "topic": "Emergências neurológicas",
    "module": "Clínica Médica",
    "text": "Um paciente com linfoma não-Hodgkin chega ao pronto-socorro com dor lombar intensa e perda de força nos membros inferiores, além de dificuldade para urinar. O exame fisico revela diminuição da sensibilidade e da força nos membros inferiores, com reflexos alterados. A conduta mais adequada para esse paciente deve ser:",
    "options": [
      "Monitoramento clínico com observação de sintomas.",
      "Administração de quimioterapia de emergência.",
      "Radioterapia imediata para descompressão medular.",
      "Uso de diuréticos para reduzir edema medular.",
      "Administração de antibióticos para tratar infecção."
    ],
    "correctAnswer": 2,
    "explanation": "Paciente oncológico com lombalgia, paraparesia, alteração de sensibilidade e retenção urinária: compressão medular metastática/neoplásica, emergência oncológica. Deve-se iniciar dexametasona imediatamente e indicar tratamento descompressivo — radioterapia (linfomas são muito radiossensíveis) ou cirurgia em casos selecionados. Entre as alternativas, a radioterapia de urgência é a resposta.",
    "commentary": "Monitorização clínica (A): o atraso leva a déficit neurológico permanente.\n\nQuimioterapia de emergência (B): pode ter papel em linfomas quimiossensíveis, mas não é a conduta padrão para descompressão.\n\nDiuréticos (D): não reduzem edema medular; usa-se corticoide.\n\nAntibióticos (E): não há sinais de infecção.",
    "reference": "NICE Guideline NG234 – Spinal metastases and metastatic spinal cord compression, 2023",
    "tags": [
      "compressão medular",
      "emergência oncológica",
      "linfoma não Hodgkin",
      "radioterapia"
    ],
    "tip": "Compressão medular neoplásica: dexametasona já + radioterapia/cirurgia."
  },
  {
    "id": "iscmsp2025-33",
    "topography": "16",
    "topic": "Obstrução intestinal",
    "module": "Cirurgia",
    "text": "Um paciente de 68 anos de idade, com histórico de múltiplas cirurgias abdominais anteriores, apresenta-se no pronto-socorro com queixa de dor abdominal difusa de início há dois dias, acompanhada de distensão abdominal, náuseas e vômitos fecaloides. O exame físico revela um abdômen distendido e timpânico à percussão, com ruídos hidroaéreos metálicos. Não há abaulamentos na região inguinocrural. A radiografia de abdômen em pé mostra níveis hidroaéreos em alças intestinais dilatadas. Com base nos achados clínicos e de imagem, o diagnóstico mais provável e a conduta inicial mais adequada são, respectivamente,",
    "options": [
      "Obstrução intestinal por intussuscepção; indicada cirurgia imediata.",
      "Obstrução intestinal por bridas; indicada passagem de sonda nasogástrica e observação clínica.",
      "ĺleo paralítico secundário a distúrbio eletrolítico; indicada reposição hidroeletrolítica.",
      "Obstrução intestinal por neoplasia colorretal; indicada quimioterapia imediata.",
      "Obstrução intestinal por diverticulite; indicada ressecção intestinal e colostomia a Hartmann."
    ],
    "correctAnswer": 1,
    "explanation": "Múltiplas laparotomias prévias, dor, distensão, vômitos fecaloides, ruídos metálicos e níveis hidroaéreos: obstrução de intestino delgado por bridas (aderências), a causa mais comum em operados. Sem sinais de estrangulamento (febre, peritonite, taquicardia, acidose), a conduta inicial é não operatória: jejum, sonda nasogástrica para descompressão, hidratação e correção eletrolítica, com contraste hidrossolúvel (gastrografina) diagnóstico-terapêutico e observação por até 72 h.",
    "commentary": "Intussuscepção com cirurgia imediata (A): rara no adulto e sem relação com as cirurgias prévias.\n\nÍleo paralítico (C): cursa com ruídos diminuídos/ausentes, não metálicos, e o contexto aponta para obstrução mecânica.",
    "reference": "Ten Broek RPG et al. – Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update",
    "tags": [
      "obstrução intestinal",
      "bridas",
      "aderências",
      "abdome agudo obstrutivo"
    ],
    "tip": "Obstrução por bridas sem sinais de sofrimento: SNG + jejum + observação."
  },
  {
    "id": "iscmsp2025-34",
    "topography": "3.1",
    "topic": "Câncer colorretal",
    "module": "Cirurgia",
    "text": "Um paciente de 58 anos, portador de câncer colorretal, foi submetido a uma cirurgia de ressecção de parte do intestino grosso. Durante o procedimento, devido à extensão do tumor e à necessidade de preservar outras estruturas abdominais, foi realizada uma colostomia em alça. Após a cirurgia, o paciente se queixa de dificuldades para lidar com a bolsa de colostomia e manifesta dúvidas sobre os cuidados necessários para evitar complicações, como infecções ou irritações cutâneas. Ele também relata sentir-se inseguro quanto à possibilidade de retorno à função intestinal normal no futuro. O anatomopatológico revelou tratar-se de um adenocarcinoma moderadamente invasivo T3N1MO. Foi encaminhado para tratamento complementar. Esta colostomia poderá ser fechada após",
    "options": [
      "exame ultrassonográfico do reto.",
      "4 semanas.",
      "2 semanas, se não houver deiscência da anastomose.",
      "realização de enema opaco.",
      "re-estadiamento adequado pós tratamento adjuvante."
    ],
    "correctAnswer": 4,
    "explanation": "A colostomia em alça foi feita como derivação temporária. Como o tumor é T3N1 (estádio III), o paciente fará quimioterapia adjuvante. O fechamento (reconstrução do trânsito) só deve ser programado depois do tratamento complementar, com re-estadiamento que confirme ausência de recidiva ou metástase e avaliação da integridade do segmento distal.",
    "commentary": "Ultrassonografia do reto (A) e enema opaco (D): podem fazer parte da avaliação do segmento distal, mas isoladamente não definem o momento do fechamento num paciente oncológico em adjuvância.\n\n4 semanas (B) e 2 semanas (C): prazos curtos ignoram a necessidade de concluir a quimioterapia adjuvante e reestadiar; o fechamento precoce é discutido em ostomias de proteção de anastomoses não oncológicas.",
    "reference": "Sociedade Brasileira de Coloproctologia; NCCN Guidelines – Colon Cancer, 2024",
    "tags": [
      "colostomia",
      "câncer colorretal",
      "estomas",
      "quimioterapia adjuvante"
    ],
    "tip": "Ostomia em paciente oncológico: fechar só após adjuvância e re-estadiamento."
  },
  {
    "id": "iscmsp2025-35",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Um paciente de 58 anos, portador de câncer colorretal, foi submetido a uma cirurgia de ressecção de parte do intestino grosso. Durante o procedimento, devido à extensão do tumor e à necessidade de preservar outras estruturas abdominais, foi realizada uma colostomia em alça. Após a cirurgia, o paciente se queixa de dificuldades para lidar com a bolsa de colostomia e manifesta dúvidas sobre os cuidados necessários para evitar complicações, como infecções ou irritações cutâneas. Ele também relata sentir-se inseguro quanto à possibilidade de retorno à função intestinal normal no futuro. O anatomopatológico revelou tratar-se de um adenocarcinoma moderadamente invasivo T3N1MO. A principal orientação que deve ser dada ao paciente para evitar complicações relacionadas à colostomia deve ser:",
    "options": [
      "Não é necessário consultar um profissional especializado em estomaterapia, pois os cuidados com a colostomia são simples e não exigem acompanhamento especializado.",
      "Lavar a área ao redor do estoma apenas com água e sabão neutro, evitando o uso de produtos agressivos à pele.",
      "Trocar a bolsa de colostomia apenas quando estiver completamente cheia, para economizar material.",
      "Usar qualquer tipo de creme ou loção ao redor do estoma, sem se preocupar com a composição dos produtos",
      "Evitar a manipulação do estoma e deixar a área sempre coberta, para evitar o contato com o ambiente externo."
    ],
    "correctAnswer": 1,
    "explanation": "Cuidados com a pele periestomal: higiene com água e sabão neutro, secando bem, sem álcool, éter, mercúrio ou cremes que impeçam a aderência da placa. Recortar a placa no tamanho exato do estoma, esvaziar a bolsa ao atingir 1/3 a 1/2 da capacidade e manter acompanhamento com estomaterapeuta.",
    "commentary": "Dispensar estomaterapia (A): o acompanhamento especializado reduz complicações (dermatite, retração, hérnia) e melhora a adaptação.\n\nTrocar só quando cheia (C): a bolsa deve ser esvaziada com 1/3–1/2 do volume, pelo risco de descolamento e vazamento.\n\nQualquer creme ou loção (D): produtos oleosos impedem a fixação da placa e alguns irritam a pele.\n\nEvitar manipular e manter coberto (E): o estoma deve ser observado e higienizado; não precisa de curativo oclusivo além do próprio equipamento coletor.",
    "reference": "Ministério da Saúde – Guia de atenção à saúde da pessoa com estomia, 2021",
    "tags": [
      "colostomia",
      "estomaterapia",
      "cuidados com estoma"
    ],
    "tip": "Pele periestomal: água e sabão neutro, nada de cremes."
  },
  {
    "id": "iscmsp2025-36",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma gestante de 32 anos, G2P1A0, com 34 semanas de gestação, chega ao pronto-socorro com queixas de dor abdominal intensa no quadrante superior direito, irradiando para o ombro direito, acompanhada de náuseas e vômitos. A paciente relata ter tido um episódio de pré-eclâmpsia em sua primeira gestação, mas até o momento, nesta gravidez, não apresentou alterações significativas na pressão arterial. Ao exame físico, encontra-se hipertensa (160 x 110 mmHg), com sinais de icterícia e hematomas em abdômen. A ultrassonografia abdominal mostra líquido livre no abdômen, sugerindo hemoperitônio. O exame de sangue revela hemoglobina de 8 g/dL e plaquetas de 80.000/mm³. Diante desse quadro, o diagnóstico mais provável é:",
    "options": [
      "Trombose da veia porta com hemorragia intra-abdominal.",
      "Ruptura hepática espontânea associada à Síndrome HELLP.",
      "Hemorragia por descolamento prematuro de placenta.",
      "Apendicite aguda complicada com hemoperitônio.",
      "Hepatite viral com complicação hemorrágica."
    ],
    "correctAnswer": 1,
    "explanation": "Gestante de 34 semanas, hipertensa grave (160 × 110 mmHg), com dor em hipocôndrio direito irradiada ao ombro, icterícia, anemia, plaquetopenia (80.000) e hemoperitônio: hematoma subcapsular hepático roto associado à síndrome HELLP. Complicação rara e gravíssima, que exige estabilização, laparotomia (controle do sangramento hepático) e interrupção da gestação.",
    "commentary": "Trombose de veia porta (A): não explica hipertensão, plaquetopenia e icterícia nesse contexto.\n\nDescolamento prematuro de placenta (C): sangramento é retroplacentário/vaginal, com hipertonia uterina; não produz hemoperitônio nem dor irradiada ao ombro.\n\nApendicite complicada (D): não explica a hipertensão grave e a plaquetopenia.\n\nHepatite viral (E): não se acompanha de crise hipertensiva e hemoperitônio.",
    "reference": "FEBRASGO – Protocolo: Pré-eclâmpsia nos seus diversos aspectos, 2021; Ministério da Saúde – Manual de Gestação de Alto Risco, 2022",
    "tags": [
      "síndrome HELLP",
      "pré-eclâmpsia",
      "rotura hepática",
      "hemoperitônio"
    ],
    "tip": "Pré-eclâmpsia + dor no hipocôndrio direito/ombro + hemoperitônio = rotura de hematoma hepático (HELLP)."
  },
  {
    "id": "iscmsp2025-37",
    "topography": "3.3",
    "topic": "Coledocolitíase",
    "module": "Cirurgia",
    "text": "Paciente do sexo feminino, 28 anos, procurou à emergência com quadro de icterícia progressiva há 10 dias, acompanhada de dor abdominal em hipocôndrio direito e colúria, náuseas e vômitos. Relata episódios prévios de dor semelhante, associados à ingestão de alimentos gordurosos, mas sem icterícia. Ao exame físico, encontra-se com escleras ictéricas, dor à palpação no hipocôndrio direito, sem febre. Os exames laboratoriais mostram bilirrubina direta (8,5 mg/dL), amilase de 80 Ul e um leucograma de 8.500 mm³ sem desvio. A ultrassonografia abdominal evidencia dilatação das vias biliares intra e extra-hepáticas, sem fatores obstrutivos ao método e a presença de cálculos móveis em vesícula biliar. Não se observa lesões expansivas hepáticas. O diagnóstico mais provável, dentre os abaixo:",
    "options": [
      "Pancreatite aguda.",
      "Colecistite aguda.",
      "Colangite.",
      "Tumor periampular.",
      "Coledocolitíase."
    ],
    "correctAnswer": 4,
    "explanation": "Jovem com cólicas biliares prévias, colelitíase, icterícia colestática (BD 8,5), colúria e dilatação das vias biliares intra e extra-hepáticas, sem febre e sem leucocitose: obstrução do colédoco por cálculo — coledocolitíase. O cálculo distal frequentemente não é visto à ultrassonografia (gás duodenal), mas a dilatação o denuncia. Próximo passo: colangiorressonância ou CPRE (alto risco pelos critérios da ASGE).",
    "commentary": "Pancreatite aguda (A): amilase de 80 U/L é normal.\n\nColecistite aguda (B): teria febre, dor contínua, Murphy e leucocitose; não causa dilatação de vias biliares.\n\nColangite (C): exigiria febre e sinais inflamatórios (tríade de Charcot).\n\nTumor periampular (D): menos provável em mulher jovem com cálculos e cólicas prévias; a icterícia tumoral costuma ser indolor e progressiva.",
    "reference": "ASGE guideline on the role of endoscopy in the evaluation and management of choledocholithiasis, 2019",
    "tags": [
      "coledocolitíase",
      "icterícia obstrutiva",
      "colelitíase"
    ],
    "tip": "Colelitíase + icterícia + via biliar dilatada sem febre = coledocolitíase."
  },
  {
    "id": "iscmsp2025-38",
    "topography": "3.1",
    "topic": "Diverticulose/diverticulite",
    "module": "Cirurgia",
    "text": "Paciente feminina 63 anos, empresária, tem uma história clinica e um quadro sugestivo de diverticulite aguda. Não está séptica e não há falências orgânicas. Seu hemograma mostra Hb: 7,4 g/dL, leucocitose: 24.100 mm³, com desvio a esquerda e PCR: 303mg/L Foi submetida à tomografia de abdômen cujas imagens de interesse são mostradas a seguir Foi iniciado tratamento inicial com ceftriaxone e metronidazol EV. Com relação ao diagnóstico e melhor conduta no momento, é correto:",
    "options": [
      "O diagnóstico sugere uma diverticulite Hinchey I e a paciente deve ser internada para continuar o tratamento com antibióticos por uma semana.",
      "Trata-se mesmo de uma diverticulite não complicada e o tratamento poderá ser concluído em regime ambulatorial após observação inicial por 48 hs.",
      "Trata-se de uma diverticulite complicada e o melhor tratamento é a sigmoidectomia a Hartmann após transfusão para correção da anemia.",
      "Não é possível afastar o diagnostico de neoplasia e a melhor opção, neste momento, é a colonoscopia para definição diagnóstica e de conduta.",
      "O diagnostico é uma provável diverticulite Hinchey II e a melhor conduta é a punção guiada por imagem e a observação da evolução."
    ],
    "correctAnswer": 4,
    "explanation": "Diverticulite aguda com grande resposta inflamatória (leucócitos 24.100, PCR 303) e tomografia mostrando coleção pélvica com nível hidroaéreo, distante do cólon: abscesso pélvico — Hinchey II. Paciente sem sepse ou falência orgânica: o tratamento é antibiótico EV associado à drenagem percutânea guiada por imagem (abscessos > 3–4 cm) e observação da evolução. Colonoscopia só 6–8 semanas depois, para afastar neoplasia.",
    "commentary": "Hinchey I (A): abscesso pericólico pequeno, tratado só com antibiótico; a imagem mostra coleção pélvica maior.\n\nDiverticulite não complicada com tratamento ambulatorial (B): há abscesso — é complicada.\n\nSigmoidectomia a Hartmann (C): indicada na peritonite purulenta/fecal (Hinchey III/IV) ou falha da drenagem.\n\nColonoscopia agora (D): contraindicada na fase aguda pelo risco de perfuração; fazer após 6–8 semanas.",
    "reference": "Hall J et al. – ASCRS Clinical Practice Guidelines for the Management of Left-sided Colonic Diverticulitis, 2020; WSES Guidelines for acute left-sided colonic diverticulitis, 2020",
    "tags": [
      "diverticulite aguda",
      "classificação de Hinchey",
      "abscesso pélvico",
      "drenagem percutânea"
    ],
    "tip": "Abscesso diverticular grande (Hinchey II): antibiótico + drenagem percutânea.",
    "image": "/images/iscmsp2025-38.webp"
  },
  {
    "id": "iscmsp2025-39",
    "topography": "1.5",
    "topic": "Nódulos tireoidianos",
    "module": "Cirurgia",
    "text": "Paciente de 45 anos, sexo feminino, admitida em consulta ambulatorial é encaminhada por clínico generalista para avaliação de nódulo de tireoide identificado ao ultrassom. A paciente é assintomática, sem comorbidade conhecida e possui hábitos de vida saudáveis. Nega histórico familiar de neoplasias. Ao Exame físico há um nódulo tireoidiano de 2 cm em lobo tireoidiano direito, endurecido. Exames laboratoriais sem alterações. USG: nódulo tireoidiano em terço médio de lobo direito, de 2,4x2,2x2,2 cm, hipoecogênico, com microcalcificações, vascularização de periférica para central ao doppler colorido. Trata-se de um nódulo tireoidiano",
    "options": [
      "suspeito e a paciente deve ser submetida a biópsia do nódulo.",
      "suspeito para câncer de tireoide e a paciente deve ser submetida à tireoidectomia total.",
      "suspeito para câncer de tireoide e a paciente deve ser submetida a punção aspirativa de agulha fina para diagnóstico.",
      "pequeno e sem indicação de investigação.",
      "de aspecto benigno e a paciente deve ser submetida a cirurgia, se apresentar sintomas compressivos."
    ],
    "correctAnswer": 2,
    "explanation": "Nódulo de 2,4 cm, sólido, hipoecogênico, com microcalcificações e consistência endurecida: alta suspeita (TI-RADS 5/ATA alta suspeição). Nódulos de alta suspeita ≥ 1 cm devem ser puncionados — punção aspirativa por agulha fina (PAAF) guiada por ultrassom, com laudo em Bethesda, antes de decidir a cirurgia.",
    "commentary": "Biópsia do nódulo (A): o termo é genérico; o método padrão na tireoide é a PAAF (não biópsia por agulha grossa ou cirúrgica). A banca preferiu a alternativa que nomeia o exame correto.\n\nTireoidectomia total direta (B): sem citologia não se define a extensão da cirurgia.\n\nPequeno e sem investigação (D): 2,4 cm com características suspeitas tem indicação formal.\n\nAspecto benigno (E): microcalcificações e hipoecogenicidade são sinais de malignidade.",
    "reference": "Haugen BR et al. – 2015 ATA Management Guidelines for Thyroid Nodules and Differentiated Thyroid Cancer; ACR TI-RADS, 2017",
    "tags": [
      "nódulo tireoidiano",
      "PAAF",
      "TI-RADS",
      "câncer de tireoide"
    ],
    "tip": "Nódulo de tireoide suspeito ≥ 1 cm: PAAF guiada por US."
  },
  {
    "id": "iscmsp2025-40",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Cirurgia",
    "text": "Mulher de 59 anos, apresenta dor epigástrica constante irradiada para o dorso, anorexia, náuseas e vômitos. Havia sido hospitalizada há 1 mês por um episódio de pancreatite com remissão com tratamento clínico em torno de cinco dias, cujo diagnóstico foi um provável pancreatite aguda biliar. É novamente admitida com diagnóstico de pancreatite aguda recorrente e apresente APACHE II de 5 na admissão. É iniciado um tratamento clínico com melhora clínica com antibióticos e, neste intervalo, uma tomografia de abdome é realizada (imagem não disponível no caderno). Melhor opção para o tratamento neste momento:",
    "options": [
      "Nutrição enteral e observação clínica.",
      "Nutrição parenteral total.",
      "Debridamento cirúrgico e drenagem do pâncreas.",
      "CPRE e colecistectomia.",
      "Cistogastrostomia ou cistojejunoanastomose."
    ],
    "correctAnswer": 0,
    "explanation": "Pancreatite aguda biliar recorrente, leve (APACHE II 5) e com boa evolução clínica. A tomografia (não reproduzida no caderno disponível) mostra, provavelmente, coleção peripancreática aguda. Coleções precoces (< 4 semanas) e assintomáticas não devem ser drenadas: a maioria regride. Conduta: suporte, nutrição enteral precoce por via oral/enteral e observação. A colecistectomia na mesma internação é recomendada na pancreatite biliar leve, mas não é a 'melhor opção neste momento' frente a uma coleção em evolução na leitura da banca.",
    "commentary": "Nutrição parenteral (B): a via enteral é preferida — preserva a barreira intestinal e reduz infecções.\n\nDesbridamento cirúrgico (C): só para necrose infectada, de preferência após 4 semanas (necrose encapsulada) e por abordagem escalonada.\n\nCPRE e colecistectomia (D): a CPRE só está indicada com colangite ou obstrução biliar persistente.\n\nCistogastrostomia (E): para pseudocisto maduro (> 4 semanas, parede definida) e sintomático.",
    "reference": "Tenner S et al. – ACG Guideline: Management of Acute Pancreatitis, 2024; Banks PA et al. – Revised Atlanta Classification, 2012",
    "tags": [
      "pancreatite aguda",
      "coleção peripancreática",
      "nutrição enteral"
    ],
    "tip": "Coleção pancreática precoce e assintomática: não drenar, observar."
  },
  {
    "id": "iscmsp2025-41",
    "topography": "11",
    "module": "Pediatria",
    "text": "Uma gestante com 32 anos de idade, segunda gestação e segundo parto, com 39 semanas de idade gestacional, evolui para parto vaginal, após a observação de desacelerações nos batimentos cardíacos fetais, nos 40 minutos que antecederam o nascimento. Recém-nascido hipotônico e sem movimentos respiratórios. Nesse caso, acerca do cuidado e clampeamento do cordão, deve-se realizar",
    "options": [
      "manobra delicada de estímulo tátil no dorso, no máximo 2 vezes, e aguardar 60 segundos para clampear o cordão, uma vez que se demonstra vantagem na hemoglobina e na resposta às manobras de reanimação.",
      "a ordenha do cordão (10 cm) e realizar manobra delicada de estimulo tátil no dorso, ambos apenas uma vez e clampear imediatamente o cordão.",
      "o clampeamento do cordão após 60 segundos, sem estímulos, uma vez que se demonstra vantagem na hemoglobina e na resposta às manobras de reanimação.",
      "a ordenha do cordão (10 cm), duas vezes, e clampear a seguir, o que garante um melhor aporte de hemoglobina e não retarda o início da reanimação.",
      "o clampeamento imediato do cordão, sugerindo-se realizar manobra delicada de estímulo tátil no dorso, no máximo 2 vezes, antes do clampeamento, não retardando o início da reanimação."
    ],
    "correctAnswer": 4,
    "explanation": "Recém-nascido a termo que nasce hipotônico e sem respirar (não vigoroso): pelas diretrizes da SBP 2022, recomenda-se o clampeamento imediato do cordão para não atrasar a reanimação. Sugere-se, antes do clampeamento, estímulo tátil delicado no dorso, no máximo duas vezes. Em seguida, o RN vai para a mesa de reanimação (passos iniciais e VPP no primeiro minuto de vida).",
    "commentary": "Aguardar 60 s para clampear (A, C): o clampeamento tardio é indicado ao RN com boa vitalidade (respirando/chorando e com tônus em flexão).\n\nOrdenha do cordão (B, D): não é recomendada em RN ≥ 34 semanas não vigoroso, por falta de evidência de segurança.",
    "reference": "Sociedade Brasileira de Pediatria – Reanimação do recém-nascido ≥ 34 semanas em sala de parto: diretrizes 2022",
    "tags": [
      "reanimação neonatal",
      "clampeamento do cordão",
      "sala de parto"
    ],
    "tip": "RN não vigoroso: estímulo tátil no dorso (até 2x) e clampeamento imediato."
  },
  {
    "id": "iscmsp2025-42",
    "topography": "10",
    "topic": "Raiva",
    "module": "Pediatria",
    "text": "Uma criança com 12 anos, em viagem de férias em um hotel em floresta tropical, foi mordida no rosto por um macaco. Os pais recorreram ao médico que, além de cuidados imediatos com a ferida e as outras medidas, considerando que a criança tinha a vacinação conforme o calendário do PNI (Programa Nacional de Imunizações), deve recomendar:",
    "options": [
      "Vacina antitetânica e antibioticoterapia.",
      "Soro antitetânico e aciclovir.",
      "Vacina antitetânica e vacina antirrábica.",
      "Soro antitetânico e antibioticoterapia.",
      "Vacina antitetânica e aciclovir."
    ],
    "correctAnswer": 2,
    "explanation": "Mordedura de primata (macaco) é sempre considerada exposição grave para raiva (animal silvestre, e a localização no rosto agrava). Indica-se soro (ou imunoglobulina) antirrábico + vacina antirrábica. Quanto ao tétano: criança de 12 anos com calendário do PNI em dia — o último reforço (DTP aos 4 anos) foi há mais de 5 anos; em ferimento de alto risco, recomenda-se reforço com vacina, sem soro antitetânico. Das alternativas, a mais completa é vacina antitetânica e vacina antirrábica.",
    "commentary": "Antibioticoterapia (A, D): a profilaxia com amoxicilina-clavulanato pode ser considerada em mordeduras, mas não substitui a profilaxia antirrábica, que é a medida obrigatória aqui.\n\nSoro antitetânico (B, D): indicado apenas para não vacinados ou com esquema incompleto/desconhecido.\n\nAciclovir (B, E): profilaxia para herpes B (Macacine herpesvirus 1) após mordedura de macacos do gênero Macaca; não é a recomendação padrão do Ministério da Saúde para primatas neotropicais.\n\nObservação: pela norma do MS, mordedura de primata indica também soro/imunoglobulina antirrábica junto com a vacina.",
    "reference": "Ministério da Saúde – Protocolo de profilaxia pré, pós e reexposição da raiva humana no Brasil, 2022; Guia de Vigilância em Saúde, 6ª ed.",
    "tags": [
      "raiva",
      "profilaxia antirrábica",
      "tétano",
      "mordedura animal"
    ],
    "tip": "Mordedura de macaco = exposição grave para raiva: soro + vacina."
  },
  {
    "id": "iscmsp2025-43",
    "topography": "11",
    "topic": "Alimentação complementar",
    "module": "Pediatria",
    "text": "Os pais de uma menina com 4 anos de idade, preocupados com alguma seletividade alimentar que ela tem apresentado, desejam saber qual a proporção de cada um dos macronutrientes para uma alimentação adequada para sua filha. O médico deve recomendar que a fonte da oferta calórica diária seja composta, em porcentagem, de gordura, proteína e carboidrato, respectivamente, de, aproximadamente:",
    "options": [
      "40 - 10 - 50.",
      "20 - 30 - 50.",
      "20 - 20 - 60.",
      "30 - 30 - 40.",
      "60 - 20 - 20."
    ],
    "correctAnswer": 0,
    "explanation": "Para crianças de 4 a 18 anos, as faixas aceitáveis de distribuição de macronutrientes (AMDR) são: gordura 25–35%, proteína 10–30% e carboidrato 45–65% do valor calórico. Para 1–3 anos, gordura 30–40%, proteína 5–20% e carboidrato 45–65%. A alternativa mais próxima dessas faixas para uma criança de 4 anos é 40% de gordura, 10% de proteína e 50% de carboidrato (proporção clássica usada pela SBP para pré-escolares).",
    "commentary": "20-30-50 (B) e 20-20-60 (C): gordura de 20% fica abaixo do recomendado para a infância, essencial ao desenvolvimento neurológico.\n\n30-30-40 (D): carboidrato abaixo de 45% e proteína no limite superior.\n\n60-20-20 (E): excesso de gordura e carboidrato muito baixo.",
    "reference": "Sociedade Brasileira de Pediatria – Manual de Alimentação: orientações para alimentação do lactente ao adolescente, 4ª ed. (2018); IOM – Dietary Reference Intakes",
    "tags": [
      "nutrição infantil",
      "macronutrientes",
      "pré-escolar"
    ],
    "tip": "Criança pequena: ~50% carboidrato, 30–40% gordura, 10–15% proteína."
  },
  {
    "id": "iscmsp2025-44",
    "topography": "11",
    "module": "Pediatria",
    "text": "A Coqueluche é uma doença com elevada morbidade, especialmente nos primeiros meses de vida. O gráfico abaixo apresenta a situação epidemiológica e a relação da incidência da doença com a cobertura vacinal. O estado de São Paulo registrou 139 casos de coqueluche até a 23ª semana epidemiológica deste ano de 2024, encerrada em 8 de junho, representando alta de 768,7% na comparação ao mesmo período do ano passado, quando foram confirmados 16 registros. É correto afirmar que:",
    "options": [
      "A administração da vacina contra a coqueluche está indicada na gestante para que a mãe não seja vetor da doença ao recém-nascido, mas não confere proteção a ele através da passagem transplacentária de anticorpos.",
      "A vacina tríplice bacteriana contém componentes da cápsula da bactéria da coqueluche, sendo indicada a crianças com menos de 7 anos de idade, mesmo para as que já tiveram coqueluche, uma vez que esta doença não confere proteção permanente frente a novas infecções.",
      "O tratamento com cefalosporina de primeira geração na fase paroxística da doença abrevia o período de transmissibilidade, mas não demonstra efetividade em modificar o curso da doença.",
      "Pessoas não imunizadas contra a coqueluche devem ser monitoradas durante 21 dias após o último contato próximo e duradouro com pessoa infectada, para aparecimento de sinais clínicos de coqueluche, enquanto para os vacinados este período encurta-se para 10 dias.",
      "A vacina da coqueluche está indicada, segundo o Programa Nacional de Imunização (PNI) aos 2, 4 e 6 meses de vida, com reforço após o primeiro ano (próximo dos 15 meses) e, a seguir, a cada 10 anos."
    ],
    "correctAnswer": 1,
    "explanation": "A coqueluche não confere imunidade duradoura (nem a vacina), por isso crianças que tiveram a doença devem completar o esquema vacinal. A tríplice bacteriana (DTP) de células inteiras contém a bactéria inativada, e a acelular (DTPa) contém antígenos purificados (toxina pertussis, hemaglutinina filamentosa, pertactina, fímbrias) — a banca chamou de 'componentes da cápsula'. A DTP de células inteiras é usada até os 6 anos e 11 meses (< 7 anos).",
    "commentary": "Vacina na gestante não protege o RN (A): a dTpa na gestação (a partir de 20 semanas) é feita justamente para passar anticorpos IgG pela placenta e proteger o lactente nos primeiros meses.\n\nCefalosporina de primeira geração (C): o tratamento é com macrolídeo (azitromicina); cefalosporinas não são ativas de forma adequada. Antibiótico na fase paroxística reduz transmissão, mas pouco altera o curso.\n\nMonitorar 21 dias vs 10 dias (D): o período de incubação (até 21 dias) não muda com o estado vacinal; contactantes devem ser monitorados por 21 dias e receber quimioprofilaxia quando indicado.\n\nReforço a cada 10 anos (E): no PNI, após 2, 4 e 6 meses (penta), há reforços com DTP aos 15 meses e 4 anos; o reforço decenal é com dT (sem componente pertussis), exceto gestantes e profissionais de saúde (dTpa).",
    "reference": "Ministério da Saúde – Guia de Vigilância em Saúde, 6ª ed. (coqueluche); Calendário Nacional de Vacinação/PNI 2024",
    "tags": [
      "coqueluche",
      "vacina DTP",
      "dTpa",
      "imunizações"
    ],
    "tip": "Coqueluche não deixa imunidade permanente: vacinar mesmo quem já teve.",
    "image": "/images/iscmsp2025-44.webp"
  },
  {
    "id": "iscmsp2025-45",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "Uma menina com 10 anos apresenta início da puberdade e, após 6 meses, aparecem os pelos pubianos. A estatura está no percentil 75, sendo a altura alvo para percentil 50. Os pais ouviram de amigos que seria puberdade precoce e, preocupados, inclusive, com o \"início da menstruação\", procuram atendimento profissional. O médico deve orientar que o início da telarca",
    "options": [
      "não é considerado precoce, que varia dos 9 aos 12 anos, mas que, dado que a menarca ocorre cerca de 1 ano após a telarca, fica a critério da família o uso de medicamento para retardar o processo.",
      "pode ocorrer nessa idade, mas o aparecimento de pelos pubianos aos 10 anos e meio é manifestação de progressão rápida e o uso de medicamento para retardar o processo está indicado.",
      "está dentro do esperado, que varia dos 9 aos 12 anos e que a menarca da paciente deve ocorrer entre 12 e 13 anos, devendo-se apenas acompanhar.",
      "não é considerado precoce, mas que o aparecimento dos pelos pubianos é indicativo de que a menarca ocorrerá em até 6 meses, sendo indicada medicação para retardar o processo.",
      "não é considerado precoce e que após a telarca a média de tempo para a menarca é de 18 a 24 meses, devendo-se aguardar e acompanhar."
    ],
    "correctAnswer": 4,
    "explanation": "Nas meninas, a telarca é o primeiro sinal puberal e ocorre normalmente entre 8 e 13 anos; puberdade precoce é antes dos 8 anos. Telarca aos 10 anos é normal. A pubarca vem em seguida e a menarca ocorre, em média, 2 a 2,5 anos após a telarca (geralmente no estágio M4 de Tanner). Estatura no percentil 75 com alvo no 50 é compatível com o estirão puberal. A conduta é tranquilizar e acompanhar.",
    "commentary": "Medicação a critério da família (A): bloqueio puberal só tem indicação na puberdade precoce verdadeira; menarca não ocorre 1 ano após a telarca, e sim cerca de 2 anos.\n\nPubarca aos 10,5 anos como progressão rápida (B) e menarca em 6 meses com medicação (D): a sequência descrita é fisiológica; não há indicação de bloqueio.\n\nMenarca entre 12 e 13 anos (C): o prazo médio é de 18 a 24 meses após a telarca — a banca preferiu a alternativa com esse dado.",
    "reference": "Sociedade Brasileira de Pediatria – Departamento de Endocrinologia: Puberdade precoce e normal; Tratado de Pediatria SBP, 5ª ed.",
    "tags": [
      "puberdade",
      "telarca",
      "menarca",
      "estágios de Tanner"
    ],
    "tip": "Menarca ≈ 2 anos após a telarca; precoce em menina é antes dos 8 anos."
  },
  {
    "id": "iscmsp2025-46",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "A mortalidade infantil é um importante indicador de desenvolvimento de uma sociedade. No Japão, por exemplo, os valores são de menos de 3 óbitos em menores de 1 ano a cada mil nascidos vivos. O Mundo e o Brasil têm experimentado uma redução nestas taxas no último ano. A mortalidade infantil no Brasil situa-se em torno de:",
    "options": [
      "23.",
      "7,5.",
      "12,5.",
      "17.",
      "20,5."
    ],
    "correctAnswer": 2,
    "explanation": "A taxa de mortalidade infantil (óbitos em menores de 1 ano por 1.000 nascidos vivos) do Brasil tem ficado próxima de 12–13 por mil nos últimos anos (12,6 em 2023, segundo o Ministério da Saúde/IBGE).",
    "commentary": "23 (A) e 20,5 (E): valores do Brasil no início dos anos 2000.\n\n7,5 (B): patamar de países de renda mais alta, como os da Europa ou o Chile; ainda distante do Brasil.\n\n17 (D): valor aproximado do fim da década de 2000.",
    "reference": "IBGE – Tábuas Completas de Mortalidade; Ministério da Saúde – SIM/SINASC e Painel de Monitoramento da Mortalidade Infantil",
    "tags": [
      "mortalidade infantil",
      "indicadores de saúde",
      "epidemiologia"
    ],
    "tip": "Mortalidade infantil no Brasil ≈ 12–13/1.000 NV."
  },
  {
    "id": "iscmsp2025-47",
    "topography": "15",
    "topic": "Ética médica",
    "module": "Pediatria",
    "text": "Uma menina com 14 anos de idade é atendida pelo médico, enquanto a mãe a aguarda na sala de espera. A menina quer orientação (e pede sigilo), para uso de método contraceptivo, pois está namorando e tendo relações sexuais com um rapaz de 17 anos. Estão felizes e a menina apresenta plena capacidade de entendimento e de decisão acerca de sua saúde. O médico deve, além de deixar todas as decisões escritas em prontuário",
    "options": [
      "solicitar que a menor retorne em alguns dias em uma consulta com alguém de sua confiança, com mais de 18 anos de idade, para ser o interlocutor responsável, a fim de evitar a quebra de sigilo.",
      "comunicar aos responsáveis, de forma sigilosa, sem o conhecimento da adolescente, para que possam avaliar a situação e propor medidas para protegê-la.",
      "orientar sobre o risco de doenças e dar um prazo de alguns dias para a paciente revelar aos pais, caso contrário, o médico deverá quebrar o sigilo.",
      "avisar à menor que devem revelar aos responsáveis imediatamente, pois, caso haja algum evento adverso, incluindo gravidez não planejada, o profissional estará sujeito a penalidades.",
      "realizar as orientações e certificar-se de que houve entendimento por parte da adolescente mantendo o sigilo."
    ],
    "correctAnswer": 4,
    "explanation": "Adolescente de 14 anos com capacidade de discernimento, em relação consentida com parceiro de 17 anos, sem indício de violência ou risco à vida. O Código de Ética Médica (art. 74) e o ECA garantem o sigilo ao adolescente capaz de avaliar seu problema. O médico deve orientar sobre contracepção e prevenção de IST, verificar a compreensão e registrar tudo em prontuário, mantendo o sigilo. A quebra só se justifica diante de risco à vida/saúde ou violência (a relação com maior de 14 anos e sem violência não configura estupro de vulnerável).",
    "commentary": "Exigir acompanhante adulto (A): não é obrigatório para a consulta do adolescente com discernimento e pode afastá-la do serviço.\n\nComunicar aos responsáveis sem conhecimento dela (B): quebra indevida de sigilo.\n\nDar prazo para contar aos pais sob ameaça de quebra (C) e obrigar a revelação imediata (D): não há fundamento legal; o sigilo é direito do adolescente capaz.",
    "reference": "Conselho Federal de Medicina – Código de Ética Médica (art. 74); Ministério da Saúde – Proteger e cuidar da saúde de adolescentes na atenção básica, 2017",
    "tags": [
      "sigilo médico",
      "adolescência",
      "contracepção",
      "ética médica"
    ],
    "tip": "Adolescente com discernimento e sem risco: sigilo garantido."
  },
  {
    "id": "iscmsp2025-48",
    "topography": "11",
    "topic": "Púrpura de Henoch-Schönlein",
    "module": "Pediatria",
    "text": "Um menino, com 5 anos de idade, apresenta quadro de dor abdominal, dores articulares e aparecimento de lesões purpúricas, em relevo, em nádegas e membros inferiores, predominantemente. É levado ao pronto atendimento. Hemograma e coagulograma normais. Exame clínico sem alterações, exceto pelas lesões em pele. Havia história de infecção de amígdala há 17 dias, confirmada, na ocasião, pela pesquisa rápida de estreptococo em orofaringe, que foi tratada com amoxicilina. O médico faz hipótese de púrpura mediada por IgA (Púrpura de Henoch-Schönlein). Nesse caso,",
    "options": [
      "devem ser realizados exames de imagem pois a doença pode ser manifestação paraneoplásica.",
      "a doença afeta apenas a pele e articulações, sendo autolimitada, com prazo de cerca de 1 mês para resolução do quadro.",
      "a apresentação é atípica, uma vez que a idade mais frequente de acometimento é em adolescentes acima dos 13 anos.",
      "a fisiopatologia envolve o depósito de complexos imunes que contém IgA, em pequenos vasos.",
      "a amoxicilina é o principal desencadeante deste quadro."
    ],
    "correctAnswer": 3,
    "explanation": "Púrpura palpável em nádegas e membros inferiores, artralgia, dor abdominal, plaquetas e coagulograma normais após infecção de vias aéreas: vasculite por IgA (púrpura de Henoch-Schönlein). Fisiopatologicamente, há depósito de imunocomplexos contendo IgA1 (com galactose deficiente) na parede de pequenos vasos — pele, intestino, articulações e glomérulo — causando vasculite leucocitoclástica.",
    "commentary": "Exames de imagem por suspeita paraneoplásica (A): em crianças a associação com neoplasia é excepcional.\n\nSó pele e articulações, resolução em 1 mês (B): o trato gastrointestinal é acometido em até 75% e o rim em até metade dos casos — a nefrite define o prognóstico e exige seguimento com exames de urina por pelo menos 6 meses.\n\nApresentação atípica pela idade (C): o pico é entre 3 e 10 anos.\n\nAmoxicilina como desencadeante (E): infecções de vias aéreas (inclusive estreptocócicas) são o gatilho mais frequente; medicamentos são causas raras.",
    "reference": "Ozen S et al. – EULAR/PRINTO/PRES criteria for Henoch-Schönlein purpura, 2010; SHARE – European consensus-based recommendations for IgA vasculitis, 2019",
    "tags": [
      "púrpura de Henoch-Schönlein",
      "vasculite por IgA",
      "púrpura palpável"
    ],
    "tip": "HSP: púrpura palpável com plaquetas normais + dor abdominal + artralgia; acompanhar urina."
  },
  {
    "id": "iscmsp2025-49",
    "topography": "10",
    "topic": "HIV/AIDS",
    "module": "Pediatria",
    "text": "Gestante em uso de terapia para HIV, diagnosticado no inicio da gestação, é admitida em trabalho de parto, de termo. Em uso de terapia antirretroviral, que foi iniciada na segunda metade da gestação, mantendo Carga viral de 150 cópias. Quanto os cuidados recomendados ao recém-nascido, deve-se proceder ao clampeamento",
    "options": [
      "tardio de cordão, banho com água corrente, exame de carga viral e esquema de profilaxia que deve ser com 3 drogas, considerando o alto risco.",
      "imediato do cordão, banho com água corrente e exame de carga viral, antes do início do esquema profilático, que deve ser com 3 drogas, considerando o alto risco.",
      "imediato do cordão, limpeza vigorosa com compressas, evitando-se o banho, exame de carga viral e esquema de profilaxia com uma droga, considerando o baixo risco.",
      "tardio de cordão, banho com água corrente, exame de carga viral e esquema de profilaxia com uma droga, considerando o baixo risco.",
      "tardio de cordão, limpeza vigorosa com compressas, evitando-se o banho, exame de carga viral e esquema de profilaxia que deve ser com 3 drogas, considerando o alto risco."
    ],
    "correctAnswer": 1,
    "explanation": "Gestante com TARV iniciada só na segunda metade da gestação e carga viral detectável (150 cópias) próximo ao parto: RN de alto risco de transmissão vertical. Cuidados: clampeamento imediato do cordão, banho em água corrente logo após o parto (remover secreções), aspiração delicada se necessário, coleta de carga viral do RN antes de iniciar a profilaxia e profilaxia com 3 drogas (AZT + 3TC + RAL ou NVP, conforme peso/idade) iniciada nas primeiras horas (idealmente até 4 h).",
    "commentary": "Clampeamento tardio (A, D, E): no RN exposto ao HIV o clampeamento deve ser imediato.\n\nLimpeza vigorosa com compressas, sem banho (C, E): o banho deve ser feito em água corrente; limpeza vigorosa causa microlesões na pele.\n\nProfilaxia com uma droga (C, D): só para baixo risco — TARV desde o primeiro trimestre (ou antes de 28 semanas) com carga viral indetectável no terceiro trimestre.",
    "reference": "Ministério da Saúde – PCDT para Prevenção da Transmissão Vertical de HIV, Sífilis e Hepatites Virais, 2022 (atualização 2024)",
    "tags": [
      "HIV",
      "transmissão vertical",
      "recém-nascido exposto",
      "profilaxia antirretroviral"
    ],
    "tip": "RN exposto ao HIV: clampear imediatamente, banho em água corrente, profilaxia até 4 h."
  },
  {
    "id": "iscmsp2025-50",
    "topography": "10",
    "topic": "HIV/AIDS",
    "module": "Pediatria",
    "text": "Gestante em uso de terapia para HIV, diagnosticado no inicio da gestação, é admitida em trabalho de parto, de termo. Em uso de terapia antirretroviral, que foi iniciada na segunda metade da gestação, mantendo Carga viral de 150 cópias. A partir de 4 semanas de vida deve-se introduzir sulfametoxazol + trimetoprima, com o objetivo de profilaxia",
    "options": [
      "de infecções pela Entamoeba histolytica, que nestas crianças pode evoluir para quadros invasivos com alta letalidade.",
      "de infecções urinárias que podem causar cicatrizes renais, mesmo quando afebris, nestas crianças.",
      "de doenças de pele e invasivas, como osteomielite, pelo Staphylococcus aureus.",
      "contra o Pneumocystis jiroveci, doença que pode manifestar-se rapidamente, com alta letalidade.",
      "de infecções por Chlamydia trachomatis, com potencial para quadro de pneumonia intersticial de evolução para insuficiência respiratória grave."
    ],
    "correctAnswer": 3,
    "explanation": "Toda criança exposta ao HIV deve receber sulfametoxazol-trimetoprima a partir de 4 semanas de vida (após o fim da profilaxia antirretroviral) para prevenir a pneumonia por Pneumocystis jirovecii, que tem pico de incidência entre 3 e 6 meses, evolução rápida e alta letalidade. Suspende-se quando se exclui a infecção pelo HIV (duas cargas virais indetectáveis).",
    "commentary": "Entamoeba histolytica (A): SMX-TMP não tem ação sobre amebas.\n\nInfecção urinária (B): não é o motivo da profilaxia no exposto ao HIV.\n\nStaphylococcus aureus (C): não há indicação de profilaxia antiestafilocócica.\n\nChlamydia trachomatis (E): a pneumonia afebril por clamídia é tratada com macrolídeo; não é alvo da profilaxia.",
    "reference": "Ministério da Saúde – PCDT para Prevenção da Transmissão Vertical de HIV, Sífilis e Hepatites Virais, 2022",
    "tags": [
      "HIV",
      "pneumocistose",
      "sulfametoxazol-trimetoprima",
      "criança exposta ao HIV"
    ],
    "tip": "Exposto ao HIV: SMX-TMP a partir de 4 semanas contra Pneumocystis."
  },
  {
    "id": "iscmsp2025-51",
    "topography": "7.2",
    "module": "Pediatria",
    "text": "Os pais de um menino, com 3 anos de idade, estão preocupados pois voltaram da praia, onde ficaram durante 2 semanas, e observaram uma alergia na lateral do pé, que está aumentando. Referem que procuraram na internet e viram que pode ser um verme, estão preocupados com os riscos de comprometer o fígado ou os pulmões da criança. O médico confirma tratar-se de Larva migrans cutânea e deve orientar que",
    "options": [
      "é importante realizar hemograma para saber se há resposta sistêmica (eosinofilia) e ultrassonografia de fígado, o único órgão que pode ser afetado, para saber se há resposta sistêmica. A forma de tratamento dependerá do resultado destes exames.",
      "a infestação atinge, além da pele, o intestino, não comprometendo outros órgãos, sendo tratada sem complicações.",
      "o processo restringe-se à pele e que o tratamento com medicamento oral é efetivo, sem complicações.",
      "a infestação pode acometer o pulmão, mas apenas quando a larva faz o ciclo pulmonar, não causando lesão grave, e que a terapia medicamentosa leva à cura.",
      "tanto pulmão quanto fígado podem ser afetados nos casos crônicos, com 1 mês ou mais de evolução, mas, como a lesão tem 10 cm, significa que tem até 10 dias de evolução e o tratamento leva à cura."
    ],
    "correctAnswer": 2,
    "explanation": "Larva migrans cutânea ('bicho geográfico') é causada por larvas de ancilostomídeos de cães e gatos (Ancylostoma braziliense, A. caninum) que penetram a pele em areia contaminada. O homem é hospedeiro acidental: a larva não completa o ciclo e permanece na epiderme, formando um trajeto serpiginoso pruriginoso. Não acomete fígado, pulmão ou intestino. O tratamento com ivermectina ou albendazol VO é eficaz; casos limitados podem usar tiabendazol tópico.",
    "commentary": "Hemograma e ultrassonografia hepática (A): a doença é restrita à pele; o fígado não é acometido.\n\nAcometimento intestinal (B): a larva não chega ao intestino humano.\n\nCiclo pulmonar (D) e acometimento hepático/pulmonar crônico (E): ocorre na ancilostomíase humana e na larva migrans visceral (Toxocara), não na cutânea.",
    "reference": "Sociedade Brasileira de Pediatria – Parasitoses intestinais e cutâneas; Ministério da Saúde – Doenças infecciosas e parasitárias: guia de bolso, 8ª ed.",
    "tags": [
      "larva migrans cutânea",
      "dermatologia",
      "parasitoses",
      "ivermectina"
    ],
    "tip": "Bicho geográfico: só pele; trata com ivermectina ou albendazol."
  },
  {
    "id": "iscmsp2025-52",
    "topography": "11",
    "module": "Pediatria",
    "text": "A doença hemorrágica do recém-nascido (RN), ou sangramento dependente da deficiência de vitamina K, está associada à insuficiente ativação dos fatores de coagulação dela dependentes. Sobre essa doença, a forma",
    "options": [
      "clássica ocorre em RNs saudáveis, podendo manifestar-se por sangramentos cutâneos ou gastrointestinais.",
      "clássica tem como característica a presença de manifestações clínicas entre 12 e 72 hs de vida.",
      "precoce deve-se ao baixo aporte de vitamina K para o recém-nascido em aleitamento materno e é comum a ocorrência de hemorragia intracraniana.",
      "clássica é comum em RNs prematuros, pela maior frequência de indicação de jejum para essas crianças.",
      "tardia é mais comum em RNs alimentados com fórmula láctea, devido à menor concentração de vitamina K das fórmulas em relação ao leite materno."
    ],
    "correctAnswer": 0,
    "explanation": "A doença hemorrágica por deficiência de vitamina K tem três formas. Precoce (primeiras 24 h): ligada a drogas maternas (anticonvulsivantes, rifampicina, varfarina), pode causar hemorragia intracraniana. Clássica (2º ao 7º dia): ocorre em RN aparentemente saudáveis que não receberam vitamina K ao nascer, sobretudo em aleitamento materno exclusivo, com sangramento de pele, coto umbilical, trato gastrointestinal e locais de punção. Tardia (2 semanas a 6 meses): ligada a aleitamento exclusivo e má absorção (colestase), com alta taxa de hemorragia intracraniana.",
    "commentary": "Clássica entre 12 e 72 h (B): ocorre entre o 2º e o 7º dia de vida.\n\nPrecoce pelo baixo aporte do leite materno (C): a forma precoce se deve a medicamentos maternos; o baixo aporte do leite associa-se às formas clássica e tardia.\n\nClássica comum em prematuros por jejum (D): não é essa a característica definidora.\n\nTardia mais comum com fórmula (E): é o contrário; o leite materno tem menos vitamina K que as fórmulas.",
    "reference": "Sociedade Brasileira de Pediatria – Uso de vitamina K no recém-nascido; Ministério da Saúde – Atenção à Saúde do Recém-Nascido, vol. 1",
    "tags": [
      "doença hemorrágica do recém-nascido",
      "vitamina K",
      "neonatologia"
    ],
    "tip": "Vitamina K IM ao nascer previne as três formas; a tardia é a do aleitamento exclusivo."
  },
  {
    "id": "iscmsp2025-53",
    "topography": "11",
    "module": "Pediatria",
    "text": "Um lactente de 8 meses apresenta febre alta por três dias, seguida pelo aparecimento súbito de exantema maculopapular rosado no tronco. A criança permanece ativa e com boa aceitação alimentar. O diagnóstico mais provável é:",
    "options": [
      "Eritema infeccioso.",
      "Exantema súbito.",
      "Sarampo.",
      "Rubéola.",
      "Varicela."
    ],
    "correctAnswer": 1,
    "explanation": "Lactente entre 6 meses e 2 anos com febre alta por 3 dias e, após a queda da febre (em crise), aparecimento de exantema maculopapular róseo em tronco, mantendo bom estado geral: exantema súbito (roséola infantum), causado pelo herpesvírus humano 6 (e 7).",
    "commentary": "Eritema infeccioso (A): parvovírus B19, em escolares, com face 'esbofeteada' e rendilhado em membros, sem febre alta prévia.\n\nSarampo (C): febre com tosse, coriza, conjuntivite e manchas de Koplik; o exantema surge com a febre ainda alta e progride de cima para baixo.\n\nRubéola (D): febre baixa, linfonodos retroauriculares/occipitais, exantema craniocaudal.\n\nVaricela (E): lesões vesiculares em diferentes estágios (polimorfismo regional).",
    "reference": "Sociedade Brasileira de Pediatria – Tratado de Pediatria, 5ª ed. (doenças exantemáticas)",
    "tags": [
      "exantema súbito",
      "roséola",
      "HHV-6",
      "doenças exantemáticas"
    ],
    "tip": "Febre alta 3 dias → some a febre → aparece o exantema = exantema súbito."
  },
  {
    "id": "iscmsp2025-54",
    "topography": "8",
    "topic": "Cetoacidose diabética",
    "module": "Pediatria",
    "text": "Menina de 12 anos é levada ao pronto-socorro por seus pais após apresentar vômitos frequentes, dor abdominal, respiração rápida e hálito com odor frutado nas últimas 24 horas. Ela tem histórico recente de perda de peso significativa, poliúria e polidipsia. Na chegada, encontra-se letárgica, com respiração de Kussmaul, glicemia capilar: 450 mg/dL, pH arterial: 7,1 e cetonas urinárias positivas. Na fisiopatologia dessa condição, encontra-se:",
    "options": [
      "Aumento da utilização periférica de glicose.",
      "Resistência periférica à insulina, causando hiperglicemia moderada sem cetonemia.",
      "Glicogenólise hepática aumentada.",
      "Hipersecreção de cortisol e catecolaminas.",
      "Hipoinsulinemia, resultando em lipólise descontrolada."
    ],
    "correctAnswer": 4,
    "explanation": "Cetoacidose diabética (glicemia 450, pH 7,1, cetonúria, Kussmaul, hálito cetônico) em adolescente com poliúria, polidipsia e emagrecimento — abertura de DM tipo 1. O mecanismo central é a deficiência absoluta de insulina, associada ao excesso de hormônios contrarreguladores: a lipólise descontrolada libera ácidos graxos que o fígado converte em corpos cetônicos.",
    "commentary": "Aumento da utilização periférica de glicose (A): é o contrário — sem insulina, a captação periférica cai.\n\nResistência periférica com hiperglicemia sem cetonemia (B): descreve o estado hiperglicêmico hiperosmolar do DM2.\n\nGlicogenólise aumentada (C): ocorre, mas não é o mecanismo que explica a cetoacidose.\n\nHipersecreção de cortisol e catecolaminas (D): os contrarreguladores contribuem, mas o evento primário é a falta de insulina.",
    "reference": "Sociedade Brasileira de Diabetes – Diretriz 2024: Cetoacidose diabética em crianças e adolescentes; ISPAD Clinical Practice Consensus Guidelines 2022",
    "tags": [
      "cetoacidose diabética",
      "diabetes mellitus tipo 1",
      "pediatria"
    ],
    "tip": "CAD = falta de insulina → lipólise → cetonas."
  },
  {
    "id": "iscmsp2025-55",
    "topography": "11",
    "module": "Pediatria",
    "text": "Lactente de 6 semanas apresenta-se com vômitos persistentes após todas as mamadas nas últimas 48 horas, com leve desconforto abdominal e irritabilidade. Ao exame físico, nota-se massa palpável em epigástrio e sinais de desidratação leve. O diagnóstico mais provável é:",
    "options": [
      "Má rotação intestinal.",
      "Estenose hipertrófica do piloro.",
      "Refluxo gastroesofágico.",
      "Intussuscepção.",
      "Gastroenterite."
    ],
    "correctAnswer": 1,
    "explanation": "Lactente de 6 semanas (pico entre 3 e 6 semanas) com vômitos não biliosos persistentes após as mamadas, irritabilidade/fome e massa epigástrica palpável ('oliva pilórica'): estenose hipertrófica do piloro. Confirmação por ultrassonografia (espessura muscular ≥ 3–4 mm, comprimento ≥ 15–16 mm). Classicamente cursa com alcalose metabólica hipoclorêmica e hipocalêmica; tratamento: correção hidroeletrolítica e piloromiotomia.",
    "commentary": "Má rotação intestinal (A): vômitos biliosos, risco de volvo; sem massa epigástrica.\n\nRefluxo gastroesofágico (C): regurgitações sem massa palpável, em geral sem desidratação.\n\nIntussuscepção (D): pico entre 6 meses e 2 anos, cólica, fezes em 'geleia de framboesa', massa em 'salsicha'.\n\nGastroenterite (E): acompanha diarreia; não produz massa.",
    "reference": "Sociedade Brasileira de Pediatria – Tratado de Pediatria, 5ª ed. (cirurgia pediátrica)",
    "tags": [
      "estenose hipertrófica do piloro",
      "vômitos no lactente",
      "cirurgia pediátrica"
    ],
    "tip": "Vômito em jato não bilioso + oliva palpável em lactente de 3–6 semanas = estenose de piloro."
  },
  {
    "id": "iscmsp2025-56",
    "topography": "9",
    "topic": "Leucemias",
    "module": "Pediatria",
    "text": "Menina de 9 anos, previamente saudável, apresenta dor torácica, fadiga e palidez progressiva há 3 semanas. Exame físico mostra sopro cardíaco sistólico 2+/6 e hepatoesplenomegalia. Exames laboratoriais indicam anemia normocítica normocrômica, leucopenia e trombocitopenia. O diagnóstico mais provável é:",
    "options": [
      "Mononucleose infecciosa.",
      "Anemia aplástica.",
      "Leucemia linfoblástica aguda.",
      "Doença de Gaucher.",
      "Lúpus eritematoso sistêmico."
    ],
    "correctAnswer": 2,
    "explanation": "Criança com palidez progressiva, fadiga, hepatoesplenomegalia e pancitopenia (anemia, leucopenia e trombocitopenia) por algumas semanas: o diagnóstico mais provável é leucemia linfoblástica aguda, a neoplasia mais comum da infância (pico entre 2 e 5 anos). O sopro sistólico é funcional (anemia); a dor torácica pode ser dor óssea ou massa mediastinal (LLA-T). Confirmação por mielograma.",
    "commentary": "Mononucleose (A): febre, faringite, linfonodomegalia e linfocitose atípica; pancitopenia é rara.\n\nAnemia aplástica (B): pancitopenia sem hepatoesplenomegalia — visceromegalia fala contra.\n\nDoença de Gaucher (D): esplenomegalia volumosa crônica, com evolução lenta e dor óssea; quadro arrastado, não de 3 semanas.\n\nLúpus (E): possível citopenia, mas espera-se artrite, lesões cutâneas, nefrite e serosite.",
    "reference": "Sociedade Brasileira de Pediatria / INCA – Diagnóstico precoce do câncer na criança e no adolescente, 2ª ed.",
    "tags": [
      "leucemia linfoblástica aguda",
      "pancitopenia",
      "oncologia pediátrica"
    ],
    "tip": "Pancitopenia + hepatoesplenomegalia em criança = leucemia até prova em contrário."
  },
  {
    "id": "iscmsp2025-57",
    "topography": "11",
    "topic": "Doença de Kawasaki",
    "module": "Pediatria",
    "text": "Menino de 6 anos com febre persistente há 7 dias, rash cutâneo polimorfo, conjuntivite bilateral não purulenta, lábios secos e linfadenopatia cervical dolorosa. Ao exame físico, há edema em mãos e pés. O diagnóstico mais provável é:",
    "options": [
      "Doença de Kawasaki.",
      "Febre Reumática.",
      "Escarlatina.",
      "Eritema infeccioso.",
      "Mononucleose infecciosa."
    ],
    "correctAnswer": 0,
    "explanation": "Febre ≥ 5 dias com pelo menos 4 de 5 critérios — exantema polimorfo, conjuntivite bilateral não exsudativa, alterações de lábios e cavidade oral, linfadenopatia cervical (≥ 1,5 cm) e alterações de extremidades (edema/eritema de mãos e pés, descamação periungueal) — define a doença de Kawasaki. O paciente tem todos. Tratamento: imunoglobulina EV 2 g/kg + AAS, para prevenir aneurismas coronarianos; ecocardiograma obrigatório.",
    "commentary": "Febre reumática (B): artrite migratória, cardite, coreia e nódulos após faringite estreptocócica; não há conjuntivite nem edema de extremidades.\n\nEscarlatina (C): exantema áspero ('em lixa'), língua em framboesa, sinal de Pastia; sem conjuntivite.\n\nEritema infeccioso (D): face esbofeteada, sem febre persistente.\n\nMononucleose (E): faringite e linfonodomegalia generalizada, esplenomegalia; sem alterações de extremidades.",
    "reference": "McCrindle BW et al. – Diagnosis, treatment and long-term management of Kawasaki disease: AHA Scientific Statement, 2017; SBP – Doença de Kawasaki",
    "tags": [
      "doença de Kawasaki",
      "vasculite",
      "imunoglobulina"
    ],
    "tip": "Febre ≥ 5 dias + olho, boca, pele, linfonodo, extremidades = Kawasaki."
  },
  {
    "id": "iscmsp2025-58",
    "topography": "11",
    "topic": "Convulsão febril",
    "module": "Pediatria",
    "text": "Menino de 2 anos com crise convulsiva tônico-clônica generalizada. Febre de 38,5 °C há dois dias. Exame físico normal após a crise. O diagnóstico mais provável é:",
    "options": [
      "Convulsão afebril primária.",
      "Meningite bacteriana.",
      "Epilepsia mioclônica juvenil.",
      "Crise febril simples.",
      "Encefalite viral."
    ],
    "correctAnswer": 3,
    "explanation": "Criança de 2 anos (faixa de 6 meses a 5 anos) com crise tônico-clônica generalizada associada a febre, sem infecção do SNC e com exame normal após a crise: crise febril. Se dura < 15 minutos, é generalizada e não se repete em 24 h, é simples — benigna, sem necessidade de EEG, imagem ou anticonvulsivante contínuo.",
    "commentary": "Convulsão afebril primária (A): a criança tem febre.\n\nMeningite bacteriana (B): seria esperado comprometimento do estado geral, sinais meníngeos ou alteração persistente de consciência; a punção lombar é considerada em < 12 meses ou com sinais sugestivos.\n\nEpilepsia mioclônica juvenil (C): começa na adolescência, com mioclonias matinais.\n\nEncefalite viral (E): alteração de consciência/comportamento persistente e déficits focais.",
    "reference": "American Academy of Pediatrics – Febrile Seizures: Guideline for the neurodiagnostic evaluation of the child with a simple febrile seizure, 2011; SBP – Convulsão febril",
    "tags": [
      "crise febril",
      "convulsão",
      "neurologia pediátrica"
    ],
    "tip": "Crise febril simples: 6 m–5 a, generalizada, < 15 min, sem recorrência em 24 h."
  },
  {
    "id": "iscmsp2025-59",
    "topography": "11",
    "module": "Pediatria",
    "text": "Menina de 13 anos procura atendimento por não ter iniciado o desenvolvimento dos caracteres sexuais secundários. Apresenta baixa estatura, pregas palpebrais antimongoloides e pescoço alado. O cariótipo revela 45,X. Trata-se de caso de:",
    "options": [
      "Atraso constitucional do crescimento e desenvolvimento.",
      "Síndrome de Klinefelter, com manifestação incompleta.",
      "Síndrome de Turner, resultante da monossomia do cromossomo X.",
      "Hipogonadismo hipogonadotrófico, devido à deficiência hormonal.",
      "Síndrome de Noonan, com características fenotípicas clássicas."
    ],
    "correctAnswer": 2,
    "explanation": "Menina com atraso puberal, baixa estatura, pescoço alado e cariótipo 45,X: síndrome de Turner por monossomia do X. A disgenesia gonadal causa hipogonadismo hipergonadotrófico (FSH/LH altos). Outros achados: implantação baixa de cabelos, tórax em escudo, cúbito valgo, coarctação de aorta, valva aórtica bicúspide e rim em ferradura.",
    "commentary": "Atraso constitucional (A): cariótipo normal, com história familiar de puberdade tardia.\n\nSíndrome de Klinefelter (B): cariótipo 47,XXY, em indivíduos do sexo masculino.\n\nHipogonadismo hipogonadotrófico (D): gonadotrofinas baixas por causa central; o cariótipo seria normal.\n\nSíndrome de Noonan (E): fenótipo semelhante ('Turner-like'), mas com cariótipo normal (mutação PTPN11) e cardiopatia direita (estenose pulmonar).",
    "reference": "Gravholt CH et al. – Clinical practice guidelines for the care of girls and women with Turner syndrome, 2024",
    "tags": [
      "síndrome de Turner",
      "baixa estatura",
      "atraso puberal",
      "genética"
    ],
    "tip": "45,X = Turner; 47,XXY = Klinefelter; fenótipo Turner com cariótipo normal = Noonan."
  },
  {
    "id": "iscmsp2025-60",
    "topography": "1.1",
    "topic": "Meningite",
    "module": "Clínica Médica",
    "text": "Dos achados abaixo, no exame do líquor, são mais indicativos de meningite bacteriana:",
    "options": [
      "Pleocitose linfocitária, hiperproteinorraquia.",
      "Proteinorraquia elevada, glicorraquia normal.",
      "Glicorraquia diminuída, pleocitose linfocitária.",
      "Pleocitose neutrofílica, hipoglicorraquia."
    ],
    "correctAnswer": 3,
    "explanation": "O líquor típico da meningite bacteriana tem pleocitose neutrofílica (em geral > 1.000 células/mm³), hiperproteinorraquia e hipoglicorraquia (glicose liquórica < 40 mg/dL ou relação líquor/sangue < 0,4), pelo consumo de glicose por bactérias e neutrófilos.",
    "commentary": "Pleocitose linfocitária com proteína alta (A): padrão de meningite viral, tuberculosa ou fúngica.\n\nProteína elevada com glicose normal (B): sugere meningite viral, processos inflamatórios ou dissociação proteinocitológica (Guillain-Barré).\n\nGlicose baixa com linfócitos (C): sugere tuberculose ou fungos (criptococo).",
    "reference": "Ministério da Saúde – Guia de Vigilância em Saúde, 6ª ed. (meningites); van de Beek D et al. – ESCMID guideline: diagnosis and treatment of acute bacterial meningitis, 2016",
    "tags": [
      "meningite bacteriana",
      "líquor",
      "neuroinfecção"
    ],
    "tip": "Bacteriana: neutrófilos ↑, proteína ↑, glicose ↓."
  },
  {
    "id": "iscmsp2025-61",
    "topography": "5.2",
    "topic": "Gravidez ectópica",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 30 anos de idade chega ao pronto-socorro com história de dor intensa em baixo ventre, em pontada, que começou há 1 hora. Relata ter tido tontura e náuseas junto com a dor, e começou a ter sangramento vaginal em pequena quantidade. Não lembra a data da última menstruação, pois usa DIU de cobre e não anota. Ao exame: PA: 100 x 60 mmHg, P: 98 bpm, corada, com descompressão brusca positiva em baixo ventre. Há discreto sangramento vaginal, o colo está amolecido e impérvio e há dor à mobilização do colo. A dosagem de beta HCG é alta, e o ultrassom mostra líquido livre na cavidade pélvica, eco endometrial com espessura de 12 mm, DIU bem posicionado, formação heterogênea vascularizada de 5 cm em anexo direito. Dentre as opções abaixo, a melhor indicação é:",
    "options": [
      "Histeroscopia com remoção do DIU e dos restos ovulares.",
      "Laparoscopia com salpingectomia direita.",
      "Metotrexato e nova dosagem de beta-HCG em 6 horas.",
      "Aspiração manual intrauterina.",
      "Laparotomia exploradora com drenagem da cavidade."
    ],
    "correctAnswer": 1,
    "explanation": "Dor pélvica súbita, tontura, sangramento discreto, dor à mobilização do colo, β-hCG alto, líquido livre na pelve e massa anexial heterogênea de 5 cm com útero vazio (DIU in situ): gravidez ectópica tubária rota. A paciente está hemodinamicamente estável (PA 100 × 60, FC 98), então a via preferencial é a laparoscopia; com a tuba rota e massa > 4 cm, a salpingectomia é a técnica indicada. O DIU de cobre reduz gravidezes, mas, quando há falha, aumenta a proporção de ectópicas.",
    "commentary": "Histeroscopia para retirar DIU e restos (A) e aspiração manual intrauterina (D): não há gestação intrauterina; o útero está vazio.\n\nMetotrexato (C): contraindicado em ectópica rota, com dor/hemoperitônio ou massa > 3,5–4 cm; além disso, o controle de β-hCG é feito nos dias 4 e 7, não em 6 horas.\n\nLaparotomia (E): reservada à paciente instável ou quando a laparoscopia não está disponível; não se faz apenas 'drenagem'.",
    "reference": "FEBRASGO – Protocolo: Gravidez ectópica, 2021; ACOG Practice Bulletin nº 193 – Tubal Ectopic Pregnancy",
    "tags": [
      "gravidez ectópica",
      "salpingectomia",
      "laparoscopia",
      "DIU"
    ],
    "tip": "Ectópica rota e estável: laparoscopia com salpingectomia."
  },
  {
    "id": "iscmsp2025-62",
    "topography": "5.2",
    "module": "Ginecologia e Obstetrícia",
    "text": "Secundigesta de 5 semanas, 32 anos de idade, em consulta pré-natal de rotina, informa ao obstetra que teve óbito fetal com 37 semanas na gestação anterior. Nega antecedentes clínicos importantes. O exame físico atual é compatível com o tempo gestacional, a PA: 90 x 60 mmHg e o IMC: 28 kg/m². Está indicado",
    "options": [
      "dieta rica em cálcio, aspirina 50 mg dia, aguardar parto espontâneo até 39 semanas.",
      "heparina de baixo peso molecular a partir de agora, monitoração de vitalidade fetal desde 24 semanas e antecipação do parto com 37 semanas.",
      "ácido fólico, monitorar vitalidade fetal de modo rigoroso após 32 semanas e discutir indução de parto com 39 semanas.",
      "pesquisar trombofilias adquiridas, aspirina 50 mg ao dia e cardiotocografia semanal após 28 semanas.",
      "heparina subcutânea e aspirina 100 mg ao dia a partir de 14 semanas, cesárea eletiva com 37 semanas."
    ],
    "correctAnswer": 2,
    "explanation": "Óbito fetal anterior a termo sem causa conhecida não indica, por si, anticoagulação nem AAS. A gestação seguinte é de maior risco: recomenda-se ácido fólico no início, vigilância da vitalidade fetal intensificada a partir de 32 semanas (ou 1–2 semanas antes da idade do óbito prévio) e discussão de indução eletiva com 39 semanas, que reduz o risco de nova perda sem aumentar cesáreas.",
    "commentary": "Dieta rica em cálcio e AAS 50 mg, aguardar parto até 39 semanas (A): não há indicação de AAS só pelo óbito anterior; a dose usada na prevenção de pré-eclâmpsia é 100–150 mg.\n\nHBPM desde já e parto com 37 semanas (B) e heparina + AAS 100 mg e cesárea com 37 semanas (E): anticoagulação só se houver trombofilia/síndrome antifosfolípide comprovada; antecipar para 37 semanas sem indicação aumenta morbidade neonatal; cesárea eletiva não é indicada.\n\nPesquisar trombofilias adquiridas, AAS e CTG desde 28 semanas (D): a investigação deveria ter sido feita após o óbito; sem resultado positivo, AAS não se justifica, e a vigilância a partir de 28 semanas é precoce demais.",
    "reference": "ACOG Obstetric Care Consensus nº 10 – Management of Stillbirth, 2020; FEBRASGO – Protocolo: Óbito fetal",
    "tags": [
      "óbito fetal",
      "pré-natal de alto risco",
      "vitalidade fetal"
    ],
    "tip": "Natimorto prévio sem causa: vigiar a partir de 32 semanas e induzir com 39."
  },
  {
    "id": "iscmsp2025-63",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Tercigesta, 14 semanas de gestação, 2 partos normais anteriores, traz resultado de exames pré-natais de rotina em consulta na UBS. O médico observa a seguinte urocultura:\n\nResultado: Escherichia coli igual ou superior a 100.000 UFC/mL\n\nAntibiograma:\n• Amicacina: S ≤ 2,00\n• Amoxicilina-ácido clavulânico: S ≤ 8,00\n• Cefalexina: S ≤ 8,00\n• Cefepima: S ≤ 0,12\n• Ceftriaxona: S ≤ 0,25\n• Cefuroxima intravenosa: I 4\n• Cefuroxima oral: S 4\n• Ciprofloxacino: S ≤ 0,06\n• Ertapenem: S ≤ 0,12\n• Gentamicina: S ≤ 1,00\n• Meropenem: S ≤ 0,25\n• Nitrofurantoína: S ≤ 16\n• Norfloxacino: S ≤ 0,50\n• Piperacilina/tazobactam: S ≤ 4\n• Trimetoprima/sulfametoxazol: S ≤ 20\n\nNesse caso, a melhor conduta, dentre as abaixo, é:",
    "options": [
      "prescrever trimetoprima/sulfametoxazol por 3 dias e repetir a urocultura após 7 dias do tratamento.",
      "repetir a urocultura com higiene perineal, pois se trata de contaminação da coleta.",
      "manter acompanhamento clínico, pois se trata de bacteriúria assintomática.",
      "introduzir nitrofurantoína profilática até o final da gestação.",
      "prescrever amoxicilina-ácido clavulanico por 7 dias."
    ],
    "correctAnswer": 4,
    "explanation": "Urocultura ≥ 100.000 UFC/mL de E. coli em gestante sem sintomas = bacteriúria assintomática, que na gestação sempre deve ser tratada (risco de pielonefrite, parto prematuro e baixo peso). Escolhe-se antibiótico seguro na gestação, guiado pelo antibiograma (amoxicilina-clavulanato, cefalexina, nitrofurantoína fora do termo, fosfomicina), por 5–7 dias, com urocultura de controle 7 dias após o término.",
    "commentary": "SMX-TMP por 3 dias (A): a trimetoprima é antagonista do folato e evitada no 1º trimestre (14 semanas está no limite) e a sulfa no fim da gestação; além disso, é pouco usada como primeira opção na gestante.\n\nRepetir por contaminação (B): uma urocultura com ≥ 10⁵ UFC/mL de um único germe é suficiente para tratar na gestante.\n\nApenas acompanhar (C): fora da gestação a bacteriúria assintomática não se trata, mas na gestante sim.\n\nNitrofurantoína profilática até o fim da gestação (D): profilaxia contínua só após recorrência ou pielonefrite; primeiro trata-se o episódio.",
    "reference": "Ministério da Saúde – Manual de Gestação de Alto Risco, 2022; FEBRASGO – Protocolo: Infecção urinária na gestação",
    "tags": [
      "bacteriúria assintomática",
      "gestação",
      "infecção urinária",
      "pré-natal"
    ],
    "tip": "Gestante com bacteriúria assintomática: sempre tratar e fazer urocultura de controle."
  },
  {
    "id": "iscmsp2025-64",
    "topography": "5.2",
    "topic": "Diabetes gestacional",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 33 semanas, com diabetes gestacional diagnosticado no início da gestação, atualmente controlado com dieta, vem para consulta de pré-natal de rotina com os seguintes controles glicêmicos (mg/dL) — jejum / 1 h após café / 1 h após almoço / 1 h após jantar:\n\n• Segunda-feira: 98 / 123 / 147 / 145\n• Terça-feira: 93 / 110 / 130 / 146\n• Quarta-feira: 94 / 141 / 127 / 145\n• Quinta-feira: 96 / 120 / 123 / 134\n• Sexta-feira: 86 / 135 / 110 / 136\n• Sábado: 97 / 150 / 148 / 142\n• Domingo: 93 / 130 / 139 / 149\n\nA porcentagem dos controles alterados e a conduta são, respectivamente:",
    "options": [
      "53,6%; introduzir insulina, controle diário com perfil glicêmico e internação com 34 semanas para monitoração da vitalidade fetal.",
      "42,8%; internar para perfil glicêmico, introduzir insulina e avaliar vitalidade fetal.",
      "42,8%; orientar novamente dieta e exercícios, retorno semanal com novos controles glicêmicos.",
      "53,6%; internar para perfil glicêmico, introduzir tratamento farmacológico oral e avaliar a vitalidade fetal.",
      "53,6%; reforçar as orientações de dieta, com redução efetiva de carboidratos, retorno semanal com novos controles glicêmicos."
    ],
    "correctAnswer": 1,
    "explanation": "Metas no diabetes gestacional: jejum < 95 mg/dL e 1 h pós-prandial < 140 mg/dL. Contando os valores fora da meta: segunda 3 (98, 147, 145), terça 1 (146), quarta 2 (141, 145), quinta 1 (96), sexta 0, sábado 4 (97, 150, 148, 142) e domingo 1 (149) = 12 de 28 medidas = 42,8%. Quando ≥ 30% dos valores estão fora da meta após dieta e exercício, indica-se tratamento farmacológico — insulina é a primeira escolha. A banca optou por internação para perfil glicêmico, início de insulina e avaliação da vitalidade fetal.",
    "commentary": "53,6% (A, D, E): a contagem correta é 12/28 = 42,8%.\n\nReforçar dieta e exercícios (C): com mais de 30% de valores alterados, insistir só em medidas não farmacológicas atrasa o controle.\n\nTratamento oral (D): a insulina é a primeira escolha no Brasil; metformina é alternativa quando a insulina não é viável.",
    "reference": "Ministério da Saúde/OPAS/FEBRASGO/SBD – Tratamento do diabetes mellitus gestacional no Brasil, 2019",
    "tags": [
      "diabetes gestacional",
      "insulina",
      "controle glicêmico",
      "pré-natal"
    ],
    "tip": "DMG: ≥ 30% dos controles fora da meta → insulina."
  },
  {
    "id": "iscmsp2025-65",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta, 35 semanas, em uso de metildopa 1 g/dia, comparece à consulta do pré-natal de rotina com os seguintes exames: Hemoglobina: 11,8 g/dL; Plaquetas: 259.000/mm³; Creatinina: 0,5 mg/dL; DHL: 183 U/L; TGO: 42 U/L; TGP: 39 UAL: Proteinúria/24h 358 mg/24h. Ultrassonografia obstétrica normal. Controles pressóricos entre 120 x 80 e 110 x 70 mmHg. O diagnóstico e a conduta são, respectivamente:",
    "options": [
      "Proteinúria gestacional; orientar dieta pobre em sódio, repouso e resolução da gestação entre 39-40 semanas.",
      "Doença hipertensiva específica da gestação; manter controles pressóricos e, se continuarem adequados, internação para resolução da gestação a partir de 39 semanas.",
      "Pré-eclâmpsia grave; internação para resolução da gestação.",
      "Pré-eclâmpsia; internação para manter controles e programar resolução de gestação a partir de 39 semanas.",
      "Pré-eclâmpsia; manter controles pressóricos e programação de resolução da gestação a partir de 3 semanas."
    ],
    "correctAnswer": 4,
    "explanation": "Primigesta hipertensa (em uso de metildopa) com proteinúria de 358 mg/24 h (≥ 300 mg) após 20 semanas: pré-eclâmpsia. Não há sinais de gravidade: PA controlada, plaquetas, creatinina, DHL e transaminases dentro dos limites, sem sintomas e com ultrassom normal. Pré-eclâmpsia sem gravidade é conduzida com controle ambulatorial rigoroso (PA, exames, vitalidade fetal) e resolução com 37 semanas. A alternativa E traz '3 semanas' — erro de digitação para 37 semanas.",
    "commentary": "Proteinúria gestacional com dieta hipossódica (A): há hipertensão, logo o diagnóstico é pré-eclâmpsia; restrição de sal não é recomendada.\n\nDHEG com resolução a partir de 39 semanas (B) e pré-eclâmpsia com internação e parto a partir de 39 semanas (D): na pré-eclâmpsia, mesmo sem gravidade, não se prolonga além de 37 semanas.\n\nPré-eclâmpsia grave (C): nenhum critério de gravidade está presente.",
    "reference": "FEBRASGO – Protocolo: Pré-eclâmpsia nos seus diversos aspectos, 2021; ACOG Practice Bulletin nº 222, 2020",
    "tags": [
      "pré-eclâmpsia",
      "hipertensão na gestação",
      "proteinúria"
    ],
    "tip": "Pré-eclâmpsia sem gravidade: parto com 37 semanas."
  },
  {
    "id": "iscmsp2025-66",
    "topography": "5.1",
    "topic": "Prolapso genital",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 75 anos de idade, procura atendimento com queixa de bola na vagina que vem aumentando há 5 anos. Refere ter tido 3 partos normais e cirurgia para apendicite supurada. Utiliza anlodipino e metformina. Não consegue manter relações sexuais pois fica constrangida, apesar de ter vontade. Nega perda de urina. Ao exame, apresenta o ponto Ba em +5, Ponto C em +5, Ponto Bp em +4 e ponto D em +4. A paciente deve ser orientada que tem prolapso genital, cuja opção mais adequada de tratamento é",
    "options": [
      "histerectomia vaginal, colporrafia anterior e posterior e perineorrafia, orientando que poderá ficar com perda de urina aos esforços após a cirurgia.",
      "pessário vaginal, orientando a remoção diária para higienização e quando for ter relação sexual.",
      "sling retropúbico, perineorrafia e colpocleise, orientando que a atividade sexual poderá ficar prejudicada pelo estreitamento vaginal.",
      "colpocleise, orientando que poderá ter relação sexual desde que com adequada estrogenização vaginal.",
      "promontossacrofixação laparoscópica com inserção de sling profilático, orientando os riscos de retenção urinária posterior."
    ],
    "correctAnswer": 0,
    "explanation": "Pontos Ba +5, C +5, Bp +4 e D +4 no POP-Q: prolapso estádio IV (procidência total), com cistocele, prolapso uterino e retocele. A paciente deseja manter atividade sexual, o que afasta cirurgias obliterativas. O tratamento reconstrutivo vaginal é histerectomia vaginal com colporrafias anterior e posterior e perineorrafia. Deve-se orientar sobre incontinência urinária de esforço oculta, que pode surgir após corrigir o prolapso (a dobra da uretra deixa de 'tampar' a perda).",
    "commentary": "Pessário com retirada diária (B): é opção válida, mas a paciente quer solução definitiva e retomar a vida sexual; a banca preferiu a cirurgia.\n\nColpocleise (C, D): cirurgia obliterativa que fecha a vagina — impede o coito; indicada a idosas sem desejo de atividade sexual.\n\nPromontossacrofixação com sling profilático (E): opção para prolapso apical (especialmente de cúpula), mas mais invasiva; o sling profilático em paciente sem incontinência não é rotina.",
    "reference": "FEBRASGO – Protocolo: Prolapso genital, 2021; IUGA/ICS – Terminologia e classificação POP-Q",
    "tags": [
      "prolapso genital",
      "POP-Q",
      "histerectomia vaginal",
      "uroginecologia"
    ],
    "tip": "Prolapso avançado com desejo sexual: cirurgia reconstrutiva; sem desejo: colpocleise."
  },
  {
    "id": "iscmsp2025-67",
    "topography": "5.1",
    "topic": "Sangramento uterino anormal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 38 anos de idade está sem menstruar há 8 meses. Não faz uso de nenhuma medicação e não refere outras queixas. Ao exame, PA: 140 x 80 mmHg: IMC: 34 kg/m², presença de áreas escuras nas regiões de dobras cutâneas. Ao exame ginecológico, não se observam alterações significativas. Nesse caso, espera-se que o uso de",
    "options": [
      "progesterona desencadeará sangramento.",
      "cabergolina reduzirá a resistência insulínica, regularizando o ciclo.",
      "análogo de GnRH levará à ovulação.",
      "clomifeno reduzirá o FSH, causando ovulação.",
      "associação estroprogestativa reduzirá o hiperestrogenismo."
    ],
    "correctAnswer": 0,
    "explanation": "Mulher obesa com acantose nigricans (resistência insulínica) e amenorreia de 8 meses: quadro sugestivo de anovulação crônica com estrogênio presente (SOP/hiperandrogenismo com resistência insulínica). No teste da progesterona, a mulher anovulatória com endométrio estrogenizado e trato de saída pérvio sangra após a retirada do progestagênio — o 'teste positivo' indica estrogênio endógeno adequado.",
    "commentary": "Cabergolina (B): agonista dopaminérgico usado na hiperprolactinemia; não reduz resistência insulínica.\n\nAnálogo de GnRH (C): uso contínuo suprime o eixo e causa anovulação.\n\nClomifeno reduz FSH (D): o clomifeno bloqueia receptores hipotalâmicos de estrogênio e aumenta FSH, induzindo ovulação.\n\nAnticoncepcional reduz hiperestrogenismo (E): o ACO regula o ciclo e reduz androgênios livres, mas o mecanismo não é 'reduzir hiperestrogenismo'.",
    "reference": "FEBRASGO – Protocolo: Amenorreia secundária e Síndrome dos ovários policísticos, 2021",
    "tags": [
      "amenorreia secundária",
      "síndrome dos ovários policísticos",
      "teste da progesterona",
      "resistência insulínica"
    ],
    "tip": "Anovulação com estrogênio presente: teste da progesterona positivo (sangra)."
  },
  {
    "id": "iscmsp2025-68",
    "topography": "10",
    "topic": "Infecções sexualmente transmissíveis",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 25 anos de idade refere ter tido relação sexual desprotegida há 5 dias. Há um dia, apareceram na vulva úlceras dolorosas. Refere ter passado cremes que tinha em casa, sem melhora. Ao exame, observam-se múltiplas úlceras dolorosas, de bordas irregulares e fundo sujo, facilmente sangrante, nos grandes lábios, associadas a linfonodos inguinais aumentados, dolorosos, com intensos sinais flogísticos. Diante do diagnóstico deve-se indicar:",
    "options": [
      "Biopsiar as lesões.",
      "Penicilina cristalina e aciclovir.",
      "Azitromicina e penicilina benzatina.",
      "Aciclovir e azitromicina.",
      "Profilaxia pós-exposição (PEP)."
    ],
    "correctAnswer": 2,
    "explanation": "Úlceras genitais múltiplas e dolorosas, de bordas irregulares e fundo sujo/purulento, sangrantes, com linfonodomegalia inguinal dolorosa e inflamada: cancro mole (Haemophilus ducreyi). O PCDT de IST recomenda tratamento sindrômico das úlceras genitais com mais de 4 semanas ou de etiologia incerta; para úlceras recentes, trata-se sífilis e cancro mole: azitromicina 1 g VO dose única + penicilina benzatina 2,4 milhões UI IM.",
    "commentary": "Biopsiar (A): reservada a úlceras com mais de 4 semanas ou sem resposta ao tratamento.\n\nPenicilina cristalina e aciclovir (B): penicilina cristalina é para neurossífilis; o herpes daria vesículas agrupadas e úlceras rasas de fundo limpo.\n\nAciclovir e azitromicina (D): o quadro não sugere herpes (sem vesículas) e falta a cobertura para sífilis.\n\nPEP (E): a profilaxia pós-exposição ao HIV deve ser iniciada em até 72 h; com 5 dias, não está mais indicada.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST, 2022",
    "tags": [
      "cancro mole",
      "úlcera genital",
      "IST",
      "infecção por Haemophilus ducreyi"
    ],
    "tip": "Úlcera genital dolorosa, fundo sujo + bubão inflamatório = cancro mole; trate sífilis junto."
  },
  {
    "id": "iscmsp2025-69",
    "topography": "5.1",
    "topic": "Sangramento uterino anormal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Adolescente de 15 anos ainda não menstruou. Apresenta estadiamento puberal M1 P1; IMC: 22 kg/m². De acordo com os exames laboratoriais, se",
    "options": [
      "estradiol e FSH forem altos, a causa pode ser deficiência hipotalâmica.",
      "estradiol for alto, a causa pode ser hipogonadismo hipergonadotrófico.",
      "FSH for baixo, a causa pode ser ooforite autoimune.",
      "FSH for alto, a causa pode ser Síndrome de Turner.",
      "estradiol e FSH forem baixos, a causa pode ser disgenesia gonadal pura."
    ],
    "correctAnswer": 3,
    "explanation": "Amenorreia primária com ausência de caracteres sexuais (M1P1) aos 15 anos: o FSH separa causas centrais (FSH baixo — hipogonadismo hipogonadotrófico) de causas gonadais (FSH alto — hipogonadismo hipergonadotrófico). FSH alto com hipoestrogenismo aponta para falência gonadal, cuja principal causa nessa idade é a síndrome de Turner (45,X) e outras disgenesias gonadais.",
    "commentary": "Estradiol e FSH altos por deficiência hipotalâmica (A): na deficiência hipotalâmica FSH e estradiol são baixos.\n\nEstradiol alto em hipogonadismo hipergonadotrófico (B): nesse caso o estradiol é baixo; além disso, com M1 não há estrogenização.\n\nFSH baixo por ooforite autoimune (C): ooforite causa falência ovariana, com FSH alto.\n\nEstradiol e FSH baixos por disgenesia gonadal pura (E): disgenesia é causa gonadal — FSH alto.",
    "reference": "FEBRASGO – Protocolo: Amenorreia primária, 2021",
    "tags": [
      "amenorreia primária",
      "síndrome de Turner",
      "hipogonadismo hipergonadotrófico"
    ],
    "tip": "Amenorreia primária sem mamas: FSH alto = gônada (Turner); FSH baixo = central."
  },
  {
    "id": "iscmsp2025-70",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Adolescente de 17 anos de idade teve um resultado de citologia cervicovaginal mostrando lesão intraepitelial de baixo grau. Foi vacinada contra HPV há 6 meses e não usa preservativo. Não tem parceiro fixo. Deve ser orientada a",
    "options": [
      "cauterização química ou elétrica de lesões visíveis ao teste de Schiller.",
      "ser vacinada contra HPV com vacina diferente da tomada anteriormente.",
      "fazer colposcopia com pesquisa de HPV.",
      "fazer colposcopia com biopsia dirigida.",
      "repetir a citologia em 12 meses."
    ],
    "correctAnswer": 4,
    "explanation": "Pelas Diretrizes Brasileiras de Rastreamento do Câncer do Colo do Útero, o rastreamento começa aos 25 anos. Se uma mulher com menos de 25 anos tiver citologia com LSIL, a conduta é repetir a citologia em 3 anos (a lesão regride na maioria dos casos). Pela recomendação do INCA para adolescentes, não se faz colposcopia; a banca adotou repetição em 12 meses, recomendação de diretrizes internacionais e do protocolo antigo. Deve-se orientar uso de preservativo.",
    "commentary": "Cauterização de lesões ao Schiller (A): tratamento destrutivo sem diagnóstico histológico é inadequado, sobretudo em adolescentes.\n\nVacinar novamente com outra vacina (B): não há indicação; a vacina é profilática e não trata lesão já existente.\n\nColposcopia com pesquisa de HPV (C) e com biópsia (D): em < 25 anos com LSIL, a colposcopia imediata leva a sobretratamento; teste de HPV não é recomendado nessa faixa.\n\nObservação: a diretriz do INCA (2016) recomenda repetir a citologia em 3 anos para < 25 anos com LSIL; o gabarito (12 meses) segue orientação mais antiga.",
    "reference": "INCA – Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero, 2ª ed. (2016)",
    "tags": [
      "citologia oncótica",
      "LSIL",
      "HPV",
      "adolescência",
      "câncer de colo uterino"
    ],
    "tip": "LSIL em menor de 25 anos: só repetir citologia, sem colposcopia."
  },
  {
    "id": "iscmsp2025-71",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta de 15 semanas, em consulta de pré-natal, recebeu a informação de que teve contato com o Rubella vírus recentemente, baseado no teste de avidez baixo. Realizou ultrassonografia morfológica do primeiro trimestre sem alterações. A conduta mais adequada nesse caso é",
    "options": [
      "Indicar imunoglobulina humana G imediatamente para diminuir a viremia materna e fetal.",
      "Pesquisa do RNA viral por PCR no líquido amniótico entre 18 a 20 semanas.",
      "Repetir o teste de avidez em 30 dias, e se estiver alto, indicar pesquisa do RNA viral por PCR.",
      "Pesquisa do RNA viral por PCR no líquido amniótico entre 15 e 16 semanas."
    ],
    "correctAnswer": 1,
    "explanation": "IgG de baixa avidez para rubéola indica infecção recente (provavelmente no 1º trimestre), com risco de síndrome da rubéola congênita. Para confirmar a infecção fetal, pesquisa-se o RNA viral por PCR no líquido amniótico (amniocentese), realizada a partir de 18–20 semanas e pelo menos 6–8 semanas após a infecção materna, quando a sensibilidade é maior.",
    "commentary": "Imunoglobulina (A): não previne a infecção fetal após a infecção materna e não é recomendada.\n\nRepetir a avidez em 30 dias (C): a baixa avidez já é informativa; repetir não muda a conduta, e a avidez sempre aumenta com o tempo.\n\nAmniocentese com 15–16 semanas (D): muito precoce para a PCR no líquido amniótico (maior risco de falso-negativo).",
    "reference": "FEBRASGO – Protocolo: Infecções congênitas (rubéola); Ministério da Saúde – Manual de Gestação de Alto Risco, 2022",
    "tags": [
      "rubéola",
      "infecção congênita",
      "teste de avidez",
      "amniocentese"
    ],
    "tip": "Infecção fetal por PCR no líquido amniótico: após 18–20 semanas."
  },
  {
    "id": "iscmsp2025-72",
    "topography": "5.2",
    "topic": "Abortamento",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta, 28 anos, refere estar grávida há 2 meses e está com sangramento vaginal e cólica abdominal há 5 dias. Foi atendida no pronto-socorro com presença de sangue coletado em fundo vaginal, útero aumentado 2 vezes de tamanho e colo impérvio. À ultrassonografia observou-se embrião com 105 batimentos cardíacos fetais, diâmetro de saco gestacional 25 mm e área de descolamento ovular de 30%. A conduta mais adequada, nesse caso, deve ser:",
    "options": [
      "Prescrição de relaxante muscular e sulfato ferroso.",
      "Prescrição de misoprostol 100 mg 6/6 horas.",
      "Prescrição de progesterona natural 800 mg ao dia.",
      "Observação domiciliar e manter o seguimento pré-natal.",
      "Repetição da ultrassonografia transvaginal em 2 dias."
    ],
    "correctAnswer": 3,
    "explanation": "Gestação de ~8 semanas com sangramento, colo fechado e embrião vivo (BCF 105 bpm): ameaça de abortamento. O descolamento ovular (hematoma subcoriônico) de 30% não indica intervenção. A conduta é expectante, com repouso relativo, analgésicos se necessário e seguimento pré-natal, orientando retorno se o sangramento aumentar. Não há tratamento que comprovadamente evite a perda.",
    "commentary": "Relaxante muscular e sulfato ferroso (A): não há evidência de benefício e o ferro não trata a causa.\n\nMisoprostol (B): esvaziaria o útero com embrião vivo; a dose também está errada (é em microgramas).\n\nProgesterona 800 mg/dia (C): benefício só demonstrado em mulheres com abortamento de repetição e sangramento atual (estudo PRISM, 400 mg 12/12 h); não é rotina na primeira gestação.\n\nRepetir ultrassom em 2 dias (E): não há dúvida diagnóstica que justifique.",
    "reference": "FEBRASGO – Protocolo: Abortamento, 2021; Ministério da Saúde – Atenção humanizada ao abortamento",
    "tags": [
      "ameaça de abortamento",
      "sangramento na gestação",
      "hematoma subcoriônico"
    ],
    "tip": "Ameaça de abortamento com embrião vivo: conduta expectante."
  },
  {
    "id": "iscmsp2025-73",
    "topography": "5.2",
    "topic": "Puerpério",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primípara teve, há 5 dias, parto cesárea após amniorrexe prematura e segundo período de parto prolongado. Encontra-se em aleitamento materno exclusivo, refere febre 38 °C há 2 dias, acompanhada de dor pélvica e calafrios e loquiação fétida. A conduta mais adequada, considerando que a puérpera deseja manter o aleitamento exclusivo é:",
    "options": [
      "Clindamicina e gentamicina intravenosos.",
      "Ampicilina intravenosa.",
      "Azitromicina e ampicilina via oral.",
      "Ciprofloxacino intramuscular.",
      "Cefalexina e azitromicina via oral."
    ],
    "correctAnswer": 0,
    "explanation": "Febre, dor pélvica, calafrios e lóquios fétidos após cesárea com amniorrexe e período expulsivo prolongado: endometrite puerperal, infecção polimicrobiana (aeróbios e anaeróbios). O esquema padrão é clindamicina + gentamicina EV até 24–48 h afebril; ambos são compatíveis com amamentação.",
    "commentary": "Ampicilina EV isolada (B): não cobre anaeróbios (Bacteroides) adequadamente.\n\nAzitromicina e ampicilina VO (C) e cefalexina e azitromicina VO (E): via oral é insuficiente para endometrite pós-cesárea com sinais sistêmicos; espectro inadequado.\n\nCiprofloxacino IM (D): não existe por via IM e não cobre anaeróbios; seu uso na lactação é evitado.",
    "reference": "FEBRASGO – Protocolo: Infecção puerperal, 2021; ACOG – Intrapartum and postpartum infections",
    "tags": [
      "endometrite puerperal",
      "infecção puerperal",
      "clindamicina",
      "amamentação"
    ],
    "tip": "Endometrite puerperal: clindamicina + gentamicina."
  },
  {
    "id": "iscmsp2025-74",
    "topography": "5.2",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante, 32 semanas, apresentou um nódulo de 4 cm em mama direita. Realizou a biópsia que confirmou carcinoma invasivo de tipo não especial. Realizou a mastectomia da mama direita na 34ª semana de gestação e tem indicação de quimioterapia adjuvante. O momento ideal para o início da terapêutica:",
    "options": [
      "No 3º mês do puerpério.",
      "No pós-parto, e com antecipação do parto.",
      "35ª semana de gestação.",
      "No pós-parto, aguardando o parto espontâneo.",
      "36ª semana de gestação."
    ],
    "correctAnswer": 1,
    "explanation": "Gestante com câncer de mama já operada na 34ª semana, com indicação de quimioterapia adjuvante. A quimioterapia é segura no 2º e 3º trimestres, mas deve ser interrompida por volta de 34–35 semanas para evitar neutropenia e plaquetopenia materna e fetal no parto. Como já está com 34 semanas, o melhor é antecipar o parto (após 37 semanas, idealmente, ou a partir de 34–35 conforme o caso) e iniciar a quimioterapia no pós-parto, sem atrasar demais o tratamento.",
    "commentary": "3º mês do puerpério (A): atraso excessivo; a adjuvância deve começar idealmente até 4–8 semanas da cirurgia.\n\n35ª (C) ou 36ª semana de gestação (E): iniciar quimioterapia tão perto do parto expõe mãe e feto a mielossupressão no nascimento.\n\nAguardar parto espontâneo (D): pode atrasar demais o início da adjuvância.",
    "reference": "FEBRASGO – Protocolo: Câncer de mama na gestação; ESMO – Cancer, pregnancy and fertility guidelines, 2023",
    "tags": [
      "câncer de mama",
      "gestação",
      "quimioterapia",
      "oncologia ginecológica"
    ],
    "tip": "Quimio na gestação: só até ~34–35 semanas; depois, parto e quimio no puerpério."
  },
  {
    "id": "iscmsp2025-75",
    "topography": "5.2",
    "topic": "Rotura prematura de membranas",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta de 33 semanas refere perda de líquido há 6 horas. Nega comorbidades. Refere boa movimentação fetal. Última consulta do pré-natal, há 2 semanas. Exame obstétrico: altura uterina: 32 cm, 140 batimentos cardíacos fetais, dinâmica uterina ausente, colo impérvio. A conduta mais adequada é:",
    "options": [
      "Indicação de parto cesárea após a corticoterapia.",
      "Conduta expectante, corticoterapia e sulfatação.",
      "Conduta expectante, antibioticoterapia e corticoterapia.",
      "Indução de trabalho de parto com oxitocina.",
      "Indução de trabalho de parto com misoprostol."
    ],
    "correctAnswer": 2,
    "explanation": "Perda de líquido há 6 horas com 33 semanas, sem trabalho de parto, sem infecção e com feto bem: rotura prematura pré-termo das membranas (RPMO) entre 24 e 34 semanas. Conduta expectante com internação, corticoide para maturação pulmonar (betametasona) e antibioticoterapia de latência (ampicilina + azitromicina, por exemplo), que prolonga a gestação e reduz infecção materna e neonatal. Resolução com 34 semanas (ou antes se houver infecção, sofrimento fetal ou trabalho de parto).",
    "commentary": "Cesárea após corticoterapia (A): RPMO não é indicação de cesárea nem de parto imediato antes de 34 semanas sem complicações.\n\nSulfato de magnésio (B): neuroproteção fetal só abaixo de 32 semanas com parto iminente.\n\nIndução com oxitocina (D) ou misoprostol (E): antes de 34 semanas, sem infecção ou sofrimento, a conduta é expectante.",
    "reference": "FEBRASGO – Protocolo: Rotura prematura das membranas ovulares, 2021; ACOG Practice Bulletin nº 217 – PROM, 2020",
    "tags": [
      "rotura prematura de membranas",
      "prematuridade",
      "corticoterapia antenatal"
    ],
    "tip": "RPMO 24–34 semanas: expectante + corticoide + antibiótico de latência."
  },
  {
    "id": "iscmsp2025-76",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Adolescente, 16 anos, teve o diagnóstico de hepatite B na mesma semana que iniciou o uso de pilula combinada contendo etinilestradiol 30 mcg e gestodeno 75 mcg, para contracepção. A conduta mais adequada, segundo os Critérios de Elegibilidade da OMS, é:",
    "options": [
      "Suspender o uso da pilula apenas se apresentar icterícia ou sangramento.",
      "Trocar a pílula para o injetável mensal.",
      "Manter a pílula pois é considerada categoria 2.",
      "Trocar a pílula para o adesivo transdérmico.",
      "Suspender o uso da pilula pelo fato de ser categoria 3."
    ],
    "correctAnswer": 4,
    "explanation": "Pelos Critérios Médicos de Elegibilidade da OMS, a hepatite viral aguda ou em exacerbação é categoria 3 ou 4 para iniciar contraceptivo hormonal combinado (risco geralmente supera o benefício) e categoria 2 para quem já usava e mantém. Como a paciente iniciou a pílula na mesma semana do diagnóstico da hepatite aguda, considera-se início em vigência de hepatite aguda — categoria 3/4 — e a pílula deve ser suspensa, preferindo métodos não estrogênicos (progestagênios, DIU de cobre, preservativo).",
    "commentary": "Suspender só se icterícia ou sangramento (A): o critério é a hepatite aguda, não os sintomas.\n\nInjetável mensal (B) e adesivo (D): também são combinados (contêm estrogênio), com a mesma restrição.\n\nManter por ser categoria 2 (C): categoria 2 vale para quem já estava em uso antes da hepatite; aqui o início coincidiu com a doença.",
    "reference": "OMS – Medical eligibility criteria for contraceptive use, 5ª ed. (2015); FEBRASGO – Manual de Anticoncepção",
    "tags": [
      "contracepção",
      "critérios de elegibilidade da OMS",
      "hepatite B",
      "anticoncepcional combinado"
    ],
    "tip": "Hepatite aguda: não iniciar estrogênio (OMS 3/4)."
  },
  {
    "id": "iscmsp2025-77",
    "topography": "5.1",
    "topic": "Mioma uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 35 anos de idade, nuligesta, apresenta um nódulo uterino intramural hipoecoico em parede posterior medindo 45 mm, diagnosticado por ultrassonografia, há 2 anos. Pretende engravidar no próximo ano. Nega outras comorbidades e queixas ginecológicas. A conduta mais adequada é",
    "options": [
      "endometrectomia.",
      "miomectomia abdominal.",
      "miomectomia laparoscópica.",
      "orientações e observação.",
      "embolização do mioma."
    ],
    "correctAnswer": 3,
    "explanation": "Mioma intramural de 4,5 cm, assintomático, que não deforma a cavidade, em mulher que pretende engravidar: não há indicação cirúrgica. Miomectomia antes da gestação só se justifica em miomas submucosos ou intramurais que distorcem a cavidade, sintomáticos ou com infertilidade sem outra causa. A conduta é orientar e observar, com ultrassom periódico.",
    "commentary": "Endometrectomia (A): destrói o endométrio, impedindo a gestação; indicada para sangramento sem desejo reprodutivo.\n\nMiomectomia abdominal (B) ou laparoscópica (C): cirurgia sem indicação expõe a riscos (aderências, rotura uterina em gestação futura).\n\nEmbolização (E): não recomendada a quem deseja gestar (risco de insuficiência ovariana e complicações gestacionais).",
    "reference": "FEBRASGO – Protocolo: Miomatose uterina, 2021",
    "tags": [
      "mioma uterino",
      "miomectomia",
      "fertilidade"
    ],
    "tip": "Mioma assintomático que não deforma cavidade: observar."
  },
  {
    "id": "iscmsp2025-78",
    "topography": "5.1",
    "topic": "Candidíase vaginal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 30 anos, refere que apresentou 3 episódios de candidíase no último ano causadas pela Candida albicans. É obesa e todos os episódios foram desencadeados após ter ido para a praia, referiu prurido intenso vulvo-vaginal e disúria com saída de corrimento tipo coalhada. O último episódio ocorreu há 5 dias. O diagnóstico mais provável é",
    "options": [
      "episódios isolados de candidíase simples.",
      "vaginose citolítica.",
      "candidíase complicada.",
      "candidíase de repetição.",
      "infeção urinária de repetição."
    ],
    "correctAnswer": 0,
    "explanation": "Candidíase vulvovaginal recorrente é definida por 4 ou mais episódios em 12 meses. Com 3 episódios em um ano, por C. albicans, de intensidade habitual e com fator desencadeante claro (praia, umidade), trata-se de episódios isolados de candidíase não complicada (simples), tratados normalmente com azólico tópico ou fluconazol 150 mg dose única.",
    "commentary": "Vaginose citolítica (B): excesso de lactobacilos com lise celular, sem fungos; sintomas cíclicos na fase lútea.\n\nCandidíase complicada (C): inclui recorrente (≥ 4/ano), quadro grave, espécie não albicans ou hospedeira comprometida (diabetes descompensado, imunossupressão, gestação). Obesidade isoladamente não a define.\n\nCandidíase de repetição (D): exige ≥ 4 episódios/ano.\n\nInfecção urinária de repetição (E): a disúria é externa (vulvar); o corrimento em coalhada é típico de candidíase.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST, 2022; FEBRASGO – Protocolo: Candidíase vulvovaginal",
    "tags": [
      "candidíase vulvovaginal",
      "vulvovaginites",
      "corrimento vaginal"
    ],
    "tip": "Candidíase recorrente: ≥ 4 episódios em 12 meses."
  },
  {
    "id": "iscmsp2025-79",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Adolescente de 16 anos, refere cólica menstrual forte e sangramento menstrual abundante. Foi realizado ultrassonografia e ressonância da pelve que diagnosticaram a presença de 1 septo no fundo da cavidade uterina, medindo 12 mm. O diagnóstico mais provável é útero",
    "options": [
      "bicorno.",
      "didelfo.",
      "septado.",
      "arqueado.",
      "unicorno."
    ],
    "correctAnswer": 3,
    "explanation": "Pelo critério usado pela banca (ASRM), a indentação fúndica da cavidade com contorno externo normal é útero arqueado quando pequena (até cerca de 1–1,5 cm) e útero septado quando mais profunda (> 1,5 cm, com ângulo agudo). Um 'septo' de 12 mm no fundo foi enquadrado como útero arqueado, considerado variante da normalidade.",
    "commentary": "Bicorno (A): há indentação do contorno externo do fundo (> 1 cm), não apenas da cavidade.\n\nDidelfo (B): dois úteros e dois colos, por falha completa de fusão.\n\nSeptado (C): o enunciado usa a palavra 'septo', mas a medida de 12 mm fica abaixo do limiar que a banca adotou para septado. Questão discutível: pela classificação ESHRE/ESGE (2016), indentação interna > 50% da espessura da parede já define septo, e a medida absoluta de 1 cm é critério da ASRM 2021 — com 12 mm, há quem classifique como septado.\n\nUnicorno (E): um só corno, por desenvolvimento de apenas um ducto de Müller.",
    "reference": "ASRM Müllerian Anomalies Classification, 2021; ESHRE/ESGE – Classification of female genital tract congenital anomalies, 2016",
    "tags": [
      "malformações müllerianas",
      "útero arqueado",
      "útero septado"
    ],
    "tip": "Indentação só interna: pequena = arqueado; profunda = septado; externa = bicorno."
  },
  {
    "id": "iscmsp2025-80",
    "topography": "5.1",
    "topic": "Câncer de endométrio",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 40 anos de idade, primípara, com desejo de gestar, apresentou sangramento vaginal intermitente por 2 meses. Na investigação, diagnosticou-se hiperplasia endometrial atípica. A conduta mais adequada, nesse caso é",
    "options": [
      "inserir DIU levonogestrel por, pelo menos, 6 meses e controle ultrassonográfico.",
      "histerectomia total abdominal e salpingooforectomia.",
      "histerectomia total abdominal e pesquisa linfonodo sentinela.",
      "ablação endometrial via histeroscópica.",
      "medroxiprogesterona 150 mg mensal por 1 ano."
    ],
    "correctAnswer": 0,
    "explanation": "Hiperplasia endometrial com atipia (neoplasia intraepitelial endometrial) tem alto risco de câncer concomitante ou futuro. O tratamento padrão é histerectomia, mas em mulher que deseja gestar admite-se tratamento conservador com progestagênio — preferencialmente DIU de levonorgestrel — com biópsia endometrial (histeroscopia) a cada 3–6 meses. Após regressão, recomenda-se engravidar e, ao término da prole, histerectomia.",
    "commentary": "Histerectomia com anexectomia (B) e com linfonodo sentinela (C): eliminam a fertilidade; a pesquisa de linfonodo é para câncer de endométrio.\n\nAblação endometrial (D): contraindicada na hiperplasia atípica — mascara a evolução e impede o seguimento.\n\nMedroxiprogesterona 150 mg mensal (E): a via e o esquema não são os recomendados; o DIU-LNG tem maior taxa de regressão. O seguimento deve ser histológico, não só ultrassonográfico.",
    "reference": "FEBRASGO – Protocolo: Hiperplasia endometrial; ACOG Clinical Consensus nº 5 – Management of endometrial intraepithelial neoplasia or atypical endometrial hyperplasia, 2023",
    "tags": [
      "hiperplasia endometrial atípica",
      "DIU de levonorgestrel",
      "preservação da fertilidade"
    ],
    "tip": "Hiperplasia atípica com desejo de gestar: DIU-LNG + biópsias seriadas."
  },
  {
    "id": "iscmsp2025-81",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Jéssica, nova médica de família da equipe Águia, atende a consulta de retorno do paciente Cláudio. Na consulta, Cláudio parecia inquieto, como de costume, com as pernas agitadas e com a chave de casa nas mãos. Sua demanda era um retorno com exames de rotina, mas não parecia esse o foco de suas tensões. Jéssica, percebendo a linguagem não verbal, opta por reenquadrar a consulta e perguntar \"Como estão as coisas em casa?\" Para uma compreensão maior do caso, ela agenda mais uma consulta para a realização de Genograma e Ecomapa. O componente Método Clínico Centrado na Pessoa que foi efetivado por Jessica no conjunto de suas ações descritas é:",
    "options": [
      "Entendendo a pessoa como um todo.",
      "Explorando Saúde, Doença e Experiência da Doença.",
      "Elaborando um plano conjunto de manejo dos problemas.",
      "Fortalecendo a relação entre pessoa e profissional.",
      "Ser Realista."
    ],
    "correctAnswer": 0,
    "explanation": "O Método Clínico Centrado na Pessoa tem 4 componentes: (1) explorar a saúde, a doença e a experiência da doença; (2) entender a pessoa como um todo; (3) elaborar um plano conjunto; (4) intensificar a relação médico-pessoa. Ao perceber a linguagem não verbal, perguntar sobre a vida em casa e agendar genograma e ecomapa, Jéssica busca compreender a pessoa em seu contexto próximo (família) e distante (rede social, comunidade) — componente 'entendendo a pessoa como um todo'.",
    "commentary": "Explorando saúde, doença e experiência da doença (B): foca nos sentimentos, ideias, funcionalidade e expectativas (SIFE) sobre o problema.\n\nPlano conjunto (C): definição compartilhada de problemas, metas e papéis.\n\nFortalecendo a relação (D): vínculo, empatia, poder compartilhado e cuidado continuado.\n\nSer realista (E): era o 6º componente da versão antiga (tempo, recursos); não descreve a ação.",
    "reference": "Stewart M et al. – Medicina centrada na pessoa: transformando o método clínico, 3ª ed.; Gusso G, Lopes JMC – Tratado de Medicina de Família e Comunidade, 2ª ed.",
    "tags": [
      "método clínico centrado na pessoa",
      "medicina de família e comunidade",
      "genograma",
      "ecomapa"
    ],
    "tip": "Genograma/ecomapa = entender a pessoa como um todo (contexto)."
  },
  {
    "id": "iscmsp2025-82",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Joana tem 46 anos, é hipertensa e segue em acompanhamento no ambulatório da Universidade da cidade em que mora. Foi convidada a participar de um estudo que irá testar a efetividade de nova medicação que promete baixar a pressão arterial. Recebeu explicações de uma das alunas pesquisadoras, e um documento TCLE, que falava sobre o estudo. Esse documento esclarecia que a nova medicação teria possíveis benefícios para a hipertensão, que o estudo seria realizado ao longo de 3 meses e que aleatoriamente algumas pessoas receberiam a medicação em teste, outras receberiam uma \"medicação\" com substância inativa. Joana decidiu participar do estudo pois a medicação que ela toma traz alguns efeitos colaterais que ela gostaria de evitar. O tipo de estudo ao qual Joana se submeterá é chamado",
    "options": [
      "Estudo Ecológico.",
      "Estudo Caso-Controle.",
      "Estudo Coorte.",
      "Estudo Clínico Randomizado.",
      "Estudo Transversal."
    ],
    "correctAnswer": 3,
    "explanation": "Participantes alocados aleatoriamente para receber o medicamento novo ou placebo, com intervenção controlada pelo pesquisador e seguimento prospectivo: ensaio clínico randomizado (controlado por placebo).",
    "commentary": "Ecológico (A): a unidade de análise são populações, não indivíduos.\n\nCaso-controle (B): parte do desfecho (casos e controles) e investiga exposições passadas.\n\nCoorte (C): observacional, acompanha expostos e não expostos sem intervenção do pesquisador.\n\nTransversal (E): mede exposição e desfecho num mesmo momento.",
    "reference": "Fletcher RH, Fletcher SW, Fletcher GS – Epidemiologia Clínica: elementos essenciais, 5ª ed.",
    "tags": [
      "ensaio clínico randomizado",
      "tipos de estudo",
      "epidemiologia"
    ],
    "tip": "Pesquisador aloca a intervenção por sorteio = ensaio clínico randomizado."
  },
  {
    "id": "iscmsp2025-83",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Sobre os princípios que norteiam a prática do Médico de Família e Comunidade (MFC), é correto:",
    "options": [
      "Tem como escopo de sua atuação o atendimento de pessoas da comunidade independente de idade e questão clínica, exceto casos que devem ser referenciados para atenção secundária e ou terciária, como nos casos de saúde mental e tratamento para HIV.",
      "É através da aderência ao plano terapêutico que é possível se identificar uma boa relação médico-pessoa.",
      "Tem sua atuação influenciada pela comunidade quando conhece os problemas de saúde mais prevalentes do território e oferece cuidado em momento oportuno a partir da realização de diagnósticos comunitários.",
      "É um clínico qualificado quando acumula experiência ao longo do tempo de atuação profissional em uma mesma equipe.",
      "Durante o manejo, leva em consideração o contexto biológico, reconhecendo que o processo de adoecimento está fortemente ligado ao histórico pessoal e familiar de doenças."
    ],
    "correctAnswer": 2,
    "explanation": "Entre os princípios da Medicina de Família e Comunidade (McWhinney), o médico é um recurso para uma população definida e tem sua prática influenciada pela comunidade: conhecendo os problemas mais prevalentes do território (diagnóstico comunitário), oferece cuidado oportuno e organiza ações de acordo com essas necessidades.",
    "commentary": "Exceto saúde mental e HIV (A): saúde mental e o seguimento de pessoas com HIV são escopo da APS; o MFC atende todas as idades e problemas.\n\nAderência como medida da boa relação (B): adesão não define a relação; ela se baseia em vínculo, confiança e decisão compartilhada.\n\nQualificado pela experiência acumulada na equipe (D): o princípio é ser clínico qualificado (formação e atualização), não só tempo de serviço.\n\nSó contexto biológico (E): o MFC considera contexto biopsicossocial, não apenas histórico familiar de doenças.",
    "reference": "McWhinney IR, Freeman T – Manual de Medicina de Família e Comunidade, 3ª ed.; SBMFC – Currículo baseado em competências",
    "tags": [
      "medicina de família e comunidade",
      "atenção primária",
      "diagnóstico comunitário"
    ],
    "tip": "MFC: prática influenciada pela comunidade e pelo território."
  },
  {
    "id": "iscmsp2025-84",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Yasmin, paciente trans feminino, vai à sua primeira consulta na UBS para solicitar seguimento do seu processo de hormonização, uma vez que o iniciou de forma independente conforme orientação de suas colegas que se encontram neste mesmo processo. Ouviu que no município existe um ambulatório de acompanhamento de população trans e que gostaria de ser encaminhada para o serviço. A médica de família e comunidade que realiza o atendimento explica para a paciente qual seu papel no acompanhamento de suas necessidades de saúde e dessa demanda em especial e que mesmo que esteja realizando o seguimento em outro serviço é papel da Atenção Primária à Saúde (APS) a articulação entre os serviços da rede e das ações de saúde de forma sincronizada. Neste caso, o atributo da APS que está sendo cumprido é:",
    "options": [
      "Equidade.",
      "Coordenação do cuidado.",
      "Integralidade.",
      "Universalidade.",
      "Longitudinalidade."
    ],
    "correctAnswer": 1,
    "explanation": "A coordenação do cuidado é o atributo da APS pelo qual a equipe de atenção primária articula os diferentes serviços e pontos da rede, garantindo a continuidade da informação e a sincronia das ações, mesmo quando a pessoa é acompanhada também em serviço especializado (ambulatório trans).",
    "commentary": "Equidade (A): princípio do SUS de tratar desigualmente os desiguais; não é atributo de Starfield.\n\nIntegralidade (C): oferecer ou garantir o conjunto de serviços para todas as necessidades.\n\nUniversalidade (D): princípio do SUS de acesso a todos.\n\nLongitudinalidade (E): vínculo e acompanhamento da mesma pessoa ao longo do tempo pela mesma equipe.",
    "reference": "Starfield B – Atenção Primária: equilíbrio entre necessidades de saúde, serviços e tecnologia (2002); Ministério da Saúde – PNAB, 2017",
    "tags": [
      "atributos da APS",
      "coordenação do cuidado",
      "população trans",
      "atenção primária"
    ],
    "tip": "Articular a rede de serviços = coordenação do cuidado."
  },
  {
    "id": "iscmsp2025-85",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Utilizando como base a teoria de Leavell & Clark que define os níveis de prevenção baseado na história natural da doença, é correto afirmar:",
    "options": [
      "A coleta de resíduos sólidos é uma ação de promoção à saúde, contemplada como prevenção primária.",
      "A realização de mamografia em mulheres acima de 50 anos, é uma ação de diagnóstico precoce, sendo considerada prevenção primária.",
      "A realização de psicoterapia é uma ação de reabilitação, considerada prevenção primária.",
      "A realização de exame do pé diabético é uma ação de delimitação de dano, contemplada como prevenção secundária.",
      "A vacinação de HPV em adolescentes é uma ação de promoção à saúde, contemplada como prevenção secundária."
    ],
    "correctAnswer": 0,
    "explanation": "No modelo de Leavell & Clark, a prevenção primária (período pré-patogênico) inclui promoção da saúde (medidas gerais: saneamento, moradia, educação, coleta de lixo) e proteção específica (vacinas, EPI). A coleta de resíduos sólidos é medida de saneamento — promoção da saúde, prevenção primária.",
    "commentary": "Mamografia como prevenção primária (B): diagnóstico precoce é prevenção secundária.\n\nPsicoterapia como reabilitação primária (C): reabilitação é prevenção terciária.\n\nExame do pé diabético como prevenção secundária por delimitação de dano (D): a delimitação do dano (limitação da incapacidade) e a reabilitação pertencem à prevenção terciária no esquema clássico de Leavell & Clark; a banca considerou incorreta.\n\nVacina HPV como promoção e prevenção secundária (E): vacinação é proteção específica, prevenção primária.",
    "reference": "Leavell HR, Clark EG – Medicina Preventiva (1976); Rouquayrol MZ – Epidemiologia & Saúde, 8ª ed.",
    "tags": [
      "níveis de prevenção",
      "modelo de Leavell e Clark",
      "promoção da saúde"
    ],
    "tip": "Primária = promoção + proteção específica; secundária = diagnóstico precoce; terciária = limitar dano e reabilitar."
  },
  {
    "id": "iscmsp2025-86",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Dona Vera chega à recepção da UBS perguntando como fazer para seu marido, Sr. Joaquim, continuar seus tratamentos no SUS, pois acabou de perder o plano de saúde. Fazia acompanhamento pelo convênio médico para Hipertensão e Diabetes Mellitus tipo 2. No último mês havia iniciado investigação para uma nova perda de peso e fraqueza no corpo, ao ponto que Joaquim está com muita dificuldade para deambulação. A recepcionista acolhe Dona Vera e prontamente faz o cadastro de Joaquim e em seguida encaminha Dona Vera para acolhimento com a equipe, no qual o enfermeiro Cleiton esclarece que o caso de Joaquim será discutido na reunião de equipe desta semana para agendamento de avaliação domiciliar com brevidade. Dona Vera pergunta se levará 6 meses, como vê sua vizinha acamada receber consultas domiciliares com a médica da equipe. Cleiton reforça que cada caso é avaliado individualmente para a frequência e agendamento de consultas. Os princípios doutrinários do SUS que estão presentes na condução do caso pela equipe da UBS é:",
    "options": [
      "Universalidade e Autonomia.",
      "Equidade e Autonomia.",
      "Integralidade e Equidade.",
      "Universalidade e Equidade.",
      "Universalidade e Integralidade."
    ],
    "correctAnswer": 3,
    "explanation": "Universalidade: Joaquim, que perdeu o plano, é acolhido e cadastrado sem barreiras — o SUS é direito de todos. Equidade: a equipe define frequência e prioridade das visitas domiciliares conforme a necessidade de cada caso ('cada caso é avaliado individualmente'), tratando desigualmente os desiguais. Esses são os princípios doutrinários envolvidos (junto à integralidade).",
    "commentary": "Autonomia (A, B): não está entre os princípios doutrinários do SUS (universalidade, integralidade, equidade); 'preservação da autonomia' aparece entre os princípios da Lei 8.080, mas não é o que o caso ilustra.\n\nIntegralidade e equidade (C) e universalidade e integralidade (E): a ênfase do caso é no acesso garantido e na priorização por necessidade; a banca escolheu universalidade e equidade.",
    "reference": "Lei nº 8.080/1990; Ministério da Saúde – ABC do SUS: doutrinas e princípios",
    "tags": [
      "princípios do SUS",
      "universalidade",
      "equidade",
      "visita domiciliar"
    ],
    "tip": "Princípios doutrinários do SUS: universalidade, integralidade, equidade."
  },
  {
    "id": "iscmsp2025-87",
    "topography": "4.1",
    "topic": "Nefropatia diabética",
    "module": "Clínica Médica",
    "text": "Kátia, 60 anos, trabalha como autônoma em quiosque de doces no bairro, mora com sua esposa de 58 anos, que é motorista de aplicativo e seus dois filhos de 4 e 7 anos. Kátia vai a uma consulta agendada pela primeira vez, trazendo exames previamente solicitados por outro médico. Nega sintomas e outras demandas. Refere uso de metformina 850 mg 3x/dia e gliclazida 60 mg 2x/dia. Exames: Glicemia em jejum: 130 mg/dL, Hemoglobina A1c: 9,3%, Creatinina sérica: 1,1 (CKD-EPI: 58 mL/min/1.73 m²), Colesterol Total: 210 mg/dL, Triglicérides: 150 mg/dL; HDL: 35 mg/dL; LDL: 145 mg/dL; Relação albumina/creatinina urinária: 60 mg/g. Ela traz exames coletados há 6 meses com valores extremamente similares ao atual. Segundo a Sociedade Brasileira de Diabetes para o manejo no SUS, deve-se concluir que Kátia tem diabetes tipo 2 fora de alvo terapêutico sem comprometimento renal",
    "options": [
      "com proteinúria e dislipidemia associada, sendo indicada associação terapêutica de enalapril ou losartana em dose máxima tolerada, dapagliflozina, escalonar estatinas até meta de LDL e insulinoterapia dose única de NPH à noite com reavaliação de automonitoramento da glicemia capilar em jejum após pelo menos 3 dias com posterior coleta de novos exames.",
      "e está indicada associação terapêutica de dapagliflozina, com novos exames em 3 meses.",
      "com proteinúria, sendo indicada associação terapêutica de enalapril ou losartana em dose máxima tolerada e dapagliflozina, com novos exames em 3 meses.",
      "com proteinúria e dislipidemia associada, sendo indicada associação terapêutica de enalapril ou losartana em dose máxima tolerada, dapagliflozina e escalonar estatinas até meta de LDL, com reavaliação de exames em 3 meses.",
      "com proteinúria e dislipidemia associada, sendo indicada associação terapêutica de enalapril ou losartana em dose máxima tolerada, dapagliflozina, linagliptina e escalonar estatinas até meta de LDL, com reavaliação de exames em 3 meses."
    ],
    "correctAnswer": 0,
    "explanation": "Kátia tem DM2 fora do alvo (HbA1c 9,3% em uso de metformina + sulfonilureia), RAC 60 mg/g (albuminúria moderada, A2) persistente e TFG 58 (G3a) — portanto doença renal do diabetes —, além de LDL 145. Pela SBD, deve-se: iECA ou BRA em dose máxima tolerada, iSGLT2 (dapagliflozina, disponível no SUS), estatina com meta de LDL, e, com HbA1c > 9% em uso de duas medicações, iniciar insulina basal NPH ao deitar com ajuste pela glicemia capilar de jejum. Observação: o enunciado diz 'sem comprometimento renal', mas a albuminúria persistente e a TFG < 60 configuram doença renal — o gabarito considera albuminúria ('proteinúria').",
    "commentary": "Só dapagliflozina (B): não trata albuminúria, dislipidemia nem a HbA1c muito alta.\n\nSem estatina e sem insulina (C) e sem insulina (D): a HbA1c 9,3% em duas drogas orais indica insulinização; o LDL exige estatina.\n\nLinagliptina (E): iDPP-4 reduz pouco a HbA1c (~0,5–0,7%); não atinge a meta e não está na lista do SUS para esse fim.",
    "reference": "Sociedade Brasileira de Diabetes – Diretriz 2024: Manejo da hiperglicemia no DM2 e Doença renal do diabetes; Ministério da Saúde – PCDT de DM2, 2024",
    "tags": [
      "diabetes mellitus tipo 2",
      "doença renal do diabetes",
      "insulinização",
      "dapagliflozina"
    ],
    "tip": "DM2 com HbA1c > 9% em duas drogas: insulina basal; albuminúria: iECA/BRA + iSGLT2."
  },
  {
    "id": "iscmsp2025-88",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Saúde Coletiva",
    "text": "Jorge, 60 anos, casado, tocador de tamborim na escola de samba, aos sábados, há 4 anos, trabalha em construção civil e obras públicas há 38 anos (principalmente como operador de britadeira). Refere que os EPIs são antigos e às vezes quebrados. Traz uma audiometria solicitada para investigar perda auditiva, pela qual conclui-se: \"Perda auditiva sensorioneural bilateral simétrica com perda global, mas mais intensa em frequências de 3, 4 e 6 kHz, com melhora relativa à frequência de 8 kHz\". A partir do resultado da audiometria é correto concluir pelo diagnóstico de",
    "options": [
      "perda auditiva não induzida por ruídos e deve-se solicitar exame de imagem, pois perdas auditivas sensorioneurais bilaterais simétricas tipicamente não estão relacionadas a doença ocupacional e devem ser investigadas com brevidade.",
      "presbiacusia, e deve-se propor tratamento adequado e orientar que a causa é essencialmente uma complicação da idade, recomendando repouso acústico aos fins de semana e uso mais intensivo de equipamentos de proteção individual no trabalho.",
      "perda auditiva induzida por ruído ocupacional, e deve-se propor tratamento adequado, notificar para o SINAN e elaborar RAAT, fornecendo cópia para Jorge poder levar ao CEREST e à empresa em que trabalha para emissão de CAT.",
      "perda auditiva induzida por ruído ocupacional, e deve-se propor tratamento adequado, notificar para o SINAN e elaborar CAT, orientando Jorge a ir à delegacia registrar a denúncia.",
      "perda auditiva induzida por ruído não ocupacional, e deve-se propor tratamento adequado, orientar uso de protetores auriculares quando for tocar na escola de samba."
    ],
    "correctAnswer": 2,
    "explanation": "Perda auditiva neurossensorial bilateral, simétrica, com entalhe em 3, 4 e 6 kHz e recuperação em 8 kHz, em operador de britadeira há 38 anos com EPI inadequado: perda auditiva induzida por ruído (PAIR) ocupacional. É agravo de notificação compulsória no SINAN; o médico deve elaborar o Relatório de Atendimento ao Acidentado do Trabalho (RAAT), fornecer cópia ao trabalhador e orientar a emissão da CAT pela empresa, com apoio do CEREST.",
    "commentary": "Perda não induzida por ruído com imagem (A): o padrão em entalhe é típico da PAIR.\n\nPresbiacusia (B): acomete principalmente frequências agudas de forma descendente progressiva, sem recuperação em 8 kHz.\n\nCAT com boletim de ocorrência (D): não há indicação de registro policial; a CAT é emitida pela empresa (ou por outros legitimados), e o médico preenche o atestado/laudo.\n\nPAIR não ocupacional (E): a exposição ao tamborim é semanal e recente (4 anos); a britadeira por 38 anos é a causa principal.",
    "reference": "Ministério da Saúde – Perda auditiva induzida por ruído (PAIR): Saúde do Trabalhador, Protocolos de Complexidade Diferenciada; Portaria GM/MS nº 1.999/2023 (Lista de Doenças Relacionadas ao Trabalho)",
    "tags": [
      "perda auditiva induzida por ruído",
      "saúde do trabalhador",
      "SINAN",
      "CAT"
    ],
    "tip": "Entalhe em 4 kHz com melhora em 8 kHz = PAIR."
  },
  {
    "id": "iscmsp2025-89",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Em intervalos cada vez menores, o conhecimento médico se renova, novas práticas substituem as antigas e o que se sabe hoje pode facilmente ser considerado proscrito em menos de 5 anos. É imprescindível o profissional saber avaliar a certeza dos estudos com que entra em contato para não mudar sua prática sem maior garantia de benefício. De acordo com o sistema GRADE para avaliação de estudos científicos (Níveis \"Alto\", \"moderado, \"baixo\" e \"muito baixo\"), é correto afirmar:",
    "options": [
      "Estudos caso-controle tipicamente atingem certeza de evidência maior que Ensaios Clínicos Randomizados.",
      "Estudos observacionais podem ter um GRADE nível \"alto\", mesmo que comumente tenham diversas limitações.",
      "Por conta do tipo de estudo mais criterioso, as revisões sistemáticas têm um GRADE nivel \"moderado\" ou maior.",
      "Relatos de casos e séries de casos elaborados por instituições especializadas e renomadas tipicamente são classificados como GRADE nível \"moderado\".",
      "Ensaios Clínicos Randomizados têm pouco potencial para atingir GRADE níveis \"moderado\" ou \"alto\"."
    ],
    "correctAnswer": 1,
    "explanation": "No GRADE, ensaios clínicos randomizados começam com certeza alta e estudos observacionais com certeza baixa. Porém a certeza pode ser rebaixada (risco de viés, inconsistência, evidência indireta, imprecisão, viés de publicação) ou elevada — nos observacionais, por grande magnitude de efeito, gradiente dose-resposta ou confundidores que atuariam contra o efeito. Assim, estudos observacionais podem, excepcionalmente, chegar a 'alto'.",
    "commentary": "Caso-controle acima de ECR (A): observacionais começam abaixo.\n\nRevisões sistemáticas sempre moderado ou mais (C): a certeza depende dos estudos incluídos; revisões de estudos ruins geram certeza baixa.\n\nRelatos e séries de casos 'moderado' (D): em geral são muito baixa certeza, independentemente da instituição.\n\nECR com pouco potencial para moderado ou alto (E): ECR começa em alto.",
    "reference": "Ministério da Saúde – Diretrizes metodológicas: Sistema GRADE, 2014; Guyatt GH et al. – GRADE guidelines series, J Clin Epidemiol 2011",
    "tags": [
      "sistema GRADE",
      "medicina baseada em evidências",
      "níveis de evidência"
    ],
    "tip": "GRADE: ECR começa alto, observacional começa baixo — ambos podem subir ou descer."
  },
  {
    "id": "iscmsp2025-90",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "Há uma doença com prevalência muito maior na população acima de 40 anos do que na população abaixo dessa idade. Essa doença pode causar complicações a longo prazo se não for corretamente manejada. Estão disponíveis 3 exames (A, B e C) que podem ser usados para identificá-la e acompanhá-la: Exame A: Sensibilidade 50%, Especificidade 95%, custo baixo para implementação, comodidade média para o paciente. Exame B: Sensibilidade 45%, Especificidade 79%, custo moderado para implementação, comodidade alta para o paciente. Exame C: Padrão ouro para sensibilidade e especificidade, custo elevado para implementação, comodidade baixa para o paciente. Tendo em vista políticas públicas de saúde que requerem otimização de custo-efetividade, deve-se investir em rastreamento populacional periódico",
    "options": [
      "misto: para faixa etária acima de 40 anos com ambos os Exames A e B e para a faixa etária menor de 40 anos apenas com o Exame A com complementação com Exame C, caso rastreio positivo.",
      "para pessoas acima de 40 anos com o Exame C.",
      "para pessoas acima de 40 anos com o Exame A com complementação com Exame C, caso rastreio positivo.",
      "para pessoas em ambas as faixas etárias com o Exame B e complementação com outro exame, caso rastreio positivo.",
      "misto: para a faixa etária acima de 40 anos com o Exame A e para a menor de 40 anos com o Exame C."
    ],
    "correctAnswer": 2,
    "explanation": "Rastreamento populacional deve ser direcionado à faixa com maior prevalência (acima de 40 anos), o que aumenta o valor preditivo positivo. Usa-se primeiro um exame barato e específico (exame A: especificidade 95%, baixo custo) e confirma-se os positivos com o padrão-ouro (exame C), caro e desconfortável. É a estratégia de testes em série, mais custo-efetiva.",
    "commentary": "Misto com A e B acima de 40 e A + C abaixo (A): rastrear a população de baixa prevalência aumenta falsos-positivos e custos; o exame B tem desempenho ruim.\n\nExame C para todos acima de 40 (B): custo elevado e baixa aceitação inviabilizam o uso populacional.\n\nExame B para todas as idades (D): baixa sensibilidade e especificidade; rastrear abaixo de 40 não é custo-efetivo.\n\nExame C abaixo de 40 (E): usar o exame mais caro onde a prevalência é menor é o inverso do custo-efetivo.",
    "reference": "Ministério da Saúde – Cadernos de Atenção Primária nº 29: Rastreamento, 2010",
    "tags": [
      "rastreamento",
      "sensibilidade e especificidade",
      "custo-efetividade",
      "testes em série"
    ],
    "tip": "Rastreamento: população de maior prevalência, teste barato primeiro e padrão-ouro para confirmar."
  },
  {
    "id": "iscmsp2025-91",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "É um exemplo de Prevenção Quaternária:",
    "options": [
      "Suplementação de vitaminas, minerais e multivitamínicos para prevenir doenças cardiovasculares e câncer.",
      "Desprescrição de benzodiazepínicos para pacientes idosos.",
      "Solicitação de ultrassonografia de mamas de rotina em mulheres assintomáticas.",
      "Exames de rotina em crianças: hemograma, fezes e urina.",
      "Uso de aspirina para prevenção primária de Doença Cardiovascular (DCV) em adultos com 60 anos ou mais."
    ],
    "correctAnswer": 1,
    "explanation": "Prevenção quaternária é evitar a medicalização excessiva e os danos de intervenções desnecessárias, protegendo o paciente de iatrogenia. A desprescrição de benzodiazepínicos em idosos (risco de quedas, fraturas, declínio cognitivo) é o exemplo típico.",
    "commentary": "Suplementos vitamínicos (A), ultrassonografia de mamas de rotina (C), exames de rotina em crianças (D) e AAS em prevenção primária após 60 anos (E): são exatamente intervenções sem benefício demonstrado que a prevenção quaternária procura evitar.",
    "reference": "Jamoulle M – Prevenção quaternária; Ministério da Saúde – Cadernos de Atenção Primária nº 29: Rastreamento",
    "tags": [
      "prevenção quaternária",
      "desprescrição",
      "benzodiazepínicos",
      "iatrogenia"
    ],
    "tip": "Prevenção quaternária = evitar o excesso (desprescrever, não rastrear sem indicação)."
  },
  {
    "id": "iscmsp2025-92",
    "topography": "10",
    "topic": "Dengue",
    "module": "Saúde Coletiva",
    "text": "Samara, 34 anos, previamente hígida, chega para atendimento por estar há 2 dias com febre, cefaleia, dor retro-orbitária, mal-estar, náuseas e sangramento gengival após escovação dos dentes pela manhã. Ao exame físico, encontra-se em: regular estado geral, hidratada, eupneica, T: 38 °C e PA: 110 x 80 mmHg. Trata-se de um caso suspeito de dengue do",
    "options": [
      "grupo C. Deve-se solicitar hemograma, hidratação oral e acompanhamento em leito de observação até o resultado do exame. Caso hematócrito aumentado, após a reposição volêmica inicial, deve-se proceder à reavaliação clínica e laboratorial, mantendo hidratação na segunda hora até a reavaliação do hematócrito.",
      "grupo B. Deve-se solicitar hemograma, hidratação oral e acompanhamento em leito de observação até o resultado do exame. Caso hematócrito aumentado, realizar reposição volêmica imediata, com reavaliação após 1 hora, e se paciente sentir-se bem e com sinais estáveis, orientar repouso, prescrição de analgésicos, retorno para reavaliação clínica e laboratorial diária até 48 horas após a queda da febre ou imediata se presença de sinais de alarme.",
      "grupo C. Deve-se solicitar hemograma, hidratação oral e acompanhamento em leito de observação até o resultado do exame. Caso hematocrito estiver normal e paciente estável, o manejo deve ser realizado em ambiente ambulatorial, com hidratação oral, repouso, prescrição de analgésicos, retorno para reavaliação clínica e laboratorial diária até 48 horas após a queda da febre ou imediata se presença de sinais de alarme.",
      "grupo A. O manejo deve ser realizado em ambiente ambulatorial, com hidratação oral, repouso, prescrição de analgésicos, agendamento de retorno para o dia da melhora da febre. Caso apresente sinais de alarme procurar atendimento imediato, preenchimento do cartão de acompanhamento e liberação para o domicílio.",
      "grupo B. Deve-se solicitar hemograma, hidratação oral e acompanhamento em leito de observação até o resultado do exame. Caso hematócrito normal e paciente estável, o manejo deve ser realizado em ambiente ambulatorial, com hidratação oral, repouso, prescrição de analgésicos, retorno para reavaliação clínica e laboratorial diária até 48 horas após a queda da febre ou imediata se presença de sinais de alarme."
    ],
    "correctAnswer": 4,
    "explanation": "Caso suspeito de dengue (febre, cefaleia, dor retro-orbitária) com sangramento de pele/mucosa espontâneo (gengivorragia), sem sinais de alarme ou de choque: grupo B. Conduta: hemograma obrigatório, hidratação oral e permanência em observação até o resultado. Com hematócrito normal e paciente estável, tratamento ambulatorial como grupo A (hidratação oral, repouso, analgésicos — sem AINE), com retorno diário até 48 h após a defervescência ou imediato se sinais de alarme.",
    "commentary": "Grupo C (A, C): exige sinais de alarme (dor abdominal intensa, vômitos persistentes, acúmulo de líquidos, hipotensão postural, letargia, hepatomegalia, sangramento de mucosa importante, aumento progressivo do hematócrito).\n\nGrupo B com hematócrito aumentado (B): o enunciado não informa hematócrito alterado; a alternativa trata de outro cenário.\n\nGrupo A (D): a presença de sangramento espontâneo (gengivorragia) classifica como grupo B.",
    "reference": "Ministério da Saúde – Dengue: diagnóstico e manejo clínico: adulto e criança, 6ª ed. (2024)",
    "tags": [
      "dengue",
      "classificação de risco",
      "hidratação"
    ],
    "tip": "Dengue com sangramento espontâneo sem alarme = grupo B: hemograma e observação."
  },
  {
    "id": "iscmsp2025-93",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Em relação ao novo modelo de financiamento da Atenção Primária à Saúde (data), é correto:",
    "options": [
      "Há previsão de construção de aproximadamente 3.000 novas UBS, com verbas municipais e estaduais, sendo UBS maiores e com projetos arquitetônicos mais modernos.",
      "Tem o objetivo de diminuir o cofinanciamento federal, com a finalidade de melhorar o acesso, a qualidade e a integralidade do cuidado.",
      "O objetivo é priorizar a estratégia saúde da família, sem previsibilidade ou sustentabilidade dos incentivos financeiros.",
      "Será criado um novo indicador que combina o porte populacional e o índice de vulnerabilidade social dos municípios com o objetivo de promover uma distribuição financeira mais equitativa.",
      "Aproximadamente 50% dos recursos previstos virão do componente qualidade que incentiva a melhoria contínua dos serviços provenientes de indicadores pactuados."
    ],
    "correctAnswer": 3,
    "explanation": "O novo modelo de cofinanciamento federal da APS (Portaria GM/MS nº 3.493/2024) tem componente fixo per capita calculado com o Índice de Equidade e Dimensionamento (IED), que combina porte populacional e vulnerabilidade social dos municípios, para distribuir recursos de forma mais equitativa. Mantém componentes de vínculo e acompanhamento territorial e de qualidade, com foco na Estratégia Saúde da Família.",
    "commentary": "Construção de 3.000 UBS com verbas municipais e estaduais (A): o investimento em UBS (Novo PAC) é federal e não é objeto central do novo financiamento.\n\nDiminuir o cofinanciamento federal (B): o modelo amplia e dá previsibilidade ao repasse federal.\n\nSem previsibilidade (C): ao contrário, busca previsibilidade e sustentabilidade.\n\n50% pelo componente qualidade (E): o componente qualidade é parcela menor; a maior parte vem do fixo e do vínculo/acompanhamento.",
    "reference": "Portaria GM/MS nº 3.493, de 10 de abril de 2024 – Nova metodologia de cofinanciamento federal da APS",
    "tags": [
      "financiamento da APS",
      "atenção primária",
      "políticas de saúde"
    ],
    "tip": "Novo financiamento da APS: componente fixo pelo IED (porte + vulnerabilidade)."
  },
  {
    "id": "iscmsp2025-94",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Sobre o genograma, é correto afirmar:",
    "options": [
      "Não é necessário colocar legenda nem data de realização, mas é obrigatório identificar quem fez o genograma.",
      "São necessárias no mínimo quatro gerações, sendo que se deve identificar o paciente índice.",
      "Quando há união entre um casal heterossexual, o símbolo de homem (quadrado) deve estar à esquerda do símbolo da mulher (circulo); entre estes deve-se fazer a linha correspondente de tal união (casamento, não casados que vivem juntos, separação etc.).",
      "Os filhos aparecem em ordem cronológica de nascimento, do mais velho para o mais novo. Caso a mulher tenha tido aborto não é necessário colocar em registro.",
      "Não é obrigatório apontar com quem o paciente índice mora."
    ],
    "correctAnswer": 2,
    "explanation": "Nas convenções do genograma (McGoldrick), em casais heterossexuais o homem (quadrado) fica à esquerda e a mulher (círculo) à direita, ligados por linha que indica o tipo de relação (casamento, união estável, separação, divórcio). Deve haver pelo menos três gerações, legenda, data e identificação do paciente índice.",
    "commentary": "Sem legenda e sem data (A): legenda e data são necessárias para leitura e atualização.\n\nMínimo de quatro gerações (B): o mínimo recomendado é de três gerações.\n\nAbortos não registrados (D): abortos e natimortos são registrados (símbolos próprios); os filhos vão do mais velho (esquerda) ao mais novo (direita).\n\nNão apontar com quem o paciente mora (E): é recomendado delimitar quem vive na mesma casa (linha tracejada envolvendo o núcleo).",
    "reference": "McGoldrick M, Gerson R – Genogramas: avaliação e intervenção familiar; Gusso G, Lopes JMC – Tratado de Medicina de Família e Comunidade, 2ª ed.",
    "tags": [
      "genograma",
      "abordagem familiar",
      "medicina de família e comunidade"
    ],
    "tip": "Genograma: 3 gerações, homem à esquerda, legenda e data."
  },
  {
    "id": "iscmsp2025-95",
    "topography": "15",
    "module": "Saúde Coletiva",
    "text": "Luana, de 30 anos, vai à consulta; contém em seu prontuário apenas um atendimento na UBS no ano anterior, com a enfermeira da equipe para coleta de citologia oncótica. A paciente foi apenas à UPA da região várias vezes nos últimos seis meses, sempre com queixa de dor. Luana se mostra um pouco apreensiva no início da consulta, mas logo revela que o motivo de estar ali é que está com muita dor no rosto. Ao olhar para a paciente, você nota dois hematomas: em região palpebral e região maxilar. Quando questionada sobre o que aconteceu, Luana conta que apanhou do marido há dois dias porque o deixou irritado. Nesse caso, o médico deve",
    "options": [
      "orientar Luana para procurar o Serviço Social da UBS, o qual é responsável por avaliar a necessidade de eventual encaminhamento ao serviço de psicologia.",
      "notificar no SINAN se houver concordância do paciente.",
      "deve acionar a defensoria pública a fim de investigar se Luana sofreu outros tipos de violência, como patrimonial, psicológica, sexual ou moral.",
      "instrui Luana a fazer o boletim de ocorrência e, caso ela se recuse, deve acionar a polícia.",
      "esclarecer a Luana que ela pode fazer de denúncia da violência sofrida, sem que seja necessária a abertura de boletim de ocorrência."
    ],
    "correctAnswer": 4,
    "explanation": "Violência doméstica contra mulher adulta: a notificação no SINAN é compulsória para o profissional, independentemente da vontade da vítima (e a Lei 13.931/2019 prevê comunicação à autoridade policial em até 24 h para fins estatísticos, sem identificação obrigatória). O médico deve acolher, tratar as lesões, informar a paciente de seus direitos e da rede de proteção, e esclarecer que ela pode denunciar (Central 180, Delegacia da Mulher) e acessar medidas protetivas sem que o boletim de ocorrência seja pré-requisito para o atendimento. A decisão de registrar ocorrência é da mulher adulta capaz.",
    "commentary": "Encaminhar ao serviço social para decidir psicologia (A): o médico não deve delegar o cuidado; o acolhimento e o plano são da equipe, incluindo o médico.\n\nNotificar só com concordância (B): a notificação é compulsória.\n\nAcionar a Defensoria para investigar (C): não é atribuição do médico acionar investigação; a rede é apresentada à paciente.\n\nAcionar a polícia se ela recusar o B.O. (D): para mulher adulta capaz, a denúncia policial é decisão dela (salvo risco iminente à vida).",
    "reference": "Ministério da Saúde – Viva: instrutivo de notificação de violência interpessoal e autoprovocada, 2ª ed.; Lei nº 11.340/2006 (Maria da Penha); Lei nº 13.931/2019",
    "tags": [
      "violência doméstica",
      "violência contra a mulher",
      "notificação compulsória",
      "SINAN"
    ],
    "tip": "Violência contra mulher adulta: notificar sempre; denunciar é decisão dela."
  },
  {
    "id": "iscmsp2025-96",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Saúde Coletiva",
    "text": "O câncer de colo do útero é o quarto câncer mais incidente em mulheres, com a ocorrência de 604 mil novos casos no mundo anualmente, o que corresponde a 6,5% de todos os cânceres em mulheres. Apesar da alta incidência, o câncer de colo do útero é considerado suscetível à erradicação, devido à existência do exame de rastreio cujo padrão-ouro é o exame citopatológico do colo do útero. É situação na qual deve ser realizada a coleta do exame citopatológico do colo do útero anualmente:",
    "options": [
      "Mulher cis, bissexual, 35 anos, em tratamento com quimioterápicos, sem realizar exame citopatológico há cinco anos.",
      "Mulher cis, homossexual, de 65 anos, ativa sexualmente, com dois exames anuais negativos.",
      "Mulher cis, heterossexual, ativa sexualmente, de 25 anos, com dois exames anuais consecutivos negativos.",
      "Homem trans, de 25 anos, ativo sexualmente, com dois exames anuais consecutivos negativos.",
      "Mulher cis, lésbica, 29 anos, com primeiro e último exame citopatológico há um ano, com resultado negativo."
    ],
    "correctAnswer": 4,
    "explanation": "Pelas diretrizes do INCA, o rastreamento citológico começa aos 25 anos para quem tem ou teve atividade sexual, com os dois primeiros exames anuais e, se ambos negativos, a cada 3 anos. Luana (lésbica, 29 anos) fez apenas um exame, há um ano, negativo: precisa do segundo exame anual. Orientação sexual não altera a indicação de rastreamento.",
    "commentary": "Imunossuprimida em quimioterapia (A): imunossuprimidas fazem citologia semestral no primeiro ano e depois anual — mas a alternativa não caracteriza a periodicidade de forma clara (a banca não a aceitou).\n\nMulher de 65 anos com exames negativos (B): com dois exames negativos consecutivos nos últimos 5 anos, encerra-se o rastreamento aos 64 anos.\n\nMulher de 25 anos com dois exames anuais negativos (C) e homem trans de 25 anos com dois anuais negativos (D): passam a fazer o exame a cada 3 anos.",
    "reference": "INCA – Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero, 2ª ed. (2016)",
    "tags": [
      "rastreamento do câncer de colo uterino",
      "citologia oncótica",
      "saúde LGBTQIA+"
    ],
    "tip": "Citologia: 25–64 anos, dois anuais negativos → a cada 3 anos."
  },
  {
    "id": "iscmsp2025-97",
    "topography": "2.2",
    "topic": "Dislipidemia",
    "module": "Clínica Médica",
    "text": "A doença cardiovascular é a principal causa de morte no Brasil e no mundo, determinando aumento da morbidade e incapacidade ajustadas aos anos de vida. É exemplo de um paciente com risco cardiovascular intermediário:",
    "options": [
      "Mulher, 52 anos, não tabagista, com diagnóstico de diabetes mellitus há dois meses.",
      "Homem, 52 anos, não tabagista, com aneurisma de aorta abdominal diagnosticado há dois meses.",
      "Mulher, 52 anos, não tabagista, com placas ateroscleróticas vistas na angiotomografia coronária.",
      "Mulher, 52 anos, não tabagista, em tratamento para diabetes mellitus há cinco anos e para hipertensão arterial sistêmica há oito anos.",
      "Homem, 52 anos, não tabagista, em tratamento para diabetes mellitus há cinco anos."
    ],
    "correctAnswer": 0,
    "explanation": "Pela Diretriz de Dislipidemias da SBC, diabéticos sem fatores estratificadores de risco nem aterosclerose subclínica são de risco intermediário. Os estratificadores incluem idade ≥ 48 anos no homem ou ≥ 54 anos na mulher, DM há mais de 10 anos, hipertensão, tabagismo, síndrome metabólica, albuminúria, entre outros. A mulher de 52 anos com DM recém-diagnosticado não tem estratificadores: risco intermediário.",
    "commentary": "Aneurisma de aorta abdominal (B): doença aterosclerótica manifesta — risco muito alto.\n\nPlacas na angiotomografia coronária (C): aterosclerose subclínica significativa — alto risco.\n\nDM com HAS (D): a hipertensão é estratificador — alto risco.\n\nHomem diabético de 52 anos (E): idade ≥ 48 anos no homem é estratificador — alto risco.",
    "reference": "Sociedade Brasileira de Cardiologia – Atualização da Diretriz Brasileira de Dislipidemias e Prevenção da Aterosclerose, 2017",
    "tags": [
      "risco cardiovascular",
      "estratificação de risco",
      "diabetes mellitus",
      "dislipidemia"
    ],
    "tip": "Diabético sem estratificadores (homem < 48, mulher < 54 anos, sem HAS etc.) = risco intermediário."
  },
  {
    "id": "iscmsp2025-98",
    "topography": "10",
    "topic": "Sífilis",
    "module": "Saúde Coletiva",
    "text": "Joana, 37 anos, mulher cis, separada, gerente de RH, tinha em prontuário mais de 6 passagens na UBS nos últimos 3 meses por manchas no corpo, que não coçam. O médico atendeu a paciente em consulta agendada e, por avaliar as lesões como maculopapulares no corpo inclusive com algumas lesões nas mãos, suspeitou de sífilis, pedindo um teste rápido. O teste foi realizado na mesma manhã com resultado positivo. Ao conversar com a paciente, o médico apurou que ela havia tido, em uma única oportunidade, uma relação sexual desprotegida, há 9 meses. Nunca sentiu nada e não percebeu nenhuma lesão até o aparecimento das manchas pelo corpo e palma da mão há 3 meses, quando fez um exame médico para piscina do clube e foi reprovada, vindo buscar ajuda na UBS. Solicitou-se, então, o teste não treponêmico, cujo resultado foi positivo, confirmando o diagnóstico de sífilis. Com relação ao estadiamento, esquema terapêutico e seguimento, por se tratar de sífilis",
    "options": [
      "recente secundária, benzilpenicilina benzatina 2,4 milhões UI, IM, 1x/semana (1,2 milhão Ul em cada glúteo) por 3 semanas, teste não treponêmico mensal.",
      "latente tardia, benzilpenicilina benzatina 2,4 milhões UI, IM, 1x/semana (1,2 milhão Ul em cada glúteo) por 3 semanas, teste não treponêmico trimestral.",
      "recente primária, benzilpenicilina benzatina 2,4 milhões UI, IM, dose única (1,2 milhão Ul em cada glúteo), teste não treponêmico mensal.",
      "recente secundária, benzilpenicilina benzatina 2,4 milhões UI, IM, dose única (1,2 milhão Ul em cada glúteo), teste não treponêmico trimestral.",
      "latente recente, benzilpenicilina benzatina 2,4 milhões UI, IM, dose única (1,2 milhão Ul em cada glúteo), teste não treponêmico mensal."
    ],
    "correctAnswer": 3,
    "explanation": "Lesões maculopapulares em tronco e palmas com testes treponêmico e não treponêmico positivos = sífilis secundária. A exposição foi há 9 meses (< 1 ano), logo é sífilis recente. Tratamento: penicilina G benzatina 2,4 milhões UI IM em dose única (1,2 milhão em cada glúteo). Seguimento com teste não treponêmico (VDRL) trimestral no primeiro ano (mensal apenas em gestantes).",
    "commentary": "Três doses semanais (A, B): esquema para sífilis tardia ou de duração ignorada.\n\nLatente tardia (B): há lesões ativas (não é latente) e a infecção tem menos de 1 ano.\n\nRecente primária (C): a primária é o cancro duro; exantema caracteriza a secundária.\n\nLatente recente (E): latente é a fase sem sinais clínicos; o seguimento mensal é para gestantes.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST, 2022",
    "tags": [
      "sífilis secundária",
      "penicilina benzatina",
      "VDRL",
      "IST"
    ],
    "tip": "Sífilis recente: benzatina dose única + VDRL trimestral (mensal só na gestante)."
  },
  {
    "id": "iscmsp2025-99",
    "topography": "15",
    "topic": "Imunização",
    "module": "Saúde Coletiva",
    "text": "João, 11 anos, chega à UBS para consulta de rotina com a enfermeira Suely. A mãe de João quer saber sobre as vacinas que ele precisa receber. Suely deve",
    "options": [
      "indicar a vacina Dupla adulto (difteria e tétano) - dT, caso a última vacina desse tipo tenha ocorrido há 5 anos.",
      "indicar a vacinação de HPV para João em dose única, caso ele ainda não tenha recebido.",
      "explicar que a vacinação de HPV em crianças e adolescentes deve ser realizada somente em casos de vítimas de violência sexual.",
      "revisar o histórico vacinal e verificar se todas as vacinas recomendadas para a faixa etária foram administradas. Se houver doses em atraso deve-se reiniciar todos os esquemas vacinais.",
      "indicar a realização de reforço de vacina ACWY somente se não tiver havido o reforço de 12 meses e 5 anos."
    ],
    "correctAnswer": 1,
    "explanation": "Desde 2024 o Ministério da Saúde adotou a vacina HPV quadrivalente em dose única para meninas e meninos de 9 a 14 anos. João, com 11 anos, deve receber a dose única se ainda não foi vacinado.",
    "commentary": "dT se a última dose foi há 5 anos (A): o reforço de rotina é a cada 10 anos (5 anos só em ferimentos de alto risco); aos 11 anos ele deve ter recebido DTP aos 4 anos.\n\nHPV só para vítimas de violência sexual (C): a vacinação é de rotina para 9 a 14 anos; vítimas de violência sexual de 15 a 45 anos é que têm indicação ampliada.\n\nReiniciar esquemas em atraso (D): no PNI nunca se reinicia esquema; completam-se as doses faltantes.\n\nACWY só se não fez reforços (E): a meningo ACWY é indicada aos 11–14 anos independentemente dos reforços da infância (que são com meningo C).",
    "reference": "Ministério da Saúde – Calendário Nacional de Vacinação 2024; Nota Técnica nº 41/2024 (HPV dose única)",
    "tags": [
      "vacina HPV",
      "calendário vacinal",
      "adolescência",
      "imunizações"
    ],
    "tip": "HPV: dose única para 9–14 anos (meninas e meninos)."
  },
  {
    "id": "iscmsp2025-100",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Saúde Coletiva",
    "text": "Agente comunitária solicita, em reunião de equipe, uma consulta para o paciente Mauro, que é irmão da dona Maria, paciente restrita. A agente conta que Mauro, 55 anos, está sentindo dor no corpo, cansaço, perda de apetite e que tem emagrecido bastante. Nega sintomas respiratórios. Trabalha na construção civil há mais de 30 anos, tendo ficado um pouco mais de 2 anos afastado das obras, pois ficou preso por agressão à ex-mulher. Voltou a trabalhar há quase 2 meses, mas não tem conseguido trabalhar o dia todo. Os exames iniciais a serem solicitados pelo médico que atender Mauro, devem ser hemograma, glicemia, colesterol e frações e",
    "options": [
      "PPD, apenas, por não haver sintomas respiratórios.",
      "testes rápidos para ISTs, apenas.",
      "testes rápidos para ISTs, realização de espirometria e ecocárdio para diagnóstico diferencial do cansaço.",
      "pela ausência de tosse e febre, não existe a indicação de realização de exames para diagnóstico diferencial de tuberculose.",
      "testes rápidos para ISTs, coleta de escarro, Rx de tórax e PPD."
    ],
    "correctAnswer": 4,
    "explanation": "Homem de 55 anos com astenia, inapetência, dor no corpo e emagrecimento importante, egresso do sistema prisional há 2 meses (população de risco muito alto para tuberculose e IST/HIV). Mesmo sem tosse, deve-se investigar tuberculose (formas paucissintomáticas e extrapulmonares, raio X de tórax, baciloscopia/TRM-TB no escarro, prova tuberculínica) e oferecer testes rápidos para HIV, sífilis e hepatites B e C.",
    "commentary": "Apenas PPD (A): a prova tuberculínica não diagnostica doença ativa e não basta.\n\nApenas testes rápidos para IST (B): ignora a investigação de tuberculose numa população de alto risco.\n\nEspirometria e ecocardiograma (C): não são a prioridade frente a emagrecimento em egresso prisional.\n\nSem tosse não investigar TB (D): no egresso do sistema prisional a busca é ampliada, e a TB pode se manifestar com sintomas constitucionais.",
    "reference": "Ministério da Saúde – Manual de Recomendações para o Controle da Tuberculose no Brasil, 2ª ed. (2019); PNAISP",
    "tags": [
      "tuberculose",
      "população privada de liberdade",
      "HIV",
      "emagrecimento"
    ],
    "tip": "Egresso prisional emagrecido: pensar em TB e HIV mesmo sem tosse."
  }
];
