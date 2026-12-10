import { Question } from '../types';

// ICC 2026 (CE) — Prova I da residência médica. 50 questões, 4 alternativas.
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
export const ICCI_2026_QUESTIONS: Question[] = [
  {
    "id": "icci2026-1",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Sobre a saúde durante o Brasil colônia, é correto afirmar que os primeiros hospitais foram",
    "options": [
      "os hospitais reais lusitanos.",
      "as Santas Casas de Misericórdia.",
      "as clínicas privadas de médicos formados na Europa.",
      "os hospitais de campanha estabelecidos durante guerras."
    ],
    "correctAnswer": 1,
    "explanation": "Os primeiros hospitais do Brasil colonial foram as Santas Casas de Misericórdia, instituições filantrópicas ligadas à Igreja e às irmandades. A primeira foi fundada em Santos, por Brás Cubas, em 1543. Elas prestavam assistência caritativa aos pobres e desvalidos, numa época sem política pública de saúde.",
    "commentary": "Hospitais reais lusitanos (A): existiram hospitais militares, mas não foram os primeiros nem os principais.\n\nClínicas privadas de médicos europeus (C): os médicos formados eram raríssimos na colônia.\n\nHospitais de campanha (D): não foram a origem da assistência hospitalar.",
    "tip": "Primeiro hospital do Brasil: Santa Casa de Santos (1543).",
    "reference": "Polignano MV. História das políticas de saúde no Brasil: uma pequena revisão. Paim JS. O que é o SUS, 2009.",
    "tags": [
      "história da saúde pública",
      "santas casas de misericórdia",
      "brasil colônia",
      "saúde coletiva"
    ]
  },
  {
    "id": "icci2026-2",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "As epidemias que assolavam as cidades, principalmente a de peste bubônica, em 1899, no Porto de Santos, estimularam a criação, em 1900, de duas das principais instituições de saúde pública no País, dessa época. Tais instituições foram",
    "options": [
      "a Fundação Oswaldo Cruz e o Serviço Nacional de Saúde.",
      "o Instituto Pasteur e a Escola de Medicina do Rio de Janeiro.",
      "o Instituto Soroterápico Federal e o Instituto Butantã, em São Paulo.",
      "o Departamento Nacional de Saúde Pública e a Escola de Saúde Pública."
    ],
    "correctAnswer": 2,
    "explanation": "A peste bubônica que chegou pelo Porto de Santos em 1899 levou à criação, em 1900, do Instituto Soroterápico Federal (em Manguinhos, no Rio, origem da futura Fundação Oswaldo Cruz) e do Instituto Soroterápico de São Paulo (Instituto Butantan, com Vital Brazil), para produzir soro e vacina contra a peste.",
    "commentary": "Fiocruz e Serviço Nacional de Saúde (A): a Fiocruz recebeu esse nome bem depois; em 1900 era o Instituto Soroterápico Federal.\n\nInstituto Pasteur e Escola de Medicina (B): não foram criados em resposta à peste de 1899.\n\nDNSP e Escola de Saúde Pública (D): o DNSP é de 1920 (reforma Carlos Chagas).",
    "tip": "Peste em Santos (1899) → Manguinhos e Butantan (1900).",
    "reference": "Fiocruz — História da instituição. Bertolli Filho C. História da Saúde Pública no Brasil, 2011.",
    "tags": [
      "história da saúde pública",
      "instituto Butantan",
      "fiocruz",
      "peste bubônica"
    ]
  },
  {
    "id": "icci2026-3",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "A história natural da doença tem desenvolvimento em dois períodos sequenciados. Esses períodos são, respectivamente, denominados de",
    "options": [
      "período agudo e período crônico.",
      "período epidemiológico e período patológico.",
      "período de prevenção e período de recuperação.",
      "período de incubação e período de transmissão."
    ],
    "correctAnswer": 1,
    "explanation": "No modelo de Leavell e Clark, a história natural da doença tem dois períodos: o pré-patogênico (epidemiológico), em que interagem agente, hospedeiro e ambiente antes do adoecimento, e o patogênico (patológico), que vai das primeiras alterações no organismo até a cura, cronificação, invalidez ou morte.",
    "commentary": "Agudo e crônico (A): são formas evolutivas, não os períodos do modelo.\n\nPrevenção e recuperação (C): são níveis de ação, não períodos.\n\nIncubação e transmissão (D): são conceitos de doenças infecciosas.",
    "tip": "Pré-patogênico = epidemiológico; patogênico = patológico.",
    "reference": "Leavell HR, Clark EG. Medicina Preventiva, 1976. Rouquayrol — Epidemiologia & Saúde, 8ª ed.",
    "tags": [
      "história natural da doença",
      "modelo de Leavell e Clark",
      "epidemiologia",
      "saúde coletiva"
    ]
  },
  {
    "id": "icci2026-4",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "A mortalidade infantil é a terminologia para designar todos os óbitos de uma determinada população num período de tempo ocorridos em crianças",
    "options": [
      "nas quatro primeiras semanas de vida.",
      "menores de um ano de idade.",
      "de um a quatro anos de idade.",
      "menores de cinco anos de idade."
    ],
    "correctAnswer": 1,
    "explanation": "Mortalidade infantil corresponde aos óbitos de menores de 1 ano de idade. O coeficiente de mortalidade infantil é o número desses óbitos dividido pelos nascidos vivos no mesmo local e período, × 1.000.",
    "commentary": "Primeiras quatro semanas (A): é a mortalidade neonatal (0 a 27 dias).\n\n1 a 4 anos (C): é a mortalidade de crianças de 1 a 4 anos.\n\nMenores de 5 anos (D): é a mortalidade na infância.",
    "tip": "Infantil = < 1 ano; neonatal = 0–27 dias; pós-neonatal = 28 dias a < 1 ano; na infância = < 5 anos.",
    "reference": "RIPSA — Indicadores Básicos para a Saúde no Brasil, 2ª ed., 2008.",
    "tags": [
      "mortalidade infantil",
      "indicadores de saúde",
      "epidemiologia",
      "saúde coletiva"
    ]
  },
  {
    "id": "icci2026-5",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Trata-se de um tipo de estudo observacional em que um grupo de indivíduos é acompanhado ao longo do tempo para verificar se a incidência de uma doença ou evento adverso à saúde difere entre indivíduos expostos e não expostos a um determinado fator de risco. Esses estudos podem ser prospectivos, onde a exposição e o desfecho acontecem após o início da pesquisa, ou retrospectivos, onde os dados de exposição e desfecho já ocorreram no passado. Estamos falando do estudo",
    "options": [
      "de coorte.",
      "populacional.",
      "de caso-controle.",
      "ensaio clínico randomizado."
    ],
    "correctAnswer": 0,
    "explanation": "O estudo de coorte acompanha expostos e não expostos ao longo do tempo para comparar a incidência do desfecho. Pode ser prospectivo (concorrente) ou retrospectivo (histórico), quando exposição e desfecho já ocorreram e são obtidos de registros.",
    "commentary": "Populacional (B): não é um desenho específico de estudo.\n\nCaso-controle (C): parte do desfecho (casos e controles) e investiga a exposição passada.\n\nEnsaio clínico (D): é experimental, com intervenção alocada pelo pesquisador.",
    "tip": "Coorte parte da exposição; caso-controle parte do desfecho.",
    "reference": "Rouquayrol — Epidemiologia & Saúde, 8ª ed. Medronho — Epidemiologia, 2ª ed.",
    "tags": [
      "estudo de coorte",
      "desenhos de estudo",
      "epidemiologia",
      "saúde coletiva"
    ]
  },
  {
    "id": "icci2026-6",
    "topography": "10",
    "topic": "Doença de Chagas",
    "module": "Saúde Coletiva",
    "text": "A transmissão habitual da doença de Chagas ocorre intradomiciliarmente, por via cutânea ou mucosa, com a contaminação por fezes de vetores infectados, insetos dos gêneros",
    "options": [
      "Aedes, Culex e Anopheles.",
      "Cimex, Culex e Triatoma.",
      "Culex, Panstrongylus e Ixodes.",
      "Triatoma, Rhodnius e Panstrongylus."
    ],
    "correctAnswer": 3,
    "explanation": "Os vetores da doença de Chagas são triatomíneos (barbeiros), dos gêneros Triatoma, Rhodnius e Panstrongylus. O Trypanosoma cruzi é eliminado nas fezes do inseto e penetra pela pele lesada ou pelas mucosas.",
    "commentary": "Aedes, Culex e Anopheles (A): mosquitos transmissores de dengue, filariose e malária.\n\nCimex (B): é o percevejo de cama, que não transmite Chagas.\n\nIxodes (C): é carrapato, vetor da doença de Lyme.",
    "tip": "Chagas: barbeiro — Triatoma, Rhodnius, Panstrongylus.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde, 2023 — Doença de Chagas.",
    "tags": [
      "doença de Chagas",
      "triatomíneos",
      "vetores",
      "doenças transmissíveis"
    ]
  },
  {
    "id": "icci2026-7",
    "topography": "10",
    "topic": "Infecções sexualmente transmissíveis",
    "module": "Saúde Coletiva",
    "text": "Trata-se de uma doença de transmissão sexual cujo agente etiológico é a bactéria Haemophilus ducreyi. Incide preferencialmente em pessoas de baixo poder aquisitivo e sexo masculino – 20 a 30 homens para cada mulher – na faixa etária de 15 a 30 anos de idade. Os primeiros sintomas surgem aproximadamente de 3 a 5 dias após contato sexual com parceiro infectado e se caracterizam por ulcerações necrosantes, de bordos moles, extremamente dolorosas. Estamos falando de",
    "options": [
      "linfogranuloma venéreo.",
      "granuloma inguinal.",
      "cancro mole.",
      "candidose."
    ],
    "correctAnswer": 2,
    "explanation": "Úlceras genitais múltiplas, dolorosas, de bordas moles e fundo necrótico/purulento, com período de incubação curto (3–5 dias) e causadas por Haemophilus ducreyi: cancro mole (cancroide). Pode haver bubão inguinal que fistuliza por orifício único.",
    "commentary": "Linfogranuloma venéreo (A): causado por Chlamydia trachomatis L1–L3; úlcera fugaz e indolor, com bubão que fistuliza por múltiplos orifícios.\n\nGranuloma inguinal (B): donovanose, por Klebsiella granulomatis; úlcera indolor, vermelho-viva, que sangra fácil.\n\nCandidose (D): não é causada por H. ducreyi.",
    "tip": "Úlcera genital dolorosa: herpes ou cancro mole; indolor: sífilis, donovanose, LGV.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST, 2022.",
    "tags": [
      "cancro mole",
      "haemophilus ducreyi",
      "úlcera genital",
      "IST"
    ]
  },
  {
    "id": "icci2026-8",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Saúde Coletiva",
    "text": "A transmissão vertical de doenças ocorre durante o processo de reprodução, desenvolvimento fetal ou parto. Esse tipo de transmissão pode ocorrer em casos de AIDS, encefelalite herpética, rubéola e citomegalovirose, entre outras. No caso específico dessa transmissão na sífilis, tem-se que",
    "options": [
      "a transmissão vertical da sífilis tem como consequência a sífilis congênita ou hereditária.",
      "a efetividade da transmissão será maior se a mãe da criança tiver contraído a infecção recentemente.",
      "a transmissão do agente etiológico, Treponema pallidum subsp pertenue, da mãe para o concepto pode ocorrer em qualquer fase da gestação.",
      "é responsável por incidência aumentada de abortos, natimortos, prematuros, além de crianças com diversas formas de manifestações clínicas da doença, com taxa de óbito variando entre 75% e 90%."
    ],
    "correctAnswer": 1,
    "explanation": "A transmissão vertical da sífilis é mais efetiva quando a infecção materna é recente (sífilis primária e secundária), com taxas de 70–100%, caindo para cerca de 30% na sífilis latente tardia, pela maior carga de treponemas circulantes na fase inicial.",
    "commentary": "Sífilis \"congênita ou hereditária\" (A): o termo hereditária é incorreto, pois não é transmissão genética, e sim infecção transplacentária.\n\nTreponema pallidum pertenue (C): esse é o agente da bouba; a sífilis é causada pelo T. pallidum subsp. pallidum.\n\nMortalidade de 75–90% (D): a taxa de óbito fetal/perinatal fica em torno de 40%, não 75–90%.",
    "tip": "Sífilis recente na gestação = maior risco de transmissão vertical.",
    "reference": "Ministério da Saúde — PCDT para Prevenção da Transmissão Vertical de HIV, Sífilis e Hepatites Virais, 2022.",
    "tags": [
      "sífilis congênita",
      "transmissão vertical",
      "gestação",
      "IST"
    ]
  },
  {
    "id": "icci2026-9",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "O mundo foi acometido por uma epidemia, que atingiu risco máximo, denominado “Fase 6” na classificação de risco pandêmico da OMS, ou seja, essa fase é declarada quando existe uma transmissão crescente e continuada na população geral. Esta epidemia foi a de",
    "options": [
      "H1N1.",
      "gripe aviária.",
      "coronavírus.",
      "febre amarela."
    ],
    "correctAnswer": 0,
    "explanation": "Em junho de 2009, a OMS declarou a fase 6 (pandemia) do seu plano de preparação para influenza, pela circulação sustentada do vírus influenza A(H1N1)pdm09 em várias regiões do mundo.",
    "commentary": "Gripe aviária (B): o H5N1 nunca alcançou transmissão sustentada entre humanos.\n\nCoronavírus (C): a COVID-19 foi declarada pandemia em 2020, mas fora da escala de fases criada para influenza.\n\nFebre amarela (D): não houve pandemia.",
    "tip": "Fase 6 da OMS = pandemia de influenza (H1N1 em 2009).",
    "reference": "OMS — Pandemic influenza preparedness and response, 2009.",
    "tags": [
      "pandemia",
      "influenza H1N1",
      "OMS",
      "vigilância epidemiológica"
    ]
  },
  {
    "id": "icci2026-10",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Segundo Rouquayrol (Epidemiologia & Saúde, 2018), é uma medida de ordem individual importante para prevenção e controle da cólera",
    "options": [
      "uso do hipoclorito de sódio na água de beber (duas gotas por litro).",
      "o saneamento básico, com a oferta de água abundante e de boa qualidade.",
      "a aplicação das vacinas eficazes contra a cólera inclusas no calendário oficial.",
      "a desinfecção concorrente de fezes e vômitos (com o uso de Cloreto de sódio a 5%)."
    ],
    "correctAnswer": 0,
    "explanation": "Para a cólera, a medida de ordem individual é tratar a água de beber em casa com hipoclorito de sódio (2,5%), duas gotas por litro, aguardando 30 minutos antes do consumo, além de lavar as mãos e cozinhar bem os alimentos.",
    "commentary": "Saneamento básico (B): é medida coletiva, não individual.\n\nVacinas no calendário oficial (C): a vacina da cólera não faz parte do calendário brasileiro.\n\nCloreto de sódio a 5% (D): cloreto de sódio é sal de cozinha, não desinfetante; a desinfecção usa hipoclorito.",
    "tip": "Água para beber: 2 gotas de hipoclorito 2,5% por litro, esperar 30 minutos.",
    "reference": "Rouquayrol — Epidemiologia & Saúde, 8ª ed., 2018. Ministério da Saúde — Guia de Vigilância em Saúde — Cólera.",
    "tags": [
      "cólera",
      "hipoclorito de sódio",
      "prevenção",
      "doenças de transmissão hídrica"
    ]
  },
  {
    "id": "icci2026-11",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Mesmo com diversas formas de apresentação, diabetes mellitus é hoje classificada em tipo 1 e tipo 2. Diabetes tipo 1 tem como uma das características universais",
    "options": [
      "sempre se manifesta na infância.",
      "estar associada com dislipidemia.",
      "necessidade de insulina para o tratamento.",
      "ter fatores de risco amplamente conhecidos."
    ],
    "correctAnswer": 2,
    "explanation": "O diabetes tipo 1 decorre da destruição autoimune das células β, com deficiência absoluta de insulina. A necessidade de insulina para sobreviver é característica universal, presente em todos os pacientes.",
    "commentary": "Sempre na infância (A): pode surgir em qualquer idade, inclusive em adultos (LADA).\n\nAssociação com dislipidemia (B): é mais característica do DM2 e da síndrome metabólica.\n\nFatores de risco amplamente conhecidos (D): os gatilhos do DM1 ainda não estão bem estabelecidos, ao contrário do DM2.",
    "tip": "DM1 = deficiência absoluta de insulina → insulina sempre.",
    "reference": "Diretriz da Sociedade Brasileira de Diabetes, 2024.",
    "tags": [
      "diabetes tipo 1",
      "insulinoterapia",
      "classificação do diabetes",
      "endocrinologia"
    ]
  },
  {
    "id": "icci2026-12",
    "topography": "6.1",
    "topic": "Artrite reumatoide",
    "module": "Clínica Médica",
    "text": "Mulher de 32 anos, solteira, procurou assistência médica porque há cerca de seis meses vem apresentando rigidez matinal, dor edema e calor nas articulações metacarpo falangeanas e nas articulações interfalangeanas proximais em ambas as mãos. Logo depois do início da sintomatologia nas mãos, passou a perceber sinais e sintomas semelhantes em ambos os pés. Nega traumatismos. Refere que mais recentemente passou a sentir dor nos punhos. Associados a esse quadro vem sentindo adinamia, fadiga fácil e algumas vezes se sente febril. Qual a principal hipótese diagnóstica para o quadro dessa paciente?",
    "options": [
      "Osteoartrose.",
      "Artrite reumatoide.",
      "Polimialgia reumática.",
      "Lúpus eritematoso sistêmico."
    ],
    "correctAnswer": 1,
    "explanation": "Mulher jovem com poliartrite simétrica de pequenas articulações (MCF, IFP, punhos e pés), rigidez matinal e sintomas constitucionais há 6 meses: quadro típico de artrite reumatoide.",
    "commentary": "Osteoartrose (A): acomete idosos, IFD e IFP, sem rigidez prolongada nem calor articular.\n\nPolimialgia reumática (C): ocorre após 50 anos, com dor e rigidez nas cinturas escapular e pélvica.\n\nLúpus (D): a artrite costuma ser não erosiva e vem com outras manifestações (cutâneas, renais, hematológicas).",
    "tip": "Poliartrite simétrica de mãos e pés, rigidez > 1 h, > 6 semanas = artrite reumatoide.",
    "reference": "ACR/EULAR 2010 Classification Criteria for Rheumatoid Arthritis. SBR — Recomendações para AR, 2022.",
    "tags": [
      "artrite reumatoide",
      "poliartrite",
      "rigidez matinal",
      "reumatologia"
    ]
  },
  {
    "id": "icci2026-13",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Clínica Médica",
    "text": "Qual dos itens citados a seguir é fator de risco para aquisição de infecção pelo bacilo da tuberculose e também para a progressão da infecção para doença?",
    "options": [
      "Contato domiciliar com paciente com tuberculose pulmonar.",
      "Receptor de transplante de órgão sólido.",
      "pessoas que trabalham em hospitais.",
      "Pessoas com infecção por HIV."
    ],
    "correctAnswer": 3,
    "explanation": "A infecção pelo HIV é o maior fator de risco para adoecimento por tuberculose e também aumenta o risco de adquirir a infecção (pela convivência em ambientes de maior transmissão e pela imunossupressão), elevando em até 20 vezes a progressão da infecção latente para doença ativa.",
    "commentary": "Contato domiciliar (A): aumenta o risco de infecção, mas não o de progressão por si só.\n\nTransplante de órgão sólido (B): aumenta a progressão (imunossupressão), mas não a aquisição.\n\nTrabalhadores de saúde (C): têm mais risco de infecção, não de progressão.",
    "tip": "HIV é o maior fator de risco para TB ativa.",
    "reference": "Ministério da Saúde — Manual de Recomendações para o Controle da Tuberculose no Brasil, 2019.",
    "tags": [
      "tuberculose",
      "HIV",
      "fatores de risco",
      "infectologia"
    ]
  },
  {
    "id": "icci2026-14",
    "topography": "9",
    "topic": "Anemia ferropriva",
    "module": "Clínica Médica",
    "text": "Qual a causa mais frequente de anemia microcítica e hipocrômica?",
    "options": [
      "Hemólise.",
      "Inflamação crônica.",
      "Deficiência de ferro.",
      "Deficiência de vitamina B12."
    ],
    "correctAnswer": 2,
    "explanation": "A deficiência de ferro é a causa mais frequente de anemia microcítica e hipocrômica, sobretudo por perdas (menstruais, digestivas) ou baixa ingesta.",
    "commentary": "Hemólise (A): costuma causar anemia normocítica, com reticulocitose.\n\nInflamação crônica (B): é a segunda causa de anemia; geralmente normocítica, às vezes microcítica.\n\nDeficiência de B12 (D): causa anemia macrocítica.",
    "tip": "Microcítica: ferro, talassemia, doença crônica, sideroblástica.",
    "reference": "Zago MA — Tratado de Hematologia, 2013. Harrison's Principles of Internal Medicine, 21ª ed.",
    "tags": [
      "anemia ferropriva",
      "anemia microcítica",
      "hematologia",
      "deficiência de ferro"
    ]
  },
  {
    "id": "icci2026-15",
    "topography": "3.1",
    "topic": "Hemorragia digestiva alta",
    "module": "Clínica Médica",
    "text": "Paciente de 36 anos, feminino, procura assistência médica por ter apresentado fezes negras, inicialmente bem formadas, seguidas de fezes amolecidas também enegrecidas e de odor fétido. Ao tentar levantar sentiu tontura e foi obrigada a sentar novamente para não cair. Encontrava-se pálida (2+/4+), PA sentada de 120 X 70 mmHg e em pé de 90 X 50 mmHg. Solicitados hemograma e exames bioquímicos séricos que evidenciaram anemia. Qual o exame mais indicado para a evidenciação da origem dessas manifestações clínicas?",
    "options": [
      "Colonoscopia.",
      "Retossigmoidoscopia.",
      "Endoscopia gastroduodenal.",
      "Ultrassonografia abdominal."
    ],
    "correctAnswer": 2,
    "explanation": "Melena com hipotensão postural sugere hemorragia digestiva alta (acima do ângulo de Treitz), cuja principal causa é a úlcera péptica. O exame de escolha é a endoscopia digestiva alta, diagnóstica e terapêutica.",
    "commentary": "Colonoscopia (A): investiga hemorragia baixa, com hematoquezia.\n\nRetossigmoidoscopia (B): avalia só o reto e o sigmoide.\n\nUltrassonografia (D): não identifica a fonte de sangramento.",
    "tip": "Melena = sangramento alto até prova em contrário → EDA.",
    "reference": "ACG Clinical Guideline — Upper GI and ulcer bleeding, 2021.",
    "tags": [
      "melena",
      "hemorragia digestiva alta",
      "endoscopia digestiva alta",
      "gastroenterologia"
    ]
  },
  {
    "id": "icci2026-16",
    "topography": "10",
    "topic": "HIV/AIDS",
    "module": "Clínica Médica",
    "text": "Paciente de 23 anos, sexo masculino, procurou assistência médica porque há cerca de um mês vem sentindo dor à deglutição, que tem piorado e contribuído para que não se alimente. Já perdeu cerca de 6 quilos nesse período. O exame endoscópico do esôfago evidenciou úlceras e mucosa friável, predominantemente na porção distal do esôfago. A biopsia da mucosa demonstrou inclusões intranucleares. Considerando esse quadro, qual seria o tratamento de escolha?",
    "options": [
      "Aciclovir.",
      "Fluconazol.",
      "Ganciclovir.",
      "Claritromicina."
    ],
    "correctAnswer": 2,
    "explanation": "Odinofagia com úlceras esofágicas e inclusões intranucleares (células com aspecto de \"olho de coruja\") na biópsia indicam esofagite por citomegalovírus, típica de imunossuprimidos (ex.: aids avançada). O tratamento de escolha é ganciclovir intravenoso.",
    "commentary": "Aciclovir (A): trata herpes simples (úlceras rasas, inclusões de Cowdry A), mas é pouco ativo contra o CMV.\n\nFluconazol (B): trata esofagite por cândida (placas esbranquiçadas).\n\nClaritromicina (D): antibiótico sem papel no caso.",
    "tip": "Esofagite: cândida = placas; herpes = úlceras rasas; CMV = úlceras profundas com inclusões.",
    "reference": "Ministério da Saúde — PCDT para Manejo da Infecção pelo HIV em Adultos, 2024 — Infecções oportunistas.",
    "tags": [
      "esofagite",
      "citomegalovírus",
      "ganciclovir",
      "HIV"
    ]
  },
  {
    "id": "icci2026-17",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "O paciente com insuficiência cardíaca e seus familiares devem tomar conhecimento de alguns comportamentos em relação a seu tratamento para ter maior adesão e melhor qualidade de vida. Qual informação é verdadeira?",
    "options": [
      "Redução da ingesta hídrica é necessária desde o diagnóstico.",
      "Exercícios aeróbicos supervisionados são desejáveis.",
      "A dieta é livre, em quantidade e qualidade.",
      "A ingesta de álcool deve ser zero."
    ],
    "correctAnswer": 1,
    "explanation": "Exercício aeróbico regular e supervisionado (reabilitação cardíaca) é recomendado para pacientes estáveis com insuficiência cardíaca: melhora a capacidade funcional, a qualidade de vida e reduz internações.",
    "commentary": "Restrição hídrica desde o diagnóstico (A): é reservada para pacientes congestos ou com hiponatremia, não para todos.\n\nDieta livre (C): recomenda-se dieta equilibrada, com controle de sódio e do peso.\n\nÁlcool zero (D): abstinência é obrigatória na cardiomiopatia alcoólica; nos demais, recomenda-se limitar o consumo.",
    "tip": "IC estável: reabilitação cardíaca é classe I.",
    "reference": "Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda (SBC, 2018).",
    "tags": [
      "insuficiência cardíaca",
      "reabilitação cardíaca",
      "exercício físico",
      "cardiologia"
    ]
  },
  {
    "id": "icci2026-18",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "Homem, 72 anos de idade, procurou atendimento médico com edema de membros inferiores que compromete apenas os tornozelos á é percebido até o joelho. Paciente diz saber ser hipertensa há anos e que faz uso irregular de anti-hipertensivo. Informa ainda que tem “cansaço” quando sobe escadas ou caminha muito. Nega alcoolismo e tabagismo. Ao exame, apresenta discretas subcrepitações nas bases pulmonares e edema de membros inferiores, bilateralmente, sem sinais inflamatórios e circunferência abdominal de 120 cm. Qual o medicamento de escolha para iniciar o tratamento desse paciente?",
    "options": [
      "Digitálico.",
      "Diurético de alça.",
      "Beta-bloqueador.",
      "Inibidor da enzima conversora de angiotensina."
    ],
    "correctAnswer": 3,
    "explanation": "Idoso hipertenso com dispneia aos esforços, estertores em bases e edema bilateral: insuficiência cardíaca. O gabarito considerou o IECA como medicamento de escolha para iniciar, pois controla a pressão, reduz a progressão e diminui a mortalidade.",
    "commentary": "Digitálico (A): alivia sintomas, mas não reduz mortalidade; não é primeira linha.\n\nDiurético de alça (B): alivia a congestão, mas sozinho não muda o prognóstico.\n\nBetabloqueador (C): também reduz mortalidade na IC com FE reduzida, mas costuma ser introduzido depois que o paciente está euvolêmico.",
    "alert": "Com congestão evidente (edema e estertores), muitos serviços iniciariam com diurético de alça para aliviar os sintomas e associariam o IECA. O gabarito valorizou o fármaco que muda o prognóstico.",
    "tip": "IC: diurético alivia; IECA/BRA/INRA, betabloqueador, espironolactona e iSGLT2 reduzem mortalidade.",
    "reference": "Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda (SBC, 2018) e atualização 2021.",
    "tags": [
      "insuficiência cardíaca",
      "IECA",
      "hipertensão",
      "cardiologia"
    ]
  },
  {
    "id": "icci2026-19",
    "topography": "2.2",
    "topic": "Valvopatias",
    "module": "Clínica Médica",
    "text": "Paciente de 42 anos, do sexo feminino, procurou atendimento com queixa dor no peito, palpitações, tontura, sensação de fraqueza generalizada e dispneia após atividades físicas mais intensas. Ao exame, apresenta-se com bom estado geral, cooperativa. Ausculta pulmonar sem alterações. Ausculta cardíaca com ritmo regular em dois tempos, percebe-se um clique mesosistólico e um discreto sopro ao final da sístole mais audível no foco mitral. Diante desse quadro, qual a melhor intervenção terapêutica?",
    "options": [
      "Apenas seguimento e observação.",
      "Beta-bloqueador.",
      "Digitálicos.",
      "Ansiolítico."
    ],
    "correctAnswer": 1,
    "explanation": "Clique mesossistólico seguido de sopro telessistólico no foco mitral é o achado característico do prolapso da valva mitral. Em pacientes com sintomas adrenérgicos (palpitações, dor torácica atípica, tontura), o betabloqueador é a medida terapêutica indicada.",
    "commentary": "Apenas observação (A): é adequada para prolapso assintomático, mas a paciente tem sintomas.\n\nDigitálicos (C): sem indicação.\n\nAnsiolítico (D): não trata os sintomas ligados ao prolapso.",
    "tip": "Clique mesossistólico + sopro telessistólico = prolapso mitral; sintomas → betabloqueador.",
    "reference": "Diretriz Brasileira de Valvopatias (SBC, 2020).",
    "tags": [
      "prolapso da valva mitral",
      "clique mesossistólico",
      "betabloqueador",
      "cardiologia"
    ]
  },
  {
    "id": "icci2026-20",
    "topography": "2.1",
    "topic": "Pneumotórax",
    "module": "Clínica Médica",
    "text": "Paciente de 23 anos procurou a UPA com história de dispneia que se associou à dor intensa no hemitórax esquerdo enquanto estava jogando futebol com os seus amigos. Paciente longilíneo, francamente taquidispneico. Acianótico. Apresenta murmúrio vesicular abolido à esquerda, Frêmito toracovocal reduzido à esquerda e som timpânico à percussão do hemitórax esquerdo. Qual a principal hipótese diagnóstica para esse caso?",
    "options": [
      "Pneumonia.",
      "Pneumotórax.",
      "Derrame pleural.",
      "Embolia pulmonar."
    ],
    "correctAnswer": 1,
    "explanation": "Jovem longilíneo com dor torácica súbita e dispneia, murmúrio vesicular abolido, frêmito toracovocal reduzido e timpanismo à percussão: pneumotórax espontâneo.",
    "commentary": "Pneumonia (A): cursaria com macicez e frêmito aumentado (consolidação).\n\nDerrame pleural (C): teria macicez à percussão, não timpanismo.\n\nEmbolia pulmonar (D): o exame pulmonar costuma ser pobre, sem timpanismo.",
    "tip": "Timpanismo + MV abolido + frêmito reduzido = pneumotórax; macicez = derrame.",
    "reference": "BTS Guideline for pleural disease, 2023.",
    "tags": [
      "pneumotórax espontâneo",
      "semiologia pulmonar",
      "dor torácica",
      "pneumologia"
    ]
  },
  {
    "id": "icci2026-21",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Sobre o processo de cicatrização de feridas, assinale a alternativa correta.",
    "options": [
      "A fase inflamatória ocorre nos primeiros dias, com predomínio de neutrófilos e macrófagos.",
      "A fase inflamatória dura em média 14 dias e caracteriza-se pela síntese de colágeno.",
      "A fase proliferativa inicia-se logo após a formação da cicatriz definitiva.",
      "A fase de remodelamento é a responsável pela hemostasia inicial da ferida."
    ],
    "correctAnswer": 0,
    "explanation": "A cicatrização tem três fases que se sobrepõem: inflamatória (primeiros dias, com hemostasia, neutrófilos nas primeiras 24–48 h e depois macrófagos), proliferativa (do 4º dia a cerca de 3 semanas, com fibroblastos, colágeno e angiogênese) e de remodelamento (de semanas a mais de um ano).",
    "commentary": "Inflamatória de 14 dias com síntese de colágeno (B): a síntese de colágeno é marca da fase proliferativa.\n\nProliferativa após a cicatriz definitiva (C): ela vem antes do remodelamento.\n\nRemodelamento responsável pela hemostasia (D): a hemostasia é o primeiro evento, na fase inflamatória.",
    "tip": "Inflamatória → proliferativa → remodelamento; o macrófago é a célula-chave.",
    "reference": "Sabiston Textbook of Surgery, 21ª ed. — Cicatrização de feridas.",
    "tags": [
      "cicatrização",
      "fases da cicatrização",
      "macrófagos",
      "cirurgia"
    ]
  },
  {
    "id": "icci2026-22",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Sobre cirurgia limpa, assinale a alternativa correta.",
    "options": [
      "É caracterizada pela ausência de penetração em tratos contaminados e sem sinais de inflamação.",
      "Inclui procedimentos com presença de pus, tecidos desvitalizados ou perfuração de víscera oca.",
      "É aquela em que ocorre penetração controlada em tratos contaminados (respiratório, gastrointestinal, urinário).",
      "São procedimentos em que há contaminação grosseira e necessidade de antibioticoterapia prolongada obrigatória."
    ],
    "correctAnswer": 0,
    "explanation": "Cirurgia limpa é aquela em tecidos estéreis, sem penetração nos tratos respiratório, digestivo, genital ou urinário e sem inflamação (ex.: herniorrafia, tireoidectomia). O risco de infecção é de 1–2%.",
    "commentary": "Presença de pus ou perfuração (B): é cirurgia infectada (suja).\n\nPenetração controlada em tratos (C): é cirurgia potencialmente contaminada (limpa-contaminada).\n\nContaminação grosseira (D): é cirurgia contaminada ou infectada.",
    "tip": "Limpa < potencialmente contaminada < contaminada < infectada.",
    "reference": "Anvisa — Critérios diagnósticos de infecção relacionada à assistência à saúde, 2017. Sabiston, 21ª ed.",
    "tags": [
      "classificação das cirurgias",
      "cirurgia limpa",
      "infecção de sítio cirúrgico",
      "cirurgia"
    ]
  },
  {
    "id": "icci2026-23",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Cirurgia",
    "text": "Sobre o uso da radiografia de tórax no pré-operatório, qual a recomendação atual?",
    "options": [
      "É indicada apenas se houver sintomas respiratórios ou suspeita de doença cardiopulmonar.",
      "Deve ser solicitada rotineiramente em todos os pacientes acima de 40 anos.",
      "É obrigatória em cirurgias de médio e de grande portes.",
      "É indicada somente quando o paciente for tabagista."
    ],
    "correctAnswer": 0,
    "explanation": "A radiografia de tórax pré-operatória não deve ser rotina. É indicada quando há sintomas respiratórios, suspeita ou doença cardiopulmonar conhecida com mudança recente, ou em cirurgias torácicas específicas.",
    "commentary": "Rotina acima de 40 anos (B): não há benefício em pedir só pela idade.\n\nObrigatória em médio e grande porte (C): o porte isolado não justifica.\n\nSó em tabagista (D): tabagismo isolado, sem sintomas, não é indicação.",
    "tip": "Exames pré-operatórios se pedem pela clínica, não por rotina.",
    "reference": "SBC — Diretriz de Avaliação Cardiovascular Perioperatória, 2024. ASA Practice Advisory for Preanesthesia Evaluation, 2012.",
    "tags": [
      "avaliação pré-operatória",
      "radiografia de tórax",
      "exames pré-operatórios",
      "cirurgia"
    ]
  },
  {
    "id": "icci2026-24",
    "topography": "14",
    "topic": "Sepse e choque séptico",
    "module": "Clínica Médica",
    "text": "O qSOFA é utilizado para identificação rápida de pacientes com risco de evolução desfavorável na sepse. Quais critérios compõem esse escore?",
    "options": [
      "Temperatura > 38 °C, leucocitose e taquicardia.",
      "PaO₂/FiO₂ < 300, lactato sérico > 2 mmol/L e hipotensão.",
      "Pressão arterial média < 65 mmHg, necessidade de vasopressor e lactato > 4 mmol/L.",
      "Hipotensão (PAS ≤ 100 mmHg), frequência respiratória ≥ 22 irpm e alteração do nível de consciência."
    ],
    "correctAnswer": 3,
    "explanation": "O qSOFA tem três critérios, cada um valendo 1 ponto: pressão sistólica ≤ 100 mmHg, frequência respiratória ≥ 22 irpm e alteração do nível de consciência (Glasgow < 15). Escore ≥ 2 indica maior risco de evolução desfavorável.",
    "commentary": "Temperatura, leucocitose e taquicardia (A): são critérios de SIRS.\n\nPaO₂/FiO₂, lactato e hipotensão (B): mistura componentes do SOFA e do choque.\n\nPAM < 65, vasopressor e lactato (C): esses são critérios de choque séptico (com lactato > 2).",
    "tip": "qSOFA: PAS ≤ 100, FR ≥ 22, confusão — o \"HAT\".",
    "reference": "Sepsis-3 (Singer M et al., JAMA 2016). Surviving Sepsis Campaign, 2021.",
    "tags": [
      "qSOFA",
      "sepse",
      "estratificação de risco",
      "medicina intensiva"
    ]
  },
  {
    "id": "icci2026-25",
    "topography": "2.1",
    "topic": "Pneumotórax",
    "module": "Cirurgia",
    "text": "Sobre o pneumotórax espontâneo primário, é correto afirmar que",
    "options": [
      "ocorre geralmente em pacientes com dpoc avançada.",
      "o diagnóstico depende sempre de tomografia de tórax.",
      "o tratamento inicial obrigatório é drenagem torácica em selo d’água.",
      "é mais comum em jovens, longilíneos e sem doença pulmonar prévia."
    ],
    "correctAnswer": 3,
    "explanation": "O pneumotórax espontâneo primário ocorre sem doença pulmonar conhecida, tipicamente em homens jovens, altos e magros (longilíneos) e tabagistas, por ruptura de blebs apicais subpleurais.",
    "commentary": "DPOC avançada (A): define o pneumotórax secundário.\n\nDiagnóstico sempre por TC (B): a radiografia ou o ultrassom geralmente bastam.\n\nDrenagem obrigatória (C): pneumotórax pequeno e estável pode ser observado ou aspirado.",
    "tip": "Primário = jovem longilíneo sem doença; secundário = DPOC, fibrose, etc.",
    "reference": "BTS Guideline for pleural disease, 2023.",
    "tags": [
      "pneumotórax espontâneo",
      "blebs",
      "cirurgia torácica",
      "cirurgia"
    ]
  },
  {
    "id": "icci2026-26",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Paciente de 50 anos, 65kg, vítima de ferimento por projétil de arma de fogo, com orifício de entrada em epigástrio, chega ao pronto socorro, trazido pelo SAMU, com as seguintes alterações no exame físico: pele fria e pálida, FC: 120 bpm, PA: 80X50 mmHg, dor abdominal intensa. A respeito do caso clínico acima, é correto afirmar que",
    "options": [
      "a quantidade de fluido inicial que será necessária para a reanimação volêmica do doente é 20 ml/kg, entretanto, a infusão contínua de grandes volumes de fluidos e de sangue, na tentativa de atingir uma pressão arterial normal, não substitui o controle definitivo da hemorragia.",
      "a perda sanguínea estimada do paciente é de mais de 40%; dessa forma, além de protocolo de transfusão maciça, o paciente necessita de intervenção definitiva imediata com cirurgia.",
      "após reposição de 1l de cristaloides, se o paciente persistir hipotenso, deve-se solicitar provas cruzadas e sangue tipo específico para hemotransfusão do paciente.",
      "há benefício realizar comprovado de se realizar ácido tranexâmico em até 5 horas após o trauma agudo."
    ],
    "correctAnswer": 1,
    "explanation": "Ferimento por arma de fogo no epigástrio com choque (FC 120, PA 80/50, pele fria). O gabarito considerou perda > 40% (classe IV), com indicação de protocolo de transfusão maciça e laparotomia imediata para controle da hemorragia. Em trauma penetrante abdominal com instabilidade, a cirurgia é obrigatória.",
    "commentary": "20 mL/kg como volume inicial (A): o ATLS 10 recomenda 1 L de cristaloide aquecido no adulto (20 mL/kg é para crianças).\n\nProvas cruzadas só após 1 L (C): no paciente instável, não se espera — usa-se sangue O negativo ou tipo-específico e se pede a prova cruzada já na chegada.\n\nÁcido tranexâmico em até 5 horas (D): o benefício existe se aplicado em até 3 horas.",
    "alert": "Pelos sinais vitais (FC 120 e PA 80/50) o choque se enquadra melhor na classe III (31–40%); a classificação de > 40% exige taquicardia maior e rebaixamento. A conduta (transfusão e cirurgia) é a mesma.",
    "tip": "Trauma penetrante abdominal + instabilidade = laparotomia; ATX só até 3 h.",
    "reference": "ATLS, 10ª ed. — Choque. CRASH-2, 2010.",
    "tags": [
      "choque hemorrágico",
      "trauma abdominal penetrante",
      "transfusão maciça",
      "ATLS"
    ]
  },
  {
    "id": "icci2026-27",
    "topography": "6.2",
    "topic": "Fraturas",
    "module": "Cirurgia",
    "text": "Uma fratura é considerada exposta quando uma ferida sobrejacente produz comunicação entre o local da fratura e o ambiente externo. A respeito do manejo de fraturas expostas, assinale a alternativa INCORRETA.",
    "options": [
      "As fraturas causadas por armas de alta velocidade são tratadas de acordo com o protocolo de fratura exposta. Desbridamento agressivo, profilaxia de tétano e antibióticos parenterais são o tratamento padrão para estas lesões.",
      "Em fraturas expostas do tipo Gustilo-Anderson III é necessário o acréscimo de um aminoglicosídeo em conjunto com as cefalosporinas de primeira geração para antibioticoprofilaxia.",
      "A administração precoce de antibióticos (<1 hora após a admissão), e a correção definitiva da fratura em até 6 horas do trauma, não são mais prioridades como medidas iniciais para esse tipo de fratura.",
      "Em fraturas expostas do tipo Gustilo-Anderson IIIC é necessária a presença do cirurgião vascular."
    ],
    "correctAnswer": 2,
    "explanation": "A alternativa incorreta é a C: na fratura exposta, antibiótico precoce (idealmente em até 1 hora) continua sendo prioridade, porque reduz infecção. O desbridamento é feito de forma urgente (idealmente em até 24 h), e a fixação depende das condições do paciente.",
    "commentary": "Projéteis de alta velocidade tratados como fratura exposta (A): correta; exigem desbridamento, antitetânica e antibiótico.\n\nGustilo III com aminoglicosídeo (B): correta; associa-se gentamicina à cefazolina (ou usa-se ceftriaxona).\n\nGustilo IIIC com cirurgião vascular (D): correta; IIIC tem lesão arterial que exige reparo.",
    "tip": "Fratura exposta: antibiótico em até 1 h é a medida que mais reduz infecção.",
    "reference": "ATLS, 10ª ed. — Trauma musculoesquelético. BOA/BAPRAS Standards for open fractures (BOAST), 2017.",
    "tags": [
      "fratura exposta",
      "classificação de Gustilo-Anderson",
      "antibioticoprofilaxia",
      "ortopedia"
    ]
  },
  {
    "id": "icci2026-28",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Dentre os possíveis fatores de risco para o desenvolvimento de infecções de sítio cirúrgico seguintes: I- ligados ao paciente: obesidade, diabetes, extremos de idade. II- ligados ao ambiente: esterilização ou desinfecção inadequada. III- ligados ao tratamento: drenos, cirurgia de emergência, hipotermia. IV- ligados ao tratamento: tempo operatório prolongado, antissepsia cutânea inadequada.\n\nEstão corretos",
    "options": [
      "apenas I e III.",
      "apenas II e IV.",
      "apenas I, II e III.",
      "todos (I, II, III e IV)."
    ],
    "correctAnswer": 3,
    "explanation": "Todos os itens descrevem fatores de risco reconhecidos de infecção de sítio cirúrgico: do paciente (obesidade, diabetes, extremos de idade), do ambiente (esterilização inadequada) e do tratamento (drenos, emergência, hipotermia, tempo prolongado, antissepsia inadequada).",
    "commentary": "Apenas I e III (A): exclui fatores corretos.\n\nApenas II e IV (B): exclui fatores corretos.\n\nApenas I, II e III (C): exclui o tempo operatório prolongado e a antissepsia inadequada, que também são fatores.",
    "tip": "ISC: controle de glicemia, normotermia, antibiótico até 60 min antes da incisão, tricotomia só se necessária.",
    "reference": "Anvisa — Medidas de prevenção de infecção relacionada à assistência à saúde, 2017. CDC Guideline for SSI prevention, 2017.",
    "tags": [
      "infecção de sítio cirúrgico",
      "fatores de risco",
      "prevenção",
      "cirurgia"
    ]
  },
  {
    "id": "icci2026-29",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "A cirurgia ginecológica envolve o tratamento cirúrgico das condições benignas do trato genital feminino. A respeito da anatomia dessa região, é verdadeiro o que se diz em",
    "options": [
      "o ureter direito desce pela margem direita da veia cava e cruza a veia ilíaca direita na bifurcação da veia cava.",
      "a artéria uterina, após sua origem no ramo anterior da artéria hipogástrica, corre medialmente ao elevador do ânus e paralela e posterior ao ureter.",
      "um dos locais mais comuns de lesões iatrogênicas dos ureteres ocorre principalmente no ligamento cardinal ao nível do colo do útero, onde o ureter e as artérias uterinas se cruzam.",
      "no abdome inferior, o ureter esquerdo passa sobre o músculo psoas medial à aorta. O seu curso é sob o mesentério do cólon descendente, de lateral para medial, cruzando sobre a artéria ilíaca interna e a veia ilíaca comum."
    ],
    "correctAnswer": 2,
    "explanation": "O ureter é mais lesado nas cirurgias ginecológicas no ligamento cardinal, junto ao colo uterino, onde passa por baixo da artéria uterina (\"a água passa debaixo da ponte\"), cerca de 1,5–2 cm lateral ao colo.",
    "commentary": "Ureter direito na veia cava (A): o ureter cruza a bifurcação da artéria ilíaca comum, à frente dos vasos ilíacos.\n\nUterina paralela e posterior ao ureter (B): a uterina cruza por cima (anterior) do ureter.\n\nUreter esquerdo medial à aorta (D): os ureteres correm lateralmente aos grandes vasos, sobre o psoas.",
    "tip": "\"Água sob a ponte\": o ureter passa abaixo da artéria uterina.",
    "reference": "Netter — Atlas de Anatomia Humana. Te Linde's Operative Gynecology, 12ª ed.",
    "tags": [
      "anatomia pélvica",
      "ureter",
      "artéria uterina",
      "cirurgia ginecológica"
    ]
  },
  {
    "id": "icci2026-30",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "O carcinoma gástrico hereditário difuso está relacionado à",
    "options": [
      "mutação CDH1.",
      "mutação BRCA1.",
      "síndrome de Lynch.",
      "polipose adenomatosa familiar."
    ],
    "correctAnswer": 0,
    "explanation": "O câncer gástrico difuso hereditário se associa a mutações germinativas no gene CDH1 (E-caderina), com alto risco de câncer gástrico difuso (células em anel de sinete) e de carcinoma lobular de mama. Portadores costumam fazer gastrectomia profilática.",
    "commentary": "BRCA1 (B): associa-se a câncer de mama e ovário.\n\nSíndrome de Lynch (C): associa-se a câncer colorretal, de endométrio e, em menor grau, gástrico do tipo intestinal.\n\nPolipose adenomatosa familiar (D): mutação no APC, com câncer colorretal.",
    "tip": "CDH1 = gástrico difuso + lobular de mama.",
    "reference": "International Gastric Cancer Linkage Consortium — Hereditary diffuse gastric cancer guidelines, 2020.",
    "tags": [
      "câncer gástrico",
      "CDH1",
      "câncer hereditário",
      "cirurgia oncológica"
    ]
  },
  {
    "id": "icci2026-31",
    "topography": "11",
    "topic": "Maus-tratos infantis",
    "module": "Pediatria",
    "text": "A incidência de queimaduras vinha diminuindo nas últimas décadas, em virtude das medidas de prevenção; porém, com o aparecimento da pandemia de Covid-19, voltou a apresentar um crescimento, devido ao isolamento domiciliar. A partir disso, é correto afirmar com mais precisão que",
    "options": [
      "crianças de até 5 anos têm menor risco e os incêndios são a principal causa de morte relacionada a queimadura em crianças.",
      "os escaldamentos são a principal causa nos primeiros três anos de vida e podem ocorrer de forma acidental ou intencionalmente.",
      "as causas são: insolação (1º, 2º e 3º graus, independente da idade), escaldamento, acidentes com fogo, substâncias químicas, queimaduras por contato e elétricas.",
      "queimaduras por cigarro, contato com ferro de passar roupa quente, queimaduras com líquido escaldante e imersão e lesões envolvendo períneo sugerem lesões acidentais."
    ],
    "correctAnswer": 1,
    "explanation": "Os escaldamentos (líquidos quentes) são a principal causa de queimadura em crianças pequenas, sobretudo até os 3 anos, e podem ser acidentais ou intencionais (maus-tratos).",
    "commentary": "Menor risco até 5 anos (A): crianças pequenas têm alto risco de queimaduras.\n\nInsolação como queimadura de 3º grau (C): a exposição solar causa queimaduras superficiais, raramente profundas.\n\nCigarro, imersão e períneo sugerem lesão acidental (D): esses padrões sugerem queimadura intencional (maus-tratos).",
    "tip": "Queimadura em \"luva\" ou \"meia\" (imersão), circular (cigarro) ou no períneo: pense em maus-tratos.",
    "reference": "Sociedade Brasileira de Pediatria — Queimaduras na infância, 2021. Ministério da Saúde — Cartilha de queimaduras, 2012.",
    "tags": [
      "queimaduras",
      "escaldamento",
      "maus-tratos",
      "pediatria"
    ]
  },
  {
    "id": "icci2026-32",
    "topography": "1.3",
    "topic": "Amigdalite/faringoamigdalite",
    "module": "Pediatria",
    "text": "Escolar, 5 anos e 3 meses, sexo feminino, comparece ao seu pronto atendimento apresentando quadro de febre, cefaleia, mal-estar, lassidão, linfonodomegalia cervical anterior direita muito proeminente, hepatoesplenomegalia e edema de amigdalas com presença de exsudato purulento. Quadro iniciado há 4 dias, com piora progressiva. Você rapidamente fez o diagnóstico, e a partir dele, é correto afirmar que provavelmente",
    "options": [
      "as amigdalas e os adenoides podem ficar tão hipertrofiadas que causam obstrução aérea alta.",
      "chama a atenção a intensa leucopenia vista no sangue periférico com a presença marcante de linfócitos típicos.",
      "é um RNA vírus do grupo herpes e é agente causador de várias doenças, como a mononucleose infecciosa, hepatite e linfomas, entre outras.",
      "a ocorrência de erupção cutânea não excede os 5% dos casos e pode ser desencadeada pela administração de penicilina, mas nunca por ampicilina."
    ],
    "correctAnswer": 0,
    "explanation": "Febre, faringoamigdalite exsudativa, linfonodomegalia cervical importante e hepatoesplenomegalia sugerem mononucleose infecciosa (vírus Epstein-Barr). A hipertrofia de amígdalas e adenoides pode ser tão intensa que causa obstrução de via aérea alta, situação em que se usa corticoide.",
    "commentary": "Leucopenia com linfócitos típicos (B): há linfocitose com linfócitos atípicos.\n\nRNA vírus (C): o EBV é um herpesvírus de DNA.\n\nExantema raro e nunca por ampicilina (D): o exantema após amoxicilina/ampicilina é clássico, em até 90% dos casos.",
    "tip": "Amigdalite + esplenomegalia + exantema após amoxicilina = mononucleose.",
    "reference": "Sociedade Brasileira de Pediatria — Tratado de Pediatria, 5ª ed. — Mononucleose infecciosa.",
    "tags": [
      "mononucleose infecciosa",
      "vírus Epstein-Barr",
      "faringoamigdalite",
      "pediatria"
    ]
  },
  {
    "id": "icci2026-33",
    "topography": "8",
    "topic": "Cetoacidose diabética",
    "module": "Pediatria",
    "text": "Paciente adolescente, 14 anos, sexo masculino, previamente hígido, comparece ao seu pronto atendimento com os seguintes sintomas: polidipsia, poliúria, noctúria, polifagia, anorexia, náuseas e vômitos, dor abdominal e perda ponderal. Na admissão ao serviço de urgência, as principais alterações presentes no exame físico foram hálito cetônico, rubor facial, desidratação, taquicardia, hipotensão, redução da perfusão periférica, hiperventilação e dor abdominal, além de intensa sonolência e rebaixamento do nível de consciência. Após as medidas dos sinais vitais, a enfermeira avisa que, ao medir a glicemia capilar do paciente, apareceu a sigla HI no glicosímetro. Desta forma, é correto afirmar que",
    "options": [
      "a dor abdominal pode ser intensa, mas nunca chega a ponto de simular apendicite, pancreatite ou abdome agudo cirúrgico.",
      "nos casos mais graves de CAD pode haver elevação da amilase sérica, o que não indica, necessariamente, a ocorrência de pancreatite.",
      "laboratorialmente a CAD caracteriza-se por: hiperglicemia, acidose respiratória com queda do ânion-gap e presença de cetonemia, mas não de cetonúria.",
      "na maioria dos casos a dor abdominal não desaparece com a hidratação, correção dos distúrbios eletrolíticos e insulinoterapia, sendo necessário realizar escalonamento da dor."
    ],
    "correctAnswer": 1,
    "explanation": "Adolescente com cetoacidose diabética grave (hálito cetônico, Kussmaul, desidratação, rebaixamento, glicemia \"HI\"). Na CAD, a amilase pode estar elevada (inclusive de origem salivar) sem pancreatite, e a dor abdominal costuma regredir com a correção.",
    "commentary": "Dor nunca simula abdome agudo (A): pode simular apendicite, pancreatite e abdome agudo cirúrgico.\n\nAcidose respiratória com ânion-gap baixo e sem cetonúria (C): é acidose metabólica com ânion-gap aumentado, cetonemia e cetonúria.\n\nDor que não desaparece com o tratamento (D): na maioria dos casos melhora com hidratação, correção eletrolítica e insulina.",
    "tip": "CAD: glicose > 200, pH < 7,3 ou bicarbonato < 15, cetonemia/cetonúria.",
    "reference": "ISPAD Clinical Practice Consensus Guidelines — Diabetic ketoacidosis, 2022. SBD, 2024.",
    "tags": [
      "cetoacidose diabética",
      "diabetes tipo 1",
      "dor abdominal",
      "pediatria"
    ]
  },
  {
    "id": "icci2026-34",
    "topography": "8",
    "topic": "Dislipidemia",
    "module": "Pediatria",
    "text": "A história natural da arteriosclerose inicia-se na infância, cabendo ao pediatra sua prevenção, em razão do risco de morbidade e mortalidade na fase adulta, acarretando alto custo à sociedade. Desta forma, a melhor resposta sobre o assunto é",
    "options": [
      "se o diagnóstico de dislipidemia for realizado, deve iniciar o tratamento dietético, estimular atividade física regular e, sempre iniciar o tratamento medicamentoso.",
      "não é papel do pediatra identificar os antecedentes familiares de dislipidemia primária ou doenças que possam desencadeá-la, mas apenas orientar adequada nutrição e estímulo a estilo de vida saudável.",
      "a dieta, o estado nutricional, a composição corporal e o sedentarismo não estão associados ao perfil lipídico plasmático inadequado de crianças e adolescentes, visto que em crianças o fator genético é o único relevante.",
      "atualmente, preconiza-se a dosagem de não HDL colesterol em exames de rotina para crianças de 8 a 11 anos e adolescentes acima de 17 anos, sendo considerado risco aterosclerótico quando a concentração sérica estiver maior que 145 mg/dL."
    ],
    "correctAnswer": 3,
    "explanation": "A diretriz brasileira recomenda dosar lipídios (com uso do colesterol não HDL) em crianças de 9 a 11 anos e em adolescentes, considerando risco aumentado não HDL ≥ 145 mg/dL. O enunciado traz faixas um pouco diferentes, mas é a alternativa mais coerente.",
    "commentary": "Sempre iniciar medicamento (A): o tratamento é dietético e de estilo de vida; estatina só em casos selecionados (geralmente após 8–10 anos).\n\nNão cabe ao pediatra identificar antecedentes (B): a história familiar é fundamental no rastreamento.\n\nSó a genética importa (C): dieta, obesidade e sedentarismo influenciam o perfil lipídico.",
    "alert": "As faixas etárias citadas na alternativa D (8 a 11 anos e acima de 17 anos) não coincidem exatamente com as diretrizes (9–11 anos e 17–21 anos); ainda assim é a única correta.",
    "tip": "Não HDL ≥ 145 mg/dL = alterado em criança/adolescente.",
    "reference": "SBC — Atualização da Diretriz Brasileira de Dislipidemias e Prevenção da Aterosclerose, 2017. SBP — Dislipidemia na criança e no adolescente, 2020.",
    "tags": [
      "dislipidemia",
      "colesterol não HDL",
      "aterosclerose",
      "pediatria"
    ]
  },
  {
    "id": "icci2026-35",
    "topography": "11",
    "module": "Pediatria",
    "text": "Os tumores abdominais em crianças apresentam etiologia variada, cujo comportamento depende de sua histogênese, localização e relações com órgãos vizinhos. Sabendo disso, marque a alternativa mais viável.",
    "options": [
      "A história clínica e o exame físico, mesmo realizados com rigor, nunca fornecerão subsídios sobre a natureza do tumor, sendo necessários exames de imagem imediatamente.",
      "A avaliação de tumores abdominais não requer urgência, pois dificilmente a massa é maligna, mesmo quando comprime órgãos vitais e/ou quando existe a presença de hemorragia.",
      "No lactente e na criança existe um aumento significativo dos tumores benignos, sendo que sua localização no abdome já sugere benignidade, ocasionando grande tranquilidade para médico e família.",
      "Tumores ou massas detectados no período neonatal são, na grande maioria das vezes, de natureza benigna, correspondendo em sua quase totalidade a malformações e defeitos do desenvolvimento embrionário."
    ],
    "correctAnswer": 3,
    "explanation": "Massas abdominais no período neonatal são, na maioria, benignas: malformações e defeitos do desenvolvimento, sobretudo de origem renal (hidronefrose, rim multicístico). Após o período neonatal, aumenta a proporção de tumores malignos (Wilms, neuroblastoma).",
    "commentary": "História e exame nunca ajudam (A): dão pistas importantes (idade, localização, sintomas).\n\nAvaliação sem urgência (B): massa abdominal na criança exige investigação rápida, principalmente com compressão ou sangramento.\n\nAumento de benignos tranquiliza (C): fora do período neonatal, muitas massas são malignas.",
    "tip": "Massa abdominal no RN: renal e benigna na maioria; na criança maior: Wilms e neuroblastoma.",
    "reference": "Sociedade Brasileira de Pediatria — Tratado de Pediatria, 5ª ed. — Massas abdominais.",
    "tags": [
      "massa abdominal",
      "tumores pediátricos",
      "neonatologia",
      "oncologia pediátrica"
    ]
  },
  {
    "id": "icci2026-36",
    "topography": "1.1",
    "topic": "TCE",
    "module": "Pediatria",
    "text": "Os cuidados básicos ou iniciais serão oferecidos a todos os pacientes com traumatismo crânio encefálico (TCE) grave e devem ser realizados independentemente de já ter ocorrido hipertensão intracraniana. A melhor alternativa que versa sobre parte desses cuidados é",
    "options": [
      "a cabeça deverá ser mantida em posição neutra com elevação da cabeceira a 45 graus e não ultrapassar 60 graus.",
      "a ventilação mecânica controlada tem como alvo uma PaO2 alvo entre 100-150 mmHg e a PaCO2 alvo entre 45-55 mmHg.",
      "recomenda-se fazer uso combinado de benzodiazepínicos e opiáceo para terapia sedativa e analgésica inicial, usando respectivamente midazolam e fentanil.",
      "o adequado volume intravascular deverá ser obtido por meio de alvos hemodinâmicos onde se recomenda a utilização da PVC sempre entre 8-12 mmHg, independente da idade."
    ],
    "correctAnswer": 2,
    "explanation": "Nos cuidados iniciais do TCE grave em pediatria, recomenda-se sedação e analgesia adequadas, geralmente com benzodiazepínico (midazolam) associado a opioide (fentanil), para reduzir o consumo metabólico e evitar picos de pressão intracraniana.",
    "commentary": "Cabeceira a 45–60 graus (A): recomenda-se cabeça neutra e cabeceira a 30 graus.\n\nPaCO₂ de 45–55 (B): o alvo é normocapnia (35–40 mmHg); hipercapnia aumenta o fluxo e a PIC.\n\nPVC sempre entre 8–12 (D): os alvos são individualizados pela idade e pela pressão de perfusão cerebral.",
    "tip": "TCE grave: cabeceira 30°, cabeça neutra, normocapnia, normotermia, sedação e analgesia.",
    "reference": "Brain Trauma Foundation — Guidelines for the management of pediatric severe TBI, 3ª ed., 2019.",
    "tags": [
      "traumatismo cranioencefálico",
      "hipertensão intracraniana",
      "sedação",
      "terapia intensiva pediátrica"
    ]
  },
  {
    "id": "icci2026-37",
    "topography": "1.2",
    "module": "Pediatria",
    "text": "Embora a obstrução congênita das vias lacrimais excretoras (OCVLE) seja significativamente mais frequente que outras causas de acúmulo da lágrima nos lactentes, sinais e sintomas associados podem sugerir outros diagnósticos. Sobre essa temática, tão comum no consultório pediátrico, é mais correto afirmar que",
    "options": [
      "quando a obstrução da via lacrimal ocorre em suas porções mais proximais há acúmulo de secreção além de excesso de lágrima.",
      "embora as obstruções das vias lacrimais ocorram mais frequentemente de forma bilateral, em 20% das vezes pode ser unilateral.",
      "na obstrução da porção terminal da via lacrimal há estase da lágrima, acúmulo de secreção mucoide, mucopurulenta ou purulenta, e refluxo para os olhos.",
      "um diagnóstico diferencial importante, pelo potencial de causar cegueira reversível, é o glaucoma congênito, que é caracterizado por lacrimejamento e fotofobia, mas sem blefaroespasmo."
    ],
    "correctAnswer": 2,
    "explanation": "Na obstrução congênita do ducto lacrimonasal (porção terminal, geralmente na válvula de Hasner), há estase da lágrima, acúmulo de secreção mucoide ou purulenta e refluxo para o olho ao se pressionar o saco lacrimal.",
    "commentary": "Obstrução proximal com secreção (A): obstruções proximais (pontos e canalículos) causam lacrimejamento sem secreção.\n\nMais frequente bilateral (B): é mais frequentemente unilateral.\n\nGlaucoma congênito sem blefaroespasmo (D): a tríade clássica é lacrimejamento, fotofobia e blefaroespasmo, e a cegueira pode ser irreversível.",
    "tip": "Lacrimejamento + fotofobia + blefaroespasmo + córnea grande/turva = glaucoma congênito (urgência).",
    "reference": "Sociedade Brasileira de Pediatria — Obstrução congênita do ducto lacrimonasal. AAO Preferred Practice Pattern.",
    "tags": [
      "obstrução do ducto lacrimonasal",
      "lacrimejamento",
      "glaucoma congênito",
      "oftalmologia pediátrica"
    ]
  },
  {
    "id": "icci2026-38",
    "topography": "11",
    "topic": "Síndrome do desconforto respiratório neonatal",
    "module": "Pediatria",
    "text": "A taquipneia transitória do recém-nascido (TTRN) é uma condição benigna que ocorre em cerca de 1% a 2% de todos os nascimentos, acometendo RNT precoce e RNPT tardio que apresentam dificuldade respiratória logo após o nascimento e, em muitos dos casos, existe associação com realização de cesárea eletiva sem trabalho de parto prévio. Sobre este assunto, é correto afirmar, de forma mais assertiva, que",
    "options": [
      "a resolução clínica da TTRN ocorre em 3 a 5 dias e três fatores estão associados: atraso na absorção de líquido intra-alveolar fetal, deficiência leve de surfactante e pequeno grau de imaturidade pulmonar.",
      "a incidência de TTRN é diretamente proporcional à IG e afeta aproximadamente 70% dos RN entre 33 e 34 semanas, aproximadamente 25% entre 35 e 36 semanas e menos de 1% em RNT.",
      "os fatores de risco maternos incluem parto antes da conclusão das 39 semanas de gestação, cesárea eletiva com trabalho de parto, diabetes tipo 2 e asma materna.",
      "a absorção do líquido intra-alveolar feta inicia-se apenas durante o trabalho de parto e por mecanismos ainda pouco conhecidos."
    ],
    "correctAnswer": 0,
    "explanation": "A taquipneia transitória do recém-nascido resolve-se em geral em poucos dias e decorre do atraso na absorção do líquido pulmonar fetal, podendo haver contribuição de deficiência leve de surfactante e de imaturidade pulmonar discreta (RN termo precoce e pré-termo tardio).",
    "commentary": "70% entre 33–34 semanas (B): os números são exagerados e a incidência é inversamente proporcional à idade gestacional.\n\nCesárea eletiva com trabalho de parto (C): o fator de risco é a cesárea eletiva sem trabalho de parto.\n\nAbsorção só no trabalho de parto (D): a absorção começa antes do trabalho de parto, por canais de sódio epiteliais estimulados por catecolaminas e glicocorticoides.",
    "tip": "TTRN: cesárea eletiva sem trabalho de parto, termo precoce, diabetes e asma maternos.",
    "reference": "Sociedade Brasileira de Pediatria — Tratado de Pediatria, 5ª ed. — Distúrbios respiratórios do RN.",
    "tags": [
      "taquipneia transitória do recém-nascido",
      "cesariana eletiva",
      "desconforto respiratório",
      "neonatologia"
    ]
  },
  {
    "id": "icci2026-39",
    "topography": "11",
    "module": "Pediatria",
    "text": "RN, sexo masculino, nascido de parto vaginal, com gravidez e parto sem intercorrências, IG de 38 semanas, peso ao nascimento de 3.125g e comprimento de 41 cm, apresentou, ainda na maternidade, retardo na eliminação de mecônio espontaneamente nas primeiras 48 horas de vida, além de distensão abdominal e vômitos. Observa-se ainda a deflação explosiva de gases e presença de fezes apenas diante do toque retal. Sobre este caso, é correto afirmar que",
    "options": [
      "o diagnóstico de certeza da doença de Hirschsprung depende da não caracterização de células ganglionares nos plexos de Meissner e Auerbach.",
      "a afecção manifesta-se em aproximadamente 1:25.000 recém-nascidos, sendo 4 vezes mais frequente no sexo feminino do que no masculino.",
      "o tratamento definitivo é sempre cirúrgico, com ressecção do segmento ganglionar e levantamento do segmento intestinal com inervação normal.",
      "como diagnósticos diferenciais, há erros alimentares, alterações endócrino-metabólicas, lesões orgânicas anorretais, mas nunca distúrbios psicogênicos e distúrbios neurológicos centrais."
    ],
    "correctAnswer": 0,
    "explanation": "Retardo na eliminação de mecônio após 48 h, distensão, vômitos e saída explosiva de gases e fezes ao toque retal sugerem doença de Hirschsprung. O diagnóstico de certeza é a biópsia retal mostrando ausência de células ganglionares nos plexos submucoso (Meissner) e mioentérico (Auerbach).",
    "commentary": "1:25.000 e mais em meninas (B): a incidência é cerca de 1:5.000, quatro vezes mais em meninos.\n\nRessecção do segmento ganglionar (C): ressecta-se o segmento aganglionar, abaixando o intestino com inervação normal.\n\nNunca distúrbios psicogênicos (D): constipação funcional/psicogênica é diagnóstico diferencial importante em crianças maiores.",
    "tip": "Hirschsprung: mecônio após 48 h + toque retal \"explosivo\"; biópsia retal confirma.",
    "reference": "Sociedade Brasileira de Pediatria — Tratado de Pediatria, 5ª ed. — Doença de Hirschsprung.",
    "tags": [
      "doença de Hirschsprung",
      "aganglionose",
      "mecônio",
      "cirurgia pediátrica"
    ]
  },
  {
    "id": "icci2026-40",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "No primeiro semestre de 2025, foi observado em Fortaleza um importante surto de bronquiolite viral aguda (BVA) em crianças menores de 2 anos, inclusive com grande gravidade e inúmeros desfechos negativos. Sobre a BVA, sabe-se que",
    "options": [
      "no decorrer de 2-3 dias há evolução para sintomatologia de acometimento de via aérea superior, com surgimento de tosse e taquipneia grave, porém não chega à dispneia, gemência ou batimento de aleta nasal e hipoxemia.",
      "a história clínica da BVA é de um quadro de infecção de via aérea inferior, que se inicia após 4-6 dias de incubação, com coriza, espirro e obstrução nasal, além de tosse e desconforto respiratório grave.",
      "o exame físico, na BVA, varia a cada minuto, uma vez que a obstrução pelos plugs no nível bronquiolar pode mobilizar-se com a tosse e até mesmo com o sono e a agitação do lactente.",
      "em lactentes jovens ou com história de prematuridade, a BVA sempre se manifestar com pródromos, inclusive a apneia."
    ],
    "correctAnswer": 2,
    "explanation": "Na bronquiolite, o exame físico é muito variável ao longo de minutos, pois os tampões de muco nos bronquíolos se deslocam com a tosse, o choro e o sono. Por isso as reavaliações devem ser repetidas.",
    "commentary": "Evolução para via aérea superior sem dispneia (A): a evolução é para via aérea inferior e pode haver dispneia, gemência e hipoxemia.\n\nDesconforto respiratório grave desde o início (B): o quadro começa como resfriado e só depois atinge a via aérea inferior.\n\nSempre com pródromos, inclusive apneia (D): em lactentes jovens e prematuros, a apneia pode ser a primeira manifestação, sem pródromos.",
    "tip": "Bronquiolite: o exame muda muito — reavaliar após aspirar as narinas.",
    "reference": "Sociedade Brasileira de Pediatria — Diretrizes para o manejo da bronquiolite viral aguda, 2017.",
    "tags": [
      "bronquiolite viral aguda",
      "vírus sincicial respiratório",
      "exame físico",
      "pediatria"
    ]
  },
  {
    "id": "icci2026-41",
    "topography": "5.1",
    "topic": "Infertilidade",
    "module": "Ginecologia e Obstetrícia",
    "text": "Durante a fase folicular do ciclo menstrual, existem mudanças hormonais que desencadeiam a ovulação. Qual das alternativas abaixo melhor explica o mecanismo hormonal que leva à ovulação?",
    "options": [
      "A elevação de progesterona estimula diretamente a secreção de FSH, promovendo a ruptura folicular.",
      "A secreção de inibina-B pelo corpo lúteo aumenta os níveis de LH, levando à ovulação.",
      "O aumento sustentado de estrogênio induz um pico de LH hipofisário, que ocorre 24 a 36 horas antes da ovulação.",
      "A queda de estrogênio no início da fase lútea estimula a secreção de gonadotrofinas e a ovulação."
    ],
    "correctAnswer": 2,
    "explanation": "Na fase folicular, o folículo dominante produz estradiol em níveis crescentes. Quando o estradiol se mantém elevado (cerca de 200 pg/mL por ~50 h), ocorre retroalimentação positiva na hipófise e o pico de LH, seguido da ovulação em 24 a 36 horas.",
    "commentary": "Progesterona estimulando FSH (A): o principal gatilho é o estradiol; a progesterona contribui pouco antes do pico.\n\nInibina B do corpo lúteo (B): a inibina B vem dos folículos e suprime o FSH.\n\nQueda de estrogênio (D): é o aumento sustentado do estrogênio que desencadeia o pico.",
    "tip": "Estradiol alto e sustentado → pico de LH → ovulação em 24–36 h.",
    "reference": "Speroff — Endocrinologia Ginecológica Clínica e Infertilidade, 9ª ed.",
    "tags": [
      "ciclo menstrual",
      "ovulação",
      "pico de LH",
      "fisiologia"
    ]
  },
  {
    "id": "icci2026-42",
    "topography": "5.1",
    "topic": "Candidíase vaginal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Em relação às características diagnósticas da candidíase, avalie as afirmativas abaixo: I- Teste das aminas positivo. II- O pH da vagina < 4,5. III- Conteúdo vaginal com odor fétido. IV- Presença de irritação vulvar.\n\nSão corretas apenas",
    "options": [
      "I e III.",
      "II e III.",
      "I e IV.",
      "II e IV."
    ],
    "correctAnswer": 3,
    "explanation": "Na candidíase vulvovaginal, o pH vaginal é normal (< 4,5) e há prurido, ardor, eritema e edema vulvar (irritação), com corrimento branco grumoso, sem odor. Os itens II e IV estão corretos.",
    "commentary": "I e III (A): teste das aminas positivo e odor fétido caracterizam vaginose bacteriana.\n\nII e III (B): o odor fétido não é típico da candidíase.\n\nI e IV (C): o teste das aminas é negativo na candidíase.",
    "tip": "Candidíase: pH < 4,5, sem odor, prurido intenso; vaginose: pH > 4,5 e cheiro de peixe.",
    "reference": "Ministério da Saúde — PCDT IST, 2022. FEBRASGO — Vulvovaginites, 2021.",
    "tags": [
      "candidíase vulvovaginal",
      "corrimento vaginal",
      "pH vaginal",
      "ginecologia"
    ]
  },
  {
    "id": "icci2026-43",
    "topography": "5.1",
    "topic": "Prolapso genital",
    "module": "Ginecologia e Obstetrícia",
    "text": "Avalie as seguintes condições: I- Obesidade. II- Histerectomia. III- Nuliparidade. IV- Idade avançada.\n\nQuais delas são consideradas fatores de risco para o prolapso de órgãos pélvicos?",
    "options": [
      "Apenas I e IV.",
      "Apenas I e III.",
      "Apenas II, III e IV.",
      "Apenas I, II e IV."
    ],
    "correctAnswer": 3,
    "explanation": "Fatores de risco para prolapso de órgãos pélvicos: paridade (principalmente parto vaginal), idade avançada, obesidade, histerectomia prévia, constipação, tosse crônica e doenças do colágeno. Nuliparidade não é fator de risco, ao contrário: é protetora.",
    "commentary": "Apenas I e IV (A): omite a histerectomia.\n\nApenas I e III (B): inclui a nuliparidade, que não é fator de risco.\n\nApenas II, III e IV (C): inclui a nuliparidade e exclui a obesidade.",
    "tip": "Prolapso: parto vaginal é o principal fator de risco.",
    "reference": "FEBRASGO — Prolapso de órgãos pélvicos, 2021.",
    "tags": [
      "prolapso de órgãos pélvicos",
      "fatores de risco",
      "uroginecologia",
      "ginecologia"
    ]
  },
  {
    "id": "icci2026-44",
    "topography": "5.1",
    "topic": "Câncer de ovário",
    "module": "Ginecologia e Obstetrícia",
    "text": "Qual das situações abaixo está mais fortemente associada ao risco de câncer epitelial de ovário?",
    "options": [
      "Baixa paridade, infertilidade e menopausa tardia.",
      "Alta paridade e uso prolongado de anticoncepcionais.",
      "Ligadura tubária e consumo elevado de galactose.",
      "Menarca tardia e menopausa precoce."
    ],
    "correctAnswer": 0,
    "explanation": "O câncer epitelial de ovário se associa à \"ovulação incessante\": nuliparidade/baixa paridade, infertilidade, menarca precoce e menopausa tardia aumentam o risco, além de mutações BRCA e Lynch.",
    "commentary": "Alta paridade e anticoncepcionais (B): são fatores protetores.\n\nLigadura tubária (C): é protetora; a associação com galactose é fraca e controversa.\n\nMenarca tardia e menopausa precoce (D): reduzem o número de ovulações e o risco.",
    "tip": "Protegem contra câncer de ovário: gestações, amamentação, anticoncepcional oral, laqueadura/salpingectomia.",
    "reference": "FEBRASGO — Câncer de ovário. NCCN Guidelines — Ovarian Cancer, 2024.",
    "tags": [
      "câncer de ovário",
      "fatores de risco",
      "ovulação incessante",
      "ginecologia oncológica"
    ]
  },
  {
    "id": "icci2026-45",
    "topography": "4.2",
    "topic": "Incontinência urinária",
    "module": "Ginecologia e Obstetrícia",
    "text": "O ligamento utilizado para a realização da colpossuspensão de Burch no tratamento da incontinência urinária é o",
    "options": [
      "inguinal.",
      "de Cooper.",
      "sacrotuberoso.",
      "sacroespinhoso."
    ],
    "correctAnswer": 1,
    "explanation": "Na colpossuspensão de Burch, a fáscia paravaginal ao lado do colo vesical é suspensa e fixada ao ligamento ileopectíneo (de Cooper), corrigindo a hipermobilidade uretral na incontinência urinária de esforço.",
    "commentary": "Ligamento inguinal (A): não é usado no Burch.\n\nSacrotuberoso (C): não é usado em cirurgias de incontinência.\n\nSacroespinhoso (D): usado na fixação da cúpula vaginal (cirurgia de Richter) no prolapso.",
    "tip": "Burch → ligamento de Cooper; sacroespinhoso → prolapso de cúpula.",
    "reference": "FEBRASGO — Incontinência urinária de esforço, 2021. Te Linde's Operative Gynecology, 12ª ed.",
    "tags": [
      "colpossuspensão de Burch",
      "incontinência urinária de esforço",
      "ligamento de Cooper",
      "uroginecologia"
    ]
  },
  {
    "id": "icci2026-46",
    "topography": "5.2",
    "topic": "Hemorragia pós-parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "A principal complicação de pacientes com polidrâmnio no pós-parto é a",
    "options": [
      "infecção.",
      "hemorragia.",
      "inversão uterina.",
      "trombose venosa."
    ],
    "correctAnswer": 1,
    "explanation": "O polidrâmnio causa sobredistensão uterina, o que leva a hipotonia/atonia no pós-parto e risco de hemorragia pós-parto.",
    "commentary": "Infecção (A): não é a principal complicação.\n\nInversão uterina (C): é rara.\n\nTrombose venosa (D): não é a complicação típica do polidrâmnio.",
    "tip": "Sobredistensão uterina (gemelar, polidrâmnio, macrossomia) = atonia e hemorragia.",
    "reference": "Zugaib — Obstetrícia, 4ª ed. FEBRASGO — Hemorragia pós-parto, 2022.",
    "tags": [
      "polidrâmnio",
      "hemorragia pós-parto",
      "atonia uterina",
      "obstetrícia"
    ]
  },
  {
    "id": "icci2026-47",
    "topography": "5.2",
    "topic": "Descolamento prematuro de placenta",
    "module": "Ginecologia e Obstetrícia",
    "text": "O fator predisponente mais consistente para um descolamento prematuro de placenta (DPP) é a(o)",
    "options": [
      "hipertensão arterial materna.",
      "descompressão uterina.",
      "paridade materna.",
      "uso de ocitocina."
    ],
    "correctAnswer": 0,
    "explanation": "A hipertensão arterial materna (crônica ou pré-eclâmpsia) é o fator predisponente mais frequente e consistente para descolamento prematuro de placenta.",
    "commentary": "Descompressão uterina (B): é fator desencadeante (ex.: rotura de bolsa no polidrâmnio), mas menos frequente.\n\nParidade (C): a multiparidade se associa, mas com menor força.\n\nOcitocina (D): não é fator consistente.",
    "tip": "DPP: hipertensão é o principal fator; também trauma, cocaína, tabagismo, DPP prévio.",
    "reference": "Zugaib — Obstetrícia, 4ª ed. — Descolamento prematuro de placenta. FEBRASGO.",
    "tags": [
      "descolamento prematuro de placenta",
      "hipertensão na gestação",
      "hemorragia anteparto",
      "obstetrícia"
    ]
  },
  {
    "id": "icci2026-48",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Em apresentações cefálicas defletidas de 1º, 2º e 3º graus, os pontos de referência fetais são respectivamente:",
    "options": [
      "lâmbda, glabela e mento.",
      "bregma, glabela e mento.",
      "glabela, mento e bregma.",
      "bregma, lâmbda e mento."
    ],
    "correctAnswer": 1,
    "explanation": "Nas apresentações cefálicas defletidas, os pontos de referência são: 1º grau (bregmática) — bregma; 2º grau (fronte) — glabela/raiz do nariz; 3º grau (face) — mento.",
    "commentary": "Lambda, glabela e mento (A): o lambda é o ponto da apresentação fletida.\n\nGlabela, mento e bregma (C): ordem trocada.\n\nBregma, lambda e mento (D): o lambda não é ponto das defletidas.",
    "tip": "Fletida = lambda; 1º grau = bregma; 2º = glabela; 3º = mento.",
    "reference": "Zugaib — Obstetrícia, 4ª ed. — Estática fetal.",
    "tags": [
      "estática fetal",
      "apresentação defletida",
      "pontos de referência",
      "obstetrícia"
    ]
  },
  {
    "id": "icci2026-49",
    "topography": "5.2",
    "topic": "Restrição de crescimento fetal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante com 34 semanas, apresentando à avaliação ultrassonográfica presença de oligoidrâmnia moderada e centralização fetal. Qual o diagnóstico mais provável para o caso?",
    "options": [
      "Sofrimento fetal agudo.",
      "Amniorrexe prematura.",
      "Sofrimento fetal crônico.",
      "Malformação fetal"
    ],
    "correctAnswer": 2,
    "explanation": "Oligoidrâmnio e centralização fetal indicam insuficiência placentária crônica: o feto redistribui o fluxo para cérebro, coração e adrenais e reduz a perfusão renal (menos diurese, menos líquido). É o quadro de sofrimento fetal crônico.",
    "commentary": "Sofrimento agudo (A): seria detectado por alterações agudas (bradicardia, desacelerações tardias), não por oligoidrâmnio.\n\nAmniorrexe (B): causa oligoidrâmnio, mas não centralização.\n\nMalformação (D): pode causar oligoidrâmnio (renal), mas não explica a centralização.",
    "tip": "Oligoidrâmnio + centralização = insuficiência placentária crônica.",
    "reference": "Zugaib — Obstetrícia, 4ª ed. — Vitalidade fetal.",
    "tags": [
      "sofrimento fetal crônico",
      "centralização fetal",
      "oligoidrâmnio",
      "insuficiência placentária"
    ]
  },
  {
    "id": "icci2026-50",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "O principal objetivo da monitorização fetal intraparto é",
    "options": [
      "melhorar o bem-estar materno.",
      "diminuir o número de cesarianas.",
      "melhorar a contratilidade uterina.",
      "detecção precoce do sofrimento fetal."
    ],
    "correctAnswer": 3,
    "explanation": "A monitorização fetal intraparto (ausculta intermitente ou cardiotocografia) tem como objetivo identificar precocemente sinais de comprometimento fetal (hipóxia), para intervir a tempo.",
    "commentary": "Bem-estar materno (A): não é o objetivo principal.\n\nReduzir cesarianas (B): a cardiotocografia contínua, ao contrário, aumenta as cesarianas.\n\nMelhorar a contratilidade (C): monitorizar não altera a contratilidade.",
    "tip": "Gestante de baixo risco: ausculta intermitente é suficiente.",
    "reference": "Ministério da Saúde — Diretrizes Nacionais de Assistência ao Parto Normal, 2017.",
    "tags": [
      "monitorização fetal intraparto",
      "vitalidade fetal",
      "cardiotocografia",
      "obstetrícia"
    ]
  }
];
