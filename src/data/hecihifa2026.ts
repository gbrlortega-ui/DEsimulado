import { Question } from '../types';

// HECI-HIFA 2026 — residência médica (ES). 50 questões.
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
export const HECIHIFA_2026_QUESTIONS: Question[] = [
  {
    "id": "hecihifa2026-1",
    "topography": "14",
    "topic": "Sepse e choque séptico",
    "module": "Cirurgia",
    "text": "Paciente M.E.R., masculino, 50 anos, foi submetido a uma ressecção intestinal devido a hérnia inguinal encarcerada. No 7º dia de pós-operatório, apresenta 38,6 °C, FC = 110 bpm, FR = 26 ipm, SpO₂ = 89%, PA = 90/45 mmHg, leucócitos de 12.600/mm³, confuso e torporoso. Foram administrados cerca de 2.000 mL de SF 0,9% em bolus de 250 mL e O₂ por cateter nasal a 3 L/min. Após essa administração, o paciente apresenta confusão mais leve, PA de 80/45 mmHg, FC de 98 bpm e SpO₂ de 95%.\n\nNesse contexto, qual o diagnóstico desse paciente?",
    "options": [
      "(A) Síndrome da resposta inflamatória sistêmica (SIRS).",
      "(B) Choque séptico.",
      "(C) Sepse com disfunção orgânica.",
      "(D) Sepse."
    ],
    "correctAnswer": 1,
    "explanation": "Há foco infeccioso provável (pós-operatório de ressecção intestinal, com risco de deiscência de anastomose/infecção intra-abdominal) e disfunção orgânica: rebaixamento de consciência, hipoxemia e hipotensão — isso já é sepse pelo Sepsis-3.\n\nO ponto-chave é a resposta ao volume: depois de 2 L de cristaloide, a PA caiu ainda mais (80/45 mmHg, PAM ≈ 57 mmHg). Hipotensão que persiste após ressuscitação volêmica adequada e que vai exigir vasopressor para PAM ≥ 65 mmHg caracteriza choque séptico.",
    "commentary": "SIRS (A): é apenas um conjunto de critérios inflamatórios (febre, taquicardia, taquipneia, leucocitose); não descreve a gravidade do quadro, que tem disfunção orgânica e hipotensão refratária ao volume.\n\nSepse com disfunção orgânica (C): pelo Sepsis-3, sepse já significa disfunção orgânica; o termo é redundante e não capta a hipotensão refratária ao volume.\n\nSepse (D): está correta como etapa, mas a falta de resposta à expansão volêmica eleva o diagnóstico para choque séptico.\n\nPonto de discussão: a definição formal do Sepsis-3 exige necessidade de vasopressor e lactato > 2 mmol/L, que o enunciado não informa. A banca considerou suficiente a hipotensão persistente após 2 L de cristaloide.",
    "reference": "Sepsis-3 (Singer et al., JAMA 2016); Surviving Sepsis Campaign 2021; ILAS — Instituto Latino-Americano de Sepse",
    "tags": [
      "sepse",
      "choque séptico",
      "Sepsis-3",
      "pós-operatório"
    ],
    "tip": "Hipotensão que não melhora após volume = choque séptico (vai precisar de vasopressor)."
  },
  {
    "id": "hecihifa2026-2",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Paciente M.E.R., masculino, 50 anos, foi submetido a uma ressecção intestinal devido a hérnia inguinal encarcerada. No 7º dia de pós-operatório, apresenta 38,6 °C, FC = 110 bpm, FR = 26 ipm, SpO₂ = 89%, PA = 90/45 mmHg, leucócitos de 12.600/mm³, confuso e torporoso. Foram administrados cerca de 2.000 mL de SF 0,9% em bolus de 250 mL e O₂ por cateter nasal a 3 L/min. Após essa administração, o paciente apresenta confusão mais leve, PA de 80/45 mmHg, FC de 98 bpm e SpO₂ de 95%.\n\nQual das condutas abaixo é MAIS adequada em relação à profilaxia e tratamento antibiótico neste caso?",
    "options": [
      "(A) Iniciar vancomicina empírica e manter por 7 dias, pois há suspeita de infecção por germes resistentes.",
      "(B) Não iniciar antibióticos, pois o quadro é compatível com resposta inflamatória normal ao trauma cirúrgico.",
      "(C) Iniciar cefazolina empírica e avaliar evolução clínica, pois há suspeita de infecção de sítio cirúrgico.",
      "(D) Realizar coleta de cultura e aguardar resultado antes de iniciar qualquer antibiótico, pois o uso empírico é contraindicado."
    ],
    "correctAnswer": 2,
    "explanation": "Paciente com sepse/choque séptico no pós-operatório precisa de antibiótico empírico na primeira hora, após coleta de culturas (sem esperar o resultado), com reavaliação clínica e ajuste conforme culturas e controle do foco.\n\nEntre as alternativas, a única que propõe iniciar antibiótico empírico com reavaliação é a C, que a banca considerou correta pela hipótese de infecção de sítio cirúrgico.",
    "commentary": "Vancomicina por 7 dias (A): cobre apenas Gram-positivos (MRSA) e não cobre Gram-negativos nem anaeróbios, que predominam na infecção intra-abdominal; a duração não se define antes da evolução e do controle do foco.\n\nNão iniciar antibiótico (B): a resposta metabólica ao trauma não explica hipotensão, hipoxemia e rebaixamento no 7º dia de pós-operatório; adiar o antibiótico aumenta a mortalidade.\n\nAguardar culturas (D): as culturas devem ser colhidas antes, mas o antibiótico não pode esperar o resultado — cada hora de atraso no choque séptico aumenta a mortalidade.\n\nGabarito discutível: em sepse de foco abdominal após ressecção intestinal, o esquema empírico esperado é de amplo espectro (cobrindo Gram-negativos e anaeróbios, por exemplo piperacilina-tazobactam), associado a controle do foco. A cefazolina isolada é a droga da profilaxia cirúrgica e não seria suficiente na prática. A banca escolheu C por ser a única alternativa que inicia antibiótico empírico com reavaliação.",
    "reference": "Surviving Sepsis Campaign 2021; Diretrizes de infecção intra-abdominal (SIS/IDSA); ILAS",
    "tags": [
      "sepse",
      "antibioticoterapia empírica",
      "infecção de sítio cirúrgico",
      "infecção intra-abdominal"
    ],
    "alert": "Gabarito oficial discutível: cefazolina isolada não cobre adequadamente sepse de foco abdominal (Gram-negativos e anaeróbios). A banca considerou C por ser a única alternativa que inicia antibiótico empírico."
  },
  {
    "id": "hecihifa2026-3",
    "topography": "2.1",
    "topic": "Embolia pulmonar",
    "module": "Cirurgia",
    "text": "Paciente de 67 anos, submetido à gastrectomia subtotal por adenocarcinoma gástrico, encontra-se no terceiro dia de pós-operatório. Evolui com dispneia súbita, dor torácica pleurítica, taquicardia (FC 115 bpm) e saturação de O₂ em 88% em ar ambiente. O exame físico revela murmúrio vesicular diminuído à direita e leve edema em membro inferior direito.\n\nQual a hipótese diagnóstica MAIS provável e a conduta inicial MAIS adequada?",
    "options": [
      "(A) Pneumonia nosocomial; iniciar antibiótico empírico e fisioterapia respiratória.",
      "(B) Tromboembolismo pulmonar; solicitar angiotomografia de tórax e iniciar anticoagulação.",
      "(C) Atelectasia pós-operatória; iniciar ventilação não invasiva e hidratação venosa.",
      "(D) Infarto agudo do miocárdio; solicitar ECG e enzimas cardíacas, iniciar nitrato e AAS."
    ],
    "correctAnswer": 1,
    "explanation": "Idoso, oncológico, em pós-operatório de cirurgia abdominal de grande porte (vários fatores de risco de Virchow), com dispneia súbita, dor pleurítica, taquicardia, hipoxemia e edema unilateral de membro inferior (sugere TVP): alta probabilidade clínica de tromboembolismo pulmonar.\n\nEm paciente estável, a confirmação é por angiotomografia de tórax; com alta probabilidade clínica e sem contraindicação, a anticoagulação pode ser iniciada enquanto se aguarda o exame, pesando o risco de sangramento do pós-operatório recente.",
    "commentary": "Pneumonia nosocomial (A): tem instalação mais arrastada, com febre e secreção; não explica o início súbito nem o edema unilateral de membro inferior.\n\nAtelectasia (C): é comum nos primeiros dias de pós-operatório, mas costuma causar febre baixa e hipoxemia gradual, sem dor pleurítica súbita e sem sinais de TVP.\n\nInfarto agudo do miocárdio (D): a dor é tipicamente opressiva, não pleurítica, e o edema de membro inferior aponta para TVP/TEP.",
    "reference": "Diretriz de Tromboembolismo Pulmonar da ESC (2019); Sociedade Brasileira de Pneumologia e Tisiologia — Recomendações para manejo do TEP",
    "tags": [
      "tromboembolismo pulmonar",
      "pós-operatório",
      "trombose venosa profunda",
      "angiotomografia"
    ],
    "tip": "Dispneia súbita + dor pleurítica + edema unilateral de perna no pós-operatório = TEP até prova em contrário."
  },
  {
    "id": "hecihifa2026-4",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Paciente de 59 anos, com diagnóstico confirmado de adenocarcinoma gástrico localizado no antro, é avaliado para tratamento cirúrgico. A endoscopia digestiva alta mostra lesão ulcerada infiltrativa, e a biópsia revela adenocarcinoma tipo intestinal pela classificação de Lauren. A tomografia não evidencia metástases a distância.\n\nCom base nas informações acima, qual das alternativas representa a conduta e a classificação MAIS adequadas?",
    "options": [
      "(A) O tipo intestinal de Lauren está associado a melhor prognóstico e maior relação com fatores ambientais; a gastrectomia subtotal com linfadenectomia D2 é indicada.",
      "(B) O tipo difuso de Lauren é mais comum em idosos e está relacionado à infecção por H. pylori; a gastrectomia total é obrigatória.",
      "(C) A classificação de Borrmann tipo IV é a mais comum e representa lesões polipoides; a cirurgia é indicada e deve ser a gastrectomia total.",
      "(D) O tipo intestinal de Lauren é mais agressivo e, frequentemente, metastático; a quimioterapia neoadjuvante é sempre indicada antes da cirurgia."
    ],
    "correctAnswer": 0,
    "explanation": "O adenocarcinoma tipo intestinal de Lauren segue a cascata de Correa (gastrite crônica por H. pylori → atrofia → metaplasia intestinal → displasia → câncer), relaciona-se a fatores ambientais e dietéticos, predomina em homens idosos e tem prognóstico melhor que o difuso.\n\nPara tumor distal (antro) ressecável, sem metástases, a cirurgia padrão é a gastrectomia subtotal com margem adequada e linfadenectomia D2.",
    "commentary": "Tipo difuso (B): predomina em pacientes mais jovens e em mulheres, tem componente genético (CDH1) e pior prognóstico; o tipo ligado classicamente ao ambiente é o intestinal. Gastrectomia total depende da localização e da margem, não é obrigatória por princípio.\n\nBorrmann IV (C): é a linite plástica (infiltrativa difusa), não lesão polipoide (Borrmann I), e não é o tipo mais comum (o mais frequente é o Borrmann III, ulcerado infiltrativo).\n\nTipo intestinal mais agressivo (D): é o difuso que tem pior prognóstico. A quimioterapia perioperatória é indicada em tumores localmente avançados (≥ T2 ou N+), não 'sempre'.",
    "reference": "Diretrizes Brasileiras de Câncer Gástrico (ABCG); Japanese Gastric Cancer Treatment Guidelines 2021; Sabiston — Tratado de Cirurgia",
    "tags": [
      "câncer gástrico",
      "classificação de Lauren",
      "classificação de Borrmann",
      "linfadenectomia D2"
    ]
  },
  {
    "id": "hecihifa2026-5",
    "topography": "3.1",
    "topic": "Câncer colorretal",
    "module": "Cirurgia",
    "text": "Paciente de 42 anos, com histórico familiar de câncer colorretal em idade precoce, é diagnosticado com adenocarcinoma de cólon ascendente. A colonoscopia revelou múltiplos pólipos adenomatosos, e a imuno-histoquímica do tumor mostrou ausência de expressão de MLH1 e PMS2. O paciente não apresenta sinais de metástase a distância.\n\nCom base no quadro clínico e nas síndromes genéticas associadas ao câncer colorretal, qual das alternativas abaixo está mais ADEQUADA?",
    "options": [
      "(A) A síndrome de Peutz-Jeghers está associada a pólipos adenomatosos e risco aumentado de câncer colorretal; a colectomia total com ileostomia é o tratamento padrão.",
      "(B) A polipose adenomatosa familiar é causada por mutações nos genes de reparo do DNA e está associada a tumores extracolônicos; a colectomia segmentar é suficiente.",
      "(C) A síndrome de Lynch está associada a pólipos hamartomatosos e não requer cirurgia profilática, apenas vigilância colonoscópica.",
      "(D) A síndrome de Lynch é causada por mutações em genes de reparo de DNA (MMR), como MLH1 e PMS2, e está associada a câncer colorretal de início precoce; a colectomia total com anastomose ileorretal é indicada em casos selecionados."
    ],
    "correctAnswer": 3,
    "explanation": "Câncer de cólon direito antes dos 50 anos, história familiar de câncer colorretal precoce e perda de expressão de MLH1/PMS2 na imuno-histoquímica (deficiência de reparo de mismatch, MMR) apontam para síndrome de Lynch (câncer colorretal hereditário não polipoide).\n\nNo paciente com Lynch e câncer de cólon, pode-se considerar colectomia total/subtotal com anastomose ileorretal em casos selecionados (sobretudo jovens), pelo alto risco de câncer metacrônico; a alternativa é colectomia segmentar com colonoscopia anual.",
    "commentary": "Peutz-Jeghers (A): cursa com pólipos hamartomatosos (não adenomatosos) e manchas melanocíticas mucocutâneas; colectomia total com ileostomia não é o tratamento padrão.\n\nPolipose adenomatosa familiar (B): decorre de mutação no gene APC (supressor tumoral), não em genes de reparo; e, pelo número de pólipos, exige colectomia total ou proctocolectomia, não segmentar.\n\nLynch com pólipos hamartomatosos (C): Lynch cursa com poucos adenomas (de progressão acelerada), não hamartomas; e pode haver indicação de cirurgia ampliada.",
    "reference": "NCCN Guidelines — Genetic/Familial High-Risk Assessment: Colorectal; Diretrizes da Sociedade Brasileira de Coloproctologia",
    "tags": [
      "síndrome de Lynch",
      "câncer colorretal hereditário",
      "genes de reparo MMR",
      "polipose adenomatosa familiar"
    ]
  },
  {
    "id": "hecihifa2026-6",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Paciente masculino de 35 anos, vítima de acidente automobilístico, é admitido no pronto-socorro com múltiplas fraturas e hemotórax à direita.\n\nSobre a resposta orgânica ao trauma, qual das alternativas abaixo está mais ADEQUADA?",
    "options": [
      "(A) A resposta inflamatória sistêmica ao trauma é mediada exclusivamente por citocinas pró-inflamatórias, como TNF-α e IL-6, e há aumento da ação do cortisol e da insulina.",
      "(B) A resposta orgânica ao trauma envolve um desequilíbrio entre os sistemas pró e anti-inflamatórios, aumentando o risco de sepse e falência orgânica.",
      "(C) A ativação do eixo hipotálamo-hipófise-adrenal é irrelevante na resposta ao trauma, sendo suprimida pela ação das catecolaminas.",
      "(D) A resposta inflamatória ao trauma é sempre benéfica e suficiente para prevenir infecções secundárias, não sendo necessário monitoramento laboratorial contínuo."
    ],
    "correctAnswer": 1,
    "explanation": "Após o trauma, há ao mesmo tempo uma resposta pró-inflamatória (SIRS: TNF-α, IL-1, IL-6) e uma contrarresposta anti-inflamatória (CARS: IL-10, TGF-β). Quando a pró-inflamatória predomina, há lesão tecidual e falência orgânica precoce; quando a anti-inflamatória predomina, há imunossupressão e infecções tardias (sepse). Esse desequilíbrio explica a evolução para disfunção de múltiplos órgãos.",
    "commentary": "Mediação exclusiva pró-inflamatória (A): ignora a contrarresposta anti-inflamatória. Além disso, o cortisol aumenta, mas a ação da insulina diminui (resistência insulínica e hiperglicemia do estresse).\n\nEixo HHA irrelevante (C): o eixo hipotálamo-hipófise-adrenal é central na resposta ao trauma (ACTH → cortisol); catecolaminas e cortisol agem em conjunto, não se suprimem.\n\nResposta sempre benéfica (D): a resposta é adaptativa, mas, quando exagerada ou desregulada, causa dano; o paciente grave precisa de monitorização clínica e laboratorial.",
    "reference": "Sabiston — Tratado de Cirurgia, capítulo de resposta inflamatória ao trauma; ATLS 10ª edição",
    "tags": [
      "resposta metabólica ao trauma",
      "SIRS",
      "CARS",
      "trauma"
    ]
  },
  {
    "id": "hecihifa2026-7",
    "topography": "3.2",
    "topic": "Hipertensão portal",
    "module": "Cirurgia",
    "text": "Paciente de 48 anos, com cirrose hepática por hepatite C, apresenta episódio de hematêmese volumosa. Levado a um hospital, após estabilização clínica com reposição volêmica e uso de drogas vasoativas, é realizada endoscopia digestiva alta, que confirma varizes esofágicas de grosso calibre com sinais de sangramento recente. O paciente já teve dois episódios prévios de sangramento varicoso nos últimos 6 meses, apesar de tratamento clínico otimizado.\n\nQual das condutas abaixo representa a abordagem MAIS adequada para este paciente?",
    "options": [
      "(A) Manter tratamento clínico com betabloqueadores e repetir ligadura elástica endoscópica a cada 2 semanas.",
      "(B) Realizar derivação porto-sistêmica cirúrgica tipo Warren, indicada como primeira linha em todos os casos refratários.",
      "(C) Indicar desconexão ázigo-portal com esplenectomia, indicada preferencialmente em pacientes com hipertensão portal pré-hepática.",
      "(D) Avaliar indicação de TIPS (derivação porto-sistêmica intra-hepática transjugular), reservada para casos refratários ao tratamento clínico e endoscópico."
    ],
    "correctAnswer": 3,
    "explanation": "Cirrótico com ressangramento varicoso recorrente apesar da profilaxia secundária otimizada (betabloqueador não seletivo + ligadura elástica) caracteriza falha de tratamento. Nesse cenário, o TIPS é a terapia de resgate de escolha: reduz o gradiente portal e o risco de novo sangramento, servindo também como ponte para o transplante hepático, que deve ser avaliado.",
    "commentary": "Manter a mesma estratégia (A): ela já falhou em dois episódios; insistir nela expõe o paciente a novo sangramento, com alta mortalidade.\n\nDerivação de Warren (B): a derivação esplenorrenal distal é opção em pacientes selecionados (Child A, sem ascite), mas não é primeira linha em todos os refratários; o TIPS é menos invasivo e preferido.\n\nDesconexão ázigo-portal com esplenectomia (C): é usada sobretudo na esquistossomose (hipertensão portal pré-sinusoidal com função hepática preservada), não na cirrose por hepatite C.",
    "reference": "Baveno VII (2022); Consenso da Sociedade Brasileira de Hepatologia sobre hemorragia digestiva por hipertensão portal",
    "tags": [
      "hipertensão portal",
      "varizes esofágicas",
      "TIPS",
      "cirrose",
      "hemorragia digestiva alta"
    ]
  },
  {
    "id": "hecihifa2026-8",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Paciente feminina de 68 anos, com dor em região inguinal direita e massa palpável abaixo do ligamento inguinal, é diagnosticada com hérnia femoral encarcerada. Não há sinais de peritonite, mas há náuseas e distensão abdominal leve. A paciente tem histórico de hipertensão e diabetes controlados.\n\nSobre a hérnia femoral e suas abordagens cirúrgicas, qual das alternativas abaixo está mais ADEQUADA?",
    "options": [
      "(A) A hérnia femoral é mais comum em homens e está classificada como Nyhus tipo II; a abordagem laparoscópica é contraindicada em casos encarcerados.",
      "(B) A hérnia femoral é classificada como Nyhus tipo IIIb e deve ser tratada, preferencialmente, por via anterior com técnica de Shouldice.",
      "(C) A hérnia femoral é uma protrusão abaixo do ligamento inguinal e pode ser tratada com observação clínica em pacientes idosos.",
      "(D) A hérnia femoral é classificada como Nyhus tipo IIIc, ocorre abaixo do ligamento inguinal, tem maior risco de encarceramento e estrangulamento, e pode ser tratada por via anterior, utilizando a técnica de McVay."
    ],
    "correctAnswer": 3,
    "explanation": "A hérnia femoral passa pelo canal femoral, abaixo do ligamento inguinal e medial à veia femoral. Na classificação de Nyhus é o tipo IIIc. Pelo colo estreito e rígido, tem o maior risco de encarceramento e estrangulamento entre as hérnias da virilha, por isso deve ser operada mesmo quando assintomática.\n\nA técnica de McVay (sutura do tendão conjunto ao ligamento de Cooper) fecha o anel femoral e é a correção tecidual clássica por via anterior; também são opções o reparo com tela e a via pré-peritoneal/laparoscópica.",
    "commentary": "Mais comum em homens / Nyhus II (A): é proporcionalmente mais comum em mulheres; Nyhus II é hérnia indireta com anel interno dilatado. A via laparoscópica não é contraindicada no encarceramento sem peritonite.\n\nNyhus IIIb / Shouldice (B): IIIb é hérnia indireta grande que destrói a parede posterior. A técnica de Shouldice reforça a parede posterior do canal inguinal, mas não fecha o anel femoral.\n\nObservação clínica (C): pelo alto risco de estrangulamento, a hérnia femoral não deve ser observada — ainda mais se encarcerada e com sinais de suboclusão.",
    "reference": "HerniaSurge — International Guidelines for Groin Hernia Management (2018, atualização 2023); Sabiston — Tratado de Cirurgia",
    "tags": [
      "hérnia femoral",
      "classificação de Nyhus",
      "técnica de McVay",
      "hérnia encarcerada"
    ]
  },
  {
    "id": "hecihifa2026-9",
    "topography": "14",
    "topic": "Choque",
    "module": "Cirurgia",
    "text": "Paciente masculino, 34 anos, é admitido no pronto-socorro com quadro de hematêmese volumosa iniciada há cerca de 2 horas. Refere episódios prévios de sangramento digestivo, mas sem seguimento ambulatorial. Ao exame físico, apresenta nível de consciência rebaixado (Glasgow 13), PA de 85/50 mmHg, FC de 128 bpm, extremidades frias e pálidas, tempo de enchimento capilar > 3 segundos, sudorese intensa e pele pegajosa, oligúria nas últimas 4 horas e saturação de O₂ de 94% em ar ambiente. Abdome flácido, sem dor à palpação, sem sinais de peritonite.\n\nO primeiro passo para o sucesso no tratamento de estados de choque é o reconhecimento PRECOCE da:",
    "options": [
      "(A) Hipoperfusão tecidual.",
      "(B) Hipotensão arterial.",
      "(C) Taquicardia.",
      "(D) Extremidades frias."
    ],
    "correctAnswer": 0,
    "explanation": "Choque é, por definição, oferta de oxigênio insuficiente para a demanda dos tecidos — ou seja, hipoperfusão tecidual. O que se quer reconhecer precocemente é essa hipoperfusão, que aparece antes da hipotensão: alteração do nível de consciência, enchimento capilar lentificado, pele fria e pegajosa, oligúria e elevação do lactato.\n\nO ATLS reforça que a hipotensão é um sinal tardio: esperar por ela atrasa o tratamento.",
    "commentary": "Hipotensão arterial (B): surge quando os mecanismos compensatórios já se esgotaram (no choque hemorrágico, geralmente após perda > 30% da volemia). É sinal tardio.\n\nTaquicardia (C): é sinal precoce útil, mas inespecífico (dor, ansiedade, febre) e pode faltar em idosos, betabloqueados ou atletas; é um dos marcadores, não o objetivo do reconhecimento.\n\nExtremidades frias (D): também é marcador de hipoperfusão periférica, mas isolado; o conceito que engloba todos os sinais é a hipoperfusão tecidual.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª edição; Surviving Sepsis Campaign 2021",
    "tags": [
      "choque",
      "hipoperfusão tecidual",
      "choque hemorrágico",
      "hemorragia digestiva alta"
    ],
    "tip": "Choque = hipoperfusão, não hipotensão. Hipotensão é sinal tardio."
  },
  {
    "id": "hecihifa2026-10",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Paciente masculino de 70 anos, vítima de colisão automobilística, é admitido no pronto-socorro com rebaixamento do nível de consciência, apneia e trauma facial extenso. Observou-se que ele não possui dentes. A equipe inicia ventilação com bolsa-válvula-máscara enquanto prepara a intubação orotraqueal. Após duas tentativas sem sucesso, o paciente apresenta queda da saturação e sinais de barotrauma.\n\nCom base nas boas práticas de assistência ventilatória no politraumatizado, analise as afirmativas abaixo:\n\nI. Em pacientes edêntulos, a vedação da máscara pode ser comprometida, sendo recomendado o preenchimento do espaço entre gengiva e bochecha com gaze para melhorar a eficácia da ventilação.\nII. A intubação deve ser tentada repetidamente até o sucesso, mesmo sem ventilação entre as tentativas, para evitar perda de tempo.\nIII. A ventilação com pressão positiva é importante para oferecer melhor oxigenação, não oferece riscos significativos e pode ser usada livremente em qualquer paciente politraumatizado.\nIV. A ventilação com bolsa-válvula-máscara deve ser feita preferencialmente por duas pessoas, e a intubação deve ser otimizada para sucesso na primeira tentativa, com ventilação periódica entre tentativas para evitar hipóxia.\n\nEstá(ão) CORRETA(S) a(s) afirmativa(s):",
    "options": [
      "(A) I, II e III.",
      "(B) I e IV.",
      "(C) II e IV.",
      "(D) I, II e IV."
    ],
    "correctAnswer": 1,
    "explanation": "I — correta: no paciente sem dentes as bochechas colapsam e a máscara não veda; preencher o espaço entre gengiva e bochecha com gaze (ou manter a prótese, se houver) melhora a vedação.\n\nIV — correta: a técnica com duas pessoas (uma veda a máscara com as duas mãos e anterioriza a mandíbula, a outra comprime a bolsa) é mais eficaz. Cada tentativa de intubação deve ser bem preparada para dar certo na primeira, e o paciente deve ser reoxigenado entre as tentativas.\n\nII e III — incorretas (ver comentário).",
    "commentary": "II: tentativas repetidas sem ventilar entre elas levam a hipóxia, bradicardia e parada; o ATLS orienta interromper a tentativa e reoxigenar, e após falhas considerar dispositivo supraglótico ou via aérea cirúrgica (cricotireoidostomia, especialmente com trauma facial extenso).\n\nIII: a ventilação com pressão positiva tem riscos — barotrauma, conversão de pneumotórax simples em hipertensivo, distensão gástrica com aspiração e redução do retorno venoso com hipotensão no paciente hipovolêmico. Deve ser usada com volumes e pressões adequados e vigilância.\n\nPor isso, as alternativas que incluem II ou III (A, C e D) estão erradas.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª edição (capítulo Via Aérea e Ventilação)",
    "tags": [
      "via aérea",
      "trauma",
      "ventilação bolsa-válvula-máscara",
      "intubação orotraqueal",
      "ATLS"
    ]
  },
  {
    "id": "hecihifa2026-11",
    "topography": "1.5",
    "topic": "Hipertireoidismo",
    "module": "Clínica Médica",
    "text": "Uma mulher de 45 anos de idade procura atendimento por palpitações, intolerância ao calor e perda de 5 kg nos últimos 2 meses, apesar de apetite aumentado. Ao exame físico: frequência cardíaca de 116 bpm, tremor fino de extremidades, bócio difuso e exoftalmia discreta. Os exames laboratoriais mostram TSH suprimido e T4 livre elevado.\n\nNesse caso, o diagnóstico MAIS provável é de:",
    "options": [
      "(A) Tireoidite de Hashimoto em fase inicial.",
      "(B) Doença de Graves.",
      "(C) Adenoma tóxico solitário.",
      "(D) Carcinoma papilífero da tireoide."
    ],
    "correctAnswer": 1,
    "explanation": "Hipertireoidismo primário (TSH suprimido, T4 livre elevado) com bócio difuso e oftalmopatia (exoftalmia) é a apresentação clássica da doença de Graves, causada por anticorpos estimuladores do receptor de TSH (TRAb). A oftalmopatia — assim como o mixedema pré-tibial — é específica de Graves entre as causas de tireotoxicose.",
    "commentary": "Hashimoto em fase inicial (A): pode haver tireotoxicose transitória (hashitoxicose), mas sem exoftalmia; o curso típico é de hipotireoidismo.\n\nAdenoma tóxico (C): produz nódulo único palpável, não bócio difuso, e não causa oftalmopatia.\n\nCarcinoma papilífero (D): apresenta-se como nódulo, quase sempre com função tireoidiana normal.",
    "reference": "Consenso Brasileiro para o Diagnóstico e Tratamento do Hipertireoidismo (SBEM, 2013); Diretriz da ATA para hipertireoidismo (2016)",
    "tags": [
      "hipertireoidismo",
      "doença de Graves",
      "oftalmopatia",
      "tireoide"
    ],
    "tip": "Tireotoxicose + bócio difuso + exoftalmia = Graves."
  },
  {
    "id": "hecihifa2026-12",
    "topography": "2.1",
    "topic": "Pneumonia hospitalar",
    "module": "Clínica Médica",
    "text": "Um homem de 67 anos de idade está internado há 12 dias na Unidade de Terapia Intensiva após acidente vascular cerebral isquêmico extenso. Encontra-se traqueostomizado e em ventilação mecânica. Há 48 horas, apresentou febre (38,5 °C), secreção purulenta abundante pela cânula e piora da oxigenação. O exame físico mostra crepitações em base direita. Os exames laboratoriais revelam leucocitose com desvio à esquerda e PCR de 22 mg/dL. A radiografia de tórax evidencia nova consolidação em lobo inferior direito. Culturas prévias: colonização por Klebsiella pneumoniae e Pseudomonas aeruginosa.\n\nNesse caso, a conduta antibiótica inicial MAIS adequada para esse paciente com pneumonia hospitalar grave é:",
    "options": [
      "(A) Amoxicilina com clavulanato em esquema oral.",
      "(B) Ceftriaxona associada à azitromicina intravenosa.",
      "(C) Piperacilina-tazobactam ou meropenem, associando cobertura para MRSA se indicado.",
      "(D) Penicilina cristalina em combinação com gentamicina."
    ],
    "correctAnswer": 2,
    "explanation": "Pneumonia associada à ventilação mecânica de início tardio (> 5 dias de internação), grave, em paciente colonizado por Pseudomonas aeruginosa e Klebsiella pneumoniae: o esquema empírico precisa cobrir Gram-negativos resistentes, incluindo Pseudomonas — piperacilina-tazobactam, cefepima ou carbapenêmico (meropenem), escolhido conforme a microbiota local.\n\nCobertura para MRSA (vancomicina ou linezolida) é acrescentada quando há fatores de risco ou alta prevalência local. Depois, ajusta-se pelas culturas (descalonamento).",
    "commentary": "Amoxicilina-clavulanato oral (A): não cobre Pseudomonas nem Gram-negativos multirresistentes, e a via oral é inadequada para paciente grave em UTI.\n\nCeftriaxona + azitromicina (B): é esquema de pneumonia adquirida na comunidade que interna; não cobre Pseudomonas.\n\nPenicilina cristalina + gentamicina (D): esquema sem atividade adequada contra Pseudomonas e Klebsiella produtoras de betalactamase; não é recomendado para pneumonia hospitalar.",
    "reference": "Diretrizes IDSA/ATS para Pneumonia Hospitalar e Associada à Ventilação Mecânica (2016); Diretrizes Brasileiras para tratamento das pneumonias adquiridas no hospital (SBPT)",
    "tags": [
      "pneumonia associada à ventilação mecânica",
      "pneumonia hospitalar",
      "pseudomonas",
      "antibioticoterapia empírica"
    ]
  },
  {
    "id": "hecihifa2026-13",
    "topography": "9",
    "topic": "Anemia ferropriva",
    "module": "Clínica Médica",
    "text": "Uma mulher de 34 anos de idade refere fadiga, palpitações ocasionais e queda de cabelo nos últimos meses. Relata menstruações abundantes desde a adolescência. Não faz uso de medicações. Ao exame físico: palidez cutaneomucosa discreta, frequência cardíaca de 92 bpm, PA de 110/70 mmHg. Os exames laboratoriais revelaram:\n• Hemoglobina: 11,2 g/dL (VR: 12–16)\n• Hematócrito: 34%\n• VCM: 76 fL (VR: 80–96)\n• Ferritina sérica: 9 ng/mL (VR: > 30)\n• Ferro sérico: 32 µg/dL (VR: 50–150)\n• TIBC: aumentado\n\nNesse caso, a conduta inicial MAIS adequada é:",
    "options": [
      "(A) Iniciar reposição de ferro por via oral e investigar a causa da deficiência.",
      "(B) Solicitar suplementação vitamínica com ácido fólico e B12.",
      "(C) Iniciar reposição de ferro endovenoso, independentemente da gravidade.",
      "(D) Observar clinicamente e repetir exames em 6 meses."
    ],
    "correctAnswer": 0,
    "explanation": "Anemia microcítica com ferritina baixa (< 30 ng/mL), ferro sérico baixo e capacidade total de ligação do ferro aumentada confirma anemia ferropriva — aqui, provavelmente por menorragia.\n\nO tratamento de primeira linha é sulfato ferroso por via oral (doses diárias ou em dias alternados, que melhoram a absorção), mantido por cerca de 3 meses após normalizar a hemoglobina para repor estoques. Sempre se investiga e trata a causa: avaliação ginecológica do sangramento menstrual aumentado.",
    "commentary": "Ácido fólico e B12 (B): a deficiência delas causa anemia macrocítica; o VCM aqui é baixo e o perfil de ferro é diagnóstico de ferropenia.\n\nFerro endovenoso para todas (C): fica reservado para intolerância ou falha do ferro oral, má absorção (doença celíaca, cirurgia bariátrica), perdas maiores que a reposição oral ou necessidade de correção rápida.\n\nObservar por 6 meses (D): a paciente é sintomática e tem deficiência confirmada; não tratar mantém a anemia e atrasa a investigação da causa.",
    "reference": "Ministério da Saúde — Protocolo Clínico e Diretrizes Terapêuticas da Anemia por Deficiência de Ferro (2023); ABHH",
    "tags": [
      "anemia ferropriva",
      "ferritina",
      "menorragia",
      "sulfato ferroso"
    ]
  },
  {
    "id": "hecihifa2026-14",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Clínica Médica",
    "text": "Um homem de 52 anos de idade, com histórico de hipertensão arterial há 10 anos, apresenta controle pressórico irregular. Relata uso esporádico de losartana 50 mg/dia. No consultório, apresenta PA de 172/102 mmHg em duas medidas, realizadas com técnica adequada, após repouso de 5 minutos. O ECG mostra sinais de hipertrofia ventricular esquerda. Os exames laboratoriais revelam creatinina de 1,6 mg/dL e K de 5,2 mEq/L. O paciente refere tabagismo e histórico familiar de infarto precoce.\n\nSobre a hipertensão arterial sistêmica nesse paciente, considere as afirmativas:\n\nI. A presença de hipertrofia ventricular esquerda no ECG caracteriza lesão em órgão-alvo da HAS.\nII. A associação de creatinina elevada e potássio alto pode sugerir doença renal crônica ou estenose de artéria renal.\nIII. O uso isolado de losartana em baixa dose é suficiente para controle pressórico nesse paciente de alto risco cardiovascular.\nIV. Esse paciente deve ter sua terapia otimizada com combinação de anti-hipertensivos e medidas de mudança de estilo de vida.\n\nEstão CORRETAS as afirmativas:",
    "options": [
      "(A) Apenas I e II.",
      "(B) Apenas III e IV.",
      "(C) Apenas I, II e IV.",
      "(D) I, II, III e IV."
    ],
    "correctAnswer": 2,
    "explanation": "I — correta: HVE (no ECG ou ecocardiograma) é lesão de órgão-alvo e eleva o paciente a alto risco cardiovascular.\n\nII — correta: creatinina elevada com hipercalemia (ainda mais em uso de BRA) sugere doença renal crônica, hipertensiva ou outra; estenose de artéria renal entra no diagnóstico diferencial de HAS de difícil controle com piora de função renal.\n\nIV — correta: hipertenso em estágio 2 com alto risco cardiovascular deve iniciar terapia combinada (por exemplo, BRA + bloqueador de canal de cálcio ou tiazídico), além de cessar o tabagismo e adotar medidas de estilo de vida.",
    "commentary": "III — incorreta: o paciente está com PA de 172/102 mmHg usando losartana de forma esporádica; monoterapia em dose baixa não atinge a meta (< 130/80 mmHg no alto risco). Por isso, as alternativas B e D, que incluem a afirmativa III, estão erradas, e a A está incompleta por não incluir a IV.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial — SBC (2020 e atualização 2025)",
    "tags": [
      "hipertensão arterial",
      "lesão de órgão-alvo",
      "hipertrofia ventricular esquerda",
      "terapia combinada"
    ]
  },
  {
    "id": "hecihifa2026-15",
    "topography": "6.1",
    "topic": "Bursites e tendinopatias",
    "module": "Clínica Médica",
    "text": "Descreve CORRETAMENTE aspectos do reumatismo de partes moles a seguinte alternativa:",
    "options": [
      "(A) É caracterizado por inflamação de estruturas periarticulares, como tendões, bursas e fáscias, sendo o diagnóstico feito principalmente pela avaliação clínica.",
      "(B) Deve ser tratado com repouso absoluto prolongado, uso de antibióticos de rotina e restrição total da articulação afetada.",
      "(C) Necessita obrigatoriamente de exames de imagem avançados, como ressonância magnética, além de exames laboratoriais específicos para confirmação.",
      "(D) Deve ser tratado prioritariamente com cirurgia, pois as medidas conservadoras geralmente não oferecem benefício clínico relevante."
    ],
    "correctAnswer": 0,
    "explanation": "Reumatismo de partes moles reúne afecções das estruturas periarticulares — tendinites, tenossinovites, bursites, entesites, fasciítes (por exemplo, síndrome do manguito rotador, epicondilites, bursite trocantérica, fasciíte plantar). O diagnóstico é essencialmente clínico, pela história e por manobras do exame físico; imagem fica para casos duvidosos ou refratários.\n\nO tratamento é conservador: repouso relativo, analgésicos/AINEs, fisioterapia, correção de fatores mecânicos e, em casos selecionados, infiltração com corticoide.",
    "commentary": "Repouso absoluto e antibióticos (B): o repouso deve ser relativo (imobilização prolongada causa rigidez e atrofia), e não há indicação de antibiótico, exceto na bursite séptica.\n\nImagem avançada obrigatória (C): ultrassom ou ressonância são complementares, não obrigatórios; o diagnóstico é clínico.\n\nCirurgia prioritária (D): a maioria responde às medidas conservadoras; cirurgia é exceção, para casos refratários ou com ruptura estrutural.",
    "reference": "Sociedade Brasileira de Reumatologia — Livro da SBR; Goldman-Cecil Medicina",
    "tags": [
      "reumatismo de partes moles",
      "tendinite",
      "bursite",
      "reumatologia"
    ]
  },
  {
    "id": "hecihifa2026-16",
    "topography": "3.1",
    "topic": "DRGE",
    "module": "Clínica Médica",
    "text": "Um homem de 46 anos de idade, obeso, tabagista, apresenta pirose e regurgitação há mais de 5 anos, em uso irregular de inibidor de bomba de prótons (IBP), com alívio parcial. Nos últimos meses, evoluiu com disfagia progressiva para sólidos. A endoscopia mostra esofagite erosiva grau C (classificação de Los Angeles) e estenose esofágica curta.\n\nNesse caso, a conduta MAIS adequada é:",
    "options": [
      "(A) Manter IBP em dose padrão isoladamente, pois é suficiente para controle de longo prazo.",
      "(B) Realizar dilatação endoscópica da estenose, associada a IBP em alta dose, e considerar cirurgia antirrefluxo.",
      "(C) Indicar cirurgia de ressecção esofágica de rotina, devido à presença de estenose.",
      "(D) Tratar apenas com medidas dietéticas e observação clínica, sem necessidade de intervenção."
    ],
    "correctAnswer": 1,
    "explanation": "DRGE complicada: esofagite erosiva grave (Los Angeles C) com estenose péptica sintomática. A disfagia é tratada com dilatação endoscópica (sondas de Savary ou balão), após biópsia para afastar malignidade, e o IBP em dose plena/dobrada é mantido para cicatrizar a esofagite e reduzir a recidiva da estenose.\n\nPaciente jovem, com doença complicada e adesão irregular ao IBP, é candidato à fundoplicatura (cirurgia antirrefluxo). Também devem ser orientados perda de peso e cessação do tabagismo.",
    "commentary": "IBP em dose padrão isolado (A): não trata a estenose sintomática e a dose padrão é insuficiente para esofagite grau C com complicação.\n\nEsofagectomia de rotina (C): é cirurgia de grande porte reservada para estenoses refratárias às dilatações repetidas ou neoplasia; não é conduta inicial para estenose péptica curta.\n\nApenas medidas dietéticas (D): a doença já tem complicação estrutural; observar sem tratar leva à piora da disfagia e a mais complicações.",
    "reference": "II Consenso Brasileiro da Doença do Refluxo Gastroesofágico; Diretriz ACG para DRGE (2022)",
    "tags": [
      "doença do refluxo gastroesofágico",
      "estenose péptica",
      "esofagite erosiva",
      "classificação de Los Angeles",
      "fundoplicatura"
    ]
  },
  {
    "id": "hecihifa2026-17",
    "topography": "14",
    "topic": "Acidose e alcalose",
    "module": "Clínica Médica",
    "text": "Um homem de 72 anos de idade, portador de doença pulmonar obstrutiva crônica grave, em ventilação mecânica por exacerbação aguda, evolui com sonolência e confusão. A gasometria arterial revela:\n• pH: 7,22\n• PaCO₂: 72 mmHg\n• HCO₃⁻: 30 mEq/L\n• Na⁺: 138 mEq/L\n• K⁺: 5,8 mEq/L\n\nCom base na gasometria, a MELHOR classificação do distúrbio acidobásico (incluindo o padrão de compensação) é:",
    "options": [
      "(A) Alcalose metabólica com compensação respiratória incompleta.",
      "(B) Acidose respiratória aguda sobreposta a distúrbio metabólico compensado.",
      "(C) Acidose respiratória crônica parcialmente compensada pelos rins.",
      "(D) Acidose metabólica com hipercalemia secundária."
    ],
    "correctAnswer": 2,
    "explanation": "pH < 7,35 com PaCO₂ elevada (72 mmHg) define acidose respiratória. O bicarbonato está aumentado (30 mEq/L), mostrando retenção renal de bicarbonato — compensação metabólica, que no DPOC retentor é crônica. Como o pH continua baixo, a compensação é parcial. A banca classificou o distúrbio como acidose respiratória crônica parcialmente compensada pelos rins.",
    "commentary": "Alcalose metabólica (A): o pH é ácido; o bicarbonato alto aqui é compensatório, não o distúrbio primário.\n\nAcidose respiratória aguda sobre distúrbio metabólico (B): a banca não aceitou, mas há base para discutir — veja abaixo.\n\nAcidose metabólica (D): o distúrbio metabólico primário levaria a bicarbonato baixo; aqui ele está alto. A hipercalemia acompanha a acidemia, mas não define o distúrbio.\n\nPonto de discussão: pelas fórmulas de compensação, com PaCO₂ de 72 mmHg (aumento de 32), o HCO₃⁻ esperado seria ≈ 27 mEq/L na forma aguda (+1 a cada 10) e ≈ 35 mEq/L na crônica (+3,5 a cada 10). O valor medido (30) fica entre os dois, padrão de acidose respiratória crônica agudizada — coerente com DPOC em exacerbação, e mais próximo da alternativa B. O gabarito oficial é C.",
    "reference": "Goldman-Cecil Medicina — Distúrbios acidobásicos; GOLD 2025",
    "tags": [
      "gasometria arterial",
      "acidose respiratória",
      "DPOC",
      "distúrbios acidobásicos"
    ],
    "alert": "Gabarito oficial discutível: pelas fórmulas de compensação, o HCO₃⁻ de 30 fica entre o esperado para a forma aguda (≈ 27) e para a crônica (≈ 35), sugerindo acidose respiratória crônica agudizada, o que aproxima a resposta da alternativa B.",
    "disputed": [
      1
    ]
  },
  {
    "id": "hecihifa2026-18",
    "topography": "14",
    "topic": "Intoxicações",
    "module": "Clínica Médica",
    "text": "Um homem de 24 anos de idade, previamente hígido, é encontrado em casa com sonolência, pupilas puntiformes e frequência respiratória de 6 incursões por minuto. Ao exame: PA de 100/60 mmHg, FC de 58 bpm, saturação de 82% em ar ambiente. Os familiares relatam que ele fazia uso recreativo de drogas e havia comprimidos de codeína próximos.\n\nNesse caso, a conduta inicial MAIS adequada é:",
    "options": [
      "(A) Intubação orotraqueal imediata, sem considerar medidas farmacológicas.",
      "(B) Administração de naloxona intravenosa e suporte ventilatório conforme necessidade.",
      "(C) Administração de flumazenil intravenoso, específico para intoxicação por opioides.",
      "(D) Lavagem gástrica imediata seguida de carvão ativado, independentemente do tempo de ingestão."
    ],
    "correctAnswer": 1,
    "explanation": "Tríade da intoxicação por opioides: rebaixamento de consciência, miose puntiforme e depressão respiratória. A conduta é ventilar com bolsa-válvula-máscara e oxigênio enquanto se administra naloxona (antagonista opioide), IV em doses tituladas (0,04–0,4 mg, repetindo até FR adequada), também possível IM ou intranasal.\n\nA naloxona tem meia-vida curta: observar o paciente e repetir a dose ou fazer infusão contínua se a depressão respiratória retornar. Intubação só se não houver resposta.",
    "commentary": "Intubação imediata sem antídoto (A): a naloxona costuma reverter o quadro em minutos e evita a via aérea definitiva; a intubação fica para quem não responde.\n\nFlumazenil (C): é antagonista dos benzodiazepínicos, não dos opioides, e pode precipitar convulsões em usuários crônicos de benzodiazepínicos.\n\nLavagem gástrica de rotina (D): só tem papel em ingestões graves até cerca de 1 hora, com via aérea protegida; com rebaixamento de consciência há risco de broncoaspiração.",
    "reference": "ACLS/AHA 2020 — emergências associadas a opioides; Manual de Toxicologia Clínica (CIATox/Ministério da Saúde)",
    "tags": [
      "intoxicação por opioides",
      "naloxona",
      "toxicologia",
      "emergência"
    ],
    "tip": "Miose + bradipneia + rebaixamento = opioide → naloxona."
  },
  {
    "id": "hecihifa2026-19",
    "topography": "1.1",
    "topic": "Epilepsia",
    "module": "Clínica Médica",
    "text": "Um homem de 42 anos de idade, residente de área rural, apresenta convulsões de início recente. A tomografia computadorizada de crânio evidencia múltiplas lesões hipodensas com realce em anel e edema perilesional difuso. A sorologia para parasitoses mostra IgG positiva para Taenia solium. O paciente não apresenta imunossupressão conhecida.\n\nNesse caso, a conduta terapêutica MAIS adequada é:",
    "options": [
      "(A) Iniciar albendazol associado a corticoide e anticonvulsivante, avaliando necessidade de tratamento prolongado.",
      "(B) Iniciar ivermectina em dose única, pois é o antiparasitário mais eficaz para neurocisticercose.",
      "(C) Encaminhar o paciente para ressecção neurocirúrgica imediata das lesões parasitárias.",
      "(D) Instituir apenas anticonvulsivantes, sem antiparasitário, pois a infecção já está inativa."
    ],
    "correctAnswer": 0,
    "explanation": "Neurocisticercose parenquimatosa com cistos viáveis/em degeneração (lesões com realce anelar e edema) e crises epilépticas. O tratamento inclui:\n• Antiparasitário: albendazol (15 mg/kg/dia por 10–14 dias; associar praziquantel quando há mais de 2 cistos).\n• Corticoide (dexametasona ou prednisona) iniciado antes ou junto, para conter a reação inflamatória à morte dos cistos.\n• Anticonvulsivante para as crises.\n\nAntes do antiparasitário, deve-se afastar hipertensão intracraniana e rastrear cisticercose ocular (fundo de olho).",
    "commentary": "Ivermectina (B): não tem eficácia contra cisticercos; as drogas indicadas são albendazol e praziquantel.\n\nCirurgia imediata (C): fica para formas específicas (cisto intraventricular, hidrocefalia, cisto gigante com efeito de massa), não para múltiplas lesões parenquimatosas.\n\nApenas anticonvulsivante (D): é adequado para calcificações (forma inativa), mas lesões com realce anelar e edema indicam forma ativa/em degeneração, que se beneficia do antiparasitário.",
    "reference": "Diretriz IDSA/ASTMH para diagnóstico e tratamento da neurocisticercose (2017); Ministério da Saúde — Guia de Vigilância em Saúde",
    "tags": [
      "neurocisticercose",
      "teníase",
      "albendazol",
      "epilepsia"
    ]
  },
  {
    "id": "hecihifa2026-20",
    "topography": "3.1",
    "topic": "Hemorragia digestiva alta",
    "module": "Clínica Médica",
    "text": "Um homem de 58 anos de idade, tabagista e etilista crônico, apresenta hematêmese volumosa e melena há 12 horas. Está taquicárdico (FC de 110 bpm) e hipotenso (PA de 90/60 mmHg). Após estabilização inicial com acesso venoso calibroso, reposição volêmica e oxigenação, foi solicitada endoscopia digestiva alta de urgência, que evidenciou úlcera duodenal com vaso visível não sangrante.\n\nNesse caso, a conduta endoscópica MAIS indicada é:",
    "options": [
      "(A) Injeção de adrenalina diluída no leito da úlcera.",
      "(B) Injeção de adrenalina diluída, associada a tratamento térmico ou mecânico (ex.: clipe hemostático).",
      "(C) Cauterização térmica isolada da lesão, sem injeção prévia.",
      "(D) Não realizar intervenção endoscópica, pois não há sangramento ativo."
    ],
    "correctAnswer": 1,
    "explanation": "Vaso visível não sangrante é Forrest IIa, com alto risco de ressangramento (cerca de 40–50% sem tratamento) e indicação de hemostasia endoscópica.\n\nA injeção de adrenalina isolada é insuficiente; recomenda-se terapia combinada — adrenalina associada a método térmico (coagulação bipolar, heater probe) ou mecânico (clipes) — seguida de IBP em altas doses (bolus + infusão ou doses intermitentes) por 72 horas.",
    "commentary": "Adrenalina isolada (A): o efeito é transitório (vasoconstrição e tamponamento) e associa-se a mais ressangramento; deve sempre ser combinada a outro método.\n\nTérmico isolado (C): métodos térmicos ou mecânicos isolados são eficazes e aceitos pelas diretrizes, mas a alternativa que a banca considerou mais completa é a terapia combinada.\n\nNão intervir (D): a ausência de sangramento ativo não afasta o risco; Forrest IIa tem alto risco de ressangramento e indicação de hemostasia endoscópica.",
    "reference": "Diretriz ESGE para hemorragia digestiva alta não varicosa (2021); Diretriz ACG (2021); Classificação de Forrest",
    "tags": [
      "hemorragia digestiva alta",
      "úlcera péptica",
      "classificação de Forrest",
      "hemostasia endoscópica"
    ],
    "tip": "Forrest Ia, Ib e IIa: tratar na endoscopia. Adrenalina nunca sozinha."
  },
  {
    "id": "hecihifa2026-21",
    "topography": "11",
    "topic": "Aleitamento materno",
    "module": "Pediatria",
    "text": "Uma mãe que amamenta exclusivamente seu bebê de 4 meses relata dor intensa, vermelhidão e calor em um dos seios, sendo diagnosticada com mastite. Ela questiona o pediatra sobre a segurança de continuar amamentando.\n\nSobre o aleitamento materno e suas contraindicações, assinale a alternativa INCORRETA:",
    "options": [
      "(A) A mastite não é uma contraindicação para a amamentação, devendo-se encorajar a mãe a continuar amamentando ou ordenhando o seio afetado para evitar o ingurgitamento e a progressão para abscesso.",
      "(B) O aleitamento materno exclusivo é recomendado até os 6 meses de idade, sendo desnecessária a introdução de água, chás ou sucos.",
      "(C) A infecção materna pelo vírus da imunodeficiência humana (HIV) é uma contraindicação absoluta ao aleitamento materno.",
      "(D) A mãe em uso de metronidazol para tratamento de infecção bacteriana deve suspender o aleitamento, pois o medicamento é excretado no leite em concentrações que podem ser prejudiciais ao lactente."
    ],
    "correctAnswer": 3,
    "explanation": "A questão pede a afirmativa INCORRETA. O metronidazol passa para o leite, mas em doses habituais (esquemas de 7 dias) é considerado compatível com a amamentação pelo Ministério da Saúde e pela SBP; recomenda-se apenas observar o lactente (fezes amolecidas, candidíase oral). A suspensão temporária, por 12–24 horas, só é sugerida após dose única alta (2 g). Portanto, a suspensão rotineira do aleitamento está errada.",
    "commentary": "Mastite (A): correta. Esvaziar a mama afetada (mamada ou ordenha) é parte do tratamento e previne abscesso; o leite não faz mal ao bebê.\n\nAleitamento exclusivo até 6 meses (B): correta. Até os 6 meses o leite materno supre a necessidade hídrica, mesmo em clima quente; água, chás e sucos são desnecessários e reduzem a ingestão de leite.\n\nHIV (C): correta para o Brasil. O Ministério da Saúde contraindica o aleitamento (e o aleitamento cruzado) e fornece fórmula infantil ao filho de mãe vivendo com HIV.",
    "reference": "Ministério da Saúde — Amamentação e uso de medicamentos e outras substâncias (2ª ed., 2014); Guia Alimentar para Crianças Brasileiras Menores de 2 Anos (2019)",
    "tags": [
      "aleitamento materno",
      "mastite",
      "medicamentos na amamentação",
      "HIV"
    ]
  },
  {
    "id": "hecihifa2026-22",
    "topography": "11",
    "module": "Pediatria",
    "text": "Recém-nascido de 5 dias, a termo, saudável, apresenta múltiplas pápulas eritematosas com centro amarelado disseminadas em tronco e face, sem acometimento palmoplantar. Exames laboratoriais prévios normais, RN em aleitamento materno exclusivo, sem sinais sistêmicos.\n\nEm relação a este quadro, assinale a alternativa CORRETA:",
    "options": [
      "(A) Trata-se de eritema tóxico neonatal, condição benigna e autolimitada, caracterizada histologicamente por infiltrado eosinofílico perifolicular.",
      "(B) O quadro descrito corresponde à melanose pustulosa transitória, devendo sempre ser investigado com culturas bacterianas.",
      "(C) Trata-se de miliária rubra, decorrente de obstrução ductal de glândulas sudoríparas, típica de áreas cobertas e de dobra.",
      "(D) É provável impetigo bolhoso neonatal, exigindo antibioticoterapia sistêmica devido ao risco de disseminação estafilocócica."
    ],
    "correctAnswer": 0,
    "explanation": "RN a termo, bem, nos primeiros dias de vida, com máculas eritematosas encimadas por pápulas/pústulas amareladas em face e tronco, poupando palmas e plantas: eritema tóxico neonatal. É a erupção pustulosa mais comum do período neonatal, benigna e autolimitada (desaparece em 1–2 semanas). O esfregaço ou a histologia mostram eosinófilos, em infiltrado ao redor do folículo piloso. Não requer tratamento.",
    "commentary": "Melanose pustulosa transitória (B): já está presente ao nascer, é mais comum em RN negros, tem pústulas sem base eritematosa que deixam máculas hiperpigmentadas e pode acometer palmas e plantas; é estéril e não exige culturas de rotina.\n\nMiliária rubra (C): surge em áreas cobertas e dobras, associada a calor excessivo; as lesões são pápulas eritematosas pequenas, sem o centro amarelado sobre base eritematosa larga.\n\nImpetigo bolhoso (D): causa bolhas flácidas que se rompem deixando áreas erosadas, com predileção por área de fralda e periumbilical; o RN descrito está bem e sem sinais de infecção.",
    "reference": "Tratado de Pediatria da Sociedade Brasileira de Pediatria; Nelson — Tratado de Pediatria (lesões cutâneas do recém-nascido)",
    "tags": [
      "eritema tóxico neonatal",
      "dermatologia neonatal",
      "recém-nascido",
      "neonatologia"
    ]
  },
  {
    "id": "hecihifa2026-23",
    "topography": "1.4",
    "topic": "Herpes simples",
    "module": "Pediatria",
    "text": "Pré-escolar de 3 anos apresenta febre, dor oral importante e múltiplas vesículas em língua, mucosa oral e gengiva, acompanhadas de halitose e linfonodomegalia cervical dolorosa. Em outro paciente da mesma creche, observou-se febre baixa, lesões vesiculosas em mucosa oral posterior e úlceras em mãos e pés.\n\nAssinale a alternativa CORRETA em relação ao diagnóstico diferencial e conduta:",
    "options": [
      "(A) O primeiro caso é compatível com herpangina por Coxsackie A, cujo tratamento específico é aciclovir.",
      "(B) O segundo caso é compatível com doença mão-pé-boca, cujo agente mais comum é o vírus Epstein-Barr.",
      "(C) O primeiro caso é compatível com estomatite herpética primária, cujo tratamento pode incluir aciclovir oral em casos graves para reduzir duração e complicações.",
      "(D) A doença mão-pé-boca tem alto risco de complicações renais, devendo sempre receber antibiótico profilático."
    ],
    "correctAnswer": 2,
    "explanation": "Primeiro caso: gengivoestomatite herpética primária (HSV-1) — febre alta, vesículas e úlceras em toda a cavidade oral anterior (língua, mucosa jugal e gengiva, com gengivite intensa), halitose, sialorreia e adenomegalia cervical dolorosa. O aciclovir oral, iniciado nas primeiras 72–96 horas, reduz a duração da febre, das lesões e da dificuldade de ingestão em casos moderados a graves.\n\nSegundo caso: doença mão-pé-boca (Coxsackie A16, enterovírus 71) — vesículas em orofaringe e lesões em mãos e pés.",
    "commentary": "Herpangina (A): acomete orofaringe posterior (palato mole, pilares, úvula), sem gengivite; e é causada por enterovírus, para os quais o aciclovir não tem ação.\n\nMão-pé-boca por Epstein-Barr (B): os agentes são enterovírus (Coxsackie A16, enterovírus 71, Coxsackie A6); o EBV causa mononucleose.\n\nComplicação renal e antibiótico (D): a doença é viral, geralmente benigna; as complicações raras são neurológicas (enterovírus 71) e cardiopulmonares, e antibiótico não tem indicação.",
    "reference": "Nelson — Tratado de Pediatria; Red Book (AAP) — Herpes simplex e enterovírus; Tratado de Pediatria da SBP",
    "tags": [
      "gengivoestomatite herpética",
      "doença mão-pé-boca",
      "herpangina",
      "infectologia pediátrica"
    ]
  },
  {
    "id": "hecihifa2026-24",
    "topography": "11",
    "topic": "Icterícia neonatal",
    "module": "Pediatria",
    "text": "Um recém-nascido de 38 semanas de idade gestacional, com 12 horas de vida, apresenta icterícia. A mãe é O+ e o RN é A+. O teste de Coombs direto é positivo e a bilirrubina total é de 10 mg/dL.\n\nDe acordo com o Tratado de Pediatria Nelson, qual a conduta MAIS adequada neste momento?",
    "options": [
      "(A) Iniciar fototerapia apenas se a bilirrubina total atingir 15 mg/dL, conforme as curvas de risco para RN a termo.",
      "(B) Iniciar fototerapia intensiva imediatamente, pois a icterícia nas primeiras 24 horas, associada à hemólise (Coombs positivo), indica alto risco de neurotoxicidade.",
      "(C) Realizar exsanguineotransfusão imediata, pois a incompatibilidade ABO é a causa mais comum de doença hemolítica grave no período neonatal.",
      "(D) Suspender o aleitamento materno e substituir por fórmula, pois o leite materno pode inibir a conjugação da bilirrubina."
    ],
    "correctAnswer": 1,
    "explanation": "Icterícia nas primeiras 24 horas de vida é sempre patológica. Aqui há incompatibilidade ABO (mãe O, RN A) com Coombs direto positivo: doença hemolítica, que é fator de risco para neurotoxicidade.\n\nBilirrubina total de 10 mg/dL com 12 horas de vida está acima do limiar de fototerapia para essa idade (nos nomogramas, o limiar para RN com fator de risco nessa idade fica bem abaixo de 10 mg/dL). Conduta: fototerapia intensiva imediata, controle seriado da bilirrubina, hidratação e aleitamento mantidos, com exsanguineotransfusão reservada se ultrapassar o limiar específico.",
    "commentary": "Esperar 15 mg/dL (A): os limiares variam com as horas de vida e os fatores de risco; 15 mg/dL é limiar para RN mais velho, não para 12 horas de vida com hemólise.\n\nExsanguineotransfusão imediata (C): é indicada quando a bilirrubina atinge o nível de exsanguineotransfusão para a idade ou há sinais de encefalopatia aguda; 10 mg/dL às 12 horas não atinge esse limiar. Além disso, a doença hemolítica ABO costuma ser mais leve que a por Rh.\n\nSuspender o aleitamento (D): a icterícia do leite materno é tardia (após a primeira semana) e não explica icterícia precoce com Coombs positivo; o aleitamento deve ser mantido.",
    "reference": "Nelson — Tratado de Pediatria; Diretriz da AAP para hiperbilirrubinemia neonatal (2022); SBP — Icterícia no recém-nascido com idade gestacional ≥ 35 semanas",
    "tags": [
      "icterícia neonatal",
      "doença hemolítica",
      "incompatibilidade ABO",
      "fototerapia",
      "neonatologia"
    ],
    "tip": "Icterícia nas primeiras 24 horas = patológica até prova em contrário."
  },
  {
    "id": "hecihifa2026-25",
    "topography": "11",
    "topic": "Asma infantil",
    "module": "Pediatria",
    "text": "Pré-escolar de 4 anos, com diagnóstico prévio de asma, é levado à emergência com sibilância difusa, uso de musculatura acessória e saturação de oxigênio de 90% em ar ambiente. A crise é classificada como moderada.\n\nQual a conduta INICIAL mais adequada?",
    "options": [
      "(A) Iniciar imediatamente corticoide inalatório de alta dose e aguardar a melhora clínica.",
      "(B) Administrar oxigênio suplementar para manter saturação > 92% e iniciar nebulização com agonista beta-2 de curta duração (SABA).",
      "(C) Iniciar sulfato de magnésio intravenoso, reservando o SABA para casos de crise grave.",
      "(D) Administrar SABA e iniciar imediatamente um curso de 5 dias de antibiótico oral, devido ao risco de pneumonia associada."
    ],
    "correctAnswer": 1,
    "explanation": "Na crise de asma, a primeira linha é: oxigênio para manter SpO₂ entre 92% e 95% em crianças, e broncodilatador de curta ação (salbutamol), preferencialmente com espaçador ou por nebulização, em doses repetidas a cada 20 minutos na primeira hora. Na crise moderada a grave, associa-se corticoide sistêmico precoce (prednisolona oral) e pode-se adicionar brometo de ipratrópio.",
    "commentary": "Corticoide inalatório (A): é medicação de controle (manutenção); não é a terapia inicial da crise, que exige broncodilatador e corticoide sistêmico.\n\nSulfato de magnésio (C): é adjuvante para crises graves que não respondem ao tratamento inicial; o SABA é a base do tratamento em qualquer gravidade.\n\nAntibiótico de rotina (D): a maioria das crises é desencadeada por vírus; antibiótico só com evidência de infecção bacteriana.",
    "reference": "GINA 2024 — Global Initiative for Asthma; Diretrizes da SBP para manejo da crise de asma na criança",
    "tags": [
      "asma",
      "crise de asma",
      "broncodilatador",
      "pneumologia pediátrica"
    ]
  },
  {
    "id": "hecihifa2026-26",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "Sobre os parâmetros do crescimento infantil, é INCORRETO afirmar que:",
    "options": [
      "(A) O peso ao nascer é influenciado por fatores genéticos e ambientais.",
      "(B) O perímetro cefálico deve ser acompanhado rotineiramente até os 2 anos de idade.",
      "(C) A estatura sofre influência genética, hormonal e nutricional.",
      "(D) A velocidade de crescimento não é um parâmetro importante no acompanhamento pediátrico."
    ],
    "correctAnswer": 3,
    "explanation": "A questão pede a INCORRETA. A velocidade de crescimento (cm/ano) é um dos parâmetros mais sensíveis do acompanhamento: uma criança pode estar dentro dos percentis e já mostrar desaceleração (cruzamento de canais), primeiro sinal de doenças crônicas, deficiência hormonal (GH, hipotireoidismo) ou desnutrição.",
    "commentary": "Peso ao nascer (A): correta — depende de fatores genéticos (potencial de crescimento) e ambientais (nutrição e saúde materna, tabagismo, função placentária).\n\nPerímetro cefálico até 2 anos (B): correta — a Caderneta da Criança prevê medida rotineira nos dois primeiros anos, período de maior crescimento cerebral; alterações sugerem micro ou macrocefalia.\n\nEstatura (C): correta — resulta do potencial genético (estatura-alvo familiar), modulado por hormônios (GH, IGF-1, tireoidianos, esteroides sexuais) e pela nutrição.",
    "reference": "Ministério da Saúde — Caderneta da Criança e Caderno de Atenção Básica nº 33 (Crescimento e Desenvolvimento); Tratado de Pediatria da SBP",
    "tags": [
      "crescimento",
      "puericultura",
      "velocidade de crescimento",
      "perímetro cefálico"
    ]
  },
  {
    "id": "hecihifa2026-27",
    "topography": "15",
    "topic": "Imunização",
    "module": "Pediatria",
    "text": "Um lactente de 12 meses recebe a vacina tríplice viral (sarampo, caxumba e rubéola). Os pais questionam sobre a aplicação da vacina contra a varicela.\n\nSobre a administração de vacinas de vírus vivos atenuados, assinale a alternativa CORRETA:",
    "options": [
      "(A) As vacinas de vírus vivos atenuados devem ser administradas simultaneamente ou com um intervalo mínimo de 28 dias (4 semanas) entre elas.",
      "(B) A vacina tríplice viral e a vacina contra a varicela não podem ser administradas no mesmo dia devido ao risco de interferência imunológica.",
      "(C) O intervalo de 30 dias é obrigatório apenas para vacinas orais de vírus vivos atenuados, como a rotavírus.",
      "(D) O intervalo de 4 semanas é necessário apenas se a criança tiver recebido imunoglobulina recentemente."
    ],
    "correctAnswer": 0,
    "explanation": "Vacinas injetáveis de vírus vivos atenuados (tríplice viral, varicela, febre amarela) podem ser dadas no mesmo dia; se não forem simultâneas, deve-se respeitar intervalo mínimo de 4 semanas (28–30 dias), porque a resposta imune à primeira pode reduzir a resposta à segunda.\n\nExceção do PNI: em menores de 2 anos, tríplice viral (ou tetraviral) e febre amarela não devem ser aplicadas no mesmo dia (preferir intervalo de 30 dias), por menor resposta quando coadministradas.",
    "commentary": "Tríplice viral e varicela no mesmo dia (B): podem ser aplicadas juntas; no calendário, aos 15 meses, usa-se inclusive a tetraviral (SCR + varicela).\n\nIntervalo só para vacinas orais (C): é o contrário — vacinas orais de vírus vivo (rotavírus, VOP) não exigem intervalo em relação às injetáveis.\n\nIntervalo só após imunoglobulina (D): imunoglobulina e hemoderivados exigem outro tipo de intervalo (de 3 a 11 meses, conforme o produto) antes de vacinas vivas; o intervalo de 4 semanas entre vacinas vivas injetáveis é regra geral.",
    "reference": "Ministério da Saúde — Manual de Normas e Procedimentos para Vacinação (2014) e Instrução Normativa do Calendário Nacional de Vacinação; SBIm",
    "tags": [
      "vacinação",
      "vacinas de vírus vivos",
      "tríplice viral",
      "varicela",
      "PNI"
    ]
  },
  {
    "id": "hecihifa2026-28",
    "topography": "9",
    "topic": "Trombocitopenias",
    "module": "Pediatria",
    "text": "Pré-escolar de 4 anos, previamente hígido, apresenta surgimento súbito de petéquias e equimoses, sem febre ou sinais sistêmicos. O hemograma revela plaquetopenia isolada (plaquetas = 15.000/mm³), com as demais séries normais, e há história de infecção viral há 2 semanas.\n\nQual o diagnóstico MAIS provável e qual a conduta inicial para este paciente?",
    "options": [
      "(A) Púrpura trombocitopênica imune (PTI); observação clínica e evitar traumas, pois a maioria dos casos é autolimitada.",
      "(B) Leucemia mieloide aguda (LMA); iniciar quimioterapia imediata.",
      "(C) Anemia aplásica; iniciar transfusão de plaquetas e imunossupressão.",
      "(D) Púrpura de Henoch-Schönlein (PHS); iniciar corticoide oral."
    ],
    "correctAnswer": 0,
    "explanation": "Criança bem, com início súbito de sangramento cutâneo, plaquetopenia isolada (demais séries e esfregaço normais), sem hepatoesplenomegalia nem adenomegalia, 2 a 3 semanas após infecção viral: PTI aguda da infância.\n\nCerca de 80% dos casos remitem espontaneamente em até 6 meses. Nas formas com sangramento apenas cutâneo, mesmo com plaquetas < 20.000/mm³, a conduta recomendada é observação, com orientação para evitar traumas e AINEs/AAS. Corticoide ou imunoglobulina ficam para sangramento mucoso significativo ou de risco.",
    "commentary": "LMA (B): costuma cursar com alterações em mais de uma série (anemia, leucocitose ou leucopenia, blastos), febre, palidez e visceromegalias; plaquetopenia isolada em criança bem fala contra.\n\nAnemia aplásica (C): cursa com pancitopenia, não plaquetopenia isolada.\n\nHenoch-Schönlein (D): é vasculite com púrpura palpável em membros inferiores e nádegas, artralgia e dor abdominal, mas com plaquetas normais.",
    "reference": "Diretrizes da American Society of Hematology para PTI (2019); Protocolo Clínico e Diretrizes Terapêuticas da Púrpura Trombocitopênica Imunológica (Ministério da Saúde)",
    "tags": [
      "púrpura trombocitopênica imune",
      "plaquetopenia",
      "hematologia pediátrica",
      "petéquias"
    ]
  },
  {
    "id": "hecihifa2026-29",
    "topography": "11",
    "topic": "Anemia ferropriva",
    "module": "Pediatria",
    "text": "Lactente de 18 meses, em aleitamento materno exclusivo e sem introdução de alimentos ricos em ferro, apresenta palidez e irritabilidade. O hemograma revela hemoglobina de 8,5 g/dL, VCM de 68 fL (baixo) e RDW de 18% (alto).\n\nQual o achado laboratorial a seguir é o MAIS precoce e sensível para o diagnóstico de deficiência de ferro, mesmo antes do desenvolvimento da anemia franca?",
    "options": [
      "(A) Reticulócitos aumentados.",
      "(B) VCM aumentado.",
      "(C) Ferritina sérica baixa.",
      "(D) Esferócitos no esfregaço."
    ],
    "correctAnswer": 2,
    "explanation": "A deficiência de ferro evolui em três fases: depleção dos estoques (ferritina cai), eritropoese deficiente em ferro (cai a saturação de transferrina, sobe a protoporfirina eritrocitária e o RDW) e, por fim, anemia microcítica e hipocrômica. A ferritina sérica, que reflete os estoques, é o primeiro marcador a se alterar.\n\nRessalva: como é proteína de fase aguda, pode estar falsamente normal na vigência de inflamação.",
    "commentary": "Reticulócitos aumentados (A): na ferropenia os reticulócitos estão normais ou baixos; aumentam na resposta ao tratamento ou em anemias hemolíticas.\n\nVCM aumentado (B): a ferropenia causa microcitose (VCM baixo), que é achado tardio; VCM alto sugere deficiência de B12/folato.\n\nEsferócitos (D): sugerem esferocitose hereditária ou hemólise imune, não ferropenia.",
    "reference": "SBP — Consenso sobre anemia ferropriva (2021); Nelson — Tratado de Pediatria",
    "tags": [
      "anemia ferropriva",
      "ferritina",
      "hematologia pediátrica",
      "nutrição infantil"
    ]
  },
  {
    "id": "hecihifa2026-30",
    "topography": "2.2",
    "topic": "Febre reumática",
    "module": "Pediatria",
    "text": "Um escolar de 8 anos apresenta poliartrite migratória e cardite. O diagnóstico de febre reumática (FR) é feito com base nos critérios de Jones revisados.\n\nQual dos achados abaixo é considerado um critério MAIOR de Jones?",
    "options": [
      "(A) Anemia.",
      "(B) Artrite migratória.",
      "(C) Febre persistente.",
      "(D) Proteinúria."
    ],
    "correctAnswer": 1,
    "explanation": "Critérios maiores de Jones (revisão AHA 2015): cardite (clínica ou subclínica no ecocardiograma), artrite (poliartrite migratória em população de baixo risco; em população de moderado/alto risco, como o Brasil, também monoartrite ou poliartralgia), coreia de Sydenham, eritema marginado e nódulos subcutâneos.\n\nCritérios menores: febre, artralgia, VHS/PCR elevados e PR alargado. O diagnóstico exige evidência de estreptococcia prévia mais 2 maiores, ou 1 maior + 2 menores.",
    "commentary": "Anemia (A): não faz parte dos critérios de Jones.\n\nFebre (C): é critério menor (≥ 38,5 °C em baixo risco; ≥ 38 °C em moderado/alto risco).\n\nProteinúria (D): não faz parte dos critérios.",
    "reference": "Critérios de Jones revisados — AHA (Gewitz et al., Circulation 2015); Diretrizes Brasileiras para o Diagnóstico, Tratamento e Prevenção da Febre Reumática (SBC/SBP/SBR)",
    "tags": [
      "febre reumática",
      "critérios de Jones",
      "cardite",
      "reumatologia pediátrica"
    ],
    "tip": "Maiores de Jones: cardite, artrite, coreia, eritema marginado e nódulos subcutâneos. Febre e artralgia são menores."
  },
  {
    "id": "hecihifa2026-31",
    "topography": "5.1",
    "topic": "Endometriose",
    "module": "Ginecologia e Obstetrícia",
    "text": "Casal vem à consulta buscando atendimento por infertilidade há 15 meses. A paciente, nuligesta, de 32 anos, tem ciclos regulares, ausência de comorbidades, mas refere dismenorreia intensa. O marido, de 45 anos, sem comorbidades e sem vícios, tem um filho saudável de outro relacionamento.\n\nSobre esse caso, é CORRETO afirmar que:",
    "options": [
      "(A) É necessário fazer um ultrassom transvaginal para verificar se a paciente ovula mensalmente.",
      "(B) Não é necessário coletar espermograma do marido, já que ele tem um filho saudável de outro relacionamento.",
      "(C) Dismenorreia intensa e infertilidade podem indicar endometriose.",
      "(D) Dois anos é um tempo adequado para atingir a gestação, considerando a idade da paciente e, por isso, o casal não tem indicação de realizar nenhuma investigação adicional no momento."
    ],
    "correctAnswer": 2,
    "explanation": "Infertilidade é a ausência de gestação após 12 meses de relações regulares sem contracepção (6 meses se a mulher tiver 35 anos ou mais). Com 15 meses, o casal já tem indicação de investigação completa, dos dois parceiros.\n\nDismenorreia intensa e progressiva em mulher com infertilidade é sinal clássico de endometriose, presente em até metade das mulheres inférteis. Investigação: exame físico, ultrassom transvaginal com preparo intestinal ou ressonância para mapeamento.",
    "commentary": "Ultrassom para ver ovulação (A): ciclos regulares já indicam ovulação na maioria dos casos; se necessário, confirma-se com progesterona de fase lútea. A monitorização ultrassonográfica seriada não é obrigatória.\n\nDispensar espermograma (B): paternidade prévia não garante fertilidade atual (idade, varicocele, infecções, hábitos mudam ao longo do tempo); o espermograma faz parte da investigação básica de todo casal.\n\nAguardar 2 anos (D): o critério é 12 meses; com 15 meses e sintoma sugestivo de endometriose, a investigação já está indicada.",
    "reference": "Diretriz ASRM — Fertility evaluation of infertile women (2021); FEBRASGO — Manual de Reprodução Humana",
    "tags": [
      "infertilidade",
      "endometriose",
      "dismenorreia",
      "reprodução humana"
    ]
  },
  {
    "id": "hecihifa2026-32",
    "topography": "5.1",
    "topic": "Infertilidade",
    "module": "Ginecologia e Obstetrícia",
    "text": "Um paciente apresenta espermograma com as seguintes características:\n• Volume: 3 mL\n• Concentração: 12 milhões/mL (referência OMS 2021: ≥ 16 milhões/mL)\n• Motilidade (A+B): 40% (referência: ≥ 30%)\n• Morfologia estrita de Kruger: 1% de formas normais (referência: ≥ 4%)\n\nCom base nesse caso hipotético, é CORRETO afirmar que o laudo do exame é o de:",
    "options": [
      "(A) Oligoastenoteratozoospermia.",
      "(B) Oligoteratozoospermia.",
      "(C) Oligoastenozoospermia.",
      "(D) Astenospermia."
    ],
    "correctAnswer": 1,
    "explanation": "Comparando com os valores de referência do enunciado:\n• Concentração 12 milhões/mL < 16 → oligozoospermia.\n• Motilidade progressiva 40% ≥ 30% → normal (não há astenozoospermia).\n• Formas normais 1% < 4% → teratozoospermia.\n\nLaudo: oligoteratozoospermia.",
    "commentary": "Oligoastenoteratozoospermia (A): incluiria astenozoospermia, mas a motilidade (40%) está acima do limite de 30%.\n\nOligoastenozoospermia (C): também inclui astenozoospermia, que não existe aqui, e omite a teratozoospermia.\n\nAstenospermia (D): a motilidade é normal; as alterações são de concentração e morfologia.",
    "reference": "OMS — WHO Laboratory Manual for the Examination and Processing of Human Semen, 6ª edição (2021)",
    "tags": [
      "espermograma",
      "infertilidade masculina",
      "oligozoospermia",
      "teratozoospermia"
    ]
  },
  {
    "id": "hecihifa2026-33",
    "topography": "5.1",
    "topic": "Síndrome dos ovários policísticos",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente com diagnóstico de síndrome dos ovários policísticos apresenta hirsutismo moderado e acne persistente, apesar do uso de contraceptivo oral combinado por 6 meses.\n\nQual das seguintes medicações pode ser considerada como terapia adjuvante mais APROPRIADA para melhorar esses sintomas?",
    "options": [
      "(A) Letrozol.",
      "(B) Inositol.",
      "(C) Espironolactona.",
      "(D) Metformina."
    ],
    "correctAnswer": 2,
    "explanation": "Na SOP, o hirsutismo é tratado primeiro com contraceptivo oral combinado (aumenta a SHBG e suprime o LH, reduzindo os androgênios livres). Como o ciclo do pelo é longo, avalia-se a resposta após 6 meses. Se a resposta for insuficiente, associa-se um antiandrogênico — a espironolactona (bloqueia o receptor androgênico e inibe a 5-alfa-redutase), sempre com contracepção eficaz pelo risco de feminização de feto masculino. Medidas cosméticas (laser, depilação) são complementares.",
    "commentary": "Letrozol (A): inibidor da aromatase usado para indução da ovulação em mulheres com SOP que desejam engravidar; não trata hirsutismo.\n\nInositol (B): tem efeito sobre resistência insulínica e ciclo, mas com evidência fraca e sem efeito antiandrogênico relevante.\n\nMetformina (D): melhora a resistência insulínica e o perfil metabólico, mas tem pouco efeito sobre hirsutismo e acne; não é o adjuvante de escolha para sintomas androgênicos.",
    "reference": "Diretriz Internacional Baseada em Evidências para SOP (Teede et al., 2023); FEBRASGO — Síndrome dos Ovários Policísticos (série Orientações e Recomendações)",
    "tags": [
      "síndrome dos ovários policísticos",
      "hirsutismo",
      "espironolactona",
      "hiperandrogenismo"
    ]
  },
  {
    "id": "hecihifa2026-34",
    "topography": "11",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma menina de 7 anos é diagnosticada com puberdade precoce central idiopática.\n\nQual dos seguintes achados laboratoriais é MAIS consistente com essa condição?",
    "options": [
      "(A) Níveis elevados de sulfato de deidroepiandrosterona (SDHEA).",
      "(B) Níveis suprimidos de LH e FSH após teste de estímulo com GnRH.",
      "(C) Níveis elevados de estradiol e níveis suprimidos de LH e FSH.",
      "(D) Níveis elevados de LH e FSH basais e resposta aumentada ao teste de estímulo com GnRH."
    ],
    "correctAnswer": 3,
    "explanation": "Puberdade precoce central (dependente de gonadotrofinas) decorre da ativação precoce do eixo hipotálamo-hipófise-gonadal. Laboratorialmente: LH basal em níveis puberais (o marcador mais útil, com ensaios ultrassensíveis) e resposta puberal, com pico de LH elevado, ao teste de estímulo com GnRH ou análogo. O estradiol se eleva secundariamente, e a idade óssea está avançada.",
    "commentary": "SDHEA elevado (A): indica produção adrenal de androgênios (adrenarca precoce, hiperplasia adrenal congênita, tumor adrenal), não ativação do eixo gonadal.\n\nLH e FSH suprimidos após GnRH (B): é o padrão da puberdade precoce periférica, em que esteroides sexuais de fonte autônoma bloqueiam a hipófise por retroalimentação negativa.\n\nEstradiol alto com gonadotrofinas suprimidas (C): também é puberdade periférica (cistos ovarianos autônomos, tumores produtores de estrogênio, síndrome de McCune-Albright).",
    "reference": "Consenso Brasileiro de Puberdade Precoce (SBEM/SBP); FEBRASGO — Ginecologia Infanto-Puberal",
    "tags": [
      "puberdade precoce",
      "teste do GnRH",
      "endocrinologia pediátrica",
      "ginecologia infanto-puberal"
    ]
  },
  {
    "id": "hecihifa2026-35",
    "topography": "5.1",
    "topic": "Climatério e menopausa",
    "module": "Ginecologia e Obstetrícia",
    "text": "O climatério abrange a transição em que o eixo hipotálamo-hipófise-gonadal sofre disfunções.\n\nQual das seguintes opções descreve CORRETAMENTE a fisiopatologia do fogacho (sintoma vasomotor — VMS) e a conduta terapêutica de PRIMEIRA LINHA, conforme as diretrizes atuais?",
    "options": [
      "(A) O fogacho resulta do excesso de estrogênio que atua no centro termorregulador hipotalâmico, aumentando o ponto de ajuste. A terapia de primeira linha para sintomas vasomotores moderados a graves é a venlafaxina.",
      "(B) O fogacho é causado pela redução da produção de progesterona, resultando em instabilidade do ponto de ajuste termorregulador. A conduta de primeira linha é a fitoterapia com isoflavonas de soja, devido ao baixo risco.",
      "(C) O fogacho decorre da instabilidade do centro termorregulador hipotalâmico (redução do ponto de ajuste térmico), que está relacionada à deficiência de estrogênio e à disfunção de neurotransmissores (como a noradrenalina e a serotonina). A terapia de primeira linha para sintomas moderados a graves, na ausência de contraindicações, é a terapia hormonal (TH) com estrogênio.",
      "(D) O fogacho é desencadeado pela elevação do hormônio folículo-estimulante (FSH), que age diretamente nos vasos sanguíneos. A conduta de primeira linha deve ser sempre a reposição de estrogênio para melhorar a função vascular."
    ],
    "correctAnswer": 2,
    "explanation": "Com a queda do estrogênio, a zona termoneutra do hipotálamo se estreita, em associação com alterações de noradrenalina, serotonina e da via KNDy (neurocinina B). Pequenas elevações da temperatura central passam a disparar mecanismos de dissipação de calor: vasodilatação cutânea, sudorese e calor súbito — o fogacho.\n\nA terapia hormonal com estrogênio (associado a progestagênio em mulher com útero) é o tratamento mais eficaz e de primeira linha para sintomas vasomotores moderados a graves, idealmente iniciada antes dos 60 anos ou até 10 anos após a menopausa, na ausência de contraindicações.",
    "commentary": "Excesso de estrogênio / venlafaxina (A): o fogacho decorre da deficiência, não do excesso de estrogênio. A venlafaxina é alternativa não hormonal para quem tem contraindicação à TH, não primeira linha.\n\nProgesterona / isoflavonas (B): o mecanismo central é a deficiência de estrogênio; isoflavonas têm eficácia pequena e inconsistente.\n\nFSH agindo nos vasos (D): o FSH elevado é marcador da falência ovariana, não o causador do fogacho; e a TH não deve ser 'sempre' indicada — há contraindicações (câncer de mama, tromboembolismo, doença hepática ativa).",
    "reference": "The Menopause Society — Position Statement on Hormone Therapy (2022); FEBRASGO / SOBRAC — Consenso Brasileiro de Terapêutica Hormonal da Menopausa",
    "tags": [
      "climatério",
      "fogacho",
      "terapia hormonal",
      "menopausa"
    ]
  },
  {
    "id": "hecihifa2026-36",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Qual é o PRINCIPAL objetivo da cardiotocografia (CTG) anteparto, realizada no terceiro trimestre da gestação?",
    "options": [
      "(A) Avaliar a maturidade pulmonar fetal.",
      "(B) Medir o volume de líquido amniótico.",
      "(C) Detectar anomalias congênitas estruturais.",
      "(D) Avaliar o bem-estar fetal por meio da frequência cardíaca e sua relação com a contratilidade uterina."
    ],
    "correctAnswer": 3,
    "explanation": "A cardiotocografia registra ao mesmo tempo a frequência cardíaca fetal e as contrações uterinas (e os movimentos fetais). Avalia linha de base, variabilidade, acelerações e desacelerações, que refletem a oxigenação e a integridade do controle autonômico do coração fetal. É, portanto, um teste de vitalidade (bem-estar) fetal.",
    "commentary": "Maturidade pulmonar (A): era avaliada por testes no líquido amniótico (relação lecitina/esfingomielina), não pela CTG.\n\nLíquido amniótico (B): é medido pela ultrassonografia (índice de líquido amniótico ou maior bolsão), componente do perfil biofísico fetal.\n\nAnomalias estruturais (C): são rastreadas pela ultrassonografia morfológica, não pela CTG.",
    "reference": "FEBRASGO — Avaliação da vitalidade fetal anteparto (Protocolo FEBRASGO de Obstetrícia); Zugaib — Obstetrícia",
    "tags": [
      "cardiotocografia",
      "vitalidade fetal",
      "pré-natal",
      "obstetrícia"
    ]
  },
  {
    "id": "hecihifa2026-37",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 35 anos, G2PV1, IG de 36 semanas e 5 dias, com diagnóstico de pré-eclâmpsia grave. Foi indicado o uso do sulfato de magnésio para a prevenção de convulsões (eclâmpsia).\n\nSobre o manejo da intoxicação por sulfato de magnésio, qual achado clínico é o PRIMEIRO a se alterar, indicando nível sérico tóxico, e qual é o antídoto IMEDIATO?",
    "options": [
      "(A) Diminuição da frequência respiratória; gluconato de cálcio.",
      "(B) Hipotensão arterial; gluconato de sódio.",
      "(C) Perda do reflexo patelar; gluconato de cálcio.",
      "(D) Oligúria; gluconato de sódio."
    ],
    "correctAnswer": 2,
    "explanation": "A toxicidade do magnésio progride conforme o nível sérico: abolição do reflexo patelar (cerca de 8–10 mEq/L), depois depressão respiratória (cerca de 12 mEq/L) e, em níveis mais altos, parada cardíaca. Por isso, antes de cada dose de manutenção, checam-se reflexo patelar presente, frequência respiratória ≥ 12–16 irpm e diurese ≥ 25–30 mL/h.\n\nO antídoto é o gluconato de cálcio a 10%, 10 mL (1 g) IV lento, em cerca de 3 minutos.",
    "commentary": "Diminuição da frequência respiratória (A): o antídoto está certo, mas a depressão respiratória surge em níveis mais altos, depois da perda do reflexo patelar.\n\nHipotensão / gluconato de sódio (B): hipotensão não é o sinal precoce monitorado, e gluconato de sódio não é antídoto.\n\nOligúria / gluconato de sódio (D): a oligúria não é sinal de intoxicação, e sim fator de risco para acúmulo (o magnésio é eliminado pelos rins); e o antídoto está errado.",
    "reference": "Ministério da Saúde — Manual de Gestação de Alto Risco (2022); FEBRASGO — Pré-eclâmpsia nos seus diversos aspectos (2017); RBEHG — Pré-eclâmpsia/eclâmpsia",
    "tags": [
      "sulfato de magnésio",
      "pré-eclâmpsia",
      "eclâmpsia",
      "gluconato de cálcio"
    ],
    "tip": "Primeiro sinal de intoxicação por Mg: some o reflexo patelar. Antídoto: gluconato de cálcio."
  },
  {
    "id": "hecihifa2026-38",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Um dos mecanismos fisiológicos mais importantes que levam ao início do trabalho de parto é a alteração na relação entre hormônios esteroides.\n\nQual dos seguintes eventos bioquímicos é NECESSÁRIO para o início das contrações uterinas e é característico do parto a termo?",
    "options": [
      "(A) Aumento da concentração de progesterona, promovendo relaxamento uterino.",
      "(B) Diminuição da expressão de receptores de ocitocina no miométrio.",
      "(C) Aumento da relação estrogênio/progesterona, resultando na ativação de enzimas que produzem prostaglandinas e na elevação dos receptores de ocitocina.",
      "(D) Diminuição dos níveis de cortisol fetal, inibindo a cascata de citocinas inflamatórias."
    ],
    "correctAnswer": 2,
    "explanation": "Ao final da gestação, o eixo hipotálamo-hipófise-adrenal fetal aumenta a produção de cortisol e de SDHEA. O CRH placentário estimula a adrenal fetal; o SDHEA é convertido pela placenta em estrogênios. Ocorre a 'retirada funcional' da progesterona (mudança de receptores), com aumento da relação estrogênio/progesterona.\n\nIsso ativa o miométrio: aumento dos receptores de ocitocina e das junções comunicantes (conexina 43) e maior síntese de prostaglandinas pelas membranas e decídua, levando às contrações coordenadas do trabalho de parto.",
    "commentary": "Aumento da progesterona (A): a progesterona mantém a quiescência uterina; o parto exige a queda da sua ação funcional.\n\nMenos receptores de ocitocina (B): ocorre o oposto — os receptores aumentam muito no miométrio a termo.\n\nQueda do cortisol fetal (D): o cortisol fetal aumenta ao final da gestação e participa do desencadeamento do parto (estimula a síntese placentária de CRH e de prostaglandinas).",
    "reference": "Zugaib — Obstetrícia (Fisiologia do parto); Williams Obstetrics, 26ª edição",
    "tags": [
      "fisiologia do parto",
      "trabalho de parto",
      "prostaglandinas",
      "ocitocina"
    ]
  },
  {
    "id": "hecihifa2026-39",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "De acordo com as diretrizes brasileiras de rastreamento do câncer do colo do útero, uma paciente de 25 anos, após dois exames citopatológicos (Papanicolaou) anuais consecutivos negativos, passa a realizar o rastreamento a cada três anos. No exame realizado aos 29 anos, o resultado é ASC-US (células escamosas atípicas de significado indeterminado).\n\nQual é a conduta clinicamente MAIS apropriada e recomendada para essa paciente, considerando o seu risco e a idade?",
    "options": [
      "(A) Realizar a colposcopia imediata, devido à presença de atipias.",
      "(B) Repetir o exame citopatológico em 6 meses, independentemente da faixa etária, realizando também a pesquisa de HPV de alto risco (co-testing) e, se positiva, indicar a colposcopia.",
      "(C) Iniciar tratamento medicamentoso com antibióticos e antifúngicos, repetindo o exame em 12 meses.",
      "(D) Repetir o exame citopatológico em 3 anos, pois para a faixa etária abaixo de 30 anos o resultado ASC-US é considerado de baixo risco."
    ],
    "correctAnswer": 2,
    "explanation": "Pelas Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero (INCA, 2016), a conduta no ASC-US depende da idade:\n• Menores de 25 anos: repetir a citologia em 3 anos.\n• 25 a 29 anos: repetir a citologia em 12 meses.\n• 30 anos ou mais: repetir em 6 meses.\nDois resultados ASC-US consecutivos (ou lesão mais grave) levam à colposcopia.\n\nA paciente tem 29 anos, logo a conduta é repetir a citologia em 12 meses — elemento presente apenas na alternativa C, que a banca considerou correta.",
    "commentary": "Colposcopia imediata (A): para ASC-US isolado não é indicada; fica para ASC-H, lesões de alto grau ou ASC-US persistente.\n\nRepetir em 6 meses com co-teste (B): 6 meses é o intervalo para 30 anos ou mais, e o co-teste não faz parte do protocolo de 2016 do SUS.\n\nRepetir em 3 anos (D): esse intervalo é para menores de 25 anos; aos 29 anos, a repetição é em 12 meses.\n\nGabarito discutível: a diretriz não recomenda tratar com antibióticos ou antifúngicos antes de repetir a citologia — tratamento só se houver infecção identificada (como vaginose ou candidíase sintomática), que o enunciado não descreve. A banca aceitou C pelo intervalo de 12 meses. Note também que o novo programa do Ministério da Saúde (a partir de 2024) passa a usar o teste de DNA-HPV como rastreamento primário, com outro fluxo.",
    "reference": "INCA — Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero (2ª ed., 2016); Ministério da Saúde — Diretrizes para rastreamento com teste de DNA-HPV (2024)",
    "tags": [
      "câncer do colo do útero",
      "rastreamento",
      "ASC-US",
      "citopatológico",
      "INCA"
    ],
    "alert": "Gabarito oficial discutível: o intervalo de 12 meses está correto para ASC-US entre 25 e 29 anos, mas tratar empiricamente com antibióticos e antifúngicos antes de repetir o exame não é recomendado pela diretriz do INCA."
  },
  {
    "id": "hecihifa2026-40",
    "topography": "5.2",
    "topic": "Diagnóstico de gravidez",
    "module": "Ginecologia e Obstetrícia",
    "text": "Os sinais e sintomas de gravidez são tradicionalmente classificados em presunção, probabilidade e certeza.\n\nQual das alternativas a seguir apresenta um achado que é classificado como SINAL DE PROBABILIDADE de gravidez?",
    "options": [
      "(A) Náuseas e vômitos matinais.",
      "(B) Sinal de Hegar (amolecimento do istmo uterino).",
      "(C) Percepção dos movimentos fetais pela gestante.",
      "(D) Visualização do feto no ultrassom."
    ],
    "correctAnswer": 1,
    "explanation": "Sinais de probabilidade são alterações do útero e do colo percebidas pelo examinador: sinal de Hegar (amolecimento do istmo, que permite aproximar os dedos do toque bimanual), Goodell (amolecimento do colo), Piskacek (assimetria uterina pela implantação), Nobile-Budin (preenchimento do fundo de saco lateral), aumento do volume uterino e o beta-hCG positivo.",
    "commentary": "Náuseas e vômitos (A): são sintomas de presunção — referidos pela gestante e com várias outras causas.\n\nPercepção de movimentos fetais pela gestante (C): também é de presunção, por ser subjetiva. Já a percepção dos movimentos pelo examinador é sinal de certeza.\n\nFeto no ultrassom (D): é sinal de certeza, assim como os batimentos cardíacos fetais (sonar/ultrassom) e a palpação de partes fetais.",
    "reference": "Zugaib — Obstetrícia (Diagnóstico de gravidez); Rezende — Obstetrícia Fundamental",
    "tags": [
      "diagnóstico de gravidez",
      "sinal de Hegar",
      "propedêutica obstétrica",
      "obstetrícia"
    ]
  },
  {
    "id": "hecihifa2026-41",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Dois municípios de uma mesma Região de Saúde negociam metas assistenciais e responsabilidades, usando o Mapa da Saúde e um instrumento jurídico para formalização.\n\nBaseado no Decreto nº 7.508, de 28 de junho de 2011, é CORRETO afirmar que:",
    "options": [
      "(A) O COAP fornece base para pactuar responsabilidades interfederativas e metas, à luz do Mapa da Saúde regional.",
      "(B) A carteira de serviços locais substitui o Mapa da Saúde para fins de regionalização.",
      "(C) A regulação estadual torna dispensável o COAP, desde que haja teto financeiro municipal.",
      "(D) O Mapa da Saúde é exclusivo da União e não deve orientar decisões regionais."
    ],
    "correctAnswer": 0,
    "explanation": "O Decreto 7.508/2011, que regulamenta a Lei 8.080/90, criou o Contrato Organizativo da Ação Pública da Saúde (COAP): acordo entre os entes federativos de uma Região de Saúde para organizar a rede, definindo responsabilidades, indicadores, metas, recursos e formas de avaliação.\n\nO Mapa da Saúde — descrição geográfica da distribuição de recursos, ações e serviços, considerando capacidade instalada, investimentos e desempenho — é a base do planejamento regional e das pactuações do COAP.",
    "commentary": "Carteira de serviços substitui o Mapa (B): a carteira de serviços (RENASES) e o Mapa da Saúde são instrumentos complementares; um não substitui o outro.\n\nRegulação dispensa o COAP (C): o decreto não prevê essa dispensa; regulação e teto financeiro não substituem a contratualização interfederativa.\n\nMapa exclusivo da União (D): o Mapa da Saúde é usado por todos os entes e serve justamente para orientar o planejamento e as decisões regionais.",
    "reference": "Decreto nº 7.508, de 28 de junho de 2011; Lei nº 8.080/1990",
    "tags": [
      "decreto 7.508",
      "COAP",
      "regionalização",
      "SUS",
      "mapa da saúde"
    ]
  },
  {
    "id": "hecihifa2026-42",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Diante de um surto de gastroenterite em um evento com mais de mil pessoas, uma equipe local inicia investigação. Considere as afirmativas abaixo e assinale V para as verdadeiras e F para as falsas, para investigação de surtos.\n\n( ) Definir caso (suspeito/provável/confirmado) e construir curva epidêmica orienta hipóteses de fonte e modo de transmissão.\n( ) Medidas de controle iniciais devem aguardar confirmação laboratorial para evitar ações desnecessárias.\n( ) Entrevistas padronizadas e linhas do tempo por exposição auxiliam na identificação de alimento implicado.\n( ) O relatório final deve incluir lições aprendidas e recomendações operacionais.\n\nAssinale a sequência CORRETA de respostas.",
    "options": [
      "(A) V – F – V – F",
      "(B) V – F – V – V",
      "(C) F – V – V – V",
      "(D) V – V – F – V"
    ],
    "correctAnswer": 1,
    "explanation": "1ª (V): a definição de caso padroniza quem entra na investigação, e a curva epidêmica mostra o padrão (fonte comum pontual, contínua ou propagada) e sugere o período de exposição.\n\n2ª (F): medidas de controle iniciais (recolher o alimento suspeito, interromper a produção, orientar higiene) devem ser tomadas assim que houver hipótese plausível, sem esperar o laboratório.\n\n3ª (V): questionários padronizados sobre o que cada pessoa consumiu permitem calcular taxas de ataque por alimento e apontar o veículo provável.\n\n4ª (V): o relatório final documenta a investigação e traz recomendações e lições aprendidas para prevenir novos surtos.",
    "commentary": "A (V–F–V–F): considera falsa a afirmativa sobre o relatório final, que é correta.\n\nC (F–V–V–V): inverte as duas primeiras — definição de caso e curva epidêmica são etapas básicas, e controle não deve esperar o laboratório.\n\nD (V–V–F–V): aceita a espera pelo laboratório (errado) e rejeita as entrevistas padronizadas (que são essenciais).",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde (6ª ed., 2023); Manual Integrado de Vigilância, Prevenção e Controle de Doenças Transmitidas por Alimentos",
    "tags": [
      "investigação de surto",
      "epidemiologia",
      "curva epidêmica",
      "doenças transmitidas por alimentos"
    ]
  },
  {
    "id": "hecihifa2026-43",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "São afirmações compatíveis com a notificação compulsória, EXCETO:",
    "options": [
      "(A) Alguns agravos exigem notificação imediata, como sarampo, rubéola e caso grave internado ou óbito por varicela.",
      "(B) A oportunidade da notificação é definida por prazos oficiais, devendo o serviço acionar o fluxo local de vigilância conforme o agravo.",
      "(C) A notificação visa à oportunidade de medidas de controle e vigilância.",
      "(D) A notificação depende de confirmação laboratorial prévia para ser registrada."
    ],
    "correctAnswer": 3,
    "explanation": "A questão pede a afirmativa falsa. A notificação compulsória é feita diante da SUSPEITA do agravo, sem esperar confirmação laboratorial. Esperar a confirmação atrasaria as medidas de controle (bloqueio vacinal, quimioprofilaxia, investigação de contatos), que dependem de oportunidade.",
    "commentary": "Notificação imediata de sarampo, rubéola e varicela grave/óbito (A): verdadeira — constam da Lista Nacional como de notificação imediata (em até 24 horas).\n\nPrazos oficiais e fluxo local (B): verdadeira — a portaria define notificação imediata (até 24 horas) ou semanal, conforme o agravo.\n\nObjetivo de oportunidade (C): verdadeira — esse é o propósito central da notificação.",
    "reference": "Portaria GM/MS nº 217/2023 (Lista Nacional de Notificação Compulsória) e Portaria de Consolidação nº 4/2017; Guia de Vigilância em Saúde",
    "tags": [
      "notificação compulsória",
      "vigilância epidemiológica",
      "sarampo",
      "SINAN"
    ]
  },
  {
    "id": "hecihifa2026-44",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Suspeita-se que a exposição ocupacional a solvente orgânico esteja associada a uma neuropatia periférica rara. Há orçamento limitado e interesse inicial em estimativa de associação.\n\nAssinale a alternativa que apresenta o delineamento de estudo MAIS apropriado neste caso.",
    "options": [
      "(A) Caso-controle com definição padronizada de caso e controles do mesmo ambiente laboral.",
      "(B) Ensaio clínico randomizado por cluster.",
      "(C) Coorte prospectiva com seguimento.",
      "(D) Estudo transversal de satisfação com o trabalho."
    ],
    "correctAnswer": 0,
    "explanation": "Doença rara + orçamento limitado + objetivo de estimar associação com uma exposição: o desenho ideal é o caso-controle. Parte-se dos doentes (casos) e de não doentes comparáveis (controles, idealmente da mesma população de origem, aqui o mesmo ambiente laboral) e compara-se a frequência de exposição prévia ao solvente. A medida de associação é a odds ratio. É rápido, barato e eficiente para desfechos raros.",
    "commentary": "Ensaio clínico randomizado (B): seria antiético expor trabalhadores deliberadamente a um agente possivelmente tóxico, além de caro.\n\nCoorte prospectiva (C): para desfecho raro exigiria acompanhar muitos expostos por longo tempo — caro e demorado.\n\nTransversal de satisfação (D): não mede a exposição ao solvente nem o desfecho de interesse.",
    "reference": "Medronho — Epidemiologia (2ª ed.); Rouquayrol & Almeida Filho — Epidemiologia & Saúde",
    "tags": [
      "epidemiologia",
      "estudo caso-controle",
      "desenhos de estudo",
      "saúde do trabalhador"
    ],
    "tip": "Doença rara → caso-controle. Exposição rara → coorte."
  },
  {
    "id": "hecihifa2026-45",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Paciente com diabetes mellitus e hipertensão evolui com infarto agudo do miocárdio extenso, seguido de choque cardiogênico e parada cardiorrespiratória. Na Declaração de Óbito, a causa básica deve corresponder ________________, devendo a parte I descrever a cadeia causal em sequência temporal, culminando no óbito.\n\nAssinale a alternativa que preenche CORRETAMENTE a lacuna do texto.",
    "options": [
      "(A) ao último evento terminal.",
      "(B) à doença ou condição que iniciou a cadeia de eventos.",
      "(C) à comorbidade de maior prevalência populacional.",
      "(D) à condição mais frequentemente registrada durante a internação, independentemente da relação causal."
    ],
    "correctAnswer": 1,
    "explanation": "Pela OMS, causa básica é a doença ou lesão que iniciou a cadeia de acontecimentos patológicos que levou diretamente à morte. Ela é registrada na última linha preenchida da parte I da Declaração de Óbito, e as linhas acima trazem as consequências até a causa terminal.\n\nNo caso, uma forma de preenchimento seria: a) choque cardiogênico; b) infarto agudo do miocárdio. Diabetes e hipertensão, que contribuíram mas não iniciaram diretamente a cadeia descrita, podem ir na parte II (o médico pode também colocá-los na sequência, conforme julgamento clínico). Parada cardiorrespiratória não deve ser registrada, pois é modo de morrer.",
    "commentary": "Último evento terminal (A): a causa terminal vai na primeira linha (a) da parte I; não é a causa básica — e parada cardiorrespiratória sequer deve constar.\n\nComorbidade mais prevalente (C): a causa básica é definida pela relação causal no indivíduo, não pela frequência na população.\n\nCondição mais registrada na internação (D): o critério é causal e cronológico, não a frequência de registros.",
    "reference": "Ministério da Saúde — Declaração de Óbito: manual de instruções para preenchimento (2022); CID-10, volume 2 (regras de seleção da causa básica)",
    "tags": [
      "declaração de óbito",
      "causa básica",
      "mortalidade",
      "SIM"
    ]
  },
  {
    "id": "hecihifa2026-46",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "São atribuições e boas práticas coerentes com a Vigilância Sanitária de medicamentos, EXCETO:",
    "options": [
      "(A) Notificação de eventos adversos e queixas técnicas ao VigiMed, com análise de causalidade.",
      "(B) Inspeção de Boas Práticas de Fabricação e controle pós-mercado.",
      "(C) Dispensação de antibióticos, sem retenção de receita, para agilizar acesso em zonas rurais.",
      "(D) Adoção de alertas de segurança e recolhimentos, quando evidências indicam risco."
    ],
    "correctAnswer": 2,
    "explanation": "A questão pede a prática incompatível. Desde a RDC 20/2011 da Anvisa, antimicrobianos só podem ser dispensados mediante receita em duas vias, com retenção de uma via na farmácia — medida de controle da resistência antimicrobiana. Não existe exceção para zonas rurais.",
    "commentary": "VigiMed (A): compatível — é o sistema da Anvisa para notificação de eventos adversos e queixas técnicas (farmacovigilância).\n\nBoas Práticas de Fabricação e pós-mercado (B): compatível — inspeção de fabricantes e monitoramento após o registro são funções centrais da vigilância sanitária.\n\nAlertas e recolhimentos (D): compatível — diante de risco, a Anvisa emite alertas, suspende lotes e determina recolhimentos.",
    "reference": "Lei nº 9.782/1999 (Sistema Nacional de Vigilância Sanitária); Anvisa — RDC nº 20/2011 (controle de antimicrobianos); Anvisa — VigiMed",
    "tags": [
      "vigilância sanitária",
      "vigilância de medicamentos",
      "farmacovigilância",
      "antimicrobianos"
    ]
  },
  {
    "id": "hecihifa2026-47",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Considere as afirmativas abaixo sobre os Sistemas de Informação em Saúde e assinale V para as verdadeiras e F para as falsas.\n\n( ) O SIM registra óbitos e respectivas causas, permitindo análises de mortalidade.\n( ) O SIH/SUS contempla autorizações de internação hospitalar do SUS; não cobre integralmente atendimentos ambulatoriais/APS.\n( ) O SINAN reúne agravos de notificação; não substitui o SIM para estatísticas de mortalidade.\n( ) O SIVEP-Gripe abrange SRAG por influenza/COVID-19, incluindo casos hospitalizados e óbitos.\n\nAssinale a correlação CORRETA.",
    "options": [
      "(A) V – F – V – V",
      "(B) V – V – F – V",
      "(C) V – V – V – V",
      "(D) F – V – V – F"
    ],
    "correctAnswer": 2,
    "explanation": "Todas são verdadeiras:\n• SIM (Sistema de Informações sobre Mortalidade): alimentado pela Declaração de Óbito, é a base das estatísticas de mortalidade por causa.\n• SIH/SUS: alimentado pela AIH, registra internações pagas pelo SUS; o atendimento ambulatorial fica no SIA e a APS no SISAB/e-SUS APS.\n• SINAN: registra agravos de notificação compulsória; os óbitos registrados nele não substituem o SIM como fonte oficial de mortalidade.\n• SIVEP-Gripe: vigilância da síndrome respiratória aguda grave (SRAG) hospitalizada e dos óbitos por SRAG, incluindo influenza e COVID-19.",
    "commentary": "A (V–F–V–V): considera falso o SIH, que está corretamente descrito.\n\nB (V–V–F–V): considera falsa a afirmativa sobre o SINAN, que está correta.\n\nD (F–V–V–F): erra o SIM e o SIVEP-Gripe, ambos corretamente descritos.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde (6ª ed., 2023); DATASUS — Sistemas de Informação em Saúde",
    "tags": [
      "sistemas de informação em saúde",
      "SIM",
      "SINAN",
      "SIH",
      "SIVEP-Gripe"
    ]
  },
  {
    "id": "hecihifa2026-48",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Sobre as medidas de associação e os desenhos de estudo, é CORRETO afirmar que:",
    "options": [
      "(A) Em estudo caso-controle, estima-se diretamente o risco relativo pela incidência acumulada nos expostos.",
      "(B) Em coorte, o risco relativo é estimável; quando o desfecho é raro, o odds ratio tende a se aproximar do RR.",
      "(C) Em estudo transversal, a medida de escolha para associação causal é o risco relativo de incidência.",
      "(D) Em ensaio clínico, a prevalência prévia do desfecho define o valor do risco relativo observado."
    ],
    "correctAnswer": 1,
    "explanation": "Na coorte, parte-se da exposição e acompanha-se a ocorrência de casos novos: calcula-se a incidência em expostos e não expostos, e o risco relativo (RR) é a razão entre elas.\n\nQuando o desfecho é raro (em geral < 10%), o odds ratio (OR) se aproxima do RR (pressuposto da doença rara). Por isso o OR de um caso-controle pode ser interpretado como estimativa do RR em doenças raras.",
    "commentary": "Caso-controle com RR direto (A): no caso-controle o pesquisador fixa o número de casos e controles, então não é possível calcular incidência; a medida é o odds ratio.\n\nTransversal com RR de incidência (C): o estudo transversal mede prevalência, não incidência; as medidas são razão de prevalências ou OR de prevalência.\n\nEnsaio clínico (D): o RR resulta da incidência do desfecho nos grupos randomizados durante o seguimento, não da prevalência prévia.",
    "reference": "Medronho — Epidemiologia (2ª ed.); Gordis — Epidemiologia",
    "tags": [
      "epidemiologia",
      "risco relativo",
      "odds ratio",
      "desenhos de estudo"
    ]
  },
  {
    "id": "hecihifa2026-49",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Saúde Coletiva",
    "text": "Trabalhador de limpeza hospitalar perfurou o dedo com agulha após descarte inadequado. Está sendo acompanhado na Atenção Primária à Saúde (APS), e não há notificação registrada.\n\nDiante do caso descrito, assinale a alternativa com a conduta MAIS adequada.",
    "options": [
      "(A) Registrar em prontuário e agendar as sorologias, aguardando o resultado para demais ações.",
      "(B) Notificar o SINAN e emitir uma CAT, dispensando a profilaxia pós-exposição neste caso.",
      "(C) Encaminhar o empregador para as decisões em âmbito hospitalar, já que a unidade básica de saúde não realiza tal manejo clínico.",
      "(D) Notificar o SINAN, avaliar risco e iniciar PEP, articulando com a vigilância/CEREST."
    ],
    "correctAnswer": 3,
    "explanation": "Acidente com material biológico perfurocortante é emergência: a PEP para HIV deve começar o quanto antes (idealmente nas primeiras 2 horas, até 72 horas). Conduta: cuidados locais, avaliação do risco (tipo de exposição, material, status da fonte — que aqui é desconhecida), testagem basal do acidentado (teste rápido de HIV, sífilis, hepatites B e C), PEP para HIV quando indicada, avaliação vacinal/imunoglobulina para hepatite B e seguimento.\n\nÉ acidente de trabalho com exposição a material biológico, de notificação compulsória no SINAN, e deve-se emitir a CAT e articular com a vigilância em saúde do trabalhador (CEREST). A APS pode e deve fazer esse manejo inicial.",
    "commentary": "Apenas registrar e aguardar sorologias (A): perde a janela da PEP; as sorologias basais servem de linha de base, não para decidir se a profilaxia começa.\n\nDispensar a PEP (B): fonte desconhecida com perfurocortante em ambiente hospitalar é situação em que a PEP deve ser avaliada e, em geral, indicada.\n\nEncaminhar ao empregador (C): a responsabilidade de atender é do serviço de saúde que recebe o trabalhador; a APS pode iniciar PEP e notificar.",
    "reference": "Ministério da Saúde — PCDT para Profilaxia Pós-Exposição (PEP) de Risco à Infecção pelo HIV, IST e Hepatites Virais (2021, atualizações 2024); Portaria de notificação compulsória (acidente de trabalho com exposição a material biológico)",
    "tags": [
      "acidente com material biológico",
      "profilaxia pós-exposição",
      "saúde do trabalhador",
      "notificação compulsória",
      "HIV"
    ]
  },
  {
    "id": "hecihifa2026-50",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Paciente beneficiário de plano de saúde procura hospital público por dor abdominal aguda e é internado pelo Sistema Único de Saúde (SUS). Após a alta, a direção do hospital pergunta qual deve ser a rotina assistencial e administrativa para casos semelhantes.\n\nAssinale a alternativa que apresenta a conduta MAIS adequada na situação descrita.",
    "options": [
      "(A) Exigir autorização prévia do plano para admitir o usuário e, na ausência, negar atendimento para evitar gasto público indevido.",
      "(B) Atender sem restrição por universalidade, registrar corretamente a condição de beneficiário nos sistemas do SUS e manter a documentação assistencial para eventual ressarcimento ao SUS pela ANS.",
      "(C) Cobrar diretamente do paciente os custos do atendimento e orientá-lo a solicitar reembolso ao plano, evitando tramitação com a ANS.",
      "(D) Redirecionar o usuário, após estabilização, exclusivamente à rede privada credenciada, encerrando o seguimento no SUS por se tratar de cobertura do plano."
    ],
    "correctAnswer": 1,
    "explanation": "O SUS é universal (Constituição Federal, art. 196; Lei 8.080/90): ter plano de saúde não retira o direito ao atendimento público. Pelo art. 32 da Lei 9.656/1998, as operadoras devem ressarcir o SUS pelos atendimentos prestados a seus beneficiários, em procedimentos com cobertura contratual. O processo é conduzido pela ANS, que cruza os dados das internações (AIH) e procedimentos com o cadastro de beneficiários.\n\nCabe ao hospital atender normalmente, registrar os dados corretamente e manter a documentação.",
    "commentary": "Exigir autorização do plano / negar atendimento (A): fere a universalidade e, em urgência, pode configurar omissão de socorro.\n\nCobrar do paciente (C): o atendimento no SUS é gratuito para o usuário; o ressarcimento é entre operadora e SUS, intermediado pela ANS.\n\nEncerrar o seguimento no SUS (D): o usuário pode escolher continuar no SUS; não se pode excluí-lo por ter plano.",
    "reference": "Constituição Federal de 1988, art. 196; Lei nº 8.080/1990; Lei nº 9.656/1998, art. 32 (ressarcimento ao SUS); ANS — Ressarcimento ao SUS",
    "tags": [
      "SUS",
      "universalidade",
      "ressarcimento ao SUS",
      "ANS",
      "saúde suplementar"
    ]
  }
];
