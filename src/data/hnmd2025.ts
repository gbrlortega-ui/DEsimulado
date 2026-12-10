import { Question } from '../types';

// HNMD 2025 — Hospital Naval Marcílio Dias (Marinha do Brasil, RJ), residência médica. 50 questões.
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
export const HNMD_2025_QUESTIONS: Question[] = [
  {
    "id": "hnmd2025-1",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Cirurgia",
    "text": "A respeito da hipertermia maligna, é correto afirmar que:",
    "options": [
      "(A) ocorre mais em adultos que em jovens e crianças.",
      "(B) a susceptibilidade é aleatória, não tendo relação com herança genética.",
      "(C) hipocapnia, acidose e hipoxemia são transtornos associados.",
      "(D) na suspeita, deve-se interromper os agentes anestésicos inalatórios e succinilcolina.",
      "(E) a droga de escolha utilizada para reversão é o Naloxona."
    ],
    "correctAnswer": 3,
    "explanation": "A hipertermia maligna é uma reação farmacogenética do músculo esquelético (mutação do receptor de rianodina, RYR1) desencadeada por anestésicos inalatórios halogenados e succinilcolina. A liberação descontrolada de cálcio gera hipermetabolismo: aumento do CO₂ expirado, taquicardia, rigidez muscular, acidose e hipertermia.\n\nDiante da suspeita, a primeira medida é suspender os agentes desencadeantes, pedir ajuda, hiperventilar com O₂ a 100% e administrar dantroleno.",
    "commentary": "Mais em adultos (A): é mais frequente em crianças e adultos jovens.\n\nSuscetibilidade aleatória (B): é hereditária, de padrão autossômico dominante.\n\nHipocapnia (C): o achado típico e precoce é a hipercapnia, com elevação do ETCO₂.\n\nNaloxona (E): é antagonista opioide; o tratamento específico é o dantroleno sódico.",
    "reference": "Sociedade Brasileira de Anestesiologia — Protocolo de tratamento da hipertermia maligna / Malignant Hyperthermia Association of the United States (MHAUS)",
    "tags": [
      "anestesiologia",
      "hipertermia maligna",
      "dantroleno",
      "succinilcolina"
    ]
  },
  {
    "id": "hnmd2025-2",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "As medidas de morbidade são essenciais à prevenção e ao controle dos agravos à saúde/doença. Elas podem subsidiar o planejamento de ações específicas e monitorá-las, permitindo a sua correção em tempo hábil, além de avaliá-las ao final do período proposto. Nesse sentido, a medida de incidência é definida por:",
    "options": [
      "(A) casos novos de um agravo à saúde/doença em uma dada população em um determinado período de tempo.",
      "(B) totalidade de casos de um agravo à saúde/doença em um determinado local e período de tempo.",
      "(C) totalidade de casos em um ponto específico no tempo (dia ou mês).",
      "(D) agravos à saúde que resultaram no óbito dos pacientes contabilizados.",
      "(E) agravos à saúde/doença entre os contatos - pessoas que convivem no trabalho ou domicílio - do primeiro caso identificado, denominado de caso índice."
    ],
    "correctAnswer": 0,
    "explanation": "Incidência mede o surgimento de casos novos de uma doença numa população sob risco, num período definido. Expressa o risco de adoecer.\n\nPrevalência, ao contrário, conta todos os casos existentes (novos e antigos) num ponto ou período.",
    "commentary": "Totalidade de casos num local e período (B): é a prevalência de período.\n\nTotalidade de casos num ponto do tempo (C): é a prevalência pontual.\n\nAgravos que resultaram em óbito (D): são medidas de mortalidade ou letalidade, não de morbidade.\n\nCasos entre contatos do caso índice (E): descreve a taxa de ataque secundário.",
    "reference": "Rouquayrol & Gurgel — Epidemiologia & Saúde / Medronho — Epidemiologia",
    "tags": [
      "epidemiologia",
      "indicadores de saúde",
      "incidência",
      "prevalência"
    ]
  },
  {
    "id": "hnmd2025-3",
    "topography": "2.1",
    "topic": "Derrame pleural",
    "module": "Pediatria",
    "text": "Um menino com 7 anos de idade apresenta febre e tosse persistente há 18 dias. A radiografia de tórax evidenciou derrame pleural. Na ultrassonografia de tórax encontra-se derrame pleural estimado de 180 mL de líquido livre, que foi puncionado e enviado ao laboratório. O resultado da análise do líquido pleural foi: 122 células nucleadas, 78% de linfócitos, 20% de neutrófilos, glicose 45, pH 7,2 e desidrogenase lática (LDH) aumentada. A etiologia mais provável do derrame pleural nesse caso é:",
    "options": [
      "(A) Staphylococcus aureus.",
      "(B) Mycoplasma pneumoniae.",
      "(C) Streptococcus pneumoniae.",
      "(D) Mycobacterium tuberculosis.",
      "(E) vírus COVID-19."
    ],
    "correctAnswer": 3,
    "explanation": "Criança com febre e tosse arrastadas (18 dias) e derrame pleural exsudativo (LDH elevada, glicose baixa, pH 7,2) com predomínio de linfócitos (78%). Exsudato linfocítico em quadro subagudo sugere tuberculose pleural.\n\nNos derrames parapneumônicos bacterianos e empiemas, o predomínio é de neutrófilos.",
    "commentary": "Staphylococcus aureus (A): causa empiema com predomínio neutrofílico e evolução mais aguda e grave.\n\nMycoplasma pneumoniae (B): o derrame, quando ocorre, é pequeno e não costuma ter esse perfil.\n\nStreptococcus pneumoniae (C): principal causa de derrame parapneumônico, mas com celularidade neutrofílica.\n\nCOVID-19 (E): derrame pleural é raro e não justificaria exsudato com glicose baixa e pH ácido.",
    "reference": "Ministério da Saúde — Manual de Recomendações para o Controle da Tuberculose no Brasil (2019) / Tratado de Pediatria da SBP",
    "tags": [
      "pneumologia pediátrica",
      "derrame pleural",
      "tuberculose pleural",
      "tuberculose"
    ]
  },
  {
    "id": "hnmd2025-4",
    "topography": "3.3",
    "module": "Cirurgia",
    "text": "Assinale a opção que apresenta a afirmativa correta sobre as lesões polipoides da vesícula biliar.",
    "options": [
      "(A) Os adenomas são proliferações benignas da parede da vesícula, que podem ser fáceis de diferenciar de um adenocarcinoma no pré-operatório.",
      "(B) Tamanho menor que 10 mm é um fator de risco para adenocarcinoma.",
      "(C) Pólipos de colesterol se apresentam como lesões ecogênicas sésseis da vesícula biliar e frequentemente únicos.",
      "(D) Adenomiomatose é observada como uma lesão pediculada localizada comumente no infundíbulo.",
      "(E) O tratamento de toda lesão polipoide sintomática da vesícula biliar é a colecistectomia."
    ],
    "correctAnswer": 4,
    "explanation": "Lesões polipoides sintomáticas (dor biliar atribuível ao pólipo ou colelitíase associada) têm indicação de colecistectomia, independentemente do tamanho.\n\nNos assintomáticos, a cirurgia é indicada para pólipos ≥ 10 mm, crescimento no seguimento, lesão séssil com espessamento focal ou fatores de risco (idade > 50 anos, colangite esclerosante primária, etnia indiana).",
    "commentary": "Adenoma fácil de diferenciar do adenocarcinoma (A): a distinção pré-operatória por imagem é difícil; por isso a conduta se baseia em tamanho e fatores de risco.\n\nTamanho menor que 10 mm como risco (B): o fator de risco para malignidade é o tamanho ≥ 10 mm.\n\nPólipos de colesterol sésseis e únicos (C): costumam ser pequenos, pediculados e múltiplos.\n\nAdenomiomatose pediculada no infundíbulo (D): é espessamento da parede com divertículos intramurais (seios de Rokitansky-Aschoff), mais comum no fundo, e não lesão pediculada.",
    "reference": "Sabiston — Tratado de Cirurgia / Diretriz europeia de pólipos de vesícula biliar (ESGAR/EAES/EFISDS/ESGE, 2022)",
    "tags": [
      "cirurgia geral",
      "vias biliares",
      "pólipo de vesícula biliar",
      "colecistectomia"
    ]
  },
  {
    "id": "hnmd2025-5",
    "topography": "14",
    "topic": "Parada cardiorrespiratória",
    "module": "Clínica Médica",
    "text": "No manejo agudo pós-parada cardíaca recomenda-se:",
    "options": [
      "(A) hipotermia com temperatura-alvo < 32 °C.",
      "(B) manutenção de pressão arterial sistólica > 90 mmHg.",
      "(C) pressão arterial média > 55 mmHg.",
      "(D) administração de corticosteroides.",
      "(E) manutenção de hipocalemia."
    ],
    "correctAnswer": 1,
    "explanation": "Nos cuidados pós-parada, as diretrizes recomendam evitar hipotensão, mantendo pressão arterial sistólica ≥ 90 mmHg e pressão arterial média ≥ 65 mmHg, além de oxigenação (SpO₂ 92–98%), normocapnia e controle direcionado de temperatura entre 32 e 36 °C (evitando febre).",
    "commentary": "Temperatura < 32 °C (A): o controle de temperatura recomendado fica entre 32 e 36 °C; abaixo disso aumenta o risco de arritmias e coagulopatia.\n\nPAM > 55 mmHg (C): o alvo mínimo é PAM ≥ 65 mmHg.\n\nCorticosteroides (D): não têm benefício comprovado de rotina após a parada.\n\nHipocalemia (E): distúrbios do potássio são arritmogênicos e devem ser corrigidos.",
    "reference": "AHA Guidelines for CPR and ECC — Post-Cardiac Arrest Care (2020/2023) / Diretriz da SBC de RCP e Cuidados Cardiovasculares de Emergência (2019)",
    "tags": [
      "emergência",
      "parada cardiorrespiratória",
      "cuidados pós-parada"
    ]
  },
  {
    "id": "hnmd2025-6",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Assinale a alternativa que apresenta a definição correta de letalidade.",
    "options": [
      "(A) Não é um medida híbrida, pois emprega somente dados de morbidade para seu cálculo e não os de mortalidade.",
      "(B) Indica a gravidade de um agravo à saúde/doença, por demonstrar a proporção de óbitos dentre o total de pessoas por ele acometidas.",
      "(C) É a probabilidade de evoluir a óbito por uma causa específica em determinado local e período de tempo a cada 100.000 pessoas.",
      "(D) Indica o percentual de óbitos por uma determinada causa, dentre o total de óbitos em dado local e período de tempo.",
      "(E) Indica o risco, na população geral, de evoluir a óbito por qualquer causa, em determinado lugar e período de tempo."
    ],
    "correctAnswer": 1,
    "explanation": "Letalidade é a proporção de óbitos entre os doentes por um agravo (óbitos pela doença ÷ casos da doença × 100). Mede a gravidade da doença e é uma medida híbrida, pois combina dados de mortalidade e de morbidade.",
    "commentary": "Não é medida híbrida (A): usa óbitos no numerador e casos no denominador; é híbrida.\n\nProbabilidade de óbito por causa específica por 100.000 (C): é o coeficiente de mortalidade específico por causa.\n\nPercentual de óbitos por uma causa entre todos os óbitos (D): é a mortalidade proporcional.\n\nRisco de óbito por qualquer causa na população (E): é o coeficiente de mortalidade geral.",
    "reference": "Rouquayrol & Gurgel — Epidemiologia & Saúde / Ministério da Saúde — Guia de Vigilância em Saúde",
    "tags": [
      "epidemiologia",
      "indicadores de saúde",
      "letalidade",
      "mortalidade"
    ]
  },
  {
    "id": "hnmd2025-7",
    "topography": "11",
    "topic": "Desenvolvimento neuropsicomotor",
    "module": "Pediatria",
    "text": "O transtorno do espectro autista (TEA) é uma síndrome que afeta o neurodesenvolvimento. Sobre o TEA, é correto afirmar que:",
    "options": [
      "(A) o seu diagnóstico é clínico.",
      "(B) existe biomarcador para o seu diagnóstico.",
      "(C) apenas 15% dos pacientes com esse diagnóstico apresentam comorbidade associada.",
      "(D) o diagnóstico poderá ser feito a partir dos 3 anos de idade.",
      "(E) ainda não existem critérios complementares e relevantes para auxílio no seu diagnóstico."
    ],
    "correctAnswer": 0,
    "explanation": "O diagnóstico do transtorno do espectro autista é clínico, baseado nos critérios do DSM-5-TR (déficits persistentes na comunicação e interação social e padrões restritos e repetitivos de comportamento), com observação direta e história do desenvolvimento. Escalas (como M-CHAT) apoiam o rastreamento.",
    "commentary": "Biomarcador (B): não há marcador biológico, genético ou de imagem que confirme o diagnóstico.\n\nComorbidades em 15% (C): a maioria tem comorbidades (TDAH, ansiedade, deficiência intelectual, epilepsia, distúrbios do sono).\n\nDiagnóstico só a partir dos 3 anos (D): pode ser feito antes, geralmente a partir de 18–24 meses; a SBP recomenda rastreio aos 18 e 24 meses.\n\nSem critérios complementares (E): há instrumentos padronizados que auxiliam a avaliação (M-CHAT-R/F, ADOS-2, ADI-R).",
    "reference": "SBP — Manual de Orientação: Transtorno do Espectro do Autismo (2019) / DSM-5-TR",
    "tags": [
      "neurodesenvolvimento",
      "transtorno do espectro autista",
      "desenvolvimento infantil"
    ]
  },
  {
    "id": "hnmd2025-8",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "Assinale a alternativa que completa corretamente as lacunas abaixo.\n\nEntende-se sentença por valor preditivo positivo a probabilidade de um indivíduo avaliado e resultado __________ ser realmente __________.",
    "options": [
      "(A) positivo / doente",
      "(B) negativo / normal",
      "(C) positivo / normal",
      "(D) negativo / doente",
      "(E) indefinido / doente"
    ],
    "correctAnswer": 0,
    "explanation": "Valor preditivo positivo é a probabilidade de quem teve resultado positivo ser realmente doente: VPP = verdadeiros positivos ÷ (verdadeiros positivos + falsos positivos). Depende da prevalência da doença na população testada.",
    "commentary": "Negativo / normal (B): define o valor preditivo negativo.\n\nPositivo / normal (C): é a probabilidade de um falso positivo entre os positivos (1 − VPP).\n\nNegativo / doente (D): é a proporção de falsos negativos entre os negativos (1 − VPN).\n\nIndefinido / doente (E): não corresponde a nenhuma medida de acurácia.",
    "reference": "Medronho — Epidemiologia / Fletcher — Epidemiologia Clínica",
    "tags": [
      "epidemiologia",
      "testes diagnósticos",
      "valor preditivo"
    ]
  },
  {
    "id": "hnmd2025-9",
    "topography": "13",
    "topic": "Transtorno bipolar",
    "module": "Clínica Médica",
    "text": "Um paciente com 36 anos de idade apresentou sintomas de redução da necessidade do sono, sensação de grandiosidade, aumento da libido e aceleração dos pensamentos. Apresentou tais sintomas por 10 dias consecutivos, 5 vezes no último ano. Sobre a afecção desse paciente, é correto afirmar que se trata de provável diagnóstico de:",
    "options": [
      "(A) Ciclotimia.",
      "(B) Distimia.",
      "(C) Transtorno Afetivo Bipolar, sendo a medicação mais indicada a Lamotrigina.",
      "(D) Transtorno Afetivo Bipolar, sendo a medicação mais indicada o Ácido Valproico.",
      "(E) Esquizofrenia, sendo a medicação mais indicada a Clozapina."
    ],
    "correctAnswer": 3,
    "explanation": "Episódios de redução da necessidade de sono, grandiosidade, aumento da libido e aceleração do pensamento durando 10 dias (≥ 7 dias) configuram episódios maníacos: transtorno afetivo bipolar tipo I.\n\nCinco episódios no último ano caracterizam ciclagem rápida (≥ 4 episódios/ano), situação em que o lítio tem resposta pior e o ácido valproico é a opção mais indicada pelo gabarito.",
    "commentary": "Ciclotimia (A): exige sintomas hipomaníacos e depressivos subsindrômicos por pelo menos 2 anos, sem episódios maníacos completos.\n\nDistimia (B): é humor deprimido crônico, sem sintomas maníacos.\n\nLamotrigina (C): é útil na prevenção de episódios depressivos, mas tem pouca eficácia contra a mania.\n\nEsquizofrenia com clozapina (E): o quadro é afetivo episódico, sem sintomas psicóticos descritos; clozapina é reservada à esquizofrenia refratária.",
    "reference": "CANMAT/ISBD Guidelines for the Management of Bipolar Disorder (2018) / DSM-5-TR",
    "tags": [
      "psiquiatria",
      "transtorno afetivo bipolar",
      "ciclagem rápida",
      "estabilizadores do humor"
    ]
  },
  {
    "id": "hnmd2025-10",
    "topography": "15",
    "topic": "Saúde da mulher",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma adolescente com 15 anos de idade, vítima de estupro, é levada à emergência acompanhada pelos pais. O fato ocorreu há 6 horas e a paciente está com a vacinação completa. Qual prescrição deve ser realizada após os exames laboratoriais?",
    "options": [
      "(A) Penicilina benzatina, ceftriaxona, levonorgestrel, imunoglobulina humana anti-hepatite B e prevenção de infecção ao vírus da imunodeficiência humana (HIV).",
      "(B) Penicilina benzatina, ceftriaxona, azitromicina, levonorgestrel e prevenção de infecção ao vírus da imunodeficiência humana (HIV).",
      "(C) Ceftriaxona, azitromicina e prevenção de infecção ao vírus da imunodeficiência humana (HIV).",
      "(D) Penicilina benzatina, azitromicina, levonorgestrel, imunoglobulina anti hepatite B e prevenção de infecção ao vírus da imunodeficiência humana (HIV).",
      "(E) Nenhuma, pois deve-se aguardar 72 horas para verificar todos os resultados laboratoriais antes de fazer prescrição."
    ],
    "correctAnswer": 1,
    "explanation": "Violência sexual há 6 horas (dentro de 72 horas) indica profilaxia de IST não virais (penicilina benzatina para sífilis, ceftriaxona para gonorreia, azitromicina para clamídia), anticoncepção de emergência (levonorgestrel) e profilaxia pós-exposição ao HIV.\n\nComo a vacinação está completa, não há indicação de imunoglobulina anti-hepatite B.",
    "commentary": "Inclui imunoglobulina anti-hepatite B e omite azitromicina (A): a imunoglobulina só é dada a não vacinadas ou com esquema incompleto, e falta a cobertura para clamídia.\n\nSem penicilina benzatina e sem levonorgestrel (C): deixa de prevenir sífilis e gravidez.\n\nSem ceftriaxona e com imunoglobulina (D): falta a profilaxia da gonorreia e a imunoglobulina é desnecessária.\n\nAguardar 72 horas (E): as profilaxias devem começar o quanto antes, idealmente nas primeiras horas; 72 horas é o limite, não o tempo de espera.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022) / Norma Técnica de Atenção Humanizada às Pessoas em Situação de Violência Sexual",
    "tags": [
      "violência sexual",
      "IST",
      "profilaxia pós-exposição",
      "HIV",
      "anticoncepção de emergência"
    ]
  },
  {
    "id": "hnmd2025-11",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente com 49 anos de idade foi encaminhada da unidade básica de saúde para o hospital de referência devido à alteração em colpocitológico. Após colposcopia e biópsia, foi diagnosticado carcinoma de colo uterino e realizado estadiamento. Foi evidenciado tumor em colo uterino medindo 2,6 cm de diâmetro, sem acometimento de vagina ou paramétrios e sem evidência de acometimento linfonodal ou metástases à distância. Assinale a opção correta em relação ao estágio da doença e ao tratamento mais indicado para o caso, respectivamente.",
    "options": [
      "(A) IB1 e traquelectomia radical modificada.",
      "(B) IB2 e histerectomia radical associada à linfadenectomia pélvica.",
      "(C) IA1 e conização cirúrgica.",
      "(D) IIA1 e quimiorradioterapia.",
      "(E) IIB e histerectomia radical modificada com biópsia de linfonodo sentinela."
    ],
    "correctAnswer": 1,
    "explanation": "Tumor restrito ao colo, com 2,6 cm, sem invasão vaginal ou parametrial e sem linfonodos acometidos: estádio IB2 da FIGO 2018 (IB1 ≤ 2 cm; IB2 > 2 e ≤ 4 cm; IB3 > 4 cm).\n\nNo IB2, o tratamento padrão é a histerectomia radical com linfadenectomia pélvica (ou quimiorradioterapia como alternativa).",
    "commentary": "IB1 e traquelectomia (A): o tumor mede mais de 2 cm, logo não é IB1; traquelectomia é reservada a tumores pequenos em quem deseja preservar a fertilidade.\n\nIA1 e conização (C): IA é doença microscópica (invasão ≤ 5 mm); lesão visível de 2,6 cm é IB.\n\nIIA1 e quimiorradioterapia (D): IIA exige invasão dos dois terços superiores da vagina, ausente aqui.\n\nIIB (E): IIB exige invasão parametrial, também ausente; e nesse estádio o tratamento é quimiorradioterapia.",
    "reference": "FIGO Cancer Report 2018/2021 — Cancer of the cervix uteri / NCCN Guidelines Cervical Cancer",
    "tags": [
      "oncologia ginecológica",
      "câncer de colo uterino",
      "estadiamento FIGO"
    ]
  },
  {
    "id": "hnmd2025-12",
    "topography": "14",
    "topic": "Choque",
    "module": "Clínica Médica",
    "text": "Quais são os quatro principais tipos de choque?",
    "options": [
      "(A) Cardiogênico, séptico, hipovolêmico e distributivo.",
      "(B) Distributivo, cardiogênico, hipovolêmico e obstrutivo.",
      "(C) Séptico, hipovolêmico, cardiogênico e neurogênico.",
      "(D) Neurogênico, anafilático, distributivo e hipovolêmico.",
      "(E) Hipovolêmico, distributivo, cardiogênico e neurogênico."
    ],
    "correctAnswer": 1,
    "explanation": "A classificação fisiopatológica clássica (Weil) divide o choque em quatro tipos: hipovolêmico (perda de volume), cardiogênico (falha de bomba), obstrutivo (obstrução ao fluxo: tamponamento, TEP maciço, pneumotórax hipertensivo) e distributivo (vasodilatação: séptico, anafilático, neurogênico).",
    "commentary": "Inclui séptico (A): o choque séptico é um subtipo do distributivo, e falta o obstrutivo.\n\nSéptico e neurogênico (C): ambos são distributivos; faltam distributivo como grupo e obstrutivo.\n\nNeurogênico e anafilático (D): são subtipos do distributivo; faltam cardiogênico e obstrutivo.\n\nNeurogênico (E): é distributivo; falta o obstrutivo.",
    "reference": "Vincent JL, De Backer D. Circulatory shock. N Engl J Med 2013 / ATLS 10ª ed.",
    "tags": [
      "emergência",
      "choque",
      "medicina intensiva"
    ]
  },
  {
    "id": "hnmd2025-13",
    "topography": "5.2",
    "topic": "Diabetes gestacional",
    "module": "Ginecologia e Obstetrícia",
    "text": "O diabetes mellitus gestacional (DMG) é uma condição na qual a intolerância aos carboidratos desenvolve-se na gravidez. Sobre essa condição, assinale a alternativa correta.",
    "options": [
      "(A) O diagnóstico de diabetes gestacional é descartado nos casos de glicemia de jejum < 95 mg/dl.",
      "(B) Em caso de glicemia de jejum normal no primeiro trimestre, deve ser solicitado o teste de tolerância oral à glicose entre 24 e 28 semanas, cujo resultado no jejum < 92 mg/dl, 1h < 200 mg/dl e 2h < 158 mg/dl descarta um diagnóstico de DMG.",
      "(C) Casos de diabetes pré-gestacional podem ser diagnosticados quando há glicemia de jejum > ou = 126 mg/dl na primeira consulta de pré-natal, pela HbA1c > ou = 6,5% ou ainda pela glicemia ao acaso > ou = 200 mg/dl.",
      "(D) No tratamento do DMG, a dieta mais indicada é composta por um baixo aporte de carboidratos, no máximo 20% do total diário de macronutrientes, dando-se preferência à ingesta em maior quantidade de proteínas.",
      "(E) A metformina constitui medicamento de primeira linha para o tratamento do DMG."
    ],
    "correctAnswer": 2,
    "explanation": "Na primeira consulta de pré-natal, glicemia de jejum ≥ 126 mg/dL, HbA1c ≥ 6,5% ou glicemia ao acaso ≥ 200 mg/dL (com confirmação) caracterizam diabetes prévio à gestação (diabetes diagnosticado na gestação), e não diabetes gestacional.",
    "commentary": "Jejum < 95 descarta DMG (A): o ponto de corte de jejum é 92 mg/dL; jejum < 92 no 1º trimestre não descarta DMG, e a gestante deve fazer o TOTG entre 24 e 28 semanas.\n\nPontos de corte do TOTG (B): os limites normais são jejum < 92, 1 h < 180 e 2 h < 153 mg/dL; os valores citados estão errados.\n\nDieta com no máximo 20% de carboidratos (D): a dieta deve ter cerca de 40–55% de carboidratos, de baixo índice glicêmico, distribuídos ao longo do dia.\n\nMetformina como primeira linha (E): quando a dieta e a atividade física não bastam, a primeira escolha é a insulina; a metformina é alternativa.",
    "reference": "Febrasgo/OPAS/MS/SBD — Rastreamento e diagnóstico de diabetes mellitus gestacional no Brasil (2017) / Diretriz da SBD (2024)",
    "tags": [
      "obstetrícia",
      "diabetes mellitus gestacional",
      "TOTG",
      "pré-natal"
    ]
  },
  {
    "id": "hnmd2025-14",
    "topography": "1.1",
    "topic": "AVC",
    "module": "Clínica Médica",
    "text": "Qual a causa mais comum de Hemorragia Subaracnoidea, excluindo-se o traumatismo intracraniano?",
    "options": [
      "(A) Malformação arteriovenosa.",
      "(B) Fístula arteriovenosa dural.",
      "(C) Ruptura de aneurisma sacular.",
      "(D) Causa idiopática.",
      "(E) Fístula arteriovenosa subdural."
    ],
    "correctAnswer": 2,
    "explanation": "Excluído o trauma, a principal causa de hemorragia subaracnoide é a ruptura de aneurisma sacular intracraniano (cerca de 80–85% dos casos), em geral no polígono de Willis.",
    "commentary": "Malformação arteriovenosa (A): causa menos frequente, mais associada a hematoma intraparenquimatoso.\n\nFístula arteriovenosa dural (B): causa rara.\n\nCausa idiopática (D): a HSA perimesencefálica sem aneurisma responde por cerca de 10% dos casos, não pela maioria.\n\nFístula arteriovenosa subdural (E): não é entidade reconhecida como causa de HSA.",
    "reference": "AHA/ASA Guideline for the Management of Aneurysmal Subarachnoid Hemorrhage (2023)",
    "tags": [
      "neurologia",
      "hemorragia subaracnoide",
      "aneurisma cerebral"
    ]
  },
  {
    "id": "hnmd2025-15",
    "topography": "11",
    "topic": "Convulsão febril",
    "module": "Pediatria",
    "text": "Uma criança com 18 meses de idade é trazida pelos pais após apresentar pico febril de 38,5 °C e movimentos tônicos-clônicos generalizados, que se iniciaram há 3 minutos. Assinale a opção que apresenta a sequência mais indicada para a abordagem inicial em crise, na sala de emergência.",
    "options": [
      "(A) Cabeça retificada com o pescoço, verificação da permeabilidade das vias aéreas, oxigenioterapia por máscara ou cateter nasal, acesso venoso e monitorização contínua.",
      "(B) Acesso venoso, cabeça retificada com o pescoço, verificação da permeabilidade das vias aéreas e oxigenioterapia por máscara ou cateter nasal.",
      "(C) Acesso venoso, rotina laboratorial completa e radiografia de tórax.",
      "(D) Acesso venoso, dipirona, oxigenioterapia por máscara ou cateter nasal e cabeça retificada com o pescoço.",
      "(E) Exames e monitorização, cabeça retificada com o pescoço e oxigenioterapia por máscara ou cateter nasal."
    ],
    "correctAnswer": 0,
    "explanation": "Na crise convulsiva em curso na emergência, a sequência segue o ABC: posicionar a cabeça alinhada ao pescoço e garantir via aérea pérvia, oferecer oxigênio, obter acesso venoso (para glicemia e benzodiazepínico se a crise passar de 5 minutos) e monitorizar continuamente.",
    "commentary": "Acesso venoso antes da via aérea (B): inverte as prioridades; via aérea e oxigenação vêm primeiro.\n\nExames e radiografia (C): não fazem parte da estabilização inicial da crise.\n\nDipirona antes da via aérea (D): o antitérmico não interrompe a crise e não é prioridade.\n\nExames antes da via aérea (E): de novo, a via aérea e a oxigenação precedem exames.",
    "reference": "SBP — Tratado de Pediatria / Protocolo de estado de mal epiléptico da American Epilepsy Society (2016)",
    "tags": [
      "emergência pediátrica",
      "crise convulsiva",
      "convulsão febril"
    ]
  },
  {
    "id": "hnmd2025-16",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Saúde Coletiva",
    "text": "A realização de campanhas de combate ao mosquito Aedes Aegypti (transmissor da dengue) no município do Rio de Janeiro representa uma estratégia de prevenção:",
    "options": [
      "(A) primordial.",
      "(B) secundária.",
      "(C) terciária.",
      "(D) primária.",
      "(E) inválida."
    ],
    "correctAnswer": 0,
    "explanation": "Pelo gabarito, a campanha municipal de combate ao Aedes aegypti age sobre o ambiente e o comportamento coletivo (eliminação de criadouros) antes que o risco individual se instale, o que a banca enquadrou como prevenção primordial.\n\nPrevenção primordial é o nível que impede o surgimento de condições sociais, ambientais e econômicas que favorecem o risco de adoecer.",
    "commentary": "Secundária (B): é diagnóstico precoce e tratamento de doença já instalada (rastreamento).\n\nTerciária (C): é a reabilitação e a redução de sequelas.\n\nPrimária (D): é a classificação mais usada nos livros-texto para controle de vetores (proteção específica contra um agente); por isso a questão é discutível.\n\nInválida (E): a campanha é uma estratégia de prevenção reconhecida.",
    "reference": "Leavell & Clark — Medicina Preventiva / Rouquayrol & Gurgel — Epidemiologia & Saúde",
    "tags": [
      "medicina preventiva",
      "níveis de prevenção",
      "dengue",
      "controle vetorial"
    ],
    "alert": "Gabarito discutível: na classificação de Leavell e Clark, o controle de vetores costuma ser classificado como prevenção primária (proteção específica). A banca deu A (primordial). Neste simulado, a alternativa D também é aceita como correta.",
    "alsoAccepted": [
      3
    ]
  },
  {
    "id": "hnmd2025-17",
    "topography": "15",
    "topic": "Ética médica",
    "module": "Saúde Coletiva",
    "text": "Deve-se emitir a Declaração de Óbito, EXCETO:",
    "options": [
      "(A) em óbitos ocorridos em prontos-socorros.",
      "(B) em morte natural de indivíduos com mais de 65 anos de idade.",
      "(C) em caso de óbito por morte violenta.",
      "(D) no óbito fetal de gestação de 21 semanas.",
      "(E) no caso de um membro amputado."
    ],
    "correctAnswer": 4,
    "explanation": "A Declaração de Óbito é emitida para toda morte de pessoa (natural ou violenta, em qualquer local) e para óbito fetal com gestação ≥ 20 semanas, peso ≥ 500 g ou estatura ≥ 25 cm.\n\nPeças anatômicas e membros amputados não recebem Declaração de Óbito; recebem relatório médico para sepultamento ou incineração.",
    "commentary": "Óbitos em pronto-socorro (A): exigem DO, emitida pelo médico que atendeu ou pelo SVO/IML conforme o caso.\n\nMorte natural acima de 65 anos (B): também exige DO.\n\nMorte violenta (C): exige DO, emitida pelo IML.\n\nÓbito fetal com 21 semanas (D): a partir de 20 semanas, a DO é obrigatória.",
    "reference": "Ministério da Saúde/CFM — A Declaração de Óbito: manual de instruções para preenchimento (2022)",
    "tags": [
      "medicina legal",
      "declaração de óbito",
      "ética médica"
    ]
  },
  {
    "id": "hnmd2025-18",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Cirurgia",
    "text": "Na classificação da American Society of Anesthesiology (ASA) de avaliação do estado clínico para risco cirúrgico, o paciente que apresenta doença sistêmica grave que resulta em debilidade funcional não incapacitante corresponde ao tipo:",
    "options": [
      "(A) I",
      "(B) II",
      "(C) III",
      "(D) IV",
      "(E) V"
    ],
    "correctAnswer": 2,
    "explanation": "ASA III: doença sistêmica grave, com limitação funcional, mas não incapacitante (ex.: diabetes mal controlado, DPOC, IMC ≥ 40).\n\nASA I: saudável; ASA II: doença sistêmica leve; ASA IV: doença sistêmica grave com ameaça constante à vida; ASA V: moribundo; ASA VI: morte encefálica, doador de órgãos.",
    "commentary": "ASA I (A): paciente saudável.\n\nASA II (B): doença sistêmica leve, sem limitação funcional.\n\nASA IV (D): doença sistêmica grave que é ameaça constante à vida.\n\nASA V (E): moribundo, sem expectativa de sobreviver sem a cirurgia.",
    "reference": "American Society of Anesthesiologists — ASA Physical Status Classification System (2020)",
    "tags": [
      "anestesiologia",
      "risco cirúrgico",
      "classificação ASA"
    ]
  },
  {
    "id": "hnmd2025-19",
    "topography": "5.2",
    "topic": "Restrição de crescimento fetal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma gestante Gesta III / Para I (1 parto vaginal de natimorto há 4 anos) Aborto I (de primeiro trimestre), com idade gestacional de 33 semanas, procura atendimento muito preocupada pois realizou uma ultrassonografia de rotina e não está conseguindo falar com seu obstetra para mostrar o resultado. À ultrassonografia, evidência de feto cefálico, placenta fúndica grau 3, normodramnia, peso fetal estimado de 1.600 g (percentil 2) e biometria fetal compatível com 30 semanas. Doppler de artéria umbilical normal. Qual é a conduta mais apropriada nesse caso?",
    "options": [
      "(A) Repetir dopplerfluxometria da artéria umbilical semanalmente e interrupção da gestação com 37 semanas.",
      "(B) Interromper imediatamente a gestação.",
      "(C) Administrar corticoide para maturação pulmonar fetal e interrupção da gestação após 48 horas.",
      "(D) Repetir dopplerfluxometria a cada 48 horas e interromper a gestação com 34 semanas.",
      "(E) Repetir dopplerfluxometria semanal e induzir o trabalho de parto com 40 semanas."
    ],
    "correctAnswer": 0,
    "explanation": "Feto com peso estimado no percentil 2 (abaixo do percentil 3) caracteriza restrição de crescimento fetal, mesmo com Doppler da artéria umbilical normal (estágio I de Figueras e Gratacós).\n\nNessa situação, a conduta é vigilância com Doppler semanal e interrupção com 37 semanas.",
    "commentary": "Interromper imediatamente (B): sem alteração do Doppler ou da vitalidade, não há indicação de parto às 33 semanas.\n\nCorticoide e parto em 48 horas (C): o parto precoce é reservado a alterações graves (diástole zero ou reversa, ducto venoso alterado).\n\nDoppler a cada 48 horas e parto com 34 semanas (D): corresponde a estágios mais graves (diástole reversa); não se aplica com Doppler normal.\n\nParto com 40 semanas (E): a restrição de crescimento eleva o risco de óbito; não se deve aguardar até 40 semanas.",
    "reference": "Figueras F, Gratacós E. Update on the diagnosis and classification of fetal growth restriction. Fetal Diagn Ther 2014 / Febrasgo — Restrição de crescimento fetal (2021)",
    "tags": [
      "obstetrícia",
      "restrição de crescimento fetal",
      "dopplervelocimetria"
    ]
  },
  {
    "id": "hnmd2025-20",
    "topography": "13",
    "topic": "Depressão maior",
    "module": "Clínica Médica",
    "text": "Uma paciente com 22 anos de idade, após o término de um relacionamento amoroso há 2 meses, iniciou sintomas de humor predominantemente triste ao longo do dia. Relata que não aprecia mais sair de casa para encontrar seus amigos. Apresenta insônia e sensação de cansaço diário, além de marcada dificuldade para se concentrar em tarefas do cotidiano. Pode-se afirmar que o diagnóstico mais provável seja:",
    "options": [
      "(A) distimia.",
      "(B) transtorno de estresse agudo.",
      "(C) luto patológico.",
      "(D) episódio depressivo maior.",
      "(E) transtorno de pânico."
    ],
    "correctAnswer": 3,
    "explanation": "Humor triste na maior parte do dia, perda de interesse (anedonia), insônia, fadiga e dificuldade de concentração por 2 meses: cinco ou mais sintomas por mais de 2 semanas preenchem critérios de episódio depressivo maior, mesmo com desencadeante (fim de relacionamento).",
    "commentary": "Distimia (A): exige pelo menos 2 anos de humor deprimido.\n\nTranstorno de estresse agudo (B): segue exposição a evento traumático (ameaça de morte, violência) e dura até 1 mês.\n\nLuto patológico (C): refere-se à morte de pessoa próxima, não ao fim de relacionamento.\n\nTranstorno de pânico (E): crises recorrentes e inesperadas de ansiedade intensa, quadro diferente do descrito.",
    "reference": "DSM-5-TR / CANMAT Guidelines for Major Depressive Disorder (2023)",
    "tags": [
      "psiquiatria",
      "depressão",
      "episódio depressivo maior"
    ]
  },
  {
    "id": "hnmd2025-21",
    "topography": "3.1",
    "topic": "Hemorragia digestiva baixa",
    "module": "Cirurgia",
    "text": "O divertículo de Meckel é a anomalia congênita mais encontrada no intestino delgado. Sobre ele, é correto afirmar que:",
    "options": [
      "(A) é encontrado na borda mesentérica do íleo, de 45 a 60 cm proximal à válvula ileocecal.",
      "(B) o tecido heterotópico mais comum encontrado dentro do divertículo é o gástrico.",
      "(C) o tratamento de um divertículo de Meckel sintomático pode ser conservador.",
      "(D) a apresentação clínica mais comum é o quadro de obstrução intestinal.",
      "(E) o diagnóstico pode ser feito por Endoscopia Digestiva Alta (EDA)."
    ],
    "correctAnswer": 1,
    "explanation": "O divertículo de Meckel resulta da persistência do ducto onfalomesentérico. A mucosa heterotópica mais comum é a gástrica, responsável pelo sangramento (úlcera na mucosa ileal adjacente) e pela captação na cintilografia com tecnécio-99m.\n\nRegra dos 2: 2% da população, a 2 pés (≈ 60 cm) da válvula ileocecal, 2 polegadas de comprimento, sintomas antes dos 2 anos.",
    "commentary": "Borda mesentérica (A): fica na borda antimesentérica do íleo.\n\nTratamento conservador do sintomático (C): o divertículo sintomático é tratado com ressecção cirúrgica.\n\nObstrução como apresentação mais comum (D): em crianças, a apresentação mais comum é o sangramento digestivo baixo indolor; obstrução e diverticulite são menos frequentes.\n\nDiagnóstico por EDA (E): o íleo distal não é alcançado pela endoscopia alta; o exame de escolha é a cintilografia com tecnécio-99m.",
    "reference": "Sabiston — Tratado de Cirurgia / Schwartz — Princípios de Cirurgia",
    "tags": [
      "cirurgia geral",
      "intestino delgado",
      "divertículo de Meckel",
      "hemorragia digestiva baixa"
    ]
  },
  {
    "id": "hnmd2025-22",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Os tumores estromais gastrointestinais (GIST) são os tumores sarcomatosos mais comuns do trato gastrointestinal. A respeito do GIST gástrico, assinale a opção INCORRETA.",
    "options": [
      "(A) Muito frequentemente estão associados a síndromes familiares.",
      "(B) A aspiração com agulha fina guiada por Ultrassom Endoscópico (EUS) tem melhor sensibilidade diagnóstica que a biópsia convencional por Endoscopia Digestiva Alta (EDA).",
      "(C) O princípio do tratamento é a ressecção cirúrgica completa.",
      "(D) A ressecção anatômica de acordo com as cadeias linfonodais não é necessária.",
      "(E) Tomografia computadorizada de abdome e pelve com contraste venoso é o método utilizado para avaliar doença metastática."
    ],
    "correctAnswer": 0,
    "explanation": "O GIST é, na grande maioria, esporádico. Síndromes familiares (mutação germinativa de KIT, neurofibromatose tipo 1, tríade de Carney, síndrome de Carney-Stratakis) respondem por uma pequena minoria dos casos, de modo que a afirmativa A é a incorreta.",
    "commentary": "PAAF guiada por ecoendoscopia (B): é correta; como o GIST é submucoso, a biópsia endoscópica convencional costuma ser negativa.\n\nRessecção completa (C): é correta; a cirurgia com margens livres e cápsula íntegra é o tratamento principal da doença localizada.\n\nSem linfadenectomia anatômica (D): é correta; o GIST raramente dá metástases linfonodais.\n\nTC de abdome e pelve com contraste (E): é correta; é o exame de estadiamento, pois as metástases vão sobretudo para fígado e peritônio.",
    "reference": "NCCN Guidelines — Gastrointestinal Stromal Tumors / ESMO Clinical Practice Guidelines GIST (2022)",
    "tags": [
      "cirurgia oncológica",
      "tumor estromal gastrointestinal",
      "GIST",
      "estômago"
    ]
  },
  {
    "id": "hnmd2025-23",
    "topography": "13",
    "topic": "TEPT",
    "module": "Clínica Médica",
    "text": "Um paciente com 45 anos de idade vivenciou desastre natural há 4 meses, no qual sua cidade sofreu uma grande enchente devido às chuvas torrenciais, sendo ele o único sobrevivente de sua família. Após o incidente, iniciou sintomas de humor triste, sentindo medo todos os dias, além de sonhar com o desastre todas as noites e apresentar sono agitado. Relata não conseguir se recordar do momento no qual foi resgatado e evita falar do que se lembra, apresentando, por vezes, surtos de raiva quando o examinador insiste. Sobre o caso clínico, é correto afirmar que o:",
    "options": [
      "(A) uso de benzodiazepínicos logo após o evento é imprescindível.",
      "(B) diagnóstico mais provável é transtorno de estresse pós-traumático.",
      "(C) diagnóstico mais provável é transtorno de estresse agudo.",
      "(D) diagnóstico mais provável é transtorno de adaptação.",
      "(E) uso de Inibidores seletivos da recaptação de serotonina não é indicado."
    ],
    "correctAnswer": 1,
    "explanation": "Após evento traumático grave (único sobrevivente da família numa enchente), há 4 meses: revivescência (pesadelos), evitação, amnésia de parte do evento, humor negativo, medo e irritabilidade (surtos de raiva). Sintomas por mais de 1 mês caracterizam transtorno de estresse pós-traumático.",
    "commentary": "Benzodiazepínicos imprescindíveis (A): não são recomendados no TEPT e podem até piorar a evolução quando usados logo após o trauma.\n\nTranstorno de estresse agudo (C): ocorre entre 3 dias e 1 mês após o trauma; aqui já são 4 meses.\n\nTranstorno de adaptação (D): segue estressores comuns e não tem revivescência e evitação típicas.\n\nISRS não indicados (E): os ISRS (sertralina, paroxetina) são a primeira linha farmacológica do TEPT, junto com a psicoterapia focada no trauma.",
    "reference": "DSM-5-TR / APA Clinical Practice Guideline for the Treatment of PTSD (2017)",
    "tags": [
      "psiquiatria",
      "transtorno de estresse pós-traumático",
      "ansiedade"
    ]
  },
  {
    "id": "hnmd2025-24",
    "topography": "7.2",
    "module": "Pediatria",
    "text": "O medicamento de escolha no tratamento de pediculose em um pré-escolar com 2 anos de idade, previamente saudável, é:",
    "options": [
      "(A) peróxido de benzoila.",
      "(B) albendazol.",
      "(C) tiabendazol.",
      "(D) nitazoxamida.",
      "(E) permetrina."
    ],
    "correctAnswer": 4,
    "explanation": "O tratamento de escolha da pediculose do couro cabeludo é a permetrina 1% em loção ou xampu, aplicada e repetida em 7 a 10 dias, associada à remoção mecânica das lêndeas com pente fino. É segura a partir dos 2 meses de idade.",
    "commentary": "Peróxido de benzoíla (A): é usado no tratamento da acne.\n\nAlbendazol (B): anti-helmíntico para parasitoses intestinais.\n\nTiabendazol (C): usado em estrongiloidíase e larva migrans, não em pediculose.\n\nNitazoxanida (D): antiparasitário para giardíase e criptosporidiose.",
    "reference": "SBP — Tratado de Pediatria / AAP Clinical Report: Head Lice (2022)",
    "tags": [
      "dermatologia pediátrica",
      "pediculose",
      "permetrina"
    ]
  },
  {
    "id": "hnmd2025-25",
    "topography": "16",
    "topic": "Trauma torácico",
    "module": "Cirurgia",
    "text": "Um paciente deu entrada na sala de trauma, vítima de acidente auto versus anteparo, com quadro de dispnéia importante além da perna esquerda com fratura exposta. Sinais vitais: pressão arterial (PA) 80x50 mmHg, frequência cardíaca (FC) 110 bpm, saturação de O₂ 90%. No exame físico, foi identificado murmúrio pulmonar abolido em hemitórax direito, desvio de traqueia observada na fúrcula esternal e hipertimpanismo torácico à direita, abdome sem alterações e perna esquerda com exposição óssea e sangramento em babação. A conduta imediata que deve ser tomada é realizar:",
    "options": [
      "(A) curativo compressivo no ferimento da perna, pois se trata de um choque hipovolêmico.",
      "(B) toda sequência do atendimento do Treinamento Suporte Avançado de Vida (ATLS), para depois corrigir os danos.",
      "(C) exame radiológico para confirmação de um pneumotórax hipertensivo.",
      "(D) descompressão imediata com agulha de grosso calibre ou toracostomia, pois trata-se de um pneumotórax hipertensivo.",
      "(E) curativo de 3 pontas para evitar que o pneumotórax aumente."
    ],
    "correctAnswer": 3,
    "explanation": "Hipotensão, taquicardia, hipoxemia, murmúrio abolido, hipertimpanismo e desvio de traqueia à direita: pneumotórax hipertensivo, cujo diagnóstico é clínico.\n\nA conduta é a descompressão imediata (punção com agulha de grosso calibre no 4º–5º espaço intercostal na linha axilar média ou toracostomia digital), seguida de drenagem torácica.",
    "commentary": "Curativo compressivo por choque hipovolêmico (A): o sangramento da perna é em babação e não explica o quadro; a causa do choque é obstrutiva.\n\nCompletar todo o ATLS antes de corrigir (B): no ATLS, lesões com risco iminente de morte são tratadas assim que identificadas no exame primário.\n\nRadiografia para confirmar (C): o diagnóstico é clínico; esperar a imagem atrasa a descompressão.\n\nCurativo de 3 pontas (E): é a conduta no pneumotórax aberto, não no hipertensivo.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª ed. (American College of Surgeons)",
    "tags": [
      "trauma",
      "trauma torácico",
      "pneumotórax hipertensivo",
      "ATLS"
    ]
  },
  {
    "id": "hnmd2025-26",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "O câncer de mama é responsável por aproximadamente 30% de todos os novos cânceres em mulheres, perdendo somente para o câncer de pulmão como a principal causa de morte por câncer entre as mulheres. Assinale a afirmação correta em relação aos tipos histológicos e prognóstico do câncer de mama.",
    "options": [
      "(A) O número de linfonodos positivos envolvidos e a presença de invasão extracapsular são importantes indicadores de bom prognóstico.",
      "(B) O carcinoma medular parece ter um crescimento mais rápido e mais agressivo do que outras formas de carcinoma.",
      "(C) Pacientes com tumores bem diferenciados tendem a ter resultados mais desfavoráveis do que aqueles com tumores pouco diferenciados.",
      "(D) O carcinoma tubular frequentemente metastatiza para os linfonodos axilares e tende a ter um prognóstico pior do que o carcinoma ductal infiltrante.",
      "(E) O carcinoma lobular infiltrante com frequência é bilateral ou multicêntrico e tem características clínicas mais favoráveis (grau inferior, positividade para receptores de estrogênio)."
    ],
    "correctAnswer": 4,
    "explanation": "O carcinoma lobular invasivo tende a ser multicêntrico e bilateral com mais frequência que o ductal, e costuma ser de baixo grau e positivo para receptores hormonais, características de comportamento biológico mais favorável.",
    "commentary": "Linfonodos positivos e invasão extracapsular como bom prognóstico (A): são indicadores de pior prognóstico.\n\nCarcinoma medular agressivo (B): apesar de alto grau histológico, o medular clássico tem prognóstico relativamente favorável.\n\nTumores bem diferenciados com pior evolução (C): é o contrário; tumores pouco diferenciados têm pior prognóstico.\n\nCarcinoma tubular com metástase axilar frequente (D): o tubular é bem diferenciado, raramente acomete linfonodos e tem excelente prognóstico.",
    "reference": "Febrasgo — Tratado de Ginecologia / NCCN Guidelines Breast Cancer",
    "tags": [
      "mastologia",
      "câncer de mama",
      "tipos histológicos",
      "prognóstico"
    ]
  },
  {
    "id": "hnmd2025-27",
    "topography": "13",
    "topic": "Transtornos de ansiedade",
    "module": "Clínica Médica",
    "text": "Sobre a agorafobia, é correto afirmar que:",
    "options": [
      "(A) caracteriza-se como medo irracional de permanecer no meio de multidões.",
      "(B) caracteriza-se como medo irracional de permanecer em locais onde possa se sentir preso ou incapaz de sair.",
      "(C) caracteriza-se como medo irracional de permanecer em locais fechados.",
      "(D) geralmente acontece associada a Transtorno Obsessivo Compulsivo.",
      "(E) geralmente acontece associada a Transtorno de Ansiedade generalizada."
    ],
    "correctAnswer": 1,
    "explanation": "Agorafobia é o medo ou ansiedade intensa de situações das quais seria difícil escapar ou obter ajuda em caso de sintomas de pânico (transporte público, espaços abertos ou fechados, multidões, sair de casa sozinho), levando à evitação dessas situações.",
    "commentary": "Medo de multidões (A): é apenas uma das situações possíveis, não a definição.\n\nMedo de locais fechados (C): descreve a claustrofobia, uma fobia específica.\n\nAssociação com TOC (D): a associação mais característica é com transtorno de pânico.\n\nAssociação com TAG (E): também não é a associação típica; o pânico é o mais associado.",
    "reference": "DSM-5-TR",
    "tags": [
      "psiquiatria",
      "agorafobia",
      "transtornos de ansiedade"
    ]
  },
  {
    "id": "hnmd2025-28",
    "topography": "13",
    "topic": "Transtornos de ansiedade",
    "module": "Clínica Médica",
    "text": "Assinale a alternativa que apresenta a enfermidade psiquiátrica mais prevalente na comunidade geral.",
    "options": [
      "(A) Esquizofrenia.",
      "(B) Transtornos do humor.",
      "(C) Transtornos dissociativos.",
      "(D) Transtornos alimentares.",
      "(E) Transtornos de ansiedade."
    ],
    "correctAnswer": 4,
    "explanation": "Nos estudos populacionais (incluindo o São Paulo Megacity e a OMS), os transtornos de ansiedade são o grupo de transtornos mentais mais prevalente na comunidade geral, seguidos pelos transtornos do humor.",
    "commentary": "Esquizofrenia (A): prevalência de cerca de 1%.\n\nTranstornos do humor (B): são muito frequentes, mas menos que os de ansiedade.\n\nTranstornos dissociativos (C): são raros.\n\nTranstornos alimentares (D): têm prevalência baixa na população geral.",
    "reference": "Andrade LH et al. Mental disorders in megacities: São Paulo Megacity Mental Health Survey. PLoS One 2012 / OMS — World Mental Health Report (2022)",
    "tags": [
      "psiquiatria",
      "epidemiologia psiquiátrica",
      "transtornos de ansiedade"
    ]
  },
  {
    "id": "hnmd2025-29",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente com 16 anos de idade é levada por sua mãe em uma consulta de primeira vez com ginecologista. Ambas relatam muita preocupação pois a adolescente ainda não menstruou. A paciente nega relações sexuais e dor pélvica. Ao exame físico, apresenta estatura normal e desenvolvimento de caracteres sexuais secundários normais para a idade. Dentre os exames complementares, foi solicitado cariótipo, que se confirmou 46XX. Dentre as opções abaixo, qual a causa mais provável da amenorreia primária dessa paciente?",
    "options": [
      "(A) Síndrome de Mayer-Rokitansky-Kuster-Hauser.",
      "(B) Síndrome de Kalmann.",
      "(C) Insensibilidade congênita completa aos androgênios.",
      "(D) Síndrome de Turner.",
      "(E) Disgenesia gonadal pura."
    ],
    "correctAnswer": 0,
    "explanation": "Amenorreia primária com caracteres sexuais secundários normais (ovários funcionantes), estatura normal e cariótipo 46,XX aponta para causa anatômica: a agenesia mülleriana (síndrome de Mayer-Rokitansky-Küster-Hauser), com ausência de útero e dos dois terços superiores da vagina.",
    "commentary": "Síndrome de Kallmann (B): hipogonadismo hipogonadotrófico com anosmia; não há desenvolvimento puberal normal.\n\nInsensibilidade completa aos androgênios (C): tem mamas, mas cariótipo 46,XY e pelos pubianos escassos.\n\nSíndrome de Turner (D): cariótipo 45,X, baixa estatura e ausência de desenvolvimento puberal.\n\nDisgenesia gonadal pura (E): gônadas em fita, sem produção de estrogênio, logo sem caracteres sexuais secundários.",
    "reference": "Febrasgo — Tratado de Ginecologia / ASRM Practice Committee: Current evaluation of amenorrhea",
    "tags": [
      "ginecologia",
      "amenorreia primária",
      "síndrome de Mayer-Rokitansky-Küster-Hauser"
    ]
  },
  {
    "id": "hnmd2025-30",
    "topography": "5.1",
    "topic": "Sangramento uterino anormal",
    "module": "Ginecologia e Obstetrícia",
    "text": "O sangramento pós-menopausa é definido como qualquer sangramento uterino após confirmado o cessamento dos fluxos menstruais por um período de 12 meses consecutivos. Qual é a causa mais comum de sangramento pós-menopausa?",
    "options": [
      "(A) Terapia de reposição hormonal com estrogênios.",
      "(B) Pólipos endometriais.",
      "(C) Câncer de endométrio.",
      "(D) Hiperplasia do endométrio.",
      "(E) Atrofia do endométrio."
    ],
    "correctAnswer": 4,
    "explanation": "A atrofia endometrial é a causa mais comum de sangramento pós-menopausa (cerca de 60–80% dos casos). Ainda assim, todo sangramento pós-menopausa deve ser investigado (ultrassonografia transvaginal e, se necessário, biópsia) para excluir câncer de endométrio.",
    "commentary": "Terapia hormonal (A): é causa frequente, mas menos que a atrofia.\n\nPólipos endometriais (B): causa importante, mas menos comum que a atrofia.\n\nCâncer de endométrio (C): responde por cerca de 10% dos casos; é a causa que mais preocupa, não a mais comum.\n\nHiperplasia endometrial (D): menos frequente que a atrofia.",
    "reference": "Febrasgo — Sangramento uterino pós-menopausa / ACOG Committee Opinion 734",
    "tags": [
      "ginecologia",
      "sangramento pós-menopausa",
      "atrofia endometrial",
      "câncer de endométrio"
    ]
  },
  {
    "id": "hnmd2025-31",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Sobre as hérnias inguinais, é correto afirmar que:",
    "options": [
      "(A) as hérnias indiretas ocorrem no triângulo de Hesselbach.",
      "(B) o ramo femoral do nervo genitofemoral inerva o músculo cremaster.",
      "(C) as fibras do músculo cremastérico se originam do músculo oblíquo externo.",
      "(D) os vasos epigástricos superiores servem de referencial para se definirem os tipos de hérnia inguinal.",
      "(E) os vasos epigástricos inferiores são ramos dos vasos ilíacos externos."
    ],
    "correctAnswer": 4,
    "explanation": "Os vasos epigástricos inferiores são ramos da artéria e da veia ilíacas externas e delimitam lateralmente o triângulo de Hesselbach, servindo de referência para distinguir hérnias diretas (mediais) de indiretas (laterais).",
    "commentary": "Indiretas no triângulo de Hesselbach (A): as indiretas passam pelo anel inguinal profundo, lateralmente aos vasos epigástricos; no triângulo surgem as diretas.\n\nRamo femoral inerva o cremaster (B): o cremaster é inervado pelo ramo genital do nervo genitofemoral.\n\nCremaster originado do oblíquo externo (C): suas fibras derivam do músculo oblíquo interno.\n\nVasos epigástricos superiores como referência (D): a referência são os vasos epigástricos inferiores.",
    "reference": "Sabiston — Tratado de Cirurgia / HerniaSurge — International guidelines for groin hernia management (2018)",
    "tags": [
      "cirurgia geral",
      "hérnia inguinal",
      "anatomia cirúrgica"
    ]
  },
  {
    "id": "hnmd2025-32",
    "topography": "11",
    "topic": "Cardiopatias congênitas",
    "module": "Pediatria",
    "text": "O teste da oximetria (ou teste do coraçãozinho) é um exame de triagem neonatal realizado dentro das maternidades. Sobre esse teste, é correto afirmar que:",
    "options": [
      "(A) deve ser realizado ao nascer, na sala de parto.",
      "(B) o sensor deve ser colocado na mão esquerda e no membro inferior direito.",
      "(C) quando o teste for alterado, deve-se aguardar 24 horas para repeti-lo.",
      "(D) medidas da saturação de oxigênio menores que 95%, ou diferença de 3% ou mais entre as medidas do membro superior direito e membro inferior, são consideradas como resultado anormal.",
      "(E) caso o teste tenha resultado alterado em duas aferições, o melhor exame para investigação é o eletrocardiograma."
    ],
    "correctAnswer": 3,
    "explanation": "O teste do coraçãozinho é alterado quando a SpO₂ é menor que 95% em qualquer medida ou quando a diferença entre o membro superior direito e o membro inferior é de 3% ou mais. Nesse caso, repete-se em 1 hora; persistindo, o recém-nascido deve fazer ecocardiograma.",
    "commentary": "Na sala de parto (A): o teste é feito entre 24 e 48 horas de vida, antes da alta.\n\nMão esquerda (B): a medida pré-ductal é feita na mão direita, e a pós-ductal em um dos pés.\n\nRepetir em 24 horas (C): a repetição é feita em 1 hora.\n\nEletrocardiograma (E): o exame indicado após dois testes alterados é o ecocardiograma.",
    "reference": "SBP — Diagnóstico precoce de cardiopatia congênita crítica: oximetria de pulso como ferramenta de triagem neonatal (2022)",
    "tags": [
      "neonatologia",
      "triagem neonatal",
      "teste do coraçãozinho",
      "cardiopatia congênita"
    ]
  },
  {
    "id": "hnmd2025-33",
    "topography": "15",
    "topic": "Imunização",
    "module": "Pediatria",
    "text": "Uma mãe, em aleitamento exclusivo da filha com 2 meses de idade, deseja atualizar seu próprio cartão vacinal. A mãe deverá ser orientada a aguardar a filha atingir os 6 meses de idade ou suspender o aleitamento temporariamente por 10 dias para receber qual das vacinas abaixo?",
    "options": [
      "(A) Tríplice Viral.",
      "(B) Tríplice Bacteriana.",
      "(C) Hepatite B.",
      "(D) Influenza.",
      "(E) Febre amarela."
    ],
    "correctAnswer": 4,
    "explanation": "A vacina contra febre amarela é contraindicada para nutrizes de lactentes menores de 6 meses, pelo risco de transmissão do vírus vacinal pelo leite (há casos de doença neurológica associada no lactente). Se a vacinação for inevitável, o aleitamento deve ser suspenso por 10 dias.",
    "commentary": "Tríplice viral (A): pode ser aplicada em lactantes.\n\nTríplice bacteriana (B): vacina inativada, segura na lactação.\n\nHepatite B (C): vacina inativada, segura na lactação.\n\nInfluenza (D): vacina inativada, recomendada inclusive para puérperas.",
    "reference": "Ministério da Saúde — Manual dos Centros de Referência para Imunobiológicos Especiais (2023) / Calendário Nacional de Vacinação",
    "tags": [
      "imunização",
      "febre amarela",
      "aleitamento materno",
      "vacinas"
    ]
  },
  {
    "id": "hnmd2025-34",
    "topography": "5.2",
    "module": "Ginecologia e Obstetrícia",
    "text": "Assinale a opção que apresenta a uma das causas de sangramento vaginal no terceiro trimestre de gestação, que está associada à inserção velamentosa do cordão umbilical ou a uma placenta suscenturiada/bilobulada, e cujo sangramento de apenas 100 ml pode ser suficiente para determinar choque e morte do feto.",
    "options": [
      "(A) Placenta Acreta.",
      "(B) Descolamento prematuro da placenta.",
      "(C) Vasa prévia.",
      "(D) Placenta prévia.",
      "(E) Pólipo endocervical."
    ],
    "correctAnswer": 2,
    "explanation": "Na vasa prévia, vasos fetais desprotegidos (sem geleia de Wharton) cruzam as membranas sobre o orifício interno do colo, geralmente por inserção velamentosa do cordão ou placenta bilobada/sucenturiada. A ruptura das membranas pode romper esses vasos e o sangue perdido é fetal: perdas pequenas (≈ 100 mL) causam choque e óbito fetal.",
    "commentary": "Placenta acreta (A): é invasão anormal do miométrio, que sangra principalmente no parto e no pós-parto.\n\nDescolamento prematuro (B): sangramento materno com dor e hipertonia, ligado a hipertensão e trauma.\n\nPlacenta prévia (D): sangramento indolor de origem materna, sem relação com inserção velamentosa.\n\nPólipo endocervical (E): sangramento leve e materno, sem risco fetal.",
    "reference": "Febrasgo — Hemorragias da segunda metade da gestação / SMFM Consult Series #37: Vasa previa",
    "tags": [
      "obstetrícia",
      "hemorragia do terceiro trimestre",
      "vasa prévia"
    ]
  },
  {
    "id": "hnmd2025-35",
    "topography": "5.1",
    "topic": "Doença inflamatória pélvica",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente com 25 anos de idade dá entrada em unidade de urgência queixando-se de dor abdominal baixa, corrimento amarelado com odor desagradável e febre não aferida de início há 5 dias. Ao exame físico, paciente com temperatura axilar 38,2 °C, frequência cardíaca 102 bpm, pressão arterial 114 x 75 mmHg, frequência respiratória 19 irpm, saturação de oxigênio 98%, abdome plano, peristáltico, timpânico, doloroso principalmente em andar inferior e descompressão dolorosa. Ao toque vaginal, presença de dor à mobilização do colo uterino e palpação bimanual de anexos, além da ausência de massas palpáveis em cavidade pélvica. Diante da hipótese diagnóstica provável, qual é o tratamento mais indicado para essa paciente?",
    "options": [
      "(A) Tratamento ambulatorial com ceftriaxona 250 mg, via intramuscular, associada à azitromicina 1 g, via oral, ambas em dose única.",
      "(B) Internação hospitalar com administração de cefoxitina 2 g, via endovenosa, a cada 6 horas, associada à doxiciclina 100 mg, via oral, a cada 12 horas.",
      "(C) Tratamento ambulatorial com ceftriaxona 250 mg, via intramuscular, em dose única, associada à doxiciclina 100 mg, via oral, 2 vezes ao dia, por 14 dias.",
      "(D) Prescrição de sintomáticos, analgésicos e antitérmicos, e orientação de retorno em 48 horas para reavaliação do quadro.",
      "(E) Internação hospitalar para realização de esquema antibiótico endovenoso e drenagem cirúrgica imediata."
    ],
    "correctAnswer": 1,
    "explanation": "Dor pélvica, corrimento, febre, dor à mobilização do colo e dos anexos: doença inflamatória pélvica. A presença de febre com sinais de irritação peritoneal (descompressão dolorosa) é critério de internação.\n\nEsquema hospitalar recomendado: cefoxitina 2 g IV a cada 6 horas + doxiciclina 100 mg VO a cada 12 horas, por 14 dias.",
    "commentary": "Ceftriaxona e azitromicina em dose única (A): é tratamento de cervicite, insuficiente para DIP.\n\nEsquema ambulatorial com ceftriaxona e doxiciclina (C): é adequado para DIP leve, mas a peritonite indica internação; o esquema ambulatorial também incluiria metronidazol.\n\nSintomáticos (D): a DIP exige antibiótico imediato para evitar infertilidade, abscesso e dor crônica.\n\nDrenagem cirúrgica imediata (E): sem massa anexial palpável não há abscesso a drenar.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022) / CDC STI Treatment Guidelines (2021)",
    "tags": [
      "ginecologia",
      "doença inflamatória pélvica",
      "IST"
    ]
  },
  {
    "id": "hnmd2025-36",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "A avaliação de uma queixa relacionada com as mamas inclui anamnese e exame físico completos, frequentemente acompanhados de exames complementares de imagem e, em alguns casos, biópsia e exame de anatomia patológica. Assinale a alternativa correta em relação às doenças da mama.",
    "options": [
      "(A) Os tumores filoides são os tumores benignos mais comuns da mama e raramente são bilaterais.",
      "(B) O fibroadenoma está associado ao aumento do risco de câncer de mama.",
      "(C) A inversão adquirida da papila mamária não constitui uma indicação para investigação cuidadosa das mamas com exames de imagem.",
      "(D) A doença de Mondor consiste em tromboflebite da veia axilar, que se manifesta como dor e eritema da mama e necessita de tratamento imediato com anticoagulação.",
      "(E) Descarga papilar unilateral sanguinolenta crônica constitui uma indicação para ressecção dos ductos acometidos."
    ],
    "correctAnswer": 4,
    "explanation": "Descarga papilar espontânea, unilateral, uniductal e sanguinolenta (ou em água de rocha) persistente é descarga suspeita e deve ser investigada com imagem; quando persiste, indica-se a ressecção do ducto acometido para estudo histológico (o papiloma intraductal é a causa mais comum).",
    "commentary": "Tumor filoide como benigno mais comum (A): o tumor benigno mais comum da mama é o fibroadenoma.\n\nFibroadenoma aumenta o risco de câncer (B): o fibroadenoma simples não aumenta de forma relevante o risco.\n\nInversão adquirida da papila sem investigação (C): a retração recente da papila é sinal de alerta para carcinoma e deve ser investigada.\n\nDoença de Mondor com anticoagulação (D): é tromboflebite superficial (veia toracoepigástrica), autolimitada, tratada com analgésicos e calor local.",
    "reference": "Febrasgo — Tratado de Ginecologia / Bland & Copeland — The Breast",
    "tags": [
      "mastologia",
      "descarga papilar",
      "doenças benignas da mama"
    ]
  },
  {
    "id": "hnmd2025-37",
    "topography": "9",
    "topic": "Anemia falciforme",
    "module": "Pediatria",
    "text": "Qual dos exames abaixo confirma o diagnóstico de síndrome falciforme?",
    "options": [
      "(A) Hemograma completo.",
      "(B) Tomografia computadorizada de abdome.",
      "(C) Coagulograma.",
      "(D) Eletroforese da hemoglobina.",
      "(E) Biópsia de medula."
    ],
    "correctAnswer": 3,
    "explanation": "O diagnóstico de doença falciforme é confirmado pela identificação da hemoglobina S (e de outras variantes) por eletroforese de hemoglobina, focalização isoelétrica ou HPLC — os mesmos métodos usados no teste do pezinho.",
    "commentary": "Hemograma (A): mostra anemia hemolítica e às vezes drepanócitos, mas não confirma o diagnóstico.\n\nTomografia de abdome (B): pode mostrar complicações (infarto esplênico, colelitíase), mas não faz o diagnóstico.\n\nCoagulograma (C): não tem relação com o diagnóstico.\n\nBiópsia de medula (E): não é indicada.",
    "reference": "Ministério da Saúde — Doença falciforme: diretrizes básicas da linha de cuidado (2015)",
    "tags": [
      "hematologia",
      "doença falciforme",
      "eletroforese de hemoglobina"
    ]
  },
  {
    "id": "hnmd2025-38",
    "topography": "13",
    "topic": "Transtorno bipolar",
    "module": "Clínica Médica",
    "text": "Um paciente com 25 anos de idade iniciou sintomas, há 10 dias, de sensação de grandiosidade e humor eufórico. Refere estar dormindo cerca de 3 horas por noite e não se sente cansado. Apresentou aumento da libido e relatou que chegou a ter 10 relações sexuais em um dia, com parceiras diferentes. Sobre o tratamento farmacológico da afecção em questão, é correto afirmar que a medicação mais indicada é:",
    "options": [
      "(A) carbonato de Lítio.",
      "(B) sertralina.",
      "(C) olanzapina.",
      "(D) carbamazepina.",
      "(E) fluoxetina."
    ],
    "correctAnswer": 0,
    "explanation": "Euforia, grandiosidade, redução da necessidade de sono e hipersexualidade há 10 dias: episódio maníaco (transtorno bipolar tipo I). Na mania aguda sem características especiais, o carbonato de lítio é tratamento de primeira linha, eficaz também na manutenção e na prevenção do suicídio.",
    "commentary": "Sertralina (B): antidepressivo, pode agravar a mania; não deve ser usado em monoterapia no bipolar.\n\nOlanzapina (C): antipsicótico de primeira linha na mania, mas a banca considerou o lítio a opção mais indicada.\n\nCarbamazepina (D): opção de segunda linha.\n\nFluoxetina (E): antidepressivo, com risco de virada maníaca.",
    "reference": "CANMAT/ISBD Guidelines for the Management of Bipolar Disorder (2018)",
    "tags": [
      "psiquiatria",
      "transtorno afetivo bipolar",
      "mania",
      "lítio"
    ]
  },
  {
    "id": "hnmd2025-39",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "O princípio do Sistema Único de Saúde que possibilita o atendimento a povoados indígenas isolados na região norte do Brasil é:",
    "options": [
      "(A) equidade.",
      "(B) controle social.",
      "(C) universalidade.",
      "(D) integralidade.",
      "(E) hierarquização."
    ],
    "correctAnswer": 2,
    "explanation": "Para a banca, o princípio em jogo é a universalidade: saúde é direito de todos e dever do Estado (Constituição de 1988 e Lei 8.080/1990), o que obriga o SUS a chegar a qualquer cidadão, independentemente de onde viva ou de sua etnia, inclusive a povos indígenas em áreas isoladas.",
    "commentary": "Equidade (A): é tratar desigualmente os desiguais, ofertando mais a quem mais precisa; também se aplica ao caso, por isso a questão é discutível, mas a banca entendeu que o que garante o acesso de todos é a universalidade.\n\nControle social (B): é a participação da comunidade na gestão, por conselhos e conferências.\n\nIntegralidade (D): é o cuidado completo, articulando promoção, prevenção, tratamento e reabilitação.\n\nHierarquização (E): é a organização dos serviços em níveis de complexidade, com referência e contrarreferência.",
    "reference": "Constituição Federal de 1988, art. 196 / Lei nº 8.080/1990 / Lei nº 9.836/1999 (Subsistema de Atenção à Saúde Indígena)",
    "tags": [
      "SUS",
      "princípios do SUS",
      "universalidade",
      "saúde indígena"
    ],
    "alert": "Gabarito discutível: ações dirigidas a um grupo vulnerável, como povos indígenas isolados, costumam ser citadas como exemplo de equidade (alternativa A). A banca deu C (universalidade). Neste simulado, a alternativa A também é aceita como correta.",
    "alsoAccepted": [
      0
    ]
  },
  {
    "id": "hnmd2025-40",
    "topography": "1.1",
    "module": "Clínica Médica",
    "text": "Qual dos itens abaixo NÃO é um critério para diagnóstico de morte encefálica?",
    "options": [
      "(A) Irresponsividade de todos os estímulos.",
      "(B) Apneia total.",
      "(C) Perda dos reflexos aquileu e patelar.",
      "(D) Ausência de reflexos corneanos.",
      "(E) Perda dos reflexos oculovestibulares."
    ],
    "correctAnswer": 2,
    "explanation": "A morte encefálica exige coma não perceptivo, ausência de reflexos de tronco (fotomotor, corneopalpebral, oculocefálico, vestibulocalórico e de tosse) e apneia.\n\nOs reflexos tendinosos profundos (aquileu, patelar) são medulares e podem estar presentes na morte encefálica, por isso sua perda não é critério.",
    "commentary": "Irresponsividade (A): o coma aperceptivo é critério.\n\nApneia (B): o teste de apneia é obrigatório.\n\nAusência de reflexo corneano (D): é reflexo de tronco, critério.\n\nAusência de reflexo oculovestibular (E): também é reflexo de tronco, critério.",
    "reference": "Resolução CFM nº 2.173/2017 — critérios para diagnóstico de morte encefálica",
    "tags": [
      "neurologia",
      "morte encefálica",
      "medicina intensiva"
    ]
  },
  {
    "id": "hnmd2025-41",
    "topography": "15",
    "topic": "Ética médica",
    "module": "Clínica Médica",
    "text": "Quando uma doença põe a vida do paciente em risco, a comunicação empática é de suma importância. Um procedimento estruturado em sete etapas pode ser usado para transmitir notícias difíceis (Escala SPIKES). Qual das etapas abaixo NÃO faz parte desse procedimento?",
    "options": [
      "(A) Empatia.",
      "(B) Preparação.",
      "(C) Conhecimento sobre o problema.",
      "(D) Cogitação.",
      "(E) Ambiente adequado."
    ],
    "correctAnswer": 3,
    "explanation": "O protocolo SPIKES tem seis etapas: S (setting — preparar o ambiente), P (perception — avaliar a percepção do paciente), I (invitation — convite para a informação), K (knowledge — transmitir o conhecimento), E (emotions — responder às emoções com empatia) e S (strategy and summary — estratégia e resumo). \"Cogitação\" não faz parte do protocolo.",
    "commentary": "Empatia (A): corresponde ao E (emoções).\n\nPreparação (B): corresponde ao S inicial.\n\nConhecimento (C): corresponde ao K.\n\nAmbiente adequado (E): também é o S inicial (setting).",
    "reference": "Baile WF et al. SPIKES — a six-step protocol for delivering bad news. Oncologist 2000",
    "tags": [
      "comunicação de más notícias",
      "SPIKES",
      "relação médico-paciente"
    ]
  },
  {
    "id": "hnmd2025-42",
    "topography": "13",
    "topic": "Esquizofrenia",
    "module": "Clínica Médica",
    "text": "Uma paciente com 48 anos de idade, diagnosticada com esquizofrenia há 20 anos, faz uso de haloperidol 15 mg/dia desde o diagnóstico. Há cerca de 1 ano, iniciou movimentos repetitivos involuntários em lábios, língua e membros superiores. Sobre esse caso clínico, é correto afirmar que provavelmente trata-se de:",
    "options": [
      "(A) acatisia.",
      "(B) distonia aguda.",
      "(C) Síndrome Neuroléptica Maligna.",
      "(D) discinesia tardia.",
      "(E) necessário aumento da dose do Haloperidol."
    ],
    "correctAnswer": 3,
    "explanation": "Movimentos involuntários, repetitivos e estereotipados de boca, língua e membros após anos de uso de antipsicótico típico (haloperidol): discinesia tardia. A conduta é reduzir ou trocar o antipsicótico (clozapina, quetiapina) e considerar inibidores do VMAT2.",
    "commentary": "Acatisia (A): é inquietação motora com necessidade subjetiva de se mexer.\n\nDistonia aguda (B): contrações musculares sustentadas nos primeiros dias de uso.\n\nSíndrome neuroléptica maligna (C): febre, rigidez, alteração da consciência e instabilidade autonômica.\n\nAumentar o haloperidol (E): mascara temporariamente os movimentos, mas piora a discinesia a longo prazo.",
    "reference": "APA Practice Guideline for the Treatment of Patients With Schizophrenia (2020)",
    "tags": [
      "psiquiatria",
      "discinesia tardia",
      "antipsicóticos",
      "efeitos extrapiramidais"
    ]
  },
  {
    "id": "hnmd2025-43",
    "topography": "16",
    "topic": "Trauma abdominal",
    "module": "Cirurgia",
    "text": "Um paciente, vítima de atropelamento, deu entrada no pronto-socorro com dor lombar intensa, estável hemodinamicamente, saturação 98%. Realizada tomografia computadorizada de abdome, identificou-se hematoma em retroperitônio, com possível lesão renal. Quanto ao trauma do retroperitônio, é correto afirmar que:",
    "options": [
      "(A) hematomas renais são encontrados na zona 2 do retroperitônio e comumente são autolimitados, não necessitando de intervenção cirúrgica.",
      "(B) na zona 3 do retroperitônio podemos encontrar a aorta abdominal.",
      "(C) lesões retroperitoneais na zona 1 nunca devem ser exploradas.",
      "(D) para explorar um hematoma renal à direita é necessário realizar a manobra de Mattox.",
      "(E) os traumas renais requerem tratamento cirúrgico em sua maioria, pois normalmente não são autolimitados."
    ],
    "correctAnswer": 0,
    "explanation": "O retroperitônio divide-se em zona 1 (central: aorta, cava, raiz do mesentério), zona 2 (lateral: rins e adrenais) e zona 3 (pélvica). Hematomas da zona 2 em trauma contuso, em paciente estável, costumam ser autolimitados e tratados de forma não operatória.",
    "commentary": "Aorta na zona 3 (B): a aorta abdominal fica na zona 1.\n\nZona 1 nunca explorada (C): é o contrário; hematomas da zona 1 devem sempre ser explorados, pelo risco de lesão vascular maior.\n\nManobra de Mattox à direita (D): a Mattox (rotação visceral medial esquerda) expõe estruturas à esquerda; à direita usa-se a manobra de Cattell-Braasch.\n\nTrauma renal em geral cirúrgico (E): a maioria é tratada de forma não operatória.",
    "reference": "ATLS 10ª ed. / Feliciano — Trauma, 9ª ed.",
    "tags": [
      "trauma",
      "trauma abdominal",
      "retroperitônio",
      "trauma renal"
    ]
  },
  {
    "id": "hnmd2025-44",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Historicamente, a notificação compulsória tem sido a principal fonte da vigilância epidemiológica, a partir da qual, na maioria das vezes, se desencadeia o processo informação-decisão-ação. Notificação compulsória é definida como a comunicação da ocorrência de determinada doença ou agravo à saúde:",
    "options": [
      "(A) feita à autoridade sanitária por profissionais de saúde ou qualquer cidadão, para fins de adoção de medidas de intervenção pertinentes.",
      "(B) feita à autoridade sanitária, exclusivamente por profissionais de saúde, para fins de adoção de medidas de intervenção pertinentes.",
      "(C) que resultem em óbito, feita à autoridade sanitária.",
      "(D) de natureza infectocontagiosa, feita à autoridade sanitária.",
      "(E) em situações de catástrofe natural, como forma de mensurar danos."
    ],
    "correctAnswer": 0,
    "explanation": "Notificação compulsória é a comunicação obrigatória à autoridade de saúde da ocorrência de suspeita ou confirmação de doença, agravo ou evento de saúde pública. É obrigatória para médicos e profissionais de saúde, mas pode ser feita por qualquer cidadão, para desencadear as medidas de controle.",
    "commentary": "Exclusivamente por profissionais de saúde (B): qualquer cidadão pode notificar.\n\nSó casos com óbito (C): a notificação inclui casos suspeitos e confirmados, com ou sem óbito.\n\nSó doenças infectocontagiosas (D): a lista inclui violências, acidentes, intoxicações e outros agravos.\n\nSó em catástrofes (E): não se restringe a desastres.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde / Portaria de Consolidação nº 4/2017",
    "tags": [
      "vigilância epidemiológica",
      "notificação compulsória"
    ]
  },
  {
    "id": "hnmd2025-45",
    "topography": "14",
    "topic": "Insuficiência respiratória",
    "module": "Clínica Médica",
    "text": "Qual das opções abaixo NÃO é contraindicação para a ventilação não invasiva?",
    "options": [
      "(A) Parada cardíaca e/ou respiratória.",
      "(B) Baixo risco de broncoaspiração.",
      "(C) Angina instável.",
      "(D) Traumatismo facial.",
      "(E) Hemorragia digestiva grave."
    ],
    "correctAnswer": 1,
    "explanation": "O alto risco de broncoaspiração é contraindicação à ventilação não invasiva; baixo risco, não. As demais alternativas são contraindicações clássicas.",
    "commentary": "Parada cardíaca ou respiratória (A): exige intubação; contraindica a VNI.\n\nAngina instável (C): instabilidade cardiovascular é contraindicação.\n\nTraumatismo facial (D): impede a adaptação da máscara e é contraindicação.\n\nHemorragia digestiva grave (E): aumenta o risco de aspiração e é contraindicação.",
    "reference": "Diretrizes Brasileiras de Ventilação Mecânica (AMIB/SBPT, 2013) / ERS/ATS Guidelines on NIV (2017)",
    "tags": [
      "medicina intensiva",
      "ventilação não invasiva",
      "insuficiência respiratória"
    ]
  },
  {
    "id": "hnmd2025-46",
    "topography": "8",
    "topic": "Cetoacidose diabética",
    "module": "Pediatria",
    "text": "Uma criança com 10 anos de idade é trazida pelos pais ao pronto socorro com queixa de dor abdominal, vômitos e glicemia capilar de 430 mg/dL. Após anamnese, exame físico e exames laboratoriais, recebeu o diagnóstico de cetoacidose diabética. Sobre o diagnóstico, é correto afirmar que:",
    "options": [
      "(A) a complicação mais temida da cetoacidose diabética em crianças e adolescentes é a presença de hipertensão arterial grave na admissão do paciente ao serviço de urgência.",
      "(B) as principais causas de cetoacidose diabética são infecções (virais ou bacterianas), falta de aderência ao tratamento e estresse emocional.",
      "(C) os principais sintomas da cetoacidose diabética são agitação e ganho de peso.",
      "(D) na cetoacidose diabética o potássio corporal total encontra-se geralmente aumentado.",
      "(E) o tratamento da cetoacidose diabética visa ao restabelecimento das condições gerais do paciente com restrição de líquidos na terapia inicial."
    ],
    "correctAnswer": 1,
    "explanation": "Os principais desencadeantes da cetoacidose diabética em crianças e adolescentes são infecções, má adesão à insulina (omissão de doses) e estresse emocional, além da própria abertura do diabetes tipo 1.",
    "commentary": "Hipertensão grave como complicação mais temida (A): a complicação mais temida é o edema cerebral.\n\nAgitação e ganho de peso (C): os sintomas clássicos são poliúria, polidipsia, perda de peso, vômitos, dor abdominal e respiração de Kussmaul.\n\nPotássio corporal total aumentado (D): o potássio sérico pode estar normal ou alto, mas o total está depletado.\n\nRestrição de líquidos (E): o tratamento inicial é reposição volêmica com cristaloide, junto com insulina e reposição de potássio.",
    "reference": "ISPAD Clinical Practice Consensus Guidelines 2022: Diabetic ketoacidosis / SBP — Cetoacidose diabética",
    "tags": [
      "endocrinologia pediátrica",
      "cetoacidose diabética",
      "diabetes tipo 1"
    ]
  },
  {
    "id": "hnmd2025-47",
    "topography": "13",
    "topic": "Transtornos alimentares",
    "module": "Clínica Médica",
    "text": "Uma jovem com 18 anos de idade, atualmente trabalhando como modelo fotográfica, relata que nunca está satisfeita com seu corpo, sempre se achando acima do peso; quando se olha no espelho, e já recorreu a diversos tipos de dieta buscando emagrecimento. Por vezes, apresenta episódios de compulsão alimentar seguida de vômitos autoinduzidos. Apresenta Índice de Massa Corporal (IMC) atual de 15 kg/m². O diagnóstico mais provável desta afecção é:",
    "options": [
      "(A) Bulimia Nervosa.",
      "(B) Transtorno de Compulsão Alimentar.",
      "(C) Anorexia Nervosa.",
      "(D) Transtorno de Ruminação.",
      "(E) Transtorno Alimentar Restritivo/Evitativo."
    ],
    "correctAnswer": 2,
    "explanation": "IMC de 15 kg/m² (baixo peso significativo), distorção da imagem corporal e medo de ganhar peso caracterizam anorexia nervosa. Os episódios de compulsão com vômitos autoinduzidos indicam o subtipo compulsão alimentar purgativa.\n\nO baixo peso é o que diferencia a anorexia purgativa da bulimia.",
    "commentary": "Bulimia nervosa (A): tem compulsão e purgação, mas com peso normal ou acima do normal.\n\nTranstorno de compulsão alimentar (B): não há comportamentos compensatórios como vômitos.\n\nTranstorno de ruminação (D): regurgitação repetida do alimento, sem distorção de imagem.\n\nTranstorno alimentar restritivo/evitativo (E): restrição sem preocupação com peso ou forma corporal.",
    "reference": "DSM-5-TR",
    "tags": [
      "psiquiatria",
      "transtornos alimentares",
      "anorexia nervosa"
    ]
  },
  {
    "id": "hnmd2025-48",
    "topography": "3.3",
    "topic": "Colangite aguda",
    "module": "Cirurgia",
    "text": "Durante atendimento no pronto-socorro, um paciente encontra-se com dor abdominal em quadrante superior direito, icterícia, relato de um episódio de febre alta, sem instabilidade hemodinâmica, interagindo com examinador. Esses achados são compatíveis com:",
    "options": [
      "(A) Colelitíase e correspondem à tríade de Charcot.",
      "(B) Colelitíase e correspondem à tríade de Beck.",
      "(C) Coledocolitíase e correspondem à pêntade de Reynolds.",
      "(D) Coledocolitíase e correspondem à tríade de Reynolds.",
      "(E) Coledocolitíase e correspondem à tríade de Charcot."
    ],
    "correctAnswer": 4,
    "explanation": "Dor em hipocôndrio direito, icterícia e febre compõem a tríade de Charcot, que indica colangite aguda — em geral secundária a coledocolitíase. Sem hipotensão e sem alteração do estado mental, não há pêntade de Reynolds.",
    "commentary": "Colelitíase e Charcot (A): cálculo restrito à vesícula não causa icterícia; a colangite pressupõe obstrução do colédoco.\n\nTríade de Beck (B): hipotensão, turgência jugular e abafamento de bulhas, do tamponamento cardíaco.\n\nPêntade de Reynolds (C): exige também hipotensão e confusão mental, ausentes.\n\nTríade de Reynolds (D): não existe essa denominação.",
    "reference": "Tokyo Guidelines 2018 (TG18) — diagnóstico e gravidade da colangite aguda",
    "tags": [
      "cirurgia geral",
      "vias biliares",
      "colangite aguda",
      "coledocolitíase"
    ]
  },
  {
    "id": "hnmd2025-49",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "Uma criança com 4 meses de idade é trazida pelos pais ao pronto-socorro com coriza, espirro, obstrução nasal e febre baixa há 2 dias. Há 24 horas apresenta recusa alimentar, tosse e taquidispneia. Após atendimento inicial e internação, recebeu diagnóstico de bronquiolite viral aguda. O principal agente etiológico nesse caso é:",
    "options": [
      "(A) Vírus Influenza.",
      "(B) Streptococcus pneumoniae.",
      "(C) Vírus Sincicial Respiratório.",
      "(D) Vírus Covid-19.",
      "(E) Enterovírus."
    ],
    "correctAnswer": 2,
    "explanation": "Lactente com pródromo de vias aéreas superiores seguido de tosse, taquidispneia e dificuldade alimentar: bronquiolite viral aguda. O vírus sincicial respiratório é o principal agente, responsável pela maioria dos casos, sobretudo no outono e inverno.",
    "commentary": "Influenza (A): pode causar bronquiolite, mas é bem menos frequente.\n\nStreptococcus pneumoniae (B): é bactéria, causa pneumonia, não bronquiolite.\n\nCOVID-19 (D): agente pouco frequente de bronquiolite.\n\nEnterovírus (E): causa ocasional, não o principal.",
    "reference": "SBP — Diretrizes para o manejo da infecção causada pelo vírus sincicial respiratório (2017) / AAP Clinical Practice Guideline: Bronchiolitis (2014)",
    "tags": [
      "pneumologia pediátrica",
      "bronquiolite viral aguda",
      "vírus sincicial respiratório"
    ]
  },
  {
    "id": "hnmd2025-50",
    "topography": "7.2",
    "module": "Pediatria",
    "text": "Um menino com 8 anos de idade, sem relato de doenças crônicas ou alergias, encontra-se afebril com 3 lesões em membro superior direito, caracterizadas por pápulas arredondadas e firmes de 2 a 5 mm, da cor da pele, com superfícies brilhantes e umbilicação central. Sobre essa patologia, é correto afirmar que:",
    "options": [
      "(A) o paciente necessita de tratamento imediatamente, com afastamento das atividades escolares.",
      "(B) seu crescimento é estimulado pelo Papiloma vírus (HPV).",
      "(C) as lesões são autolimitadas e a necessidade de tratamento é controversa.",
      "(D) a confirmação diagnóstica se dá por sorologia.",
      "(E) o tratamento medicamentoso é feito através do aciclovir oral."
    ],
    "correctAnswer": 2,
    "explanation": "Pápulas firmes, peroladas, da cor da pele, com umbilicação central: molusco contagioso (poxvírus). As lesões regridem sozinhas em meses a poucos anos, e o tratamento (curetagem, crioterapia, cantaridina, hidróxido de potássio) é opcional e controverso, reservado a lesões numerosas, sintomáticas ou por razões estéticas.",
    "commentary": "Tratamento imediato com afastamento escolar (A): não há indicação de afastamento das atividades.\n\nEstímulo pelo HPV (B): o agente é um poxvírus; o HPV causa verrugas.\n\nConfirmação por sorologia (D): o diagnóstico é clínico (dermatoscopia ajuda).\n\nAciclovir oral (E): é antiviral para herpesvírus, sem efeito no molusco.",
    "reference": "SBP — Tratado de Pediatria / Sociedade Brasileira de Dermatologia",
    "tags": [
      "dermatologia pediátrica",
      "molusco contagioso",
      "infecções virais da pele"
    ]
  }
];
