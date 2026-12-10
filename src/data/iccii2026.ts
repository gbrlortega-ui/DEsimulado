import { Question } from '../types';

// ICC 2026 (CE) — Prova II da residência médica. 50 questões, 4 alternativas.
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
export const ICCII_2026_QUESTIONS: Question[] = [
  {
    "id": "iccii2026-1",
    "topography": "15",
    "topic": "Imunização",
    "module": "Saúde Coletiva",
    "text": "Dom João VI, que perdeu dois irmãos e um filho acometidos pela varíola, criou, ainda como Príncipe Regente, em 1811, o(a)",
    "options": [
      "Junta Vacínica da Corte.",
      "Instituto de Saúde Pública.",
      "Academia Imperial de Medicina.",
      "Serviço de Saneamento do Brasil."
    ],
    "correctAnswer": 0,
    "explanation": "Em 1811, D. João, ainda Príncipe Regente, criou a Junta Vacínica da Corte para organizar e difundir a vacinação antivariólica (método de Jenner) no Brasil.",
    "commentary": "Instituto de Saúde Pública (B): não existia com esse nome na época.\n\nAcademia Imperial de Medicina (C): surgiu em 1835, a partir da Sociedade de Medicina do Rio de Janeiro (1829).\n\nServiço de Saneamento (D): não foi criado por D. João.",
    "tip": "Varíola + D. João (1811) = Junta Vacínica da Corte.",
    "reference": "Bertolli Filho C. História da Saúde Pública no Brasil, 2011. Fiocruz — Casa de Oswaldo Cruz.",
    "tags": [
      "história da saúde pública",
      "varíola",
      "vacinação",
      "saúde coletiva"
    ]
  },
  {
    "id": "iccii2026-2",
    "topography": "10",
    "topic": "Febre amarela",
    "module": "Saúde Coletiva",
    "text": "A teoria miasmática na febre amarela sustentava que a doença era causada por emanações pútridas ou \"miasmas\" provenientes de matéria orgânica em decomposição e condições ambientais insalubres, e não pela transmissão por agentes específicos. Para contestar essa teoria, dois sanitaristas se deixaram picar pelo mosquito. Os médicos que fizeram tal experimento se chamavam",
    "options": [
      "Emilio Ribas e Adolfo Lutz.",
      "Oswaldo Cruz e Adolfo Lutz.",
      "Carlos Chagas e Vital Brazil.",
      "Emílio Ribas e Vital Brazil."
    ],
    "correctAnswer": 0,
    "explanation": "Em 1903, em São Paulo, Emílio Ribas e Adolfo Lutz, entre outros voluntários, deixaram-se picar por mosquitos Aedes (então Stegomyia) que haviam se alimentado de doentes, reproduzindo a experiência cubana de Finlay e Reed e demonstrando a transmissão vetorial da febre amarela.",
    "commentary": "Oswaldo Cruz e Adolfo Lutz (B): Oswaldo Cruz liderou o combate à febre amarela no Rio, mas não fez o experimento.\n\nCarlos Chagas e Vital Brazil (C): Chagas descreveu a tripanossomíase; Vital Brazil, os soros antiofídicos.\n\nEmílio Ribas e Vital Brazil (D): Vital Brazil não participou da experiência.",
    "tip": "Febre amarela + autoinoculação (1903) = Emílio Ribas e Adolfo Lutz.",
    "reference": "Benchimol JL. Febre amarela: a doença e a vacina, uma história inacabada. Fiocruz, 2001.",
    "tags": [
      "febre amarela",
      "teoria miasmática",
      "história da saúde pública",
      "saúde coletiva"
    ]
  },
  {
    "id": "iccii2026-3",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "De acordo com os níveis de prevenção das doenças, propostos por Leavell & Clark, é considerada uma forma de prevenção primária, por promoção da saúde, a(o)",
    "options": [
      "imunização.",
      "saneamento básico.",
      "proteção contra acidentes.",
      "aconselhamento genético."
    ],
    "correctAnswer": 1,
    "explanation": "No modelo de Leavell e Clark, a prevenção primária tem dois componentes: promoção da saúde (medidas gerais, inespecíficas — saneamento, alimentação, moradia, educação, lazer) e proteção específica (imunização, proteção contra acidentes, aconselhamento genético, quimioprofilaxia). O saneamento básico é promoção da saúde.",
    "commentary": "Imunização (A): é proteção específica.\n\nProteção contra acidentes (C): é proteção específica.\n\nAconselhamento genético (D): é proteção específica.",
    "tip": "Promoção = inespecífica (saneamento, educação); proteção específica = vacina, EPI, aconselhamento genético.",
    "reference": "Leavell HR, Clark EG. Medicina Preventiva, 1976. Rouquayrol — Epidemiologia & Saúde, 8ª ed.",
    "tags": [
      "níveis de prevenção",
      "promoção da saúde",
      "modelo de Leavell e Clark",
      "saúde coletiva"
    ]
  },
  {
    "id": "iccii2026-4",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "A expectativa de vida ou esperança de vida é calculada utilizando-se a tábua de vida, que se baseia em dados demográficos, como as taxas de mortalidade de uma população por cada idade. Dentre os países, assinale o que exibe a maior expectativa de vida ao nascer atualmente.",
    "options": [
      "EUA.",
      "Japão.",
      "Finlândia.",
      "África do Sul."
    ],
    "correctAnswer": 1,
    "explanation": "O Japão está entre os países com maior expectativa de vida ao nascer do mundo (cerca de 84–85 anos), à frente de EUA, Finlândia e, com grande diferença, África do Sul.",
    "commentary": "EUA (A): cerca de 77–79 anos, abaixo de outros países ricos.\n\nFinlândia (C): cerca de 82 anos, alta, mas inferior ao Japão.\n\nÁfrica do Sul (D): cerca de 62–65 anos, entre as menores das opções.",
    "tip": "Expectativa de vida: Japão (e Mônaco, Hong Kong) no topo.",
    "reference": "OMS — World Health Statistics, 2024. Banco Mundial — Life expectancy at birth.",
    "tags": [
      "expectativa de vida",
      "indicadores de saúde",
      "tábua de vida",
      "demografia"
    ]
  },
  {
    "id": "iccii2026-5",
    "topography": "10",
    "module": "Saúde Coletiva",
    "text": "A filariose ou elefantíase tem como vetores os",
    "options": [
      "anofelineos.",
      "triatomíneos.",
      "flebótomos.",
      "culicíneos."
    ],
    "correctAnswer": 3,
    "explanation": "A filariose linfática (Wuchereria bancrofti) é transmitida por mosquitos culicíneos, principalmente Culex quinquefasciatus (pernilongo doméstico). No Brasil, o foco remanescente era a região metropolitana do Recife.",
    "commentary": "Anofelinos (A): vetores da malária (embora transmitam filariose em outros continentes).\n\nTriatomíneos (B): vetores da doença de Chagas.\n\nFlebótomos (C): vetores das leishmanioses.",
    "tip": "Filariose (elefantíase) no Brasil = Culex.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde, 2023 — Filariose linfática.",
    "tags": [
      "filariose linfática",
      "culicíneos",
      "vetores",
      "doenças transmissíveis"
    ]
  },
  {
    "id": "iccii2026-6",
    "topography": "10",
    "module": "Clínica Médica",
    "text": "Trata-se de uma doença infecciosa causada pela bactéria Burkholderia pseudomalei. Encontrada contaminando solo e água, a bactéria se dissemina para humanos e animais através do contato direto com fonte contaminada e tem sido considerada um patógeno em potencial para armas biológicas. É doença de climas tropicais, especialmente do Sudeste Asiático, onde é endêmica, e casos esporádicos têm sido descritos nos EUA e em países das Américas Central e do Sul, inclusive no Brasil. Estamos falando de",
    "options": [
      "melioidose.",
      "doença de Lyme.",
      "doença de Fabry.",
      "síndrome de Alport."
    ],
    "correctAnswer": 0,
    "explanation": "A melioidose é causada pela Burkholderia pseudomallei, bactéria do solo e da água em áreas tropicais (endêmica no Sudeste Asiático e norte da Austrália, com casos no Ceará). Causa pneumonia, abscessos e sepse grave, sobretudo em diabéticos, e é considerada potencial arma biológica.",
    "commentary": "Doença de Lyme (B): causada por Borrelia burgdorferi, transmitida por carrapatos.\n\nDoença de Fabry (C): doença genética de depósito lisossomal.\n\nSíndrome de Alport (D): doença genética do colágeno tipo IV (nefrite e surdez).",
    "tip": "Melioidose: Burkholderia pseudomallei, solo úmido, diabéticos — há casos no Ceará.",
    "reference": "Ministério da Saúde — Melioidose: guia de vigilância. Wiersinga WJ et al. Melioidosis. Nat Rev Dis Primers, 2018.",
    "tags": [
      "melioidose",
      "burkholderia pseudomallei",
      "doenças tropicais",
      "infectologia"
    ]
  },
  {
    "id": "iccii2026-7",
    "topography": "5.1",
    "topic": "Vaginose bacteriana",
    "module": "Ginecologia e Obstetrícia",
    "text": "É uma condição associada a um desequilíbrio da microbiota vaginal. Pode ser assintomática ou apresentar corrimento vaginal, por vezes com odor fétido, especialmente em situações de alcalinidade (como contato com sêmen ou sangue). Está associada a complicações como mal prognóstico obstétrico e maior risco de infecção por HPV e HIV. Essa descrição aplica-se a",
    "options": [
      "candidíase vulvovaginal.",
      "vaginose bacteriana.",
      "atrofia vaginal.",
      "tricomoníase."
    ],
    "correctAnswer": 1,
    "explanation": "Vaginose bacteriana é o desequilíbrio da microbiota vaginal, com redução de lactobacilos e proliferação de anaeróbios (Gardnerella e outros). O odor de peixe piora em meio alcalino (sêmen, menstruação). Associa-se a parto prematuro, rotura de membranas e maior risco de aquisição de HIV e outras IST.",
    "commentary": "Candidíase (A): corrimento grumoso, sem odor, com prurido.\n\nAtrofia vaginal (C): ocorre no hipoestrogenismo, com secura e dispareunia.\n\nTricomoníase (D): é IST por protozoário, não um desequilíbrio da microbiota.",
    "tip": "Vaginose não é IST: é desequilíbrio da flora; parceiro não precisa ser tratado.",
    "reference": "Ministério da Saúde — PCDT IST, 2022. FEBRASGO — Vulvovaginites, 2021.",
    "tags": [
      "vaginose bacteriana",
      "microbiota vaginal",
      "corrimento vaginal",
      "ginecologia"
    ]
  },
  {
    "id": "iccii2026-8",
    "topography": "10",
    "topic": "Raiva",
    "module": "Clínica Médica",
    "text": "O primeiro relato de cura da raiva divulgado na literatura internacional data do ano de 2004, nos EUA, em paciente que não recebeu vacina e no qual foi aplicado um tratamento denominado Protocolo de",
    "options": [
      "Denver.",
      "Atlanta.",
      "Houston.",
      "Milwaukee."
    ],
    "correctAnswer": 3,
    "explanation": "Em 2004, em Milwaukee (EUA), uma adolescente com raiva sobreviveu sem ter recebido vacina, tratada com indução de coma, antivirais (ribavirina, amantadina) e suporte intensivo: o Protocolo de Milwaukee. No Brasil, uma adaptação (Protocolo de Recife) levou a um caso de cura em 2008.",
    "commentary": "Denver (A): não existe protocolo com esse nome para raiva.\n\nAtlanta (B): sede do CDC, mas não dá nome ao protocolo.\n\nHouston (C): não é o protocolo de tratamento da raiva.",
    "tip": "Raiva: primeiro caso de cura sem vacina — Protocolo de Milwaukee (2004).",
    "reference": "Willoughby RE et al. Survival after treatment of rabies with induction of coma. N Engl J Med, 2005. Ministério da Saúde — Protocolo de tratamento da raiva humana no Brasil.",
    "tags": [
      "raiva",
      "protocolo de Milwaukee",
      "zoonoses",
      "infectologia"
    ]
  },
  {
    "id": "iccii2026-9",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Constituiu um princípio básico da Reforma Sanitária para o Brasil",
    "options": [
      "a democratização da saúde.",
      "a valorização do setor privado conveniado.",
      "o setor público complementar ao setor privado.",
      "a centralização do poder decisório do Governo Federal."
    ],
    "correctAnswer": 0,
    "explanation": "A Reforma Sanitária brasileira tinha como princípio central a democratização da saúde: saúde como direito de todos e dever do Estado, com participação popular. Suas propostas, consolidadas na 8ª Conferência Nacional de Saúde (1986), deram origem ao SUS.",
    "commentary": "Valorização do setor privado conveniado (B): o movimento defendia o fortalecimento do setor público.\n\nSetor público complementar ao privado (C): é o contrário; o privado é complementar ao SUS.\n\nCentralização no Governo Federal (D): defendia descentralização.",
    "tip": "Reforma Sanitária: \"saúde é democracia\" — 8ª CNS (1986).",
    "reference": "Paim JS. Reforma Sanitária Brasileira: contribuição para a compreensão e crítica, 2008.",
    "tags": [
      "reforma sanitária",
      "SUS",
      "democratização da saúde",
      "saúde coletiva"
    ]
  },
  {
    "id": "iccii2026-10",
    "topography": "15",
    "module": "Saúde Coletiva",
    "text": "Sobre os efeitos dos clorofluorcarbonos (CFCs) na camada de ozônio é correto afirmar que",
    "options": [
      "os CFCs são compostos que, ao serem liberados na atmosfera, reagem com o ozônio e contribuem para a destruição dessa camada.",
      "os CFCs ajudam a aumentar a densidade da camada de ozônio, tornando-a mais eficaz na proteção contra radiação UV.",
      "a camada de ozônio é reforçada pelos CFCs, que atuam como um filtro natural contra a radiação UV.",
      "o uso de CFCs é benéfico, pois aumenta a quantidade de ozônio na estratosfera."
    ],
    "correctAnswer": 0,
    "explanation": "Os clorofluorcarbonos, ao chegar à estratosfera, sofrem fotólise pela radiação ultravioleta e liberam cloro, que destrói o ozônio em reações em cadeia. Isso reduz a proteção contra a radiação UV-B e aumenta o risco de câncer de pele e catarata. O Protocolo de Montreal (1987) baniu progressivamente os CFCs.",
    "commentary": "CFCs aumentam a densidade da camada (B): eles a destroem.\n\nCFCs como filtro natural (C): não reforçam a camada.\n\nCFCs aumentam o ozônio (D): diminuem.",
    "tip": "CFC → cloro → destruição do ozônio → mais UV-B.",
    "reference": "Protocolo de Montreal, 1987. OMS — Ultraviolet radiation and health.",
    "tags": [
      "camada de ozônio",
      "clorofluorcarbonos",
      "saúde ambiental",
      "radiação ultravioleta"
    ]
  },
  {
    "id": "iccii2026-11",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "Um homem de 68 anos, portador de insuficiência cardíaca com fração de ejeção reduzida (ICFER – FEVE 30%), internado por descompensação, apresenta melhora clínica após diurético venoso. Encontra-se em uso de carvedilol, enalapril e furosemida. Na reavaliação ambulatorial, mantém classe funcional II da NYHA. Segundo diretrizes mais recentes (2022-2023), qual a conduta adicional mais indicada para reduzir mortalidade?",
    "options": [
      "Substituição do enalapril por sacubitril/valsartana.",
      "Inclusão de dapagliflozina ou empagliflozina.",
      "Troca do carvedilol por bisoprolol.",
      "Introdução de espironolactona."
    ],
    "correctAnswer": 3,
    "explanation": "Paciente com IC de fração reduzida já em betabloqueador e IECA. O gabarito escolheu acrescentar espironolactona, antagonista mineralocorticoide que reduz mortalidade (RALES). A terapia quádrupla recomendada pelas diretrizes de 2022–2023 também inclui iSGLT2 e a troca do IECA por sacubitril/valsartana.",
    "commentary": "Sacubitril/valsartana (A): reduz mortalidade em relação ao enalapril e é recomendado nos pacientes sintomáticos, também é conduta defensável.\n\nDapagliflozina/empagliflozina (B): também reduz mortalidade e internação; é pilar da terapia quádrupla e por isso aceita aqui.\n\nTroca para bisoprolol (C): não traz benefício adicional; carvedilol já é betabloqueador com evidência.",
    "alert": "Gabarito discutível: pelas diretrizes atuais, a inclusão de iSGLT2 (B) é tão indicada quanto a espironolactona (D), pois ambas faltam ao esquema e reduzem mortalidade. A alternativa B também é aceita.",
    "alsoAccepted": [
      1
    ],
    "tip": "ICFEr: quatro pilares — INRA/IECA, betabloqueador, antagonista mineralocorticoide e iSGLT2.",
    "reference": "Diretriz Brasileira de IC (SBC, 2018) e atualização 2021. AHA/ACC/HFSA Heart Failure Guideline, 2022. ESC Focused Update, 2023.",
    "tags": [
      "insuficiência cardíaca com fração de ejeção reduzida",
      "espironolactona",
      "iSGLT2",
      "cardiologia"
    ]
  },
  {
    "id": "iccii2026-12",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Clínica Médica",
    "text": "Uma médica de 30 anos, sem comorbidades, realiza PPD com 12 mm após exposição ocupacional a paciente com TB bacilífera. Exame de imagem de tórax é normal, sem sintomas. Qual a conduta mais adequada?",
    "options": [
      "Iniciar isoniazida 6 a 9 meses.",
      "Acompanhar clinicamente, sem tratamento.",
      "Solicitar GeneXpert antes de decidir conduta.",
      "Iniciar esquema isoniazida + rifapentina por 12 semanas."
    ],
    "correctAnswer": 3,
    "explanation": "Profissional de saúde com PPD ≥ 10 mm após exposição a bacilífero, sem doença ativa (assintomática e radiografia normal): infecção latente pela tuberculose, com indicação de tratamento. O Ministério da Saúde passou a priorizar o esquema 3HP (isoniazida + rifapentina semanal por 12 semanas), mais curto e com melhor adesão.",
    "commentary": "Isoniazida por 6–9 meses (A): continua sendo opção válida, mas o gabarito priorizou o esquema mais curto.\n\nSem tratamento (B): há indicação de tratar a ILTB.\n\nGeneXpert (C): não há escarro nem sintomas; o exame é para doença ativa.",
    "alert": "Isoniazida por 6–9 meses (A) também é esquema aceito pelo Ministério da Saúde para ILTB; o gabarito preferiu o 3HP, que tem mais adesão.",
    "tip": "ILTB: excluir TB ativa e tratar — 3HP, 4R ou 6–9H.",
    "reference": "Ministério da Saúde — Protocolo de vigilância da infecção latente pelo M. tuberculosis no Brasil, 2ª ed., 2022.",
    "tags": [
      "infecção latente por tuberculose",
      "prova tuberculínica",
      "rifapentina",
      "tuberculose"
    ]
  },
  {
    "id": "iccii2026-13",
    "topography": "15",
    "topic": "Imunização",
    "module": "Clínica Médica",
    "text": "Paciente de 32 anos, HIV positivo, em TARV com CD4 = 650 células/mm³ e carga viral indetectável. Solicita atualização vacinal. Qual vacina é contraindicada neste paciente atualmente?",
    "options": [
      "HPV nonavalente.",
      "Varicela atenuada.",
      "Hepatite B recombinante.",
      "Tríplice viral (sarampo, caxumba, rubéola)."
    ],
    "correctAnswer": 3,
    "explanation": "O gabarito apontou a tríplice viral como contraindicada. Na prática, vacinas de vírus vivos (tríplice viral, varicela, febre amarela) são contraindicadas em pessoas com HIV e imunossupressão grave (CD4 < 200 células/mm³); com CD4 de 650 e carga viral indetectável, a tríplice viral e a varicela podem ser aplicadas após avaliação.",
    "commentary": "HPV nonavalente (A): inativada, recomendada para pessoas com HIV.\n\nVaricela atenuada (B): também é vírus vivo; com CD4 ≥ 200 pode ser indicada.\n\nHepatite B recombinante (C): inativada e recomendada (com dose dobrada em alguns esquemas).",
    "alert": "Gabarito discutível: com CD4 de 650 células/mm³, nem a tríplice viral nem a varicela são contraindicadas pelo Manual dos CRIE; a contraindicação vale para CD4 < 200 (ou < 15% em crianças).",
    "tip": "HIV: vacinas vivas só se CD4 ≥ 200; inativadas sempre podem.",
    "reference": "Ministério da Saúde — Manual dos Centros de Referência para Imunobiológicos Especiais (CRIE), 6ª ed., 2023.",
    "tags": [
      "HIV",
      "vacinas de vírus vivos",
      "tríplice viral",
      "imunização"
    ]
  },
  {
    "id": "iccii2026-14",
    "topography": "9",
    "topic": "Leucemias",
    "module": "Clínica Médica",
    "text": "Homem de 45 anos apresenta febre, fadiga intensa e sangramentos gengivais. Exame físico: palidez, petéquias, hepatoesplenomegalia discreta. Hemograma: Hb = 7,8 g/dL, leucócitos = 42.000/mm³ (blastos 60%), plaquetas = 20.000/mm³. Esfregaço: bastonetes de Auer. Qual a conduta inicial prioritária neste paciente?",
    "options": [
      "Iniciar ácido trans-retinoico imediatamente.",
      "Solicitar tipagem HLA e aguardar estudo citogenético.",
      "Iniciar corticoide em altas doses para reduzir leucocitose.",
      "Transfundir plaquetas e adiar qualquer tratamento até estabilização."
    ],
    "correctAnswer": 0,
    "explanation": "Leucemia aguda com bastonetes de Auer e sangramento (coagulopatia) sugere leucemia promielocítica aguda (LMA M3), emergência hematológica pelo risco de CIVD. O ácido transretinoico (ATRA) deve ser iniciado imediatamente, já na suspeita, sem esperar a confirmação genética t(15;17).",
    "commentary": "Aguardar HLA e citogenética (B): o atraso aumenta a mortalidade por hemorragia.\n\nCorticoide para leucocitose (C): não é o tratamento; é usado na profilaxia da síndrome de diferenciação.\n\nSó transfundir e adiar (D): o suporte transfusional é feito junto, mas o ATRA não deve ser adiado.",
    "tip": "Suspeita de LPA (Auer + coagulopatia) → ATRA imediato.",
    "reference": "NCCN Guidelines — Acute Myeloid Leukemia (APL), 2024. ELN — Management of APL, 2019.",
    "tags": [
      "leucemia promielocítica aguda",
      "ácido transretinoico",
      "bastonetes de Auer",
      "hematologia"
    ]
  },
  {
    "id": "iccii2026-15",
    "topography": "14",
    "topic": "Sepse e choque séptico",
    "module": "Cirurgia",
    "text": "Paciente de 47 anos com diverticulite complicada apresenta peritonite e choque séptico, já em norepinefrina. Culturas são colhidas; hemodinamicamente instável. Qual a melhor estratégia inicial de antibioticoterapia empírica?",
    "options": [
      "Ceftriaxona isolada.",
      "Vancomicina isolada.",
      "Metronidazol com ciprofloxacino.",
      "Piperacilina–tazobactam e considerar adicionar vancomicina."
    ],
    "correctAnswer": 3,
    "explanation": "Peritonite secundária com choque séptico (infecção intra-abdominal grave): antibiótico de amplo espectro imediato, com cobertura de gram-negativos, anaeróbios e Pseudomonas, como piperacilina-tazobactam, considerando vancomicina se houver risco de MRSA/enterococo resistente, além do controle cirúrgico do foco.",
    "commentary": "Ceftriaxona isolada (A): não cobre anaeróbios nem Pseudomonas.\n\nVancomicina isolada (B): não cobre gram-negativos nem anaeróbios.\n\nMetronidazol + ciprofloxacino (C): espectro insuficiente para choque séptico e alta resistência às quinolonas.",
    "tip": "Infecção abdominal grave: pip-tazo (ou carbapenêmico) + controle do foco.",
    "reference": "Surviving Sepsis Campaign, 2021. SIS/IDSA — Intra-abdominal infection guidelines, 2017.",
    "tags": [
      "choque séptico",
      "peritonite",
      "piperacilina-tazobactam",
      "diverticulite complicada"
    ]
  },
  {
    "id": "iccii2026-16",
    "topography": "1.5",
    "topic": "Tempestade tireotóxica",
    "module": "Clínica Médica",
    "text": "Mulher de 39 anos com história de doença tireoidiana não tratada apresenta febre alta, taquicardia (150 bpm), confusão, vômitos e icterícia. Laboratórios mostram T4 livre elevado. Qual a conduta inicial mais adequada?",
    "options": [
      "Iniciar metimazol isoladamente.",
      "Realizar tireoidectomia de emergência.",
      "Administrar apenas propranolol e observar.",
      "Iniciar propiltiouracila (PTU) ou metimazol, beta-bloqueador para controle adrenérgico, corticosteroide e iodeto."
    ],
    "correctAnswer": 3,
    "explanation": "Febre alta, taquicardia, confusão, vômitos e icterícia em paciente com tireoidopatia não tratada: crise tireotóxica (escore de Burch-Wartofsky elevado). O tratamento combina tionamida (PTU de preferência, ou metimazol), betabloqueador, corticoide e iodo (uma hora após a tionamida), além de suporte.",
    "commentary": "Metimazol isolado (A): insuficiente na crise.\n\nTireoidectomia de emergência (B): só após estabilização ou em falha clínica.\n\nSó propranolol (C): controla os sintomas adrenérgicos, mas não bloqueia a síntese e a liberação de hormônio.",
    "tip": "Crise tireotóxica: PTU → (1 h depois) iodo + betabloqueador + hidrocortisona.",
    "reference": "ATA Guidelines for Hyperthyroidism and Other Causes of Thyrotoxicosis, 2016. SBEM.",
    "tags": [
      "crise tireotóxica",
      "propiltiouracil",
      "hipertireoidismo",
      "endocrinologia"
    ]
  },
  {
    "id": "iccii2026-17",
    "topography": "2.1",
    "topic": "Fibrose pulmonar",
    "module": "Clínica Médica",
    "text": "Mulher de 54 anos, professora, tosse progressiva há 9 meses, dispneia aos pequenos esforços e perda de 5 kg. Ex-tabagista (parou há 15 anos). TC de tórax mostra padrão fibrótico predominantemente nas áreas centrais com bronquiectasias de tração; prova de função pulmonar com redução importante de DLCO. Biópsia transbrônquica sugere pneumonite por hipersensibilidade. Qual a melhor abordagem terapêutica inicial?",
    "options": [
      "Antibiótico de amplo espectro por 14 dias.",
      "Iniciar apenas reabilitação pulmonar e aguardar evolução.",
      "Prescrever broncodilatador de longa ação e ácido acetilsalicílico.",
      "Corticoterapia oral em dose de ataque e avaliação minuciosa de exposição ambiental com remoção da fonte."
    ],
    "correctAnswer": 3,
    "explanation": "Pneumonite por hipersensibilidade fibrótica: o passo mais importante é identificar e afastar o antígeno desencadeante, associado à corticoterapia sistêmica (podendo-se usar poupadores de corticoide ou antifibróticos depois).",
    "commentary": "Antibiótico (A): não é infecção.\n\nSó reabilitação (B): é adjuvante, não trata a inflamação.\n\nBroncodilatador e AAS (C): sem papel no tratamento.",
    "tip": "Pneumonite por hipersensibilidade: afastar a exposição é a principal medida.",
    "reference": "ATS/JRS/ALAT Clinical Practice Guideline — Hypersensitivity Pneumonitis, 2020. SBPT — Diretrizes de doenças pulmonares intersticiais.",
    "tags": [
      "pneumonite por hipersensibilidade",
      "doença pulmonar intersticial",
      "corticoterapia",
      "pneumologia"
    ]
  },
  {
    "id": "iccii2026-18",
    "topography": "2.2",
    "topic": "Endocardite infecciosa",
    "module": "Clínica Médica",
    "text": "Paciente com prótese valvar aórtica biológica, febre e sopro novo. Ecocardiograma mostra vegetação de 18 mm no lado arterial da válvula. Nas últimas 24 horas apresentou déficit neurológico compatível com AVC embólico isquêmico. Hemoculturas positivas para Staphylococcus aureus sensível. Qual a melhor conduta cirúrgica/antimicrobiana?",
    "options": [
      "Apenas terapia antimicrobiana por 6 semanas, sem cirurgia, por risco hemorrágico cerebral.",
      "Cirurgia valvar urgente indicada apesar do AVC isquêmico recente.",
      "Aguardar 6 semanas após AVC para realizar cirurgia.",
      "Trocar a prótese por via percutânea."
    ],
    "correctAnswer": 1,
    "explanation": "Endocardite de prótese por S. aureus com vegetação > 10 mm e embolia cerebral: indicação de cirurgia valvar urgente para prevenir novas embolias e controlar a infecção. AVC isquêmico sem hemorragia e sem coma não contraindica a cirurgia.",
    "commentary": "Só antibiótico (A): o risco de nova embolia e de falha terapêutica é alto.\n\nAguardar 6 semanas (C): esse adiamento vale para AVC hemorrágico.\n\nTroca percutânea (D): não se faz em endocardite ativa.",
    "tip": "Endocardite: vegetação > 10 mm + embolia → cirurgia precoce; AVC hemorrágico adia.",
    "reference": "ESC Guidelines for the management of endocarditis, 2023.",
    "tags": [
      "endocardite infecciosa",
      "prótese valvar",
      "embolia séptica",
      "cirurgia cardíaca"
    ]
  },
  {
    "id": "iccii2026-19",
    "topography": "1.1",
    "topic": "Meningite",
    "module": "Clínica Médica",
    "text": "Homem de 58 anos chega prostrado, febril, rigidez de nuca e alteração do nível de consciência. Suspeita de meningite bacteriana. Qual a sequência imediata correta no pronto-socorro?",
    "options": [
      "Somente administrar antipiréticos e observar.",
      "Iniciar antiviral empírico com aciclovir isolado.",
      "Aguardar punção lombar antes de antibioticoterapia para coletar LCR, mesmo com instabilidade.",
      "Nos casos de suspeita de meningite com sinais de instabilidade ou papiledema, colher hemoculturas e iniciar antibiótico empírico intravenoso."
    ],
    "correctAnswer": 3,
    "explanation": "Na suspeita de meningite bacteriana, colhem-se hemoculturas e inicia-se antibiótico empírico intravenoso (e dexametasona) sem demora. Se houver instabilidade, papiledema, déficit focal ou rebaixamento que exija TC antes da punção, o antibiótico não deve esperar o LCR.",
    "commentary": "Só antipiréticos (A): a meningite bacteriana é emergência.\n\nAciclovir isolado (B): pode ser associado se houver suspeita de encefalite herpética, mas não substitui o antibiótico.\n\nAguardar punção com instabilidade (C): atrasar o antibiótico aumenta a mortalidade.",
    "tip": "Meningite: antibiótico na primeira hora; não esperar TC nem punção.",
    "reference": "IDSA Practice Guidelines for Bacterial Meningitis, 2004. ESCMID Guideline, 2016.",
    "tags": [
      "meningite bacteriana",
      "antibioticoterapia empírica",
      "hemocultura",
      "emergência"
    ]
  },
  {
    "id": "iccii2026-20",
    "topography": "9",
    "topic": "Neutropenia febril",
    "module": "Clínica Médica",
    "text": "Homem de 56 anos com linfoma difuso de grandes células em quimioterapia (ciclo R-CHOP há 7 dias) procura pronto-socorro com febre de início súbito (38,6 °C), calafrios e mialgia. Está hipotenso (PA: 92/58 mmHg), FC: 115 bpm, taquipneico. Exame: mucosas secas. Hemograma: leucócitos 300/mm³, neutrófilos absolutos 60/mm³; creatinina 1,9 mg/dL (pré-quimioterapia 0,9), bilirrubina normal. Ele recebeu ciprofloxacino profilático oral durante o período aplásico até 48 horas atrás. Não há foco evidente de infecção localizada. Qual a conduta imediata mais correta?",
    "options": [
      "Tratar apenas com cefalexina oral por 5 dias, por ser neutropenia leve.",
      "Iniciar antibioticoterapia empírica amplo espectro cobrindo pseudomonas imediatamente.",
      "Aguardar resultados de hemoculturas e iniciar antibioticoterapia empírica dirigida somente se positiva.",
      "Suspender toda a quimioterapia e colocar paciente em isolamento reverso com prescrição de antibioticoterapia empírica amplo espectro."
    ],
    "correctAnswer": 1,
    "explanation": "Neutropenia febril grave (neutrófilos 60/mm³) com sinais de sepse (hipotensão, taquicardia, lesão renal) após quimioterapia: antibiótico empírico intravenoso de amplo espectro com cobertura antipseudomonas (cefepima, pip-tazo ou carbapenêmico) imediatamente, idealmente na primeira hora.",
    "commentary": "Cefalexina oral (A): a neutropenia é profunda e o paciente está instável.\n\nEsperar hemoculturas (C): o atraso aumenta a mortalidade.\n\nIsolamento reverso (D): não tem benefício comprovado; o essencial é o antibiótico.",
    "tip": "Neutropenia febril: antibiótico antipseudomonas em até 1 hora.",
    "reference": "IDSA Clinical Practice Guideline — Febrile Neutropenia, 2010/2018. NCCN — Prevention and Treatment of Cancer-Related Infections, 2024.",
    "tags": [
      "neutropenia febril",
      "antibioticoterapia empírica",
      "pseudomonas",
      "oncologia"
    ]
  },
  {
    "id": "iccii2026-21",
    "topography": "8",
    "topic": "Obesidade",
    "module": "Cirurgia",
    "text": "Em relação às indicações clássicas da cirurgia bariátrica, assinale a alternativa correta.",
    "options": [
      "IMC ≥ 30 kg/m² com comorbidades já indica cirurgia.",
      "IMC ≥ 25 kg/m² com hipertensão resistente já indica cirurgia.",
      "Apenas pacientes com menos de 60 anos podem ser submetidos ao procedimento.",
      "IMC ≥ 35 kg/m² com comorbidades graves ou IMC ≥ 40 kg/m², independentemente de comorbidades, são indicações aceitas."
    ],
    "correctAnswer": 3,
    "explanation": "As indicações clássicas de cirurgia bariátrica (NIH 1991, CFM) são IMC ≥ 40 kg/m² independentemente de comorbidades, ou IMC ≥ 35 kg/m² com comorbidades graves, após falha do tratamento clínico. A Resolução CFM 2.429/2025 ampliou para IMC ≥ 30 em situações específicas, mas o enunciado pede as indicações clássicas.",
    "commentary": "IMC ≥ 30 com comorbidades (A): não é indicação clássica.\n\nIMC ≥ 25 com hipertensão (B): não é indicação.\n\nSó abaixo de 60 anos (C): idosos podem ser operados após avaliação de risco-benefício.",
    "tip": "Clássico: IMC ≥ 40 ou ≥ 35 com comorbidade.",
    "reference": "Conselho Federal de Medicina — Resolução nº 2.131/2015 e atualizações. ASMBS/IFSO 2022.",
    "tags": [
      "cirurgia bariátrica",
      "obesidade",
      "índice de massa corporal",
      "indicações cirúrgicas"
    ]
  },
  {
    "id": "iccii2026-22",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "A respeito do manejo das principais complicações pós operatórias relacionadas ao uso de anestésicos locais, assinale a alternativa INCORRETA.",
    "options": [
      "Uma complicação importante relacionada a coadministração intravenosa de ondasetrona e metoclopramida para combate de náuseas e vômitos tem sido a bradiarritmia, incluindo um ritmo de escape juncional lento e bigeminismo ventricular.",
      "A obstrução da via aérea é mais comum em decorrência da obstrução da orofaringe pela língua e pelas partes moles, como consequência dos efeitos residuais dos anestésicos gerais, analgésicos ou relaxantes musculares.",
      "A anestesia geral tem efeitos profundos sobre os mecanismos de termorregulação, e é necessário o aquecimento intraoperatório ativo para manter a normotermia na maioria das condições.",
      "Hipotensão e hipertensão são frequentemente encontradas nas salas de recuperação; dentre as causas para essas situações, estão a hipoxemia e a hipercapnia."
    ],
    "correctAnswer": 3,
    "explanation": "O gabarito considerou incorreta a alternativa D. Hipotensão e hipertensão são frequentes na recuperação anestésica; a hipoxemia e a hipercapnia causam sobretudo hipertensão e taquicardia (estímulo simpático), enquanto a hipotensão costuma decorrer de hipovolemia, sangramento ou efeito residual dos anestésicos.",
    "commentary": "Bradiarritmia com ondansetrona + metoclopramida (A): é complicação descrita na literatura.\n\nObstrução de via aérea por língua e partes moles (B): correta; é a causa mais comum na recuperação.\n\nNecessidade de aquecimento ativo (C): correta; a anestesia geral inibe a termorregulação.",
    "alert": "O enunciado fala em \"anestésicos locais\", mas as alternativas tratam de complicações da anestesia geral; e a afirmação D é parcialmente verdadeira (hipoxemia e hipercapnia causam hipertensão). Questão de redação confusa.",
    "tip": "Recuperação anestésica: obstrução por língua é a principal causa de obstrução de via aérea.",
    "reference": "Miller's Anesthesia, 9ª ed. — Recuperação pós-anestésica.",
    "tags": [
      "recuperação pós-anestésica",
      "complicações anestésicas",
      "hipotermia",
      "anestesiologia"
    ]
  },
  {
    "id": "iccii2026-23",
    "topography": "3.4",
    "topic": "Pancreatite crônica",
    "module": "Cirurgia",
    "text": "Complicações típicas da pancreatite crônica incluem",
    "options": [
      "diabetes mellitus, insuficiência exócrina e pseudocistos.",
      "esplenomegalia e hipertensão portal pré-hepática.",
      "pancreatoblastoma e colangite aguda.",
      "ascite quilosa e cirrose hepática."
    ],
    "correctAnswer": 0,
    "explanation": "As complicações típicas da pancreatite crônica são diabetes (insuficiência endócrina), insuficiência exócrina (esteatorreia), pseudocistos, dor crônica, estenose biliar ou duodenal, trombose de veia esplênica e câncer de pâncreas.",
    "commentary": "Esplenomegalia e hipertensão portal (B): podem ocorrer por trombose da veia esplênica (hipertensão portal segmentar), mas não são as complicações típicas principais.\n\nPancreatoblastoma (C): tumor pediátrico raro, sem relação.\n\nAscite quilosa e cirrose (D): não são complicações típicas.",
    "tip": "Pancreatite crônica: tríade — calcificações, esteatorreia, diabetes.",
    "reference": "Sabiston Textbook of Surgery, 21ª ed. — Pâncreas. ACG Clinical Guideline — Chronic Pancreatitis, 2020.",
    "tags": [
      "pancreatite crônica",
      "insuficiência pancreática",
      "pseudocisto",
      "diabetes"
    ]
  },
  {
    "id": "iccii2026-24",
    "topography": "6.2",
    "topic": "Síndrome compartimental",
    "module": "Cirurgia",
    "text": "Paciente, 35 anos de idade, vítima de esmagamento no membro superior esquerdo, durante atropelamento por automóvel, chega ao Pronto Atendimento com sinais compatíveis com Síndrome Compartimental. A respeito dessa síndrome, assinale a alternativa correta.",
    "options": [
      "O sintoma mais sensível para o diagnóstico é dor.",
      "A ausência de pulso distal ocorre, frequentemente no início do quadro.",
      "Punção local para descompressão deve ser a medida inicial para este paciente.",
      "Após descompressão cirúrgica por fasciotomia, as incisões de pele devem ser fechadas primariamente."
    ],
    "correctAnswer": 0,
    "explanation": "Na síndrome compartimental, o sintoma mais precoce e sensível é a dor desproporcional à lesão, que piora com o estiramento passivo dos músculos do compartimento.",
    "commentary": "Ausência de pulso no início (B): é sinal tardio; o pulso costuma estar presente.\n\nPunção para descompressão (C): o tratamento é fasciotomia.\n\nFechamento primário após fasciotomia (D): as incisões ficam abertas e são fechadas depois (ou com enxerto).",
    "tip": "Síndrome compartimental: dor ao estiramento passivo é o sinal mais precoce; pulso ausente é tardio.",
    "reference": "ATLS, 10ª ed. — Trauma musculoesquelético.",
    "tags": [
      "síndrome compartimental",
      "fasciotomia",
      "trauma de extremidades",
      "ortopedia"
    ]
  },
  {
    "id": "iccii2026-25",
    "topography": "3.2",
    "topic": "Hepatocarcinoma",
    "module": "Cirurgia",
    "text": "Qual, dentre os abaixo relacionados, é o principal fator de risco para o carcinoma hepatocelular?",
    "options": [
      "Esteatose hepática isolada.",
      "Consumo moderado de álcool.",
      "Colelitíase com coledocolitíase.",
      "Hepatite viral crônica (HBV ou HCV)."
    ],
    "correctAnswer": 3,
    "explanation": "As hepatites virais crônicas B e C são os principais fatores de risco para carcinoma hepatocelular no mundo, geralmente sobre cirrose (mas a hepatite B pode causar CHC sem cirrose). Outros fatores: álcool, esteato-hepatite (DHGNA), aflatoxina e hemocromatose.",
    "commentary": "Esteatose isolada (A): o risco aumenta com esteato-hepatite e cirrose, não com esteatose simples.\n\nÁlcool moderado (B): o risco vem do consumo abusivo e da cirrose.\n\nColelitíase (C): não é fator de risco para CHC.",
    "tip": "Rastrear CHC (USG ± AFP a cada 6 meses) em cirróticos e em hepatite B crônica de risco.",
    "reference": "AASLD Practice Guidance on HCC, 2023. EASL Guidelines on HCC, 2018.",
    "tags": [
      "carcinoma hepatocelular",
      "hepatite B",
      "hepatite C",
      "hepatologia"
    ]
  },
  {
    "id": "iccii2026-26",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "A decisão de incorporar, no âmbito do SUS, os testes moleculares para detecção de HPV oncogênico, em 2024, permitiu a atualização das diretrizes de rastreamento do câncer de cérvice uterina. Com base nesta publicação, pode se afirmar corretamente em relação ao rastreamento do câncer de colo uterino.",
    "options": [
      "A população alvo são mulheres, 25 a 60 anos de idade, que devem realizar teste de DNA-HPV a cada três anos.",
      "Caso o teste para DNA-HPV não detecte nenhuma variável de HPV, a paciente está liberada para repetir o teste com cinco anos.",
      "Caso o rastreamento seja realizado inadvertidamente antes dos 25 anos de idade, um eventual resultado com presença de qualquer tipo de HPV, deve ser considerado como infecção latente, e a paciente deve ser encaminhada para colposcopia.",
      "Caso o resultado do teste DNA – HPV seja positivo para variantes oncogênicas 16 e/ou 18, as pacientes devem ser encaminhadas para colposcopia diretamente, e caso não tenham doença cervical presente, estão liberadas para repetir o teste com três anos."
    ],
    "correctAnswer": 1,
    "explanation": "Nas novas diretrizes de rastreamento com teste de DNA-HPV oncogênico, resultado negativo permite repetir o teste em 5 anos.",
    "commentary": "25 a 60 anos a cada 3 anos (A): a faixa é 25 a 64 anos e o intervalo é de 5 anos.\n\nHPV antes dos 25 como infecção latente com colposcopia (C): em mulheres jovens o HPV costuma ser transitório; a orientação é não rastrear antes dos 25.\n\nHPV 16/18 sem doença repete em 3 anos (D): após colposcopia sem lesão, repete-se o teste em 1 ano.",
    "tip": "Rastreamento por DNA-HPV: 25–64 anos, a cada 5 anos se negativo; 16/18 → colposcopia.",
    "reference": "Ministério da Saúde/INCA — Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero, 2025.",
    "tags": [
      "câncer de colo do útero",
      "teste de DNA-HPV",
      "rastreamento",
      "ginecologia"
    ]
  },
  {
    "id": "iccii2026-27",
    "topography": "16",
    "topic": "Trauma torácico",
    "module": "Cirurgia",
    "text": "Paciente, 30 anos, politraumatizado, deu entrada no pronto socorro com desconforto respiratório moderado, FR 30, sat O2 85% em ar ambiente, PA: 80x50 mmHg. No exame físico, possuía turgência jugular, expansão torácica assimétrica e murmúrio vesicular abolido em hemitórax esquerdo, abdome flácido, e depressível, pelve sem sinais de instabilidade. Diante do diagnóstico presuntivo do caso acima, conforme o ATLS 10ª edição, qual dos manejos abaixo em relação ao caso está INCORRETO?",
    "options": [
      "O caso acima requer descompressão imediata e pode ser tratado inicialmente inserindo-se rapidamente um grande cateter sobre agulha preferencialmente, na parede anterior do tórax ou 5º espaço intercostal entre a linha axilar anterior e média.",
      "O tratamento definitivo, requer drenagem em selo d’água no 5º espaço intercostal linha hemiclavicular esquerda.",
      "Se disponível, o quadro clínico acima, poderá ser diagnosticado através de ultrassom por intermédio do exame FAST estendido.",
      "A realização de radiografia não deve atrasar o diagnóstico e a tomada de conduta em relação a este caso."
    ],
    "correctAnswer": 1,
    "explanation": "Turgência jugular, desvio/assimetria torácica, MV abolido à esquerda, hipoxemia e hipotensão: pneumotórax hipertensivo. A alternativa incorreta é a B: a drenagem torácica definitiva é feita no 5º espaço intercostal, entre as linhas axilares anterior e média, e não na linha hemiclavicular.",
    "commentary": "Descompressão com agulha no 5º EIC (A): correta; o ATLS 10 sugere o 5º espaço entre as linhas axilares anterior e média em adultos (ou 2º EIC na linha hemiclavicular).\n\neFAST (C): correta; o ultrassom identifica o pneumotórax.\n\nNão atrasar por radiografia (D): correta; o diagnóstico é clínico.",
    "tip": "Pneumotórax hipertensivo: diagnóstico clínico; agulha e depois dreno no 5º EIC entre axilar anterior e média.",
    "reference": "ATLS, 10ª ed. — Trauma torácico.",
    "tags": [
      "pneumotórax hipertensivo",
      "drenagem torácica",
      "ATLS",
      "trauma torácico"
    ]
  },
  {
    "id": "iccii2026-28",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "Um paciente de 22 anos apresenta dor abdominal há 24 horas, inicialmente em região periumbilical, que migrou para fossa ilíaca direita, associada a náuseas, febre baixa e anorexia. No exame físico, apresenta dor à palpação profunda em fossa ilíaca direita, sinal de Blumberg positivo e leucocitose com desvio à esquerda. Qual é a conduta mais adequada?",
    "options": [
      "Iniciar antibioticoterapia e observar evolução clínica, sem necessidade de intervenção cirúrgica imediata.",
      "Prescrever analgésicos e liberar o paciente com retorno ambulatorial em 48 horas.",
      "Solicitar colonoscopia para confirmar o diagnóstico antes da cirurgia.",
      "Indicar apendicectomia de urgência."
    ],
    "correctAnswer": 3,
    "explanation": "Dor periumbilical que migra para a fossa ilíaca direita, anorexia, náuseas, febre baixa, Blumberg positivo e leucocitose com desvio: apendicite aguda (Alvarado alto). A conduta é apendicectomia de urgência.",
    "commentary": "Antibiótico sem cirurgia (A): é opção apenas em casos selecionados de apendicite não complicada; com peritonite localizada e quadro típico, opera-se.\n\nAnalgesia e alta (B): inadequado.\n\nColonoscopia (C): contraindicada e desnecessária.",
    "tip": "Escore de Alvarado ≥ 7 = alta probabilidade de apendicite.",
    "reference": "WSES Jerusalem Guidelines for acute appendicitis, 2020.",
    "tags": [
      "apendicite aguda",
      "apendicectomia",
      "abdome agudo inflamatório",
      "cirurgia"
    ]
  },
  {
    "id": "iccii2026-29",
    "topography": "16",
    "module": "Cirurgia",
    "text": "A anestesia locorregional emprega um anestésico para promover insensibilidade reversível e transitória em determinada região do corpo sem perda de consciência. A respeito desse tema, considere os itens a seguir:\n\nI- Associar adrenalina (vasoconstritor) aumenta a velocidade de absorção sistêmica do anestésico local, aumenta a dose máxima tolerada e a duração da analgesia e contribui para hemostasia. II- Dentre os sintomas de toxicidade iniciais dos anestésicos locais, incluem: sensação de gosto metálico, distúrbios visuais, convulsão tônico–clônica, e em casos mais graves, os sintomas podem progredir para rebaixamento do nível de consciência, coma, depressão respiratória e morte. III- A dose máxima da lidocaína sem vasoconstritor é 7 mg/kg, e com vasoconstritor 4,5 mg/kg.\n\nEstã(ão) correto(s)",
    "options": [
      "I, II e III.",
      "apenas I e III.",
      "apenas I e II.",
      "apenas a II."
    ],
    "correctAnswer": 3,
    "explanation": "Apenas o item II está correto: sintomas iniciais de toxicidade de anestésicos locais incluem gosto metálico, zumbido, parestesia perioral e distúrbios visuais, progredindo para convulsão, coma, depressão respiratória e colapso cardiovascular.",
    "commentary": "Item I: a adrenalina diminui (e não aumenta) a absorção sistêmica, o que permite dose maior e mais duração.\n\nItem III: os valores estão invertidos — lidocaína sem vasoconstritor até 4,5 mg/kg; com vasoconstritor até 7 mg/kg.\n\nPor isso estão erradas as opções que incluem I ou III (A, B e C).",
    "tip": "Lidocaína: 4,5 mg/kg sem adrenalina; 7 mg/kg com adrenalina. Toxicidade grave → emulsão lipídica 20%.",
    "reference": "Miller's Anesthesia, 9ª ed. — Anestésicos locais. ASRA Practice Advisory on LAST, 2020.",
    "tags": [
      "anestésicos locais",
      "lidocaína",
      "intoxicação por anestésico local",
      "anestesiologia"
    ]
  },
  {
    "id": "iccii2026-30",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "A respeito de manejo de dor no pós-operatório, assinale a alternativa correta.",
    "options": [
      "A analgesia epidural torácica é utilizada no pós operatório em casos de cirurgias abdominais altas. Dentre suas vantagens, tem-se a diminuição do uso de opioides, melhora da função gastrointestinal e redução da perda sanguínea intraoperatória, devido ao bloqueio simpático e vasodilatação que reduzem a pressão venosa central.",
      "Modalidades analgésicas não farmacológicas como acupuntura, Transcutaneous electrical nerve stimulation (TENS), habilidades de enfrentamento e meditação são pouco eficazes no tratamento de dor pós-operatória a curto e longo prazo.",
      "Os opioides têm indicação precisa para uso no pós operatório imediato, e quando usados também no pré-operatório o paciente tem menos chance de desenvolver tolerância e dependência posteriormente.",
      "Prurido, sonolência, retenção de urina e constipação não são efeitos adversos indesejados em pacientes que recebem morfina na prescrição pós-operatória."
    ],
    "correctAnswer": 0,
    "explanation": "A analgesia peridural torácica em cirurgias abdominais altas reduz o consumo de opioides, melhora a função gastrointestinal (bloqueio simpático favorece o peristaltismo) e pode reduzir a perda sanguínea intraoperatória.",
    "commentary": "Medidas não farmacológicas pouco eficazes (B): TENS, acupuntura e técnicas cognitivas são úteis como adjuvantes.\n\nOpioide pré-operatório reduz tolerância (C): o uso prévio aumenta a tolerância e o risco de dependência.\n\nPrurido, sonolência, retenção e constipação não são indesejados (D): são efeitos adversos clássicos da morfina.",
    "tip": "Analgesia multimodal: poupar opioide; peridural torácica em cirurgia abdominal alta.",
    "reference": "ERAS Society Guidelines. Miller's Anesthesia, 9ª ed. — Dor aguda pós-operatória.",
    "tags": [
      "dor pós-operatória",
      "analgesia peridural",
      "opioides",
      "anestesiologia"
    ]
  },
  {
    "id": "iccii2026-31",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "A displasia do desenvolvimento do quadril (DDQ) é uma afecção que acompanha a história da medicina e caracteriza-se por englobar todas as variações que afetam a estabilidade coxofemoral em crescimento do bebê. Considerando os fatores epidemiológicos e etiológicos, pode-se considerar um grupo de pacientes com maior risco de desenvolver a DDQ se",
    "options": [
      "posição pélvica.",
      "Poligodrâmnio.",
      "gênero masculino.",
      "deformidade dos membros superiores."
    ],
    "correctAnswer": 0,
    "explanation": "Os principais fatores de risco para displasia do desenvolvimento do quadril são apresentação pélvica, sexo feminino, história familiar, primiparidade e oligoidrâmnio (espaço intrauterino reduzido), além de deformidades associadas (torcicolo congênito, pé torto).",
    "commentary": "Polidrâmnio (B): o fator associado é o oligoidrâmnio.\n\nSexo masculino (C): a DDQ é muito mais comum em meninas.\n\nDeformidade de membros superiores (D): associam-se torcicolo e deformidades dos pés.",
    "tip": "DDQ: pélvica + menina + primogênita + história familiar → USG de quadril.",
    "reference": "Sociedade Brasileira de Pediatria/SBOT — Displasia do desenvolvimento do quadril, 2019.",
    "tags": [
      "displasia do desenvolvimento do quadril",
      "apresentação pélvica",
      "ortopedia pediátrica",
      "triagem neonatal"
    ]
  },
  {
    "id": "iccii2026-32",
    "topography": "14",
    "topic": "Emergências pediátricas",
    "module": "Pediatria",
    "text": "Segundo a Organização Mundial de Saúde, em todo o mundo, há relato de mais de 370 mil mortes todos os anos em decorrência de afogamento. Sobre isso, é correto afirmar que",
    "options": [
      "haverá alteração na permeabilidade dos capilares pulmonares, com o extravasamento de líquidos para os alvéolos e espaço intersticial.",
      "embora existam diferenças osmóticas entre água doce e salgada, a aspiração de ambos os tipos causa graus diferentes de lesão pulmonar.",
      "o pulmão é o órgão de maior comprometimento, iniciando o processo de hiperoxia.",
      "a hipertensão pulmonar pode ser exacerbada pela falta de mediadores inflamatórios."
    ],
    "correctAnswer": 0,
    "explanation": "No afogamento, a aspiração de água lesa o surfactante e o epitélio alveolar, aumentando a permeabilidade dos capilares pulmonares, com extravasamento de líquido para alvéolos e interstício (edema pulmonar), shunt e hipoxemia.",
    "commentary": "Graus diferentes de lesão entre água doce e salgada (B): apesar das diferenças osmóticas, a lesão pulmonar clínica é semelhante.\n\nHiperoxia (C): o processo leva a hipoxemia.\n\nFalta de mediadores inflamatórios (D): a inflamação exacerba a lesão, não o contrário.",
    "tip": "Afogamento: a hipóxia é o problema central — ventilar primeiro.",
    "reference": "Sociedade Brasileira de Salvamento Aquático (Sobrasa) — Diretrizes de afogamento. SBP — Afogamento na infância.",
    "tags": [
      "afogamento",
      "edema pulmonar",
      "hipoxemia",
      "emergência pediátrica"
    ]
  },
  {
    "id": "iccii2026-33",
    "topography": "11",
    "module": "Pediatria",
    "text": "O momento do nascimento envolve um sentimento de satisfação plena e de bem-estar de uma família que passa nove meses planejando a chegada da criança e a melhor forma de recebê-la, com amor, carinho e atenção. Contudo, globalmente, um em cada dez recém-nascidos (RN) não apresenta movimentos respiratórios ao nascer, demandando procedimentos da reanimação para prevenir a asfixia. Sobre asfixia neonatal e encefalopatia hipóxico-isquêmica (EHI), é melhor dizer que",
    "options": [
      "o manejo da EHI, que antes se limitava ao suporte de vida, atualmente inclui a hipotermia terapêutica, considerada efetiva para reduzir o sofrimento cerebral desses neonatos, melhorando o prognóstico de uma parcela significativa deles, quando instalada nas primeiras seis horas após o insulto.",
      "a asfixia perinatal é a primeira maior causa de óbito nos primeiros 5 anos de vida e sua principal complicação é a encefalopatia hipóxico-isquêmica (EHI), com perda de potencialidade de vida da criança, com pequeno impacto familiar e social.",
      "a asfixia perinatal desenvolve-se quando há hiperperfusão tecidual significativa e aumento da oferta de oxigênio decorrente das mais diversas etiologias durante o período periparto. É a principal causadora da EHI.",
      "há um a quatro recém-nascidos com EHI para cada mil RN pré-termo (RNPT), e a taxa de mortalidade dos RN asfixiados que desenvolvem encefalopatia varia de 25% a 55%."
    ],
    "correctAnswer": 0,
    "explanation": "Na encefalopatia hipóxico-isquêmica moderada a grave em RN ≥ 35–36 semanas, a hipotermia terapêutica iniciada nas primeiras 6 horas de vida reduz morte e sequelas neurológicas, sendo hoje parte do tratamento padrão.",
    "commentary": "Primeira causa de morte com pequeno impacto (B): é causa importante, mas não a primeira, e o impacto familiar e social é grande.\n\nHiperperfusão com mais oxigênio (C): a asfixia é causada por hipoperfusão e hipóxia.\n\nIncidência em pré-termo (D): os números citados se referem a RN a termo.",
    "tip": "EHI: hipotermia terapêutica em até 6 horas, por 72 horas, a 33–34 °C.",
    "reference": "Sociedade Brasileira de Pediatria — Programa de Reanimação Neonatal, 2022. SBP — Hipotermia terapêutica.",
    "tags": [
      "encefalopatia hipóxico-isquêmica",
      "asfixia perinatal",
      "hipotermia terapêutica",
      "neonatologia"
    ]
  },
  {
    "id": "iccii2026-34",
    "topography": "11",
    "topic": "Desnutrição",
    "module": "Pediatria",
    "text": "A desnutrição energético-proteica (DEP) é um problema de saúde pública global, especialmente em crianças menores de 5 anos. De acordo com a Organização Mundial de Saúde (OMS), 47 milhões de crianças com menos de 5 anos são desnutridas, sendo que 14,3 milhões possuem desnutrição grave, contribuindo com 45% das mortes nesta faixa etária. Sobre esta temática, é mais correto dizer que",
    "options": [
      "quando a desnutrição é primária a uma doença, pode-se usar o termo “desnutrição relacionada a doença” e incluir a condição como diretamente responsável pelo desequilíbrio nutricional. Enquanto a desnutrição comportamental ocasionada pelo desequilíbrio entre a demanda e a oferta de nutrientes é chamada de desnutrição secundária.",
      "clinicamente, a desnutrição possui quatro formas: wasting (baixa estatura por idade), stunting (definida como baixo peso por estatura), baixo peso por idade e deficiência de macronutrientes (fome oculta), podendo estar associadas entre si.",
      "quanto à gravidade, a desnutrição pode ser classificada de acordo com as formas clínicas: edematosa (marasmo) ou não edematosa (kwashiorkor ou kwashiorkor marasmático).",
      "o conceito ampliado de desnutrição engloba tanto a deficiência quanto o excesso de macro e micronutrientes, incluindo DEP, fome oculta e obesidade."
    ],
    "correctAnswer": 3,
    "explanation": "O conceito ampliado de má nutrição (malnutrition) da OMS engloba tanto a deficiência quanto o excesso de macro e micronutrientes: desnutrição energético-proteica, fome oculta (deficiência de micronutrientes) e sobrepeso/obesidade.",
    "commentary": "Primária e secundária invertidas (A): a desnutrição por doença é secundária; a por oferta inadequada é primária.\n\nWasting e stunting trocados (B): wasting é baixo peso para estatura e stunting é baixa estatura para idade; fome oculta é de micronutrientes.\n\nMarasmo edematoso (C): o kwashiorkor é a forma edematosa; o marasmo é não edematoso.",
    "tip": "Wasting = emagrecimento (P/E); stunting = nanismo (E/I).",
    "reference": "OMS — Malnutrition fact sheet, 2024. SBP — Tratado de Pediatria, 5ª ed. — Desnutrição.",
    "tags": [
      "desnutrição",
      "má nutrição",
      "fome oculta",
      "pediatria"
    ]
  },
  {
    "id": "iccii2026-35",
    "topography": "11",
    "topic": "Cardiopatias congênitas",
    "module": "Pediatria",
    "text": "Algumas infecções maternas ocorridas durante a gestação, uso de algumas medicações e até algumas doenças maternas crônicas frequentemente se associam a cardiopatias congênitas dos bebês. Sobre essa temática, o melhor que se pode se relacionar é",
    "options": [
      "a rubéola, se ocorrer no 1º trimestre da gestação, pode resultar em estenose pulmonar e persistência do canal arterial (PCA) no recém-nascido.",
      "ingesta excessiva de álcool pode acarretar a síndrome alcoólica fetal, porém esta não tem associação com a presença de cardiopatias.",
      "o diabete materno diminui o risco de transposição das grandes artérias, CIV, PCA e de cardiomiopatia hipertrófica.",
      "anfetaminas, anticonvulsivantes (p.ex., fenitoínas), progesterona e estrogênios são pouco teratogênicos."
    ],
    "correctAnswer": 0,
    "explanation": "A rubéola congênita no primeiro trimestre causa a tríade de Gregg (catarata, surdez e cardiopatia); as cardiopatias mais típicas são persistência do canal arterial e estenose de ramos da artéria pulmonar.",
    "commentary": "Álcool sem cardiopatia (B): a síndrome alcoólica fetal associa-se a CIV e CIA.\n\nDiabetes diminui o risco (C): o diabetes materno aumenta o risco de TGA, CIV, PCA e cardiomiopatia hipertrófica.\n\nAnticonvulsivantes pouco teratogênicos (D): fenitoína, ácido valproico e outros são teratogênicos.",
    "tip": "Rubéola congênita: catarata, surdez, PCA e estenose pulmonar.",
    "reference": "Sociedade Brasileira de Pediatria — Tratado de Pediatria, 5ª ed. — Cardiopatias congênitas.",
    "tags": [
      "cardiopatia congênita",
      "rubéola congênita",
      "teratogênese",
      "pediatria"
    ]
  },
  {
    "id": "iccii2026-36",
    "topography": "9",
    "module": "Pediatria",
    "text": "A incidência de câncer em lactentes, nos EUA, é de 234 casos por milhão de lactentes por ano. Enquanto no Brasil, representa 6,3% do total de casos de câncer em crianças de 0 a 14 anos. Sobre essa temática, é correto afirmar que",
    "options": [
      "o diagnóstico só pode ser suspeitado na ultrassonografia do terceiro trimestre de gestação, não tendo condições radiológicas de suspeitas em ultrassonografias anteriores.",
      "os tipos mais comuns são, em ordem crescente de frequência: neuroblastoma, leucemias, tumores de SNC, retinoblastoma, tumores de células germinativas, sarcomas, tumores renais e hepatoblastomas.",
      "alguns fatores devem ser considerados causa de câncer em lactentes, como suscetibilidade genética, adquirida ou constitucional; exposição ambiental parental, intrauterina ou pós-natal; e metástase transplacentária.",
      "quanto ao prognóstico, enquanto neuroblastoma, retinoblastoma e tumores renais diagnosticados nessa faixa etária apresentam piores prognóstico do que em crianças maiores, o contrário se verifica para as leucemias e os tumores de SNC."
    ],
    "correctAnswer": 2,
    "explanation": "As causas de câncer em lactentes incluem suscetibilidade genética (constitucional ou adquirida), exposições ambientais (parentais, intrauterinas ou pós-natais) e, raramente, metástase transplacentária de câncer materno.",
    "commentary": "Só no 3º trimestre (A): alguns tumores podem ser suspeitados em ultrassons anteriores.\n\nOrdem de frequência (B): a sequência está incorreta; o neuroblastoma é o mais comum em lactentes, e a lista não é crescente.\n\nPrognóstico invertido (D): neuroblastoma em lactente tem melhor prognóstico que em crianças maiores; leucemias em lactentes têm pior prognóstico.",
    "tip": "Câncer no lactente: neuroblastoma é o mais comum e tem melhor prognóstico abaixo de 18 meses.",
    "reference": "Sociedade Brasileira de Pediatria — Tratado de Pediatria, 5ª ed. — Oncologia do lactente. INCA.",
    "tags": [
      "câncer em lactentes",
      "neuroblastoma",
      "oncologia pediátrica",
      "pediatria"
    ]
  },
  {
    "id": "iccii2026-37",
    "topography": "7.2",
    "module": "Pediatria",
    "text": "A acne é uma doença causada por um distúrbio multifatorial da unidade pilossebácea, caracterizada pela presença de comedões, pápulas, pústulas e nódulos. A apresentação clínica pode variar de um quadro comedônico, não inflamatório, até a uma doença inflamatória, com manifestações sistêmicas, chamada de acne fulminante. Sua importância também é dada pela alta prevalência, afetando aproximadamente 85% das pessoas, com pico de incidência durante a adolescência, sendo uma das queixas mais frequentes nos consultórios pediátricos e dermatológicos. Sobre acne na pediatria, o item mais assertivo é",
    "options": [
      "acne neonatal é a acne que se desenvolve em recém-nascidos do nascimento até a 6ª semana, e é mais frequente em meninas e parece decorrer da estimulação hormonal das glândulas sebáceas por andrógenos endógenos, somente.",
      "acne infantil é a acne que se inicia entre 1 e 7 anos de idade, ela é bastante comum e dificilmente há suspeita de endocrinopatia. A avaliação apropriada deve incluir doença de Cushing, tumores virilizantes e hiperplasia suprarrenal congênita.",
      "acne do pré-adolescente ocorre entre 7 e 11 anos de idade e sinaliza o despertar das glândulas adrenais. Nos últimos anos, esse distúrbio vem sendo observado cada vez mais raros em crianças e nunca mostram alterações hormonais patológicas associadas.",
      "acne do lactente acomete menos de 2% das crianças dessa faixa etária, é mais comum nos meninos. Inicia-se geralmente entre 6 semanas e 1 ano de idade, com pápulas inflamatórias em região malar, podendo ter comedões verdadeiros e pouca frequência de lesões em mento e dorso."
    ],
    "correctAnswer": 3,
    "explanation": "A acne do lactente (infantil precoce) começa entre 6 semanas e 1 ano, é mais comum em meninos e acomete menos de 2% das crianças, com pápulas inflamatórias e comedões verdadeiros, predominantemente na região malar.",
    "commentary": "Acne neonatal mais em meninas e só por andrógenos endógenos (A): é mais comum em meninos e sofre influência de andrógenos maternos e do RN; muitos casos são pustulose cefálica (Malassezia).\n\nAcne infantil comum e raramente endócrina (B): entre 1 e 7 anos é rara e exige investigar endocrinopatia.\n\nAcne pré-adolescente sem alterações hormonais (C): é cada vez mais frequente e pode haver alterações hormonais.",
    "tip": "Acne entre 1 e 7 anos = investigar hiperandrogenismo.",
    "reference": "Sociedade Brasileira de Pediatria/SBD — Acne na infância e adolescência. Eichenfield LF et al. Pediatrics, 2013.",
    "tags": [
      "acne",
      "dermatologia pediátrica",
      "hiperandrogenismo",
      "pediatria"
    ]
  },
  {
    "id": "iccii2026-38",
    "topography": "11",
    "topic": "Icterícia neonatal",
    "module": "Pediatria",
    "text": "A deficiência de glicose-6-fosfato desidrogenase (G6PD) faz parte de um grupo de distúrbios hereditários que envolvem o metabolismo eritrocitário, as eritroenzimopatias. Sobre essa deficiência, a melhor opção é",
    "options": [
      "a maioria dos indivíduos portadores de deficiência de G6PD é assintomática, porém pode manifestar hemólise de diferentes níveis de gravidade, quando exposta a fatores desencadeantes como medicamentos, infecções, corantes e alimentos.",
      "a deficiência de G6PD é bastante frequente no Brasil, porém nunca evolui para mortalidade neonatal e para morbidade infantil, mesmo quando evolui com as sequelas da hiperbilirrubinemia.",
      "o gene responsável pela G6PD é localizado no cromossomo Y (banda Y q25), e são descritas mais de 200 mutações associadas à deficiência enzimática. Afetam exclusivamente o sexo masculino.",
      "as crises de hemólise são identificadas em apenas duas diferentes situações clínicas: icterícia neonatal e anemia hemolítica aguda, não envolvendo nenhuma causa crônica."
    ],
    "correctAnswer": 0,
    "explanation": "A maioria dos portadores de deficiência de G6PD é assintomática, mas pode ter hemólise de gravidade variável quando exposta a desencadeantes: medicamentos oxidantes (primaquina, sulfas, nitrofurantoína), infecções, favas e corantes como azul de metileno.",
    "commentary": "Nunca causa morbimortalidade (B): a hiperbilirrubinemia neonatal pode causar kernicterus e óbito.\n\nGene no cromossomo Y (C): o gene fica no cromossomo X (Xq28); afeta mais homens, mas mulheres podem ser acometidas.\n\nSó duas situações, sem forma crônica (D): existe a anemia hemolítica crônica não esferocítica (classe I).",
    "tip": "G6PD: herança ligada ao X; evitar primaquina, sulfas e favas.",
    "reference": "Sociedade Brasileira de Pediatria — Deficiência de G6PD, 2021.",
    "tags": [
      "deficiência de G6PD",
      "anemia hemolítica",
      "icterícia neonatal",
      "hematologia pediátrica"
    ]
  },
  {
    "id": "iccii2026-39",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "A estatura é uma característica pessoal cada vez mais valorizada em nossa sociedade, sendo associada a melhor desempenho social, profissional, autoestima e qualidade de vida. A baixa estatura e a queda do ritmo de crescimento são queixas frequentes no atendimento pediátrico e um dos principais motivos de procura pelo endocrinologista pediátrico. Sobre baixa estatura, está correto, de forma mais assertiva, explicar que",
    "options": [
      "uma criança tem baixa estatura quando seu comprimento/altura se encontra mais de 2 desvios padrão (DP) abaixo da média para a idade e o sexo na curva de crescimento, ou abaixo do terceiro percentil.",
      "o crescimento pré-natal é tanto dependente da ação do hormônio de crescimento, quanto a fatores intrínsecos da gestação, como vascularização da placenta, nutrição do feto e de hormônios como insulina.",
      "a baixa estatura de origem pré-natal inclui crianças que nascem com algumas síndromes genéticas que apresentam o déficit de crescimento, porém não apresenta relação com as que nasceram pequenas para a idade gestacional (PIG).",
      "o crescimento é um processo complexo, dependente de vários fatores intrínsecos e extrínsecos à criança. A genética exerce papel fundamental, porém condições pré-natais e idade de início da puberdade não influenciam o ritmo de crescimento e a estatura adulta."
    ],
    "correctAnswer": 0,
    "explanation": "Define-se baixa estatura quando o comprimento ou altura está mais de 2 desvios-padrão abaixo da média para idade e sexo (escore Z < −2), aproximadamente abaixo do percentil 3.",
    "commentary": "Crescimento pré-natal dependente de GH (B): o crescimento fetal depende sobretudo de insulina, IGF, nutrição e placenta; o GH tem papel pequeno.\n\nSem relação com PIG (C): a criança nascida PIG sem recuperação é causa importante de baixa estatura.\n\nPré-natal e puberdade não influenciam (D): ambos influenciam o ritmo e a estatura final.",
    "tip": "Baixa estatura: escore Z < −2 (ou < P3); sempre comparar com o alvo familiar.",
    "reference": "Sociedade Brasileira de Pediatria — Baixa estatura, 2021. OMS — Curvas de crescimento.",
    "tags": [
      "baixa estatura",
      "crescimento",
      "escore Z",
      "endocrinologia pediátrica"
    ]
  },
  {
    "id": "iccii2026-40",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "A bronquiolite viral aguda (BVA) é uma doença inflamatória inespecífica que afeta as vias aéreas de pequeno calibre, e é caracterizada por inflamação aguda, edema e necrose de células epiteliais do trato respiratório das pequenas vias aéreas, promovendo impactação de muco intraluminal, causada por vírus. O termo BVA geralmente se aplica ao primeiro episódio de sibilância em lactentes. Sobre BVA e sua importante associação ao vírus sincicial respiratório (VSR), está correto afirmar, mais provavelmente, que",
    "options": [
      "a história clínica da BVA é de um quadro de infecção de via aérea inferior, que se inicia após 4-6 dias de incubação, com coriza, espirro e obstrução nasal, porém nunca tem febre.",
      "a ausculta respiratória pode apresentar sibilos, mas não estertores crepitantes e subcrepitantes, além de apresentar diminuição do tempo expiratório e até mesmo ruído de transmissão da via aérea superior.",
      "os fatores de risco para maior gravidade da BVA devido ao VSR são: displasia broncopulmonar ou outras doenças respiratórias crônicas, idade menor que 12 meses, sexo masculino, aglomeração, ausência de aleitamento materno, cardiopatia congênita e imunodeficiência.",
      "no decorrer de 2-3 dias há evolução para sintomatologia de acometimento de via aérea inferior e é nessa fase que surgem tosse e taquipneia leve, chegando à dispneia, uso de musculatura acessória como a abdominal, gemência ou batimento de aleta nasal, mas não chega à hipoxemia."
    ],
    "correctAnswer": 2,
    "explanation": "Os fatores de risco para bronquiolite grave pelo VSR incluem prematuridade e displasia broncopulmonar, cardiopatia congênita, imunodeficiência, idade baixa (sobretudo < 3–6 meses, e < 12 meses no geral), sexo masculino, aglomeração, ausência de aleitamento materno e tabagismo passivo.",
    "commentary": "Nunca tem febre (A): febre baixa é comum.\n\nSem estertores e com expiração encurtada (B): estertores são frequentes e a expiração é prolongada.\n\nNunca hipoxemia (D): a hipoxemia é comum e é critério de internação.",
    "tip": "Bronquiolite grave: prematuro, cardiopata, broncodisplásico, < 3 meses.",
    "reference": "Sociedade Brasileira de Pediatria — Diretrizes para o manejo da bronquiolite viral aguda, 2017.",
    "tags": [
      "bronquiolite viral aguda",
      "vírus sincicial respiratório",
      "fatores de risco",
      "pediatria"
    ]
  },
  {
    "id": "iccii2026-41",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Qual é a estrutura embrionária que geralmente regride nos fetos femininos?",
    "options": [
      "Ducto paramesonéfrico.",
      "Ducto mesonéfrico.",
      "Seio urogenital.",
      "Cristas genitais."
    ],
    "correctAnswer": 1,
    "explanation": "Nos fetos femininos (sem testosterona), o ducto mesonéfrico (de Wolff) regride, restando vestígios (epoóforo, paraoóforo, ducto de Gartner). Sem hormônio antimülleriano, o ducto paramesonéfrico (de Müller) se desenvolve em tubas, útero e terço superior da vagina.",
    "commentary": "Ducto paramesonéfrico (A): regride no feto masculino (por ação do AMH).\n\nSeio urogenital (C): forma bexiga, uretra e parte inferior da vagina.\n\nCristas genitais (D): originam as gônadas.",
    "tip": "Feminino: Müller fica, Wolff some; masculino: o contrário.",
    "reference": "Moore KL — Embriologia Clínica, 11ª ed. — Sistema urogenital.",
    "tags": [
      "embriologia",
      "ducto mesonéfrico",
      "ducto paramesonéfrico",
      "diferenciação sexual"
    ]
  },
  {
    "id": "iccii2026-42",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma mulher de 17 anos, G1P1, procura atendimento para iniciar método contraceptivo. Refere menstruações muito intensas e prolongadas (hipermenorragia) associadas a cólicas moderadas, com impacto na qualidade de vida. Relata dificuldade em lembrar de tomar medicamentos diariamente e tem muita preocupação com o ganho de peso. Está saudável, sem contraindicações clínicas. Qual o método mais adequado para essa paciente?",
    "options": [
      "Pílula combinada oral.",
      "DIU não hormonal (cobre).",
      "DIU hormonal (levonorgestrel).",
      "Implante subdérmico (etonogestrel)."
    ],
    "correctAnswer": 2,
    "explanation": "Adolescente com sangramento menstrual intenso, cólicas, dificuldade de adesão a comprimidos e preocupação com peso: o DIU de levonorgestrel é o mais adequado. É LARC (não depende de lembrar), reduz muito o fluxo menstrual e a dismenorreia e tem pouco impacto no peso.",
    "commentary": "Pílula combinada (A): reduz o fluxo, mas depende de adesão diária.\n\nDIU de cobre (B): pode aumentar o fluxo e as cólicas.\n\nImplante (D): é LARC, mas causa sangramento irregular e não é o melhor para controlar o fluxo intenso.",
    "tip": "Sangramento menstrual intenso + contracepção = DIU de levonorgestrel.",
    "reference": "FEBRASGO — Manual de anticoncepção, 2021. OMS — Critérios médicos de elegibilidade, 5ª ed.",
    "tags": [
      "anticoncepção",
      "DIU de levonorgestrel",
      "sangramento uterino anormal",
      "adolescência"
    ]
  },
  {
    "id": "iccii2026-43",
    "topography": "5.1",
    "topic": "Mioma uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente de 33 anos, G0P0, com infertilidade primária há dois anos, realiza avaliação ginecológica. O ultrassom transvaginal revela presença de miomas. Ela deseja engravidar e questiona se a retirada dos miomas pode melhorar suas chances. Com base nas evidências atuais, qual das seguintes afirmações é correta?",
    "options": [
      "Miomas subserosos reduzem significativamente a fertilidade e devem ser removidos.",
      "Miomas intramurais reduzem a fertilidade e sua retirada aumenta as taxas de gravidez.",
      "Miomas submucosos reduzem a fertilidade, e sua retirada pode melhorar os resultados reprodutivos.",
      "A miomectomia submucosa apresenta taxa de gravidez inferior à de mulheres inférteis sem miomas."
    ],
    "correctAnswer": 2,
    "explanation": "Miomas submucosos (que distorcem a cavidade) reduzem as taxas de implantação e gravidez, e sua ressecção histeroscópica melhora os resultados reprodutivos.",
    "commentary": "Subserosos reduzem fertilidade (A): não têm impacto relevante e não precisam ser retirados por infertilidade.\n\nIntramurais com benefício da retirada (B): podem reduzir a fertilidade, mas não há evidência consistente de que a miomectomia melhore os resultados.\n\nMiomectomia submucosa com taxas inferiores (D): após a ressecção, as taxas se aproximam das de mulheres sem miomas.",
    "tip": "Mioma e infertilidade: só o submucoso tem benefício claro de ser retirado.",
    "reference": "ASRM Practice Committee — Removal of myomas in asymptomatic patients to improve fertility, 2017. FEBRASGO.",
    "tags": [
      "mioma uterino",
      "infertilidade",
      "miomectomia histeroscópica",
      "ginecologia"
    ]
  },
  {
    "id": "iccii2026-44",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Durante a anamnese de uma paciente de 62 anos, você identifica os seguintes dados: menarca aos 11 anos, nulípara, menopausa aos 54 anos e avó com histórico de câncer de mama. Com base nessas informações, marque a opção que descreve os fatores de risco para câncer de mama.",
    "options": [
      "Menarca aos 11 anos e nuliparidade.",
      "Nuliparidade e avó com câncer de mama.",
      "Menarca aos 11 anos e menopausa aos 54 anos.",
      "Menopausa aos 54 anos e avó com câncer de mama."
    ],
    "correctAnswer": 0,
    "explanation": "Menarca precoce (antes dos 12 anos) e nuliparidade aumentam a exposição estrogênica e o risco de câncer de mama. Menopausa aos 54 anos não é considerada tardia (o fator de risco é após 55 anos), e avó é parente de 2º grau, com peso menor que parentes de 1º grau.",
    "commentary": "Nuliparidade e avó (B): a avó é parente de 2º grau, com risco pouco relevante isoladamente.\n\nMenarca e menopausa aos 54 (C): a menopausa só é fator de risco acima de 55 anos.\n\nMenopausa e avó (D): nenhum dos dois é fator relevante aqui.",
    "tip": "Câncer de mama: menarca < 12, menopausa > 55, nuliparidade, 1ª gestação > 30 anos, parente de 1º grau.",
    "reference": "INCA — Câncer de mama: fatores de risco, 2022.",
    "tags": [
      "câncer de mama",
      "fatores de risco",
      "menarca precoce",
      "nuliparidade"
    ]
  },
  {
    "id": "iccii2026-45",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma adolescente de 16 anos comparece à consulta sem apresentar menarca, embora tenha iniciado o desenvolvimento mamário aos 11 anos. Com base na classificação das anormalidades puberais, qual é o diagnóstico mais provável?",
    "options": [
      "Puberdade heterossexual.",
      "Puberdade precoce isossexual.",
      "Puberdade tardia ou interrompida.",
      "Desenvolvimento puberal assincrônico."
    ],
    "correctAnswer": 2,
    "explanation": "Telarca aos 11 anos sem menarca até os 16: a puberdade começou, mas não progrediu como esperado (a menarca costuma vir 2–3 anos após a telarca). Classifica-se como puberdade tardia ou interrompida (amenorreia primária), que deve ser investigada.",
    "commentary": "Puberdade heterossexual (A): seria virilização em menina.\n\nPuberdade precoce (B): começaria antes dos 8 anos.\n\nDesenvolvimento assincrônico (D): é a sequência alterada dos eventos (ex.: menarca antes das mamas, como na insensibilidade androgênica com pelos ausentes), o que não é o caso descrito.",
    "tip": "Amenorreia primária: sem menarca aos 15 anos com caracteres sexuais, ou 3 anos após a telarca.",
    "reference": "FEBRASGO — Amenorreia primária. Speroff — Endocrinologia Ginecológica, 9ª ed.",
    "tags": [
      "amenorreia primária",
      "puberdade tardia",
      "telarca",
      "ginecologia infantopuberal"
    ]
  },
  {
    "id": "iccii2026-46",
    "topography": "5.2",
    "topic": "Síndrome HELLP",
    "module": "Ginecologia e Obstetrícia",
    "text": "Para realizar cesariana em paciente com síndrome HELLP apresentando plaquetopenia acentuada, a anestesia de escolha é a",
    "options": [
      "raquidiana.",
      "peridural.",
      "local.",
      "geral."
    ],
    "correctAnswer": 3,
    "explanation": "Na síndrome HELLP com plaquetopenia acentuada (em geral < 70–80 mil/mm³), o bloqueio neuraxial (raqui ou peridural) é contraindicado pelo risco de hematoma espinhal. A anestesia geral é a escolha.",
    "commentary": "Raquidiana (A): contraindicada com plaquetas muito baixas.\n\nPeridural (B): também contraindicada (maior risco por agulha mais calibrosa e cateter).\n\nLocal (C): não é viável para cesariana.",
    "tip": "Bloqueio neuraxial em gestante: geralmente seguro com plaquetas ≥ 70–80 mil.",
    "reference": "FEBRASGO — Pré-eclâmpsia, 2023. SOAP Consensus — Neuraxial procedures in obstetric patients with thrombocytopenia, 2021.",
    "tags": [
      "síndrome HELLP",
      "plaquetopenia",
      "anestesia geral",
      "cesariana"
    ]
  },
  {
    "id": "iccii2026-47",
    "topography": "5.2",
    "module": "Ginecologia e Obstetrícia",
    "text": "Malformação congênita que mais frequentemente se associa à poliidrâmnia é a",
    "options": [
      "anencefalia.",
      "espinha bífida.",
      "atresia de esôfago.",
      "mielomeningocele."
    ],
    "correctAnswer": 0,
    "explanation": "O gabarito considerou a anencefalia como malformação mais frequentemente associada ao polidrâmnio, pela falta de deglutição fetal adequada e pela transudação de líquido pelas meninges expostas, além da poliúria.",
    "commentary": "Espinha bífida (B): pode cursar com polidrâmnio, mas menos frequentemente.\n\nAtresia de esôfago (C): também é causa clássica de polidrâmnio, especialmente sem fístula.\n\nMielomeningocele (D): forma de espinha bífida, com associação menos frequente.",
    "alert": "A atresia de esôfago (C) também é citada como causa clássica de polidrâmnio; o gabarito considerou a anencefalia como mais frequente, por sua maior prevalência.",
    "tip": "Polidrâmnio: anencefalia e obstruções altas do trato digestivo; oligoidrâmnio: agenesia renal.",
    "reference": "Zugaib — Obstetrícia, 4ª ed. — Distúrbios do líquido amniótico.",
    "tags": [
      "polidrâmnio",
      "anencefalia",
      "malformações fetais",
      "líquido amniótico"
    ]
  },
  {
    "id": "iccii2026-48",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Na gestação gemelar quando a divisão do ovo ocorre do quarto ao oitavo dia, resultará em ovos",
    "options": [
      "gêmeos acolados.",
      "dicoriônico – diamniótico.",
      "monocoriônico – diamniótico.",
      "mocoriônico – monoamniótico."
    ],
    "correctAnswer": 2,
    "explanation": "Em gêmeos monozigóticos, o tipo de placentação depende do momento da divisão: até o 3º dia, dicoriônica-diamniótica; do 4º ao 8º dia, monocoriônica-diamniótica (a mais comum); do 8º ao 12º, monocoriônica-monoamniótica; após o 13º, gêmeos acolados.",
    "commentary": "Acolados (A): divisão após o 13º dia.\n\nDicoriônica-diamniótica (B): divisão até o 3º dia.\n\nMonocoriônica-monoamniótica (D): divisão entre o 8º e o 12º dia.",
    "tip": "Divisão: < 3 dias DC/DA; 4–8 MC/DA; 8–12 MC/MA; > 13 acolados.",
    "reference": "Zugaib — Obstetrícia, 4ª ed. — Gestação gemelar.",
    "tags": [
      "gestação gemelar",
      "corionicidade",
      "amnionicidade",
      "obstetrícia"
    ]
  },
  {
    "id": "iccii2026-49",
    "topography": "5.2",
    "topic": "Hemorragia pós-parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "O quarto período do parto se caracteriza pela",
    "options": [
      "primeira hora após o parto.",
      "primeira hora após o delivramento.",
      "segunda hora após a saída da placenta.",
      "terceira hora após a saída da placenta."
    ],
    "correctAnswer": 1,
    "explanation": "O quarto período do parto (período de Greenberg) é a primeira hora após a dequitação (delivramento), fase de maior risco de hemorragia, em que ocorrem miotamponamento e trombotamponamento.",
    "commentary": "Primeira hora após o parto (A): começa após a saída da placenta, não do feto.\n\nSegunda hora (C): o período corresponde à primeira hora.\n\nTerceira hora (D): idem.",
    "tip": "Períodos: dilatação, expulsão, dequitação, Greenberg (1ª hora após a placenta).",
    "reference": "Zugaib — Obstetrícia, 4ª ed. — Assistência ao parto.",
    "tags": [
      "períodos do parto",
      "quarto período",
      "hemorragia pós-parto",
      "obstetrícia"
    ]
  },
  {
    "id": "iccii2026-50",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Qual é método mais utilizado para avaliação da vitalidade fetal intraparto?",
    "options": [
      "Dopplefluxometria.",
      "Cardiotocografia.",
      "Ultra-sonografia.",
      "Fetoscopia."
    ],
    "correctAnswer": 1,
    "explanation": "O método mais usado para avaliar a vitalidade fetal intraparto é a monitorização da frequência cardíaca fetal, seja por ausculta intermitente ou por cardiotocografia, sendo esta a alternativa listada.",
    "commentary": "Dopplerfluxometria (A): avalia a circulação feto-placentária na gestação, não no trabalho de parto.\n\nUltrassonografia (C): não monitora a vitalidade intraparto.\n\nFetoscopia (D): procedimento invasivo de diagnóstico/terapia fetal.",
    "tip": "Intraparto: ausculta intermitente no baixo risco; cardiotocografia contínua no alto risco.",
    "reference": "Ministério da Saúde — Diretrizes Nacionais de Assistência ao Parto Normal, 2017.",
    "tags": [
      "vitalidade fetal",
      "cardiotocografia",
      "trabalho de parto",
      "obstetrícia"
    ]
  }
];
