import { Question } from '../types';

// HOS-BOS 2026 — Hospital Oftalmológico de Sorocaba / Banco de Olhos de Sorocaba (residência médica, SP). 100 questões.
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
export const HOSBOS_2026_QUESTIONS: Question[] = [
  {
    "id": "hosbos2026-1",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Homem de 61 anos, tabagista e etilista crônico, apresenta disfagia progressiva há 3 meses, inicialmente para sólidos e atualmente também para líquidos. Relata perda ponderal de 14 kg no período. Endoscopia digestiva alta mostra lesão vegetante e ulcerada no terço médio do esôfago, com estenose significativa. A biópsia confirmou carcinoma espinocelular.\n\nQual é a conduta inicial mais adequada nesse caso?",
    "options": [
      "(A) Iniciar quimioterapia exclusiva.",
      "(B) Realizar esofagectomia sem estadiamento adicional.",
      "(C) Solicitar tomografia computadorizada de tórax e abdome com contraste.",
      "(D) Indicar radioterapia isolada.",
      "(E) Colocar prótese endoscópica como tratamento definitivo."
    ],
    "correctAnswer": 2,
    "explanation": "Carcinoma espinocelular de esôfago confirmado por biópsia: antes de qualquer tratamento é preciso estadiar. A tomografia de tórax e abdome com contraste avalia invasão local e metástases (completada por ecoendoscopia e, se disponível, PET-CT). Só depois se define entre cirurgia, quimiorradioterapia neoadjuvante ou definitiva, ou paliação.",
    "commentary": "Quimioterapia exclusiva (A): é opção paliativa para doença metastática, que ainda não foi demonstrada.\n\nEsofagectomia sem estadiamento (B): operar sem saber a extensão expõe o paciente a cirurgia de grande porte possivelmente inútil.\n\nRadioterapia isolada (D): é inferior à quimiorradioterapia e não se decide antes do estadiamento.\n\nPrótese como tratamento definitivo (E): a prótese é medida paliativa da disfagia, não tratamento oncológico.",
    "reference": "NCCN Guidelines — Esophageal and Esophagogastric Junction Cancers / Diretrizes da SBCO",
    "tags": [
      "cirurgia oncológica",
      "câncer de esôfago",
      "carcinoma espinocelular",
      "estadiamento"
    ]
  },
  {
    "id": "hosbos2026-2",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Mulher de 75 anos apresenta há alguns meses dor epigástrica, plenitude pós-prandial e náuseas. Endoscopia digestiva alta mostra úlcera gástrica de 2,5 cm em pequena curvatura, bordas elevadas e friáveis. Biópsia revelou adenocarcinoma gástrico. Estadiamento inicial com TC mostra tumor restrito à parede gástrica, sem linfonodomegalias ou metástases.\n\nEm relação ao tratamento mais indicado, assinale a alternativa correta.",
    "options": [
      "(A) Gastrectomia parcial com linfadenectomia.",
      "(B) Quimioterapia exclusiva.",
      "(C) Radioterapia adjuvante isolada.",
      "(D) Ressecção endoscópica da mucosa.",
      "(E) Gastrectomia total sem linfadenectomia."
    ],
    "correctAnswer": 0,
    "explanation": "Adenocarcinoma gástrico ulcerado de 2,5 cm na pequena curvatura, restrito à parede, sem linfonodos ou metástases. Por ser ulcerado e maior que 2 cm, não preenche critérios de ressecção endoscópica. O tratamento é cirúrgico com intenção curativa: gastrectomia (parcial, se distal) com linfadenectomia D2.",
    "commentary": "Quimioterapia exclusiva (B): reservada a doença irressecável ou metastática.\n\nRadioterapia adjuvante isolada (C): não é tratamento primário do câncer gástrico.\n\nRessecção endoscópica (D): só para câncer precoce bem selecionado (intramucoso, não ulcerado, geralmente ≤ 2 cm, diferenciado).\n\nGastrectomia total sem linfadenectomia (E): a linfadenectomia faz parte da cirurgia oncológica.",
    "reference": "Japanese Gastric Cancer Treatment Guidelines 2021 / NCCN Guidelines — Gastric Cancer",
    "tags": [
      "cirurgia oncológica",
      "câncer gástrico",
      "gastrectomia",
      "linfadenectomia D2"
    ]
  },
  {
    "id": "hosbos2026-3",
    "topography": "3.2",
    "topic": "Hepatocarcinoma",
    "module": "Cirurgia",
    "text": "Homem de 63 anos, portador de hepatite C crônica e cirrose Child-Pugh A, apresenta nódulo hepático de 2,8 cm detectado em exame de imagem. Ressonância magnética mostra lesão hipervascular na fase arterial com washout na fase venosa. Alfa-fetoproteína: 480 ng/mL. Não há sinais de hipertensão portal significativa.\n\nDiante desse quadro, qual é a melhor opção terapêutica?",
    "options": [
      "(A) Transplante hepático.",
      "(B) Ressecção hepática.",
      "(C) Quimioembolização transarterial (TACE).",
      "(D) Radiofrequência percutânea.",
      "(E) Tratamento apenas com antivirais para hepatite C."
    ],
    "correctAnswer": 1,
    "explanation": "Nódulo de 2,8 cm com hipervascularização arterial e washout em cirrótico confirma carcinoma hepatocelular (LI-RADS 5), sem biópsia. Com Child-Pugh A, sem hipertensão portal significativa e nódulo único, a ressecção hepática é a melhor opção (BCLC 0/A).",
    "commentary": "Transplante (A): indicado quando a função hepática ou a hipertensão portal impedem a ressecção, dentro dos critérios de Milão.\n\nTACE (C): para doença multinodular intermediária (BCLC B).\n\nRadiofrequência (D): alternativa válida em nódulos até 2–3 cm, sobretudo quando a cirurgia não é possível; com boa reserva hepática, a banca preferiu a ressecção.\n\nApenas antivirais (E): tratam a hepatite C, mas não o tumor.",
    "reference": "BCLC 2022 / EASL Clinical Practice Guidelines: Management of hepatocellular carcinoma (2018)",
    "tags": [
      "cirurgia hepática",
      "carcinoma hepatocelular",
      "cirrose",
      "BCLC"
    ]
  },
  {
    "id": "hosbos2026-4",
    "topography": "3.3",
    "topic": "Colangite aguda",
    "module": "Cirurgia",
    "text": "Mulher de 42 anos, previamente hígida, procura pronto-socorro com dor intensa em hipocôndrio direito, febre (38,7 ºC) e icterícia progressiva. Ao exame: pressão arterial: 100 × 60 mmHg, FC: 110 bpm. Laboratório: leucocitose e bilirrubina total de 6 mg/dL. Ultrassonografia: vesícula com cálculos e dilatação de vias biliares intra e extra-hepáticas.\n\nQual é a conduta inicial mais apropriada nesse caso?",
    "options": [
      "(A) Colecistectomia laparoscópica de urgência.",
      "(B) Antibioticoterapia venosa e CPRE para descompressão biliar, seguida de colecistectomia.",
      "(C) Hidratação venosa, antibioticoterapia e analgesia potente com opioides.",
      "(D) Cirurgia aberta imediata para exploração da via biliar.",
      "(E) Radioterapia adjuvante."
    ],
    "correctAnswer": 1,
    "explanation": "Febre, dor em hipocôndrio direito e icterícia (tríade de Charcot), com hipotensão relativa e taquicardia, colelitíase e dilatação de vias biliares: colangite aguda por coledocolitíase. A conduta é antibiótico venoso e drenagem biliar por CPRE, seguida de colecistectomia após a resolução.",
    "commentary": "Colecistectomia de urgência (A): não resolve a obstrução do colédoco no paciente séptico.\n\nApenas suporte e analgesia (C): sem drenagem, a colangite progride para sepse.\n\nCirurgia aberta imediata (D): tem morbidade muito maior que a CPRE.\n\nRadioterapia (E): não tem papel.",
    "reference": "Tokyo Guidelines 2018 (TG18) — colangite aguda / ASGE Guideline on choledocholithiasis (2019)",
    "tags": [
      "cirurgia geral",
      "vias biliares",
      "colangite aguda",
      "CPRE"
    ]
  },
  {
    "id": "hosbos2026-5",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "Homem de 24 anos apresenta dor abdominal difusa há 24 horas, que migrou para fossa ilíaca direita. Relata febre baixa e anorexia. Ao exame: dor intensa à palpação profunda em FID, defesa muscular e sinal de Blumberg positivo. Leucócitos: 15.000/mm³. Ultrassonografia: apêndice não compressível, medindo 10 mm, com líquido periapendicular.\n\nQual é a conduta a ser seguida nesse caso?",
    "options": [
      "(A) Antibióticos venosos e observação clínica.",
      "(B) Apendicectomia laparoscópica.",
      "(C) Tratamento exclusivamente clínico com alta hospitalar precoce.",
      "(D) Colectomia direita.",
      "(E) Drenagem percutânea e antibiótico exclusivo."
    ],
    "correctAnswer": 1,
    "explanation": "Dor migratória para fossa ilíaca direita, febre, anorexia, Blumberg positivo, leucocitose e apêndice não compressível de 10 mm: apendicite aguda. O tratamento padrão é a apendicectomia, preferencialmente laparoscópica.",
    "commentary": "Antibiótico e observação (A): o tratamento não operatório é opção em casos selecionados, sem peritonite; aqui há sinais de irritação peritoneal.\n\nAlta precoce com tratamento clínico (C): inadequada para apendicite com peritonite localizada.\n\nColectomia direita (D): é cirurgia excessiva, reservada a tumores ou casos complicados específicos.\n\nDrenagem percutânea (E): é para abscesso apendicular, ausente.",
    "reference": "WSES Jerusalem Guidelines for diagnosis and treatment of acute appendicitis (2020)",
    "tags": [
      "cirurgia geral",
      "abdome agudo",
      "apendicite aguda"
    ]
  },
  {
    "id": "hosbos2026-6",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Um homem de 32 anos, vítima de colisão motociclística, chega ao pronto-socorro. Ele está consciente, pálido, sudorético, com PA: 90 × 60 mmHg, FC: 132 bpm, FR: 26 irpm e saturação periférica de O₂: 92% em ar ambiente. Durante a avaliação primária, não há sinais de exsanguinação, pneumotórax hipertensivo, tamponamento cardíaco ou suspeita de lesão da coluna cervical. Os acessos venosos periféricos calibrosos foram obtidos, e 1 L de solução cristaloide aquecida já foi administrado, sem resposta significativa.\n\nQual é a conduta mais adequada?",
    "options": [
      "(A) Administrar mais 2 L de solução cristaloide aquecida.",
      "(B) Colocar o paciente em posição de Trendelenburg.",
      "(C) Solicitar tomografia computadorizada de corpo inteiro.",
      "(D) Iniciar transfusão maciça com concentrado de hemácias.",
      "(E) Administrar vasopressor para estabilização hemodinâmica."
    ],
    "correctAnswer": 3,
    "explanation": "Trauma com choque hemorrágico (taquicardia > 120, hipotensão, palidez) que não respondeu a 1 L de cristaloide: o ATLS 10ª ed. limita o cristaloide a 1 L e recomenda iniciar logo hemocomponentes, com protocolo de transfusão maciça (hemácias, plasma e plaquetas em proporção balanceada), enquanto se busca e controla a fonte do sangramento.",
    "commentary": "Mais 2 L de cristaloide (A): agrava coagulopatia, hipotermia e acidose.\n\nTrendelenburg (B): não tem benefício comprovado e atrapalha a ventilação.\n\nTomografia de corpo inteiro (C): não se leva paciente instável à tomografia.\n\nVasopressor (E): no choque hipovolêmico, o tratamento é repor sangue e controlar o sangramento.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª ed.",
    "tags": [
      "trauma",
      "choque hemorrágico",
      "transfusão maciça",
      "ATLS"
    ]
  },
  {
    "id": "hosbos2026-7",
    "topography": "16",
    "topic": "Trauma torácico",
    "module": "Cirurgia",
    "text": "Homem, 27 anos, vítima de ferimento contuso em hemitórax direito. Apresenta-se consciente, dispneico, com murmúrio vesicular abolido à direita, jugulares planas, sem desvio de traqueia, saturação de O₂: 86% em ar ambiente, hipotensão arterial e taquicardia. Radiografia de tórax evidencia imagem radiopaca em hemitórax direito. Escala de coma de Glasgow = 15.\n\nQual é a conduta mais apropriada para obter melhora da ventilação do paciente?",
    "options": [
      "(A) Intubação orotraqueal imediata.",
      "(B) Pericardiocentese de urgência.",
      "(C) Inserção de dreno torácico em selo d’água.",
      "(D) Toracotomia de emergência.",
      "(E) Punção com agulha no 2º espaço intercostal, linha hemiclavicular."
    ],
    "correctAnswer": 2,
    "explanation": "Trauma torácico com murmúrio abolido, jugulares planas, sem desvio de traqueia, hipotensão e radiografia com opacidade no hemitórax: hemotórax. A conduta é a drenagem torácica em selo d'água (5º espaço intercostal, entre as linhas axilares anterior e média), que reexpande o pulmão e quantifica o sangramento.",
    "commentary": "Intubação imediata (A): o paciente está consciente e protege a via aérea; a hipoxemia melhora com a drenagem.\n\nPericardiocentese (B): tamponamento cursa com jugulares túrgidas e ausculta pulmonar normal.\n\nToracotomia de emergência (D): indicada se a drenagem inicial for ≥ 1.500 mL ou houver sangramento contínuo (≥ 200 mL/h).\n\nPunção no 2º espaço (E): é para pneumotórax hipertensivo, que teria hipertimpanismo, desvio de traqueia e jugulares túrgidas.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª ed.",
    "tags": [
      "trauma",
      "trauma torácico",
      "hemotórax",
      "drenagem torácica"
    ]
  },
  {
    "id": "hosbos2026-8",
    "topography": "16",
    "topic": "Trauma abdominal",
    "module": "Cirurgia",
    "text": "Homem de 40 anos sofre acidente automobilístico de alta energia. Chega ao pronto-socorro em instabilidade hemodinâmica, com dor abdominal difusa e sinais de irritação peritoneal ao exame físico. FAST mostra líquido livre em foco hepatorrenal e esplenorrenal.\n\nQual é a conduta mais indicada para essa situação?",
    "options": [
      "(A) Realizar reposição volêmica com soro cristaloide e hemocomponentes por meio de 2 acessos venosos calibrosos e indicar laparotomia exploradora imediata.",
      "(B) Indicar reposição volêmica com um acesso venoso, 2 L de solução cristaloide e solicitar laparoscopia diagnóstica.",
      "(C) Realizar tomografia computadorizada de abdome para elucidação do sítio de sangramento.",
      "(D) Aguardar estabilização hemodinâmica para realização de exames de imagem.",
      "(E) Iniciar reposição agressiva com cristaloides até a PA estar dentro da normalidade."
    ],
    "correctAnswer": 0,
    "explanation": "Trauma contuso com instabilidade hemodinâmica, peritonite e FAST positivo: indicação de laparotomia exploradora imediata, com reposição por dois acessos calibrosos usando cristaloide limitado e hemocomponentes precoces.",
    "commentary": "Um acesso e laparoscopia (B): paciente instável requer dois acessos e laparotomia; laparoscopia não é indicada na instabilidade.\n\nTomografia (C): proibida no paciente instável.\n\nAguardar estabilização (D): a estabilização só virá com o controle cirúrgico do sangramento.\n\nCristaloide até PA normal (E): reposição agressiva piora a coagulopatia; tolera-se hipotensão permissiva até o controle do sangramento.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª ed.",
    "tags": [
      "trauma",
      "trauma abdominal",
      "FAST",
      "laparotomia exploradora"
    ]
  },
  {
    "id": "hosbos2026-9",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Mulher de 25 anos, vítima de colisão automotiva frontal, apresenta rebaixamento do nível de consciência por trauma cranioencefálico grave (Escala de coma de Glasgow: 7), FR: 10 irpm e saturação de O₂: 82% em O₂ suplementar. Há suspeita de fratura de coluna cervical. Vias aéreas pérvias.\n\nNesse caso, qual é a conduta imediata correta?",
    "options": [
      "(A) Ventilação com máscara bolsa-válvula até melhora.",
      "(B) Administração de sedativo e observação.",
      "(C) Intubação nasotraqueal às cegas.",
      "(D) Traqueostomia de emergência.",
      "(E) Intubação orotraqueal com proteção cervical manual."
    ],
    "correctAnswer": 4,
    "explanation": "TCE grave (Glasgow 7), bradipneia e hipoxemia mesmo com O₂: indicação de via aérea definitiva. Com suspeita de lesão cervical, faz-se intubação orotraqueal em sequência rápida com estabilização manual da coluna em linha (retirando a parte anterior do colar).",
    "commentary": "Bolsa-valva-máscara até melhora (A): é ponte temporária; Glasgow ≤ 8 com hipoxemia exige via aérea definitiva.\n\nSedação e observação (B): pioraria a hipoventilação.\n\nIntubação nasotraqueal às cegas (C): contraindicada em apneia ou bradipneia e com suspeita de fratura de base de crânio.\n\nTraqueostomia de emergência (D): via aérea cirúrgica de urgência é a cricotireoidostomia, e só se a intubação falhar.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª ed.",
    "tags": [
      "trauma",
      "via aérea",
      "traumatismo cranioencefálico",
      "intubação orotraqueal"
    ]
  },
  {
    "id": "hosbos2026-10",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Homem de 36 anos sofreu ferimento por arma branca em zona II cervical, região ântero-lateral à esquerda. Apresenta instabilidade hemodinâmica por sangramento ativo, dispneia progressiva e enfisema subcutâneo cervical.\n\nAssinale a alternativa que contempla a abordagem correta para o paciente após avaliação inicial com estabelecimento de uma via aérea definitiva.",
    "options": [
      "(A) Solicitação de angiotomografia de pescoço.",
      "(B) Observação da evolução clínica com compressão local do ferimento.",
      "(C) Exploração cirúrgica da ferida cervical por cervicotomia.",
      "(D) Realização de toracotomia por se tratar de ferimento em transição cervicotorácica.",
      "(E) Realização de endoscopia digestiva alta para melhor avaliação da lesão esofágica."
    ],
    "correctAnswer": 2,
    "explanation": "Ferimento penetrante em zona II com sinais graves (sangramento ativo, instabilidade hemodinâmica, enfisema subcutâneo, dispneia): após garantir a via aérea, a conduta é a exploração cirúrgica imediata por cervicotomia.",
    "commentary": "Angiotomografia (A): reservada a pacientes estáveis, sem sinais graves.\n\nObservação com compressão (B): inadequada diante de sinais graves de lesão vascular e aerodigestiva.\n\nToracotomia (D): a lesão é em zona II, acessível pela cervicotomia; a zona I é que pode exigir acesso torácico.\n\nEndoscopia antes (E): exames complementares não devem atrasar a cirurgia no instável.",
    "reference": "ATLS 10ª ed. / WTA Algorithm: Penetrating neck trauma (2013)",
    "tags": [
      "trauma",
      "trauma cervical",
      "trauma penetrante",
      "cervicotomia"
    ]
  },
  {
    "id": "hosbos2026-11",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Sobre o uso de drenos na prática cirúrgica, assinale a alternativa correta.",
    "options": [
      "(A) Drenos de sucção contínua são preferidos em cavidades contaminadas.",
      "(B) A principal função dos drenos é reduzir a tensão das suturas.",
      "(C) Os drenos devem permanecer no local até completa cicatrização da ferida.",
      "(D) O dreno de Penrose é considerado um dreno aberto e funciona por capilaridade.",
      "(E) O uso de drenos dispensa o rigor da técnica asséptica."
    ],
    "correctAnswer": 3,
    "explanation": "O dreno de Penrose é um tubo de látex mole, laminar, classificado como dreno aberto e passivo: funciona por capilaridade e gravidade, sem sistema coletor fechado.",
    "commentary": "Sucção contínua em cavidades contaminadas (A): drenos de aspiração fecham-se com facilidade com material espesso; não são \"preferidos\" nessas cavidades.\n\nReduzir a tensão das suturas (B): a função do dreno é retirar coleções (sangue, pus, secreções) ou sinalizar complicações.\n\nPermanência até a cicatrização (C): o dreno deve ser retirado assim que deixar de ser útil, pois é porta de entrada de infecção.\n\nDispensa técnica asséptica (E): drenos exigem técnica asséptica rigorosa.",
    "reference": "Goffi — Técnica Cirúrgica / Sabiston — Tratado de Cirurgia",
    "tags": [
      "técnica cirúrgica",
      "drenos cirúrgicos",
      "dreno de Penrose"
    ]
  },
  {
    "id": "hosbos2026-12",
    "topography": "16",
    "module": "Cirurgia",
    "text": "Em relação às sondas utilizadas em cirurgia, é correto afirmar que",
    "options": [
      "(A) a sonda nasogástrica deve ser utilizada para alimentação enteral prolongada de modo definitivo.",
      "(B) sondas de Foley são frequentemente empregadas para drenagem vesical, possuindo balonete de fixação.",
      "(C) a sonda de Levine tem múltiplos orifícios laterais, sendo indicada para nutrição enteral contínua.",
      "(D) sondas de Malecot e Pezzer são indicadas para sondagem uretral.",
      "(E) o uso de sonda vesical elimina a necessidade de monitorização do débito urinário."
    ],
    "correctAnswer": 1,
    "explanation": "A sonda de Foley é a sonda vesical de demora: tem um balonete na ponta, inflado com água destilada, que a fixa na bexiga.",
    "commentary": "Nasogástrica para nutrição prolongada definitiva (A): para nutrição prolongada (> 4–6 semanas) indica-se gastrostomia ou jejunostomia.\n\nLevine para nutrição contínua (C): a sonda de Levine é usada para descompressão e drenagem gástrica; para nutrição se usam sondas finas (nasoenterais).\n\nMalecot e Pezzer uretrais (D): são sondas de ponta autofixável usadas em cistostomias, gastrostomias e drenagem de cavidades.\n\nDispensa monitorizar a diurese (E): a sonda vesical facilita justamente a medida do débito urinário.",
    "reference": "Goffi — Técnica Cirúrgica",
    "tags": [
      "técnica cirúrgica",
      "sondas",
      "sonda de Foley"
    ]
  },
  {
    "id": "hosbos2026-13",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Em relação aos fios de sutura e às agulhas cirúrgicas, assinale a alternativa correta.",
    "options": [
      "(A) Fios absorvíveis sintéticos, como o poliglactina, apresentam reação tecidual maior que os de catgut simples.",
      "(B) Fios não absorvíveis, como o nylon, mantêm a resistência indefinidamente.",
      "(C) Agulhas traumáticas (com olho) são preferidas em cirurgia devido à menor agressão tecidual.",
      "(D) As agulhas cilíndricas são indicadas em tecidos parenquimatosos e vasculares.",
      "(E) O fio de seda é absorvível e deve ser usado em suturas profundas permanentes."
    ],
    "correctAnswer": 3,
    "explanation": "Agulhas cilíndricas (de ponta redonda) afastam as fibras em vez de cortá-las, causando menos lesão; por isso são indicadas para tecidos delicados como vísceras, parênquimas, vasos e alças intestinais. As agulhas cortantes (triangulares) ficam para pele e tecidos resistentes.",
    "commentary": "Poliglactina com mais reação que o catgut (A): é o contrário; o catgut (de origem animal) provoca mais reação inflamatória que os sintéticos.\n\nNylon mantém resistência indefinidamente (B): o nylon perde parte da resistência ao longo dos anos por hidrólise; o polipropileno é o mais estável.\n\nAgulhas com olho menos traumáticas (C): as agulhas montadas (atraumáticas, com fio acoplado) causam menos lesão.\n\nSeda absorvível (E): a seda é considerada não absorvível, e não é indicada para suturas profundas permanentes por causar reação e perder resistência.",
    "reference": "Goffi — Técnica Cirúrgica",
    "tags": [
      "técnica cirúrgica",
      "fios de sutura",
      "agulhas cirúrgicas"
    ]
  },
  {
    "id": "hosbos2026-14",
    "topography": "16",
    "module": "Cirurgia",
    "text": "Assinale a alternativa correta sobre o instrumental cirúrgico.",
    "options": [
      "(A) Pinça de Allis é traumática e utilizada para apreensão de tecidos que não precisam ser preservados.",
      "(B) Pinças hemostáticas de Crile e Kelly diferenciam-se apenas pelo comprimento.",
      "(C) Tesouras de Mayo delicadas são indicadas para dissecção de tecidos finos.",
      "(D) A pinça de Backhaus é utilizada para hemostasia.",
      "(E) A pinça de Kocher é atraumática, sem dentes, usada em alças intestinais."
    ],
    "correctAnswer": 0,
    "explanation": "A pinça de Allis tem dentes finos na ponta e é traumática: serve para apreender e tracionar tecidos que serão ressecados ou que toleram trauma (aponeurose, peças).",
    "commentary": "Crile e Kelly só diferem no comprimento (B): diferem na extensão das ranhuras; na Crile ocupam toda a parte preensora, na Kelly só a porção distal.\n\nMayo para tecidos finos (C): a tesoura de Mayo é robusta, para tecidos resistentes; para tecidos delicados usa-se a de Metzenbaum.\n\nBackhaus para hemostasia (D): é a pinça de campo, que fixa os campos cirúrgicos.\n\nKocher atraumática sem dentes (E): a Kocher tem dente na ponta (dente de rato) e é traumática.",
    "reference": "Goffi — Técnica Cirúrgica",
    "tags": [
      "técnica cirúrgica",
      "instrumental cirúrgico"
    ]
  },
  {
    "id": "hosbos2026-15",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Sobre as técnicas de sutura, é correto afirmar que a sutura",
    "options": [
      "(A) em bolsa de tabaco é utilizada preferencialmente em anastomoses intestinais.",
      "(B) contínua tem como principal vantagem o ajuste independente de cada ponto.",
      "(C) em U é frequentemente empregada para hemostasia em áreas de grande fragilidade tecidual.",
      "(D) simples interrompida deve ser evitada em pele devido ao risco de isquemia marginal.",
      "(E) em Donatti é considerada estética e indicada em áreas expostas."
    ],
    "correctAnswer": 2,
    "explanation": "O ponto em U (em colchoeiro horizontal) distribui a tensão em maior área de tecido e é útil para hemostasia e aproximação em tecidos friáveis (fígado, baço, parede de vasos).",
    "commentary": "Bolsa de tabaco em anastomoses (A): usada para invaginar o coto apendicular, fixar sondas e fechar orifícios.\n\nContínua com ajuste independente de cada ponto (B): essa é a vantagem da sutura com pontos separados; a contínua é mais rápida e hemostática.\n\nSimples interrompida evitada em pele (D): é a sutura mais usada em pele.\n\nDonatti estética (E): o ponto de Donatti (colchoeiro vertical) dá boa eversão, mas deixa marcas e não é o mais estético; a intradérmica é a estética.",
    "reference": "Goffi — Técnica Cirúrgica",
    "tags": [
      "técnica cirúrgica",
      "suturas"
    ]
  },
  {
    "id": "hosbos2026-16",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "Sobre o abdome agudo, assinale a alternativa correta.",
    "options": [
      "(A) O abdome agudo perfurativo apresenta dor de início insidioso e geralmente melhora com o uso de analgésicos simples.",
      "(B) O abdome agudo vascular é a causa mais frequente de abdome agudo em pacientes jovens.",
      "(C) No abdome agudo obstrutivo, o diagnóstico definitivo depende, obrigatoriamente, de tomografia computadorizada.",
      "(D) O abdome agudo inflamatório não requer tratamento cirúrgico, sendo geralmente tratado clinicamente.",
      "(E) A presença de defesa muscular e dor à descompressão brusca são sinais clínicos sugestivos de peritonite."
    ],
    "correctAnswer": 4,
    "explanation": "Defesa muscular (involuntária) e dor à descompressão brusca (sinal de Blumberg) indicam irritação do peritônio parietal, isto é, peritonite.",
    "commentary": "Perfurativo com dor insidiosa (A): a dor do abdome perfurativo é súbita e intensa, e não melhora com analgésicos simples.\n\nVascular como causa mais comum em jovens (B): o abdome agudo vascular predomina em idosos com doença cardiovascular; em jovens predomina o inflamatório (apendicite).\n\nObstrutivo depende obrigatoriamente de TC (C): o diagnóstico é clínico e radiológico (radiografia); a TC ajuda a definir causa e complicações.\n\nInflamatório sem cirurgia (D): muitos casos (apendicite, colecistite) são cirúrgicos.",
    "reference": "Sabiston — Tratado de Cirurgia",
    "tags": [
      "cirurgia geral",
      "abdome agudo",
      "peritonite"
    ]
  },
  {
    "id": "hosbos2026-17",
    "topography": "3.1",
    "topic": "Hemorragia digestiva alta",
    "module": "Cirurgia",
    "text": "Em relação à hemorragia digestiva alta (HDA), assinale a alternativa correta.",
    "options": [
      "(A) A causa mais comum de HDA é hemorragia varicosa por cirrose alcoólica.",
      "(B) A endoscopia digestiva alta deve ser realizada idealmente nas primeiras 24 horas após estabilização do paciente.",
      "(C) O uso de inibidores da bomba de prótons (IBP) não influencia a taxa de ressangramento.",
      "(D) A classificação de Forrest aplica-se apenas a úlceras gástricas benignas.",
      "(E) A maioria dos casos de HDA requer intervenção cirúrgica de emergência."
    ],
    "correctAnswer": 1,
    "explanation": "Na hemorragia digestiva alta, após ressuscitação e estabilização, a endoscopia deve ser feita nas primeiras 24 horas: confirma a causa, estratifica o risco e permite terapia hemostática.",
    "commentary": "Varizes como causa mais comum (A): a causa mais comum é a úlcera péptica.\n\nIBP não influencia o ressangramento (C): o IBP em altas doses após a hemostasia endoscópica reduz o ressangramento.\n\nForrest só para úlceras gástricas benignas (D): a classificação de Forrest vale para úlceras pépticas gástricas e duodenais.\n\nMaioria cirúrgica (E): a maioria para espontaneamente ou é controlada por endoscopia; a cirurgia é exceção.",
    "reference": "ACG Clinical Guideline: Upper GI and Ulcer Bleeding (2021) / ESGE Guideline (2021)",
    "tags": [
      "gastroenterologia",
      "hemorragia digestiva alta",
      "endoscopia"
    ]
  },
  {
    "id": "hosbos2026-18",
    "topography": "3.1",
    "topic": "Hemorragia digestiva baixa",
    "module": "Cirurgia",
    "text": "Sobre a hemorragia digestiva baixa (HDB), assinale a alternativa correta.",
    "options": [
      "(A) Em até 25% dos pacientes com HDB, a fonte de sangramento é desconhecida.",
      "(B) A cintilografia com tecnécio (Tc99m – labeled RBC) é o método mais preciso, mas pouco sensível para localizar o sangramento.",
      "(C) A principal causa de HDB em adultos jovens das 2ª e 3ª décadas de vida é a doença diverticular do cólon.",
      "(D) A colonoscopia é preferencialmente realizada logo após a admissão do paciente para detecção precoce do sítio do sangramento.",
      "(E) O tratamento cirúrgico imediato é indicado em todos os casos de HDB com instabilidade hemodinâmica inicial."
    ],
    "correctAnswer": 0,
    "explanation": "Na hemorragia digestiva baixa, mesmo após investigação completa, a fonte do sangramento não é identificada numa parcela relevante dos pacientes (até cerca de 25%), muitas vezes porque o sangramento cessou.",
    "commentary": "Cintilografia mais precisa e pouco sensível (B): é o oposto; a cintilografia é muito sensível (detecta 0,1 mL/min), mas pouco precisa para localizar.\n\nDoença diverticular em jovens (C): em adultos jovens predominam doença inflamatória intestinal, doença anorretal e divertículo de Meckel; a diverticular é dos idosos.\n\nColonoscopia logo na admissão (D): é feita após o preparo do cólon, nas primeiras 24 horas, não imediatamente.\n\nCirurgia para todos com instabilidade inicial (E): a maioria estabiliza com ressuscitação; a cirurgia fica para sangramento persistente ou após falha das demais medidas.",
    "reference": "ACG Clinical Guideline: Management of Patients With Acute Lower Gastrointestinal Bleeding (2023)",
    "tags": [
      "coloproctologia",
      "hemorragia digestiva baixa"
    ]
  },
  {
    "id": "hosbos2026-19",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Cirurgia",
    "text": "Sobre as afecções cirúrgicas do pâncreas, assinale a alternativa correta.",
    "options": [
      "(A) A pancreatite aguda leve deve ser tratada cirurgicamente.",
      "(B) A necrosectomia pancreática está indicada precocemente, ainda na primeira semana da doença.",
      "(C) A pancreatite crônica está relacionada, mais frequentemente, a causas autoimunes e iatrogênicas.",
      "(D) O adenocarcinoma de pâncreas localizado na cauda é tratado, preferencialmente, com duodenopancreatectomia.",
      "(E) Pseudocistos com diâmetro menor que 6 cm são mais propensos a serem acompanhados sem intervenção."
    ],
    "correctAnswer": 4,
    "explanation": "Pseudocistos menores que 6 cm e assintomáticos tendem a regredir espontaneamente e são acompanhados sem intervenção. A drenagem (preferencialmente endoscópica) é indicada para pseudocistos sintomáticos, infectados ou que crescem.",
    "commentary": "Pancreatite leve cirúrgica (A): é tratada clinicamente (hidratação, analgesia, dieta precoce).\n\nNecrosectomia na primeira semana (B): deve ser adiada para após 4 semanas, quando a necrose está delimitada (walled-off).\n\nPancreatite crônica autoimune ou iatrogênica (C): a causa mais frequente é o etilismo.\n\nCauda tratada com duodenopancreatectomia (D): tumores de corpo e cauda são tratados com pancreatectomia corpocaudal (distal) com esplenectomia.",
    "reference": "ACG Guideline: Management of Acute Pancreatitis (2024) / Classificação de Atlanta revisada",
    "tags": [
      "cirurgia geral",
      "pâncreas",
      "pseudocisto pancreático"
    ]
  },
  {
    "id": "hosbos2026-20",
    "topography": "2.1",
    "topic": "Derrame pleural",
    "module": "Cirurgia",
    "text": "Sobre as afecções cirúrgicas do tórax, assinale a alternativa correta.",
    "options": [
      "(A) O derrame pleural, via de regra, deve ser drenado cirurgicamente.",
      "(B) O hemotórax maciço é definido pela drenagem de 1.000 mL de sangue em 24 horas.",
      "(C) O pneumotórax hipertensivo deve ser confirmado por radiografia antes da drenagem.",
      "(D) O empiema pleural em fase fibrinopurulenta pode necessitar de decorticação cirúrgica.",
      "(E) O tratamento do quilotórax é exclusivamente cirúrgico desde o início."
    ],
    "correctAnswer": 3,
    "explanation": "O empiema evolui em três fases: exsudativa, fibrinopurulenta e organizada. Na fase fibrinopurulenta formam-se loculações e a drenagem simples pode falhar; nesse caso indicam-se fibrinolíticos intrapleurais ou abordagem cirúrgica (videotoracoscopia com desbridamento e decorticação).",
    "commentary": "Todo derrame drenado (A): muitos derrames (transudatos, parapneumônicos simples) não precisam de drenagem.\n\nHemotórax maciço com 1.000 mL em 24 h (B): é definido por ≥ 1.500 mL na drenagem inicial ou > 200 mL/h por 2–4 horas.\n\nConfirmar pneumotórax hipertensivo por radiografia (C): o diagnóstico é clínico, e a descompressão não espera imagem.\n\nQuilotórax só cirúrgico (E): o tratamento inicial é conservador (drenagem, dieta com triglicerídeos de cadeia média ou jejum com nutrição parenteral, octreotide).",
    "reference": "BTS Guideline for pleural disease (2023) / ATLS 10ª ed.",
    "tags": [
      "cirurgia torácica",
      "empiema pleural",
      "derrame pleural"
    ]
  },
  {
    "id": "hosbos2026-21",
    "topography": "2.2",
    "topic": "Infarto agudo do miocárdio",
    "module": "Clínica Médica",
    "text": "Paciente do sexo masculino de 59 anos, portador de hipertensão arterial sistêmica, dislipidemia mista, com história de dor torácica opressiva há 70 minutos e com sudorese chega ao pronto atendimento de um hospital terciário e realiza o eletrocardiograma de repouso a seguir em menos de 10 minutos:\n\nA conduta indicada neste caso é",
    "options": [
      "(A) aguardar troponina para confirmar o diagnóstico.",
      "(B) iniciar heparina de baixo peso ou anticoagulante oral direto (NOAC) e transferir para trombólise.",
      "(C) administrar AAS mais inibidor P2Y12 e encaminhar para angioplastia primária.",
      "(D) administrar morfina, oxigênio, nitrato e AAS e observar resposta.",
      "(E) solicitar ecocardiograma com doppler colorido de urgência."
    ],
    "correctAnswer": 2,
    "explanation": "Dor torácica típica há 70 minutos e ECG com supradesnivelamento do segmento ST em parede anterior (V1–V4), com imagem em espelho: infarto com supra de ST. Em hospital terciário com hemodinâmica, a conduta é a dupla antiagregação (AAS + inibidor do P2Y12), anticoagulação e angioplastia primária, idealmente em até 90 minutos do primeiro contato.",
    "commentary": "Aguardar troponina (A): o diagnóstico de IAM com supra é eletrocardiográfico; esperar o marcador atrasa a reperfusão.\n\nHeparina ou NOAC e transferir para trombólise (B): NOAC não tem papel no IAM agudo, e o hospital já dispõe de angioplastia, estratégia preferida.\n\nMorfina, oxigênio, nitrato e AAS e observar (D): O₂ só se SatO₂ < 90%, e observar sem reperfundir é inaceitável.\n\nEcocardiograma de urgência (E): não deve atrasar a reperfusão.",
    "reference": "Diretriz da SBC sobre Tratamento do IAM com Supradesnivelamento do Segmento ST (2015) / ESC Guidelines for ACS (2023)",
    "tags": [
      "cardiologia",
      "infarto agudo do miocárdio",
      "IAM com supra de ST",
      "angioplastia primária",
      "eletrocardiograma"
    ],
    "image": "/images/hosbos2026-21.webp"
  },
  {
    "id": "hosbos2026-22",
    "topography": "2.1",
    "topic": "Asma",
    "module": "Clínica Médica",
    "text": "Paciente do sexo feminino de 34 anos, portadora de asma e com história de episódios recorrentes de tosse não produtiva e cansaço aos esforços, fazendo uso de SABA inalatório, com melhora após 4 – 5 puffs, relata história de contato com perfume novo, evoluindo imediatamente com episódio de sibilos, aumento da intensidade da dispneia, fala com frases curtas e, na SatO₂ domiciliar, apresentação de 91% em ar ambiente, frequência cardíaca de 112 bpm, pressão arterial de 138 × 88 mmHg e frequência respiratória de 22 irpm. Quando da sua chegada ao pronto atendimento, a conduta inicial deve ser",
    "options": [
      "(A) B2 de curta duração inalatório repetido e corticoide sistêmico precoce.",
      "(B) antibiótico empírico de amplo espectro.",
      "(C) somente xantina endovenosa.",
      "(D) betabloqueador para controlar taquicardia.",
      "(E) heliox de rotina."
    ],
    "correctAnswer": 0,
    "explanation": "Crise de asma moderada a grave (fala em frases curtas, SatO₂ 91%, taquicardia) desencadeada por irritante. O tratamento inicial é beta-2 agonista de curta ação inalatório repetido (a cada 20 minutos na primeira hora), O₂ para SatO₂ 93–95% e corticoide sistêmico precoce.",
    "commentary": "Antibiótico (B): não há sinais de infecção bacteriana.\n\nXantina isolada (C): aminofilina tem pouco benefício e muitos efeitos adversos; não é tratamento inicial.\n\nBetabloqueador (D): contraindicado na asma, pode precipitar broncoespasmo grave.\n\nHeliox de rotina (E): é recurso de exceção em casos refratários.",
    "reference": "GINA 2024 / Recomendações da SBPT para o manejo da asma (2020)",
    "tags": [
      "pneumologia",
      "asma",
      "crise asmática",
      "emergência"
    ]
  },
  {
    "id": "hosbos2026-23",
    "topography": "2.1",
    "topic": "SDRA",
    "module": "Clínica Médica",
    "text": "Em relação às estratégias de ventilação mecânica no paciente com síndrome do desconforto respiratório agudo (SDRA), é correto afirmar que",
    "options": [
      "(A) o volume corrente deve ser ajustado para 6 a 8 mL/kg de peso real.",
      "(B) a estratégia de ventilação protetora objetiva limitar a pressão de platô a < 30 cmH₂O.",
      "(C) a hipercapnia permissiva pode ser tolerada desde que o pH arterial se mantenha acima de 7,4.",
      "(D) a posição prona deve ser evitada, pois aumenta o risco de mortalidade nos pacientes com SDRA grave.",
      "(E) a utilização de níveis elevados de PEEP deve sempre ser evitada, independentemente da gravidade da hipoxemia."
    ],
    "correctAnswer": 1,
    "explanation": "A ventilação protetora na SDRA usa volume corrente de 4–8 mL/kg de peso predito, pressão de platô < 30 cmH₂O e driving pressure < 15 cmH₂O, com PEEP ajustada à gravidade.",
    "commentary": "Peso real (A): o volume corrente é calculado pelo peso predito (altura e sexo), não pelo peso real.\n\nHipercapnia com pH > 7,4 (C): a hipercapnia permissiva tolera pH até cerca de 7,20–7,25.\n\nProna aumenta a mortalidade (D): a posição prona por pelo menos 16 horas reduz a mortalidade na SDRA moderada a grave (PaO₂/FiO₂ < 150).\n\nEvitar PEEP alta sempre (E): PEEP mais alta é recomendada na SDRA moderada a grave.",
    "reference": "ATS/ESICM/SCCM Clinical Practice Guideline: Mechanical Ventilation in ARDS (2017, atualização 2024) / Diretrizes Brasileiras de Ventilação Mecânica",
    "tags": [
      "medicina intensiva",
      "SDRA",
      "ventilação mecânica",
      "ventilação protetora"
    ]
  },
  {
    "id": "hosbos2026-24",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Clínica Médica",
    "text": "Paciente de 48 anos, portadora de diabetes mellitus tipo 2 há 5 anos, obesa (IMC 34 kg/m²), em uso de metformina 2 g/dia e semaglutida há 3 meses, apresenta dor epigástrica súbita irradiada para dorso, acompanhada de náuseas e vômitos há 12 horas. Refere etilismo ocasional. Ao exame físico, apresenta PA: 104 × 70 mmHg, FC: 118 bpm, T: 38,2 ºC, abdome com dor epigástrica, defesa moderada, sem icterícia. Exames complementares apresentam amilase sérica 1.200 U/L, lipase 1.850 U/L e tomografia de abdome com contraste: pancreatite intersticial sem necrose.\n\nQual é a conduta inicial a partir de agora?",
    "options": [
      "(A) Suspender semaglutida, hidratação vigorosa com cristaloides, analgesia, jejum e monitorização.",
      "(B) Manter semaglutida e metformina, iniciar antibiótico empírico profilático e nutrição parenteral precoce.",
      "(C) Iniciar empaglifozina, iniciar dieta líquida imediatamente e analgesia leve.",
      "(D) Solicitar CPRE de urgência para excluir obstrução biliar residual.",
      "(E) Indicar colecistectomia durante a internação."
    ],
    "correctAnswer": 0,
    "explanation": "Pancreatite aguda (dor em faixa, lipase > 3 vezes o normal) em uso de semaglutida, possível fator associado. A conduta inicial é suspender o agonista de GLP-1, hidratação com cristaloide (de forma criteriosa, guiada por metas), analgesia e monitorização.\n\nA expressão \"hidratação vigorosa\" foi a usada pela banca; as diretrizes atuais preferem reposição moderada, que reduz a sobrecarga hídrica.",
    "commentary": "Manter semaglutida, antibiótico profilático e parenteral precoce (B): antibiótico profilático não é indicado, e a via enteral é preferida à parenteral.\n\nEmpagliflozina e dieta imediata (C): iSGLT2 aumenta o risco de cetoacidose em paciente com vômitos e em jejum.\n\nCPRE de urgência (D): só se houver colangite ou obstrução biliar persistente.\n\nColecistectomia (E): indicada na pancreatite biliar; nada sugere litíase.",
    "reference": "ACG Guideline: Management of Acute Pancreatitis (2024) / WATERFALL trial (NEJM 2022)",
    "tags": [
      "gastroenterologia",
      "pancreatite aguda",
      "agonistas de GLP-1",
      "semaglutida"
    ]
  },
  {
    "id": "hosbos2026-25",
    "topography": "2.2",
    "topic": "Dislipidemia",
    "module": "Clínica Médica",
    "text": "Sobre a lipoproteína(a), assinale a alternativa correta.",
    "options": [
      "(A) A dosagem de Lp(a) deve ser realizada apenas em pacientes com infarto agudo do miocárdio.",
      "(B) Valores elevados de Lp(a) não têm associação com risco cardiovascular.",
      "(C) A Lp(a) é determinada geneticamente e não sofre redução significativa com estatinas.",
      "(D) O tratamento de primeira escolha para redução da Lp(a) é o uso de fibratos.",
      "(E) A Lp(a) elevada só tem impacto em pacientes com LDL-colesterol normal."
    ],
    "correctAnswer": 2,
    "explanation": "A lipoproteína(a) tem concentração determinada geneticamente (gene LPA), pouco varia ao longo da vida e não é reduzida de forma significativa pelas estatinas (pode até subir). Valores elevados são fator de risco independente para doença aterosclerótica e estenose aórtica; recomenda-se dosá-la ao menos uma vez na vida.",
    "commentary": "Dosar só após infarto (A): as diretrizes recomendam dosar ao menos uma vez em adultos para estratificar o risco.\n\nSem associação com risco (B): Lp(a) elevada é fator de risco causal e independente.\n\nFibratos como primeira escolha (D): não reduzem a Lp(a) de forma relevante; terapias específicas estão em estudo.\n\nImpacto só com LDL normal (E): o risco existe com qualquer nível de LDL.",
    "reference": "Atualização da Diretriz Brasileira de Dislipidemias e Prevenção da Aterosclerose (SBC, 2025) / EAS Consensus Statement on Lp(a) (2022)",
    "tags": [
      "cardiologia",
      "dislipidemia",
      "lipoproteína(a)"
    ]
  },
  {
    "id": "hosbos2026-26",
    "topography": "9",
    "topic": "Anemia ferropriva",
    "module": "Clínica Médica",
    "text": "Assinale a alternativa que descreve corretamente a fisiopatologia da anemia ferropriva.",
    "options": [
      "(A) Deficiência de ferro leva à anemia macrocítica megaloblástica.",
      "(B) Saturação de transferrina está elevada.",
      "(C) Ferritina sérica está reduzida.",
      "(D) Ferro sérico elevado e capacidade de ligação diminuída.",
      "(E) A medula óssea apresenta hiperplasia eritroide com estoques de ferro aumentados."
    ],
    "correctAnswer": 2,
    "explanation": "Na anemia ferropriva, os estoques de ferro se esgotam primeiro: a ferritina sérica baixa é o marcador mais específico. Seguem ferro sérico baixo, capacidade total de ligação do ferro (transferrina) elevada e saturação de transferrina reduzida, com anemia microcítica e hipocrômica.",
    "commentary": "Anemia macrocítica megaloblástica (A): a ferropriva é microcítica; megaloblástica é de B12 ou folato.\n\nSaturação de transferrina elevada (B): está reduzida (< 20%).\n\nFerro alto e capacidade de ligação baixa (D): o padrão é o inverso.\n\nEstoques de ferro aumentados na medula (E): os estoques estão ausentes.",
    "reference": "Zago — Tratado de Hematologia / ABHH",
    "tags": [
      "hematologia",
      "anemia ferropriva",
      "ferritina"
    ]
  },
  {
    "id": "hosbos2026-27",
    "topography": "2.1",
    "topic": "Embolia pulmonar",
    "module": "Clínica Médica",
    "text": "Paciente do sexo masculino de 56 anos, no terceiro dia do pós-artroplastia total de quadril esquerdo, tem como antecedentes nefropatia diabética, diabetes mellitus e hipertensão arterial e faz uso das medicações insulina NPH/regular, losartana 50 mg/dia, atorvastatina 40 mg/dia, enoxaparina 40 mg SC/dia (profilaxia). Durante a internação, apresenta queixa de dispneia súbita e dor torácica pleurítica há 8 horas. Ao exame físico, apresenta PA: 128 × 72 mmHg, FC: 108 bpm, FR: 22 irpm, SpO₂ 95% AA, turgência jugular ausente, ausculta pulmonar limpa, MMII com edema 2+/4 E, sinal de Homans positivo E. Exames complementares: Eletrocardiograma de repouso com taquicardia sinusal. Troponina 0,09 ng/mL (VN < 0,03), BNP 480 pg/mL. Ecocardiograma à beira-leito: VD dilatado, hipocinesia de parede livre. Angiotomografia de artérias pulmonares com presença de trombos septais inferiores.\n\nDiante do quadro atual, a conduta é",
    "options": [
      "(A) anticoagulação plena com heparina de baixo peso molecular, monitorização clínica com transferência para unidade de terapia intensiva.",
      "(B) trombólise sistêmica com alteplase 100 mg IV imediatamente.",
      "(C) trombólise dirigida por cateter de rotina.",
      "(D) filtro de veia cava inferior isolado.",
      "(E) ambulatorial com início de anticoagulante oral direto (DOAC) e reavaliação em 96 horas."
    ],
    "correctAnswer": 0,
    "explanation": "TEP confirmado com paciente normotenso, mas com disfunção de VD ao ecocardiograma e troponina e BNP elevados: TEP de risco intermediário-alto (ESC). A conduta é anticoagulação plena (heparina de baixo peso molecular ou não fracionada) e monitorização em UTI, reservando a trombólise de resgate para descompensação hemodinâmica.",
    "commentary": "Trombólise sistêmica imediata (B): no risco intermediário-alto, o risco de sangramento supera o benefício; reservada a deterioração (e o pós-operatório de artroplastia recente aumenta o risco de sangramento).\n\nTrombólise por cateter de rotina (C): opção apenas em casos selecionados, não de rotina.\n\nFiltro de cava isolado (D): só quando a anticoagulação é contraindicada.\n\nTratamento ambulatorial (E): contraindicado com disfunção de VD e biomarcadores elevados (não é baixo risco).",
    "reference": "ESC Guidelines for the diagnosis and management of acute pulmonary embolism (2019)",
    "tags": [
      "pneumologia",
      "tromboembolismo pulmonar",
      "estratificação de risco",
      "anticoagulação"
    ]
  },
  {
    "id": "hosbos2026-28",
    "topography": "2.2",
    "topic": "Arritmias",
    "module": "Clínica Médica",
    "text": "Assinale a alternativa correta sobre a conduta inicial no manejo da taquicardia ventricular (TV) sustentada monomórfica em paciente estável hemodinamicamente.",
    "options": [
      "(A) A cardioversão elétrica sincronizada deve ser sempre indicada para evitar instabilização.",
      "(B) Lidocaína SC é o tratamento de primeira escolha em todos os casos.",
      "(C) Amiodarona EV pode ser utilizada como opção de estabilização inicial.",
      "(D) Adenosina é eficaz no controle da TV sustentada instável.",
      "(E) Betabloqueador IV é o fármaco de primeira linha."
    ],
    "correctAnswer": 2,
    "explanation": "Na taquicardia ventricular monomórfica sustentada com estabilidade hemodinâmica, pode-se tentar a reversão farmacológica com antiarrítmico endovenoso, sendo a amiodarona a opção mais usada (procainamida é alternativa). A cardioversão elétrica sincronizada fica para instabilidade ou falha do fármaco.",
    "commentary": "Cardioversão sempre (A): é a conduta na instabilidade; no estável é opção, não obrigação.\n\nLidocaína subcutânea (B): a via seria endovenosa, e a lidocaína não é primeira escolha em todos os casos.\n\nAdenosina na TV instável (D): a TV instável é tratada com cardioversão; adenosina não reverte TV.\n\nBetabloqueador IV como primeira linha (E): não é o tratamento de reversão da TV sustentada.",
    "reference": "Diretriz da SBC de RCP e Cuidados Cardiovasculares de Emergência (2019) / AHA ACLS (2020)",
    "tags": [
      "cardiologia",
      "arritmias",
      "taquicardia ventricular",
      "amiodarona"
    ]
  },
  {
    "id": "hosbos2026-29",
    "topography": "1.1",
    "topic": "Cefaleias",
    "module": "Clínica Médica",
    "text": "Paciente do sexo feminino de 28 anos procura atendimento por crises recorrentes de cefaleia há 2 anos. Refere dor unilateral, pulsátil, de forte intensidade, acompanhada de náuseas, fotofobia e fonofobia. As crises duram entre 12 e 24 horas e ocorrem 4 a 5 vezes por mês, impactando suas atividades laborais. Ela relata que analgésicos simples e anti-inflamatórios aliviam parcialmente os sintomas, mas não previnem a recorrência. O exame neurológico está normal.\n\nConsiderando o caso descrito, assinale a alternativa correta.",
    "options": [
      "(A) A cefaleia descrita corresponde a uma cefaleia tensional, caracterizada por dor bilateral em peso ou aperto.",
      "(B) O tratamento de escolha para prevenir crises é o uso diário de triptanos.",
      "(C) O tratamento profilático pode incluir betabloqueadores, antidepressivos tricíclicos ou anticonvulsivantes.",
      "(D) O exame neurológico geralmente é alterado durante as crises de enxaqueca.",
      "(E) O uso de anti-inflamatórios não é recomendado para tratamento das crises agudas de enxaqueca."
    ],
    "correctAnswer": 2,
    "explanation": "Cefaleia unilateral, pulsátil, intensa, com náuseas, fotofobia e fonofobia, durando 12–24 horas: enxaqueca sem aura. Com 4 a 5 crises por mês e impacto funcional, há indicação de profilaxia: betabloqueadores (propranolol), antidepressivos tricíclicos (amitriptilina), anticonvulsivantes (topiramato, valproato), flunarizina, além de anticorpos anti-CGRP.",
    "commentary": "Cefaleia tensional (A): é bilateral, em pressão ou aperto, leve a moderada, sem náuseas.\n\nTriptanos diários para prevenção (B): os triptanos tratam a crise; uso frequente causa cefaleia por uso excessivo de medicação.\n\nExame neurológico alterado (D): na enxaqueca o exame é normal; alteração sugere causa secundária.\n\nAINE não recomendado (E): AINE são primeira linha nas crises leves a moderadas.",
    "reference": "Consenso da Sociedade Brasileira de Cefaleia para tratamento profilático da migrânea (2022) / ICHD-3",
    "tags": [
      "neurologia",
      "cefaleia",
      "enxaqueca",
      "profilaxia"
    ]
  },
  {
    "id": "hosbos2026-30",
    "topography": "6.2",
    "topic": "Pé diabético",
    "module": "Clínica Médica",
    "text": "Paciente de 64 anos, portador de diabetes mellitus tipo 2 há 20 anos, hipertensão arterial e neuropatia periférica grave, apresenta úlcera plantar no hálux direito há 3 semanas, com aumento da secreção purulenta e odor fétido. Ao exame físico do pé direito, apresenta úlcera de 2,5 cm, fundo necrótico, bordas irregulares, eritema e calor perilesional, drenagem purulenta abundante, pulsos pediosos palpáveis. Exames complementares: glicemia capilar: 238 mg/dL, HbA1c: 9,2%. Radiografia do pé com suspeita de erosão da falange distal.\n\nA intervenção terapêutica neste caso é",
    "options": [
      "(A) internar, iniciar antibiótico endovenoso de amplo espectro e solicitar ressonância magnética para avaliação de osteomielite.",
      "(B) tratar ambulatorialmente com antibiótico oral e apenas curativo local.",
      "(C) internar e solicitar angiografia para revascularização urgente.",
      "(D) indicar amputação imediata do hálux na sala de emergência.",
      "(E) otimizar o controle glicêmico sem antibiótico."
    ],
    "correctAnswer": 0,
    "explanation": "Pé diabético com úlcera infectada, secreção purulenta, eritema e calor perilesional, fundo necrótico e suspeita radiológica de osteomielite (erosão da falange). Infecção moderada a grave com provável osteomielite: internar, antibiótico endovenoso de amplo espectro e ressonância magnética (exame de melhor acurácia para osteomielite), além de controle glicêmico e desbridamento.",
    "commentary": "Tratamento ambulatorial com antibiótico oral (B): inadequado para infecção extensa com suspeita de osteomielite.\n\nAngiografia para revascularização urgente (C): os pulsos pediosos são palpáveis; não há isquemia que exija revascularização.\n\nAmputação imediata (D): não há gangrena extensa ou sepse que imponham amputação de emergência.\n\nSem antibiótico (E): infecção clínica exige antibiótico.",
    "reference": "IWGDF/IDSA Guidelines on the diagnosis and treatment of diabetes-related foot infections (2023)",
    "tags": [
      "endocrinologia",
      "pé diabético",
      "osteomielite",
      "infecção de partes moles"
    ]
  },
  {
    "id": "hosbos2026-31",
    "topography": "2.1",
    "module": "Clínica Médica",
    "text": "Em relação à prova de função pulmonar completa, assinale a alternativa correta.",
    "options": [
      "(A) A relação VEF₁/CVF < 0,70 pós-broncodilatador indica padrão obstrutivo.",
      "(B) O diagnóstico de restrição é feito apenas pela redução da relação VEF₁/CVF.",
      "(C) A prova broncodilatadora é considerada positiva quando há aumento do VEF₁ ≥ 5%.",
      "(D) A diminuição isolada da DLCO indica padrão obstrutivo.",
      "(E) A hiperresponsividade brônquica é confirmada pela ausência de reversibilidade após broncodilatador."
    ],
    "correctAnswer": 0,
    "explanation": "Na espirometria, a relação VEF₁/CVF < 0,70 após broncodilatador define obstrução (critério do GOLD; idealmente abaixo do limite inferior da normalidade).",
    "commentary": "Restrição pela relação VEF₁/CVF reduzida (B): na restrição a relação é normal ou alta; o diagnóstico é confirmado pela capacidade pulmonar total reduzida.\n\nProva broncodilatadora positiva com 5% (C): exige aumento de ≥ 12% e ≥ 200 mL (ou > 10% do previsto pelos critérios mais recentes).\n\nDLCO isoladamente reduzida indica obstrução (D): sugere doença vascular pulmonar ou intersticial inicial, não obstrução.\n\nHiper-responsividade pela ausência de reversibilidade (E): a hiper-responsividade é demonstrada pelo teste de broncoprovocação.",
    "reference": "ATS/ERS — Interpretive strategies for routine lung function tests (2022) / Diretrizes da SBPT para testes de função pulmonar",
    "tags": [
      "pneumologia",
      "espirometria",
      "prova de função pulmonar"
    ]
  },
  {
    "id": "hosbos2026-32",
    "topography": "3.2",
    "topic": "Peritonite bacteriana espontânea",
    "module": "Clínica Médica",
    "text": "Paciente etilista ativo, com cirrose alcoólica e ascite refratária, em acompanhamento ambulatorial, com uso de espironolactona 100 mg/d, furosemida 40 mg/d e propranolol, chega ao pronto atendimento por dor abdominal, febre de 38,2 ºC e confusão leve. Realizada a paracentese diagnóstica com aspecto turvo, contagem de polimorfonucleares de 320/mm³, proteínas: 1,0 g/dL; cultura pendente. Diante do quadro atual, a indicação terapêutica é",
    "options": [
      "(A) suspender diuréticos e administrar albumina.",
      "(B) piperacilina-tazobactam oral e retirada de diuréticos apenas.",
      "(C) realização de shunt portossistêmico intra-hepático transjugular (TIPS) de urgência.",
      "(D) ceftriaxona endovenosa e albumina endovenosa.",
      "(E) terlipressina sistêmica."
    ],
    "correctAnswer": 3,
    "explanation": "Cirrótico com ascite, febre, dor abdominal e confusão, com polimorfonucleares ≥ 250/mm³ no líquido ascítico: peritonite bacteriana espontânea. O tratamento é cefalosporina de terceira geração endovenosa (ceftriaxona ou cefotaxima) e albumina (1,5 g/kg no 1º dia e 1 g/kg no 3º dia), que reduz síndrome hepatorrenal e mortalidade.",
    "commentary": "Apenas suspender diuréticos e albumina (A): falta o antibiótico.\n\nPiperacilina-tazobactam oral (B): não existe formulação oral, e falta a albumina.\n\nTIPS de urgência (C): não é tratamento de infecção.\n\nTerlipressina (E): indicada na síndrome hepatorrenal ou no sangramento varicoso, não no quadro descrito.",
    "reference": "EASL Clinical Practice Guidelines for decompensated cirrhosis (2018) / Consenso da Sociedade Brasileira de Hepatologia",
    "tags": [
      "hepatologia",
      "cirrose",
      "peritonite bacteriana espontânea",
      "albumina"
    ]
  },
  {
    "id": "hosbos2026-33",
    "topography": "1.2",
    "topic": "Catarata",
    "module": "Clínica Médica",
    "text": "Sobre a catarata, assinale a alternativa correta.",
    "options": [
      "(A) É a principal causa reversível de cegueira no mundo.",
      "(B) Não há fatores de risco identificados.",
      "(C) O tratamento medicamentoso com colírios antioxidantes é eficaz em retardar sua progressão.",
      "(D) A cirurgia está indicada em casos de risco de complicações, mas não para melhora da acuidade visual.",
      "(E) A cirurgia de catarata não pode ser realizada em pacientes diabéticos."
    ],
    "correctAnswer": 0,
    "explanation": "A catarata é a principal causa de cegueira reversível no mundo, e a cirurgia (facoemulsificação com implante de lente intraocular) restaura a visão.",
    "commentary": "Sem fatores de risco (B): idade, diabetes, tabagismo, uso de corticoide, radiação ultravioleta e trauma são fatores conhecidos.\n\nColírios antioxidantes eficazes (C): não há tratamento clínico que retarde ou reverta a catarata.\n\nCirurgia não indicada para melhora da visão (D): a principal indicação é justamente a melhora da acuidade visual com impacto funcional.\n\nContraindicada em diabéticos (E): diabéticos podem e frequentemente precisam operar, com cuidado com a retinopatia.",
    "reference": "Kanski — Oftalmologia Clínica / Conselho Brasileiro de Oftalmologia",
    "tags": [
      "oftalmologia",
      "catarata",
      "cegueira"
    ]
  },
  {
    "id": "hosbos2026-34",
    "topography": "2.1",
    "topic": "Derrame pleural",
    "module": "Clínica Médica",
    "text": "Sobre a diferenciação entre transudato e exsudato pleural, de acordo com os critérios de Light, assinale a alternativa correta.",
    "options": [
      "(A) Exsudato é caracterizado por proteína pleural/sérica < 0,5.",
      "(B) Exsudato é caracterizado por LDH pleural/sérico > 0,6 ou LDH pleural > 2/3 do limite superior sérico.",
      "(C) Transudato é caracterizado por pH pleural < 7,2.",
      "(D) Exsudato é caracterizado apenas pela presença de células inflamatórias no líquido.",
      "(E) Transudato ocorre principalmente em pneumonia bacteriana."
    ],
    "correctAnswer": 1,
    "explanation": "Pelos critérios de Light, o derrame é exsudato quando há pelo menos um dos seguintes: proteína pleural/sérica > 0,5; LDH pleural/sérica > 0,6; LDH pleural > 2/3 do limite superior da LDH sérica.",
    "commentary": "Proteína pleural/sérica < 0,5 (A): é critério de transudato; o exsudato tem razão > 0,5.\n\npH < 7,2 como transudato (C): pH baixo sugere derrame parapneumônico complicado ou empiema, que é exsudato.\n\nApenas células inflamatórias (D): a classificação usa proteína e LDH, não só a celularidade.\n\nTransudato em pneumonia (E): derrame parapneumônico é exsudato; transudatos ocorrem em insuficiência cardíaca, cirrose e síndrome nefrótica.",
    "reference": "Light RW. Pleural effusions. N Engl J Med 2002 / BTS Pleural Disease Guideline (2023)",
    "tags": [
      "pneumologia",
      "derrame pleural",
      "critérios de Light"
    ]
  },
  {
    "id": "hosbos2026-35",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "Paciente jovem, de 27 anos, previamente hígido, apresenta dor abdominal há 36 horas, iniciada em região periumbilical e migrada para fossa ilíaca direita, e refere febre baixa e anorexia. Ao exame físico: PA: 118 × 72 mmHg, FC: 104 bpm, T: 38,4 ºC, abdome: dor intensa em fossa ilíaca direita, defesa involuntária, sinal de Blumberg positivo, ruídos hipoativos. Exames complementares com hemograma: leucócitos 15.200/mm³ (neutrófilos 85%) e tomografia computadorizada de abdome: apêndice 12 mm, paredes espessadas, presença de líquido livre pericecal, sem abscesso.\n\nA conduta inicial deve ser",
    "options": [
      "(A) antibioticoterapia venosa isolada por 7 dias.",
      "(B) laparotomia exploradora apenas se houver perfuração.",
      "(C) videolaparoscopia para apendicectomia com antibiótico profilático.",
      "(D) observação clínica por 24 horas com analgésico e dieta zero.",
      "(E) drenagem percutânea guiada por imagem."
    ],
    "correctAnswer": 2,
    "explanation": "Apendicite aguda com sinais de peritonite localizada e tomografia mostrando apêndice de 12 mm, espessado, com líquido pericecal e sem abscesso: o tratamento é a apendicectomia, preferencialmente por videolaparoscopia, com antibiótico.",
    "commentary": "Antibiótico isolado por 7 dias (A): o tratamento não operatório é opção em casos selecionados de apendicite não complicada sem peritonite.\n\nLaparotomia só se perfuração (B): a indicação cirúrgica não depende de perfuração, e a via preferida é laparoscópica.\n\nObservação por 24 horas (D): o diagnóstico já está estabelecido; atrasar aumenta o risco de perfuração.\n\nDrenagem percutânea (E): reservada ao abscesso apendicular.",
    "reference": "WSES Jerusalem Guidelines for diagnosis and treatment of acute appendicitis (2020)",
    "tags": [
      "cirurgia geral",
      "abdome agudo",
      "apendicite aguda",
      "videolaparoscopia"
    ]
  },
  {
    "id": "hosbos2026-36",
    "topography": "10",
    "topic": "HIV/AIDS",
    "module": "Clínica Médica",
    "text": "Paciente de 23 anos, estudante de medicina, sofreu acidente perfurocortante com agulha usada em paciente com HIV internado na enfermaria. Imediatamente, lavou com água corrente e procurou atendimento em menos de 2 horas. Paciente-fonte está em avaliação, sem resultados disponíveis. Estudante é saudável, não gestante, vacinação em dia.\n\nA conduta inicial correta é",
    "options": [
      "(A) aguardar o resultado do teste rápido do paciente-fonte para decidir sobre profilaxia.",
      "(B) iniciar imediatamente profilaxia com tenofovir + lamivudina + dolutegravir por 28 dias, independentemente do resultado do paciente-fonte.",
      "(C) iniciar zidovudina + lamivudina por 28 dias como profilaxia inicial.",
      "(D) não realizar profilaxia em acidentes perfurocortantes, mesmo que o paciente-fonte seja positivo.",
      "(E) utilizar imunoglobulina anti-HIV como medida de profilaxia pós-exposição."
    ],
    "correctAnswer": 1,
    "explanation": "Exposição percutânea com agulha usada em paciente com HIV conhecido, atendida em menos de 2 horas: indicação de profilaxia pós-exposição imediata (ideal nas primeiras 2 horas, até 72 horas), com tenofovir + lamivudina + dolutegravir por 28 dias. Não se espera o teste da fonte quando ela é sabidamente HIV positiva.",
    "commentary": "Aguardar teste rápido da fonte (A): a fonte já tem HIV, e atrasar reduz a eficácia da PEP.\n\nZidovudina + lamivudina (C): esquema antigo; o atual usa TDF + 3TC + DTG.\n\nNão fazer profilaxia (D): acidente perfurocortante com material de paciente com HIV é a situação clássica de indicação.\n\nImunoglobulina anti-HIV (E): não existe como profilaxia.",
    "reference": "Ministério da Saúde — PCDT para Profilaxia Pós-Exposição (PEP) de Risco à Infecção pelo HIV, IST e Hepatites Virais (2024)",
    "tags": [
      "infectologia",
      "HIV",
      "profilaxia pós-exposição",
      "acidente com material biológico"
    ]
  },
  {
    "id": "hosbos2026-37",
    "topography": "15",
    "topic": "Imunização",
    "module": "Clínica Médica",
    "text": "Paciente de 61 anos do sexo feminino apresenta antecedente de diabetes mellitus controlado, sem imunossupressão ou uso de corticoides, nunca teve episódio de herpes zoster, chega à consulta de rotina perguntando sobre vacinas. Está com esquema atualizado para influenza, pneumococo e covid-19.\n\nAssinale a alternativa que apresenta a recomendação atual para este caso.",
    "options": [
      "(A) Não há indicação de vacinação; apenas em maiores de 70 anos.",
      "(B) Indicar vacina contra zoster recombinante em 2 doses, com intervalo de 2 a 6 meses.",
      "(C) Indicar vacina contra zoster de vírus vivo atenuado, dose única.",
      "(D) Indicar vacina contra zoster apenas em imunossuprimidos.",
      "(E) Não indicar vacinação, pois a paciente nunca teve herpes zoster."
    ],
    "correctAnswer": 1,
    "explanation": "A vacina recombinante contra herpes-zóster (adjuvada, Shingrix) é recomendada para adultos a partir de 50 anos, independentemente de episódio prévio de zóster, em 2 doses com intervalo de 2 a 6 meses. Também está indicada para imunossuprimidos a partir de 18 anos.",
    "commentary": "Só acima de 70 anos (A): a recomendação começa aos 50 anos.\n\nVacina de vírus vivo atenuado em dose única (C): menos eficaz e descontinuada em muitos países; a recombinante é a preferida.\n\nSó em imunossuprimidos (D): a indicação vale para todos acima de 50 anos.\n\nNão vacinar quem nunca teve zóster (E): a vacina previne justamente o primeiro episódio; quem teve varicela tem o vírus latente.",
    "reference": "SBIm — Calendário de vacinação do adulto (2025) / CDC ACIP Recommendations: Recombinant Zoster Vaccine",
    "tags": [
      "imunização",
      "herpes-zóster",
      "vacina recombinante",
      "vacinação do adulto"
    ]
  },
  {
    "id": "hosbos2026-38",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Clínica Médica",
    "text": "Em relação ao tratamento da tuberculose pulmonar sensível, assinale a alternativa correta.",
    "options": [
      "(A) O esquema básico é rifampicina, isoniazida e etambutol por 6 meses.",
      "(B) A pirazinamida é utilizada apenas na fase de manutenção.",
      "(C) O tratamento padrão inclui 2 meses de rifampicina, isoniazida, pirazinamida e etambutol e 4 meses de rifampicina e isoniazida.",
      "(D) O esquema de retratamento primário inclui estreptomicina obrigatoriamente.",
      "(E) Corticoide sistêmico é indicado em todos os casos de tuberculose pulmonar."
    ],
    "correctAnswer": 2,
    "explanation": "O esquema básico para tuberculose pulmonar sensível no Brasil é 2RHZE/4RH: dois meses de rifampicina, isoniazida, pirazinamida e etambutol (fase intensiva), seguidos de quatro meses de rifampicina e isoniazida (manutenção).",
    "commentary": "RHE por 6 meses (A): omite a pirazinamida da fase intensiva.\n\nPirazinamida na manutenção (B): é usada na fase intensiva.\n\nRetratamento com estreptomicina obrigatória (D): no retratamento atual usa-se o esquema básico guiado por teste de sensibilidade; a estreptomicina não é obrigatória.\n\nCorticoide em todos (E): só em formas específicas, como meningite e pericardite tuberculosas.",
    "reference": "Ministério da Saúde — Manual de Recomendações para o Controle da Tuberculose no Brasil (2019)",
    "tags": [
      "infectologia",
      "tuberculose",
      "esquema básico",
      "RIPE"
    ]
  },
  {
    "id": "hosbos2026-39",
    "topography": "1.1",
    "topic": "AVC",
    "module": "Clínica Médica",
    "text": "Paciente de 73 anos, previamente independente para as atividades de vida diária, apresenta início súbito de afasia e hemiparesia direita há 120 minutos. Tem antecedentes de hipertensão arterial e arritmia cardíaca e faz uso das medicações anlodipino 10 mg/d e hidroclorotiazida 25 mg/d. Na entrada da sala de emergência, apresenta PA de 168 × 96 mmHg e glicemia de 118 mg/dL. Realizada a avaliação de nível de consciência, linguagem, força muscular, coordenação, sensibilidade e função dos olhos, resultando em um NIHSS 18. Encaminhada para angiotomografia de crânio, que não evidenciou hemorragia intraparenquimatosa e oclusão de M1 esquerda conforme o corte tomográfico a seguir:\n\nA conduta a partir da sala de emergência é:",
    "options": [
      "(A) tenecteplase endovenoso periférico.",
      "(B) trombectomia mecânica associada à trombólise endovenosa (“bridging”).",
      "(C) aspirina 300 mg e observar por 24 – 48 horas.",
      "(D) heparina plena endovenosa.",
      "(E) repetir nova tomografia de crânio em 6 horas para a tomada de decisão."
    ],
    "correctAnswer": 1,
    "explanation": "AVC isquêmico com 2 horas de evolução, NIHSS 18 e oclusão de grande vaso (segmento M1 da artéria cerebral média esquerda) na angiotomografia, sem hemorragia. Está na janela para trombólise endovenosa (até 4,5 horas) e tem indicação de trombectomia mecânica (até 6 horas, ou até 24 horas em casos selecionados). A conduta é a terapia combinada: trombólise seguida de trombectomia (bridging).\n\nA PA de 168 × 96 mmHg está abaixo do limite para trombólise (185 × 110 mmHg).",
    "commentary": "Só tenecteplase (A): na oclusão de grande vaso, a trombólise isolada tem baixa taxa de recanalização; a trombectomia acrescenta grande benefício.\n\nAspirina e observar (C): desperdiça a janela de reperfusão; a aspirina é dada 24 horas após a trombólise.\n\nHeparina plena (D): não tem papel na fase aguda do AVC isquêmico.\n\nNova tomografia em 6 horas (E): atrasar a reperfusão aumenta a área de infarto (\"tempo é cérebro\").",
    "reference": "AHA/ASA Guidelines for the Early Management of Acute Ischemic Stroke (2019) / Diretrizes Brasileiras de AVC isquêmico agudo (SBDCV)",
    "tags": [
      "neurologia",
      "AVC isquêmico",
      "trombectomia mecânica",
      "trombólise"
    ],
    "image": "/images/hosbos2026-39.webp"
  },
  {
    "id": "hosbos2026-40",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "Paciente de 68 anos, ex-tabagista, portador de hipertensão arterial e infarto prévio de parede anterior há 6 anos, é acompanhado em ambulatório de cardiologia. Apresenta dispneia progressiva aos esforços há 12 meses, atualmente para atividades leves (NYHA III). Refere ortopneia e episódios de dispneia paroxística noturna. Nega angina atual. Ao exame físico: PA: 108 × 70 mmHg, FC: 78 bpm, ritmo regular, estertores crepitantes em bases pulmonares, turgência jugular 2+/4, edema maleolar bilateral 2+/4. Exames complementares recentes: Ecocardiograma: fração de ejeção do VE: 28%, VE dilatado, disfunção sistólica difusa, valvas sem alterações significativas. Laboratório: creatinina: 1,2 mg/dL, K+: 4,5 mEq/L, BNP: 1.850 pg/mL. Medicações atuais: carvedilol 25 mg 12/12 h, enalapril 10 mg 12/12 h, furosemida 40 mg/dia.\n\nQual é o próximo passo terapêutico mais adequado para otimizar o tratamento desse paciente?",
    "options": [
      "(A) Suspender o enalapril e manter apenas betabloqueador e diurético de alça.",
      "(B) Associar espironolactona à terapia atual.",
      "(C) Introduzir dapagliflozina apenas se o paciente apresentar diagnóstico de diabetes mellitus.",
      "(D) Indicar implante imediato de CDI, mesmo sem otimização da terapia medicamentosa.",
      "(E) Indicar ressincronização cardíaca (TRC) imediatamente, sem avaliação de QRS ou de terapia otimizada."
    ],
    "correctAnswer": 1,
    "explanation": "Insuficiência cardíaca com fração de ejeção reduzida (28%), sintomática (NYHA III), em uso de betabloqueador e IECA. O próximo passo é completar a terapia quádrupla: associar antagonista mineralocorticoide (espironolactona), já que potássio (4,5) e função renal permitem, além de iSGLT2 e, depois, troca do IECA por sacubitril-valsartana.",
    "commentary": "Suspender o enalapril (A): o IECA reduz mortalidade; deve ser mantido ou trocado por sacubitril-valsartana.\n\nDapagliflozina só com diabetes (C): os iSGLT2 reduzem mortalidade e internação na ICFEr com ou sem diabetes.\n\nCDI sem otimização (D): a indicação de CDI em prevenção primária exige FE ≤ 35% após pelo menos 3 meses de terapia otimizada.\n\nTRC sem avaliar o QRS (E): a ressincronização depende de QRS largo (≥ 150 ms, sobretudo com bloqueio de ramo esquerdo) após terapia otimizada.",
    "reference": "Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda (SBC, 2018) e atualização de 2021 / ESC HF Guidelines (2021, 2023)",
    "tags": [
      "cardiologia",
      "insuficiência cardíaca",
      "ICFEr",
      "espironolactona"
    ]
  },
  {
    "id": "hosbos2026-41",
    "topography": "15",
    "topic": "Imunização",
    "module": "Ginecologia e Obstetrícia",
    "text": "A vacinação contra o HPV foi incorporada ao SUS em 2014, como estratégia adicional de prevenção primária ao câncer de colo uterino. De acordo com o calendário nacional atual de imunização, como deve ser prescrita a vacina quadrivalente do HPV (4HPV) para uma criança hígida de 9 anos de idade que irá tomá-la pelo SUS?",
    "options": [
      "(A) Esquema de 0 e 2 meses.",
      "(B) Esquema de 0 e 6 meses.",
      "(C) Esquema de 0, 2 e 6 meses.",
      "(D) Dose única.",
      "(E) Dose única aos 9 anos e nova dose de reforço aos 16 anos."
    ],
    "correctAnswer": 3,
    "explanation": "Desde 2024, o Ministério da Saúde adota esquema de dose única da vacina HPV quadrivalente para meninas e meninos de 9 a 14 anos, com base em evidências de proteção semelhante à de duas doses.",
    "commentary": "0 e 2 meses (A): não é esquema usado para a vacina HPV.\n\n0 e 6 meses (B): era o esquema de duas doses usado até 2023.\n\n0, 2 e 6 meses (C): esquema de três doses, mantido para imunossuprimidos e pessoas com HIV.\n\nDose única com reforço aos 16 anos (E): não há reforço no calendário.",
    "reference": "Ministério da Saúde — Nota Técnica nº 41/2024 (dose única da vacina HPV) / Calendário Nacional de Vacinação",
    "tags": [
      "imunização",
      "HPV",
      "câncer de colo uterino"
    ]
  },
  {
    "id": "hosbos2026-42",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "No Brasil, estimam-se, para cada ano do triênio de 2023-2025, 17.010 casos novos de câncer de colo do útero, correspondendo a um risco calculado de 15,38 casos/100 mil mulheres. Desse modo, o câncer de colo do útero representa o terceiro câncer mais incidente em mulheres no país. O programa brasileiro de rastreamento do câncer do colo do útero foi implementado em 1984, e, desde então, o modelo adotado passou por diversas atualizações.\n\nQual a idade de início e o modelo de rastreamento recomendado, de acordo com a mais atual Diretriz Brasileira para o Rastreamento Câncer de Colo Uterino, publicada em agosto de 2025, para mulheres de risco padrão?",
    "options": [
      "(A) Após a primeira relação sexual, independentemente da idade; citologia oncótica.",
      "(B) 18 anos; citologia oncótica.",
      "(C) 21 anos; citologia oncótica.",
      "(D) 25 anos; DNA-HPV.",
      "(E) 30 anos; DNA-HPV."
    ],
    "correctAnswer": 3,
    "explanation": "As Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero de 2025 adotam o teste molecular de DNA-HPV oncogênico como método primário, para mulheres de risco padrão de 25 a 64 anos, repetido a cada 5 anos quando negativo.",
    "commentary": "Após a primeira relação sexual (A): iniciar com a sexarca não é recomendado, por gerar sobrediagnóstico de lesões transitórias.\n\n18 anos com citologia (B): não é recomendação brasileira.\n\n21 anos com citologia (C): é recomendação americana para citologia, não a brasileira.\n\n30 anos com DNA-HPV (E): o rastreio brasileiro com DNA-HPV começa aos 25 anos.",
    "reference": "INCA/Ministério da Saúde — Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero, parte I (2025)",
    "tags": [
      "ginecologia",
      "rastreamento",
      "câncer de colo uterino",
      "teste de DNA-HPV"
    ]
  },
  {
    "id": "hosbos2026-43",
    "topography": "4.1",
    "topic": "Cistite",
    "module": "Ginecologia e Obstetrícia",
    "text": "A infecção do trato urinário (ITU) é uma das infecções bacterianas mais incidentes em adultos. Cerca de 60% das mulheres apresentarão um episódio de ITU durante a vida e, dessas, pelo menos 25% terão uma ou mais recorrências e de 2% a 5% desenvolverão ITU de repetição. Considerando esse cenário, assinale a alternativa que apresenta a medida, demonstrada em meta-análises, recomendada para diminuir a incidência de ITU de repetição na pós-menopausa.",
    "options": [
      "(A) Administração oral de D-manose 2 g ao dia.",
      "(B) Instilação intravesical de D-manose.",
      "(C) Uso de creme ou comprimido vaginal contendo estrogênio na pós-menopausa.",
      "(D) Autocateterização para diminuir a urina residual.",
      "(E) Uso de vitamina C 1 g por dia via oral."
    ],
    "correctAnswer": 2,
    "explanation": "Na pós-menopausa, a deficiência de estrogênio reduz os lactobacilos vaginais, eleva o pH e facilita a colonização por uropatógenos. O estrogênio vaginal (creme ou óvulo) restaura a flora e reduz as recorrências de ITU, com benefício demonstrado em meta-análises.",
    "commentary": "D-manose oral (A): os resultados são inconsistentes, e ensaio clínico recente não mostrou benefício.\n\nD-manose intravesical (B): não é medida estabelecida.\n\nAutocateterismo (D): indicado apenas para quem tem retenção urinária com resíduo elevado, não para prevenção geral.\n\nVitamina C (E): sem evidência consistente.",
    "reference": "AUA/CUA/SUFU Guideline: Recurrent Uncomplicated Urinary Tract Infections in Women (2019, atualização 2022) / Febrasgo",
    "tags": [
      "ginecologia",
      "infecção do trato urinário",
      "ITU recorrente",
      "estrogênio vaginal"
    ]
  },
  {
    "id": "hosbos2026-44",
    "topography": "4.1",
    "topic": "Cistite",
    "module": "Ginecologia e Obstetrícia",
    "text": "De acordo com a Diretriz da Sociedade Americana de Urologia de infecções recorrentes do trato urinário, o antibiótico que pode ser administrado a cada 10 dias para prevenção de infecção urinária de repetição é",
    "options": [
      "(A) Cefalexina.",
      "(B) Fosfomicina trometamol.",
      "(C) Sulfametoxazol + trimetropima.",
      "(D) Nitrofurantoína.",
      "(E) Ciprofloxacino."
    ],
    "correctAnswer": 1,
    "explanation": "A diretriz da AUA cita a fosfomicina trometamol 3 g a cada 10 dias como opção de profilaxia antimicrobiana contínua da ITU recorrente, pela longa permanência na urina.",
    "commentary": "Cefalexina (A): usada em profilaxia diária ou pós-coito, não a cada 10 dias.\n\nSulfametoxazol-trimetoprima (C): esquema diário ou 3 vezes por semana.\n\nNitrofurantoína (D): profilaxia diária ou pós-coito.\n\nCiprofloxacino (E): quinolonas devem ser evitadas na profilaxia pelos efeitos adversos e resistência.",
    "reference": "AUA/CUA/SUFU Guideline: Recurrent Uncomplicated Urinary Tract Infections in Women (2019, atualização 2022)",
    "tags": [
      "ginecologia",
      "ITU recorrente",
      "antibioticoprofilaxia",
      "fosfomicina"
    ]
  },
  {
    "id": "hosbos2026-45",
    "topography": "5.1",
    "topic": "Infertilidade",
    "module": "Ginecologia e Obstetrícia",
    "text": "O momento ideal para o congelamento de óvulos é entre 25 e 35 anos de idade, com base na combinação de quantidade e qualidade dos óvulos. Procedimentos realizados após os 38 anos, embora possam ser feitos, apresentam taxas mais baixas de sucesso em razão da maior prevalência de aneuploidias. Nesse contexto, assinale a alternativa que indica o marcador mais adequado para avaliação de reserva ovariana.",
    "options": [
      "(A) Hormônio antimulleriano.",
      "(B) Estradiol.",
      "(C) Hormônio luteinizante.",
      "(D) Hormônio folículo estimulante.",
      "(E) Inibina."
    ],
    "correctAnswer": 0,
    "explanation": "O hormônio antimülleriano, produzido pelas células da granulosa dos folículos pré-antrais e antrais pequenos, reflete o pool folicular, varia pouco ao longo do ciclo e é o melhor marcador laboratorial da reserva ovariana, junto com a contagem de folículos antrais à ultrassonografia.",
    "commentary": "Estradiol (B): isolado, tem baixo valor; só auxilia a interpretar o FSH.\n\nLH (C): não avalia a reserva ovariana.\n\nFSH (D): marcador menos sensível, sobe tardiamente e varia entre ciclos.\n\nInibina (E): a inibina B é pouco usada na prática por baixa reprodutibilidade.",
    "reference": "ASRM Practice Committee — Testing and interpreting measures of ovarian reserve (2020)",
    "tags": [
      "reprodução humana",
      "reserva ovariana",
      "hormônio antimülleriano",
      "preservação da fertilidade"
    ]
  },
  {
    "id": "hosbos2026-46",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "As malformações mullerianas são anormalidades congênitas do sistema reprodutor feminino. Sobre essas malformações, é correto afirmar que",
    "options": [
      "(A) são exclusivamente de origem genética.",
      "(B) são geralmente diagnosticadas antes da puberdade.",
      "(C) representam a principal causa de abortamentos espontâneos.",
      "(D) podem causar parto prematuro.",
      "(E) pacientes com útero didelfo são inférteis."
    ],
    "correctAnswer": 3,
    "explanation": "As malformações müllerianas (útero septado, bicorno, didelfo, unicorno) se associam a abortamento de repetição, apresentações anômalas, restrição de crescimento e parto prematuro, pela cavidade de forma e volume anormais.",
    "commentary": "Exclusivamente genéticas (A): têm origem multifatorial, incluindo fatores ambientais.\n\nDiagnóstico antes da puberdade (B): costumam ser diagnosticadas na adolescência ou na vida adulta (amenorreia, dor, infertilidade, perdas gestacionais).\n\nPrincipal causa de abortamento espontâneo (C): a principal causa são as alterações cromossômicas do embrião.\n\nÚtero didelfo é infértil (E): muitas pacientes engravidam; o didelfo tem prognóstico reprodutivo relativamente bom.",
    "reference": "Febrasgo — Tratado de Ginecologia / ASRM Müllerian anomalies classification (2021)",
    "tags": [
      "ginecologia",
      "malformações müllerianas",
      "parto prematuro"
    ]
  },
  {
    "id": "hosbos2026-47",
    "topography": "15",
    "topic": "Ética médica",
    "module": "Ginecologia e Obstetrícia",
    "text": "As mulheres, de maneira geral, têm risco aumentado e sofrimento psicossocial após o diagnóstico de câncer. Isso se deve, em parte, não apenas à doença e à terapia agressiva associada, mas também à etapa de vida no momento do diagnóstico e pelas especificidades do gênero feminino. Nesse momento, a postura de cuidado recomendada para o médico ou ginecologista, ao lidar com pacientes diagnosticados com câncer ginecológico, é a de",
    "options": [
      "(A) tomada de decisões unilaterais, privando a família e o paciente de sofrimentos.",
      "(B) suporte emocional e encaminhamento para especialistas em psico-oncologia.",
      "(C) minimização das necessidades emocionais das pacientes.",
      "(D) comunicação objetiva e julgadora.",
      "(E) tomada de atitude de comunicação restrita com a família."
    ],
    "correctAnswer": 1,
    "explanation": "Diante do diagnóstico de câncer ginecológico, o médico deve oferecer suporte emocional, comunicação empática e compartilhada e encaminhar para apoio especializado (psico-oncologia), envolvendo a paciente e, se ela desejar, a família.",
    "commentary": "Decisões unilaterais (A): fere a autonomia da paciente.\n\nMinimizar as necessidades emocionais (C): o sofrimento psicossocial deve ser reconhecido e tratado.\n\nComunicação julgadora (D): a comunicação deve ser empática e sem julgamento.\n\nComunicação restrita com a família (E): a família deve ser envolvida conforme o desejo da paciente.",
    "reference": "Código de Ética Médica (Resolução CFM nº 2.217/2018) / Baile WF et al. — Protocolo SPIKES",
    "tags": [
      "oncologia ginecológica",
      "comunicação de más notícias",
      "psico-oncologia",
      "relação médico-paciente"
    ]
  },
  {
    "id": "hosbos2026-48",
    "topography": "5.1",
    "topic": "Climatério e menopausa",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 51 anos vem ao consultório ginecológico queixando-se de sudorese noturna, irritabilidade, falha de memória e irregularidade menstrual nos últimos 2 anos. Trouxe exames recentes: imagens, incluindo mamografia, sem alterações, exceto por densitometria óssea com diagnóstico de osteopenia em colo de fêmur. Ultrassom transvaginal: eco endometrial homogêneo, medindo 4 mm. Exames laboratoriais: FSH: 60 UI/L, estradiol: < 5; glicemia 90, Hb glicada: 5,7 g/dL, colesterol total: 190, HDL: 50, LDL: 135. Outros exames sem alterações. Paciente nega comorbidades. Considerando essas informações, assinale a alternativa que representa o tratamento mais adequado.",
    "options": [
      "(A) Tibolona.",
      "(B) Estrogênio isolado transdérmico.",
      "(C) Fito estrógeno via oral.",
      "(D) Progesterona isolada via transdérmica.",
      "(E) Estrogênio transdérmico mais progesterona via oral."
    ],
    "correctAnswer": 4,
    "explanation": "Mulher de 51 anos com sintomas vasomotores, irregularidade menstrual e FSH elevado, na transição menopausal, com útero e sem contraindicações (mamografia normal, sem comorbidades). A terapia hormonal é indicada, e por ter útero deve combinar estrogênio (a via transdérmica tem menor risco trombótico) com progestagênio para proteger o endométrio.",
    "commentary": "Tibolona (A): opção possível, mas a banca preferiu a terapia estroprogestativa como primeira escolha.\n\nEstrogênio isolado (B): em mulher com útero aumenta o risco de hiperplasia e câncer de endométrio.\n\nFitoestrogênio (C): eficácia limitada para sintomas vasomotores intensos.\n\nProgesterona isolada (D): não trata adequadamente a síndrome climatérica.",
    "reference": "The Menopause Society — Hormone Therapy Position Statement (2022) / Consenso Brasileiro de Terapêutica Hormonal da Menopausa (SOBRAC/Febrasgo)",
    "tags": [
      "ginecologia",
      "climatério",
      "terapia hormonal",
      "menopausa"
    ]
  },
  {
    "id": "hosbos2026-49",
    "topography": "5.1",
    "topic": "Câncer de ovário",
    "module": "Ginecologia e Obstetrícia",
    "text": "O câncer de ovário é a neoplasia ginecológica mais letal e é a quinta causa mais comum de câncer em mulheres. A incidência é mais alta na Europa e nos Estados Unidos e mais baixa no Japão e em países em desenvolvimento. A respeito dessa doença, assinale a alternativa correta.",
    "options": [
      "(A) A idade média das pacientes com essa neoplasia é de 40 anos.",
      "(B) Os tumores de ovário boderline são de origem mesenquimal, caracterizados por proliferação celular desregulada e presença de atipia nuclear evidente.",
      "(C) No tumor de Brenner o núcleo das células epiteliais tem um sulco longitudinal semelhante à forma de um “anel de sinete”.",
      "(D) O cistoadenoma mucinoso é uma neoplasia de origem epitelial, caracterizada por ser de aspecto multiloculado.",
      "(E) O tumor de Krukenberg é um tumor do ovário maligno, tendo o próprio ovário como local primário."
    ],
    "correctAnswer": 3,
    "explanation": "O cistoadenoma mucinoso é uma neoplasia epitelial benigna do ovário, geralmente unilateral, que pode atingir grandes dimensões e tem aspecto multiloculado, com conteúdo mucoso.",
    "commentary": "Idade média de 40 anos (A): a maioria dos casos de câncer de ovário ocorre após a menopausa, com idade média em torno de 60 anos.\n\nBorderline mesenquimal (B): os tumores borderline são epiteliais, com proliferação atípica sem invasão estromal.\n\nBrenner com sulco em anel de sinete (C): no tumor de Brenner os núcleos têm sulco longitudinal em \"grão de café\"; anel de sinete é característico do tumor de Krukenberg.\n\nKrukenberg primário do ovário (E): é metástase ovariana, geralmente de adenocarcinoma gástrico.",
    "reference": "Febrasgo — Tratado de Ginecologia / Classificação da OMS dos tumores do trato genital feminino (2020)",
    "tags": [
      "oncologia ginecológica",
      "tumores de ovário",
      "cistoadenoma mucinoso"
    ]
  },
  {
    "id": "hosbos2026-50",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "De acordo com a Organização Mundial de Saúde (OMS), a prematuridade é a maior causa de morbidade e mortalidade neonatal no mundo e a principal causa de morte de crianças abaixo de 5 anos de idade. Em relação à predição de riscos e a abordagem do paciente na profilaxia da prematuridade, assinale a alternativa correta.",
    "options": [
      "(A) O sludge é, à ecografia, um material hiperecogênico fixo, situado na região de fundo uterino.",
      "(B) O sinal do dedo de luva (afunilamento), à ecografia, deve ser incluído na medida do comprimento do colo uterino.",
      "(C) Progesterona micronizada via vaginal não é indicada em mulheres com fator isolado de história prévia de trabalho de parto prematuro.",
      "(D) Progesterona via vaginal é indicada em mulheres que apresentam colo curto.",
      "(E) A cerclagem cervical geralmente é recomendada em pacientes com colos uterinos < 20 mm."
    ],
    "correctAnswer": 3,
    "explanation": "A progesterona vaginal reduz o parto prematuro em gestantes com colo curto (≤ 20–25 mm) no segundo trimestre, com ou sem antecedente de prematuridade.",
    "commentary": "Sludge fixo no fundo uterino (A): o sludge é material hiperecogênico livre no líquido amniótico, próximo ao orifício interno do colo, associado a infecção e parto prematuro.\n\nIncluir o afunilamento na medida (B): mede-se só a porção fechada do canal cervical.\n\nProgesterona não indicada com antecedente isolado (C): a progesterona vaginal é recomendada pela Febrasgo também para gestantes com parto prematuro prévio.\n\nCerclagem em colo < 20 mm (E): a cerclagem por ultrassonografia é indicada para colo < 25 mm em gestantes com antecedente de parto prematuro, não para colo curto isolado.",
    "reference": "Febrasgo — Prematuridade (Protocolos Febrasgo) / FIGO Recommendation on progesterone for preterm birth prevention (2021)",
    "tags": [
      "obstetrícia",
      "prematuridade",
      "colo curto",
      "progesterona"
    ]
  },
  {
    "id": "hosbos2026-51",
    "topography": "5.2",
    "module": "Ginecologia e Obstetrícia",
    "text": "Assinale a alternativa que apresenta a condição conhecida como vasa prévia na gestação.",
    "options": [
      "(A) Trata-se da presença de vasos sanguíneos fetais ligados à placenta, que cruzam a membrana amniótica e estão localizados abaixo da apresentação fetal.",
      "(B) Trata-se de uma condição em que a placenta se descola da parede uterina, resultando em sangramento grave durante a gestação, em momento fora do trabalho de parto.",
      "(C) Refere-se a um tipo de descolamento prematuro da placenta que ocorre durante o trabalho de parto.",
      "(D) É a implantação da placenta em uma posição anormal, cobrindo parcial ou totalmente o colo uterino.",
      "(E) Trata-se da presença de vasos sanguíneos maternos intraplacentários, passíveis de se romper durante o trabalho de parto."
    ],
    "correctAnswer": 0,
    "explanation": "Vasa prévia é a presença de vasos fetais desprotegidos (sem geleia de Wharton nem tecido placentário) que percorrem as membranas sobre o orifício interno do colo, abaixo da apresentação. Associa-se a inserção velamentosa do cordão e placenta bilobada ou sucenturiada. Na rotura das membranas, esses vasos podem romper, com sangramento fetal e alta mortalidade.",
    "commentary": "Descolamento fora do trabalho de parto (B): descreve o descolamento prematuro de placenta.\n\nDescolamento durante o trabalho de parto (C): também é DPP.\n\nPlacenta cobrindo o colo (D): é placenta prévia.\n\nVasos maternos intraplacentários (E): os vasos da vasa prévia são fetais e extraplacentários.",
    "reference": "Febrasgo — Hemorragias da segunda metade da gestação / SMFM Consult Series #37: Vasa previa",
    "tags": [
      "obstetrícia",
      "hemorragia do terceiro trimestre",
      "vasa prévia"
    ]
  },
  {
    "id": "hosbos2026-52",
    "topography": "5.2",
    "topic": "Diabetes gestacional",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta, idade gestacional de 9 semanas, veio à primeira consulta de pré-natal já com resultado de glicemia de jejum colhida nesta gestação de 92 mg/dL. Com base nesse caso clínico, assinale a alternativa correta.",
    "options": [
      "(A) Deve-se solicitar a hemoglobina glicada para complementação diagnóstica.",
      "(B) Deve-se solicitar o teste oral de tolerância à glicose quando idade gestacional entre 24-28 semanas.",
      "(C) Trata-se de diabetes pré-gestacional (“overt” diabetes).",
      "(D) Trata-se de um quadro de resistência insulínica.",
      "(E) Trata-se de diabetes gestacional."
    ],
    "correctAnswer": 4,
    "explanation": "No Brasil, a glicemia de jejum no primeiro trimestre entre 92 e 125 mg/dL já faz o diagnóstico de diabetes gestacional (critério IADPSG/OMS adotado pela Febrasgo, OPAS, MS e SBD). Com 92 mg/dL, a gestante tem DMG e deve iniciar orientação nutricional e monitorização.",
    "commentary": "Hemoglobina glicada (A): não é necessária; o diagnóstico já está feito pelo jejum.\n\nTOTG com 24–28 semanas (B): é feito apenas quando o jejum do primeiro trimestre é < 92 mg/dL.\n\nDiabetes prévio (C): exige jejum ≥ 126 mg/dL, HbA1c ≥ 6,5% ou glicemia ao acaso ≥ 200 mg/dL.\n\nResistência insulínica (D): não é diagnóstico clínico estabelecido nesse contexto.",
    "reference": "Febrasgo/OPAS/MS/SBD — Rastreamento e diagnóstico de diabetes mellitus gestacional no Brasil (2017)",
    "tags": [
      "obstetrícia",
      "diabetes mellitus gestacional",
      "pré-natal"
    ]
  },
  {
    "id": "hosbos2026-53",
    "topography": "14",
    "topic": "Emergências obstétricas",
    "module": "Ginecologia e Obstetrícia",
    "text": "B.N.V., 32 anos, GIII PII 2C A0, idade gestacional de 30 semanas, deu entrada no Pronto-Socorro Ginecológico e Obstétrico (PSGO) referindo dor de início subido em região de hipogástrio, além de mínimo sangramento vaginal. No exame físico: PA: 90 x 60 mmHg, FC: 100 bpm, paciente hipocorada +/4+, BCF: 110 bpm. Abdome: dor à descompressão brusca positiva, tônus uterino normal. Considerando o exposto, assinale a alternativa que apresenta o diagnóstico provável.",
    "options": [
      "(A) Descolamento prematuro de placenta.",
      "(B) Rotura de seio venoso.",
      "(C) Rotura uterina.",
      "(D) Placenta prévia.",
      "(E) Cisto de corpo lúteo hemorrágico."
    ],
    "correctAnswer": 2,
    "explanation": "Gestante com duas cesáreas prévias, com dor súbita em hipogástrio, sangramento vaginal discreto, sinais de choque (hipotensão, taquicardia, palidez), irritação peritoneal e bradicardia fetal, com tônus uterino normal: rotura uterina. A cicatriz uterina é o principal fator de risco, e a conduta é laparotomia imediata.",
    "commentary": "Descolamento prematuro de placenta (A): cursa com hipertonia uterina e sangramento escuro; o tônus aqui é normal.\n\nRotura de seio marginal (B): sangramento indolor, sem choque nem peritonite.\n\nPlacenta prévia (D): sangramento vermelho, indolor, sem irritação peritoneal.\n\nCisto de corpo lúteo hemorrágico (E): é causa de dor no primeiro trimestre, não com 30 semanas.",
    "reference": "Febrasgo — Hemorragias da segunda metade da gestação / Williams Obstetrics, 26ª ed.",
    "tags": [
      "obstetrícia",
      "rotura uterina",
      "cesárea prévia",
      "hemorragia do terceiro trimestre"
    ]
  },
  {
    "id": "hosbos2026-54",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "T.B.C., 40 anos, veio à medicina fetal para exame morfológico de primeiro trimestre da gestação. À ecografia, identificado CCN de 90 mm e transluscência nucal (TN) de 2 mm, ducto venoso com onda A positiva e regurgitação de tricúspide ausente. Com base nos dados apresentados, assinale a alternativa correta.",
    "options": [
      "(A) Provavelmente o cálculo de risco para trissomias veio alto devido à medida da TN.",
      "(B) Onda A positiva no ducto venoso indica aumento de risco de cromossomopatias.",
      "(C) Ausência de regurgitação de tricúspide indica aumento de risco para cardiopatias.",
      "(D) O cálculo de risco basal para trissomias, com base apenas na idade materna, é provavelmente baixo.",
      "(E) O cálculo de risco não pode ser feito por CCN estar fora do intervalo adequado."
    ],
    "correctAnswer": 4,
    "explanation": "O rastreamento combinado do primeiro trimestre (translucência nucal, ducto venoso, regurgitação tricúspide, osso nasal) só é válido com comprimento cabeça-nádega entre 45 e 84 mm (11 a 13 semanas e 6 dias). Com CCN de 90 mm, o feto está fora da janela, e o cálculo de risco não pode ser feito.",
    "commentary": "Risco alto pela TN (A): TN de 2 mm é normal (abaixo do percentil 95).\n\nOnda A positiva aumenta o risco (B): a onda A positiva é o padrão normal; a onda A reversa é que aumenta o risco.\n\nAusência de regurgitação tricúspide indica risco (C): a ausência é normal.\n\nRisco basal baixo pela idade (D): aos 40 anos o risco basal de trissomias já é elevado (em torno de 1:100 para trissomia do 21).",
    "reference": "Fetal Medicine Foundation — The 11–13+6 weeks scan / ISUOG Practice Guidelines: first-trimester ultrasound (2023)",
    "tags": [
      "obstetrícia",
      "medicina fetal",
      "rastreamento de aneuploidias",
      "translucência nucal"
    ]
  },
  {
    "id": "hosbos2026-55",
    "topography": "5.2",
    "topic": "Abortamento",
    "module": "Ginecologia e Obstetrícia",
    "text": "D.B.V., primigesta, idade gestacional cronológica de 8 semanas, deu entrada no Pronto-Socorro Ginecológico e Obstétrico (PSGO) com queixa de sangramento vaginal escuro, de início há 1 dia. Nega dor tipo cólica. No exame ginecológico: Especular: mínima quantidade de sangue escuro coletado em fundo de saco posterior, sem sangramento ativo. Toque vaginal: colo impérvio. Sem dor à mobilização. Fundo uterino intrapélvico. De acordo com as informações apresentadas, trata-se de",
    "options": [
      "(A) ameaça de abortamento.",
      "(B) abortamento inevitável.",
      "(C) aborto incompleto.",
      "(D) abortamento completo.",
      "(E) gestação incipiente."
    ],
    "correctAnswer": 0,
    "explanation": "Sangramento vaginal discreto no primeiro trimestre, com colo impérvio e útero compatível com a idade gestacional, sem expulsão de material: o diagnóstico clínico é ameaça de abortamento. A ultrassonografia confirma a vitalidade do embrião.",
    "commentary": "Abortamento inevitável (B): o colo está aberto, com sangramento e cólicas intensas.\n\nAborto incompleto (C): houve eliminação parcial, com colo geralmente aberto.\n\nAbortamento completo (D): o útero está vazio após a expulsão, com redução do volume uterino.\n\nGestação incipiente (E): não é diagnóstico que explique sangramento.",
    "reference": "Febrasgo — Abortamento (Protocolos Febrasgo, 2021)",
    "tags": [
      "obstetrícia",
      "sangramento da primeira metade",
      "ameaça de abortamento"
    ]
  },
  {
    "id": "hosbos2026-56",
    "topography": "5.2",
    "module": "Ginecologia e Obstetrícia",
    "text": "O lúpus eritematoso sistêmico (LES) é a doença autoimune mais frequente na mulher em idade fértil. Nas pacientes portadoras da doença, a gestação é de alto risco, apesar da redução importante da morbidade e mortalidade materna e fetal nos últimos anos. Nesse contexto, assinale a alternativa que representa a melhor conduta em relação às pacientes gestantes portadoras de anticorpo anti-Ro.",
    "options": [
      "(A) Solicitação precoce de ultrassonografia obstétrica morfológica de primeiro trimestre.",
      "(B) Solicitação precoce de ecocardiografia fetal com doppler colorido.",
      "(C) Solicitação de ecocardiograma fetal com doppler colorido cerca de 7 dias antes do nascimento.",
      "(D) Solicitação precoce de ultrassonografia obstétrica morfológica de segundo trimestre.",
      "(E) Uso de progesterona via vaginal para prevenção de parto prematuro."
    ],
    "correctAnswer": 1,
    "explanation": "O anticorpo anti-Ro/SSA atravessa a placenta e pode lesar o sistema de condução fetal, causando bloqueio atrioventricular congênito (e lúpus neonatal). Recomenda-se ecocardiografia fetal precoce e seriada, em geral semanal ou quinzenal entre 16 e 26 semanas, para detectar bloqueios iniciais.",
    "commentary": "Morfológico de primeiro trimestre (A): não avalia o ritmo cardíaco fetal com a precisão necessária.\n\nEcocardiograma 7 dias antes do parto (C): tardio demais para detectar e tratar o bloqueio.\n\nMorfológico de segundo trimestre (D): não substitui o ecocardiograma fetal seriado.\n\nProgesterona vaginal (E): é para prevenção de parto prematuro em colo curto, sem relação com anti-Ro.",
    "reference": "Febrasgo — Lúpus eritematoso sistêmico e gravidez / EULAR recommendations for women's health in SLE and APS (2017)",
    "tags": [
      "obstetrícia",
      "lúpus eritematoso sistêmico",
      "anti-Ro",
      "bloqueio atrioventricular congênito"
    ]
  },
  {
    "id": "hosbos2026-57",
    "topography": "5.2",
    "topic": "Restrição de crescimento fetal",
    "module": "Ginecologia e Obstetrícia",
    "text": "A pré-eclâmpsia é responsável por 15% dos partos prematuros e por 20% de todos os recém-nascidos com muito baixo peso ao nascer (< 1.500 g), com altos custos à saúde pública. Desse modo, saber diagnosticar e conduzir esses casos de gestação de alto risco é de extrema importância. Frente a isso, o exame mais adequado para avaliar a vitalidade fetal diante uma paciente com pré-eclâmpsia, com idade gestacional de 34 semanas, associada à restrição de crescimento intrauterino grave é",
    "options": [
      "(A) a cardiotocografia.",
      "(B) o perfil biofísico fetal.",
      "(C) o doppler das artérias uterinas.",
      "(D) o doppler do ducto venoso.",
      "(E) o doppler das artérias umbilicais."
    ],
    "correctAnswer": 4,
    "explanation": "Na restrição de crescimento fetal de origem placentária (como na pré-eclâmpsia), o Doppler da artéria umbilical é o exame de escolha para avaliar o bem-estar fetal e orientar a conduta; reduz intervenções e mortalidade perinatal nesse grupo.",
    "commentary": "Cardiotocografia (A): complementa a avaliação, mas não é o exame principal na restrição de crescimento.\n\nPerfil biofísico (B): também é complementar e altera tardiamente.\n\nArtérias uterinas (C): avaliam o risco materno de pré-eclâmpsia e restrição, não a vitalidade fetal.\n\nDucto venoso (D): é marcador tardio, importante nas restrições precoces graves, antes de 32 semanas.",
    "reference": "ISUOG Practice Guidelines: diagnosis and management of small-for-gestational-age fetus and fetal growth restriction (2020)",
    "tags": [
      "obstetrícia",
      "pré-eclâmpsia",
      "restrição de crescimento fetal",
      "dopplervelocimetria"
    ]
  },
  {
    "id": "hosbos2026-58",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "As doenças hipertensivas representam a segunda causa de mortalidade materna obstétrica direta no mundo e, no Brasil, a hipertensão é a principal causa de óbitos maternos por complicações obstétricas. Por esse motivo é importante saber diagnosticar de forma adequada essa doença. Nesse quadro, assinale a alternativa correta com relação à pré-eclâmpsia.",
    "options": [
      "(A) Edema, proteinúria e hipertensão são os critérios atuais da tríade clássica do diagnóstico.",
      "(B) Quanto maior a proteinúria, maior a gravidade da doença.",
      "(C) A convulsão materna, em geral, ocorre após o décimo dia do parto.",
      "(D) O ácido úrico representa fator prognóstico da doença.",
      "(E) A administração de sulfato de magnésio é utilizada no tratamento da doença principalmente para o controle pressórico."
    ],
    "correctAnswer": 3,
    "explanation": "A hiperuricemia na pré-eclâmpsia reflete redução da filtração glomerular e lesão endotelial, e se associa a pior prognóstico materno e perinatal; por isso o ácido úrico é usado como marcador prognóstico.",
    "commentary": "Tríade com edema (A): o edema não faz mais parte dos critérios; o diagnóstico é hipertensão após 20 semanas com proteinúria ou lesão de órgão-alvo.\n\nMaior proteinúria, maior gravidade (B): a proteinúria não é mais critério de gravidade.\n\nConvulsão após o 10º dia do parto (C): a eclâmpsia ocorre mais antes ou durante o parto e nas primeiras 48 horas do puerpério.\n\nSulfato de magnésio para controle pressórico (E): o magnésio previne e trata convulsões; não é anti-hipertensivo.",
    "reference": "Febrasgo — Pré-eclâmpsia (Protocolo, 2023) / ISSHP Classification and management recommendations (2021)",
    "tags": [
      "obstetrícia",
      "pré-eclâmpsia",
      "ácido úrico"
    ]
  },
  {
    "id": "hosbos2026-59",
    "topography": "5.2",
    "topic": "Restrição de crescimento fetal",
    "module": "Ginecologia e Obstetrícia",
    "text": "S.P.T., 33 anos, GII PI1N A0, idade gestacional de 37 semanas e 1 dia, veio à medicina fetal para ultrassom obstétrico com doppler. No exame: peso fetal no percentil 9, circunferência abdominal no percentil 2, doppler de artéria umbilical normal. Placenta anterior, grau II de Grannum, MBV (maior bolsão vertical): 45 mm, BCF: 133 bpm. No exame físico: AU: 32 cm, dinâmica uterina ausente; ao toque vaginal: colo impérvio, grosso e posterior. De acordo com o caso relatado, assinale a alternativa que apresenta o diagnóstico correto e conduta mais adequada.",
    "options": [
      "(A) Restrição de crescimento intrauterino precoce; indução do trabalho de parto.",
      "(B) Restrição de crescimento intrauterino precoce; parto cesariano.",
      "(C) Restrição de crescimento intrauterino tardio; indução do trabalho de parto.",
      "(D) Restrição do crescimento intrauterino tardio; parto cesariano.",
      "(E) Feto pequeno para a idade gestacional; programar parto com 39-40 semanas."
    ],
    "correctAnswer": 2,
    "explanation": "Com 37 semanas, circunferência abdominal abaixo do percentil 3 basta para diagnosticar restrição de crescimento fetal tardia (diagnóstico após 32 semanas, pelo consenso Delphi). Com Doppler umbilical normal, a conduta é o parto com 37–38 semanas, por indução, já que não há contraindicação ao parto vaginal.",
    "commentary": "RCF precoce (A, B): a precoce é diagnosticada antes de 32 semanas.\n\nTardia com cesárea (D): a restrição com Doppler normal não indica cesárea; a via é obstétrica.\n\nPequeno para a idade gestacional com parto em 39–40 semanas (E): CA abaixo do percentil 3 classifica como restrição, não como PIG constitucional.",
    "reference": "Gordijn SJ et al. Consensus definition of fetal growth restriction: a Delphi procedure. Ultrasound Obstet Gynecol 2016 / ISUOG FGR Guideline (2020)",
    "tags": [
      "obstetrícia",
      "restrição de crescimento fetal",
      "indução do parto"
    ]
  },
  {
    "id": "hosbos2026-60",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "T.V.N., 35 anos, GIV PII 1N 1C (há 4 anos) AI, idade gestacional de 37 semanas, deu entrada no Pronto-Socorro Ginecológico e Obstétrico (PSGO) com queixa de perda de líquido em moderada quantidade há cerca de 30 minutos. Refere pesquisa de Streptococco beta hemolítico do grupo B desconhecida. Nega dor tipo contração uterina. Nega comorbidades. No exame físico: AU: 36 cm, DU ausente, BCF: 140 bpm; exame especular: colo uterino sem lesões. Colo impérvio, grosso e posterior. Saída de pequena quantidade de líquido claro com grumos pelo orifício externo do colo uterino. Com relação ao caso clínico apresentado, assinale a conduta correta.",
    "options": [
      "(A) Ampicilina dose de ataque e manutenção e indução do trabalho de parto com ocitocina.",
      "(B) Corticóide para maturação pulmonar fetal e indução do trabalho de parto após a segunda dose.",
      "(C) Indução do trabalho de parto com Misoprostol.",
      "(D) Passagem de sonda de Foley para dilatação mecânica do colo uterino.",
      "(E) Parto cesariano."
    ],
    "correctAnswer": 2,
    "explanation": "Amniorrexe prematura a termo, sem trabalho de parto, com colo desfavorável. A conduta é induzir o parto (reduz corioamnionite e infecção neonatal), com preparo do colo. A banca escolheu o misoprostol, prostaglandina usada para amadurecimento cervical.\n\nPorém, com cesárea anterior, as diretrizes contraindicam prostaglandinas e preferem o método mecânico (sonda de Foley), seguido de ocitocina.",
    "commentary": "Ampicilina e ocitocina (A): sem fatores de risco (rotura há 30 minutos, sem febre, termo), a profilaxia para estreptococo do grupo B não está indicada no status desconhecido; e a ocitocina isolada tem baixa eficácia com colo desfavorável.\n\nCorticoide (B): não é indicado a termo.\n\nSonda de Foley (D): é o método mais seguro com cicatriz uterina; por isso a questão é discutível.\n\nCesárea (E): a amniorrexe não é indicação de cesárea por si só.",
    "reference": "Febrasgo — Rotura prematura das membranas ovulares / Ministério da Saúde — Diretrizes Nacionais de Assistência ao Parto Normal / ACOG Practice Bulletin 205 (parto após cesárea)",
    "tags": [
      "obstetrícia",
      "rotura prematura de membranas",
      "indução do parto",
      "cesárea prévia"
    ],
    "alert": "Gabarito discutível: a paciente tem uma cesárea prévia, situação em que o misoprostol é contraindicado pelo risco de rotura uterina; o método mecânico com sonda de Foley (alternativa D) é a escolha mais segura. A banca manteve C. Neste simulado, a alternativa D também é aceita como correta.",
    "alsoAccepted": [
      3
    ]
  },
  {
    "id": "hosbos2026-61",
    "topography": "13",
    "module": "Pediatria",
    "text": "Mateus, escolar, sexo masculino, com 9 anos, é levado ao ambulatório com queixas de dificuldade de concentração e inquietação excessiva desde os primeiros anos escolares. A mãe relata que ele frequentemente começa atividades, mas não as conclui, facilmente se distrai com estímulos externos e demonstra dificuldade em permanecer sentado por longos períodos, tanto em casa quanto na escola. Os professores relatam que ele frequentemente interrompe as aulas falando fora de hora, perde objetos escolares com frequência e apresenta dificuldades significativas para seguir instruções, embora não demonstre déficit intelectual. Além disso, a mãe refere que Mateus tem dificuldade em organizar tarefas e esquece com frequência compromissos, como levar livros para a escola ou fazer os deveres de casa. No exame clínico, não há alterações significativas, e o desenvolvimento global de Mateus é compatível com sua idade. Questionada sobre outros aspectos, a mãe informa que essas características influenciam negativamente o desempenho escolar e as relações dele tanto em casa quanto com amigos. Com base no quadro descrito, é correto afirmar que",
    "options": [
      "(A) para o diagnóstico de TDAH, os sintomas devem estar presentes em pelo menos dois ambientes distintos, como casa e escola, e causar prejuízo funcional significativo.",
      "(B) o TDAH pode ser diagnosticado com base apenas nos relatos escolares, já que o foco principal é o prejuízo acadêmico, não sendo necessários critérios adicionais para o diagnóstico.",
      "(C) crianças com TDAH apresentam déficit intelectual em boa parte dos casos, sendo fundamental a realização de um teste de QI para confirmar o diagnóstico.",
      "(D) adolescentes previamente diagnosticados com TDAH frequentemente deixam de apresentar os sintomas na transição para a vida adulta, dispensando acompanhamento terapêutico após essa fase.",
      "(E) a abordagem inicial de TDAH deve priorizar o uso de medicamentos, como psicoestimulantes, independentemente da presença ou não de intervenções psicossociais no ambiente escolar."
    ],
    "correctAnswer": 0,
    "explanation": "Desatenção, hiperatividade e impulsividade desde os primeiros anos escolares, em casa e na escola, com prejuízo acadêmico e social, sem déficit intelectual: TDAH. O DSM-5-TR exige sintomas antes dos 12 anos, presentes em pelo menos dois ambientes e com prejuízo funcional claro.",
    "commentary": "Apenas relatos escolares (B): são necessários dados de mais de um ambiente e critérios completos.\n\nDéficit intelectual frequente e QI obrigatório (C): o TDAH não implica déficit intelectual, e o QI não confirma o diagnóstico.\n\nRemissão na vida adulta (D): muitos mantêm sintomas na vida adulta e precisam de acompanhamento.\n\nMedicamento sem intervenções psicossociais (E): o tratamento é multimodal; o medicamento se associa a orientação familiar, escolar e psicoterapia.",
    "reference": "DSM-5-TR / SBP — Transtorno do déficit de atenção com hiperatividade (Manual de Orientação)",
    "tags": [
      "neurodesenvolvimento",
      "TDAH",
      "saúde mental na infância"
    ]
  },
  {
    "id": "hosbos2026-62",
    "topography": "1.4",
    "topic": "Herpes simples",
    "module": "Pediatria",
    "text": "Lactente, sexo feminino, com 2 anos, é levada ao pronto atendimento com queixa de febre alta há 4 dias, acompanhada de irritabilidade intensa, recusa alimentar e lesões dolorosas na boca. A mãe relata que a menina começou a apresentar hiperemia gengival e pequenos pontos avermelhados na mucosa oral que evoluíram para úlceras dolorosas, além de halitose. Nega sintomas respiratórios ou diarreia. Na consulta, observam-se múltiplas vesículas e úlceras em lábios, língua, palato e gengiva, além de gengivite difusa com sangramento gengival espontâneo. A paciente está febril (T: 38,8 ºC), em regular estado geral, hipoativa, hidratada, com discreta adenomegalia submandibular bilateral. Não há outras alterações ao exame sistêmico. Com base na principal hipótese diagnóstica, assinale a alternativa é correta.",
    "options": [
      "(A) Sugere-se a aplicação de corticoterapia tópica nas lesões orais, bastão de protetores labiais, uso de anestésicos em enxaguantes bucais e pomada de aciclovir nos lábios da criança.",
      "(B) Sugere-se realizar coleta do exsudato para cultura bacteriana e iniciar antibiótico com espectro para GRAM-positivos.",
      "(C) O quadro é compatível com gengivoestomatite herpética primária e deve-se prescrever analgesia adequada, hidratação oral, medidas gerais e considerar aciclovir em casos específicos.",
      "(D) O quadro é compatível com herpangina, e o vírus coxsackie é o agente etiológico mais relacionado a esse quadro; deve-se prescrever analgesia adequada e hidratação oral.",
      "(E) Escarlatina é o diagnóstico mais provável, considerando febre, hiperemia oral e adenomegalia; deve-se prescrever penicilina benzatina como tratamento inicial."
    ],
    "correctAnswer": 2,
    "explanation": "Criança pequena com febre alta, irritabilidade, recusa alimentar, gengivite difusa com sangramento e vesículas e úlceras espalhadas por lábios, língua, palato e gengiva: gengivoestomatite herpética primária (HSV-1). O tratamento é de suporte (analgesia, hidratação); o aciclovir oral, se iniciado nos primeiros dias, encurta o quadro e é considerado em casos selecionados.",
    "commentary": "Corticoide tópico (A): pode piorar a infecção herpética.\n\nCultura e antibiótico (B): o quadro é viral.\n\nHerpangina (D): lesões restritas à orofaringe posterior (palato mole, pilares), sem gengivite.\n\nEscarlatina (E): exantema áspero, língua em framboesa e faringite, sem úlceras orais difusas.",
    "reference": "SBP — Tratado de Pediatria / AAP Red Book (2024)",
    "tags": [
      "infectologia pediátrica",
      "gengivoestomatite herpética",
      "herpes simples"
    ]
  },
  {
    "id": "hosbos2026-63",
    "topography": "15",
    "topic": "Imunização",
    "module": "Pediatria",
    "text": "Lactente, sexo feminino, com 40 dias de idade, é trazida ao ambulatório para consulta de rotina. Nascida a termo, com peso adequado, ela recebeu a vacina BCG com 4 dias de vida. Durante a consulta, a mãe aponta que há um pequeno nódulo indolor na região de aplicação da vacina, no braço direito, que evoluiu com uma úlcera de aproximadamente 6 mm, sem sinais de inflamação ao redor. Relata que o achado surgiu há cerca de 10 dias e tem evoluído lentamente. A mãe está preocupada e pergunta se é necessário tratar a lesão. A lactente encontra-se em bom estado geral, sem febre ou comprometimento sistêmico. Com base no caso apresentado, qual é a conduta mais apropriada em relação à lesão apontada pela mãe?",
    "options": [
      "(A) Iniciar antibioticoterapia tópica para evitar infecção bacteriana secundária associada à úlcera, com reavaliação em 7 dias.",
      "(B) Realizar biópsia da lesão suspeita e encaminhar para cultura, considerando a possibilidade de reação adversa grave à vacina.",
      "(C) Explicar à mãe que a evolução apresentada é esperada da vacina BCG, orientando sobre cuidados locais de limpeza e explicando que a lesão tende a cicatrizar espontaneamente.",
      "(D) Prescrever isoniazida para tratamento imediato, considerando a possibilidade de infecção por Mycobacterium bovis no sítio vacinal.",
      "(E) Indicar encaminhamento a um serviço especializado em imunologia, devido à suspeita de reação adversa à vacina com necessidade de avaliação de imunodepressão."
    ],
    "correctAnswer": 2,
    "explanation": "A evolução local esperada da BCG é: mácula ou nódulo nas primeiras semanas, que evolui para pústula e úlcera (até cerca de 1 cm) entre 5 e 12 semanas, com crosta e cicatriz em até 6 meses. Uma úlcera de 6 mm aos 40 dias é reação normal: orientar limpeza com água e sabão, sem curativos ou medicamentos.",
    "commentary": "Antibiótico tópico (A): não é necessário em reação normal.\n\nBiópsia e cultura (B): não há sinais de evento adverso.\n\nIsoniazida (D): só se trata evento adverso (úlcera > 1 cm persistente, abscesso, linfadenite supurada).\n\nEncaminhar à imunologia (E): só em eventos graves ou disseminados.",
    "reference": "Ministério da Saúde — Manual de Vigilância Epidemiológica de Eventos Supostamente Atribuíveis à Vacinação ou Imunização (2021)",
    "tags": [
      "imunização",
      "BCG",
      "eventos adversos pós-vacinação"
    ]
  },
  {
    "id": "hosbos2026-64",
    "topography": "10",
    "topic": "Raiva",
    "module": "Pediatria",
    "text": "Escolar, sexo masculino, de 9 anos, é levado à Unidade Básica de Saúde (UBS) após ter sofrido uma mordida superficial na região do antebraço esquerdo enquanto brincava com um gato desconhecido que apareceu na propriedade rural onde reside com a família. A mãe relata que o animal fugiu logo após o incidente, impossibilitando sua captura para observação. O exame físico revela uma lesão única, superficial, em região dorsal do pé esquerdo, próxima ao tornozelo, sem sinais de infecção inicial ou edema. A família informa que a criança nunca foi vacinada contra a raiva. A equipe médica discute a implementação das medidas de profilaxia antirrábica. Com base no quadro descrito e nas orientações atuais do Ministério da Saúde sobre profilaxia antirrábica, qual é a conduta mais adequada para este caso?",
    "options": [
      "(A) Higienização criteriosa da ferida, início de quatro doses de vacina antirrábica e administração de soro antirrábico.",
      "(B) Higienização da ferida, administração de quatro doses de vacina antirrábica sem necessidade de soro.",
      "(C) Higienização da ferida, administração de duas doses de vacina antirrábica sem necessidade de soro.",
      "(D) Higienização da ferida e administração de três doses de vacina antirrábica, acompanhadas de soroprofilaxia com imunoglobulina antirrábica.",
      "(E) Higienização da ferida e acompanhamento clínico do paciente, sem necessidade de vacinação, considerando a superficialidade da lesão."
    ],
    "correctAnswer": 1,
    "explanation": "Mordedura de gato, ferimento único e superficial em membro (acidente leve), com animal que fugiu e não pode ser observado. A conduta do Ministério da Saúde é lavar bem com água e sabão e aplicar 4 doses de vacina antirrábica (dias 0, 3, 7 e 14), sem soro.",
    "commentary": "Vacina e soro (A): o soro é reservado aos acidentes graves com animal não observável.\n\nDuas doses (C): esquema não usado em pós-exposição de não vacinado.\n\nTrês doses com soro (D): número de doses incorreto e soro desnecessário em acidente leve.\n\nSem vacinação (E): com animal não observável, a profilaxia é obrigatória, pela letalidade da raiva.",
    "reference": "Ministério da Saúde — Nota Técnica nº 8/2022 (profilaxia antirrábica humana) / Guia de Vigilância em Saúde",
    "tags": [
      "infectologia pediátrica",
      "raiva",
      "profilaxia antirrábica"
    ],
    "alert": "Atenção: o enunciado cita o antebraço e depois o dorso do pé. Pelo Ministério da Saúde, ferimentos em mãos, polpas digitais e planta dos pés são graves; a banca tratou a lesão como superficial em membro (acidente leve)."
  },
  {
    "id": "hosbos2026-65",
    "topography": "11",
    "topic": "Anemia ferropriva",
    "module": "Pediatria",
    "text": "Lactente, sexo feminino, de 2 meses de idade, nascida a termo (39 semanas) com peso ao nascimento de 3.200 g, comparece à consulta de puericultura para acompanhamento. A mãe relata está exclusivamente em aleitamento materno, apresenta bom ganho de peso (peso atual 5.100 g) e está ativa, sem intercorrências. A história pré-natal foi adequada, a mãe realizou suplementação com sulfato ferroso durante a gestação, e não há antecedentes familiares ou pessoais importantes. O parto ocorreu sem intercorrências. Na consulta, a mãe questiona sobre o momento adequado para a profilaxia com ferro e como realizar essa suplementação de maneira eficaz para prevenir anemia. Com base no caso apresentado e nas recomendações atuais da Sociedade Brasileira de Pediatria (SBP) sobre profilaxia com ferro, qual é a conduta correta?",
    "options": [
      "(A) Iniciar suplementação de ferro imediatamente, na dose de 1 mg/kg/dia, até o início da alimentação complementar, independentemente de o aleitamento ser exclusivo.",
      "(B) Postergar a suplementação de ferro até 6 meses de idade, uma vez que a lactente está ganhando peso adequadamente e está em aleitamento materno exclusivo.",
      "(C) Iniciar suplementação de ferro aos 3 meses de vida, na dose de 1 mg/kg/dia, somente para lactentes em aleitamento materno exclusivo.",
      "(D) Iniciar a suplementação de ferro aos 3 meses, na dose de 2 mg/kg/dia, independentemente do regime alimentar da criança.",
      "(E) Iniciar a suplementação de ferro a partir dos 6 meses, a não ser que a alimentação complementar seja rica em alimentos fontes de ferro biodisponível."
    ],
    "correctAnswer": 1,
    "explanation": "Pelo consenso da SBP de 2021, recém-nascidos a termo, com peso adequado e sem fatores de risco, recebem ferro profilático (1 mg/kg/dia) a partir dos 180 dias de vida até os 24 meses. Fatores de risco (prematuridade, baixo peso, clampeamento precoce do cordão, anemia materna) antecipam o início.",
    "commentary": "Iniciar já, independente do aleitamento (A): sem fatores de risco, a suplementação começa aos 6 meses.\n\nAos 3 meses apenas no aleitamento exclusivo (C): era a recomendação antiga; foi alterada.\n\nAos 3 meses com 2 mg/kg (D): dose e momento não correspondem ao lactente de baixo risco.\n\nA partir de 6 meses, salvo alimentação rica em ferro (E): a suplementação é recomendada mesmo com boa alimentação complementar.",
    "reference": "SBP — Consenso sobre anemia ferropriva: atualização 2021 (Departamentos de Nutrologia e Hematologia)",
    "tags": [
      "nutrologia pediátrica",
      "anemia ferropriva",
      "suplementação de ferro",
      "puericultura"
    ]
  },
  {
    "id": "hosbos2026-66",
    "topography": "7.2",
    "module": "Pediatria",
    "text": "Lactente de 2 meses, sexo masculino, é trazido ao ambulatório com queixa de lesões cutâneas desde o segundo mês de vida. A mãe relata o aparecimento de áreas avermelhadas com descamação fina no couro cabeludo e sobrancelhas. Nos últimos dias, surgiram lesões semelhantes em regiões retroauriculares e nas dobras axilares e inguinais, algumas associadas a crostas amareladas e aderentes. O bebê não apresenta febre, mantém bom estado geral e está em aleitamento materno exclusivo, sem antecedentes relevantes. Ao exame físico, nota-se, no couro cabeludo, áreas de placas eritematosas com descamação oleosa e crostas amareladas e, nas regiões retroauriculares e de dobras, placas eritematosas brilhantes, com descamação fina e discreto aspecto úmido. Com base no quadro clínico descrito, qual é o diagnóstico mais provável?",
    "options": [
      "(A) Dermatite atópica.",
      "(B) Dermatite de contato.",
      "(C) Candidíase mucocutânea disseminada.",
      "(D) Deficiência nutricional de zinco (acrodermatite enteropática).",
      "(E) Dermatite seborreica."
    ],
    "correctAnswer": 4,
    "explanation": "Lactente nos primeiros meses com placas eritematosas e descamação oleosa amarelada em couro cabeludo (crosta láctea), sobrancelhas, região retroauricular e dobras, sem prurido importante e em bom estado geral: dermatite seborreica infantil, autolimitada.",
    "commentary": "Dermatite atópica (A): pruriginosa, costuma começar após 2–3 meses, em face e superfícies extensoras, poupando as fraldas.\n\nDermatite de contato (B): restrita à área de contato com o agente.\n\nCandidíase disseminada (C): placas vermelho-vivas com lesões satélites, sem a descamação oleosa típica do couro cabeludo.\n\nAcrodermatite enteropática (D): lesões periorificiais e acrais com diarreia e alopecia, geralmente após o desmame.",
    "reference": "SBP — Tratado de Pediatria / Sociedade Brasileira de Dermatologia",
    "tags": [
      "dermatologia pediátrica",
      "dermatite seborreica"
    ]
  },
  {
    "id": "hosbos2026-67",
    "topography": "11",
    "topic": "Desnutrição",
    "module": "Pediatria",
    "text": "Pré-escolar, sexo masculino, com 4 anos é trazido ao ambulatório para avaliação devido a “fraqueza” e “queda de cabelo”, referidas pela mãe ao longo dos últimos meses. A mãe relata que perdeu o hábito de levar a filha às consultas de rotina em razão de dificuldades financeiras e que, em casa, a alimentação predominante é baseada em arroz, macarrão e café com leite, com consumo muito restrito de frutas, legumes e proteínas. A criança tem apresentado infecções respiratórias frequentes e cansaço durante brincadeiras. Ao exame físico, a criança encontra-se em regular estado geral, hipoativa, com palidez cutânea e mucosa evidente, além de cabelos quebradiços e finos, unhas com descamação e edema frio de membros inferiores ++/4+ com cacifo. A avaliação antropométrica mostra: Peso para a Idade (P/I): abaixo do escore Z –3; Estatura para a Idade (E/I): entre os escores Z –2 e –3; Peso para a Estatura (P/E): abaixo do escore Z –3; IMC para a Idade (IMC/I): abaixo do escore Z –3. Com base no quadro descrito, qual é a classificação nutricional dessa criança de acordo com os critérios da Organização Mundial da Saúde (OMS)?",
    "options": [
      "(A) Peso adequado para a estatura, com desnutrição leve em razão do escore E/I estar entre –2 e –3.",
      "(B) Desnutrição leve, considerando que há envolvimento apenas parcial de parâmetros antropométricos com sinais clínicos leves.",
      "(C) Desnutrição aguda, acompanhada de magreza de déficit estatural significativo.",
      "(D) Desnutrição grave com sinais clínicos de deficiência proteico-calórica.",
      "(E) Baixo peso para idade e magreza acentuada, não sendo possível o diagnóstico de desnutrição com os dados apresentados."
    ],
    "correctAnswer": 3,
    "explanation": "Peso para estatura e IMC abaixo de −3 escores Z indicam magreza acentuada (desnutrição aguda grave). A presença de edema bilateral com cacifo, alterações de cabelos e unhas e palidez indica forma grave com componente edematoso (kwashiorkor ou kwashiorkor-marasmático). Trata-se de desnutrição grave.",
    "commentary": "Peso adequado para a estatura (A): o P/E está abaixo de −3 escores Z.\n\nDesnutrição leve (B): os índices estão abaixo de −3, e há edema, sinal de gravidade.\n\nDesnutrição aguda com déficit estatural (C): descreve parte do quadro, mas omite a gravidade clínica com edema.\n\nSem diagnóstico possível (E): os dados bastam para o diagnóstico de desnutrição grave.",
    "reference": "OMS — Child Growth Standards / Ministério da Saúde — Manual de atendimento da criança com desnutrição grave",
    "tags": [
      "nutrologia pediátrica",
      "desnutrição",
      "kwashiorkor",
      "antropometria"
    ]
  },
  {
    "id": "hosbos2026-68",
    "topography": "15",
    "topic": "Saúde da criança",
    "module": "Pediatria",
    "text": "Adolescente, sexo masculino, 14 anos, é trazido à consulta pelos pais devido a uma mudança abrupta de comportamento nas últimas semanas. Eles relatam que o menino, anteriormente sociável e com bom desempenho escolar, tornou-se retraído, evitou atividades em grupo, demonstrou resistência a ir à escola e passou a apresentar episódios de choro frequente. A mãe menciona que o filho parece estar constantemente checando o celular, com expressões de ansiedade, mas evita compartilhar o que está acontecendo. Após muita insistência, ele revelou que está sendo alvo de mensagens ofensivas e humilhantes em redes sociais, por parte de colegas de classe, que começaram há dois meses e intensificaram-se após ele postar uma foto em um perfil privado. As mensagens incluem insultos sobre sua aparência, ameaças veladas e uso de imagens editadas para ridicularizá-lo. A família está muito preocupada com sinais de fadiga extrema, insônia e uma diminuição no interesse por atividades que João antes apreciava. Com base no caso apresentado, assinale a alternativa correta.",
    "options": [
      "(A) A orientação deve ser para que os pais bloqueiem o acesso do adolescente às redes sociais e o incentivem a se distanciar das tecnologias digitais para minimizar o impacto emocional e os riscos futuros.",
      "(B) Deve-se informar que as alterações de comportamento são esperadas durante a adolescência, que a resolução de conflitos é tarefa inerente ao desenvolvimento na adolescência.",
      "(C) É desejável a realização imediata de uma notificação às autoridades policiais sobre os episódios de cyberbullying e a recomendação de restrição dos agressores no ambiente escolar, medida que será suficiente para resolução do sofrimento psíquico do adolescente.",
      "(D) Sugere-se encaminhar o adolescente para acompanhamento psicológico, possibilitando um espaço seguro para abordar o impacto emocional do cyberbullying e orientar os pais sobre estratégias de suporte e proteção.",
      "(E) Deve-se restringir o adolescente temporariamente ao ambiente domiciliar para evitar maior exposição e manter vigilância constante sobre suas interações virtuais."
    ],
    "correctAnswer": 3,
    "explanation": "Adolescente vítima de cyberbullying com sintomas depressivos e ansiosos (isolamento, choro, insônia, anedonia, recusa escolar). A conduta é acolher, encaminhar para acompanhamento psicológico e orientar os pais sobre suporte e proteção, avaliando risco de suicídio e envolvendo a escola.",
    "commentary": "Bloquear as redes sociais (A): pode isolar ainda mais e não trata o sofrimento.\n\nAlterações esperadas da adolescência (B): minimiza um quadro de sofrimento psíquico importante.\n\nNotificação policial como medida suficiente (C): as medidas legais e escolares podem ser necessárias, mas não resolvem o sofrimento sozinhas.\n\nRestringir ao domicílio (E): aumenta o isolamento.",
    "reference": "SBP — Manual de Orientação: Saúde de crianças e adolescentes na era digital (2016, atualização 2019)",
    "tags": [
      "hebiatria",
      "cyberbullying",
      "saúde mental na adolescência"
    ]
  },
  {
    "id": "hosbos2026-69",
    "topography": "11",
    "module": "Pediatria",
    "text": "Lactente do sexo feminino, 3 meses de idade, é trazida ao pronto-socorro com queixa de tosse há 10 dias, que piorou nos últimos 3 dias. A mãe relata múltiplos episódios de tosse paroxística, seguidos de esforço respiratório intenso e cianose facial, com duração de 30 a 60 segundos. Não houve febre, mas a criança evoluiu com dificuldade alimentar e engasgos devido aos episódios frequentes de tosse. Antecedentes perinatais sem intercorrências, sendo a gestação a termo com parto vaginal. Ao exame físico, a paciente está ativa, porém apresenta taquipneia (FR: 60 irpm), cianose perioral intermitente e dessaturação durante um episódio de tosse observado (SpO₂: 88%). Ausculta pulmonar com murmúrio vesicular preservado, sem sibilos ou estertores. Exame cardiovascular sem alterações. Exames laboratoriais revelam hemoglobina de 10,2 g/dL, hematócrito de 32%, leucocitose com 18.500/mm³ (80% linfócitos). Assinale a alternativa correta sobre a doença mais provável dessa criança.",
    "options": [
      "(A) A doença é causada por um agente viral e já existe disponibilidade de imunização passiva para o micro-organismo causador.",
      "(B) A doença é causada por um agente bacteriano e existe possibilidade de imunização passiva da mãe durante a gestação, visando à proteção do bebê ao nascimento.",
      "(C) A imunização ativa para essa doença deve ser realizada com uma vacina atenuada e deve ser administrada em 3 doses no esquema básico.",
      "(D) A doença não é causada por um agente infeccioso, e a investigação com exames de imagem pode elucidar a causa desse quadro que a criança apresenta.",
      "(E) A realização de PCR em secreção de nasofaringe frequentemente identifica o agente causador dessa doença, e a conduta também envolve profilaxia de comunicantes."
    ],
    "correctAnswer": 4,
    "explanation": "Lactente de 3 meses com tosse paroxística, cianose, sem febre, ausculta normal e leucocitose com linfocitose (> 10.000 linfócitos): coqueluche (Bordetella pertussis). O diagnóstico é confirmado por PCR ou cultura de secreção de nasofaringe, e a conduta inclui macrolídeo (azitromicina) e quimioprofilaxia dos comunicantes.",
    "commentary": "Agente viral com imunização passiva (A): o agente é bacteriano.\n\nImunização passiva da mãe (B): a gestante recebe dTpa, imunização ativa; a proteção transferida ao bebê pelos anticorpos é que é passiva.\n\nVacina atenuada em 3 doses (C): a vacina pertussis é inativada (acelular ou de células inteiras na penta).\n\nCausa não infecciosa (D): o quadro é típico de coqueluche.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde (coqueluche) / SBP",
    "tags": [
      "infectologia pediátrica",
      "coqueluche",
      "pertussis"
    ]
  },
  {
    "id": "hosbos2026-70",
    "topography": "3.1",
    "topic": "Constipação intestinal",
    "module": "Pediatria",
    "text": "Escolar, sexo feminino, com 7 anos é trazida ao ambulatório pelos pais com queixa de “diarreia constante” há cerca de 6 meses. Os responsáveis relatam que a criança frequentemente evacua pequenas quantidades de fezes pastosas, com odor muito forte, aproximadamente 3 a 4 vezes ao dia, sendo a maioria dos episódios observada nas roupas íntimas. Relatam que antes do início dessa “diarreia”, a paciente frequentemente se queixava de dor abdominal esporádica e dificuldade para evacuar. Negam febre, emagrecimento ou mudança na dieta. No histórico alimentar, a família menciona baixa ingestão de fibras e de líquidos. Ao exame físico, a paciente apresenta bom estado geral, está corada e hidratada. Peso e estatura adequados para a idade. Abdome levemente distendido, com massa palpável em fossa ilíaca esquerda, móvel e indolor. Ausculta abdominal revela peristalse normal. Exame retal demonstra fezes ressecadas no canal anal. Com base no quadro apresentado e no diagnóstico mais provável, qual a conduta inicial mais apropriada?",
    "options": [
      "(A) Solicitar colonoscopia para investigação de doença inflamatória intestinal, visto o quadro de evacuações frequentes associadas a massa abdominal.",
      "(B) Iniciar dieta isenta de glúten devido à suspeita de doença celíaca, mesmo sem perda de peso significativa ou alterações específicas.",
      "(C) Estabelecer o diagnóstico de constipação funcional, iniciar tratamento com laxantes osmóticos e plano educativo para intervenções na dieta e no hábito intestinal.",
      "(D) Prescrever antibiótico e probióticos para tratar uma possível disbiose intestinal associada ao padrão de “diarreia crônica”.",
      "(E) Realizar o tratamento com um antiparasitário de amplo espectro, com controle laboratorial com exame protoparasitológico de fezes após cerca de 15 dias da administração da medicação."
    ],
    "correctAnswer": 2,
    "explanation": "Criança com história de dor abdominal e dificuldade para evacuar, seguida de perdas fecais nas roupas (escape fecal por transbordamento), massa fecal palpável e fezes endurecidas no reto: constipação funcional com impactação fecal e incontinência por transbordamento. O tratamento é desimpactação e manutenção com laxante osmótico (polietilenoglicol), educação e treino de hábito intestinal.",
    "commentary": "Colonoscopia por DII (A): não há sinais de alarme (sangue, perda de peso, febre).\n\nDieta sem glúten (B): não se trata doença celíaca sem diagnóstico.\n\nAntibiótico e probiótico (D): não há infecção; a \"diarreia\" é transbordamento.\n\nAntiparasitário (E): não explica o quadro.",
    "reference": "ESPGHAN/NASPGHAN Guideline: Functional constipation in infants and children (2014) / Critérios de Roma IV",
    "tags": [
      "gastroenterologia pediátrica",
      "constipação funcional",
      "encoprese"
    ]
  },
  {
    "id": "hosbos2026-71",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "Lactente do sexo masculino, com 5 meses de idade, previamente saudável, é levado ao pronto-socorro após dois dias de evolução com aumento progressivo de esforço respiratório, tosse seca e febre baixa (37,8 ºC). Os pais relatam que ele tem ingerido menor volume de leite nas últimas 24 horas e está mais sonolento. Ao exame físico, a criança apresenta taquipneia (FR: 70 irpm), tiragem subcostal, batimento de asa de nariz e cianose perioral. A ausculta pulmonar revela sibilos e estertores difusos. Saturação periférica de oxigênio: 86% em ar ambiente. Gasometria arterial: pH: 7,25; PaCO₂: 58 mmHg; HCO₃⁻: 22 mmol/L. A radiografia de tórax mostra discreta hiperinsuflação pulmonar. Com base no caso descrito, qual a conduta mais apropriada?",
    "options": [
      "(A) Iniciar tratamento imediato com antibióticos de amplo espectro devido à suspeita de pneumonia bacteriana associada à insuficiência respiratória.",
      "(B) Realizar inalação com broncodilatadores de repetição, devido à presença de sibilos e um padrão gasométrico preocupante de hipercapnia causado pela constrição brônquica.",
      "(C) Iniciar suporte com oxigenioterapia, que poderá ser com um cateter nasal de alto fluxo, pois a criança apresenta sinais claros de insuficiência respiratória.",
      "(D) Avaliar a presença refluxo gastroesofágico com aspiração secundária como causa principal do quadro clínico, com início de dieta por sonda nasogástrica.",
      "(E) Correção da acidose metabólica e hidratação da criança associada à oxigenioterapia com máscara de Venturi."
    ],
    "correctAnswer": 2,
    "explanation": "Lactente com provável bronquiolite e sinais de insuficiência respiratória (taquipneia, tiragem, batimento de asa de nariz, cianose, SatO₂ 86%, acidose respiratória com PaCO₂ 58). A prioridade é suporte com oxigênio, e o cateter nasal de alto fluxo é opção adequada, com vigilância para necessidade de ventilação.",
    "commentary": "Antibiótico de amplo espectro (A): o quadro é viral (radiografia com hiperinsuflação, sem consolidação).\n\nBroncodilatador de repetição (B): não é recomendado de rotina na bronquiolite; a hipercapnia decorre da obstrução bronquiolar e fadiga, não do broncoespasmo responsivo.\n\nRefluxo com aspiração (D): não explica o quadro agudo.\n\nCorrigir acidose metabólica (E): a acidose é respiratória (bicarbonato normal).",
    "reference": "SBP — Diretrizes para o manejo da infecção pelo VSR (2017) / AAP Bronchiolitis Guideline (2014)",
    "tags": [
      "pneumologia pediátrica",
      "bronquiolite viral aguda",
      "insuficiência respiratória",
      "cateter nasal de alto fluxo"
    ]
  },
  {
    "id": "hosbos2026-72",
    "topography": "11",
    "topic": "Icterícia neonatal",
    "module": "Pediatria",
    "text": "Lactente de 25 dias, sexo masculino, é trazido ao pronto-socorro devido à persistência de icterícia desde alta da maternidade com 48 horas de vida. A mãe relata que as fezes estão mais claras do que as eliminadas na primeira semana de vida e que a urina tem apresentado coloração intensa, amarelada, desde o nascimento. O bebê encontra-se em aleitamento materno exclusivo, mas a mãe apresenta muitas dúvidas e insegurança sobre a amamentação exclusiva. A história gestacional e obstétrica foi sem alterações, com parto vaginal a termo e peso ao nascimento de 3.200 g. Ao exame, o lactente apresenta bom estado geral, peso de 3.650 g, icterícia em pele e escleróticas e fígado palpável a 2 cm do rebordo costal direito, com borda lisa e indolor. Não há esplenomegalia ou outros achados. Exames laboratoriais da emergência revelam bilirrubina total de 8,5 mg/dL (com 7,0 mg/dL de bilirrubina direta) e hemograma sem sinais de hemólise. Com base no quadro clínico apresentado, assinale a alternativa correta.",
    "options": [
      "(A) Deve-se realizar um teste de exclusão do leite materno por um curto período de 48–72 horas, para melhorar o quadro provável de icterícia associada ao leite materno.",
      "(B) Sugere-se tranquilizar a mãe sobre a evolução habitual da icterícia neonatal, estimulando os banhos de sol, além de verificar a técnica de amamentação, pois o quadro indica possibilidade de desidratação consequente das dificuldades na mamada.",
      "(C) Deve-se solicitar investigação imediata com ultrassonografia abdominal e encaminhamento para serviço especializado para confirmar a suspeita de atresia de vias biliares, pois a cirurgia precoce é imprescindível para melhor prognóstico.",
      "(D) Sugere-se a dosagem de G6PD, a re-checagem do teste do pezinho e a tipagem sanguínea da mãe e da criança; diante desses exames normais, o diagnóstico provável será de colestase neonatal idiopática.",
      "(E) Deve-se internar a criança para realização de fototerapia e observação mais sistemática da amamentação e aceitação alimentar dessa criança, pois a evolução ponderal e o estado de hidratação são preocupantes."
    ],
    "correctAnswer": 2,
    "explanation": "Icterícia persistente após 14 dias com bilirrubina direta elevada (> 1 mg/dL ou > 20% da total), acolia e colúria, com hepatomegalia: colestase neonatal. A principal hipótese a excluir é atresia de vias biliares, cujo prognóstico depende da portoenterostomia de Kasai antes de 60 dias. Investigação e encaminhamento devem ser imediatos.",
    "commentary": "Suspensão do leite materno (A): a icterícia do leite materno é de bilirrubina indireta.\n\nTranquilizar e banho de sol (B): icterícia colestática nunca é fisiológica, e banho de sol não é tratamento.\n\nG6PD e tipagem (D): investigam hemólise (bilirrubina indireta); colestase neonatal idiopática é diagnóstico de exclusão após afastar atresia.\n\nFototerapia (E): não tem papel na hiperbilirrubinemia direta.",
    "reference": "SBP — Colestase neonatal (Alerta Amarelo) / NASPGHAN-ESPGHAN Guideline: cholestatic jaundice in infants (2017)",
    "tags": [
      "gastroenterologia pediátrica",
      "colestase neonatal",
      "atresia de vias biliares"
    ]
  },
  {
    "id": "hosbos2026-73",
    "topography": "9",
    "topic": "Anemia falciforme",
    "module": "Pediatria",
    "text": "Adolescente, sexo feminino, de 14 anos, portadora de anemia falciforme, é trazida ao pronto-socorro devido a fadiga intensa, sonolência e palidez progressiva nos últimos dois dias. Os pais relatam que ela não apresenta dores, febre ou outros sintomas associados no momento, mas destacam que há cerca de uma semana a paciente apresentou um quadro viral leve, com febre baixa e coriza, que se resolveu espontaneamente. No exame físico, observa-se palidez acentuada, frequência cardíaca de 124 bpm e pressão arterial de 95 x 60 mmHg, sem sinais de icterícia ou hepatoesplenomegalia. Hemograma inicial demonstra hemoglobina de 4,5 g/dL (valor prévio basal 8,0 g/dL), reticulócitos de 0,1% e ausência de outras alterações significativas. Com base no caso clínico apresentado, qual condição associada à infecção por parvovírus B19 é a mais provável no contexto desta paciente?",
    "options": [
      "(A) Crise aplástica.",
      "(B) Sequestro esplênico.",
      "(C) Crise de dor vaso-oclusiva.",
      "(D) Síndrome torácica aguda.",
      "(E) Hemólise crônica exacerbada."
    ],
    "correctAnswer": 0,
    "explanation": "Paciente com anemia falciforme, quedas abruptas da hemoglobina (8 para 4,5 g/dL) com reticulocitopenia (0,1%) após quadro viral: crise aplástica transitória pelo parvovírus B19, que infecta os precursores eritroides. O tratamento é transfusão de concentrado de hemácias.",
    "commentary": "Sequestro esplênico (B): anemia aguda com esplenomegalia e reticulocitose.\n\nCrise vaso-oclusiva (C): dor é o sintoma principal.\n\nSíndrome torácica aguda (D): dor torácica, febre e infiltrado pulmonar.\n\nHemólise exacerbada (E): cursa com reticulocitose e icterícia.",
    "reference": "Ministério da Saúde — Doença falciforme: condutas básicas para tratamento (2012)",
    "tags": [
      "hematologia pediátrica",
      "doença falciforme",
      "crise aplástica",
      "parvovírus B19"
    ]
  },
  {
    "id": "hosbos2026-74",
    "topography": "14",
    "topic": "Anafilaxia",
    "module": "Pediatria",
    "text": "Durante um plantão, uma criança, sexo feminino, com 7 anos, é trazida pela mãe após o início súbito de sintomas após a ingestão de um bolo contendo amendoim durante uma festa escolar. A mãe relata que a criança rapidamente apresentou vômito, coceira intensa no corpo, dificuldade para respirar e confusão mental. O exame físico inicial revela uma criança agitada, com extensas placas eritematosas e urticária difusa, edema de lábios e língua, estridor respiratório audível, além de sibilos difusos à ausculta pulmonar. Os sinais vitais incluem: frequência cardíaca de 158 bpm, frequência respiratória de 38 irpm, pressão arterial de 78 x 56 mmHg, saturação de oxigênio de 88% em ar ambiente. Com base no caso clínico apresentado e nas recomendações atuais, qual conduta é mais apropriada como prioridade inicial?",
    "options": [
      "(A) Epinefrina, na dose de 0,1 mg/kg, por via subcutânea, com reforço a cada 30 minutos caso os sintomas persistam.",
      "(B) Infusão de solução fisiológica 0,9%, na dose de 10 mL/kg, por via intravenosa, para reversão rápida do choque hipovolêmico.",
      "(C) Corticosteroide sistêmico (hidrocortisona), na dose de 100 mg, por via intravenosa, para prevenir recorrência dos sintomas após estabilização inicial.",
      "(D) Epinefrina; dose: 0,01 mg/kg, por via intramuscular, com aplicação no músculo vasto lateral da coxa.",
      "(E) Nebulização oxigênio e salbutamol (dose: 2,5 mg), como intervenção inicial prioritária para aliviar sintomas respiratórios e reduzir o estridor e melhora da oximetria."
    ],
    "correctAnswer": 3,
    "explanation": "Anafilaxia (urticária, angioedema, estridor, sibilos, hipotensão e hipoxemia após amendoim). A primeira e mais importante medida é epinefrina intramuscular no vasto lateral da coxa, 0,01 mg/kg (máximo 0,3 mg na criança), repetível a cada 5–15 minutos.",
    "commentary": "Epinefrina subcutânea 0,1 mg/kg (A): a via subcutânea tem absorção lenta, e a dose é dez vezes maior.\n\nSoro fisiológico 10 mL/kg (B): a expansão (10–20 mL/kg) é adjuvante, não a prioridade; e o choque é distributivo.\n\nCorticoide (C): não trata a fase aguda.\n\nSalbutamol (E): alivia o broncoespasmo, mas não substitui a epinefrina.",
    "reference": "World Allergy Organization Anaphylaxis Guidance (2020) / ASBAI — Guia de anafilaxia",
    "tags": [
      "emergência pediátrica",
      "anafilaxia",
      "epinefrina"
    ]
  },
  {
    "id": "hosbos2026-75",
    "topography": "14",
    "topic": "Parada cardiorrespiratória",
    "module": "Pediatria",
    "text": "Escolar, sexo masculino, com 7 anos é rapidamente levado ao pronto-socorro após ser encontrado inconsciente na piscina de casa. Familiares informam que ele foi observado submerso por cerca de 5 minutos até ser resgatado, com coloração pálida e ausência de movimento respiratório espontâneo. No local, a equipe de socorristas iniciou as compressões torácicas e a ventilação assistida com ambu. Ao chegar ao hospital, em um trajeto de cerca de 5 minutos, o paciente permanece em parada cardiorrespiratória (PCR). A equipe de atendimento inicia imediatamente o protocolo de ressuscitação, enquanto prepara os medicamentos e os dispositivos necessários para o manejo avançado.\n\nCom base nas recomendações mais atuais sobre o manejo da parada cardiorrespiratória em pediatria, assinale a alternativa correta.",
    "options": [
      "(A) A realização de manobras de reanimação em casos de afogamento deve ser desestimulada por mais de 10 minutos após identificação da parada cardiorrespiratória, pelo maior risco de dano neurológico.",
      "(B) Durante a ressuscitação, a frequência de compressões torácicas deve ser de, pelo menos, 120 por minuto para maximizar o retorno da circulação espontânea e a perfusão coronariana.",
      "(C) Sugere-se que a intubação orotraqueal dessa criança seja realizada através da sequência rápida de intubação, para que as pré-medicações amplifiquem a proteção neurológica e evitem eventos complicadores do procedimento.",
      "(D) Após a monitorização dessa criança, a administração de epinefrina deverá ser o mais precoce possível se for identificado o ritmo de atividade elétrica sem pulso.",
      "(E) A cânula de escolha para realização da intubação orotraqueal nessa criança será, idealmente, sem balonete (cuff), cuja inserção deverá ser facilitada com a realização de pressão cricoide que evita regurgitação da criança."
    ],
    "correctAnswer": 3,
    "explanation": "Na parada cardiorrespiratória pediátrica com ritmo não chocável (atividade elétrica sem pulso ou assistolia), a epinefrina (0,01 mg/kg IV ou IO) deve ser dada o mais precocemente possível, idealmente nos primeiros 5 minutos, e repetida a cada 3–5 minutos.",
    "commentary": "Desestimular RCP após 10 minutos no afogamento (A): no afogamento, sobretudo em água fria, a reanimação pode ser prolongada.\n\nPelo menos 120 compressões por minuto (B): a frequência recomendada é 100–120/min.\n\nSequência rápida de intubação (C): em PCR não se usam sedativos nem bloqueadores; intuba-se sem interromper as compressões.\n\nCânula sem balonete com pressão cricoide (E): tubos com balonete são preferidos, e a pressão cricoide de rotina não é recomendada.",
    "reference": "AHA Pediatric Advanced Life Support (PALS) Guidelines (2020)",
    "tags": [
      "emergência pediátrica",
      "parada cardiorrespiratória",
      "afogamento",
      "PALS"
    ]
  },
  {
    "id": "hosbos2026-76",
    "topography": "14",
    "topic": "Sepse e choque séptico",
    "module": "Pediatria",
    "text": "Lactente, sexo feminino, com 18 meses, sexo feminino, sem doenças prévias, apresenta quadro febril de até 39,5 ºC, tosse e prostração, há dois dias. Há 1 dia apresenta-se letárgica e apresentou episódio de crise convulsiva tônico-clônica generalizada com duração de cerca de 5 minutos quando chegou ao pronto-socorro. Na sala de emergência, após administração de uma dose de diazepan, por via retal, houve cessação da crise convulsiva e foi possível obter um acesso venoso periférico. Na avaliação sistematizada em sala de emergência, a paciente apresentava os seguintes dados de exame físico e monitorização: A: via aérea pérvia. B: murmúrio vesicular presente sem ruídos adventícios, boa expansibilidade, FR: 48 ipm. C: FC 158 bpm, BRNF sem sopros, tempo perfusão periférica de 5 segundos, pulsos finos e PA 68 x 40 mmHg. D: alterna sonolência e chama pela mãe, abre os olhos quando chamada, e retira o membro ao toque e estímulo doloroso. Pupilas isofotorreagentes. Glicemia capilar de 70 mg/dL. E: sem anormalidades percebidas na exposição. A criança é rapidamente encaminhada à Unidade de Terapia Intensiva. Assinale a alternativa que apresenta a conduta mais apropriada e urgente nesse momento.",
    "options": [
      "(A) Reverter os efeitos centrais do benzodiazepínico com flumazenil para melhorar o estado neurológico e, em seguida, iniciar expansão volêmica com solução salina a 0,9% em bolus de 20 mL/kg.",
      "(B) Iniciar suporte ventilatório não invasivo devido à taquipneia, prescrever dexametasona para reduzir o edema cerebral após a convulsão e avaliar a necessidade de expansão volêmica com solução salina a 0,9% somente se a pressão arterial cair abaixo dos valores de choque compensado.",
      "(C) Realizar intubação orotraqueal imediata para proteção de via aérea devido à disfunção neurológica, iniciar vasopressores em infusão periférica contínua e aguardar os resultados dos exames laboratoriais antes de prescrever antimicrobianos.",
      "(D) Administrar bolus de solução salina 0,9%, 20 mL/kg em cerca de 30 minutos, administrar glicose, e iniciar antibioticoterapia empírica de amplo espectro somente após a coleta de hemoculturas e cultura de LCR para identificar o patógeno.",
      "(E) Administrar bolus inicial de cristaloide balanceado de 20 mL/kg em 5–10 minutos, coletar hemoculturas e, sem aguardar seu resultado, iniciar antibioticoterapia empírica de amplo espectro por via endovenosa o mais rapidamente possível."
    ],
    "correctAnswer": 4,
    "explanation": "Criança febril, letárgica, com tempo de enchimento capilar de 5 segundos, pulsos finos, taquicardia e hipotensão: choque séptico (possível meningite ou pneumonia). Na primeira hora: bolus de cristaloide de 10–20 mL/kg em 5–10 minutos com reavaliação, hemoculturas e antibiótico de amplo espectro o mais rápido possível, sem esperar resultados.",
    "commentary": "Flumazenil (A): pode desencadear convulsões e não trata o choque.\n\nVNI, dexametasona e volume só se a PA cair (B): a criança já está hipotensa; não há indicação de dexametasona.\n\nIntubação, vasopressor e aguardar exames para antibiótico (C): o antibiótico não deve esperar resultados.\n\nBolus em 30 minutos e antibiótico após LCR (D): o bolus deve ser rápido, e a punção lombar não deve atrasar o antibiótico em criança instável.",
    "reference": "Surviving Sepsis Campaign International Guidelines for Children (2020)",
    "tags": [
      "emergência pediátrica",
      "sepse",
      "choque séptico"
    ]
  },
  {
    "id": "hosbos2026-77",
    "topography": "11",
    "topic": "Cardiopatias congênitas",
    "module": "Pediatria",
    "text": "Após realizar a recepção de um recém-nascido do sexo masculino, nascido de uma mãe com 32 anos, primípara, após um pré-natal sem intercorrências, que foi termo (38 semanas e 5 dias), peso de nascimento de 3.400 g, com Apgar de primeiro minuto de 9, e quinto minuto de 10, o médico encaminhou para o alojamento conjunto. Cerca de 8 horas após o nascimento, a equipe de enfermagem informa que o bebê apresentou cansaço excessivo e cianose central intensa durante a mamada, sem melhora após posicionamento ou pausa para repouso. A oximetria de pulso revelou saturação de oxigênio de 75% no membro superior direito (pré-ductal) e 73% nos membros inferiores (pós-ductal). Exame físico revelou bulhas rítmicas normofonéticas, sem sopros evidentes, murmúrio vesicular bilateral preservado e frequência cardíaca de 160 bpm. A criança não apresenta tiragem, nem retração subdiafragmática. Qual a sua conduta e a hipótese diagnóstica mais provável?",
    "options": [
      "(A) Iniciar oxigenoterapia, pois trata-se, muito provavelmente de um desconforto respiratório transitório do RN.",
      "(B) Iniciar prostaglandina E1, pois trata-se, muito provavelmente, de um caso de transposição das grandes artérias.",
      "(C) Instalar cateter de alto fluxo umedecido, pois pode ser um quadro de bronquiolite.",
      "(D) Iniciar sildenafila, pois, possivelmente trata-se de hipertensão arterial pulmonar.",
      "(E) Não fazer nada e apenas observar por algumas horas, pois essa é uma reação normal da adaptação circulatória de recém-nascidos."
    ],
    "correctAnswer": 1,
    "explanation": "Recém-nascido a termo com cianose central intensa poucas horas após o nascimento, saturação muito baixa e semelhante em membros superior e inferior, sem desconforto respiratório e sem sopro: cardiopatia congênita cianótica dependente do canal arterial, sendo a transposição das grandes artérias a mais provável. A conduta é iniciar prostaglandina E1 para manter o canal aberto e encaminhar ao cardiologista (ecocardiograma, possível atriosseptostomia).",
    "commentary": "Taquipneia transitória (A): cursa com desconforto respiratório e melhora com oxigênio.\n\nBronquiolite (C): não ocorre nas primeiras horas de vida.\n\nHipertensão pulmonar com sildenafila (D): teria diferença pré e pós-ductal e geralmente doença pulmonar associada.\n\nObservar (E): cianose central com SatO₂ de 75% é emergência.",
    "reference": "SBP — Cardiopatias congênitas críticas no período neonatal / AHA Scientific Statement on neonatal congenital heart disease",
    "tags": [
      "neonatologia",
      "cardiopatia congênita",
      "transposição das grandes artérias",
      "prostaglandina"
    ]
  },
  {
    "id": "hosbos2026-78",
    "topography": "14",
    "topic": "Emergências pediátricas",
    "module": "Pediatria",
    "text": "Médico recebe, na sala de parto, RN com 41 semanas de idade gestacional, após uma gestação sem intercorrências; bolsa rota há 3 horas, com líquido amniótico com aspecto meconial. Imediatamente após o nascimento, o recém-nascido apresentava choro forte, tônus em flexão, cianose generalizada e superfície corporal coberta por mecônio em moderada quantidade. Dentre as condutas apresentadas, quais obrigatoriamente deverão ser realizadas para essa criança de acordo com as atuais recomendações da reanimação neonatal da Sociedade Brasileira de Pediatria?",
    "options": [
      "(A) Encaminhar ao berço de reanimação após clampeamento imediato do cordão e oferecer oxigênio inalatório suplementar.",
      "(B) Clampeamento oportuno do cordão umbilical após 60 segundos e avaliação da frequência cardíaca, do tônus e da respiração durante o contato pele a pele com a mãe.",
      "(C) Encaminhar para o contato pele a pele com a mãe e realizar aspiração de boca e nariz do excesso de secreções.",
      "(D) Encaminhar ao berço de reanimação e posicionar o pescoço em hiperextensão, para visualização direta da característica do mecônio em vias aéreas.",
      "(E) Encaminhar ao berço de reanimação e realizar ventilação com pressão positiva com balão e máscara com ar ambiente."
    ],
    "correctAnswer": 1,
    "explanation": "Recém-nascido com líquido meconial, mas vigoroso (choro forte e bom tônus) e com idade gestacional ≥ 34 semanas, segue a rotina do RN em boa vitalidade: clampeamento tardio do cordão (após 1 minuto) e contato pele a pele com a mãe, avaliando respiração, tônus e frequência cardíaca. Cianose generalizada logo ao nascer é esperada nos primeiros minutos.",
    "commentary": "Clampeamento imediato e oxigênio (A): o RN vigoroso não precisa de clampeamento imediato, e não se oferece O₂ inalatório de rotina.\n\nAspiração de boca e nariz (C): não é indicada de rotina no RN vigoroso.\n\nHiperextensão do pescoço para ver o mecônio (D): a aspiração traqueal sob visualização não é recomendada.\n\nVentilação com pressão positiva (E): só se houver apneia, respiração irregular ou FC < 100 bpm.",
    "reference": "SBP — Programa de Reanimação Neonatal: Diretrizes 2022 (RN ≥ 34 semanas)",
    "tags": [
      "neonatologia",
      "reanimação neonatal",
      "líquido meconial",
      "clampeamento do cordão"
    ]
  },
  {
    "id": "hosbos2026-79",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "O médico examina um recém-nascido (RN) a termo, saudável, nascido de parto vaginal, com 6 horas de vida, que ainda apresenta vérnix caseoso. A mãe, primípara, manifesta grande preocupação com a higiene do bebê e solicita orientações sobre os primeiros cuidados. Ela menciona ter ouvido de familiares que o bebê precisa de um banho imediato “para ficar limpo de verdade”, que o coto umbilical deve ser limpo com solução antisséptica e que será importante “banho de sol” para prevenir icterícia. Considerando as evidências científicas e as recomendações da Sociedade Brasileira de Pediatria (SBP), assinale a alternativa que apresenta a orientação mais adequada ao atender a mãe.",
    "options": [
      "(A) O primeiro banho deve ser realizado dentro das primeiras 12 horas de vida e não deve ser postergado após esse momento. A limpeza do coto umbilical com álcool 70% diariamente é fundamental, e o banho de sol pela manhã é eficaz para prevenir icterícia.",
      "(B) O banho de imersão é o mais indicado e pode ser feito diariamente com sabonetes tradicionais em barra, pois possuem pH neutro ideal para a pele do bebê. O coto umbilical deve ser limpo com álcool 70% e seco, e a hidratação da pele pode ser feita com cremes adequados à pele do bebê, que acalmam irritações.",
      "(C) É recomendado adiar o primeiro banho por no mínimo 6 horas e, idealmente, 24 horas, para preservar o vernix caseoso, que é protetor. Para a higiene, utilize sabonetes líquidos infantis com pH próximo a 5,5, e o coto umbilical deve ser mantido apenas limpo e seco, sem necessidade de antissépticos.",
      "(D) A pele do recém-nascido a termo já possui barreira epidérmica totalmente madura, sendo desnecessário o uso de hidratantes nas primeiras semanas de vida. Para o coto umbilical, o uso de clorexidina a 0,5% é sempre a melhor opção para evitar infecções, independentemente do local de nascimento.",
      "(E) Lenços umedecidos são a melhor opção para a limpeza diária na área da fralda, pois são mais práticos e não necessitam de enxágue, mesmo que contenham fragrâncias. O uso de óleos vegetais deve ser evitado, pois podem obstruir os poros da pele delicada do bebê."
    ],
    "correctAnswer": 2,
    "explanation": "A SBP recomenda adiar o primeiro banho por pelo menos 6 horas, idealmente 24 horas, preservando o vérnix caseoso (protetor e hidratante), usar sabonetes líquidos suaves com pH próximo a 5,5 e manter o coto umbilical limpo e seco, sem antissépticos em ambiente hospitalar adequado.",
    "commentary": "Banho nas primeiras 12 horas, álcool e banho de sol (A): o banho pode esperar, o álcool não é necessário e o banho de sol não é recomendado para icterícia.\n\nSabonete em barra com pH neutro e álcool (B): sabonetes em barra costumam ser alcalinos e o álcool não é necessário.\n\nBarreira madura e clorexidina sempre (D): a barreira ainda está em maturação; a clorexidina é recomendada em locais com alta mortalidade neonatal ou partos domiciliares.\n\nLenços com fragrância (E): fragrâncias irritam a pele do bebê.",
    "reference": "SBP — Departamento de Dermatologia: Cuidados com a pele do recém-nascido / OMS — Recommendations on postnatal care (2022)",
    "tags": [
      "neonatologia",
      "cuidados com o recém-nascido",
      "coto umbilical"
    ]
  },
  {
    "id": "hosbos2026-80",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Pediatria",
    "text": "Lactente com 2 meses de idade é encaminhado ao atendimento especializado por apresentar microcefalia e crises convulsivas de difícil controle. A mãe, adolescente e sem acompanhamento pré-natal, não relatou intercorrências relevantes durante a gestação, mas refere episódio de febre baixa e sintomas gripais no primeiro trimestre da gravidez. No exame de imagem, foram identificadas calcificações periventriculares ao redor dos ventrículos laterais, microcefalia e atraso no desenvolvimento neuropsicomotor. Nos exames complementares, o teste de triagem auditiva neonatal revelou perda auditiva neurossensorial bilateral. Estas alterações são mais compatíveis com infecção congênita causada por:",
    "options": [
      "(A) Citomegalovírus.",
      "(B) Toxoplasma gondii.",
      "(C) Treponema pallidum.",
      "(D) Herpesvírus.",
      "(E) Parvovírus B19."
    ],
    "correctAnswer": 0,
    "explanation": "Microcefalia, calcificações periventriculares, crises convulsivas e perda auditiva neurossensorial bilateral: quadro típico de infecção congênita por citomegalovírus. O CMV é a principal causa infecciosa de surdez neurossensorial congênita.",
    "commentary": "Toxoplasmose (B): as calcificações são difusas (parenquimatosas), com hidrocefalia e coriorretinite.\n\nSífilis (C): lesões ósseas, hepatoesplenomegalia, lesões cutâneas e rinite.\n\nHerpes (D): infecção geralmente perinatal, com lesões vesiculares, encefalite ou doença disseminada.\n\nParvovírus B19 (E): causa anemia fetal e hidropisia.",
    "reference": "SBP — Infecções congênitas (STORCH) / Ministério da Saúde — Orientações integradas para vigilância de infecções congênitas",
    "tags": [
      "neonatologia",
      "infecções congênitas",
      "citomegalovírus",
      "perda auditiva"
    ]
  },
  {
    "id": "hosbos2026-81",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Uma empresa fabricante de agrotóxicos desenvolveu suas atividades em uma cidade de porte médio durante aproximadamente 20 anos até 2020. Após denúncias feitas pelo sindicato de trabalhadores e pela associação de moradores de um dos condomínios próximo, foram realizadas investigações que revelaram contaminações do solo e do lençol freático por várias substâncias químicas, entre as quais organoclorados. Pretende-se identificar as repercussões sobre a saúde da população e dos trabalhadores da empresa decorrentes dessa exposição. Assinale a alternativa correta sobre o caso.",
    "options": [
      "(A) Um inquérito epidemiológico permitiria em curto espaço de tempo determinar quais doenças deveriam ser o foco de acompanhamento.",
      "(B) Um estudo de Coorte permitiria determinar o coeficiente de incidência de doenças e medidas diretas de risco.",
      "(C) Como a exposição a substâncias químicas teve início há mais de 20 anos, o único estudo com alto poder analítico seria caso-controle.",
      "(D) Um estudo ecológico teria um alto poder analítico, mas teria como desvantagem um alto custo financeiro.",
      "(E) Enquanto as possíveis doenças decorrentes de cada substância química envolvida não forem determinadas de forma precisa, não será possível realizar qualquer estudo de utilidade para a saúde coletiva."
    ],
    "correctAnswer": 1,
    "explanation": "O estudo de coorte (inclusive histórica, a partir de registros de exposição) acompanha expostos e não expostos e permite calcular a incidência de doenças em cada grupo e medidas diretas de risco (risco relativo, risco atribuível).",
    "commentary": "Inquérito epidemiológico (A): estudo transversal descreve prevalência, mas não define rapidamente o foco de acompanhamento nem a relação temporal.\n\nCaso-controle como único com alto poder analítico (C): a coorte, inclusive histórica, também tem alto poder analítico.\n\nEstudo ecológico com alto poder analítico (D): tem baixo poder analítico e baixo custo.\n\nNenhum estudo possível sem definir as doenças (E): estudos de coorte podem avaliar múltiplos desfechos.",
    "reference": "Medronho — Epidemiologia / Rouquayrol & Gurgel — Epidemiologia & Saúde",
    "tags": [
      "epidemiologia",
      "desenhos de estudo",
      "estudo de coorte",
      "saúde ambiental"
    ]
  },
  {
    "id": "hosbos2026-82",
    "topography": "10",
    "topic": "HIV/AIDS",
    "module": "Saúde Coletiva",
    "text": "A AIDS é uma das doenças que representa um dos maiores problemas de saúde pública da atualidade, em função de seu caráter pandêmico e de suas gravidades. Assinale a alternativa correta sobre essa doença.",
    "options": [
      "(A) Algumas condições de saúde, como a presença de algumas doenças sexualmente transmissíveis tais como, sífilis, herpes genital, cancro mole e verrugas, favorecem a transmissão do HIV.",
      "(B) O período de incubação para o aparecimento de sintomas e sinais da fase aguda costuma ser de aproximadamente 6 meses, e as doenças oportunistas aparecem de forma exuberante nesse período, chamando a atenção da pessoa infectada.",
      "(C) A transmissão vertical do HIV é uma etapa vencida no Brasil, pois a quimioprofilaxia com os antirretrovirais garante o controle dessa transmissão.",
      "(D) O período médio de janela imunológica do HIV é de aproximadamente 360 dias, período este em que a maioria dos indivíduos apresentará resultados positivos nos conjuntos de testes diagnósticos para a detecção da infecção pelo HIV.",
      "(E) O diagnóstico da fase aguda da doença por HIV é facilitado pela exuberância dos sintomas, pela viremia elevada e pela duração do quadro clínico, que habitualmente é longo, de até 30 dias."
    ],
    "correctAnswer": 0,
    "explanation": "Infecções sexualmente transmissíveis, sobretudo as ulcerativas (sífilis, herpes genital, cancro mole) e as que causam inflamação, rompem a barreira mucosa e recrutam células-alvo, aumentando a transmissão e a aquisição do HIV.",
    "commentary": "Incubação de 6 meses com oportunistas na fase aguda (B): a síndrome retroviral aguda surge em 2–4 semanas, e as doenças oportunistas aparecem anos depois, na fase avançada.\n\nTransmissão vertical vencida (C): apesar da queda, ainda ocorrem casos; a eliminação exige diagnóstico e tratamento no pré-natal.\n\nJanela de 360 dias (D): com os testes atuais, a janela é de cerca de 30 dias.\n\nFase aguda exuberante e fácil de diagnosticar (E): os sintomas são inespecíficos e autolimitados (1–4 semanas), e a fase aguda costuma passar despercebida.",
    "reference": "Ministério da Saúde — Manual Técnico para o Diagnóstico da Infecção pelo HIV (2018) / PCDT para Manejo da Infecção pelo HIV em Adultos",
    "tags": [
      "infectologia",
      "HIV",
      "IST",
      "epidemiologia"
    ]
  },
  {
    "id": "hosbos2026-83",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Em uma cadeia, quatro presos foram diagnosticados com catapora ou varicela. Para conter o surto, foram tomadas algumas medidas. Assinale a alternativa correta sobre a varicela e sobre esse surto.",
    "options": [
      "(A) A medida mais importante para conter o surto é proibir o contato de qualquer pessoa com as lesões dos infectados, que devem ficar isolados durante, pelo menos, 14 dias.",
      "(B) A principal preocupação nesse surto é prevenir, por meio de vacina, a evolução da varicela para herpes zoster nos acometidos, ambas as doenças causadas pelo Varicella-zoster vírus.",
      "(C) O diagnóstico da varicela só pode ser feito com o isolamento do vírus das lesões vesiculares durante os primeiros 10 dias da erupção.",
      "(D) A ocorrência do surto de varicela entre os presos citados deve ser contida fundamentalmente com o isolamento deles, pois a doença é autolimitada e a maioria evolui para a cura.",
      "(E) São medidas necessárias, embora não suficientes: suspensão das visitas e de outras atividades coletivas, aplicação de vacina em pessoas que tiveram contato próximo com os detentos infectados."
    ],
    "correctAnswer": 4,
    "explanation": "Em surtos de varicela em ambientes fechados, as medidas incluem isolamento dos casos até todas as lesões virarem crostas, suspensão de visitas e atividades coletivas, vacinação de bloqueio dos contatos suscetíveis (até 120 horas após a exposição) e imunoglobulina para contatos com contraindicação à vacina. Nenhuma medida isolada é suficiente.",
    "commentary": "Isolamento por 14 dias proibindo contato com as lesões (A): a transmissão é sobretudo respiratória, e o isolamento dura até as lesões virarem crostas.\n\nVacinar para evitar evolução para zóster (B): o objetivo da vacina no surto é proteger contatos suscetíveis.\n\nDiagnóstico só por isolamento viral (C): o diagnóstico é clínico-epidemiológico.\n\nApenas isolamento por ser autolimitada (D): adultos têm mais complicações, e o isolamento sozinho não contém o surto.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde (varicela)",
    "tags": [
      "vigilância epidemiológica",
      "varicela",
      "surto",
      "vacinação de bloqueio"
    ]
  },
  {
    "id": "hosbos2026-84",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Saúde Coletiva",
    "text": "Uma unidade de emergência do SUS recebe durante um período de uma hora os seguintes casos: 1. Joel, que estava descansando em sua casa após o trabalho no campo e havia sido picado por uma cobra. 2. Dina, empregada doméstica, que voltava para a sua casa após o trabalho e torceu o pé ao descer do ônibus. 3. O motorista de taxi Sérgio, que havia colidido com outro carro no dia anterior, quando levava um passageiro ao aeroporto, começou a sentir dor no pescoço. 4. Luciana, estudante de 14 anos de idade, que voltava da escola e caiu, contundindo o joelho. 5. Leda, atendente de telemarketing, que havia caído no banheiro da empresa e torcido o pé. Assinale a alternativa correta sobre os casos a serem notificados ao SINAN.",
    "options": [
      "(A) Nenhum dos casos é de notificação compulsória como acidente de trabalho ao SINAN, pois são todos provavelmente do mercado informal.",
      "(B) Joel deve ter seu caso notificado por se tratar de acidente com animal peçonhento; e apenas Leda deve ter seu caso notificado como acidente de trabalho, por ter ocorrido na empresa.",
      "(C) Joel deve ter seu caso notificado por se tratar de acidente com animal peçonhento; Dina, Sérgio e Leda devem ter seus casos notificados como acidente de trabalho.",
      "(D) Joel deve ter seu caso notificado por se tratar de acidente com animal peçonhento; e apenas Sérgio e Leda devem ter seus casos notificados como acidente de trabalho, por terem sido vítimas de acidente típico.",
      "(E) Todos devem ter seus casos notificados no SINAN; Joel por se tratar de acidente com animal peçonhento; Dina, Sérgio e Leda por serem vítimas de acidente de trabalho; e Luciana por ser menor de idade."
    ],
    "correctAnswer": 2,
    "explanation": "Acidente com animal peçonhento é de notificação compulsória (Joel). Acidentes de trabalho incluem o típico (ocorrido no trabalho: Sérgio, Leda) e o de trajeto (no percurso entre casa e trabalho: Dina). Luciana, a caminho da escola, não sofreu acidente de trabalho.",
    "commentary": "Nenhum notificado (A): o vínculo formal não é critério de notificação de acidente de trabalho.\n\nApenas Leda (B): omite Sérgio (típico) e Dina (trajeto).\n\nApenas Sérgio e Leda (D): omite o acidente de trajeto de Dina.\n\nLuciana por ser menor (E): acidente a caminho da escola não é acidente de trabalho.",
    "reference": "Ministério da Saúde — Portaria de Consolidação nº 4/2017 (Lista Nacional de Notificação Compulsória) / Lei nº 8.213/1991",
    "tags": [
      "saúde do trabalhador",
      "acidente de trabalho",
      "notificação compulsória",
      "SINAN"
    ]
  },
  {
    "id": "hosbos2026-85",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Uma usuária de 57 anos de idade procura uma Unidade Básica de Saúde (UBS) com queixas de perda súbita de força, formigamento do lado esquerdo do corpo e certa dificuldade de falar desde que acordou, uma hora antes. Não tem antecedentes pessoais e nem familiares com hipertensão arterial ou outras doenças cardiovasculares. É acompanhada pela UBS por depressão após a morte de seu irmão, que ocorrera há 3 meses. Assinale a alternativa correta sobre alguns dos procedimentos corretos.",
    "options": [
      "(A) Ela deve ser examinada imediatamente por um cardiologista e um neurologista que teriam condições de fazer diagnóstico de um acidente vascular cerebral (AVC) ou infarto de miocárdio, ambos com indicação de encaminhamento para unidades de emergência.",
      "(B) Aplicar a escala de Cincinatti e Glasgow, viabilizar acesso endovenoso e descartar hipoglicemia, que pode simular um AVC, antes de encaminhar a usuária para uma unidade de emergência, pela ausência de antecedentes mórbidos correlatos.",
      "(C) Avaliar o estado psíquico da usuária, pois crises de ansiedade e depressão podem simular AVC e, nesse caso, não haveria necessidade de encaminhamento para uma unidade de emergência.",
      "(D) Verificar sinais vitais, aplicar a escala de Cincinatti e Glasgow e providenciar transferência para uma unidade de emergência com a hipótese diagnóstica de um (AVC) para realização de trombólise.",
      "(E) Mesmo com a hipótese diagnóstica de AVC, não há indicação para trombólise, pois o momento ideal para esse procedimento é de 40 minutos, e a paciente já teria mais tempo de quadro clínico."
    ],
    "correctAnswer": 3,
    "explanation": "Déficit neurológico súbito (fraqueza e parestesia de um lado do corpo, alteração da fala): suspeita de AVC. Na UBS, deve-se verificar sinais vitais e glicemia, aplicar escalas pré-hospitalares (Cincinnati) e Glasgow e transferir imediatamente para um serviço capaz de fazer tomografia e trombólise.\n\nComo os sintomas foram notados ao acordar, o início é contado a partir da última vez em que estava bem; a definição da trombólise cabe ao serviço de referência.",
    "commentary": "Aguardar cardiologista e neurologista (A): atrasa a transferência.\n\nAtrasar o encaminhamento pela ausência de antecedentes (B): a ausência de fatores de risco não afasta AVC.\n\nAtribuir à depressão e não encaminhar (C): o déficit focal agudo deve ser tratado como AVC até prova em contrário.\n\nJanela de 40 minutos (E): a janela da trombólise é de 4,5 horas.",
    "reference": "Ministério da Saúde — Linha de Cuidado do AVC no adulto (2020) / AHA/ASA Stroke Guidelines (2019)",
    "tags": [
      "atenção primária",
      "AVC",
      "rede de urgência e emergência"
    ]
  },
  {
    "id": "hosbos2026-86",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "No III Plano Nacional de Segurança Alimentar e Nutricional (2025-2027), o Ministério da Saúde, como membro do Conselho Nacional de Segurança Alimentar e Nutricional (Consea) e da Câmara Interministerial de Segurança Alimentar e Nutricional (Caisan), estabeleceu metas crescentes nesse período referentes a domicílios com risco de insegurança alimentar avaliado. Assinale a alternativa correta sobre essa ação.",
    "options": [
      "(A) O Ministério da Saúde contará com uma verba para contratar equipes para atingir as metas estabelecidas.",
      "(B) Essa ação se refere ao compromisso do Ministério da Saúde, com mobilização da rede do SUS, para cumprir uma iniciativa de promoção da saúde de grande envergadura.",
      "(C) Essa ação deverá mobilizar os profissionais do SUS, em especial os médicos.",
      "(D) Essa ação atingirá todas as pessoas em risco de insegurança alimentar desde que não estejam em situação de rua.",
      "(E) Essa ação envolve apenas os municípios mais carentes do país, onde a fome está presente no cotidiano da maioria da população."
    ],
    "correctAnswer": 1,
    "explanation": "A avaliação do risco de insegurança alimentar nos domicílios pela rede do SUS (Triagem para Risco de Insegurança Alimentar na atenção primária) é compromisso do Ministério da Saúde no Plano Nacional de Segurança Alimentar e Nutricional, mobilizando a rede do SUS numa ação ampla de promoção da saúde.",
    "commentary": "Verba para contratar equipes (A): a ação usa a rede já existente.\n\nEm especial os médicos (C): envolve toda a equipe, sobretudo agentes comunitários e equipes de atenção primária.\n\nExceto população em situação de rua (D): não há essa exclusão; a população de rua é prioritária.\n\nApenas municípios mais carentes (E): a ação é nacional.",
    "reference": "Ministério da Saúde — Guia para a Triagem para Risco de Insegurança Alimentar (TRIA) na APS / III Plano Nacional de Segurança Alimentar e Nutricional",
    "tags": [
      "saúde coletiva",
      "segurança alimentar",
      "promoção da saúde"
    ]
  },
  {
    "id": "hosbos2026-87",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "O Brasil Sorridente é um programa de assistência odontológica, criado em 2004, que apresenta diretrizes nacionais de saúde bucal, integradas na Política Nacional de Saúde Bucal. Um de seus componentes é o Serviço de Especialidades em Saúde Bucal – SESB. Assinale a alternativa correta no que se refere a um dos parâmetros mínimos de funcionamento do SESB.",
    "options": [
      "(A) As equipes devem ter um auxiliar ou técnico de saúde bucal, com carga horária semanal mínima de 20 horas.",
      "(B) Nenhum profissional pode ter carga horária individual menor que 10 horas.",
      "(C) O número mínimo de especialidades odontológicas ofertadas é 3.",
      "(D) Todos os SESB devem ter, pelo menos, 3 cirurgiões-dentistas.",
      "(E) Todos os SESB devem funcionar até as 21 horas."
    ],
    "correctAnswer": 2,
    "explanation": "Os Centros de Especialidades Odontológicas (componente de atenção especializada da Política Nacional de Saúde Bucal) devem ofertar, no mínimo, diagnóstico bucal (com ênfase no câncer bucal), periodontia, endodontia, atendimento a pacientes com necessidades especiais e cirurgia oral menor — ao menos três especialidades, segundo a banca.",
    "commentary": "Auxiliar com 20 horas (A): não corresponde ao parâmetro mínimo exigido.\n\nCarga horária individual mínima de 10 horas (B): não é a regra estabelecida.\n\nPelo menos 3 cirurgiões-dentistas (D): o número mínimo varia conforme o tipo de centro.\n\nFuncionamento até 21 horas (E): não há essa exigência.",
    "reference": "Ministério da Saúde — Política Nacional de Saúde Bucal (Brasil Sorridente) / Portaria de Consolidação nº 6/2017",
    "tags": [
      "saúde coletiva",
      "saúde bucal",
      "política nacional de saúde bucal"
    ]
  },
  {
    "id": "hosbos2026-88",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "O diabetes mellitus (DM) é uma das doenças crônicas mais prevalentes no mundo e um dos maiores desafios de saúde pública do século XXI. Assinale a alternativa correta sobre esse problema de saúde.",
    "options": [
      "(A) Uma das grandes razões da alta mortalidade decorrente das complicações do DM é o pouco encaminhamento ao especialista, em particular, da área de endocrinologia.",
      "(B) A judicialização da saúde resulta na ampliação do uso de medicamentos de boa qualidade para o diabetes e outras doenças.",
      "(C) As evidências demonstram que o bom manejo desse agravo na Atenção Básica evita hospitalizações e mortes por complicações cardiovasculares e cerebrovasculares.",
      "(D) Para que se obtenha a adesão das pessoas com DM ao tratamento medicamentoso é preciso exacerbar as complicações da doença nas ações educativas em saúde.",
      "(E) Estudos têm concluído que somente a oferta dos análogos de insulina e dos novos agentes antidiabéticos orais pelo SUS controlarão adequadamente os malefícios do DM."
    ],
    "correctAnswer": 2,
    "explanation": "O cuidado bem conduzido do diabetes na atenção primária (diagnóstico, controle glicêmico, pressórico e lipídico, rastreamento de complicações, educação) reduz internações por condições sensíveis à atenção primária e mortes por complicações cardiovasculares e cerebrovasculares.",
    "commentary": "Pouco encaminhamento ao endocrinologista (A): a maioria dos pacientes deve ser acompanhada na atenção primária.\n\nJudicialização amplia o acesso a bons medicamentos (B): a judicialização gera iniquidade e nem sempre beneficia quem mais precisa.\n\nExacerbar as complicações para obter adesão (D): abordagens pelo medo são pouco eficazes; recomenda-se educação dialógica.\n\nSó análogos e novos fármacos controlarão o DM (E): mudança de estilo de vida e medicamentos já disponíveis no SUS controlam a maioria dos casos.",
    "reference": "Ministério da Saúde — Cadernos de Atenção Básica nº 36: Diabetes Mellitus (2013)",
    "tags": [
      "atenção primária",
      "diabetes mellitus",
      "doenças crônicas"
    ]
  },
  {
    "id": "hosbos2026-89",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "A valorização dos diferentes sujeitos implicados no processo de produção de saúde é a base da Política Nacional de Humanização (PNH). A respeito da PNH, assinale a alternativa correta.",
    "options": [
      "(A) Segundo a PNH, a organização dos serviços de saúde se dá a partir do saber das profissões.",
      "(B) Quanto maior a autonomia e possibilidade de protagonismo dos sujeitos, maiores as chances de se implantar a PNH.",
      "(C) A PNH pressupõe a dissolução da divisão de papéis entre gestão, trabalhadores e usuários.",
      "(D) A democratização do poder para os municípios diminui a importância do Ministério da Saúde no SUS.",
      "(E) Os conselhos tripartites do SUS pressupõe a participação dos trabalhadores da saúde, dos usuários e dos proprietários de hospitais privados."
    ],
    "correctAnswer": 1,
    "explanation": "A Política Nacional de Humanização valoriza a autonomia e o protagonismo de usuários, trabalhadores e gestores, a corresponsabilidade e a gestão participativa. Quanto mais esses sujeitos participam, maiores as chances de a política se efetivar.",
    "commentary": "Organização a partir do saber das profissões (A): a PNH propõe a organização a partir das necessidades dos usuários e da cogestão.\n\nDissolução dos papéis (C): a PNH propõe cogestão, sem eliminar as funções de cada um.\n\nMunicipalização reduz o papel do Ministério (D): a descentralização redefine papéis, mas o Ministério continua com funções de coordenação e financiamento.\n\nConselhos com donos de hospitais privados (E): os conselhos têm usuários, trabalhadores, gestores e prestadores, com paridade para usuários; a comissão tripartite é dos gestores das três esferas.",
    "reference": "Ministério da Saúde — Política Nacional de Humanização (HumanizaSUS)",
    "tags": [
      "SUS",
      "humanização"
    ]
  },
  {
    "id": "hosbos2026-90",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Durante a manutenção de um aparelho refrigerador, um tubo de oxigênio explodiu e acertou a cabeça do mecânico de manutenção Wilson, de 38 anos de idade. Ele foi socorrido com trauma craniano. Internado, acabou evoluindo com infecção pulmonar e septicemia, indo a óbito após 10 dias de internação. Para fins de declaração de óbito, assinale a alternativa que apresenta a causa básica do óbito.",
    "options": [
      "(A) Internação.",
      "(B) Infecção pulmonar.",
      "(C) Trauma craniano.",
      "(D) Septicemia.",
      "(E) Explosão do tubo de oxigênio."
    ],
    "correctAnswer": 4,
    "explanation": "Nas mortes por causas externas, a causa básica do óbito, para fins estatísticos, é a circunstância do acidente ou da violência que originou a lesão. No caso, é a explosão do tubo de oxigênio; o trauma craniano é a natureza da lesão, e a infecção e a septicemia são complicações.",
    "commentary": "Internação (A): não é causa de óbito.\n\nInfecção pulmonar (B): é complicação intermediária.\n\nTrauma craniano (C): é a natureza da lesão, registrada nas linhas da DO, mas não a causa básica nas causas externas.\n\nSepticemia (D): é a causa terminal (imediata).",
    "reference": "Ministério da Saúde/CFM — A Declaração de Óbito: manual de instruções para preenchimento (2022) / CID-10, regras de causa básica",
    "tags": [
      "medicina legal",
      "declaração de óbito",
      "causa básica",
      "causas externas"
    ]
  },
  {
    "id": "hosbos2026-91",
    "topography": "15",
    "topic": "Imunização",
    "module": "Saúde Coletiva",
    "text": "Assinale a alternativa que apresenta duas vacinas obrigatórias para recém-nascido.",
    "options": [
      "(A) Vacina BCG e vacina hepatite B.",
      "(B) Vacina BCG e vacina poliomielite inativada VIP.",
      "(C) Vacina hepatite A e primeira dose da vacina meningocócica C.",
      "(D) Vacina febre amarela e vacina BCG.",
      "(E) Vacina covid-19 e vacina hepatite B."
    ],
    "correctAnswer": 0,
    "explanation": "Pelo Calendário Nacional de Vacinação, o recém-nascido recebe a BCG (dose única, o mais cedo possível) e a primeira dose da vacina contra hepatite B, idealmente nas primeiras 12 a 24 horas de vida.",
    "commentary": "VIP (B): a primeira dose é aos 2 meses.\n\nHepatite A e meningocócica C (C): a hepatite A é aos 15 meses; a meningocócica (C ou ACWY) começa aos 3 meses.\n\nFebre amarela (D): a primeira dose é aos 9 meses.\n\nCOVID-19 (E): a vacinação começa aos 6 meses.",
    "reference": "Ministério da Saúde — Calendário Nacional de Vacinação (2025)",
    "tags": [
      "imunização",
      "calendário vacinal",
      "recém-nascido"
    ]
  },
  {
    "id": "hosbos2026-92",
    "topography": "15",
    "topic": "Saúde do idoso",
    "module": "Saúde Coletiva",
    "text": "Pessoa idosa, no Brasil, é quem tem 60 ou mais anos de vida. O número de pessoas idosas vem aumentando de forma acelerada. É importante destacar que, atualmente, entre os idosos, a população que mais cresce é a dos mais idosos, isto é, as pessoas de 80 anos e mais. O direto à saúde prevê a atenção integral por meio do SUS, assegurando o acesso universal e gratuito aos serviços de prevenção, promoção, proteção, recuperação da saúde e cuidados paliativos. Assinale a alternativa correta sobre essa questão.",
    "options": [
      "(A) Todos os serviços de saúde do SUS devem se preparar para acolher as demandas da pessoa idosa de forma particular, pois são carentes emocionalmente.",
      "(B) As UBS, as equipes da Saúde da Família e os agentes comunitários de saúde (ACS) são os primeiros serviços que devem estar disponíveis para as demandas das pessoas idosas.",
      "(C) Todos os municípios devem garantir a disponibilidade de hospitais especializados em pessoas idosas.",
      "(D) Trata-se de uma fase difícil, pois ao mesmo tempo em que as pessoas idosas precisam de independência, precisam também de limites.",
      "(E) Embora todas as dimensões devam ser consideradas, nas pessoas idosas, as alterações manifestadas no corpo são as mais importantes."
    ],
    "correctAnswer": 1,
    "explanation": "A atenção primária (UBS, equipes de Saúde da Família e agentes comunitários de saúde) é a porta de entrada preferencial e a coordenadora do cuidado da pessoa idosa, com avaliação multidimensional e vinculação ao território.",
    "commentary": "Idosos carentes emocionalmente (A): generalização preconceituosa; o acolhimento deve considerar as necessidades de cada pessoa.\n\nHospitais geriátricos em todos os municípios (C): não é diretriz da política.\n\nIdosos precisam de limites (D): visão paternalista; a política preza a autonomia.\n\nAlterações do corpo mais importantes (E): a avaliação deve ser multidimensional (funcional, cognitiva, social, emocional).",
    "reference": "Política Nacional de Saúde da Pessoa Idosa (Portaria nº 2.528/2006) / Estatuto da Pessoa Idosa (Lei nº 10.741/2003)",
    "tags": [
      "saúde do idoso",
      "atenção primária",
      "envelhecimento"
    ]
  },
  {
    "id": "hosbos2026-93",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Saúde Coletiva",
    "text": "Liliane, 67 anos de idade, usuária de uma UBS, em avaliação da saúde de rotina, recebeu a categoria BI-RADS 2 como resultado de mamografia. A respeito do caso, assinale a alternativa correta.",
    "options": [
      "(A) A paciente deve ser encaminhada a um serviço de mastologia para ser acompanhada.",
      "(B) A paciente deve realizar outra mamografia em 6 meses.",
      "(C) A paciente deve seguir a rotina de rastreamento, com mamografia a cada 2 anos.",
      "(D) A paciente deve ser encaminhada para avaliação em um serviço de oncologia.",
      "(E) A paciente deve prosseguir a investigação para eventual biópsia."
    ],
    "correctAnswer": 2,
    "explanation": "BI-RADS 2 indica achado benigno, sem risco aumentado de câncer. A mulher deve manter a rotina de rastreamento, que pelo Ministério da Saúde é bienal entre 50 e 69 anos.",
    "commentary": "Encaminhar à mastologia (A): achado benigno não exige seguimento especializado.\n\nMamografia em 6 meses (B): é conduta do BI-RADS 3 (provavelmente benigno).\n\nEncaminhar à oncologia (D): não há suspeita de câncer.\n\nProsseguir para biópsia (E): indicada em BI-RADS 4 e 5.",
    "reference": "INCA — Diretrizes para a Detecção Precoce do Câncer de Mama no Brasil (2015) / ACR BI-RADS Atlas",
    "tags": [
      "rastreamento",
      "câncer de mama",
      "mamografia",
      "BI-RADS"
    ]
  },
  {
    "id": "hosbos2026-94",
    "topography": "2.1",
    "topic": "Tabagismo",
    "module": "Saúde Coletiva",
    "text": "O tabagismo é uma doença crônica, de caráter epidêmico, decorrente da dependência à nicotina, a principal, mas não única substância causadora da adicção. O cigarro convencional contém milhares de substâncias químicas, sendo fator de risco para múltiplas doenças graves, como doenças cardiovasculares, respiratórias crônicas e diversas neoplasias, dentre outras. Trata-se de um problema relevante de saúde pública, objeto de diferentes iniciativas do poder público. Assinale a alternativa correta sobre o tabagismo.",
    "options": [
      "(A) Nas repartições públicas é proibido o uso de cigarros, cigarrilhas, charutos, cachimbos ou de qualquer outro produto fumígeno, derivado ou não do tabaco, salvo se houver salas individuais.",
      "(B) O patrocínio de atividade cultural ou esportiva e realização de pesquisa de mercado junto à população por qualquer meio de abordagem promocional são permitidos, desde que se deixe claro que há malefícios do uso do tabaco à saúde.",
      "(C) No Brasil, é vedada, em todo território nacional, a propaganda de qualquer produto fumígeno derivado do tabaco, incluindo a exposição dos produtos nos locais de venda em expositores ou mostruários.",
      "(D) A vedação da permanência regular de trabalhadores no interior das áreas exclusivas para o uso de produtos fumígenos derivados ou não do tabaco faz parte da promoção de saúde dirigida a esses trabalhadores.",
      "(E) A exigência de condições específicas para as áreas exclusivas ao uso de produtos fumígenos derivados ou não do tabaco é considerada parte da promoção de saúde para os usuários desses espaços."
    ],
    "correctAnswer": 3,
    "explanation": "A legislação antifumo e suas regulamentações (Lei nº 9.294/1996, alterada pela Lei nº 12.546/2011) proíbem fumar em recintos coletivos fechados e incluem medidas de proteção aos trabalhadores contra o fumo passivo. A banca considerou correta a vedação da permanência regular de trabalhadores em áreas de fumo como medida de promoção da saúde desses trabalhadores.",
    "commentary": "Exceção para salas individuais (A): a proibição em recintos coletivos fechados não tem essa ressalva.\n\nPatrocínio e pesquisa de mercado permitidos (B): o patrocínio é vedado.\n\nVedação de propaganda incluindo a exposição nos pontos de venda (C): a exposição dos produtos no ponto de venda é permitida, com advertências sanitárias.\n\nCondições para áreas de fumo como promoção da saúde dos usuários (E): fumódromos em recintos coletivos não são permitidos; a afirmativa não procede.",
    "reference": "Lei nº 9.294/1996 e Lei nº 12.546/2011 / Decreto nº 8.262/2014 / INCA — Política Nacional de Controle do Tabaco",
    "tags": [
      "promoção da saúde",
      "tabagismo",
      "legislação antitabaco"
    ]
  },
  {
    "id": "hosbos2026-95",
    "topography": "15",
    "topic": "Saúde da criança",
    "module": "Saúde Coletiva",
    "text": "A adultização tem sido um tema recorrente na mídia, na política, nos movimentos sociais e em diferentes esferas governamentais. Esse fenômeno diz respeito à exposição de crianças e adolescentes a comportamentos e situações inadequados para sua idade, como o trabalho precoce e o acesso a conteúdos impróprios. A esse respeito, assinale a alternativa correta.",
    "options": [
      "(A) O SUS tem pouco papel no combate à adultização e na atenção às suas repercussões, pois se trata de regulação da internet.",
      "(B) A intervenção do SUS nessa questão deve se dar principalmente por meio de serviços especializados em crianças e adolescentes.",
      "(C) As políticas de saúde da mulher devem ser reforçadas, abrangendo a população infantil e adolescente, com ampliação de serviços especializados em crianças.",
      "(D) É fundamental que todos os níveis de atenção do SUS sejam capacitados para as repercussões sobre a saúde das crianças e dos adolescentes.",
      "(E) A atuação do SUS deve ser focada particularmente na exposição a situações que sexualizam a aparência e as atitudes das crianças."
    ],
    "correctAnswer": 3,
    "explanation": "As repercussões da adultização (trabalho precoce, sexualização, exposição a conteúdos impróprios) atingem a saúde física e mental de crianças e adolescentes. Todos os níveis de atenção do SUS, a começar pela atenção primária, devem ser capacitados para identificar, acolher, notificar e acompanhar esses casos, articulados à rede de proteção.",
    "commentary": "SUS com pouco papel (A): a saúde integral de crianças e adolescentes é atribuição do SUS.\n\nPrincipalmente serviços especializados (B): a atenção primária é central na detecção e acompanhamento.\n\nPolíticas de saúde da mulher (C): o foco é a política de atenção integral à saúde da criança e do adolescente.\n\nFocar só na sexualização (E): a adultização tem várias dimensões, como o trabalho infantil.",
    "reference": "Política Nacional de Atenção Integral à Saúde da Criança (PNAISC, Portaria nº 1.130/2015) / Estatuto da Criança e do Adolescente",
    "tags": [
      "saúde da criança",
      "adultização",
      "violência contra criança e adolescente"
    ]
  },
  {
    "id": "hosbos2026-96",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Saúde Coletiva",
    "text": "Em uma determinada região, a equipe de saúde de uma UBS detecta várias crianças em situação de trabalho, fabricando bijuterias nos domicílios. O trabalho é comandado pelas mães, que em situação de pobreza, veem nessa atividade econômica uma maneira de sobreviver. A UBS atende MB, de 14 anos de idade, que desde os 9 anos trabalha em diferentes etapas do processo, tendo contato com fumos de solda, sofrendo queimaduras e dores nas mãos pelos movimentos finos que realiza repetitivamente. Assinale a alternativa correta sobre essa situação.",
    "options": [
      "(A) O combate ao trabalho infantil e suas consequências são de atribuição legal exclusiva do Ministério do Trabalho e Emprego.",
      "(B) O trabalho infantil não é eliminado, porque muitas famílias preferem que seus filhos trabalhem para não serem atraídos pelo tráfico de drogas, a despeito do impacto negativo sobre a saúde das crianças e dos adolescentes.",
      "(C) O trabalho infantil, cujas repercussões são multidimensionais, deve ser enfrentado por todos os setores de governo e da sociedade com construção de políticas públicas sistêmicas.",
      "(D) O trabalho infantil pode ser regulado de maneira a não prejudicar o desenvolvimento físico das crianças e dos adolescentes.",
      "(E) O trabalho infantil é historicamente presente na sociedade brasileira, de maneira que já foi incorporado pela sociedade como uma prática aceitável e até saudável."
    ],
    "correctAnswer": 2,
    "explanation": "O trabalho infantil tem causas e consequências multidimensionais (pobreza, evasão escolar, agravos à saúde física e mental). Seu enfrentamento exige ação intersetorial (saúde, assistência social, educação, trabalho, justiça) e políticas públicas articuladas. Na saúde, os casos devem ser notificados e acompanhados.",
    "commentary": "Atribuição exclusiva do Ministério do Trabalho (A): é responsabilidade compartilhada, incluindo o SUS (notificação no SINAN).\n\nFamílias preferem o trabalho ao tráfico (B): justificativa que não explica a persistência do problema e naturaliza a violação.\n\nRegular sem prejuízo (D): o trabalho é proibido antes dos 16 anos, exceto como aprendiz a partir dos 14.\n\nPrática aceitável e saudável (E): é violação de direitos, com danos comprovados à saúde.",
    "reference": "Constituição Federal, art. 7º, XXXIII / Estatuto da Criança e do Adolescente / Ministério da Saúde — Trabalho infantil: diretrizes para atenção integral",
    "tags": [
      "saúde do trabalhador",
      "trabalho infantil",
      "intersetorialidade"
    ]
  },
  {
    "id": "hosbos2026-97",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Sobre o Subsistema de Atenção à Saúde Indígena, assinale a alternativa correta.",
    "options": [
      "(A) O financiamento do referido sistema é viabilizado por recursos próprios da União.",
      "(B) A população indígena deverá ter unidades de referência para cada etnia.",
      "(C) Os conselhos de saúde devem ter obrigatoriamente representação indígena em determinadas regiões do país.",
      "(D) Sempre que necessário, a União deverá assegurar aporte adicional de recursos não previstos nos planos de saúde dos Distritos Sanitários Especiais Indígenas.",
      "(E) A Lei nº 8.080/90 determina que, sempre que possível, as populações indígenas devem realizar suas próprias conferências de saúde nos níveis municipal, estadual e nacional."
    ],
    "correctAnswer": 0,
    "explanation": "Pela Lei nº 9.836/1999, que incluiu o Subsistema de Atenção à Saúde Indígena na Lei nº 8.080/1990, cabe à União financiar o subsistema com recursos próprios, podendo estados, municípios e outras instituições atuar de forma complementar.",
    "commentary": "Unidades de referência para cada etnia (B): a organização é por Distritos Sanitários Especiais Indígenas, não por etnia.\n\nRepresentação indígena obrigatória só em algumas regiões (C): a lei prevê participação indígena nos conselhos onde houver populações indígenas, como regra geral.\n\nAporte adicional não previsto (D): não corresponde ao texto legal.\n\nConferências próprias em todos os níveis (E): a lei prevê participação nos órgãos colegiados do SUS, não conferências próprias em cada esfera.",
    "reference": "Lei nº 9.836/1999 (Subsistema de Atenção à Saúde Indígena, arts. 19-A a 19-H da Lei nº 8.080/1990)",
    "tags": [
      "SUS",
      "saúde indígena",
      "legislação do SUS"
    ]
  },
  {
    "id": "hosbos2026-98",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Assinale a alternativa correta em relação à atenção à saúde da mulher, segundo a Lei nº 8.080/90.",
    "options": [
      "(A) No caso de atendimento que envolva qualquer tipo de sedação ou rebaixamento do nível de consciência, caso a paciente não indique acompanhante, a unidade de saúde responsável pelo atendimento indicará pessoa de sua família para acompanhá-la.",
      "(B) A paciente não poderá renunciar ao direito de ter acompanhante, nos casos de atendimento com sedação.",
      "(C) Em consultas, exames e procedimentos realizados em unidades de saúde públicas ou privadas, toda mulher tem o direito de fazer-se acompanhar por pessoa maior de idade, durante todo o período do atendimento, independentemente de notificação prévia.",
      "(D) As unidades de saúde de todo o país, desde que públicas, ficam obrigadas a manter, em local visível de suas dependências, aviso que informe sobre o direito da mulher a acompanhante.",
      "(E) Nos casos graves que requeiram unidades de terapia intensiva, a usuária não terá direito a acompanhante."
    ],
    "correctAnswer": 2,
    "explanation": "A Lei nº 14.737/2023, que alterou a Lei nº 8.080/1990, garante a toda mulher o direito a acompanhante maior de idade em consultas, exames e procedimentos em unidades públicas ou privadas, durante todo o atendimento, sem necessidade de aviso prévio.",
    "commentary": "Unidade indica pessoa da família (A): se a paciente não indicar acompanhante, a unidade indica profissional de saúde, preferencialmente do sexo feminino.\n\nNão pode renunciar (B): a paciente pode renunciar por escrito, exceto em situações de sedação em que a lei exige acompanhante, com as regras próprias.\n\nAviso só em unidades públicas (D): a obrigação vale para unidades públicas e privadas.\n\nSem acompanhante em UTI (E): a lei prevê restrições apenas por motivos técnicos justificados, não exclusão geral.",
    "reference": "Lei nº 14.737/2023 (altera a Lei nº 8.080/1990, art. 19-J)",
    "tags": [
      "SUS",
      "saúde da mulher",
      "direito a acompanhante",
      "legislação do SUS"
    ]
  },
  {
    "id": "hosbos2026-99",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "A telessaúde é prevista na Lei nº 8.080/90. Sobre essa modalidade de serviço, assinale a alternativa correta.",
    "options": [
      "(A) As medicações receitadas pela telessaúde não são consideradas para efeitos de dispensação.",
      "(B) O profissional de saúde poderá optar pela telessaúde desde que não seja a primeira consulta.",
      "(C) Todos os profissionais de saúde que optem pela telessaúde precisam ter inscrição secundária para exercer a profissão em outra jurisdição.",
      "(D) O paciente pode se recusar e requerer atendimento presencial.",
      "(E) O termo de consentimento livre e esclarecido do paciente é obrigatório apenas nos casos em que ele seja participante de pesquisa."
    ],
    "correctAnswer": 3,
    "explanation": "A Lei nº 14.510/2022 incluiu a telessaúde na Lei nº 8.080/1990, garantindo a autonomia do profissional, o consentimento livre e informado do paciente e o direito de recusar o atendimento remoto, com garantia de atendimento presencial sempre que solicitado.",
    "commentary": "Receitas não valem para dispensação (A): as prescrições eletrônicas têm validade.\n\nNão pode ser a primeira consulta (B): a lei não proíbe a primeira consulta por telessaúde.\n\nInscrição secundária obrigatória (C): a lei dispensa inscrição secundária para atuar remotamente em outra jurisdição.\n\nConsentimento só em pesquisa (E): o consentimento livre e esclarecido é exigido no atendimento por telessaúde.",
    "reference": "Lei nº 14.510/2022 (telessaúde, arts. 26-A a 26-H da Lei nº 8.080/1990)",
    "tags": [
      "SUS",
      "telessaúde",
      "legislação do SUS"
    ]
  },
  {
    "id": "hosbos2026-100",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Um município define seu plano de industrialização para 4 anos, com previsão de produtividade, sustentabilidade, respeito à diversidade racial. No entanto, não prevê qualquer programa de promoção de saúde e prevenção de acidentes e doenças relacionadas ao trabalho nas empresas. Diante desse caso, assinale a alternativa correta.",
    "options": [
      "(A) Seria desejável que houvesse atenção à saúde dos trabalhadores, mas a existência de empregos deve ser colocada como prioridade.",
      "(B) Esse fato desrespeita o preceito legal de que a saúde é direito de todos e dever do Estado, garantido mediante políticas sociais e econômicas que visem à redução do risco de doença e outros agravos.",
      "(C) Considerando que a ampliação do mercado formal é prioritária, a Prefeitura deve expandir a sua rede hospitalar para prestar assistência aos acidentados.",
      "(D) Deve-se priorizar a saúde dos trabalhadores, introduzindo no plano de industrialização ações que facilitem o atendimento dos trabalhadores e suas famílias.",
      "(E) Esse plano de industrialização deve incluir ações de prevenção de acidentes do trabalho assim que atingir os objetivos pretendidos inicialmente."
    ],
    "correctAnswer": 1,
    "explanation": "O artigo 196 da Constituição estabelece que a saúde é direito de todos e dever do Estado, garantido mediante políticas sociais e econômicas que visem à redução do risco de doença e de outros agravos. Um plano de desenvolvimento industrial que ignora a saúde dos trabalhadores desrespeita esse preceito.",
    "commentary": "Empregos como prioridade sobre a saúde (A): contraria o preceito constitucional.\n\nExpandir hospitais para atender acidentados (C): inverte a lógica da prevenção.\n\nAções para facilitar o atendimento (D): o foco deveria ser prevenção de agravos e promoção da saúde, não só assistência.\n\nPrevenção depois de atingir as metas (E): a prevenção deve integrar o plano desde o início.",
    "reference": "Constituição Federal de 1988, art. 196 / Política Nacional de Saúde do Trabalhador e da Trabalhadora (Portaria nº 1.823/2012)",
    "tags": [
      "saúde do trabalhador",
      "direito à saúde",
      "políticas públicas"
    ]
  }
];
