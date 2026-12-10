import { Question } from '../types';

// HIAE 2026 — Hospital Israelita Albert Einstein, residência médica (SP). 75 questões.
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
export const HIAE_2026_QUESTIONS: Question[] = [
  {
    "id": "hiae2026-1",
    "topography": "2.1",
    "topic": "Asma",
    "module": "Clínica Médica",
    "text": "Paciente do sexo masculino, 19 anos, procura atendimento por crises de tosse, sibilos e falta de ar quase diárias. Tem antecedente apenas de asma e, apesar do uso adequado de salbutamol inalatório — única medicação que usa —, não tem controle dos sintomas, com duas idas à unidade de pronto atendimento nos últimos 6 meses e uso de corticoterapia oral. Nunca foi intubado ou internado por crise. Ao exame, encontra-se bem, exceto por sibilos difusos, sem desconforto respiratório em repouso, sem fala entrecortada e sem tiragens. PA 128 × 67 mmHg, FC 87 bpm, FR 17 ipm, SatO₂ 98%.\n\nQual a melhor estratégia terapêutica nesse momento?",
    "options": [
      "(A) Reorientação da técnica de uso do dispositivo inalatório e prescrição de salbutamol 100 mcg/dose, 4 puffs, se necessário até a cada 20 minutos por 3 doses.",
      "(B) Administração de hidrocortisona 300 mg EV em dose única e manutenção de salbutamol 100 mcg/dose, 2 puffs, se necessário até a cada 6 horas.",
      "(C) Introdução de formoterol-budesonida 6/200 mcg, 1 puff inalatório, se necessário até a cada 4 horas.",
      "(D) Prescrição de omalizumabe 300 mg SC a cada 4 semanas."
    ],
    "correctAnswer": 2,
    "explanation": "Asma não controlada (sintomas quase diários, duas exacerbações com corticoide oral) em uso apenas de SABA de resgate. O GINA desaconselha tratar asma em adolescentes e adultos só com SABA, pelo risco de exacerbações graves e morte.\n\nA estratégia preferida (trilha 1 do GINA) é usar corticoide inalatório com formoterol (budesonida-formoterol) como medicação de alívio e, conforme a gravidade, também como manutenção (MART). A cada uso para sintomas, o paciente recebe junto o anti-inflamatório.",
    "commentary": "Só salbutamol, mesmo em doses de crise (A): o paciente não está em crise e o problema é a falta de controlador; manter SABA isolado aumenta o risco de exacerbação grave.\n\nHidrocortisona EV (B): não há exacerbação que justifique corticoide sistêmico, e manter apenas SABA perpetua o mau controle.\n\nOmalizumabe (D): imunobiológico para asma grave alérgica que não controla com corticoide inalatório em dose alta + LABA (etapa 5); o paciente nem iniciou controlador.",
    "reference": "GINA 2024/2025 — Global Initiative for Asthma; Recomendações da SBPT para o manejo da asma (2020)",
    "tags": [
      "asma",
      "budesonida-formoterol",
      "GINA",
      "pneumologia"
    ],
    "tip": "Adulto com asma: nunca só SABA. Alívio com budesonida-formoterol."
  },
  {
    "id": "hiae2026-2",
    "topography": "6.1",
    "topic": "Pseudogota",
    "module": "Clínica Médica",
    "text": "Sobre a apresentação e o diagnóstico das artropatias induzidas por cristais, todas as alternativas estão corretas, EXCETO:",
    "options": [
      "(A) A cervicalgia aguda, associada a restrição de motricidade, com achado tomográfico compatível com síndrome do dente coroado é suficiente para o diagnóstico de doença por depósito de pirofosfato de cálcio.",
      "(B) A artropatia destrutiva de ombro com lesão do manguito rotador em mulheres idosas é compatível com doença de depósito de hidroxiapatita, devendo ser confirmada por artrocentese.",
      "(C) A artrite aguda da primeira metatarsofalangiana é suficiente para o diagnóstico de gota, dispensando avaliação por exame de imagem ou artrocentese.",
      "(D) A doença por depósito de cristais de oxalato é rara, devendo causar suspeita em pacientes com doença renal crônica em hemodiálise com artrite, com necessidade de artrocentese para confirmação."
    ],
    "correctAnswer": 2,
    "explanation": "A questão pede a INCORRETA. Podagra é muito sugestiva, mas não basta para o diagnóstico de gota: o padrão-ouro é a identificação de cristais de urato monossódico (agulhas com birrefringência negativa) no líquido sinovial. Na impossibilidade, usam-se critérios clínicos (ACR/EULAR 2015), ácido úrico e imagem (ultrassom com sinal do duplo contorno, tomografia de dupla energia). Outras causas de artrite da 1ª MTF (artrite séptica, pseudogota) precisam ser consideradas.",
    "commentary": "Dente coroado (A): considerada correta — calcificação ao redor do processo odontoide na tomografia, com cervicalgia aguda, é apresentação típica da doença por pirofosfato de cálcio.\n\nOmbro de Milwaukee (B): correta — artropatia destrutiva do ombro por hidroxiapatita em idosas, com derrame volumoso; a artrocentese confirma (líquido com cristais, pouca celularidade).\n\nOxalato de cálcio (D): correta — doença rara, ligada a doença renal crônica em diálise e hiperoxalúria primária; o diagnóstico requer análise do líquido sinovial.",
    "reference": "Critérios de classificação ACR/EULAR para gota (2015); Recomendações da SBR para diagnóstico e tratamento da gota (2023)",
    "tags": [
      "gota",
      "artropatias por cristais",
      "pirofosfato de cálcio",
      "reumatologia"
    ]
  },
  {
    "id": "hiae2026-3",
    "topography": "2.1",
    "topic": "Pneumonia hospitalar",
    "module": "Clínica Médica",
    "text": "Paciente de 67 anos está internada em enfermaria para tratamento de infecção urinária complicada. No 5º dia de internação, inicia novo quadro febril (38,2 °C), com taquipneia (FR 24 ipm) e taquicardia (FC 110 bpm), normotensa (PA 136 × 79 mmHg) e bem perfundida, com estertores crepitantes em base esquerda. A tomografia mostra processo infeccioso broncopneumônico multifocal. A antibioticoterapia foi escalonada de ceftriaxona para cefepima e vancomicina.\n\nQuanto ao restante da investigação complementar, pode-se afirmar, EXCETO:",
    "options": [
      "(A) A coleta de swab nasal para pesquisa de Staphylococcus aureus resistente à meticilina pode ajudar no ajuste antimicrobiano.",
      "(B) A coleta de painel molecular para vírus respiratórios não está recomendada, pois não mudará a terapia instituída.",
      "(C) É oportuna a coleta de procalcitonina e seu monitoramento para auxiliar na avaliação de resposta antimicrobiana.",
      "(D) A coleta de culturas é recomendada, mesmo que a paciente não desenvolva sepse."
    ],
    "correctAnswer": 1,
    "explanation": "A questão pede a INCORRETA. Na pneumonia hospitalar, a pesquisa de vírus respiratórios (influenza, SARS-CoV-2, VSR) é recomendada: um resultado positivo muda a conduta (antiviral, como oseltamivir para influenza), orienta isolamento e controle de infecção hospitalar e pode permitir reduzir antibióticos.",
    "commentary": "Swab nasal para MRSA (A): correta — tem alto valor preditivo negativo; se negativo, permite suspender a vancomicina com segurança.\n\nProcalcitonina (C): correta — ajuda a acompanhar a resposta e a decidir a suspensão do antibiótico.\n\nCulturas (D): correta — na pneumonia hospitalar recomenda-se colher culturas de secreção respiratória e hemoculturas, independentemente de sepse, para guiar o descalonamento.",
    "reference": "Diretriz IDSA/ATS para pneumonia hospitalar e associada à ventilação mecânica (2016); Diretrizes da SBPT para pneumonias hospitalares",
    "tags": [
      "pneumonia hospitalar",
      "MRSA",
      "procalcitonina",
      "vírus respiratórios"
    ]
  },
  {
    "id": "hiae2026-4",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Clínica Médica",
    "text": "Mulher de 50 anos, sem comorbidades, comparece à consulta de rotina para saber sobre exames de rastreio de câncer de cólon. Está assintomática, mas preocupada, pois seu pai foi diagnosticado com câncer colorretal aos 65 anos. Exame físico normal.\n\nQual das seguintes estratégias é a mais apropriada para esta paciente?",
    "options": [
      "(A) Colonoscopia de rastreamento agora e repetir a cada 5 anos, pelo histórico familiar.",
      "(B) Colonoscopia aos 55 anos e repetir a cada 10 anos, caso o resultado seja normal.",
      "(C) Pesquisa de sangue oculto imunológica anual, como alternativa válida à colonoscopia.",
      "(D) Sigmoidoscopia flexível a cada 2 anos, combinada com pesquisa de sangue oculto."
    ],
    "correctAnswer": 2,
    "explanation": "Um parente de primeiro grau com câncer colorretal diagnosticado aos 60 anos ou mais não eleva a paciente à categoria de alto risco: ela segue o rastreamento de risco médio, que começa aos 45 anos (USPSTF/ACS). As estratégias aceitas incluem pesquisa de sangue oculto imunológica (FIT) anual, colonoscopia a cada 10 anos, sigmoidoscopia a cada 5 anos, entre outras. Portanto, FIT anual é uma alternativa válida.",
    "commentary": "Colonoscopia a cada 5 anos (A): intervalo de alto risco (parente de primeiro grau com câncer antes dos 60 anos ou dois parentes de primeiro grau).\n\nColonoscopia só aos 55 anos (B): atrasaria o rastreamento; ela já tem 50 anos e deveria ter começado aos 45.\n\nSigmoidoscopia a cada 2 anos (D): o intervalo recomendado é de 5 anos (ou 10 anos se associada ao FIT anual).",
    "reference": "USPSTF — Colorectal Cancer Screening (2021); US Multi-Society Task Force (2017); INCA — Detecção precoce do câncer colorretal",
    "tags": [
      "câncer colorretal",
      "rastreamento",
      "pesquisa de sangue oculto",
      "colonoscopia"
    ]
  },
  {
    "id": "hiae2026-5",
    "module": "Clínica Médica",
    "text": "Mulher de 58 anos apresenta dor lombar crônica após múltiplas cirurgias de coluna. Usa oxicodona oral 40 mg/dia há 9 meses e relata que inicialmente teve bom alívio, mas agora tem aumento progressivo da dor difusa, inclusive nos membros superiores, com piora da sensibilidade dolorosa mesmo a estímulos leves. Está ansiosa e com dificuldade para dormir por causa da dor. Exame físico: PA e FC normais, exame neurológico sem déficits focais, dor difusa com sensação de queimação a mínimos estímulos, como trocar de roupa.\n\nQual é a conduta mais apropriada neste momento?",
    "options": [
      "(A) Aumentar a dose de oxicodona para contornar a provável tolerância ao opioide.",
      "(B) Manter a dose de oxicodona e associar antidepressivo tricíclico como medicação adjuvante para controle da dor.",
      "(C) Prescrever benzodiazepínico para reduzir a ansiedade relacionada à dor e trocar a oxicodona por morfina.",
      "(D) Considerar redução da oxicodona e associar gabapentina para auxiliar o controle da dor."
    ],
    "correctAnswer": 3,
    "explanation": "Dor que piora apesar (ou por causa) do uso crônico de opioide, tornando-se difusa, além da área original, com hiperalgesia e alodinia (dor ao toque da roupa): hiperalgesia induzida por opioide. Diferentemente da tolerância, aumentar a dose piora o quadro.\n\nA conduta é reduzir gradualmente o opioide (ou fazer rotação para outro em dose equianalgésica reduzida) e associar adjuvantes, como gabapentinoides, além de abordagem multimodal (fisioterapia, terapia cognitivo-comportamental).",
    "commentary": "Aumentar a oxicodona (A): na hiperalgesia induzida por opioide, mais opioide significa mais dor e mais risco (depressão respiratória, dependência).\n\nManter a dose e associar tricíclico (B): o tricíclico pode ser adjuvante, mas manter a dose do opioide não trata a causa.\n\nBenzodiazepínico e morfina (C): a associação opioide + benzodiazepínico aumenta muito o risco de depressão respiratória e morte; trocar para morfina sem reduzir a dose não resolve a hiperalgesia.",
    "reference": "CDC Clinical Practice Guideline for Prescribing Opioids for Pain (2022); IASP — Opioid-induced hyperalgesia",
    "tags": [
      "hiperalgesia induzida por opioide",
      "dor crônica",
      "opioides",
      "gabapentina"
    ]
  },
  {
    "id": "hiae2026-6",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Clínica Médica",
    "text": "Homem de 58 anos, com diabetes tipo 2 há 10 anos, apresenta pressão arterial de 150 × 92 mmHg na monitorização ambulatorial da pressão arterial (MAPA) de 24 horas. Não há história de doença cardiovascular. Função renal preservada (TFG > 60 mL/min/1,73 m²) e microalbuminúria positiva.\n\nQual a melhor conduta inicial, além de mudanças no estilo de vida, para o controle da hipertensão neste paciente?",
    "options": [
      "(A) Iniciar betabloqueador em monoterapia, pela proteção cardiovascular.",
      "(B) Iniciar diurético tiazídico em monoterapia, pela boa eficácia em idosos.",
      "(C) Iniciar um inibidor da ECA e um bloqueador de canal de cálcio.",
      "(D) Adiar o tratamento farmacológico e recomendar apenas mudanças no estilo de vida."
    ],
    "correctAnswer": 2,
    "explanation": "Hipertensão confirmada pela MAPA em diabético com albuminúria (lesão de órgão-alvo): alto risco cardiovascular. As diretrizes recomendam iniciar já com combinação de dois fármacos em dose fixa, de preferência incluindo um bloqueador do sistema renina-angiotensina (IECA ou BRA), que reduz a albuminúria e protege o rim, associado a bloqueador de canal de cálcio ou tiazídico. Meta: < 130/80 mmHg.",
    "commentary": "Betabloqueador em monoterapia (A): não é primeira linha sem indicação específica (pós-IAM, insuficiência cardíaca, controle de frequência) e não protege o rim.\n\nTiazídico em monoterapia (B): é droga de primeira linha, mas monoterapia é insuficiente nesse paciente de alto risco, e falta o bloqueio do SRAA para a albuminúria.\n\nSó estilo de vida (D): no diabético com albuminúria e PA acima da meta, o tratamento farmacológico deve começar imediatamente.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial — SBC (2020, atualização 2025); ADA Standards of Care in Diabetes (2025)",
    "tags": [
      "hipertensão arterial",
      "diabetes",
      "albuminúria",
      "IECA",
      "terapia combinada"
    ]
  },
  {
    "id": "hiae2026-7",
    "topography": "2.2",
    "topic": "Arritmias",
    "module": "Clínica Médica",
    "text": "Em relação à diferenciação dos tipos de BAV de 2º grau, assinale a alternativa correta.",
    "options": [
      "(A) No BAV de 2º grau Mobitz I (Wenckebach), olhando a onda P bloqueada, o intervalo PR é maior no batimento conduzido antes dela do que no batimento conduzido depois.",
      "(B) No BAV de 2º grau Mobitz II, o intervalo PR se alonga progressivamente antes do bloqueio.",
      "(C) No BAV 2:1, é sempre possível distinguir se se trata de Mobitz I ou Mobitz II apenas pelo ECG de repouso.",
      "(D) O BAV Mobitz I é geralmente mais grave e tem maior risco de evolução para bloqueio total que o Mobitz II."
    ],
    "correctAnswer": 0,
    "explanation": "No Mobitz I (Wenckebach), o PR alonga-se progressivamente até uma onda P não ser conduzida. Depois da P bloqueada, o nó AV se recupera e o próximo PR é o mais curto do ciclo. Assim, o PR do batimento imediatamente antes da P bloqueada é maior que o do batimento logo depois dela — critério útil para identificar o Wenckebach.",
    "commentary": "Mobitz II com PR progressivo (B): no Mobitz II o PR é constante antes e depois da P bloqueada; o bloqueio é súbito.\n\nBAV 2:1 (C): como só há um PR conduzido entre bloqueios, não dá para ver se ele se alonga; a distinção exige outras pistas (QRS largo sugere infranodal, manobras, estudo eletrofisiológico).\n\nGravidade (D): é o Mobitz II, infranodal, que tem maior risco de evoluir para BAV total e geralmente indica marca-passo; o Mobitz I costuma ser nodal e benigno.",
    "reference": "Diretriz da SBC sobre análise e emissão de laudos eletrocardiográficos (2022); Diretriz ACC/AHA/HRS de bradicardia e distúrbios de condução (2018)",
    "tags": [
      "bloqueio atrioventricular",
      "eletrocardiograma",
      "bloqueio de segundo grau",
      "arritmias"
    ]
  },
  {
    "id": "hiae2026-8",
    "topography": "2.1",
    "topic": "Embolia pulmonar",
    "module": "Clínica Médica",
    "text": "O médico atende na sala vermelha um paciente com hipótese principal de tromboembolismo pulmonar. Nenhuma medida ou exame foi feito ainda.\n\nQuais são os exames e medicações iniciais indicados de acordo com a estratificação de risco por escore na suspeita de tromboembolismo pulmonar?",
    "options": [
      "(A) Pacientes de baixo risco pré-teste têm indicação de enoxaparina 1 mg/kg SC e realização de dímero-D.",
      "(B) Pacientes de médio risco pré-teste têm indicação de enoxaparina 1 mg/kg SC e realização de dímero-D.",
      "(C) Pacientes de alto risco pré-teste têm indicação de enoxaparina 1,5 mg/kg SC e realização de dímero-D.",
      "(D) Pacientes de médio risco pré-teste, com PERC positivo, têm indicação de enoxaparina 1,5 mg/kg SC e angiotomografia de aorta."
    ],
    "correctAnswer": 1,
    "explanation": "Na suspeita de TEP em paciente estável, estima-se a probabilidade pré-teste (Wells ou Genebra):\n• Baixa: aplica-se o PERC; se negativo, não investiga. Se positivo, dímero-D, sem anticoagular antes do resultado.\n• Intermediária: dímero-D (se negativo, afasta TEP); anticoagulação empírica enquanto se aguarda a investigação é recomendada se não houver contraindicação (ESC 2019).\n• Alta: angiotomografia de tórax direto (dímero-D não ajuda) e anticoagulação empírica.\n\nA dose terapêutica da enoxaparina é 1 mg/kg de 12/12 h (ou 1,5 mg/kg/dia).",
    "commentary": "Baixo risco (A): não se anticoagula empiricamente; primeiro PERC e, se necessário, dímero-D.\n\nAlto risco com dímero-D (C): na alta probabilidade o dímero-D não exclui TEP; o exame indicado é a angiotomografia de tórax.\n\nAngiotomografia de aorta (D): o exame para TEP é a angiotomografia de artérias pulmonares, não de aorta; e o PERC só se aplica à baixa probabilidade.",
    "reference": "Diretriz ESC para tromboembolismo pulmonar agudo (2019); American College of Physicians — Evaluation of Suspected Pulmonary Embolism (2015)",
    "tags": [
      "tromboembolismo pulmonar",
      "dímero-D",
      "escore de Wells",
      "anticoagulação"
    ]
  },
  {
    "id": "hiae2026-9",
    "topography": "1.1",
    "topic": "Meningite",
    "module": "Clínica Médica",
    "text": "Paciente de 26 anos procura o pronto atendimento com cefaleia há 3 dias, náuseas e febre, sem outros sintomas. Nega comorbidades ou medicações. Sinais vitais normais, exceto febre. Sem rigidez de nuca; Kernig e Brudzinski negativos. Refere piora da cefaleia ao mexer a cabeça horizontalmente por alguns segundos (jolt accentuation). Hemograma sem alterações. Líquor:\n• Celularidade: 153 leucócitos/µL, com predomínio de linfócitos\n• Hemácias: 0\n• Lactato, glicose e proteína sem alterações\n\nConsiderando as hipóteses diagnósticas mais prováveis, qual a conduta correta para o caso?",
    "options": [
      "(A) Manter antibioticoterapia endovenosa por 48 horas, mesmo considerando o provável caso de meningite viral, enquanto aguarda o resultado de culturas e do painel molecular (quando disponível no serviço).",
      "(B) Orientar alta hospitalar com anti-inflamatórios não esteroidais para tratamento da cefaleia, pois o exame físico associado ao resultado do líquor indica baixa probabilidade de meningite.",
      "(C) Prosseguir a investigação de cefaleia com sinais de alarme com tomografia de crânio e, caso negativa, com ressonância magnética, uma vez que está descartada a hipótese de meningite neste cenário.",
      "(D) Manter corticoide, antibiótico empírico, terapia para herpes-vírus e infecções fúngicas, enquanto aguarda resultados de painel molecular (se disponível), pois o exame de líquor possui alta taxa de falso-negativo."
    ],
    "correctAnswer": 0,
    "explanation": "Febre, cefaleia e piora com a movimentação da cabeça, com pleocitose linfocítica, glicose, proteína e lactato normais: meningite asséptica, provavelmente viral (enterovírus). Os sinais meníngeos clássicos têm baixa sensibilidade e não excluem meningite.\n\nA banca considerou adequado manter antibiótico empírico por 48 horas até o resultado das culturas e do painel molecular (PCR), já que a meningite bacteriana precoce ou parcialmente tratada pode ter líquor menos típico. Confirmada etiologia viral, o tratamento é de suporte.",
    "commentary": "Alta só com AINE (B): há pleocitose de 153 células — meningite confirmada pelo líquor; não se pode dar alta sem definir a etiologia.\n\nDescartar meningite (C): o líquor confirma meningite; neuroimagem é indicada antes da punção em situações específicas, não para substituir o diagnóstico.\n\nCorticoide, antibiótico, antiviral e antifúngico (D): esquema excessivo; corticoide tem indicação na meningite bacteriana (pneumocócica) e antifúngico em imunossuprimidos; o líquor não tem alta taxa de falso-negativo.\n\nPonto de discussão: com líquor típico de meningite viral em adulto imunocompetente e sem gravidade, muitos serviços não iniciam ou suspendem o antibiótico (escores de risco como o Bacterial Meningitis Score), sobretudo com PCR rápida disponível.",
    "reference": "Diretriz IDSA para meningite bacteriana (2004) e encefalite (2008); ESCMID — Guideline on acute bacterial meningitis (2016)",
    "tags": [
      "meningite viral",
      "líquor",
      "meningite",
      "neuroinfecção"
    ],
    "alert": "Ponto de discussão: com líquor típico de meningite viral em adulto imunocompetente e sem sinais de gravidade, muitos serviços não mantêm antibiótico empírico; a banca preferiu mantê-lo por 48 horas até culturas e PCR."
  },
  {
    "id": "hiae2026-10",
    "topography": "4.1",
    "topic": "Pielonefrite",
    "module": "Clínica Médica",
    "text": "Paciente de 33 anos procura o departamento de emergência com disúria, polaciúria, náuseas e febre há 1 dia. Nega corrimento vaginal, possibilidade de gestação, cirurgias ou quadros semelhantes. FC 98 bpm, PA 118 × 62 mmHg, FR 18 irpm. Exames: leucocitose com neutrofilia, sem elevação da PCR ou alteração da função renal. Urina com leucocitúria e nitrito positivo, sem proteína, hematúria ou cilindros.\n\nQual a conduta correta nesse momento?",
    "options": [
      "(A) Alta hospitalar com nitrofurantoína, dado quadro de infecção do trato urinário não complicada em paciente jovem.",
      "(B) Solicitar ultrassonografia de vias urinárias e iniciar ceftriaxona parenteral em regime de internação hospitalar.",
      "(C) Realizar a primeira dose de antibioticoterapia endovenosa com ceftriaxona no pronto atendimento, seguida de alta hospitalar com ciprofloxacino via oral.",
      "(D) Alta hospitalar com sulfametoxazol-trimetoprima, dado quadro de infecção do trato urinário não complicada em paciente jovem."
    ],
    "correctAnswer": 2,
    "explanation": "Sintomas urinários baixos com febre e náuseas indicam pielonefrite aguda não complicada (ITU alta). A paciente está estável, sem sepse, sem vômitos incoercíveis e sem fatores de complicação, então pode tratar-se ambulatorialmente.\n\nUma estratégia recomendada (IDSA) é aplicar uma dose parenteral inicial de antibiótico de longa ação (ceftriaxona 1 g) e dar alta com fluoroquinolona oral (ciprofloxacino por 7 dias), ajustando pela urocultura colhida antes do tratamento.",
    "commentary": "Nitrofurantoína (A): concentra-se só na urina e não atinge o parênquima renal; serve para cistite, não para pielonefrite.\n\nInternação com ultrassom (B): internação e imagem ficam para sepse, vômitos que impedem via oral, gestantes, suspeita de obstrução ou abscesso e falha do tratamento.\n\nSulfametoxazol-trimetoprima (D): pode tratar pielonefrite se o agente for sensível, mas as taxas de resistência no Brasil são altas para uso empírico, e o quadro não é de ITU baixa não complicada.",
    "reference": "IDSA — International Clinical Practice Guidelines for the Treatment of Acute Uncomplicated Cystitis and Pyelonephritis in Women (2010); Diretriz da Sociedade Brasileira de Urologia/Infectologia",
    "tags": [
      "pielonefrite",
      "infecção do trato urinário",
      "ciprofloxacino",
      "ceftriaxona"
    ]
  },
  {
    "id": "hiae2026-11",
    "topography": "8",
    "topic": "Diabetes insipidus",
    "module": "Clínica Médica",
    "text": "Paciente de 52 anos, com hipertensão e dislipidemia, está no segundo dia de internação após ressecção transesfenoidal de adenoma hipofisário. Exames de rotina:\n• Creatinina: 1,2 mg/dL\n• Ureia: 40 mg/dL\n• Sódio: 153 mEq/L\n• Potássio: 3,5 mEq/L\n\nQuais dados auxiliariam na confirmação da principal hipótese diagnóstica e seu tratamento?",
    "options": [
      "(A) Redução do volume urinário associada a redução da ingesta hídrica; administração de fluidos endovenosos hipotônicos.",
      "(B) Poliúria associada a osmolaridade urinária reduzida; administração de desmopressina.",
      "(C) Polidipsia, poliúria e osmolaridade urinária reduzida; introdução de tiazídicos.",
      "(D) Redução do volume urinário associada a redução da ingesta hídrica; reposição hídrica com cloreto de sódio 0,9%."
    ],
    "correctAnswer": 1,
    "explanation": "Hipernatremia nos primeiros dias após cirurgia hipofisária sugere diabetes insipidus central (deficiência de ADH por lesão da neuro-hipófise/haste). Confirmam o diagnóstico poliúria (> 3 L/dia ou > 250–300 mL/h por várias horas) com urina diluída (osmolaridade urinária baixa, < 300 mOsm/kg, e densidade baixa), com sódio e osmolaridade plasmática elevados. O tratamento é a reposição de ADH com desmopressina, além de reposição de água livre se o paciente não consegue beber.\n\nAtenção: o curso pode ser trifásico (DI → SIADH → DI permanente), exigindo monitorização do sódio.",
    "commentary": "Oligúria por baixa ingesta (A e D): a hipernatremia por desidratação simples cursa com urina concentrada e volume reduzido — o contrário do esperado após cirurgia hipofisária. Soro fisiológico 0,9% não corrige déficit de água livre.\n\nTiazídicos (C): reduzem a poliúria no diabetes insipidus nefrogênico; no central o tratamento é desmopressina.",
    "reference": "Diretriz da Endocrine Society — Hyponatremia/Diabetes insipidus pós-cirurgia hipofisária; Consenso da SBEM sobre manejo perioperatório de tumores hipofisários",
    "tags": [
      "diabetes insipidus",
      "hipernatremia",
      "neurocirurgia",
      "desmopressina"
    ]
  },
  {
    "id": "hiae2026-12",
    "topography": "8",
    "topic": "Cetoacidose diabética",
    "module": "Clínica Médica",
    "text": "Homem de 63 anos, com diabetes tipo 2 controlado (HbA1c 7,1%), em uso de metformina e dapagliflozina, é internado para artroplastia eletiva de quadril. Está em jejum há 12 horas, com glicemia capilar de 148 mg/dL e exames normais. O anestesista questiona a segurança do uso pré-operatório da dapagliflozina (inibidor de SGLT2).\n\nConsiderando as evidências e recomendações atuais, qual é a conduta mais adequada em relação ao iSGLT2 no perioperatório?",
    "options": [
      "(A) Manter a dapagliflozina até o dia da cirurgia, já que o risco de hipoglicemia perioperatória é menor em comparação a outras drogas orais.",
      "(B) Suspender a dapagliflozina apenas no dia do procedimento, visto que o jejum prolongado associado ao uso não aumenta risco metabólico relevante.",
      "(C) Suspender o iSGLT2 pelo menos 3 dias antes da cirurgia eletiva, pelo risco aumentado de cetoacidose diabética euglicêmica no perioperatório.",
      "(D) Evitar o uso de insulina no perioperatório de pacientes em uso crônico de iSGLT2, pois essa combinação potencializa o risco de cetoacidose euglicêmica."
    ],
    "correctAnswer": 2,
    "explanation": "Os inibidores de SGLT2 associam-se a cetoacidose diabética euglicêmica (glicemia normal ou pouco elevada, com acidose e cetonemia), cujo risco aumenta com jejum, estresse cirúrgico, desidratação e redução de insulina. A FDA e as sociedades (ADA, SBD) recomendam suspender canagliflozina, dapagliflozina e empagliflozina 3 dias antes (ertugliflozina 4 dias) de cirurgias eletivas, reintroduzindo quando o paciente estiver se alimentando e hemodinamicamente estável.",
    "commentary": "Manter até a cirurgia (A): o baixo risco de hipoglicemia não compensa o risco de cetoacidose euglicêmica no jejum e estresse cirúrgico.\n\nSuspender só no dia (B): o efeito persiste por dias; o jejum prolongado aumenta o risco.\n\nEvitar insulina (D): é o oposto — a deficiência relativa de insulina favorece a cetose; a insulina, quando necessária, protege contra a cetoacidose.",
    "reference": "FDA Drug Safety Communication (2020); ADA Standards of Care in Diabetes — Diabetes Care in the Hospital (2025); Diretriz da SBD (2024)",
    "tags": [
      "inibidores de SGLT2",
      "cetoacidose euglicêmica",
      "perioperatório",
      "diabetes"
    ]
  },
  {
    "id": "hiae2026-13",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Homem de 52 anos, IMC 30,2 kg/m², com histórico familiar de diabetes tipo 2, apresenta glicemia de jejum de 112 mg/dL e HbA1c de 6,0%, configurando pré-diabetes. Relata falha em atingir perda ponderal significativa após 6 meses de dieta e exercício supervisionados.\n\nConsiderando a evidência e as diretrizes internacionais sobre análogos do GLP-1 nesse contexto, qual é a conduta mais adequada?",
    "options": [
      "(A) Postergar o análogo de GLP-1 até o paciente preencher critérios para DM2, pois seu papel preventivo ainda é controverso no pré-diabetes sem complicações metabólicas adicionais.",
      "(B) Considerar o análogo de GLP-1 como adjuvante no pré-diabetes com obesidade após falha da intervenção no estilo de vida, visando à perda de peso e à prevenção da progressão para diabetes.",
      "(C) Evitar o uso de análogo de GLP-1 no pré-diabetes com o objetivo de controle metabólico, pois não há evidência de redução na incidência de diabetes tipo 2 nesse grupo.",
      "(D) Indicar GLP-1 apenas em casos de pré-diabetes associados a doença cardiovascular aterosclerótica documentada, pois seu benefício está restrito à proteção macrovascular."
    ],
    "correctAnswer": 1,
    "explanation": "O paciente tem obesidade (IMC ≥ 30) e pré-diabetes, com falha das mudanças de estilo de vida — indicação de tratamento farmacológico da obesidade. Agonistas do receptor de GLP-1 (como semaglutida 2,4 mg) promovem perda de peso importante e, em estudos (STEP, SELECT, SCALE), reduziram a progressão para diabetes e aumentaram a reversão para normoglicemia. As diretrizes (ADA, ABESO/SBEM) recomendam considerá-los nesse cenário.",
    "commentary": "Esperar o DM2 (A): a obesidade já é indicação e há evidência de prevenção da progressão.\n\nSem evidência de redução de diabetes (C): os estudos com liraglutida 3 mg e semaglutida 2,4 mg mostraram redução da incidência de DM2.\n\nSó com doença aterosclerótica (D): o benefício não se restringe à proteção macrovascular; a indicação aqui é a obesidade com pré-diabetes.",
    "reference": "ADA Standards of Care in Diabetes (2025) — Prevention or Delay of Diabetes; Posicionamento ABESO/SBEM sobre tratamento farmacológico da obesidade (2022)",
    "tags": [
      "pré-diabetes",
      "obesidade",
      "agonistas do GLP-1",
      "semaglutida"
    ]
  },
  {
    "id": "hiae2026-14",
    "topography": "4.1",
    "topic": "Nefropatia diabética",
    "module": "Clínica Médica",
    "text": "Homem de 55 anos com doença renal do diabetes, em acompanhamento ambulatorial, segue dieta com 1,6 g/kg/dia de proteína, orientado por seu treinador para manter massa muscular. Exames:\n• Creatinina: 2,9 mg/dL (VR 0,6–1,3)\n• TFG: 25 mL/min/1,73 m²\n• Albuminúria: 220 mg/g (VR < 30)\n• Potássio: 4,9 mEq/L (VR 3,5–5,0)\n• Bicarbonato: 21 mEq/L (VR 22–28)\n\nQual conduta apresenta maior impacto na progressão da doença renal e no controle das complicações metabólicas?",
    "options": [
      "(A) Manter a ingestão proteica conforme orientado pelo treinador, como estratégia para preservar massa muscular.",
      "(B) Reduzir a ingestão proteica pela metade e orientar preferência por alimentos proteicos de origem vegetal.",
      "(C) Reduzir em 5–10% a ingestão de proteínas, em paralelo ao uso de inibidor de SGLT2, para neutralizar possíveis efeitos do excesso proteico.",
      "(D) Priorizar a restrição de cálcio e sódio, preservando a possibilidade de dieta hiperproteica ou normoproteica."
    ],
    "correctAnswer": 1,
    "explanation": "Doença renal crônica estágio G4 (TFG 25) com albuminúria e acidose metabólica leve. Dieta hiperproteica aumenta a hiperfiltração glomerular, a albuminúria e a carga ácida, acelerando a progressão. Para DRC diabética não dialítica, o KDIGO recomenda cerca de 0,8 g/kg/dia de proteína — aproximadamente metade do que ele consome.\n\nPriorizar fontes vegetais reduz a carga ácida (melhora a acidose), o fósforo e é benéfico para a progressão; a ingestão deve ser acompanhada por nutricionista para evitar desnutrição.",
    "commentary": "Manter 1,6 g/kg/dia (A): é hiperproteica para DRC avançada e acelera a perda de função renal.\n\nReduzir só 5–10% (C): a redução é insuficiente; o iSGLT2 é indicado na DRC diabética, mas não 'neutraliza' o excesso de proteína.\n\nRestringir cálcio e manter dieta hiperproteica (D): a restrição de sódio é importante, mas não há indicação de restringir cálcio, e a hiperproteica deve ser evitada.",
    "reference": "KDIGO 2022 Clinical Practice Guideline for Diabetes Management in CKD; KDOQI Clinical Practice Guideline for Nutrition in CKD (2020)",
    "tags": [
      "doença renal crônica",
      "doença renal do diabetes",
      "restrição proteica",
      "nefrologia"
    ]
  },
  {
    "id": "hiae2026-15",
    "topography": "2.2",
    "topic": "Síncope",
    "module": "Clínica Médica",
    "text": "Homem de 69 anos, com diabetes tipo 2 há 15 anos, refere episódios frequentes de tontura e visão borrada ao se levantar, especialmente pela manhã e após refeições volumosas, com dois episódios pré-sincopais na última semana, um deles ao sair do banho. Usa metformina 850 mg 2×/dia.\n\nExame:\n• PA após 5 minutos em decúbito: 138 × 84 mmHg; FC 72 bpm\n• PA após 3 minutos em ortostase: 108 × 70 mmHg; FC 70 bpm\n• Bulhas rítmicas, normofonéticas, sem sopros\n• Reflexos discretamente reduzidos nos tornozelos e sensibilidade vibratória diminuída nos pés, com força preservada\n\nQual é o diagnóstico mais provável para os sintomas desse paciente?",
    "options": [
      "(A) Hipotensão ortostática neurogênica por neuropatia autonômica do diabetes.",
      "(B) Hipotensão ortostática não neurogênica induzida por metformina.",
      "(C) Síncope vasovagal desencadeada por banhos quentes.",
      "(D) Síndrome de taquicardia postural ortostática."
    ],
    "correctAnswer": 0,
    "explanation": "Queda de 30 mmHg na sistólica ao ficar de pé define hipotensão ortostática (≥ 20 mmHg sistólica ou ≥ 10 diastólica em 3 minutos). O dado-chave é que a FC não subiu (72 → 70 bpm): na hipotensão ortostática neurogênica, a falha do sistema simpático impede a taquicardia compensatória (aumento < 15 bpm). Diabetes de longa data com polineuropatia periférica (reflexos e vibração reduzidos) reforça a neuropatia autonômica cardiovascular. Piora pela manhã, após refeições e calor é típica.",
    "commentary": "Não neurogênica por metformina (B): a metformina não causa hipotensão; na hipotensão não neurogênica (hipovolemia, drogas vasodilatadoras), a FC aumenta para compensar.\n\nSíncope vasovagal (C): tem pródromos autonômicos (náusea, sudorese, palidez) e gatilhos como dor, emoção ou ortostase prolongada; não explica a queda pressória reprodutível sem resposta da FC.\n\nTaquicardia postural ortostática (D): aumento de FC ≥ 30 bpm sem hipotensão, tipicamente em mulheres jovens — o oposto deste caso.",
    "reference": "Diretriz ESC para síncope (2018); ADA Standards of Care — Neuropatia autonômica diabética (2025)",
    "tags": [
      "hipotensão ortostática",
      "neuropatia autonômica",
      "diabetes",
      "síncope"
    ]
  },
  {
    "id": "hiae2026-16",
    "topography": "3.1",
    "topic": "Diverticulose/diverticulite",
    "module": "Cirurgia",
    "text": "Mulher de 65 anos, com hipertensão arterial e câncer de mama, iniciou dor em abdome inferior há 3 dias, com febre baixa (37,9 °C). Nega alteração do hábito intestinal, náuseas, vômitos, perda de peso e sintomas urinários. Teve episódio semelhante, mais leve, há 6 meses, com resolução espontânea. Bom estado geral, FC 82 bpm, PA 140 × 90 mmHg. Abdome globoso, normodistendido, RHA presentes, sem massas, doloroso em hipogastro e fossa ilíaca esquerda, sem irritação peritoneal. Toque retal normal.\n\nExames:\n• Hemoglobina: 13,2 g/dL; hematócrito: 40%\n• Leucócitos: 12.770/µL\n• Amilase: 69 U/L (VR 0–110)\n• Creatinina: 1,0 mg/dL\n\nLevando em conta a principal hipótese diagnóstica, assinale a conduta correta nesse momento.",
    "options": [
      "(A) Jejum, sintomáticos e preparo de cólon para colonoscopia.",
      "(B) Jejum, sintomáticos e tomografia computadorizada de abdome com contraste.",
      "(C) Dieta leve sem resíduos, ceftriaxona e metronidazol e tomografia de abdome com contraste.",
      "(D) Sintomáticos, orientações de sinais de alarme e investigação ambulatorial."
    ],
    "correctAnswer": 1,
    "explanation": "Idosa com dor em fossa ilíaca esquerda, febre baixa e leucocitose, com episódio prévio semelhante: diverticulite aguda é a principal hipótese. O exame de escolha para confirmar o diagnóstico e classificar a gravidade (Hinchey: abscesso, perfuração, peritonite) é a tomografia de abdome com contraste, antes de definir o tratamento. Até lá, jejum (ou dieta líquida) e sintomáticos. O antibiótico depende da classificação tomográfica e do perfil da paciente.",
    "commentary": "Colonoscopia na fase aguda (A): é contraindicada pelo risco de perfuração; faz-se cerca de 6–8 semanas após a resolução para afastar neoplasia.\n\nAntibiótico antes da tomografia (C): na diverticulite não complicada em paciente imunocompetente, as diretrizes atuais permitem tratamento sem antibiótico; a decisão depende da tomografia. A banca considerou prioritário confirmar e estadiar primeiro.\n\nInvestigação ambulatorial (D): com febre, leucocitose e possível complicação, a paciente precisa de diagnóstico por imagem no pronto-socorro; a paciente com câncer prévio também requer cuidado adicional.",
    "reference": "Diretrizes da ASCRS para diverticulite (2020); WSES — Guidelines for the management of acute left sided colonic diverticulitis (2020)",
    "tags": [
      "diverticulite",
      "abdome agudo inflamatório",
      "tomografia de abdome",
      "coloproctologia"
    ]
  },
  {
    "id": "hiae2026-17",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Cirurgia",
    "text": "Homem de 32 anos, previamente hígido, com dor abdominal em andar superior de forte intensidade há 2 dias, associada a dois episódios de vômito. Nega sintomas prévios, mas refere ingestão de grande quantidade de bebida alcoólica há 3 dias. Dor constante, 8/10, em todo o andar superior.\n\nAo exame, regular estado geral, fácies de dor, vômito na admissão, FC 125 bpm, PA 110 × 85 mmHg; pouco colaborativo, não permite exame abdominal adequado. Realizou o exame de imagem abaixo e, ao retornar, evoluiu com rebaixamento do nível de consciência, hipotensão e má perfusão periférica.\n\nDiante do quadro, assinale a conduta terapêutica adequada nesse momento.",
    "options": [
      "(A) Laparotomia exploradora.",
      "(B) Laparoscopia diagnóstica.",
      "(C) Suporte intensivo, expansão volêmica com Ringer lactato, seguida de manutenção com 1,5 mL/kg/h e jejum por enquanto.",
      "(D) Suporte intensivo, hidratação, ceftriaxona e metronidazol."
    ],
    "correctAnswer": 2,
    "image": "/images/hiae2026-17.webp",
    "explanation": "Dor epigástrica intensa em faixa após libação alcoólica, com tomografia mostrando pâncreas aumentado, com densificação da gordura peripancreática e líquido: pancreatite aguda. A evolução com choque e rebaixamento indica forma grave com disfunção orgânica.\n\nO tratamento é suporte intensivo: ressuscitação volêmica com Ringer lactato (bolus de cerca de 10 mL/kg quando hipovolêmico, seguido de manutenção em torno de 1,5 mL/kg/h, conforme o estudo WATERFALL), guiada por metas para evitar sobrecarga, analgesia e jejum enquanto houver instabilidade, com nutrição enteral assim que possível.",
    "commentary": "Laparotomia (A) e laparoscopia (B): não há indicação cirúrgica na fase inicial da pancreatite; a cirurgia precoce aumenta a mortalidade.\n\nAntibiótico profilático (D): ceftriaxona e metronidazol não são indicados de rotina na pancreatite, mesmo grave; antibióticos só com infecção documentada ou suspeita fundamentada (necrose infectada, colangite).",
    "reference": "Diretriz ACG para pancreatite aguda (2024); Estudo WATERFALL (de-Madaria et al., NEJM 2022); Classificação de Atlanta revisada (2012)",
    "tags": [
      "pancreatite aguda",
      "pancreatite grave",
      "ressuscitação volêmica",
      "hidratação venosa"
    ]
  },
  {
    "id": "hiae2026-18",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Homem de 28 anos sofreu trauma doméstico com serra elétrica, com perda de substância na ponta do 2º quirodáctilo direito, com exposição da polpa, porém sem exposição óssea ou tendínea. O paciente está estável, sem outras lesões.\n\nQual é a melhor opção de fechamento para este defeito cutâneo?",
    "options": [
      "(A) Enxerto de pele parcial da coxa.",
      "(B) Fechamento primário com descolamento amplo para sutura sem tensão.",
      "(C) Fechamento por segunda intenção.",
      "(D) Retalho de avanço V-Y local."
    ],
    "correctAnswer": 3,
    "explanation": "Na amputação da polpa digital, o objetivo é cobertura com pele sensível e almofadada, preservando comprimento. A banca escolheu o retalho de avanço em V-Y (Atasoy-Kleinert), que traz pele da própria polpa, com sensibilidade e coxim adequados, para cobrir a ponta do dedo.\n\nVale lembrar que defeitos pequenos (< 1–1,5 cm²) sem exposição óssea também evoluem bem por segunda intenção.",
    "commentary": "Enxerto de pele parcial (A): fica fino, pouco resistente e com sensibilidade ruim numa área de alto contato.\n\nFechamento primário com descolamento (B): na perda de substância da ponta não há pele suficiente; o fechamento sob tensão causa necrose e deformidade (ou exige encurtar o osso).\n\nSegunda intenção (C): ótima opção para defeitos pequenos, mas leva mais tempo para cicatrizar; a banca preferiu o retalho de avanço.",
    "reference": "Green's Operative Hand Surgery — Fingertip injuries; Sociedade Brasileira de Cirurgia da Mão",
    "tags": [
      "trauma de mão",
      "lesão de polpa digital",
      "retalho V-Y",
      "cirurgia plástica"
    ]
  },
  {
    "id": "hiae2026-19",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Homem de 69 anos, natural da Bahia, tabagista (50 maços-ano), procura a UBS por dificuldade progressiva para se alimentar há 4 meses, com perda de 5 kg. Inicialmente tinha dificuldade apenas com carnes e alimentos sólidos; atualmente também com líquidos, com regurgitação noturna. Nega odinofagia, hematêmese ou história familiar de câncer. Costuma tomar água nas refeições para 'empurrar' o alimento e conhece pessoas com doença de Chagas. Ao exame: emagrecido, corado, normotenso, sem outras alterações.\n\nCom base nesse caso, a conduta inicial adequada é:",
    "options": [
      "(A) Solicitar esofagografia baritada para diferenciar acalásia primária de neoplasia de esôfago distal.",
      "(B) Solicitar endoscopia digestiva alta para investigação de obstrução mecânica ou neoplasia.",
      "(C) Solicitar manometria esofágica de alta resolução para confirmar o diagnóstico de acalásia secundária.",
      "(D) Iniciar nifedipina sublingual e omeprazol, considerando acalásia como diagnóstico mais provável, e aguardar resposta clínica."
    ],
    "correctAnswer": 1,
    "explanation": "Disfagia progressiva em idoso tabagista com perda de peso: é obrigatório excluir neoplasia de esôfago. A endoscopia digestiva alta é o primeiro exame na disfagia esofágica, pois permite visualizar e biopsiar lesões e avaliar obstrução mecânica.\n\nA epidemiologia de Chagas e a disfagia também para líquidos sugerem megaesôfago chagásico, mas a acalásia (primária ou chagásica) só deve ser assumida após afastar pseudoacalásia neoplásica; depois vêm esofagografia (classificação de Rezende), manometria e sorologia para Chagas.",
    "commentary": "Esofagografia como primeiro exame (A): ajuda a classificar o megaesôfago, mas não permite biópsia; não exclui neoplasia.\n\nManometria primeiro (C): confirma o distúrbio motor, mas só depois da endoscopia afastar lesão obstrutiva.\n\nTratamento empírico (D): atrasa o diagnóstico de possível câncer; nifedipina tem eficácia limitada e não é conduta inicial.",
    "reference": "ACG Clinical Guideline: Diagnosis and Management of Achalasia (2020); II Consenso Brasileiro em Doença de Chagas (2015)",
    "tags": [
      "disfagia",
      "megaesôfago chagásico",
      "câncer de esôfago",
      "endoscopia digestiva alta"
    ]
  },
  {
    "id": "hiae2026-20",
    "topography": "1.3",
    "topic": "Câncer de cabeça e pescoço",
    "module": "Cirurgia",
    "text": "Mulher de 48 anos refere nódulo cervical há 2 meses, que acredita estar crescendo. Nega febre, sudorese noturna, perda de peso, infecções recentes, tabagismo ou etilismo. À palpação, nódulo em nível II direito de 2 cm, firme, móvel, indolor, sem sinais flogísticos, sem outras alterações. Ultrassonografia: linfonodomegalia arredondada, única, em nível II direito, de 2,1 cm, com hilo central não caracterizado.\n\nSobre o caso, assinale a alternativa correta.",
    "options": [
      "(A) A ultrassonografia associada ao perfil da paciente torna a possibilidade de neoplasia baixa, estando indicada a investigação com sorologias.",
      "(B) A ultrassonografia não é um exame adequado para investigação inicial desse caso, devendo ser solicitada tomografia computadorizada de face e pescoço.",
      "(C) Não há indicação de realização de oroscopia, uma vez que a paciente é não tabagista.",
      "(D) Deve-se prosseguir a investigação diagnóstica, uma vez que há sinais de alarme para neoplasia nas informações apresentadas."
    ],
    "correctAnswer": 3,
    "explanation": "Linfonodo cervical em adulto > 40 anos, persistente por mais de 2–3 semanas, ≥ 1,5–2 cm, em crescimento, com aspecto ultrassonográfico suspeito (forma arredondada, perda do hilo gorduroso) tem sinais de alarme para neoplasia (metástase de carcinoma de cabeça e pescoço, inclusive por HPV, de tireoide, ou linfoma). Deve-se prosseguir: exame completo de cabeça e pescoço (oroscopia, nasofibrolaringoscopia), punção aspirativa por agulha fina guiada por ultrassom e, conforme o caso, tomografia.",
    "commentary": "Baixa possibilidade de neoplasia (A): o perfil e o ultrassom apontam o contrário; sorologias não substituem a investigação de malignidade.\n\nUltrassom inadequado (B): o ultrassom é excelente para avaliação inicial e guia a punção; a tomografia complementa o estadiamento.\n\nDispensar oroscopia (C): não fumar não afasta câncer de cabeça e pescoço — o carcinoma de orofaringe por HPV ocorre em não tabagistas; o exame da cavidade oral e da orofaringe é obrigatório.",
    "reference": "AAO-HNS Clinical Practice Guideline: Evaluation of the Neck Mass in Adults (2017)",
    "tags": [
      "massa cervical",
      "linfonodomegalia",
      "câncer de cabeça e pescoço",
      "cirurgia de cabeça e pescoço"
    ]
  },
  {
    "id": "hiae2026-21",
    "topography": "4.1",
    "topic": "Nefrolitíase",
    "module": "Cirurgia",
    "text": "Mulher de 38 anos, sem doenças relevantes, chega ao pronto-socorro com dor súbita e intensa em flanco esquerdo e hematúria macroscópica. Sem febre. Dor à palpação do flanco esquerdo. A tomografia mostra cálculo de 6 mm no ureter distal esquerdo e leve dilatação do sistema coletor.\n\nQual é a melhor opção de manejo inicial para essa paciente?",
    "options": [
      "(A) Cirurgia aberta para remoção do cálculo.",
      "(B) Internação para observação e antibiótico profilático.",
      "(C) Terapia médica expulsiva (por exemplo, com alfabloqueadores).",
      "(D) Litotripsia intracorpórea com laser."
    ],
    "correctAnswer": 2,
    "explanation": "Cólica renal por cálculo ureteral distal de 6 mm, sem febre, sem infecção e com dor controlável: a chance de eliminação espontânea é boa. A conduta inicial é analgesia (AINE como primeira escolha) e terapia médica expulsiva com alfabloqueador (tansulosina), que aumenta a taxa de eliminação de cálculos distais de 5–10 mm, com reavaliação em 4–6 semanas.\n\nIntervenção urgente fica para infecção com obstrução, rim único, dor refratária ou lesão renal.",
    "commentary": "Cirurgia aberta (A): praticamente abandonada para litíase ureteral, substituída por técnicas endoscópicas.\n\nInternação e antibiótico profilático (B): sem febre ou sinais de infecção não há indicação de antibiótico; o tratamento pode ser ambulatorial.\n\nUreterolitotripsia com laser (D): opção para falha da terapia expulsiva, cálculos maiores ou complicações; não é a conduta inicial para cálculo distal de 6 mm não complicado.",
    "reference": "Diretrizes da EAU sobre urolitíase (2024); AUA/Endourological Society Guideline on Surgical Management of Stones (2016)",
    "tags": [
      "litíase urinária",
      "cólica renal",
      "terapia médica expulsiva",
      "urologia"
    ]
  },
  {
    "id": "hiae2026-22",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Mulher de 65 anos, diabética e obesa, foi submetida a mastectomia por câncer de mama. No 5º dia de pós-operatório, apresenta eritema e calor ao redor da incisão, com exsudato purulento e odor fétido. As glicemias domiciliares mostram hiperglicemia persistente. O exame mostra deiscência parcial e necrose superficial da ferida operatória. Usa suplementos de cálcio para osteoporose, insulina para o diabetes e, por histórico de vasculite, corticoide oral.\n\nDiante do caso, assinale a terapêutica indicada.",
    "options": [
      "(A) Aumento da dose de corticoides para controlar a inflamação.",
      "(B) Início de antibioticoterapia oral (por exemplo, cefadroxila) e compressas quentes para controle local.",
      "(C) Início de antibioticoterapia oral (por exemplo, cefadroxila) e compressas frias para controle local.",
      "(D) Desbridamento cirúrgico e administração de antibióticos intravenosos (por exemplo, meropenem e vancomicina)."
    ],
    "correctAnswer": 3,
    "explanation": "Infecção de sítio cirúrgico com secreção purulenta fétida, deiscência e necrose, em paciente imunossuprimida (diabetes descompensado, corticoide crônico, obesidade): infecção complicada, possivelmente polimicrobiana. Tecido necrótico só se resolve com desbridamento cirúrgico; associa-se antibiótico IV de amplo espectro (cobrindo MRSA, Gram-negativos e anaeróbios, ajustado depois por culturas), além de controle glicêmico rigoroso.",
    "commentary": "Aumentar o corticoide (A): agravaria a imunossupressão e prejudicaria a cicatrização.\n\nAntibiótico oral com compressas (B e C): a cefadroxila cobre bem infecções superficiais leves por estreptococos e estafilococos sensíveis, mas não trata infecção com necrose, deiscência e odor fétido em imunossuprimida; compressas não substituem o desbridamento.",
    "reference": "Diretriz IDSA para infecções de pele e partes moles (2014); WSES/SIS-E — Infecções de sítio cirúrgico (2022)",
    "tags": [
      "infecção de sítio cirúrgico",
      "desbridamento",
      "imunossupressão",
      "pós-operatório"
    ]
  },
  {
    "id": "hiae2026-23",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Um paciente será submetido a cistectomia radical aberta com reconstrução urinária por conduto ileal à Bricker.\n\nQual é o momento adequado para realizar a profilaxia antimicrobiana?",
    "options": [
      "(A) Até uma hora antes da intubação orotraqueal.",
      "(B) Até uma hora antes da incisão cirúrgica.",
      "(C) Imediatamente após instalar o acesso venoso.",
      "(D) Imediatamente após o paciente entrar na sala operatória."
    ],
    "correctAnswer": 1,
    "explanation": "A profilaxia antimicrobiana cirúrgica deve ser administrada nos 60 minutos que antecedem a incisão da pele (120 minutos para vancomicina e fluoroquinolonas), para que haja concentração tecidual adequada no momento da contaminação. Repete-se a dose se a cirurgia se prolongar além de duas meias-vidas do antibiótico ou se houver grande perda sanguínea. Na cistectomia com derivação intestinal (cirurgia potencialmente contaminada), usa-se, por exemplo, cefalosporina associada a metronidazol.",
    "commentary": "Antes da intubação (A), após o acesso venoso (C) ou ao entrar na sala (D): são marcos operacionais que não garantem o intervalo correto; a referência é o horário da incisão.",
    "reference": "ASHP/IDSA/SIS/SHEA — Clinical practice guidelines for antimicrobial prophylaxis in surgery (2013); Anvisa — Medidas de prevenção de infecção relacionada à assistência à saúde (2017)",
    "tags": [
      "profilaxia antimicrobiana",
      "infecção de sítio cirúrgico",
      "cistectomia",
      "urologia"
    ]
  },
  {
    "id": "hiae2026-24",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Mulher de 42 anos, vítima de capotamento a 90 km/h seguido de colisão com árvore há uma hora, condutora, com cinto de segurança, é levada em prancha rígida com colar cervical. Avaliação na admissão:\n• A: conversa, respiração sem ruídos, SatO₂ 92% com máscara não reinalante a 15 L/min.\n• B: FR 18 ipm, murmúrio vesicular presente sem ruídos adventícios, escoriações em tórax anterior e posterior, inspeção e palpação sem alterações.\n• C: PA 100 × 70 mmHg, FC 110 bpm, tempo de enchimento capilar de 4 segundos, escoriações abdominais, hematoma em flanco direito, dor difusa à palpação abdominal, FAST positivo nos espaços esplenorrenal e hepatorrenal, pelve estável, membros inferiores sem deformidade ou sangramento externo.\n• D: pupilas isocóricas e fotorreagentes, Glasgow 15 (AO 4, RV 5, RM 6).\n• E: escoriações em dorso, sem dor à palpação da coluna.\n\nÉ correto afirmar que, na admissão, as condutas pertinentes envolvem fazer expansão volêmica com:",
    "options": [
      "(A) 500 mL de cristaloide aquecido e solicitar tipagem sanguínea, gasometria arterial com lactato e realizar laparotomia de urgência.",
      "(B) Um concentrado de hemácias O negativo, solicitar tomografia de abdome com contraste, tipagem sanguínea, gasometria arterial com lactato e avaliação pela cirurgia.",
      "(C) 500 mL de cristaloide aquecido e solicitar tipagem sanguínea, gasometria arterial com lactato e avaliação pela cirurgia.",
      "(D) 500 mL de cristaloide aquecido e um concentrado de hemácias O negativo, solicitar tipagem sanguínea e reavaliar a necessidade de avaliação cirúrgica após a reanimação volêmica."
    ],
    "correctAnswer": 3,
    "explanation": "Trauma de alta energia com choque hemorrágico compensado (taquicardia, enchimento capilar lentificado, PA ainda mantida) e FAST positivo: hemoperitônio. Pelo ATLS, faz-se volume inicial limitado de cristaloide aquecido e reposição precoce de sangue (concentrado de hemácias O negativo enquanto não há tipagem), evitando a coagulopatia dilucional e a tríade letal. A resposta a essa reanimação define o próximo passo: respondedora transitória ou não respondedora vai para laparotomia; respondedora sustentada pode seguir para tomografia.",
    "commentary": "Laparotomia imediata (A): é indicada na instabilidade franca ou não resposta; a paciente ainda mantém PA, e a reavaliação após volume orienta a decisão.\n\nTomografia (B): não se leva para a tomografia paciente em choque com FAST positivo antes de responder à reanimação.\n\nSó cristaloide (C): a reanimação hemostática precoce com sangue é preferida ao cristaloide isolado no choque hemorrágico.\n\nPonto de discussão: o ATLS recomenda acionar o cirurgião desde a admissão em todo paciente com FAST positivo e sinais de choque. Adiar a avaliação cirúrgica até depois da reanimação, como diz a alternativa D, é questionável; a banca valorizou a reposição precoce de sangue.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª edição (Choque)",
    "tags": [
      "trauma abdominal",
      "choque hemorrágico",
      "FAST",
      "ATLS",
      "reanimação hemostática"
    ],
    "alert": "Ponto de discussão: o ATLS indica avaliação cirúrgica precoce em todo paciente com FAST positivo e sinais de choque; adiar essa avaliação até após a reanimação (como diz a alternativa D) é discutível.",
    "disputed": [
      2
    ]
  },
  {
    "id": "hiae2026-25",
    "topography": "14",
    "topic": "Queimaduras",
    "module": "Cirurgia",
    "text": "Mulher de 35 anos foi socorrida após incêndio no local de trabalho, um ambiente pequeno e fechado, de onde foi retirada agitada e confusa após 20 minutos. No local: PA 120 × 70 mmHg, FC 95 bpm, FR 22 ipm, SatO₂ 96% em ar ambiente. Chega à emergência em prancha rígida, com colar cervical e máscara de O₂ a 12 L/min, com dor em face e tórax. Respiração sem ruídos. Queimadura de face e região anterior e superior do tórax, não circunferencial, SatO₂ 98%, Glasgow 15.\n\nAssinale a alternativa que descreve corretamente alteração(ões) do exame físico que é(são) indício(s) de gravidade e, respectivamente, a conduta prioritária.",
    "options": [
      "(A) Cílios e vibrissas queimados; a intubação orotraqueal é indicada.",
      "(B) Escarro carbonáceo; a aspiração da orofaringe é necessária.",
      "(C) Rouquidão ao falar; a utilização de spray de lidocaína trata essa condição.",
      "(D) Fuligem em cavidade oral; a remoção mecânica reduz a inflamação local."
    ],
    "correctAnswer": 0,
    "explanation": "Exposição em ambiente fechado, queimadura de face e confusão: alto risco de lesão inalatória. Sinais como cílios e vibrissas nasais chamuscados, queimadura facial, escarro carbonáceo, fuligem na orofaringe, rouquidão e estridor indicam lesão de via aérea. O edema da via aérea progride nas primeiras horas e pode impedir a intubação depois; por isso, diante desses sinais, a banca considerou indicada a intubação orotraqueal precoce.\n\nTambém é preciso pensar em intoxicação por monóxido de carbono e cianeto (a oximetria de pulso pode estar falsamente normal; dosar carboxi-hemoglobina e oferecer O₂ a 100%).",
    "commentary": "Escarro carbonáceo e aspiração (B): é sinal de lesão inalatória, mas aspirar a orofaringe não protege a via aérea do edema progressivo.\n\nRouquidão e lidocaína (C): a rouquidão indica edema de laringe e é forte indicação de via aérea definitiva; anestésico tópico não trata o edema.\n\nFuligem e remoção mecânica (D): limpar a boca não reduz a lesão térmica/química da via aérea.",
    "reference": "ATLS 10ª edição — Lesões térmicas; ABA — Advanced Burn Life Support (2018)",
    "tags": [
      "queimaduras",
      "lesão inalatória",
      "via aérea",
      "trauma"
    ]
  },
  {
    "id": "hiae2026-26",
    "topography": "3.1",
    "topic": "Doença hemorroidária",
    "module": "Cirurgia",
    "text": "Homem de 47 anos foi submetido a hemorroidectomia aberta pela técnica de Milligan-Morgan por doença hemorroidária grau III. Evoluiu bem no pós-operatório imediato, mas cerca de 4 semanas depois passou a ter evacuações progressivamente difíceis, fezes afiladas e dor anal persistente.\n\nO mecanismo mais provavelmente responsável por esse quadro é a:",
    "options": [
      "(A) Ressecção excessiva da mucosa e pele anorretal.",
      "(B) Lesão inadvertida de fibras nervosas do esfíncter anal externo.",
      "(C) Infecção tardia do leito cirúrgico, determinando estreitamento secundário.",
      "(D) Deiscência parcial da ferida operatória, com formação de cicatriz irregular e retração subsequente."
    ],
    "correctAnswer": 0,
    "explanation": "Dificuldade evacuatória progressiva com fezes afiladas semanas após hemorroidectomia é estenose anal, complicação tardia clássica. A principal causa é a ressecção excessiva de anoderma e mucosa, sem preservar pontes cutaneomucosas adequadas entre as feridas, o que leva a cicatrização retrátil circunferencial. Tratamento: dilatação, fibras e, nos casos graves, anoplastia.",
    "commentary": "Lesão do esfíncter externo (B): causaria incontinência, não estreitamento.\n\nInfecção tardia (C): é rara após hemorroidectomia (região bem vascularizada) e não é o mecanismo típico da estenose.\n\nDeiscência com cicatriz irregular (D): a técnica de Milligan-Morgan já deixa as feridas abertas; a estenose decorre da falta de pontes de pele, não de deiscência.",
    "reference": "ASCRS Clinical Practice Guidelines for the Management of Hemorrhoids (2024); Corman — Colon and Rectal Surgery",
    "tags": [
      "estenose anal",
      "hemorroidectomia",
      "doença hemorroidária",
      "coloproctologia"
    ]
  },
  {
    "id": "hiae2026-27",
    "topography": "3.3",
    "topic": "Colelitíase",
    "module": "Cirurgia",
    "text": "Após colecistectomia laparoscópica em homem de 55 anos, observa-se na análise macroscópica que a vesícula biliar está muito distendida e preenchida por líquido transparente, semelhante à água, sem bile no interior.\n\nQual é o achado mais provável associado a esse quadro?",
    "options": [
      "(A) Lesão neoplásica mucinosa da mucosa vesicular.",
      "(B) Orifício fistuloso com comunicação pancreatobiliar.",
      "(C) Cálculo biliar impactado no infundíbulo/ducto cístico.",
      "(D) Espessamento difuso da parede da vesícula por colecistite aguda enfisematosa."
    ],
    "correctAnswer": 2,
    "explanation": "Vesícula distendida com conteúdo claro, aquoso, sem bile ('bile branca'): hidropsia (mucocele) da vesícula. Ocorre quando um cálculo impactado no infundíbulo ou no ducto cístico obstrui cronicamente a saída da vesícula sem infecção: a bile é reabsorvida pela mucosa e substituída por secreção mucosa clara.",
    "commentary": "Neoplasia mucinosa (A): é rara na vesícula e não é a causa habitual de conteúdo aquoso.\n\nFístula pancreatobiliar (B): o refluxo de suco pancreático causa inflamação (colecistite química) e está associado a câncer, não a vesícula cheia de líquido claro.\n\nColecistite enfisematosa (D): infecção por anaeróbios com gás na parede, em diabéticos; o conteúdo seria purulento, não claro.",
    "reference": "Sabiston — Tratado de Cirurgia (Vesícula biliar); Robbins — Patologia",
    "tags": [
      "hidropsia da vesícula",
      "colelitíase",
      "vias biliares",
      "colecistectomia"
    ]
  },
  {
    "id": "hiae2026-28",
    "topography": "3.4",
    "topic": "Câncer de pâncreas",
    "module": "Cirurgia",
    "text": "Homem de 74 anos apresenta icterícia progressiva há 1 mês, colúria e prurido intenso, com perda de 12 kg em 3 meses. Comorbidades: DPOC e hipertensão. Exame: abdome flácido, indolor, com massa fibroelástica palpável em hipocôndrio direito; PA 140 × 80 mmHg, FC 80 bpm, ictérico 3+/4+, ECOG 3.\n\nExames:\n• Bilirrubina total: 15,0 mg/dL; direta: 13,2 mg/dL\n• Fosfatase alcalina: 980 U/L; GGT: 820 U/L\n• INR: 1,3; creatinina: 0,9 mg/dL\n\nA tomografia mostra lesão de 25 mm na cabeça do pâncreas, com dilatação da via biliar e do ducto pancreático, sem contato com os vasos mesentéricos superiores e sem metástases.\n\nA conduta apropriada neste cenário é:",
    "options": [
      "(A) Indicar duodenopancreatectomia.",
      "(B) Realizar CPRE com drenagem biliar, sem tentativa de ressecção cirúrgica.",
      "(C) Realizar ecoendoscopia com punção para confirmar a histologia antes de decidir a conduta.",
      "(D) Submeter o paciente a quimioterapia neoadjuvante, seguida de reavaliação clínica."
    ],
    "correctAnswer": 0,
    "explanation": "Icterícia obstrutiva progressiva e indolor, emagrecimento, vesícula palpável (sinal de Courvoisier-Terrier) e tomografia com lesão na cabeça do pâncreas e sinal do duplo ducto: adenocarcinoma de cabeça de pâncreas. Sem contato com vasos mesentéricos e sem metástases, o tumor é ressecável. A banca seguiu a regra de que tumor ressecável tem indicação de duodenopancreatectomia (Whipple) seguida de quimioterapia adjuvante, sem necessidade de biópsia prévia quando a suspeita é forte.",
    "commentary": "CPRE sem ressecção (B): é conduta paliativa para tumores irressecáveis ou pacientes sem condição cirúrgica; a drenagem pré-operatória de rotina não é recomendada.\n\nEcoendoscopia com punção (C): não é obrigatória antes da cirurgia em tumor ressecável com quadro típico; é necessária se houver neoadjuvância ou dúvida diagnóstica.\n\nNeoadjuvância (D): indicada para tumores borderline ou localmente avançados; a lesão é ressecável de início.\n\nGabarito discutível: o paciente tem ECOG 3 (passa mais de 50% do dia acamado), 74 anos, DPOC e perda de 12 kg. Performance status ruim é contraindicação relativa à duodenopancreatectomia, cirurgia de alta morbidade. Para esse perfil, muitas diretrizes (NCCN) apontam para drenagem biliar paliativa (CPRE com prótese) e cuidados de suporte — a alternativa B. A banca considerou apenas a ressecabilidade anatômica.",
    "reference": "NCCN Guidelines — Pancreatic Adenocarcinoma (2025); ESMO Clinical Practice Guideline — Pancreatic cancer (2023)",
    "tags": [
      "câncer de pâncreas",
      "duodenopancreatectomia",
      "icterícia obstrutiva",
      "sinal de Courvoisier"
    ],
    "alert": "Gabarito oficial discutível: com ECOG 3, 74 anos, DPOC e perda de 12 kg, o paciente tem performance status ruim para uma duodenopancreatectomia; a drenagem biliar paliativa (alternativa B) é defensável. A banca considerou só a ressecabilidade anatômica.",
    "disputed": [
      1
    ]
  },
  {
    "id": "hiae2026-29",
    "topography": "3.1",
    "topic": "Doença inflamatória intestinal",
    "module": "Cirurgia",
    "text": "Homem de 32 anos, com retocolite ulcerativa há 5 anos, em uso irregular de mesalazina, procura o pronto-socorro por dor abdominal difusa e intensa há 24 horas, com distensão abdominal progressiva, febre (38,9 °C) e diarreia sanguinolenta há 5 dias. Abdome distendido, timpânico, difusamente doloroso, com ruídos hidroaéreos diminuídos. FC 124 bpm, PA 90 × 60 mmHg.\n\nExames:\n• Leucócitos: 18.500/mm³\n• Hemoglobina: 10,2 g/dL\n• PCR: 160 mg/L\n• Creatinina: 1,9 mg/dL\n\nA radiografia simples de abdome está abaixo. Foram iniciados jejum, hidratação, antibioticoterapia e corticoterapia, sem melhora nas primeiras 24 horas.\n\nA conduta indicada neste momento é:",
    "options": [
      "(A) Colectomia subtotal com ileostomia terminal.",
      "(B) Transversostomia em alça.",
      "(C) Proctocolectomia total com bolsa ileal.",
      "(D) Neostigmina e colonoscopia descompressiva."
    ],
    "correctAnswer": 0,
    "image": "/images/hiae2026-29.webp",
    "explanation": "Colite ulcerativa grave com megacólon tóxico: dilatação colônica na radiografia, febre, taquicardia, leucocitose, hipotensão e disfunção renal. Sem melhora após 24–72 horas de tratamento clínico intensivo (e imediatamente se houver piora, perfuração ou hemorragia), está indicada cirurgia de urgência.\n\nA operação de escolha é a colectomia subtotal com ileostomia terminal, preservando o reto: tira o cólon doente, é mais rápida e segura no paciente grave, e permite reconstrução futura com bolsa ileal.",
    "commentary": "Transversostomia em alça (B): não remove o cólon doente nem controla a sepse; não é tratamento do megacólon tóxico.\n\nProctocolectomia com bolsa ileal (C): é a cirurgia eletiva definitiva; na urgência, com paciente séptico, tem morbidade alta e é feita em tempo posterior.\n\nNeostigmina e colonoscopia (D): tratam a síndrome de Ogilvie (pseudo-obstrução); no megacólon tóxico a colonoscopia é contraindicada pelo risco de perfuração.",
    "reference": "ECCO — Guidelines on Ulcerative Colitis (2022); ACG Clinical Guideline: Ulcerative Colitis in Adults (2025); Consenso GEDIIB",
    "tags": [
      "megacólon tóxico",
      "retocolite ulcerativa",
      "colectomia subtotal",
      "doença inflamatória intestinal"
    ]
  },
  {
    "id": "hiae2026-30",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Cirurgia",
    "text": "Sobre as contraindicações e precauções relacionadas ao uso de anestésicos locais nas diferentes técnicas anestésicas, assinale a alternativa correta.",
    "options": [
      "(A) A anestesia com lidocaína associada à adrenalina é contraindicada em bloqueios peridurais devido ao risco aumentado de neurotoxicidade.",
      "(B) A anestesia tópica com lidocaína a 5% pode ser aplicada em mucosa oral de crianças pequenas, desde que a dose total não ultrapasse 10 mg/kg.",
      "(C) A infiltração com lidocaína 1% associada à adrenalina 1:200.000 deve ser evitada em áreas com circulação terminal, como dedos, pênis, nariz e orelhas, pelo risco de isquemia e necrose.",
      "(D) A bupivacaína a 0,5% não deve ser utilizada para bloqueios de nervos periféricos por seu alto risco de toxicidade, sendo restrita à anestesia raquidiana com dose máxima de 5 mg/kg."
    ],
    "correctAnswer": 2,
    "explanation": "A banca adotou a recomendação clássica de evitar anestésico local com vasoconstritor em extremidades de circulação terminal (dedos, pênis, ponta do nariz, orelhas), pelo risco teórico de isquemia e necrose.\n\nObservação: estudos mais recentes mostraram que adrenalina diluída (1:100.000 a 1:200.000) é segura em dedos de pacientes sem doença vascular, e muitos cirurgiões de mão a utilizam; ainda assim, a precaução segue em livros e provas.",
    "commentary": "Lidocaína com adrenalina na peridural (A): é usada rotineiramente, inclusive como dose-teste para detectar injeção intravascular; não é contraindicada por neurotoxicidade.\n\nLidocaína 5% em crianças pequenas com 10 mg/kg (B): a dose máxima de lidocaína sem vasoconstritor é cerca de 4,5 mg/kg (7 mg/kg com adrenalina); 10 mg/kg é tóxico, e a absorção por mucosa é rápida.\n\nBupivacaína (D): é amplamente usada em bloqueios periféricos e peridurais; a dose máxima é cerca de 2,5 mg/kg (até 3 mg/kg com adrenalina), não 5 mg/kg. Sua cardiotoxicidade exige cuidado, não proibição.",
    "reference": "Miller's Anesthesia, 9ª edição — Anestésicos locais; Barash — Clinical Anesthesia",
    "tags": [
      "anestésicos locais",
      "lidocaína",
      "bupivacaína",
      "anestesiologia"
    ]
  },
  {
    "id": "hiae2026-31",
    "topography": "9",
    "topic": "Anemia falciforme",
    "module": "Pediatria",
    "text": "Menino de 10 anos, com anemia falciforme, é admitido com febre, dor torácica e taquipneia. A gasometria arterial mostra PaO₂ de 55 mmHg, e a radiografia de tórax, infiltrado pulmonar multilobar, confirmando síndrome torácica aguda (STA). Iniciados oxigenoterapia, hidratação venosa, ceftriaxona e azitromicina. Após 24 horas, a saturação permanece abaixo de 90% e a hemoglobina caiu para 6,5 g/dL.\n\nQual a conduta imediata indicada nesse momento?",
    "options": [
      "(A) Introduzir corticosteroide sistêmico em alta dose.",
      "(B) Indicar transfusão sanguínea, simples ou de troca.",
      "(C) Iniciar anticoagulação profilática com heparina.",
      "(D) Observar por 24 horas em UTI com suporte clínico."
    ],
    "correctAnswer": 1,
    "explanation": "Síndrome torácica aguda com hipoxemia persistente, infiltrado multilobar e queda da hemoglobina: indicação de transfusão. A transfusão simples (concentrado de hemácias, sem ultrapassar Hb de 10–11 g/dL) melhora a oxigenação; nas formas graves ou progressivas (hipoxemia refratária, acometimento multilobar), indica-se exsanguineotransfusão (transfusão de troca) para reduzir a HbS abaixo de 30%.",
    "commentary": "Corticoide em alta dose (A): tem benefício controverso e associa-se a crises vaso-oclusivas de rebote; não é a medida imediata.\n\nAnticoagulação profilática (C): não trata a STA; tromboprofilaxia é considerada conforme risco, mas não é a conduta-chave.\n\nApenas observar (D): com hipoxemia persistente e anemia progressiva, esperar aumenta o risco de insuficiência respiratória e morte.",
    "reference": "Ministério da Saúde — Doença falciforme: condutas básicas para tratamento (2012); ASH Guidelines for Sickle Cell Disease: Transfusion Support (2020)",
    "tags": [
      "doença falciforme",
      "síndrome torácica aguda",
      "transfusão",
      "hematologia pediátrica"
    ]
  },
  {
    "id": "hiae2026-32",
    "topography": "11",
    "topic": "ITU pediátrica",
    "module": "Pediatria",
    "text": "Menina de 1 ano e 8 meses, previamente saudável, apresenta febre há 3 dias, irritabilidade, recusa alimentar e vômitos isolados. Ao exame: mau estado geral, febril (38,8 °C), taquicárdica, com dor à palpação do flanco esquerdo. Exames: leucocitose de 16.000/mm³ com neutrofilia, leucocitúria +++, hematúria microscópica e nitrito positivo. Urocultura colhida por cateterismo, com antibiograma em 72 horas.\n\nQual o manejo terapêutico apropriado?",
    "options": [
      "(A) Ceftriaxona intravenosa e troca para antibiótico oral após 48 horas sem febre.",
      "(B) Cefalexina por via oral por 10 dias, com reavaliação ambulatorial em 48 horas.",
      "(C) Manutenção de suporte clínico até que saia o resultado da urocultura.",
      "(D) Ciprofloxacino por via intravenosa até que saia o resultado da urocultura."
    ],
    "correctAnswer": 0,
    "explanation": "Lactente com febre, dor em flanco e urina infecciosa: pielonefrite aguda. Em mau estado geral, com vômitos e recusa alimentar, indica-se antibiótico parenteral (ceftriaxona ou outra cefalosporina de 3ª geração) logo após a coleta da urocultura, com transição para via oral guiada pelo antibiograma após melhora clínica e 24–48 horas afebril, completando 7–14 dias.",
    "commentary": "Cefalexina oral (B): cefalosporina de 1ª geração com cobertura e concentração renal insuficientes para pielonefrite em criança toxemiada que vomita.\n\nAguardar a urocultura (C): o atraso do antibiótico na pielonefrite aumenta o risco de cicatriz renal.\n\nCiprofloxacino IV (D): fluoroquinolonas não são primeira escolha em pediatria; ficam para situações de resistência.",
    "reference": "SBP — Infecção do trato urinário na infância (Departamento de Nefrologia, 2021); AAP — Urinary Tract Infection Clinical Practice Guideline (2011, reafirmada 2016)",
    "tags": [
      "infecção do trato urinário",
      "pielonefrite",
      "nefrologia pediátrica",
      "ceftriaxona"
    ]
  },
  {
    "id": "hiae2026-33",
    "topography": "11",
    "topic": "Asma infantil",
    "module": "Pediatria",
    "text": "Lactente de 12 meses com quatro episódios de sibilância desde os 8 meses, um deles com hospitalização. Todos ocorreram após quadros respiratórios virais. Entre as crises, mantém sintomas respiratórios leves. Exame: eutrófico, eupneico, roncos de transmissão e lesões eczematosas em fossas cubitais e poplíteas.\n\nCom base no GINA 2025 para menores de 5 anos, qual a conduta terapêutica correta?",
    "options": [
      "(A) Manter salbutamol inalatório sob demanda durante as crises.",
      "(B) Corticoide inalatório diariamente, associado a salbutamol sob demanda.",
      "(C) Tratamento de suporte exclusivo nas crises.",
      "(D) Associar corticoide oral a salbutamol por 3 a 5 dias nas crises."
    ],
    "correctAnswer": 1,
    "explanation": "Em menores de 5 anos, o GINA recomenda iniciar controlador quando o padrão de sintomas é compatível com asma e há sibilância frequente ou episódios graves: ≥ 3 episódios por ano, crise grave com hospitalização, sintomas entre as crises. Este lactente tem 4 episódios em 4 meses, uma internação, sintomas intercrise e atopia (dermatite atópica). A conduta é corticoide inalatório em dose baixa diária (etapa 2), com espaçador e máscara, mais salbutamol de resgate, reavaliando em 2–3 meses.",
    "commentary": "Só salbutamol sob demanda (A) ou só suporte (C): adequado para sibilância viral infrequente; não para episódios frequentes, graves e com sintomas intercrise.\n\nCorticoide oral nas crises (D): uso repetido em crianças pequenas não é recomendado (efeitos adversos e benefício incerto); não substitui o controlador.",
    "reference": "GINA 2025 — Management of asthma in children 5 years and younger",
    "tags": [
      "sibilância recorrente",
      "asma",
      "corticoide inalatório",
      "pneumologia pediátrica"
    ]
  },
  {
    "id": "hiae2026-34",
    "topography": "11",
    "topic": "Alimentação complementar",
    "module": "Pediatria",
    "text": "Lactente de 6 meses, irmão de criança com alergia alimentar grave a castanhas, está em fase de introdução alimentar. Considerando o risco aumentado para alergia alimentar, qual a orientação adequada segundo as diretrizes atuais?",
    "options": [
      "(A) Mensurar as IgE específicas para os alimentos mais alergênicos (leite, ovo, peixes, amendoim e castanhas) antes da introdução.",
      "(B) Postergar a introdução de alimentos potencialmente alergênicos para depois do primeiro ano de vida.",
      "(C) Iniciar qualquer alimento a partir deste momento, respeitando valor nutricional e cultura alimentar.",
      "(D) Evitar castanhas e utilizar fórmula extensamente hidrolisada caso seja necessário complementar o leite materno."
    ],
    "correctAnswer": 2,
    "explanation": "As evidências atuais (estudo LEAP e outros) mostram que atrasar alimentos alergênicos não previne — e pode até aumentar — a alergia alimentar. Por isso, a recomendação da SBP/ASBAI e das diretrizes internacionais é introduzir todos os grupos alimentares a partir dos 6 meses, incluindo os potencialmente alergênicos (ovo, amendoim, peixe, castanhas em forma segura), respeitando a cultura alimentar da família, mesmo em lactentes com irmão alérgico.",
    "commentary": "Dosar IgE antes (A): testes sem sintomas geram muitos falsos-positivos (sensibilização sem alergia) e levam a restrições desnecessárias.\n\nAdiar para depois de 1 ano (B): contraria a evidência atual; a introdução tardia aumenta o risco de alergia.\n\nEvitar castanhas e usar fórmula hidrolisada (D): fórmulas hidrolisadas não previnem alergia, e evitar o alimento não é recomendado em quem nunca reagiu.",
    "reference": "Consenso Brasileiro sobre Alergia Alimentar (SBP/ASBAI, 2018); Ministério da Saúde — Guia Alimentar para Crianças Brasileiras Menores de 2 Anos (2019); EAACI Guideline on preventing food allergy (2020)",
    "tags": [
      "alergia alimentar",
      "introdução alimentar",
      "prevenção",
      "nutrição infantil"
    ]
  },
  {
    "id": "hiae2026-35",
    "topography": "10",
    "module": "Pediatria",
    "text": "Menino de 14 anos apresenta febre alta há 7 dias, dor de garganta e exantema maculopapular disseminado. Nega uso recente de antibióticos. Ao exame: exsudato amarelado em amígdalas, linfadenopatia generalizada, esplenomegalia e hepatomegalia discretas. O exantema acomete tronco, face e membros, sem prurido.\n\nConsiderando a principal hipótese diagnóstica, qual achado laboratorial é mais característico?",
    "options": [
      "(A) Anemia normocítica com reticulocitose.",
      "(B) Leucopenia intensa com neutropenia absoluta.",
      "(C) Eosinofilia periférica significativa.",
      "(D) Linfocitose com presença de linfócitos atípicos."
    ],
    "correctAnswer": 3,
    "explanation": "Adolescente com febre prolongada, faringoamigdalite exsudativa, linfadenopatia generalizada e hepatoesplenomegalia: mononucleose infecciosa pelo vírus Epstein-Barr. O achado laboratorial típico é linfocitose com linfócitos atípicos (> 10%), acompanhada de elevação leve de transaminases. A confirmação é por anticorpos heterófilos ou sorologia específica (anti-VCA IgM). O exantema aparece em parte dos casos e é muito frequente após amoxicilina.",
    "commentary": "Anemia com reticulocitose (A): sugere hemólise; anemia hemolítica autoimune é complicação rara da mononucleose, não achado característico.\n\nLeucopenia com neutropenia intensa (B): pode haver neutropenia leve e transitória, mas o padrão é de linfocitose.\n\nEosinofilia (C): sugere parasitose, alergia a fármacos (como DRESS) ou outras causas; não é típica.",
    "reference": "Nelson — Tratado de Pediatria (Epstein-Barr); Red Book (AAP) 2024",
    "tags": [
      "mononucleose infecciosa",
      "Epstein-Barr",
      "linfócitos atípicos",
      "infectologia pediátrica"
    ]
  },
  {
    "id": "hiae2026-36",
    "topography": "2.1",
    "topic": "SDRA",
    "module": "Pediatria",
    "text": "Paciente de 7 anos está internado em UTI pediátrica por queimaduras em 40% da superfície corporal. Está intubado, em ventilação mecânica, sem drogas vasoativas. Nas últimas 24 horas apresentou piora ventilatória importante (radiografia abaixo). Sem disfunção hemodinâmica grave; ecocardiograma funcional normal.\n\nParâmetros em modo assistido-controlado, pressão controlada:\n• PEEP: 8 cmH₂O\n• FR: 30 irpm\n• Pressão controlada (acima da PEEP): 18 cmH₂O\n• Tempo inspiratório: 0,8 s\n• FiO₂: 100%\n• Volume corrente médio: 7 mL/kg\n• Pressão média de vias aéreas: 15 cmH₂O\n\nGasometria arterial: pH 7,24; pCO₂ 60; pO₂ 100; HCO₃⁻ 23; BE –2; SatO₂ 84%.\n\nAssinale a alternativa com o valor mais adequado do Índice de Oxigenação (IO) e a melhor conduta ventilatória nesse momento.",
    "options": [
      "(A) IO: 15 — Aumentar PEEP para 10, tentar baixar PC para 15, objetivando volume corrente de 4 a 6 mL/kg por ciclo; diminuir FR para 25; tolerar hipercapnia até pH de 7,2.",
      "(B) IO: 18 — Aumentar PEEP para 12, tentar baixar PC para 15, objetivando volume corrente de 4 a 6 mL/kg por ciclo; tolerar hipercapnia até pH de 7,15.",
      "(C) IO: 15 — Aumentar PEEP para 10, aumentar PC para 20, objetivando melhora do volume corrente e da hipercapnia; diminuir FR para 22.",
      "(D) IO: 18 — Aumentar PEEP para 10, manter PC em 18, com alvo de volume corrente de 6 a 8 mL/kg por ciclo; diminuir FR para 25."
    ],
    "correctAnswer": 0,
    "image": "/images/hiae2026-36.webp",
    "explanation": "Índice de oxigenação = (FiO₂ × pressão média de vias aéreas × 100) / PaO₂ = (1,0 × 15 × 100) / 100 = 15. Pelo PALICC, IO entre 8 e 16 caracteriza SDRA pediátrica moderada.\n\nA estratégia é ventilação protetora: titular PEEP para cima (melhorar recrutamento e oxigenação), limitar a pressão de distensão e o volume corrente (alvo de 4–6 mL/kg na SDRA mais grave/complacência ruim) e aceitar hipercapnia permissiva com pH ≥ 7,20. A banca combinou essas medidas na alternativa A.",
    "commentary": "IO de 18 (B e D): o cálculo correto é 15. Além disso, a alternativa D mantém volume corrente de 6–8 mL/kg, acima do alvo protetor, e a B tolera pH até 7,15, abaixo do limite habitual.\n\nAumentar a pressão controlada (C): aumentaria o volume corrente e a lesão pulmonar induzida pelo ventilador; a meta é reduzir a pressão de distensão.",
    "reference": "PALICC-2 — Second Pediatric Acute Lung Injury Consensus Conference (2023)",
    "tags": [
      "SDRA pediátrica",
      "índice de oxigenação",
      "ventilação mecânica protetora",
      "terapia intensiva pediátrica",
      "queimaduras"
    ]
  },
  {
    "id": "hiae2026-37",
    "topography": "3.2",
    "topic": "Hepatites virais",
    "module": "Pediatria",
    "text": "Criança de 8 anos, previamente saudável, apresenta febre baixa, náuseas, prostração, dor abdominal e icterícia. Há 2 dias os pais notaram urina escura e fezes claras. Frequenta escola pública, onde colegas tiveram sintomas semelhantes. Exame: hepatomegalia dolorosa e icterícia. AST e ALT significativamente elevadas; bilirrubina total 6,5 mg/dL (direta 4,2 mg/dL). Aguarda sorologias.\n\nDe acordo com os dados, a conduta imediata adequada consiste em:",
    "options": [
      "(A) Iniciar antibioticoterapia empírica com ceftriaxona, pela possibilidade de colangite aguda.",
      "(B) Realizar lavagem gástrica e uso de carvão ativado pela suspeita de intoxicação exógena.",
      "(C) Instituir medidas de suporte clínico e sintomático, com hidratação, alimentação leve e observação.",
      "(D) Iniciar tratamento com antivirais, como ribavirina, enquanto aguarda sorologia."
    ],
    "correctAnswer": 2,
    "explanation": "Quadro de hepatite aguda (pródromo, icterícia, colúria, acolia, transaminases muito elevadas) com casos semelhantes na escola: hepatite A, de transmissão fecal-oral. O tratamento é de suporte: hidratação, alimentação conforme tolerância (sem dietas restritivas), repouso relativo, evitar hepatotóxicos e monitorar sinais de insuficiência hepática (INR, encefalopatia, hipoglicemia). Também cabem notificação e medidas de controle para os contatos (vacina).",
    "commentary": "Ceftriaxona por colangite (A): colangite é rara em crianças e cursaria com febre alta, dor em hipocôndrio direito e dilatação biliar; o padrão aqui é hepatocelular e epidêmico.\n\nLavagem gástrica e carvão (B): não há história de ingestão de tóxicos, e a lavagem não tem papel após dias de evolução.\n\nRibavirina (D): não tem indicação na hepatite A, que é autolimitada.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde (hepatites virais); Nelson — Tratado de Pediatria",
    "tags": [
      "hepatite A",
      "hepatite viral aguda",
      "icterícia",
      "gastroenterologia pediátrica"
    ]
  },
  {
    "id": "hiae2026-38",
    "topography": "11",
    "topic": "Doença de Kawasaki",
    "module": "Pediatria",
    "text": "Lactente de 5 meses é admitido com febre há 6 dias, conjuntivite bilateral não purulenta, língua em framboesa, exantema polimorfo e edema de mãos e pés. Exames: PCR 120 mg/L, plaquetas 600.000/mm³ e leucocitose. O ecocardiograma no 6º dia mostra escore-Z de 2,7 na artéria coronária direita.\n\nDe acordo com as diretrizes da American Heart Association (AHA) de 2024, qual terapêutica está indicada nos pacientes classificados como de alto risco nessa doença?",
    "options": [
      "(A) Imunoglobulina intravenosa 2 g/kg + corticoterapia ou agentes biológicos, associada ao ácido acetilsalicílico.",
      "(B) Imunoglobulina intravenosa 1 g/kg + corticoterapia ou agentes biológicos, associada ao ácido acetilsalicílico.",
      "(C) Imunoglobulina intravenosa 2 g/kg + ácido acetilsalicílico.",
      "(D) Imunoglobulina intravenosa 1 g/kg + ácido acetilsalicílico."
    ],
    "correctAnswer": 0,
    "explanation": "Doença de Kawasaki em lactente menor de 6 meses, já com dilatação coronariana (escore-Z ≥ 2,5) ao diagnóstico: grupo de alto risco para aneurismas e resistência à imunoglobulina. A AHA (2024) recomenda, além do tratamento padrão — imunoglobulina IV 2 g/kg em dose única e AAS —, terapia adjuvante primária com corticoide (ou, alternativamente, agentes biológicos como infliximabe) para reduzir a progressão coronariana.",
    "commentary": "Imunoglobulina 1 g/kg (B e D): a dose recomendada é 2 g/kg em infusão única; 1 g/kg é subdose.\n\nImunoglobulina 2 g/kg + AAS isoladamente (C): é o tratamento do paciente de baixo risco; no alto risco recomenda-se intensificar com corticoide ou biológico.",
    "reference": "AHA Scientific Statement — Update on Diagnosis and Management of Kawasaki Disease (Jone et al., Circulation 2024)",
    "tags": [
      "doença de Kawasaki",
      "imunoglobulina",
      "aneurisma coronariano",
      "reumatologia pediátrica"
    ]
  },
  {
    "id": "hiae2026-39",
    "topography": "11",
    "topic": "Obesidade infantil",
    "module": "Pediatria",
    "text": "Em consulta pediátrica de rotina, os pais de um menino de 8 anos relatam uso excessivo de telas e ausência de atividade física, exceto as aulas de Educação Física duas vezes por semana. A alimentação é inadequada, com pouca fruta e legume e preferência por ultraprocessados. O índice de massa corporal (IMC) está representado na curva abaixo.\n\nAssinale a alternativa com a classificação do estado nutricional e os exames complementares iniciais indicados pela Sociedade Brasileira de Pediatria.",
    "options": [
      "(A) Obesidade grave; insulina, LDL, TGP e hemograma.",
      "(B) Obesidade; glicemia de jejum, perfil lipídico e TGP.",
      "(C) Obesidade grave; TSH, perfil lipídico e perfil de ferro.",
      "(D) Sobrepeso; glicemia de jejum, LDL, insulina e hemograma."
    ],
    "correctAnswer": 1,
    "image": "/images/hiae2026-39.webp",
    "explanation": "Na curva da OMS de IMC para idade (5 a 19 anos), o ponto de cerca de 22 kg/m² aos 8 anos fica entre os escores-z +2 e +3. Classificação para essa faixa: escore-z > +1 e ≤ +2 = sobrepeso; > +2 e ≤ +3 = obesidade; > +3 = obesidade grave. Portanto, obesidade.\n\nA SBP recomenda, na avaliação inicial da criança com obesidade, rastrear comorbidades com glicemia de jejum, perfil lipídico completo e ALT (TGP) para esteatose hepática.",
    "commentary": "Obesidade grave (A e C): exigiria IMC acima do escore-z +3; o ponto está abaixo dessa linha. Insulina de jejum não é recomendada de rotina (sem valor de corte bem definido).\n\nSobrepeso (D): corresponderia a escore-z entre +1 e +2; o paciente está acima de +2.",
    "reference": "SBP — Manual de Orientação: Obesidade na infância e adolescência (3ª ed., 2019); OMS — Curvas de IMC para idade (2007)",
    "tags": [
      "obesidade infantil",
      "curvas de crescimento",
      "IMC",
      "puericultura"
    ]
  },
  {
    "id": "hiae2026-40",
    "topography": "1.1",
    "topic": "Encefalite",
    "module": "Pediatria",
    "text": "Menina de 4 anos é levada ao pronto atendimento com febre há 48 horas, de até 38,8 °C. Nas últimas 12 horas, os pais notaram alteração do comportamento, com episódios de confusão mental, irritabilidade e sonolência progressiva. Na sala de emergência, apresentou pico febril e crise convulsiva focal, controlada com midazolam e fenitoína intravenosos.\n\nConsiderando o quadro, assinale as hipóteses diagnósticas mais prováveis.",
    "options": [
      "(A) Meningoencefalite e convulsão febril complexa.",
      "(B) Meningite bacteriana e convulsão febril complexa.",
      "(C) Meningoencefalite e crise convulsiva sintomática aguda.",
      "(D) Meningite bacteriana e crise convulsiva sintomática aguda."
    ],
    "correctAnswer": 2,
    "explanation": "Febre com alteração do comportamento, confusão e sonolência progressiva por horas antes da crise indicam acometimento do parênquima cerebral: meningoencefalite (por exemplo, encefalite herpética, que costuma causar crises focais). A crise convulsiva é consequência de uma agressão aguda ao sistema nervoso central — crise sintomática aguda.\n\nO diagnóstico de convulsão febril exige ausência de infecção do sistema nervoso central; por isso o termo não se aplica.",
    "commentary": "Convulsão febril complexa (A e B): só é diagnosticada quando não há infecção do SNC ou outra causa definida; aqui, a alteração prévia do estado mental sugere encefalite.\n\nMeningite bacteriana (D): pode causar crises, mas o predomínio de alteração comportamental e do nível de consciência por horas, com crise focal, sugere acometimento encefálico; a meningoencefalite é a hipótese mais abrangente. Na prática, a investigação inclui líquor, PCR para herpes e aciclovir empírico.",
    "reference": "SBP — Encefalites na infância; ILAE — Definition of acute symptomatic seizure (2010); IDSA — The Management of Encephalitis (2008)",
    "tags": [
      "meningoencefalite",
      "crise convulsiva",
      "convulsão febril",
      "neurologia pediátrica"
    ]
  },
  {
    "id": "hiae2026-41",
    "topography": "4.1",
    "topic": "Síndrome nefrítica",
    "module": "Pediatria",
    "text": "Menino de 10 anos é atendido na UBS por urina avermelhada há dois dias, sem febre, disúria ou queixas abdominais. Teve faringoamigdalite há cerca de 2 semanas, tratada ambulatorialmente. Ao exame: edema palpebral discreto (1+/4+) e PA de 130 × 85 mmHg, acima do percentil 95 para a idade. Foram solicitados exames, e o paciente segue em acompanhamento.\n\nCom base na hipótese diagnóstica mais provável, assinale a alternativa correta.",
    "options": [
      "(A) A presença de hipocomplementemia (C3 e CH50 reduzidos) é achado patognomônico dessa glomerulopatia.",
      "(B) A biópsia renal revela, classicamente, depósitos de IgA no mesângio.",
      "(C) A hematúria observada nesses casos é predominantemente formada por hemácias isomórficas.",
      "(D) A hematúria microscópica persistente pode durar até 18 meses, sem representar critério de mau prognóstico."
    ],
    "correctAnswer": 3,
    "explanation": "Síndrome nefrítica (hematúria, edema, hipertensão) cerca de 2 semanas após faringoamigdalite: glomerulonefrite difusa aguda pós-estreptocócica. A evolução costuma ser benigna: edema e hipertensão melhoram em 1–2 semanas, o C3 normaliza em até 8 semanas, e a hematúria microscópica pode persistir por até 1–2 anos sem significar mau prognóstico.\n\nSinais de alarme que indicam biópsia: C3 baixo por mais de 8 semanas, proteinúria nefrótica persistente, piora da função renal ou hematúria macroscópica por mais de 4 semanas.",
    "commentary": "Hipocomplementemia patognomônica (A): o C3 baixo é muito frequente, mas não é patognomônico — ocorre também em glomerulonefrite membranoproliferativa, lúpus e outras.\n\nDepósitos de IgA (B): são da nefropatia por IgA (doença de Berger), que causa hematúria concomitante à infecção (1–3 dias), não após 2 semanas. Na GNPE, a biópsia mostra 'humps' subepiteliais com C3 e IgG.\n\nHemácias isomórficas (C): a hematúria glomerular é dismórfica, com cilindros hemáticos.",
    "reference": "SBP — Glomerulonefrite difusa aguda pós-estreptocócica (Departamento de Nefrologia); Nelson — Tratado de Pediatria",
    "tags": [
      "glomerulonefrite pós-estreptocócica",
      "síndrome nefrítica",
      "hematúria",
      "nefrologia pediátrica"
    ]
  },
  {
    "id": "hiae2026-42",
    "topography": "11",
    "module": "Pediatria",
    "text": "Menina de 8 anos é levada à puericultura para avaliação do crescimento. A altura está abaixo do percentil 3, com velocidade de crescimento de 3 cm/ano. Ao exame: linfedema residual em dorso dos pés, pescoço curto e alado.\n\nConsiderando o diagnóstico mais provável, outras características comumente encontradas nessa doença são:",
    "options": [
      "(A) Valva aórtica bicúspide e cúbito varo.",
      "(B) Puberdade precoce e hipotireoidismo.",
      "(C) Valva aórtica bicúspide e falência ovariana.",
      "(D) Infertilidade e hirsutismo."
    ],
    "correctAnswer": 2,
    "explanation": "Menina com baixa estatura, velocidade de crescimento reduzida, pescoço alado e linfedema de pés: síndrome de Turner (45,X ou mosaicos). Características frequentes: cardiopatias do lado esquerdo — valva aórtica bicúspide (a mais comum) e coarctação da aorta —, disgenesia gonadal com falência ovariana (ausência ou parada da puberdade, infertilidade), rim em ferradura, hipotireoidismo autoimune, cúbito valgo e implantação baixa dos cabelos.",
    "commentary": "Cúbito varo (A): o achado típico do Turner é cúbito valgo (aumento do ângulo de carregamento).\n\nPuberdade precoce (B): ocorre o contrário — atraso ou ausência de puberdade pela falência ovariana. O hipotireoidismo é comum, mas o par está errado.\n\nHirsutismo (D): não há hiperandrogenismo; a infertilidade existe, mas o hirsutismo não faz parte do quadro.",
    "reference": "Clinical practice guidelines for the care of girls and women with Turner syndrome (Gravholt et al., 2017; atualização 2024); SBP — Síndrome de Turner",
    "tags": [
      "síndrome de Turner",
      "baixa estatura",
      "valva aórtica bicúspide",
      "genética"
    ]
  },
  {
    "id": "hiae2026-43",
    "topography": "4.2",
    "module": "Pediatria",
    "text": "Na consulta de rotina, o pediatra não consegue palpar o testículo direito na bolsa escrotal de um menino de 1 ano e 6 meses e observa hipotrofia da bolsa correspondente. Considerando o diagnóstico de criptorquidia, assinale a alternativa correta em relação às informações que devem ser dadas à família.",
    "options": [
      "(A) Infertilidade e risco de malignidade são complicações possíveis nos testículos não descidos e variam conforme a localização testicular.",
      "(B) O tratamento cirúrgico da criptorquidia deveria ter sido realizado antes dos 6 meses de idade.",
      "(C) O testículo criptorquídico deve ser removido cirurgicamente assim que o diagnóstico for estabelecido, devido ao risco de câncer testicular.",
      "(D) O tratamento deve ser conservador, pois a maioria dos casos se resolve espontaneamente após os 18 meses de idade."
    ],
    "correctAnswer": 0,
    "explanation": "Testículos não descidos têm maior risco de infertilidade (pela temperatura mais alta, que lesa as células germinativas) e de tumor de células germinativas. O risco é maior quanto mais alto o testículo (intra-abdominal > inguinal) e quanto mais tardia a correção. A orquidopexia, idealmente entre 6 e 18 meses, melhora a fertilidade e facilita o autoexame, embora reduza apenas parcialmente o risco de câncer.",
    "commentary": "Cirurgia antes dos 6 meses (B): até os 6 meses ainda pode haver descida espontânea; a cirurgia é recomendada entre 6 e 18 meses.\n\nOrquiectomia ao diagnóstico (C): a conduta é a orquidopexia; a remoção fica para testículo atrófico/inviável ou criptorquidia unilateral após a puberdade.\n\nConduta conservadora após 18 meses (D): a descida espontânea praticamente não ocorre depois dos 6 meses; aguardar piora o prognóstico.",
    "reference": "AUA Guideline — Evaluation and Treatment of Cryptorchidism (2014, reafirmada 2018); EAU/ESPU Guidelines on Paediatric Urology (2024)",
    "tags": [
      "criptorquidia",
      "orquidopexia",
      "urologia pediátrica",
      "puericultura"
    ]
  },
  {
    "id": "hiae2026-44",
    "topography": "14",
    "topic": "Emergências pediátricas",
    "module": "Pediatria",
    "text": "Um bebê de 1 mês está mamando no seio materno quando, de repente, apresenta engasgo com tosse e cianose perioral, mantendo-se consciente. A mãe chama ajuda.\n\nQual conduta imediata está indicada?",
    "options": [
      "(A) Fazer manobra de Heimlich comprimindo a região superior do abdome.",
      "(B) Levantar o bebê, remover o excesso de leite visível e fazer estímulo tátil nas costas.",
      "(C) Fazer a manobra dos cinco golpes entre as escápulas e cinco compressões torácicas.",
      "(D) Iniciar manobras de ressuscitação cardiopulmonar (RCP)."
    ],
    "correctAnswer": 2,
    "explanation": "Lactente consciente com obstrução de via aérea por corpo estranho com sinais de ineficácia (cianose): a manobra indicada é a desobstrução do lactente — bebê apoiado no antebraço com a cabeça mais baixa, 5 golpes firmes no dorso entre as escápulas, seguidos de 5 compressões torácicas no terço inferior do esterno, repetindo até desobstruir ou o bebê perder a consciência (quando se inicia a RCP).",
    "commentary": "Heimlich (A): compressões abdominais são contraindicadas em menores de 1 ano, pelo risco de lesão de vísceras (fígado e baço desprotegidos).\n\nEstímulo tátil e limpar o leite (B): servem para tosse eficaz sem sinais de gravidade; com cianose, a obstrução é significativa e exige manobras de desobstrução.\n\nRCP imediata (D): só quando o lactente fica inconsciente/irresponsivo.",
    "reference": "AHA — Pediatric Basic Life Support (2020); SBP — Manobras de desobstrução de vias aéreas em lactentes",
    "tags": [
      "obstrução de via aérea por corpo estranho",
      "engasgo",
      "suporte básico de vida",
      "emergência pediátrica"
    ]
  },
  {
    "id": "hiae2026-45",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Pediatria",
    "text": "Menino de 4 anos, com epilepsia em uso regular de ácido valproico há 8 meses e sem outras comorbidades, é levado ao pronto atendimento com dor epigástrica intensa há dois dias, náuseas e vômitos. Exame: regular estado geral, desidratado (2+/4+), dor à palpação epigástrica, sem irritação peritoneal, afebril, anictérico, com hábito intestinal preservado.\n\nExames:\n• TGO: 28 U/L (VR até 40)\n• TGP: 30 U/L (VR até 41)\n• Amilase: 450 U/L (VR até 100)\n• Lipase: 650 U/L (VR até 60)\n• Gama-GT e bilirrubinas normais\n\nQual é o diagnóstico mais provável?",
    "options": [
      "(A) Hepatite aguda de etiologia medicamentosa.",
      "(B) Colecistite alitiásica associada ao uso de anticonvulsivante.",
      "(C) Gastrite aguda funcional por irritação gástrica.",
      "(D) Pancreatite aguda induzida por ácido valproico."
    ],
    "correctAnswer": 3,
    "explanation": "Dor epigástrica intensa com vômitos e amilase/lipase acima de 3 vezes o limite superior: pancreatite aguda (2 dos 3 critérios de Atlanta/INSPPIRE). O ácido valproico é uma das drogas mais associadas à pancreatite em crianças, principalmente nos primeiros meses de uso e independentemente da dose. A conduta inclui suspender ou trocar o anticonvulsivante com o neurologista, além do suporte (hidratação, analgesia, nutrição precoce).",
    "commentary": "Hepatite medicamentosa (A): o valproato pode ser hepatotóxico, mas transaminases, bilirrubinas e gama-GT estão normais.\n\nColecistite alitiásica (B): ocorre em pacientes graves/críticos, com dor em hipocôndrio direito e alterações na imagem; não explica a hiperamilasemia com hiperlipasemia.\n\nGastrite (C): não eleva enzimas pancreáticas desse modo.",
    "reference": "INSPPIRE — Definitions of pediatric pancreatitis (Morinville et al., 2012); NASPGHAN Clinical Report on management of acute pancreatitis in children (2018)",
    "tags": [
      "pancreatite aguda",
      "ácido valproico",
      "efeitos adversos de medicamentos",
      "gastroenterologia pediátrica"
    ]
  },
  {
    "id": "hiae2026-46",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 57 anos, assintomática, sem história familiar de câncer de mama, traz mamografia de rastreamento (imagem abaixo). O exame físico não mostra nódulos palpáveis nem linfadenopatia axilar.\n\nQual a conduta diagnóstica mais apropriada e a hipótese histopatológica mais provável, caso se confirme malignidade?",
    "options": [
      "(A) Core biopsy (agulha grossa) guiada por ultrassonografia; diagnóstico provável: carcinoma invasivo.",
      "(B) Core biopsy (agulha grossa) guiada por estereotaxia; diagnóstico provável: carcinoma ductal in situ.",
      "(C) Biópsia percutânea vácuo-assistida (mamotomia) guiada por estereotaxia; diagnóstico provável: carcinoma ductal in situ.",
      "(D) Biópsia percutânea vácuo-assistida (mamotomia) guiada por estereotaxia; diagnóstico provável: carcinoma invasivo."
    ],
    "correctAnswer": 2,
    "image": "/images/hiae2026-46.webp",
    "explanation": "A mamografia mostra agrupamento de microcalcificações finas e pleomórficas, sem nódulo associado (BI-RADS 4). Microcalcificações isoladas são a forma mais comum de apresentação do carcinoma ductal in situ.\n\nComo as calcificações geralmente não são visíveis ao ultrassom, a biópsia é guiada por estereotaxia (mamografia). A biópsia a vácuo (mamotomia) é preferida porque retira fragmentos maiores e em maior número, reduz a subestimação diagnóstica e permite confirmar a retirada das calcificações na radiografia dos fragmentos.",
    "commentary": "Core biopsy guiada por ultrassom (A): microcalcificações sem nódulo raramente são vistas no ultrassom; e o padrão sugere CDIS mais que invasivo.\n\nCore biopsy por estereotaxia (B): é possível, mas com fragmentos menores e maior taxa de subestimação; a vácuo é a técnica preferida para calcificações.\n\nCarcinoma invasivo (D): sem nódulo ou distorção associados, a hipótese principal para calcificações agrupadas é CDIS.",
    "reference": "Colégio Brasileiro de Radiologia — Recomendações para biópsias mamárias percutâneas; ACR BI-RADS Atlas (5ª ed.)",
    "tags": [
      "câncer de mama",
      "microcalcificações",
      "carcinoma ductal in situ",
      "mamotomia",
      "mastologia"
    ]
  },
  {
    "id": "hiae2026-47",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 16 anos procura o ambulatório de ginecologia por nunca ter menstruado. Sua mãe teve menopausa precoce aos 37 anos. O exame físico mostra mamas e pelos pubianos em Tanner IV, índice de Ferriman de 7, peso 59 kg e altura 1,65 m. Traz exames recentes:\n• FSH: 5 mUI/mL\n• LH: 7 mUI/mL\n• Prolactina: 17 ng/mL\n• TSH: 2,6 µUI/mL\n\nQual é o próximo passo na investigação diagnóstica?",
    "options": [
      "(A) Solicitar ressonância magnética da hipófise.",
      "(B) Solicitar ultrassonografia pélvica e abdominal.",
      "(C) Solicitar cariótipo a partir de sangue periférico.",
      "(D) Solicitar outras dosagens hormonais, incluindo estradiol e testosterona."
    ],
    "correctAnswer": 1,
    "explanation": "Amenorreia primária com desenvolvimento mamário e pelos normais (Tanner IV) e gonadotrofinas, prolactina e TSH normais indica eixo hipotálamo-hipófise-ovário funcionante e estrogenização adequada. O problema provável é anatômico: agenesia mülleriana (síndrome de Mayer-Rokitansky-Küster-Hauser) ou obstrução do trato de saída (hímen imperfurado, septo vaginal transverso). O próximo passo é a ultrassonografia pélvica (presença de útero) e abdominal (malformações renais associadas), após exame ginecológico.",
    "commentary": "Ressonância de hipófise (A): seria útil se houvesse hipogonadismo hipogonadotrófico ou hiperprolactinemia; o eixo está normal.\n\nCariótipo (C): é indicado na insuficiência ovariana (FSH elevado) ou se não houver útero com pelos escassos (insensibilidade androgênica); a menopausa precoce materna lembra pré-mutação do X frágil, mas o FSH normal afasta falência ovariana.\n\nMais dosagens hormonais (D): com desenvolvimento puberal normal e gonadotrofinas normais, novas dosagens não esclarecem; a testosterona seria útil se a imagem mostrasse ausência de útero.",
    "reference": "FEBRASGO — Amenorreia primária (Protocolo FEBRASGO de Ginecologia); ASRM — Current evaluation of amenorrhea (2008)",
    "tags": [
      "amenorreia primária",
      "agenesia mülleriana",
      "ginecologia infanto-puberal",
      "ginecologia endócrina"
    ]
  },
  {
    "id": "hiae2026-48",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Em relação aos cuidados no ciclo gravídico-puerperal de mulheres vivendo com HIV, é INCORRETO afirmar que:",
    "options": [
      "(A) Recomenda-se administrar vacina para hepatite A em todas as gestantes suscetíveis.",
      "(B) Provas de função renal e hepática são parte da rotina propedêutica laboratorial.",
      "(C) A vacinação contra Haemophilus deve ser evitada naquelas mulheres com menos de 19 anos.",
      "(D) O tratamento da tuberculose latente, em mulheres com contagem de CD4 < 350 células/mm³, deve ser realizado com isoniazida, associada à piridoxina."
    ],
    "correctAnswer": 2,
    "explanation": "A questão pede a INCORRETA. Pessoas vivendo com HIV menores de 19 anos não vacinadas devem receber a vacina contra Haemophilus influenzae tipo b (vacina inativada, disponível nos CRIE), e a gestação não contraindica vacinas inativadas. Portanto, 'evitar' a vacina nessa faixa etária está errado.",
    "commentary": "Hepatite A (A): correta — vacina inativada, recomendada para gestantes com HIV suscetíveis.\n\nFunção renal e hepática (B): correta — fazem parte da rotina, inclusive pelo monitoramento da toxicidade dos antirretrovirais (tenofovir, por exemplo).\n\nTuberculose latente (D): correta — na gestante, o esquema preferido é isoniazida com piridoxina (para prevenir neuropatia); o tratamento da ILTB em PVHIV com CD4 ≤ 350 é indicado independentemente da prova tuberculínica.",
    "reference": "Ministério da Saúde — PCDT para Prevenção da Transmissão Vertical de HIV, Sífilis e Hepatites Virais (2022); Manual dos Centros de Referência para Imunobiológicos Especiais (2023)",
    "tags": [
      "HIV na gestação",
      "vacinação",
      "tuberculose latente",
      "pré-natal de alto risco"
    ]
  },
  {
    "id": "hiae2026-49",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Quanto ao rastreio de pré-eclâmpsia, assinale a alternativa correta.",
    "options": [
      "(A) Na avaliação dopplervelocimétrica, o aumento do índice de pulsatilidade da artéria oftálmica materna traduz o aumento da resistência vascular periférica materna.",
      "(B) Nas gestantes classificadas como de alto risco, recomenda-se administrar ácido acetilsalicílico 1,0 g/dia, preferencialmente à noite.",
      "(C) O rastreio realizado entre 11 e 13 semanas, por uma combinação de fatores maternos, índices biofísicos e dosagens bioquímicas, apresenta sensibilidade de 95% para pré-eclâmpsia pré-termo.",
      "(D) A dosagem do fator de crescimento placentário encontra-se aumentada entre 11 e 13 semanas de gestação."
    ],
    "correctAnswer": 2,
    "explanation": "O rastreamento combinado do primeiro trimestre (algoritmo da Fetal Medicine Foundation) usa fatores maternos, pressão arterial média, índice de pulsatilidade das artérias uterinas e PlGF. Tem alta taxa de detecção para pré-eclâmpsia de início precoce/pré-termo, e as gestantes de alto risco recebem AAS em dose baixa, o que reduz a pré-eclâmpsia pré-termo (estudo ASPRE). A banca considerou correta a afirmativa de alta sensibilidade (95%) para pré-eclâmpsia pré-termo.",
    "commentary": "Artéria oftálmica (A): na pré-eclâmpsia o índice de pulsatilidade da oftálmica diminui (hiperperfusão cerebral), e reflete a circulação central, não a resistência periférica.\n\nAAS 1 g/dia (B): a dose recomendada é baixa — 100 a 150 mg à noite, de 12–16 até 36 semanas.\n\nPlGF aumentado (D): o PlGF está diminuído nas gestações que desenvolverão pré-eclâmpsia, pela disfunção placentária.\n\nPonto de discussão: na literatura da Fetal Medicine Foundation, o rastreamento combinado detecta cerca de 90% da pré-eclâmpsia precoce (< 32–34 semanas) e cerca de 75% da pré-termo (< 37 semanas), com 10% de falso-positivo. Os 95% da alternativa superestimam o desempenho; ela foi escolhida por eliminação das demais.",
    "reference": "FIGO Initiative on Pre-eclampsia: first-trimester screening and prevention (2019); Rolnik et al. — ASPRE trial (NEJM 2017); FEBRASGO — Pré-eclâmpsia",
    "tags": [
      "pré-eclâmpsia",
      "rastreamento",
      "AAS",
      "medicina fetal"
    ],
    "alert": "Ponto de discussão: pela Fetal Medicine Foundation, o rastreio combinado detecta cerca de 90% da pré-eclâmpsia precoce e cerca de 75% da pré-termo; os 95% da alternativa C são superestimados, mas as demais estão claramente erradas."
  },
  {
    "id": "hiae2026-50",
    "topography": "9",
    "topic": "Coagulopatias",
    "module": "Ginecologia e Obstetrícia",
    "text": "Para uma gestante com diagnóstico de síndrome antifosfolípide, assinale a alternativa correta.",
    "options": [
      "(A) O uso da aspirina deve ser suspenso 12 horas antes do parto, para permitir a raquianestesia ou peridural.",
      "(B) Quando houver histórico de perdas gestacionais de repetição, a pesquisa de polimorfismos da metilenotetra-hidrofolato redutase norteia o uso de ácido acetilsalicílico no período pré-concepcional.",
      "(C) A administração de anticoagulante injetável durante a gestação é restrita às mulheres com histórico pessoal de eventos trombóticos prévios e/ou atuais.",
      "(D) Diante do diagnóstico de trombocitopenia induzida pela heparina durante a gestação, o uso da heparina deve ser suspenso."
    ],
    "correctAnswer": 3,
    "explanation": "A trombocitopenia induzida por heparina (HIT) é uma reação imune (anticorpos contra o complexo heparina–fator plaquetário 4) que paradoxalmente causa trombose. Ao diagnóstico, toda heparina deve ser suspensa (inclusive a de baixo peso molecular e flushes) e substituída por anticoagulante não heparínico — na gestação, o fondaparinux é a opção mais usada.",
    "commentary": "Suspender AAS 12 horas antes (A): AAS em dose baixa não contraindica anestesia de neuroeixo; costuma ser suspenso por volta de 36 semanas por conveniência, mas não há exigência de 12 horas. A preocupação de intervalo é com a heparina.\n\nMTHFR (B): os polimorfismos da MTHFR não têm associação clínica relevante com trombose ou perdas e não devem ser pesquisados nem orientar a terapia.\n\nAnticoagulante só se trombose prévia (C): na SAF obstétrica (perdas de repetição, prematuridade por pré-eclâmpsia/insuficiência placentária), sem trombose, também se recomenda heparina profilática associada ao AAS.",
    "reference": "ACOG Practice Bulletin nº 132 — Antiphospholipid Syndrome; ASH Guidelines on VTE in pregnancy (2018); EULAR recommendations for APS in adults (2019)",
    "tags": [
      "síndrome antifosfolípide",
      "trombocitopenia induzida por heparina",
      "anticoagulação na gestação",
      "pré-natal de alto risco"
    ]
  },
  {
    "id": "hiae2026-51",
    "topography": "5.2",
    "topic": "Restrição de crescimento fetal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Quanto à vigilância do bem-estar fetal diante de restrição do crescimento, é correto afirmar que:",
    "options": [
      "(A) O aumento da variação de curto prazo da frequência cardíaca fetal é marcador precoce de hipóxia fetal.",
      "(B) O fenômeno de centralização hemodinâmica fetal pode ser demonstrado pela redução da relação cérebro-placentária no estudo dopplervelocimétrico.",
      "(C) Evita-se o uso do mobilograma devido à sua baixa reprodutibilidade e aos elevados índices de falso-positivo.",
      "(D) Diante de restrição grave do crescimento fetal com peso estimado abaixo do percentil 1, mesmo sem alterações dopplervelocimétricas, recomenda-se parto com 34 semanas."
    ],
    "correctAnswer": 1,
    "explanation": "Na insuficiência placentária, o feto redistribui o fluxo sanguíneo para órgãos nobres (cérebro, coração, adrenais): a resistência na artéria cerebral média cai (vasodilatação) e a da artéria umbilical sobe. A relação cérebro-placentária (IP da cerebral média / IP da umbilical) diminui — abaixo do percentil 5 indica centralização, sinal de comprometimento fetal usado para decidir o momento do parto.",
    "commentary": "Aumento da variação de curto prazo (A): na hipóxia, a variabilidade (variação de curto prazo na cardiotocografia computadorizada) diminui; valores baixos são marcadores de acidemia.\n\nMobilograma (C): a contagem de movimentos fetais é simples, barata e recomendada como complemento; não é evitada.\n\nParto com 34 semanas (D): na restrição grave (< p3) sem alteração de Doppler, as diretrizes recomendam parto por volta de 36–37 semanas, não 34.",
    "reference": "ISUOG Practice Guidelines: diagnosis and management of small-for-gestational-age fetus and fetal growth restriction (2020); FEBRASGO — Restrição de crescimento fetal",
    "tags": [
      "restrição de crescimento fetal",
      "dopplervelocimetria",
      "centralização fetal",
      "medicina fetal"
    ]
  },
  {
    "id": "hiae2026-52",
    "topography": "5.2",
    "topic": "Assistência ao parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante G2P1, 39 semanas, à palpação obstétrica pelas manobras de Leopold apresenta: polo duro, regular e globoso no fundo uterino; superfícies irregulares e pequenas partes palpáveis bilateralmente, sem dorso definido; polo volumoso e móvel sobre a sínfise púbica; e estrutura mole e volumosa ocupando o estreito superior, sem pés palpáveis.\n\nAssinale a interpretação mais provável.",
    "options": [
      "(A) Apresentação cefálica defletida, dorso posterior.",
      "(B) Apresentação cefálica fletida, dorso à esquerda.",
      "(C) Apresentação pélvica completa, dorso anterior, atitude fletida.",
      "(D) Apresentação pélvica incompleta, dorso posterior, atitude fletida."
    ],
    "correctAnswer": 3,
    "explanation": "• 1ª manobra (fundo): polo duro, regular e globoso = cabeça → a apresentação é pélvica.\n• 2ª manobra (laterais): pequenas partes dos dois lados e dorso não definido = dorso posterior.\n• 3ª e 4ª manobras (estreito superior): estrutura mole e volumosa, sem pés palpáveis = nádegas sem os membros inferiores junto → pélvica incompleta (modo de nádegas, com as pernas estendidas sobre o tronco).",
    "commentary": "Cefálica (A e B): o polo cefálico (duro, regular, globoso, com rechaço) está no fundo uterino, não na pelve.\n\nPélvica completa, dorso anterior (C): na pélvica completa palpam-se nádegas e pés juntos no estreito superior; e o dorso anterior seria palpado como superfície lisa e contínua em um dos lados, não pequenas partes bilaterais.",
    "reference": "Zugaib — Obstetrícia (Propedêutica obstétrica); Rezende — Obstetrícia Fundamental",
    "tags": [
      "manobras de Leopold",
      "apresentação pélvica",
      "estática fetal",
      "propedêutica obstétrica"
    ]
  },
  {
    "id": "hiae2026-53",
    "topography": "5.2",
    "topic": "Assistência ao parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante G3P0, 40 semanas, em período expulsivo há 50 minutos, com analgesia por duplo bloqueio, apresenta desaceleração prolongada de 6 minutos na cardiotocografia, sem resposta às medidas iniciais de ressuscitação fetal. Ao toque: dilatação total, occípito-direita-anterior, plano +2 de De Lee, pelve adequada e líquido claro.\n\nQual a conduta mais adequada nesse momento?",
    "options": [
      "(A) Monitorar e aguardar recuperação.",
      "(B) Cesariana de emergência.",
      "(C) Iniciar ocitocina para abreviar o expulsivo.",
      "(D) Parto vaginal instrumental imediato (fórcipe/vácuo)."
    ],
    "correctAnswer": 3,
    "explanation": "Desaceleração prolongada que não se recupera com medidas de ressuscitação intrauterina (mudança de decúbito, suspensão de ocitocina, correção de hipotensão) indica sofrimento fetal agudo e necessidade de nascimento rápido. Com dilatação total, variedade de posição anterior, cabeça no plano +2 (insinuada e baixa) e pelve adequada, estão preenchidas as condições para parto instrumental (fórcipe ou vácuo-extrator), que é a via mais rápida nesse cenário.",
    "commentary": "Aguardar (A): desaceleração prolongada refratária exige ação; esperar aumenta o risco de acidemia e lesão neurológica.\n\nCesariana (B): com a cabeça em +2, o parto instrumental é mais rápido; a cesárea com cabeça baixa também traz mais dificuldade de extração e morbidade.\n\nOcitocina (C): aumentaria a atividade uterina e pioraria a oxigenação fetal; deve ser suspensa na ressuscitação intrauterina.",
    "reference": "ACOG Practice Bulletin nº 219 — Operative Vaginal Birth (2020); FEBRASGO — Parto vaginal operatório",
    "tags": [
      "parto instrumental",
      "fórcipe",
      "sofrimento fetal",
      "cardiotocografia"
    ]
  },
  {
    "id": "hiae2026-54",
    "topography": "5.2",
    "topic": "Gravidez ectópica",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 28 anos, G2P0A1, 6 semanas pela DUM, com dor pélvica leve e sangramento genital escuro. USG transvaginal: massa anexial esquerda de 2,5 cm, sem líquido livre. β-hCG inicial: 3.200 mUI/mL. Opta-se por metotrexato em dose única (50 mg/m²). No 4º dia: β-hCG 3.050 mUI/mL; no 7º dia: 2.750 mUI/mL. A paciente permanece assintomática.\n\nAssinale a conduta mais adequada.",
    "options": [
      "(A) Conduta expectante com controle de β-hCG em 48 horas.",
      "(B) Repetir a dose de metotrexato.",
      "(C) Manter seguimento semanal do β-hCG até negativação.",
      "(D) Indicar salpingectomia laparoscópica imediata."
    ],
    "correctAnswer": 1,
    "explanation": "No protocolo de dose única de metotrexato, dosa-se o β-hCG nos dias 4 e 7: espera-se queda de pelo menos 15% entre o 4º e o 7º dia. Aqui a queda foi de 3.050 para 2.750 (cerca de 10%), insuficiente. Com a paciente estável e assintomática, repete-se a dose de metotrexato (50 mg/m²) e reinicia-se o controle. A cirurgia fica para falha após duas doses, instabilidade ou sinais de rotura.",
    "commentary": "Conduta expectante (A) ou seguimento semanal (C): só se a queda entre os dias 4 e 7 fosse ≥ 15%.\n\nSalpingectomia imediata (D): não há rotura, instabilidade ou falha após segunda dose.",
    "reference": "ACOG Practice Bulletin nº 193 — Tubal Ectopic Pregnancy (2018); FEBRASGO — Gravidez ectópica",
    "tags": [
      "gravidez ectópica",
      "metotrexato",
      "β-hCG",
      "ginecologia"
    ],
    "tip": "Metotrexato dose única: queda < 15% entre dias 4 e 7 → repetir a dose."
  },
  {
    "id": "hiae2026-55",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "As Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero com testes moleculares para detecção de DNA-HPV oncogênico foram aprovadas em 2025.\n\nAssinale a alternativa que NÃO está de acordo com as recomendações de transição do rastreamento citológico para o rastreamento com teste de DNA-HPV oncogênico.",
    "options": [
      "(A) Mulheres previamente identificadas no rastreamento citológico com indicação de colposcopia também devem ser testadas para DNA-HPV oncogênico para reavaliar essa indicação.",
      "(B) Recomenda-se, após a introdução do teste de DNA-HPV oncogênico, que ele seja utilizado em substituição à citologia na próxima data de rastreio.",
      "(C) Recomenda-se interromper definitivamente o rastreio com citologia em locais em que a transição para o teste de DNA-HPV oncogênico já foi implementada.",
      "(D) Recomenda-se, para cenários em que o teste de DNA-HPV oncogênico ainda não esteja disponível, manter o rastreamento com citologia trienal após dois resultados anuais consecutivos negativos."
    ],
    "correctAnswer": 0,
    "explanation": "A questão pede a que NÃO está de acordo. Na transição, mulheres que já têm indicação de colposcopia pelo rastreamento citológico devem seguir para a colposcopia conforme indicado; não se recomenda fazer um teste de DNA-HPV para 'reavaliar' essa indicação, o que atrasaria a investigação de possíveis lesões precursoras.",
    "commentary": "Substituir a citologia na próxima data (B): de acordo — a mulher em rastreamento passa a fazer o teste de DNA-HPV na próxima rodada.\n\nInterromper a citologia de rastreamento onde já houve transição (C): de acordo — a citologia permanece apenas como teste de triagem das mulheres com HPV positivo (não 16/18).\n\nManter a citologia trienal onde o teste não está disponível (D): de acordo — segue-se a diretriz anterior até a implantação.",
    "reference": "Ministério da Saúde/INCA — Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero: Parte I — Rastreamento organizado utilizando testes moleculares para detecção de DNA-HPV oncogênico (2025)",
    "tags": [
      "câncer do colo do útero",
      "teste de DNA-HPV",
      "rastreamento",
      "INCA"
    ]
  },
  {
    "id": "hiae2026-56",
    "topography": "5.1",
    "topic": "Climatério e menopausa",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher cis de 62 anos com urgeincontinência e 3 episódios de infecção urinária nos últimos 6 meses. Hipertensa, em uso de losartana 50 mg/dia. Nuligesta, menopausa aos 49 anos, sem terapia hormonal; sem atividade sexual há 5 anos. Exame: genitais externos hipotróficos, sem perda urinária ao esforço; ao especular, conteúdo vaginal escasso, redução da rugosidade das paredes vaginais e petéquias subepiteliais.\n\nAssinale a alternativa correta em relação à abordagem terapêutica.",
    "options": [
      "(A) O laser de CO₂ fracionado é atualmente o tratamento de primeira linha para mulheres com sintomas unicamente da síndrome geniturinária.",
      "(B) A terapia hormonal sistêmica contendo estrogênio é uma alternativa para melhora dos sintomas geniturinários desta paciente.",
      "(C) Para pacientes tratadas da síndrome geniturinária da pós-menopausa com estrogênio vaginal contínuo a longo prazo, não se recomenda progestágeno para proteção endometrial.",
      "(D) O estrogênio unicamente por via vaginal não melhora os sintomas urinários, como bexiga hiperativa, urgeincontinência e infecções urinárias de repetição."
    ],
    "correctAnswer": 2,
    "explanation": "Síndrome geniturinária da menopausa (atrofia vulvovaginal com sintomas urinários de urgência e ITU de repetição). O tratamento de escolha, quando os sintomas são apenas geniturinários, é o estrogênio vaginal em dose baixa. A absorção sistêmica é mínima, e não há necessidade de associar progestágeno para proteção endometrial, mesmo em uso prolongado (posicionamento da The Menopause Society e da FEBRASGO).",
    "commentary": "Laser de CO₂ (A): ainda não tem evidência suficiente de eficácia e segurança a longo prazo; não é primeira linha.\n\nTerapia hormonal sistêmica (B): é indicada para sintomas vasomotores; para sintomas apenas geniturinários prefere-se a via vaginal. Aos 62 anos e 13 anos de menopausa, iniciar TH sistêmica também tem relação risco-benefício menos favorável.\n\nEstrogênio vaginal sem efeito urinário (D): o estrogênio vaginal reduz a recorrência de ITU e melhora urgência e bexiga hiperativa na mulher pós-menopausa.",
    "reference": "The Menopause Society — The 2020 genitourinary syndrome of menopause position statement; FEBRASGO — Síndrome geniturinária da menopausa",
    "tags": [
      "síndrome geniturinária da menopausa",
      "estrogênio vaginal",
      "infecção urinária recorrente",
      "climatério"
    ]
  },
  {
    "id": "hiae2026-57",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher cis de 25 anos, nulípara, com ciclos irregulares, procura orientação contraceptiva. Relata episódios de enxaqueca com aura nos últimos 6 meses, em acompanhamento com neurologista.\n\nQual é a melhor opção contraceptiva para essa paciente?",
    "options": [
      "(A) Dispositivo intrauterino liberador de levonorgestrel (DIU-LNG), pois não contém etinilestradiol.",
      "(B) Mulheres com enxaqueca com aura não podem usar nenhum método hormonal, sendo o preservativo o único método elegível para essa paciente.",
      "(C) Anel vaginal combinado (etinilestradiol + etonogestrel), por evitar a primeira passagem hepática e disponibilizar dose mínima de hormônios sistêmicos.",
      "(D) Adesivo transdérmico (etinilestradiol + norelgestromina), pois seu progestágeno não é trombogênico."
    ],
    "correctAnswer": 0,
    "explanation": "Enxaqueca com aura é categoria 4 dos Critérios de Elegibilidade da OMS para qualquer método com estrogênio (pílula, anel, adesivo, injetável mensal), pelo aumento do risco de AVC isquêmico. Métodos só com progestagênio (DIU-LNG, implante, pílula de progestagênio, injetável trimestral) e o DIU de cobre são categoria 1 ou 2. O DIU-LNG é altamente eficaz e ainda ajuda a regularizar o sangramento.",
    "commentary": "Nenhum método hormonal (B): apenas os combinados (com estrogênio) estão contraindicados; os de progestagênio isolado são seguros.\n\nAnel vaginal (C) e adesivo (D): contêm etinilestradiol e são igualmente contraindicados (categoria 4); a via de administração não elimina o risco trombótico do estrogênio.",
    "reference": "OMS — Critérios Médicos de Elegibilidade para Uso de Contraceptivos (5ª ed., 2015); CDC US MEC (2024); FEBRASGO — Manual de Anticoncepção",
    "tags": [
      "contracepção",
      "enxaqueca com aura",
      "DIU-LNG",
      "critérios de elegibilidade"
    ]
  },
  {
    "id": "hiae2026-58",
    "topography": "5.1",
    "topic": "Mioma uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 50 anos com fluxo menstrual volumoso, dismenorreia e dor pélvica há um ano, presumivelmente por mioma, sendo essa a única alteração nos exames de rastreamento e pré-operatórios. Será submetida a histerectomia total laparoscópica e, pelo tamanho do útero, precisará de fragmentação (morcelamento) protegida, dentro de um saco de contenção intra-abdominal, para evitar disseminação de tecido no peritônio. Assim, caso haja achado incidental de tumor maligno no pós-operatório, espera-se não piorar o estadiamento e o prognóstico.\n\nQual é a neoplasia que justifica essa conduta cirúrgica?",
    "options": [
      "(A) Carcinoma espinocelular do colo uterino.",
      "(B) Adenocarcinoma do endométrio.",
      "(C) Sarcoma uterino.",
      "(D) Carcinoma seroso do ovário."
    ],
    "correctAnswer": 2,
    "explanation": "O sarcoma uterino (especialmente o leiomiossarcoma) é clínica e radiologicamente difícil de distinguir de um leiomioma antes da cirurgia. O morcelamento não protegido de um sarcoma oculto dissemina células tumorais na cavidade peritoneal, eleva o estadiamento e piora a sobrevida — alerta da FDA (2014). Por isso, quando o morcelamento é necessário, recomenda-se fazê-lo dentro de saco de contenção, com consentimento informado sobre esse risco.",
    "commentary": "Carcinoma espinocelular do colo (A): é diagnosticado pelo rastreamento e pela biópsia antes da cirurgia; não é a preocupação típica do morcelamento de mioma.\n\nAdenocarcinoma de endométrio (B): seria investigado no sangramento anormal (ultrassom, biópsia endometrial); o rastreio pré-operatório foi negativo.\n\nCarcinoma seroso de ovário (D): não está relacionado ao morcelamento do útero miomatoso.",
    "reference": "FDA Safety Communication on laparoscopic power morcellation (2014, atualização 2020); ACOG Committee Opinion nº 770 — Uterine Morcellation for Presumed Leiomyomas (2019)",
    "tags": [
      "sarcoma uterino",
      "leiomiossarcoma",
      "morcelamento",
      "mioma uterino"
    ]
  },
  {
    "id": "hiae2026-59",
    "topography": "5.1",
    "topic": "Endometriose",
    "module": "Ginecologia e Obstetrícia",
    "text": "Dentre as indicações para o tratamento cirúrgico da endometriose, qual é considerada relativa, e não absoluta?",
    "options": [
      "(A) Estenose ureteral pélvica, com ureterohidronefrose ipsilateral e função renal preservada.",
      "(B) Lesão de endometriose no apêndice cecal.",
      "(C) Endometriose em retossigmoide com semioclusão intestinal.",
      "(D) Endometriose como causa única de infertilidade conjugal."
    ],
    "correctAnswer": 3,
    "explanation": "Indicações absolutas de cirurgia na endometriose são as que ameaçam órgãos ou não respondem a outro tratamento: obstrução ureteral com hidronefrose (risco de perda renal), suboclusão/obstrução intestinal, lesão apendicular (risco de apendicite e dúvida diagnóstica com neoplasia) e endometrioma com suspeita de malignidade.\n\nA infertilidade é indicação relativa: dependendo da idade, da reserva ovariana, do fator masculino e da extensão da doença, a fertilização in vitro pode ser preferível à cirurgia.",
    "commentary": "Estenose ureteral com hidronefrose (A): absoluta — mesmo com função renal preservada, há risco de perda silenciosa do rim.\n\nApêndice (B): absoluta segundo a banca — risco de apendicite e necessidade de excluir neoplasia.\n\nRetossigmoide com semioclusão (C): absoluta — complicação obstrutiva intestinal.",
    "reference": "ESHRE Guideline: Endometriosis (2022); FEBRASGO — Endometriose (série Orientações e Recomendações, 2021)",
    "tags": [
      "endometriose",
      "infertilidade",
      "tratamento cirúrgico",
      "ginecologia"
    ]
  },
  {
    "id": "hiae2026-60",
    "topography": "4.2",
    "topic": "Incontinência urinária",
    "module": "Ginecologia e Obstetrícia",
    "text": "Dentre as afirmações a seguir, assinale a alternativa correta.",
    "options": [
      "(A) Embora as gestações não aumentem o risco de incontinência urinária ou distopias genitais no futuro, o parto normal predispõe a esses desfechos.",
      "(B) Pacientes idosas são grupo de risco para incontinência urinária mista, devendo-se atentar a esse diagnóstico na decisão terapêutica.",
      "(C) A cirurgia de Burch, ou colpossuspensão, é a técnica preferencial para o tratamento da incontinência urinária de esforço em pacientes obesas e com deficiência esfincteriana intrínseca.",
      "(D) A identificação do tipo de incontinência urinária passa pela classificação POP-Q, que esclarece os quadros de hipermobilidade uretral e quantifica os níveis pressóricos da perda urinária em cmH₂O."
    ],
    "correctAnswer": 1,
    "explanation": "A prevalência de incontinência urinária mista (componente de esforço + urgência) aumenta com a idade, sendo o tipo mais frequente em idosas. Reconhecê-la é essencial porque muda o tratamento: o componente de urgência é tratado com medidas comportamentais, fisioterapia e medicamentos, e a cirurgia para esforço pode não resolver (ou até piorar) a urgência.",
    "commentary": "Gestação sem risco (A): a gestação, por si só, também aumenta o risco de incontinência e prolapso (alterações hormonais e mecânicas), além do parto vaginal.\n\nBurch em obesas com deficiência esfincteriana (C): a cirurgia preferencial atual para incontinência de esforço é o sling de uretra média; a colpossuspensão tem pior resultado na deficiência esfincteriana intrínseca.\n\nPOP-Q (D): é sistema de quantificação de prolapso de órgãos pélvicos; a avaliação de pressões de perda (VLPP) e da hipermobilidade é feita por estudo urodinâmico e exame clínico.",
    "reference": "FEBRASGO — Incontinência urinária feminina; ICS/IUGA terminology report; AUA/SUFU Guideline on Stress Urinary Incontinence (2023)",
    "tags": [
      "incontinência urinária",
      "uroginecologia",
      "incontinência mista",
      "sling de uretra média"
    ]
  },
  {
    "id": "hiae2026-61",
    "topography": "12",
    "topic": "Delirium",
    "module": "Clínica Médica",
    "text": "Mulher de 84 anos é levada à UBS por alteração do comportamento há 36 horas, com momentos de apatia alternando com agitação noturna. Nega febre, tosse, dor torácica ou queixas urinárias. Constipação há cinco dias.\n\nMedicações:\n• Enalapril 10 mg/dia\n• Amitriptilina 25 mg à noite (iniciada há dez dias para dor neuropática)\n• Oxibutinina 5 mg 2×/dia para bexiga hiperativa\n• Difenidramina 50 mg à noite 'para dormir' nas últimas cinco noites\n• Ciclobenzaprina ocasional\n\nExame: PA 138 × 82 mmHg, FR 18 rpm, SatO₂ 96% em ar ambiente, afebril, mucosas ressecadas, abdome timpânico com fecaloma palpável, sem sinais neurológicos focais. Teste 4AT: 6 (alteração do alerta, inatenção e curso flutuante).\n\nQual é a conduta mais apropriada para o manejo inicial do caso?",
    "options": [
      "(A) Iniciar haloperidol em baixa dose para controle da agitação e programar reavaliação em 24 a 48 horas, com TC de crânio se não houver melhora.",
      "(B) Corrigir a hidratação e tratar a constipação, suspender a amitriptilina, introduzir benzodiazepínico de curta ação e reavaliar em 24 a 48 horas.",
      "(C) Iniciar medidas de reorientação, mobilização precoce e hidratação, suspender difenidramina e amitriptilina, revisar oxibutinina e reavaliar em 24 horas.",
      "(D) Solicitar urocultura e TC de crânio, tratar bacteriúria assintomática se presente e adiar mudanças no esquema medicamentoso até a estabilização clínica."
    ],
    "correctAnswer": 2,
    "explanation": "Idosa com início agudo de alteração do alerta, inatenção e curso flutuante (4AT ≥ 4): delirium. Os precipitantes evidentes são a alta carga anticolinérgica (amitriptilina, difenidramina, oxibutinina e ciclobenzaprina — todas no critério de Beers), desidratação e fecaloma.\n\nO manejo é tratar as causas e usar medidas não farmacológicas: suspender os anticolinérgicos (difenidramina e amitriptilina; revisar oxibutinina e ciclobenzaprina), hidratar, tratar a constipação, reorientar, mobilizar precocemente, preservar o sono e reavaliar em curto prazo.",
    "commentary": "Haloperidol (A): antipsicóticos não tratam a causa e só se justificam para agitação grave com risco; a TC não é necessária sem sinais focais ou trauma.\n\nBenzodiazepínico (B): piora e prolonga o delirium em idosos (exceto em abstinência alcoólica/benzodiazepínica).\n\nUrocultura e tratar bacteriúria assintomática (D): sem sintomas urinários, tratar bacteriúria é inadequado; e adiar a retirada dos anticolinérgicos mantém o fator precipitante.",
    "reference": "NICE Guideline CG103 — Delirium (2023); American Geriatrics Society — Beers Criteria (2023)",
    "tags": [
      "delirium",
      "idoso",
      "anticolinérgicos",
      "polifarmácia",
      "geriatria"
    ]
  },
  {
    "id": "hiae2026-62",
    "topography": "6.1",
    "topic": "Osteoartrose",
    "module": "Clínica Médica",
    "text": "Mulher de 72 anos procura a UBS por dor crônica em ambos os joelhos, sem horário preferencial, pior ao subir escadas. Nega sinais inflamatórios. Hipertensa há 15 anos, controlada com enalapril 20 mg/dia. Usa paracetamol 'de vez em quando', pois não gosta de tomar comprimidos, com pouco alívio. Sem úlcera péptica, sangramento ou hepatopatia; dispepsia esporádica. Exame: crepitação bilateral nos joelhos e dor à palpação da interlinha medial. IMC 29 kg/m². Radiografias com osteófitos e redução do espaço tibiofemoral bilateral. TFG estimada: 80 mL/min/1,73 m².\n\nConsiderando as melhores evidências e as preferências da paciente, qual é a melhor conduta?",
    "options": [
      "(A) Prescrever sulfato de glucosamina, iniciar reabilitação fisioterápica e associar ibuprofeno 600 mg + omeprazol se necessário.",
      "(B) Oferecer programa de exercícios e perda ponderal, associando AINE tópico como primeira linha, com plano de revisão em seis semanas.",
      "(C) Oferecer programa de perda ponderal e manter paracetamol 1 g em dose única diária, suspender exercícios e reavaliar em seis semanas.",
      "(D) Encaminhar para infiltração intra-articular de glicocorticoide, por oferecer alívio mais duradouro que medidas não farmacológicas."
    ],
    "correctAnswer": 1,
    "explanation": "Osteoartrite de joelhos em idosa com sobrepeso. O tratamento central é não farmacológico: exercício terapêutico (fortalecimento de quadríceps, aeróbico) e perda de peso. Como primeira linha farmacológica para joelho, as diretrizes (ACR 2019, OARSI, NICE) recomendam o AINE tópico (diclofenaco gel), eficaz e com pouca absorção sistêmica — ideal para idosa hipertensa, com dispepsia e que não gosta de comprimidos. Reavaliar a resposta em algumas semanas.",
    "commentary": "Glucosamina + ibuprofeno oral (A): glucosamina não tem benefício consistente; AINE oral em idosa hipertensa e dispéptica tem mais riscos (renais, cardiovasculares, gastrointestinais) e contraria a preferência da paciente.\n\nSuspender exercícios (C): exercício é a base do tratamento; paracetamol tem efeito pequeno e 1 g/dia é subdose.\n\nInfiltração com corticoide (D): alivia por curto prazo (semanas), não mais que as medidas não farmacológicas; é adjuvante em crises, não primeira escolha.",
    "reference": "ACR/Arthritis Foundation Guideline for the Management of Osteoarthritis (2019); OARSI Guidelines (2019); SBR — Recomendações para o tratamento da osteoartrite de joelho",
    "tags": [
      "osteoartrite",
      "joelho",
      "AINE tópico",
      "exercício terapêutico",
      "atenção primária"
    ]
  },
  {
    "id": "hiae2026-63",
    "topography": "12",
    "topic": "Quedas",
    "module": "Saúde Coletiva",
    "text": "Em visita domiciliar, o médico atende Carolina, de 76 anos, com duas quedas nos últimos seis meses (uma ao levantar-se à noite e outra no banheiro). Refere tontura ao levantar, medo de cair e diminuição da capacidade para as atividades diárias. Usa hidroclorotiazida 25 mg/dia, metoprolol 50 mg 2×/dia e clonazepam 0,5 mg à noite, sem mudança recente. No domicílio há tapetes soltos na sala e iluminação fraca no corredor para o banheiro; ela usa chinelos moles e às vezes caminha de meias. Exame: marcha lenta, sem sinais neurológicos focais. PA sentada 140 × 85 mmHg; ortostática 130 × 80 mmHg.\n\nQual é a conduta com maior impacto imediato na redução do risco de novas quedas nesse caso?",
    "options": [
      "(A) Aplicar o Timed Up and Go para classificar o risco de queda e rastrear sarcopenia antes de definir a intervenção prioritária.",
      "(B) Prescrever treino de força e equilíbrio supervisionado, remover tapetes e melhorar a iluminação do domicílio.",
      "(C) Iniciar esquema de desprescrição do clonazepam e encaminhar para programa supervisionado de força e equilíbrio.",
      "(D) Reduzir o diurético tiazídico, ajustar a dose do betabloqueador e fornecer bengala para a instabilidade postural."
    ],
    "correctAnswer": 2,
    "explanation": "Idosa com quedas recorrentes já é de alto risco, sem necessidade de escore para iniciar intervenção. As medidas com maior impacto são a retirada de medicamentos que aumentam o risco de queda (os benzodiazepínicos estão entre os principais: sedação, lentificação, alteração do equilíbrio — critérios de Beers/STOPP) e o exercício supervisionado de força e equilíbrio, que reduz quedas em cerca de 25–35%. A desprescrição do clonazepam deve ser gradual. Adequações do domicílio também são recomendadas, como parte da intervenção multifatorial.",
    "commentary": "Aplicar o TUG antes (A): a paciente já tem duas quedas e medo de cair; testar antes de intervir atrasa medidas eficazes.\n\nExercício e adaptação do domicílio (B): medidas corretas, mas deixam de lado o benzodiazepínico, um fator de risco modificável importante.\n\nAjustar anti-hipertensivos e bengala (D): a queda pressórica ortostática foi pequena (10 mmHg, abaixo do critério de hipotensão ortostática), e bengala sem avaliação fisioterápica não é a medida de maior impacto.",
    "reference": "World Guidelines for Falls Prevention and Management for Older Adults (Montero-Odasso et al., 2022); American Geriatrics Society — Beers Criteria (2023)",
    "tags": [
      "quedas em idosos",
      "desprescrição",
      "benzodiazepínicos",
      "geriatria",
      "atenção primária"
    ]
  },
  {
    "id": "hiae2026-64",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Rita, 44 anos, trabalhadora doméstica, procura a UBS numa sexta-feira, por demanda espontânea, com dor lombar há três meses, pior aos esforços, sem irradiação. Já usou analgésicos por conta própria, com alívio parcial, e pede encaminhamento ao ortopedista. No acolhimento, a enfermeira colhe história dirigida, verifica sinais de alerta (negativos) e agenda avaliação com a médica da equipe para o início da semana seguinte, para definir o plano terapêutico.\n\nCom base nos atributos da Atenção Primária à Saúde, assinale a interpretação mais adequada da situação.",
    "options": [
      "(A) O atendimento no acolhimento indica que o acesso de primeiro contato foi respeitado, mesmo sem consulta médica imediata.",
      "(B) O agendamento para a semana seguinte caracteriza a longitudinalidade, pois garante seguimento contínuo do caso ao longo do tempo.",
      "(C) A integralidade ficou prejudicada, porque não houve atendimento médico ou manejo clínico da queixa no primeiro momento.",
      "(D) A coordenação do cuidado foi falha por não ter sido feito o encaminhamento ao especialista indicado para o caso."
    ],
    "correctAnswer": 0,
    "explanation": "Acesso de primeiro contato é a APS ser a porta de entrada acessível para cada novo problema. A paciente foi acolhida no mesmo dia, teve escuta qualificada e classificação de risco (sinais de alerta negativos) e recebeu uma resposta adequada à necessidade: consulta agendada em poucos dias para lombalgia crônica sem gravidade. O acesso não exige consulta médica imediata para toda demanda, e sim resposta oportuna conforme o risco.",
    "commentary": "Longitudinalidade (B): é o vínculo e o acompanhamento pela mesma equipe ao longo do tempo (anos), não um retorno agendado para um problema específico.\n\nIntegralidade prejudicada (C): integralidade é oferecer o conjunto de serviços para as necessidades da pessoa; a avaliação agendada não a compromete.\n\nCoordenação falha (D): lombalgia crônica sem sinais de alarme é manejada na APS; não encaminhar está correto.",
    "reference": "Starfield B — Atenção Primária (2002); Ministério da Saúde — Caderno de Atenção Básica nº 28: Acolhimento à demanda espontânea (2013)",
    "tags": [
      "atributos da atenção primária",
      "acesso de primeiro contato",
      "acolhimento",
      "atenção primária"
    ]
  },
  {
    "id": "hiae2026-65",
    "topography": "7.2",
    "module": "Clínica Médica",
    "text": "Diana, 25 anos, trata acne desde o início da adolescência, com vários tratamentos tópicos e orais usados de forma intermitente e curta (menos de 30 dias): assim que melhorava, parava. Hoje foi à UBS pedir encaminhamento ao dermatologista, pois quer 'dar fim ao problema'. Trabalha e estuda, mora com os pais, vacinas em dia, sem outras queixas, tem vida sexual ativa e usa anticoncepcional oral, mas deseja trocar por dispositivo intrauterino. A foto da paciente está abaixo.\n\nConsiderando todas as informações, assinale a conduta adequada.",
    "options": [
      "(A) Encaminhar à dermatologia, pois é acne grave com história de falhas de tratamento, e orientar a não trocar ainda o ACO, pois ele ajuda no tratamento da acne.",
      "(B) Reiniciar o tratamento para acne moderada, com tetraciclina oral e retinoide tópico por sessenta dias, e solicitar Papanicolau para avaliar a troca do método anticoncepcional.",
      "(C) Iniciar doxiciclina oral por três meses, corticoide tópico e manutenção do método anticoncepcional no primeiro momento, com reavaliação em trinta dias.",
      "(D) Iniciar tratamento para acne leve, com retinoide tópico e peróxido de benzoíla por sessenta dias; caso não haja melhora, encaminhar à dermatologia."
    ],
    "correctAnswer": 1,
    "image": "/images/hiae2026-65.webp",
    "explanation": "A foto mostra pápulas eritematosas e pústulas em face, sem nódulos, cistos ou cicatrizes importantes: acne inflamatória moderada. Os 'fracassos' anteriores se devem a tratamentos curtos e interrompidos, e não a refratariedade.\n\nNa APS, o tratamento adequado é antibiótico oral da classe das tetraciclinas (tetraciclina, doxiciclina, limeciclina) associado a retinoide tópico (com ou sem peróxido de benzoíla), por pelo menos 8–12 semanas, com orientação sobre adesão. Para a troca do método, a banca considerou adequado verificar o rastreamento citopatológico em dia antes da inserção do DIU.",
    "commentary": "Encaminhar como acne grave (A): não há nódulos, cistos nem cicatrizes; a APS deve tratar a acne moderada antes de encaminhar. O desejo de trocar o método deve ser respeitado.\n\nCorticoide tópico (C): piora a acne e pode causar erupção acneiforme; e 30 dias é pouco para avaliar a resposta.\n\nTratamento de acne leve (D): o componente inflamatório pustuloso disseminado exige antibiótico oral.",
    "reference": "SBD — Consenso Brasileiro de Acne; AAD — Guidelines of care for the management of acne vulgaris (2024)",
    "tags": [
      "acne",
      "tetraciclinas",
      "retinoide tópico",
      "dermatologia",
      "atenção primária"
    ]
  },
  {
    "id": "hiae2026-66",
    "topography": "2.1",
    "topic": "Tabagismo",
    "module": "Saúde Coletiva",
    "text": "Christian, 16 anos, foi sozinho à UBS buscar ajuda. Está preocupado porque fuma desde os 12 anos, e ontem seu tio foi internado por tosse com sangue, que a família atribui ao cigarro. Fernanda, médica de família, acolhe-o e percebe que ele está em fase de ação para parar de fumar. Ele não usa medicamentos contínuos, bebe cerveja eventualmente com amigos e iniciou atividade sexual, sem parceria fixa no momento.\n\nEm relação ao tabagismo, assinale a alternativa correta sobre o cuidado dessa pessoa.",
    "options": [
      "(A) Adolescentes estão em fase de experimentação e são menos vulneráveis à dependência, então o aconselhamento breve individual é suficiente.",
      "(B) Considerando que o paciente está em fase de ação, deve-se introduzir tratamento em grupo e medicamentoso com reposição de nicotina por adesivo.",
      "(C) Deve-se avaliar o grau de dependência e aproveitar o estágio de motivação para convidá-lo a participar de um grupo de aconselhamento para parar de fumar.",
      "(D) A abordagem individual tem melhor evidência que a em grupo e, quando associada a bupropiona, tem apresentado resultados mais rápidos."
    ],
    "correctAnswer": 2,
    "explanation": "O adolescente fuma há 4 anos e está motivado (estágio de ação). Deve-se avaliar o grau de dependência (teste de Fagerström) e oferecer abordagem cognitivo-comportamental intensiva, individual ou em grupo, como no Programa Nacional de Controle do Tabagismo, aproveitando a motivação. Em adolescentes, a abordagem comportamental é a base; a farmacoterapia tem evidência limitada nessa faixa etária e é reservada a casos selecionados com dependência moderada a grave.",
    "commentary": "Adolescentes menos vulneráveis (A): ao contrário, o cérebro do adolescente é mais vulnerável à dependência de nicotina; aconselhamento breve isolado é insuficiente para quem fuma há anos e quer parar.\n\nAdesivo de nicotina de rotina (B): a farmacoterapia não é indicada automaticamente pelo estágio de motivação; depende do grau de dependência e, em menores de 18 anos, tem evidência limitada.\n\nIndividual melhor que grupo, com bupropiona (D): as abordagens individual e em grupo têm eficácia semelhante; a bupropiona não é recomendada de rotina para adolescentes.",
    "reference": "INCA — Protocolo Clínico e Diretrizes Terapêuticas do Tabagismo (2020); USPSTF — Tobacco use in children and adolescents (2020)",
    "tags": [
      "tabagismo",
      "adolescência",
      "cessação do tabagismo",
      "atenção primária"
    ]
  },
  {
    "id": "hiae2026-67",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Saúde Coletiva",
    "text": "Roberto, 80 anos, obeso, hipertenso e diabético, tem vida ativa e sem limitações: vai ao clube, viaja aos fins de semana e acompanha os negócios com os filhos. Costuma fazer rastreamento para câncer de próstata e, neste ano, voltou ao médico de família para solicitá-lo.\n\nAssinale a alternativa que descreve de forma completa as informações necessárias para decidir solicitar ou não o exame, com base no conceito de prevenção quaternária.",
    "options": [
      "(A) Além da idade, é importante considerar a relação médico-paciente e compartilhar a decisão de realizar o rastreamento.",
      "(B) Os antecedentes pessoais e familiares são suficientes para a decisão no caso de pacientes fora da faixa etária recomendada para o rastreamento.",
      "(C) É preciso avaliar a expectativa de vida, além de comorbidades e antecedentes familiares, para ofertar a possibilidade de rastreamento.",
      "(D) Considerando as características do exame de PSA e a expectativa de vida, o rastreamento deve ser solicitado para o paciente."
    ],
    "correctAnswer": 2,
    "explanation": "O rastreamento do câncer de próstata com PSA tem benefício pequeno e só após 10 ou mais anos, com riscos importantes de sobrediagnóstico e sobretratamento (incontinência, impotência). As diretrizes desaconselham o rastreamento rotineiro após os 70 anos ou com expectativa de vida menor que 10–15 anos. A decisão, pela lógica da prevenção quaternária, depende de avaliar expectativa de vida, comorbidades (que reduzem a chance de benefício) e antecedentes familiares, em decisão compartilhada após informar riscos e benefícios.",
    "commentary": "Idade e relação médico-paciente (A): a decisão compartilhada é importante, mas a alternativa não menciona expectativa de vida e comorbidades, essenciais para pesar riscos e benefícios.\n\nSó antecedentes (B): são insuficientes; idade, expectativa de vida e comorbidades pesam muito.\n\nSolicitar o rastreamento (D): aos 80 anos, com obesidade, hipertensão e diabetes, o benefício é improvável e os danos potenciais são maiores; o rastreio não deve ser indicado de rotina.",
    "reference": "INCA — Nota técnica sobre rastreamento do câncer de próstata (2023); USPSTF — Prostate Cancer Screening (2018)",
    "tags": [
      "câncer de próstata",
      "rastreamento",
      "prevenção quaternária",
      "PSA",
      "atenção primária"
    ]
  },
  {
    "id": "hiae2026-68",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Analise o boletim abaixo, considerando o seu objetivo.\n\nConsiderando os princípios filosóficos do SUS, com qual dos princípios a seguir o boletim se relaciona?",
    "options": [
      "(A) Universalidade.",
      "(B) Controle social.",
      "(C) Abordagem comunitária.",
      "(D) Equidade."
    ],
    "correctAnswer": 3,
    "image": "/images/hiae2026-68.webp",
    "explanation": "O boletim analisa intercorrências obstétricas graves e mortes maternas segundo raça/cor, com foco na saúde materna da mulher negra. Produzir informações desagregadas para identificar desigualdades e orientar ações para grupos mais vulneráveis é a expressão do princípio da equidade: tratar desigualmente os desiguais, priorizando quem tem mais necessidade — base de políticas como a Política Nacional de Saúde Integral da População Negra.",
    "commentary": "Universalidade (A): é o direito de todos ao acesso aos serviços; o boletim não trata de acesso universal, e sim de desigualdades entre grupos.\n\nControle social (B): é a participação da comunidade na gestão (conselhos e conferências de saúde).\n\nAbordagem comunitária (C): não é princípio doutrinário do SUS; os princípios doutrinários são universalidade, integralidade e equidade.",
    "reference": "Lei nº 8.080/1990; Ministério da Saúde — Política Nacional de Saúde Integral da População Negra (2009)",
    "tags": [
      "princípios do SUS",
      "equidade",
      "saúde da população negra",
      "mortalidade materna"
    ]
  },
  {
    "id": "hiae2026-69",
    "topography": "6.1",
    "topic": "Fibromialgia",
    "module": "Saúde Coletiva",
    "text": "Lúcia, 74 anos, viúva, aposentada, mora sozinha, tem hipertensão controlada com losartana e insuficiência renal leve (TFG 55 mL/min). Há 14 meses queixa-se de dor difusa, fadiga intensa e insônia, com diagnóstico de fibromialgia feito por reumatologista há 8 meses. O paracetamol regular não ajudou. Relata tristeza, isolamento social e abandono de atividades que fazia, como os encontros da igreja. Pede 'um remédio mais forte' e diz não acreditar em 'exercícios que nunca funcionaram'.\n\nQual deve ser a conduta prioritária?",
    "options": [
      "(A) Introduzir antidepressivo tricíclico em baixa dose para manejo da dor e do sono, mantendo analgésico simples conforme necessidade.",
      "(B) Iniciar anticonvulsivante, como gabapentina ou pregabalina, para tratamento da dor neuropática difusa, com seguimento clínico próximo.",
      "(C) Fortalecer o plano terapêutico multiprofissional com exercícios supervisionados, psicoterapia e educação em saúde, podendo associar fármaco adjuvante.",
      "(D) Escalar a dose de paracetamol até o limite terapêutico seguro, monitorando a função hepática e reforçando a adesão ao uso regular."
    ],
    "correctAnswer": 2,
    "explanation": "Na fibromialgia, as diretrizes (EULAR 2016, SBR) colocam como base do tratamento as medidas não farmacológicas: educação sobre a doença, exercício físico gradual e supervisionado (a intervenção de melhor evidência) e terapia cognitivo-comportamental, especialmente com sintomas depressivos e isolamento social. Fármacos são adjuvantes. A resistência ao exercício deve ser trabalhada com educação em saúde, metas graduais e atividades de que ela goste (como o grupo da igreja).",
    "commentary": "Tricíclico (A): a amitriptilina é útil em adultos, mas em idosa tem efeitos anticolinérgicos importantes (critério de Beers: quedas, delirium, constipação) e não deve ser a conduta prioritária.\n\nGabapentinoides (B): podem ser adjuvantes, mas exigem ajuste renal e causam sonolência e tontura em idosos; isoladamente não são prioridade.\n\nEscalar paracetamol (D): não tem eficácia relevante na fibromialgia.",
    "reference": "EULAR revised recommendations for the management of fibromyalgia (2016); Recomendações da SBR para fibromialgia (2017)",
    "tags": [
      "fibromialgia",
      "dor crônica",
      "exercício físico",
      "idoso",
      "atenção primária"
    ]
  },
  {
    "id": "hiae2026-70",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Saúde Coletiva",
    "text": "Imigrante moçambicano de 35 anos, no Brasil há oito meses, divide um quarto com outros dez trabalhadores em moradia coletiva. Relata boa saúde, sem tosse, febre ou perda de peso. Foi identificado como contato domiciliar de caso bacilífero de tuberculose pulmonar confirmado na mesma residência. Prova tuberculínica (PPD) de 5 mm e radiografia de tórax normal. HIV negativo, sem comorbidades.\n\nQual é a conduta mais adequada nesse caso?",
    "options": [
      "(A) Considerar o PPD negativo, pois 5 mm não configura infecção em indivíduo imunocompetente; não indicar tratamento.",
      "(B) Interpretar como infecção latente, por se tratar de contato de caso bacilífero com PPD ≥ 5 mm; iniciar esquema curto semanal de rifapentina + isoniazida por doze semanas.",
      "(C) Repetir o PPD em oito semanas, pois 5 mm não é suficiente para definir o diagnóstico mesmo em contatos; aguardar para decidir o tratamento.",
      "(D) Iniciar regime clássico com isoniazida por seis meses, independentemente do valor do PPD, pois todo contato de bacilífero deve receber tratamento preventivo."
    ],
    "correctAnswer": 1,
    "explanation": "Pelas recomendações do Ministério da Saúde (2019, atualizadas em 2022), em contatos de tuberculose pulmonar o ponto de corte do PPD é 5 mm. Com PPD ≥ 5 mm, assintomático e radiografia normal (tuberculose ativa afastada), o diagnóstico é infecção latente pelo Mycobacterium tuberculosis (ILTB), com indicação de tratamento. O esquema 3HP (rifapentina + isoniazida semanal por 12 doses, em tratamento diretamente observado) está disponível no SUS e tem melhor adesão; alternativas são 6–9 meses de isoniazida ou 4 meses de rifampicina.",
    "commentary": "PPD negativo (A): para contatos, 5 mm já é positivo.\n\nRepetir em 8 semanas (C): a repetição (viragem tuberculínica) só se aplica a contatos com PPD inicial < 5 mm.\n\nIsoniazida para todo contato, independentemente do PPD (D): o tratamento sem PPD positivo é indicado em situações específicas (PVHIV, crianças contatos não vacinadas); adultos imunocompetentes precisam de PPD ≥ 5 mm ou IGRA positivo.",
    "reference": "Ministério da Saúde — Manual de Recomendações para o Controle da Tuberculose no Brasil (2ª ed., 2019) e Ofício Circular sobre 3HP (2021)",
    "tags": [
      "tuberculose latente",
      "prova tuberculínica",
      "contatos de tuberculose",
      "rifapentina"
    ]
  },
  {
    "id": "hiae2026-71",
    "topography": "8",
    "topic": "Obesidade",
    "module": "Saúde Coletiva",
    "text": "Mulher de 36 anos, parda, mora em município do semiárido nordestino com baixo IDH. Mãe solo de três filhos, diarista, recebe Bolsa Família. Relata insegurança alimentar frequente, especialmente no fim do mês, quando recorre a ultraprocessados por serem mais baratos; o acesso a frutas e verduras é limitado. Obesa desde a adolescência (IMC 34), com pressão arterial limítrofe e fadiga constante. Já tentou 'dietas restritivas da internet' sem sucesso e deseja emagrecer 'para melhorar a saúde e cuidar dos filhos'.\n\nQual deve ser a prioridade da equipe de APS diante desse caso?",
    "options": [
      "(A) Incentivar mudanças graduais no padrão alimentar e buscar articulação com programas sociais locais, mesmo que o impacto clínico inicial seja limitado.",
      "(B) Considerar tratamento farmacológico como apoio ao emagrecimento, diante do histórico de falhas prévias e da motivação expressa pela paciente.",
      "(C) Estimular a participação em grupos comunitários de atividade física e saúde, aproveitando recursos disponíveis no território como ponto de partida.",
      "(D) Solicitar avaliação em nível secundário para ampliar opções terapêuticas e compartilhar o manejo do caso."
    ],
    "correctAnswer": 0,
    "explanation": "A obesidade dessa paciente está fortemente ligada a determinantes sociais: pobreza, insegurança alimentar e acesso limitado a alimentos saudáveis. A prioridade da APS é uma abordagem centrada na pessoa e no contexto: mudanças alimentares graduais e viáveis com o orçamento (orientações do Guia Alimentar para a População Brasileira) e articulação intersetorial com a rede de proteção social (CRAS, programas de segurança alimentar, cozinhas e hortas comunitárias), mesmo que o efeito no peso seja lento.",
    "commentary": "Farmacoterapia (B): pode ser considerada mais adiante, mas medicamentos antiobesidade têm custo alto e não enfrentam a insegurança alimentar, determinante central do caso.\n\nGrupos de atividade física (C): são úteis, mas uma mãe solo com dupla jornada pode ter pouca possibilidade de participar, e a alimentação/insegurança alimentar é o problema prioritário.\n\nEncaminhar ao nível secundário (D): obesidade grau I sem complicações graves é manejada na APS; encaminhar não resolve os determinantes sociais.",
    "reference": "Ministério da Saúde — Guia Alimentar para a População Brasileira (2014); Caderno de Atenção Básica nº 38: Estratégias para o cuidado da pessoa com obesidade (2014)",
    "tags": [
      "obesidade",
      "insegurança alimentar",
      "determinantes sociais da saúde",
      "atenção primária"
    ]
  },
  {
    "id": "hiae2026-72",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 24 anos, 30 semanas, procura atendimento por dor intensa e feridas genitais há cinco dias, que dificultam a deambulação. Há cerca de um ano teve quadro muito semelhante, sem procurar atendimento. Exame: múltiplas úlceras rasas, de fundo avermelhado e bordas irregulares, algumas já cicatrizando; linfonodos inguinais discretamente aumentados e dolorosos. Refere que o quadro começou com lesões bolhosas.\n\nQual a conduta correta para esse caso?",
    "options": [
      "(A) Iniciar penicilina G benzatina em dose única, cobrindo sífilis, e observar a evolução antes de introduzir outro tratamento.",
      "(B) Introduzir aciclovir oral, diante da suspeita de herpes recorrente, e solicitar teste rápido para sífilis, associando penicilina se reagente.",
      "(C) Prescrever ceftriaxona intramuscular associada a azitromicina oral, visando à cobertura de cancro mole e clamídia, postergando o início de antivirais.",
      "(D) Optar por tratamento sindrômico com penicilina G benzatina + aciclovir, independentemente da confirmação diagnóstica, considerando os riscos para mãe e feto."
    ],
    "correctAnswer": 1,
    "explanation": "Úlceras genitais múltiplas, rasas e dolorosas que começaram como vesículas/bolhas, com episódio semelhante prévio e adenopatia dolorosa: herpes genital recorrente. O tratamento é aciclovir oral (400 mg de 8/8 h por 5 dias na recorrência; 7–10 dias no primeiro episódio). Toda gestante com úlcera genital deve fazer teste rápido para sífilis (e HIV), tratando com penicilina benzatina se reagente. A partir de 36 semanas, recomenda-se aciclovir supressivo para reduzir lesões no parto.",
    "commentary": "Penicilina isolada (A): o quadro é típico de herpes; tratar só sífilis deixa a gestante sem o tratamento da causa provável.\n\nCeftriaxona + azitromicina (C): cobertura de cancroide e donovanose, cujas úlceras são profundas/purulentas; o quadro vesicular recorrente fala em herpes.\n\nPenicilina + aciclovir sem confirmação (D): o PCDT recomenda tratamento sindrômico das úlceras genitais com aciclovir e penicilina quando há lesões com mais de 4 semanas ou suspeita de sífilis sem teste disponível; com teste rápido acessível, testar e tratar conforme resultado é preferível.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "herpes genital",
      "úlcera genital",
      "infecções sexualmente transmissíveis",
      "pré-natal"
    ]
  },
  {
    "id": "hiae2026-73",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Young et al. ('Glucose self-monitoring in non-insulin-treated patients with type 2 diabetes in primary care settings: a randomized trial') estudaram o automonitoramento da glicemia capilar (AMGC) no controle da HbA1c de pacientes com diabetes tipo 2. O grupo-controle (sem AMGC) manteve o uso habitual dos medicamentos e fez exames laboratoriais trimestrais. Os demais foram instruídos a fazer AMGC: um grupo sem suporte adicional (AMGC sem mensagens) e outro com lembretes por mensagens de texto (AMGC com mensagens). Os resultados estão na figura abaixo.\n\nSobre a interpretação desses resultados, assinale a alternativa correta.",
    "options": [
      "(A) A intervenção (AMGC) não se mostrou eficaz durante os quatro períodos do estudo, o que é bem demonstrado pelos intervalos de confiança.",
      "(B) A não adesão dos pacientes à intervenção pode ter sido um motivo para o resultado do estudo em doze meses.",
      "(C) O lembrete por mensagens de texto para realizar o AMGC melhorou o controle da HbA1c nos três primeiros períodos do estudo.",
      "(D) Apesar da diferença significativa ao final dos doze meses, os três grupos retornaram aos valores basais de HbA1c."
    ],
    "correctAnswer": 1,
    "image": "/images/hiae2026-73.webp",
    "explanation": "O primeiro gráfico mostra que os grupos com AMGC tiveram HbA1c menor que o controle aos 3, 6 e 9 meses (p = 0,014; 0,001; 0,005), mas aos 12 meses as curvas se reaproximam e voltam ao valor basal, sem diferença significativa (p = 0,4).\n\nO segundo gráfico mostra que a proporção de testes realizados caiu progressivamente ao longo do estudo nos dois grupos de intervenção (de cerca de 90% para 55–70%). A queda da adesão é uma explicação plausível para a perda do efeito em 12 meses.",
    "commentary": "Intervenção ineficaz nos quatro períodos (A): houve diferença significativa em 3, 6 e 9 meses; só aos 12 meses não houve.\n\nMensagens melhoraram o controle (C): as curvas dos dois grupos de AMGC (com e sem mensagens) praticamente se sobrepõem; e o grupo com mensagens até fez menos testes.\n\nDiferença significativa em 12 meses (D): aos 12 meses o p é 0,4, ou seja, sem diferença significativa.",
    "reference": "Young LA et al. — Glucose Self-monitoring in Non-Insulin-Treated Patients With Type 2 Diabetes in Primary Care Settings (JAMA Intern Med, 2017)",
    "tags": [
      "leitura crítica",
      "ensaio clínico",
      "automonitoramento glicêmico",
      "diabetes",
      "epidemiologia"
    ]
  },
  {
    "id": "hiae2026-74",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Forde et al. publicaram ('Overall survival with neoadjuvant nivolumab plus chemotherapy in lung cancer') a sobrevida global do estudo CheckMate 816, em que 358 pacientes com câncer de pulmão foram randomizados em dois grupos iguais: nivolumabe (imunoterapia) + quimioterapia neoadjuvante (grupo experimental) contra quimioterapia isolada (grupo-controle). O desfecho primário, para o qual foi calculada a amostra, foi sobrevida livre de evento e resposta patológica completa.\n\nOs principais resultados estão na imagem abaixo (NA = não alcançado).\n\nSobre a interpretação dos dados, assinale a alternativa correta.",
    "options": [
      "(A) O baixo número de indivíduos a partir dos 72 meses dificulta a validade externa do principal resultado demonstrado (sobrevida acumulada de 73,7 meses no grupo que recebeu quimioterapia isolada).",
      "(B) A maior parte das censuras ocorreu nos primeiros cinco anos de acompanhamento, por isso a pouca quantidade de pacientes analisados tardiamente.",
      "(C) A sobrevida global foi maior no grupo que recebeu nivolumabe e quimioterapia em comparação com quimioterapia isolada, porém a mediana de sobrevida não foi alcançada em nenhum dos grupos aos 48 ou 60 meses.",
      "(D) O largo intervalo de confiança (IC 95%) demonstra diferença muito pequena da adição do nivolumabe na sobrevida global, o que se reflete no valor de P limítrofe (P = 0,048) no cálculo de risco por regressão logística."
    ],
    "correctAnswer": 2,
    "image": "/images/hiae2026-74.webp",
    "explanation": "Na curva de Kaplan-Meier, o grupo nivolumabe + quimioterapia fica acima do grupo controle durante todo o seguimento (HR para morte 0,72; IC 95% 0,523–0,998; P = 0,048). A mediana de sobrevida corresponde ao ponto em que a curva cruza 50%. Aos 48 meses, as sobrevidas eram 70,6% e 57,3%; aos 60 meses, 65,4% e 55,0% — todas acima de 50%. Portanto, nesses tempos a mediana não havia sido alcançada em nenhum grupo (no controle, só aos 73,7 meses; no experimental, não alcançada até o fim).",
    "commentary": "Validade externa e 'sobrevida acumulada' (A): 73,7 meses é a mediana de sobrevida do controle, não sobrevida acumulada; e validade externa depende da representatividade da população, não do número de pacientes no fim da curva.\n\nCensuras nos primeiros 5 anos (B): o número sob risco se mantém alto até 60 meses (111 e 91); a queda posterior reflete o tempo de seguimento ainda não atingido (censura administrativa tardia).\n\nRegressão logística (D): o HR em análise de sobrevida vem do modelo de riscos proporcionais de Cox (e log-rank), não de regressão logística. Além disso, o efeito (redução de 28% no risco de morte) não é 'muito pequeno'; o IC largo indica imprecisão.",
    "reference": "Forde PM et al. — Overall Survival with Neoadjuvant Nivolumab plus Chemotherapy in Lung Cancer (NEJM, 2025); Medronho — Epidemiologia (análise de sobrevida)",
    "tags": [
      "leitura crítica",
      "análise de sobrevida",
      "curva de Kaplan-Meier",
      "epidemiologia",
      "câncer de pulmão"
    ]
  },
  {
    "id": "hiae2026-75",
    "topography": "15",
    "topic": "Ética médica",
    "module": "Saúde Coletiva",
    "text": "Paciente de 62 anos, hipertenso e diabético, é atendido em pronto-socorro de município do interior por médico plantonista. Diante da suspeita de síndrome coronariana aguda, o profissional aciona por telemedicina um cardiologista de referência na capital, que orienta condutas diagnósticas e terapêuticas. Algumas condutas são adotadas pelo médico local sem registro detalhado das orientações recebidas. O paciente evolui com complicações, e a família questiona judicialmente quem deve ser responsabilizado.\n\nConsiderando os princípios éticos e legais da prática médica, qual é a interpretação correta em relação à responsabilidade profissional nesse caso?",
    "options": [
      "(A) A responsabilidade recai exclusivamente sobre o médico local, especialmente porque não registrou detalhadamente as orientações do especialista remoto e por ser o executor das condutas, com contato físico com o paciente.",
      "(B) A responsabilidade é apenas do especialista remoto, pois foi ele quem definiu a conduta terapêutica diante do quadro suspeito, por ter sido acionado.",
      "(C) Ambos os médicos têm responsabilidade assistencial, devendo responder de forma solidária pela qualidade do atendimento, cada um dentro de sua esfera de atuação e decisão.",
      "(D) Como a orientação foi remota e sem exame físico presencial, a atuação do especialista tem caráter consultivo e, em regra, não estabelece vínculo assistencial direto, não gerando sua responsabilidade pelo desfecho."
    ],
    "correctAnswer": 2,
    "explanation": "A Resolução CFM nº 2.314/2022, que regulamenta a telemedicina, estabelece que, na teleinterconsulta, os médicos envolvidos respondem pelos atos que praticam: o médico assistente presencial é responsável pelo atendimento e pela decisão final, e o médico consultor responde pelas orientações que fornece. Assim, cada um responde dentro de sua esfera de atuação, com responsabilidade solidária quando ambos participam da conduta. O registro em prontuário das orientações é obrigatório e protege paciente e profissionais.",
    "commentary": "Exclusivamente o médico local (A): a falta de registro é uma falha dele, mas não isenta o consultor pelas orientações que deu.\n\nApenas o especialista remoto (B): o médico presencial executa, decide e responde pelo atendimento; não transfere toda a responsabilidade.\n\nEspecialista sem responsabilidade (D): a teleinterconsulta gera responsabilidade pelas orientações emitidas; o caráter remoto não exclui o dever ético e legal.",
    "reference": "Resolução CFM nº 2.314/2022 (telemedicina); Código de Ética Médica (Resolução CFM nº 2.217/2018)",
    "tags": [
      "telemedicina",
      "ética médica",
      "responsabilidade médica",
      "prontuário"
    ]
  }
];
