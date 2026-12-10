import { Question } from '../types';

// HNMD 2026 — Hospital Naval Marcílio Dias (Marinha do Brasil, RJ), residência médica. 50 questões.
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
export const HNMD_2026_QUESTIONS: Question[] = [
  {
    "id": "hnmd2026-1",
    "topography": "1.3",
    "topic": "Vertigem",
    "module": "Clínica Médica",
    "text": "Uma mulher de 75 anos comparece em consulta se queixando de vertigem, desequilíbrio e surdez há 5 meses. Qual nervo craniano pode estar afetado?",
    "options": [
      "(A) I",
      "(B) III",
      "(C) V",
      "(D) VIII",
      "(E) X"
    ],
    "correctAnswer": 3,
    "explanation": "Vertigem, desequilíbrio e perda auditiva apontam para o nervo vestibulococlear (VIII par), que tem um componente coclear (audição) e um vestibular (equilíbrio). Em idosa com quadro progressivo e unilateral, deve-se lembrar do schwannoma vestibular, investigado com audiometria e ressonância.",
    "commentary": "I par (A): olfatório, responsável pelo olfato.\n\nIII par (B): oculomotor, responsável pela motricidade ocular e pela pupila.\n\nV par (C): trigêmeo, sensibilidade da face e mastigação.\n\nX par (E): vago, deglutição, fonação e inervação autonômica visceral.",
    "reference": "Brazis — Localization in Clinical Neurology / Machado — Neuroanatomia Funcional",
    "tags": [
      "neurologia",
      "nervos cranianos",
      "vertigem",
      "perda auditiva"
    ]
  },
  {
    "id": "hnmd2026-2",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Entre as doenças e agravos abaixo, assinale aquela que NÃO é de notificação compulsória imediata (até 24 horas) para as Secretarias Municipais de Saúde.",
    "options": [
      "(A) Acidente por animal potencialmente transmissor da raiva.",
      "(B) Acidente de trabalho grave sem exposição a material biológico.",
      "(C) Infeção pelo HTLV em gestante, parturiente ou puérpera e criança exposta ao risco de transmissão vertical do HTLV.",
      "(D) Violência sexual e tentativa de suicídio.",
      "(E) Acidente por animal peçonhento."
    ],
    "correctAnswer": 2,
    "explanation": "A infecção pelo HTLV em gestante, parturiente ou puérpera e criança exposta foi incluída na lista nacional em 2024 com periodicidade semanal, e não imediata; por isso é a resposta da banca.\n\nAcidente por animal potencialmente transmissor da raiva, acidente por animal peçonhento, violência sexual e tentativa de suicídio são de notificação imediata (até 24 horas) à Secretaria Municipal de Saúde.",
    "commentary": "Acidente por animal transmissor da raiva (A): notificação imediata, para iniciar a profilaxia pós-exposição.\n\nAcidente de trabalho grave (B): a banca o considerou imediato, mas na lista nacional consta como semanal; por isso a questão é discutível.\n\nViolência sexual e tentativa de suicídio (D): notificação imediata ao município, pela necessidade de profilaxias e de acionar a rede de cuidado.\n\nAcidente por animal peçonhento (E): notificação imediata ao município.",
    "reference": "Ministério da Saúde — Lista Nacional de Notificação Compulsória (Portaria de Consolidação nº 4/2017, Anexo 1 do Anexo V, e atualizações)",
    "tags": [
      "vigilância epidemiológica",
      "notificação compulsória",
      "HTLV"
    ],
    "alert": "Gabarito discutível: na Lista Nacional de Notificação Compulsória, o acidente de trabalho grave, fatal ou em crianças e adolescentes também é de notificação semanal, e não imediata. A banca deu C (HTLV). Neste simulado, a alternativa B também é aceita como correta.",
    "alsoAccepted": [
      1
    ]
  },
  {
    "id": "hnmd2026-3",
    "topography": "8",
    "topic": "Cetoacidose diabética",
    "module": "Clínica Médica",
    "text": "Qual é o distúrbio do equilíbrio ácido-base esperado nos casos de cetoacidose diabética?",
    "options": [
      "(A) Acidose metabólica de ânion gap normal.",
      "(B) Alcalose metabólica hiperclorêmica.",
      "(C) Acidose metabólica de ânion gap aumentado.",
      "(D) Alcalose metabólica hipoclorêmica.",
      "(E) Alcalose mista."
    ],
    "correctAnswer": 2,
    "explanation": "Na cetoacidose diabética, a deficiência de insulina leva à produção de cetoácidos (beta-hidroxibutirato e acetoacetato), ânions não medidos que consomem bicarbonato. O resultado é acidose metabólica com ânion gap aumentado (> 10–12 mEq/L).",
    "commentary": "Ânion gap normal (A): é típica de perdas de bicarbonato (diarreia, acidose tubular); pode surgir na fase de tratamento com soro fisiológico, mas não é o distúrbio esperado na apresentação.\n\nAlcalose metabólica hiperclorêmica (B): combinação incoerente; a alcalose metabólica cursa com cloro baixo.\n\nAlcalose metabólica hipoclorêmica (D): pode coexistir quando há muitos vômitos, mas não é o distúrbio característico.\n\nAlcalose mista (E): não corresponde à fisiopatologia da CAD.",
    "reference": "Diretriz da Sociedade Brasileira de Diabetes — Cetoacidose diabética (2024) / ADA Consensus Report on Hyperglycemic Crises (2024)",
    "tags": [
      "endocrinologia",
      "cetoacidose diabética",
      "distúrbios ácido-base",
      "ânion gap"
    ]
  },
  {
    "id": "hnmd2026-4",
    "topography": "14",
    "topic": "Crise hipertensiva",
    "module": "Clínica Médica",
    "text": "O medicamento mais utilizado no Brasil para emergência hipertensiva é o nitroprussiato de sódio. Esse fármaco é metabolizado em cianeto, que pode causar:",
    "options": [
      "(A) alcalose metabólica.",
      "(B) alcalose respiratória.",
      "(C) alcalose mista.",
      "(D) acidose respiratória.",
      "(E) acidose metabólica."
    ],
    "correctAnswer": 4,
    "explanation": "O nitroprussiato libera cianeto, que se liga à citocromo-oxidase mitocondrial e bloqueia a respiração aeróbica. As células passam ao metabolismo anaeróbico, com produção de lactato: acidose metabólica (lática) com ânion gap aumentado.\n\nO risco cresce com doses altas, uso prolongado e insuficiência renal ou hepática; o tiossulfato e a hidroxocobalamina são antídotos.",
    "commentary": "Alcalose metabólica (A): a intoxicação gera ácido lático, não perda de ácido.\n\nAlcalose respiratória (B): pode haver taquipneia compensatória, mas o distúrbio primário é metabólico.\n\nAlcalose mista (C): não corresponde ao mecanismo.\n\nAcidose respiratória (D): o cianeto não reduz a ventilação como mecanismo principal; o distúrbio é metabólico.",
    "reference": "Goodman & Gilman — As Bases Farmacológicas da Terapêutica / Diretrizes Brasileiras de Hipertensão Arterial (2020)",
    "tags": [
      "farmacologia",
      "emergência hipertensiva",
      "nitroprussiato de sódio",
      "intoxicação por cianeto"
    ]
  },
  {
    "id": "hnmd2026-5",
    "topography": "2.1",
    "topic": "Embolia pulmonar",
    "module": "Clínica Médica",
    "text": "Uma mulher de 34 anos, obesa e tabagista, fraturou o tornozelo direito há 10 dias e está com uma imobilização. Deu entrada no pronto-socorro com quadro de dispneia súbita há 1 hora, com piora progressiva. Ao exame, constata-se diminuição do murmúrio vesicular à direita, esforço respiratório, SatO₂: 80% em ar ambiente, pressão arterial 80x60mmHg, frequência cardíaca 120 bpm. Tomografia de tórax com contraste revela falha de enchimento em artéria pulmonar direita. Qual é o tratamento mais adequado para a paciente?",
    "options": [
      "(A) Anticoagulação terapêutica.",
      "(B) Antibioticoterapia.",
      "(C) Trombólise.",
      "(D) Anti-inflamatório.",
      "(E) Antiagregantes plaquetários."
    ],
    "correctAnswer": 2,
    "explanation": "Tromboembolismo pulmonar confirmado em paciente com fatores de risco (imobilização, obesidade, tabagismo), com hipotensão (PA 80 × 60 mmHg) e hipoxemia grave: TEP de alto risco (maciço). Na instabilidade hemodinâmica, a trombólise sistêmica é o tratamento indicado, na ausência de contraindicação.",
    "commentary": "Anticoagulação isolada (A): é o tratamento do TEP sem instabilidade; no TEP de alto risco é necessária a reperfusão.\n\nAntibioticoterapia (B): não há infecção.\n\nAnti-inflamatório (D): não tem papel no TEP.\n\nAntiagregantes plaquetários (E): não tratam tromboembolismo venoso.",
    "reference": "ESC Guidelines for the diagnosis and management of acute pulmonary embolism (2019) / Diretriz da SBC sobre TEP",
    "tags": [
      "emergência",
      "tromboembolismo pulmonar",
      "trombólise"
    ]
  },
  {
    "id": "hnmd2026-6",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Na avaliação de um paciente vítima de trauma, qual é a primeira conduta a ser tomada?",
    "options": [
      "(A) Provocar resposta verbal e proteger coluna cervical.",
      "(B) Máscara laríngea.",
      "(C) Expor todo o paciente.",
      "(D) Mobilizar todas as extremidades.",
      "(E) Oximetria de pulso."
    ],
    "correctAnswer": 0,
    "explanation": "No exame primário do ATLS, o primeiro passo (X e A) é controlar hemorragia externa exsanguinante, quando houver, e avaliar a via aérea com proteção da coluna cervical. Pedir que o paciente fale é a forma mais rápida de avaliar a via aérea: resposta verbal adequada indica via aérea pérvia, ventilação e perfusão cerebral.",
    "commentary": "Máscara laríngea (B): é dispositivo de resgate, usado só se a via aérea estiver comprometida.\n\nExpor o paciente (C): é o E (exposição), último passo do exame primário.\n\nMobilizar extremidades (D): não é conduta inicial e pode agravar lesões.\n\nOximetria de pulso (E): é monitorização adjunta, não a primeira conduta.",
    "reference": "ATLS — Advanced Trauma Life Support, 10ª ed. (American College of Surgeons)",
    "tags": [
      "trauma",
      "ATLS",
      "via aérea"
    ]
  },
  {
    "id": "hnmd2026-7",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "Um teste foi desenvolvido para detectar tuberculose em 400 pacientes com diagnóstico de vírus da imunodeficiência humana (HIV). Dos 400 indivíduos, 160 realmente tinham tuberculose, mas apenas 120 deles testaram positivo. Entre os indivíduos que não tinham tuberculose, 60 testaram positivo. Com base nesses dados, assinale a alternativa que apresenta o percentual de sensibilidade, especificidade, valor preditivo positivo (VPP) e valor preditivo negativo (VPN) do teste, respectivamente.",
    "options": [
      "(A) 67 / 82 / 75 / 75",
      "(B) 75 / 75 / 67 / 82",
      "(C) 75 / 80 / 75 / 80",
      "(D) 80 / 70 / 60 / 90",
      "(E) 85 / 85 / 80 / 90"
    ],
    "correctAnswer": 1,
    "explanation": "Montando a tabela 2 × 2: verdadeiros positivos = 120; falsos negativos = 160 − 120 = 40; falsos positivos = 60; verdadeiros negativos = 240 − 60 = 180.\n\n• Sensibilidade = 120/160 = 75%\n• Especificidade = 180/240 = 75%\n• VPP = 120/(120 + 60) = 67%\n• VPN = 180/(180 + 40) = 82%",
    "commentary": "67 / 82 / 75 / 75 (A): troca a ordem, pondo VPP e VPN no lugar de sensibilidade e especificidade.\n\n75 / 80 / 75 / 80 (C): a especificidade é 75% e os valores preditivos estão errados.\n\n80 / 70 / 60 / 90 (D): nenhum valor corresponde à tabela.\n\n85 / 85 / 80 / 90 (E): nenhum valor corresponde à tabela.",
    "reference": "Medronho — Epidemiologia / Fletcher — Epidemiologia Clínica",
    "tags": [
      "epidemiologia",
      "testes diagnósticos",
      "sensibilidade",
      "especificidade",
      "valor preditivo"
    ]
  },
  {
    "id": "hnmd2026-8",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Entre as estratégias e definições do Sistema Único de Saúde (SUS), podemos citar:",
    "options": [
      "(A) a estratégia de saúde da família (ESF), que em 2017 já estava presente em 97,5% dos municípios, com uma cobertura de 146 milhões de pessoas.",
      "(B) a alocação de recursos pelo Governo Federal, que se baseia em 5 blocos de custeio. São eles: atenção básica, atenção de média e alta complexidade ambulatorial e hospitalar, vigilância à saúde, assistência social e gestão do SUS.",
      "(C) a lei 8.080/90, que regulamenta a participação da comunidade, bem como as transferências intergovernamentais de recursos financeiros.",
      "(D) a coordenação do cuidado como um dos elementos essenciais da atenção primária em saúde, sendo relacionada com a vinculação da equipe de atenção primária à população adscrita com implicações no acompanhamento das pessoas ao longo de seu ciclo de vida.",
      "(E) os profissionais que operam na estratégia de saúde da família (ESF) e devem procurar compreender a dinâmica sociocultural do território onde atuam, não cabendo-lhes porém intervir em situações conflituosas."
    ],
    "correctAnswer": 0,
    "explanation": "A banca considerou correto o dado histórico de que, em 2017, a Estratégia Saúde da Família estava presente em quase todos os municípios brasileiros (cerca de 97,5%), com cobertura em torno de 140 milhões de pessoas, consolidando-se como modelo prioritário de organização da atenção primária.",
    "commentary": "Cinco blocos com assistência social (B): desde 2017 o repasse federal é feito em dois blocos (custeio e investimento), e a assistência social não é financiada pelo SUS.\n\nLei 8.080/90 regulando participação e transferências (C): esses temas são da Lei 8.142/90.\n\nCoordenação do cuidado (D): o vínculo com a população adscrita ao longo do ciclo de vida define a longitudinalidade; a coordenação é a integração entre os pontos da rede.\n\nNão intervir em conflitos (E): a equipe da ESF deve atuar sobre os problemas do território, inclusive em situações de conflito e vulnerabilidade.",
    "reference": "Política Nacional de Atenção Básica (Portaria nº 2.436/2017) / Lei nº 8.142/1990 / Starfield — Atenção Primária",
    "tags": [
      "SUS",
      "atenção primária",
      "estratégia saúde da família",
      "financiamento do SUS"
    ]
  },
  {
    "id": "hnmd2026-9",
    "topography": "5.2",
    "topic": "Abortamento",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente de 10 semanas de gestação chega ao pronto-socorro com sangramento vaginal moderado e dor em cólica. Ao exame especular, o colo está fechado. Ultrassonografia mostra embrião com batimentos cardíacos e descolamento trofoblástico. Qual o diagnóstico mais provável?",
    "options": [
      "(A) Abortamento completo.",
      "(B) Abortamento retido.",
      "(C) Abortamento inevitável.",
      "(D) Ameaça de abortamento.",
      "(E) Mola hidatiforme."
    ],
    "correctAnswer": 3,
    "explanation": "Sangramento vaginal com cólica no primeiro trimestre, colo fechado e embrião vivo (batimentos cardíacos presentes) caracterizam ameaça de abortamento. O descolamento trofoblástico (hematoma subcoriônico) é achado comum nesse quadro; a conduta é expectante, com repouso relativo e analgesia.",
    "commentary": "Abortamento completo (A): o útero está vazio e o sangramento diminui após a expulsão.\n\nAbortamento retido (B): há embrião sem batimentos, geralmente sem sangramento importante.\n\nAbortamento inevitável (C): o colo está aberto.\n\nMola hidatiforme (E): a ultrassonografia mostra imagem em flocos de neve, sem embrião normal.",
    "reference": "Febrasgo — Abortamento (Protocolos Febrasgo, 2021) / Ministério da Saúde — Atenção Humanizada ao Abortamento",
    "tags": [
      "obstetrícia",
      "sangramento da primeira metade",
      "ameaça de abortamento"
    ]
  },
  {
    "id": "hnmd2026-10",
    "topography": "5.2",
    "topic": "Isoimunização Rh",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma gestante G2P1A0, com 28 semanas de gestação, comparece ao pré-natal com histórico de parto anterior com recém-nascido ictérico que necessitou de exanguinotranfusão. Na gestação atual, é Rh negativa, Coombs indireto positivo (título 1:64) e o parceiro é Rh positivo. A ultrassonografia obstétrica com Doppler mostra velocidade da artéria cerebral média (ACM) com pico sistólico de 1,65 MoM. Qual a conduta mais adequada neste momento?",
    "options": [
      "(A) Administrar imunoglobulina anti-D (Rhogan) e repetir o Doppler da ACM em 2 semanas.",
      "(B) Realizar cordocentese para avaliação do hematócrito fetal e, se necessário, transfusão intrauterina.",
      "(C) Antecipar o parto imediatamente, pois há risco iminente de óbito fetal.",
      "(D) Iniciar corticoide antenatal e planejar parto com 32 semanas.",
      "(E) Aguardar evolução espontânea, pois o valor de 1,65 MoM está dentro da normalidade para idade gestacional."
    ],
    "correctAnswer": 1,
    "explanation": "Gestante Rh negativo sensibilizada (Coombs indireto 1:64), com feto anterior grave e pico sistólico da artéria cerebral média acima de 1,5 MoM, que indica anemia fetal moderada a grave. Com 28 semanas, a conduta é a cordocentese para medir o hematócrito fetal e, se confirmada a anemia, transfusão intrauterina no mesmo procedimento.",
    "commentary": "Imunoglobulina anti-D (A): só previne a sensibilização; não tem utilidade na gestante já sensibilizada.\n\nParto imediato (C): com 28 semanas, a prematuridade extrema traria risco maior que a transfusão intrauterina.\n\nCorticoide e parto com 32 semanas (D): adiar o tratamento da anemia fetal grave pode levar à hidropisia e ao óbito.\n\nAguardar (E): o ponto de corte de anemia é 1,5 MoM; 1,65 MoM está alterado.",
    "reference": "Febrasgo — Aloimunização Rh (Protocolos Febrasgo) / SMFM Clinical Guideline #8: The fetus at risk for anemia",
    "tags": [
      "obstetrícia",
      "aloimunização Rh",
      "anemia fetal",
      "doença hemolítica perinatal"
    ]
  },
  {
    "id": "hnmd2026-11",
    "topography": "2.1",
    "topic": "Asma",
    "module": "Clínica Médica",
    "text": "Em relação à asma, assinale a alternativa INCORRETA.",
    "options": [
      "(A) A asma não pode estar presente em pacientes com espirometria normal ou sem resposta broncodilatadora significativa.",
      "(B) A avaliação funcional da asma é feita através da espirometria.",
      "(C) A confirmação do diagnóstico de asma, usualmente, é feita através da espirometria.",
      "(D) A exacerbação grave pode estar presente em pacientes com doença basal com baixa severidade.",
      "(E) O critério espirométrico é o volume expiratório forçado no 1º segundo sobre a capacidade vital forçada (VEF₁/CVF) reduzido com aumento maior ou igual 12% e 200mL no VEF₁ ou CVF após broncodilatador."
    ],
    "correctAnswer": 0,
    "explanation": "A afirmativa incorreta é a A: a asma é variável, e a espirometria pode ser normal fora das crises ou não mostrar resposta ao broncodilatador num dado momento. Nesses casos, o diagnóstico pode ser confirmado por repetição da espirometria, variabilidade do pico de fluxo ou teste de broncoprovocação.",
    "commentary": "Avaliação funcional pela espirometria (B): correta; é o principal exame funcional.\n\nConfirmação usual pela espirometria (C): correta; demonstra obstrução variável.\n\nExacerbação grave em asma leve (D): correta; asmáticos leves também podem ter crises graves e até fatais.\n\nCritério espirométrico (E): correto; VEF1/CVF reduzido com aumento ≥ 12% e ≥ 200 mL após broncodilatador.",
    "reference": "GINA 2024 / Recomendações da SBPT para o manejo da asma (2020)",
    "tags": [
      "pneumologia",
      "asma",
      "espirometria"
    ]
  },
  {
    "id": "hnmd2026-12",
    "topography": "2.1",
    "topic": "DPOC",
    "module": "Clínica Médica",
    "text": "Em relação à Doença Pulmonar Obstrutiva Crônica (DPOC), assinale a alternativa correta.",
    "options": [
      "(A) A espirometria não é essencial para confirmar o diagnóstico.",
      "(B) A DPOC é uma doença frequente, prevenível e tratável. É heterogênea em sua apresentação clínica e evolução e caracterizada por obstrução ao fluxo de ar, persistente e geralmente progressiva.",
      "(C) O aumento de α-1-antitripsina (AAT) é uma doença hereditária associada a altos níveis da proteína AAT, o que pode levar ao desenvolvimento de enfisema precoce.",
      "(D) A DPOC, uma vez diagnosticada, é curável.",
      "(E) Parar de fumar aumenta a sobrevida, reduz a mortalidade, mas não retarda a progressão da doença."
    ],
    "correctAnswer": 1,
    "explanation": "A DPOC é uma doença comum, prevenível e tratável, heterogênea, caracterizada por sintomas respiratórios crônicos e obstrução persistente e geralmente progressiva ao fluxo aéreo, por alterações das vias aéreas e/ou dos alvéolos.",
    "commentary": "Espirometria não essencial (A): a espirometria com VEF1/CVF < 0,7 pós-broncodilatador é obrigatória para confirmar o diagnóstico.\n\nAumento de alfa-1-antitripsina (C): a doença hereditária é a deficiência de alfa-1-antitripsina, que causa enfisema precoce.\n\nDPOC curável (D): é tratável, mas não curável.\n\nParar de fumar não retarda a progressão (E): a cessação do tabagismo é a medida que mais retarda a queda do VEF1.",
    "reference": "GOLD 2024 — Global Strategy for the Diagnosis, Management and Prevention of COPD / Diretrizes da SBPT para DPOC",
    "tags": [
      "pneumologia",
      "DPOC",
      "espirometria"
    ]
  },
  {
    "id": "hnmd2026-13",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Um mulher multípara em trabalho de parto, com apresentação cefálica, já com dilatação completa, inicia a fase de expulsão. O feto encontra-se em posição occipital posterior, o que pode dificultar a progressão do parto. Qual das alternativas a seguir descreve corretamente o mecanismo compensatório que o feto realiza para facilitar a passagem pelo canal vaginal?",
    "options": [
      "(A) Flexão exagerada do pescoço para aumentar o diâmetro do plano de saída.",
      "(B) Rotação interna da cabeça para occipital anterior e posterior à saída da cabeça.",
      "(C) Extensão da cabeça combinada com rotação externa após a saída da cabeça.",
      "(D) Rotação externa antes da saída do ombro para alinhar com o eixo da pelve.",
      "(E) Flexão do tronco para facilitar a passagem pelo estreito médio."
    ],
    "correctAnswer": 0,
    "explanation": "Quando a variedade posterior persiste até o desprendimento (occipitossacra), a cabeça precisa fletir-se ao máximo: a fronte apoia-se sob a sínfise como ponto de apoio e o occipital desliza sobre o períneo. Essa flexão exagerada é o mecanismo compensatório apontado pela banca.",
    "commentary": "Rotação interna para occipital anterior (B): é o que ocorre na maioria das variedades posteriores, mas a alternativa mistura rotação \"posterior à saída da cabeça\", o que não corresponde ao mecanismo.\n\nExtensão com rotação externa (C): a extensão (deflexão) é o desprendimento das variedades anteriores.\n\nRotação externa antes do ombro (D): a rotação externa ocorre depois da saída da cabeça e alinha os ombros, sem relação com a dificuldade da variedade posterior.\n\nFlexão do tronco (E): o mecanismo relevante é o do polo cefálico.",
    "reference": "Rezende — Obstetrícia Fundamental / Williams Obstetrics, 26ª ed.",
    "tags": [
      "obstetrícia",
      "mecanismo de parto",
      "variedade de posição occipitoposterior"
    ],
    "alert": "Gabarito discutível: na maioria das variedades posteriores ocorre rotação interna longa para occipitopúbica (alternativa B), e a flexão não aumenta, e sim reduz, o diâmetro apresentado. A banca manteve A, referindo-se ao desprendimento em occipitossacra, que exige hiperflexão."
  },
  {
    "id": "hnmd2026-14",
    "topography": "15",
    "topic": "Bioestatística",
    "module": "Saúde Coletiva",
    "text": "Uma gestante assintomática realizou um teste para toxoplasmose com resultado de IgM reagente isoladamente, após apresentar 2 testes anteriores negativos para IgM e IgG. Ela iniciou tratamento específico e após 3 semanas realizou novo teste, cujo resultado foi negativo para ambas imunoglobulinas. O que ocorreu nesse caso?",
    "options": [
      "(A) Confusão.",
      "(B) Causalidade reversa.",
      "(C) Erro tipo I.",
      "(D) Erro tipo II.",
      "(E) Infecção aguda por toxoplasma."
    ],
    "correctAnswer": 2,
    "explanation": "A IgM reagente isolada, seguida de IgM e IgG negativos 3 semanas depois, mostra que não houve infecção: sem soroconversão da IgG, o primeiro resultado foi um falso positivo.\n\nA banca equiparou o falso positivo ao erro tipo I (rejeitar a hipótese nula de ausência de doença quando ela é verdadeira).",
    "commentary": "Confusão (A): é viés de estudos, quando uma terceira variável distorce a associação entre exposição e desfecho.\n\nCausalidade reversa (B): ocorre quando o desfecho é que provoca a exposição; não se aplica a um exame isolado.\n\nErro tipo II (D): equivale ao falso negativo, situação oposta.\n\nInfecção aguda (E): na infecção aguda, a IgG soroconverteria em 3 semanas.",
    "reference": "Medronho — Epidemiologia / Ministério da Saúde — Protocolo de Toxoplasmose Gestacional e Congênita (2018)",
    "tags": [
      "bioestatística",
      "erro tipo I",
      "toxoplasmose gestacional",
      "testes diagnósticos"
    ]
  },
  {
    "id": "hnmd2026-15",
    "topography": "15",
    "topic": "Imunização",
    "module": "Pediatria",
    "text": "Em relação a imunizações podemos afirmar que:",
    "options": [
      "(A) as vacinas conjugadas apresentam importante vantagem no controle das doenças por levar à proteção de rebanho: ao reduzirem o estado de portador sadio, por meio da imunidade de mucosa, protegem as pessoas não vacinadas à medida que as vacinadas deixam de transmitir a bactéria.",
      "(B) vacinas de RNA mensageiro e de vetores virais não replicantes codificam proteína antigênica, estimulando resposta imune. Essas técnicas não são consideradas inócuas.",
      "(C) as vacinas de vírus vivos devem ser administradas de 14 a 30 dias antes da introdução e somente após seis meses do término da terapia imunodepressora com ciclosporina.",
      "(D) em acidente botrópico que apresente edema e equimose evidente é recomendada a aplicação de 12 unidades de soro antibotrópico pentavalente.",
      "(E) a via de administração da vacina influenza trivalente, fragmentada e inativada, é obrigatória por via intramuscular."
    ],
    "correctAnswer": 0,
    "explanation": "As vacinas conjugadas (pneumocócica, meningocócica, Hib) induzem resposta T-dependente com imunidade de mucosa, reduzindo o estado de portador nasofaríngeo. Com menos transmissão, também os não vacinados ficam protegidos: é a imunidade de rebanho.",
    "commentary": "Vacinas de RNA e de vetor viral não inócuas (B): o termo correto é que não são replicantes e são consideradas seguras; a afirmativa foi tida como errada pela banca.\n\nVírus vivos após seis meses da ciclosporina (C): os prazos usuais são aplicar ao menos 4 semanas antes da imunossupressão e aguardar cerca de 3 meses após a suspensão da maioria dos imunossupressores.\n\nAcidente botrópico com 12 ampolas (D): edema e equimose evidentes caracterizam acidente moderado, tratado com 4 a 8 ampolas; 12 ampolas é para o grave.\n\nInfluenza obrigatoriamente IM (E): a vacina pode ser aplicada por via subcutânea em pessoas com distúrbios da coagulação.",
    "reference": "Ministério da Saúde — Manual dos CRIE (2023) / Manual de Normas e Procedimentos para Vacinação / Guia de Vigilância em Saúde (acidentes ofídicos)",
    "tags": [
      "imunização",
      "vacinas conjugadas",
      "imunidade de rebanho"
    ]
  },
  {
    "id": "hnmd2026-16",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Qual dos seguintes tumores benignos do esôfago é mais comum e apresenta predominância no sexo masculino?",
    "options": [
      "(A) Leiomioma.",
      "(B) Schwannoma.",
      "(C) Hemangioma.",
      "(D) Papiloma escamoso.",
      "(E) Neurofibroma."
    ],
    "correctAnswer": 0,
    "explanation": "O leiomioma é o tumor benigno mais comum do esôfago (cerca de dois terços), mais frequente em homens, em geral no terço médio e distal. Aparece na endoscopia como lesão submucosa com mucosa íntegra e é bem caracterizado pela ecoendoscopia.",
    "commentary": "Schwannoma (B): raro no esôfago.\n\nHemangioma (C): raro.\n\nPapiloma escamoso (D): lesão epitelial pequena e geralmente achado incidental, menos comum que o leiomioma entre os tumores benignos sintomáticos.\n\nNeurofibroma (E): raro.",
    "reference": "Sabiston — Tratado de Cirurgia / Schwartz — Princípios de Cirurgia",
    "tags": [
      "cirurgia geral",
      "esôfago",
      "tumores benignos do esôfago",
      "leiomioma"
    ]
  },
  {
    "id": "hnmd2026-17",
    "topography": "14",
    "topic": "Parada cardiorrespiratória",
    "module": "Pediatria",
    "text": "A principal causa de parada cardiorrespiratória em crianças é a hipóxia tecidual levando à assistolia. Porém, existem ritmos em que é necessário o uso de desfibriladores. Assinale a alternativa que apresenta ritmos considerados chocáveis e a potência inicial mínima da carga a ser colocada no desfibrilador, em Joules (J) /Kilo (Kg).",
    "options": [
      "(A) Atividade elétrica sem pulso e Taquiventricular sem pulso, 2J/Kg.",
      "(B) Assistolia e Atividade elétrica sem pulso, 0,5J/Kg.",
      "(C) Fibrilação ventricular e Atividade elétrica sem pulso, 2J/Kg.",
      "(D) Fibrilação ventricular e Taquiventricular sem pulso, 2J/Kg.",
      "(E) Fibrilação ventricular e Taquiventricular sem pulso, 0,5J/Kg."
    ],
    "correctAnswer": 3,
    "explanation": "Os ritmos chocáveis são a fibrilação ventricular e a taquicardia ventricular sem pulso. Em pediatria, o primeiro choque é de 2 J/kg; o segundo, de 4 J/kg; os seguintes, ≥ 4 J/kg até 10 J/kg ou a dose de adulto.",
    "commentary": "Atividade elétrica sem pulso com TV (A): AESP não é chocável.\n\nAssistolia e AESP com 0,5 J/kg (B): ambos não chocáveis; 0,5–1 J/kg é a dose da cardioversão sincronizada.\n\nFV e AESP (C): AESP não é chocável.\n\nFV e TV com 0,5 J/kg (E): a dose inicial da desfibrilação é 2 J/kg.",
    "reference": "AHA Pediatric Advanced Life Support (PALS) Guidelines (2020) / SBP — Reanimação pediátrica",
    "tags": [
      "emergência pediátrica",
      "parada cardiorrespiratória",
      "desfibrilação",
      "PALS"
    ]
  },
  {
    "id": "hnmd2026-18",
    "topography": "2.2",
    "topic": "Valvopatias",
    "module": "Clínica Médica",
    "text": "Um rapaz de 20 anos queixa-se de tosse e hemoptise há 5 dias, evoluindo com dispneia aos mínimos esforços e ortopneia. Observa-se, na ausculta cardíaca, um sopro diastólico rude na região do ápice do coração. Qual é a provável valvopatia desse rapaz?",
    "options": [
      "(A) Insuficiência mitral.",
      "(B) Insuficiência aórtica.",
      "(C) Estenose tricúspide.",
      "(D) Estenose aórtica.",
      "(E) Estenose mitral."
    ],
    "correctAnswer": 4,
    "explanation": "Sopro diastólico em ruflar no ápice (foco mitral) em jovem com dispneia, ortopneia e hemoptise: estenose mitral, quase sempre de etiologia reumática no Brasil. A hipertensão venosa pulmonar explica a hemoptise e a congestão.",
    "commentary": "Insuficiência mitral (A): sopro sistólico (holossistólico) no ápice.\n\nInsuficiência aórtica (B): sopro diastólico aspirativo no foco aórtico ou na borda esternal esquerda.\n\nEstenose tricúspide (C): sopro diastólico na borda esternal esquerda baixa, que aumenta na inspiração.\n\nEstenose aórtica (D): sopro sistólico ejetivo no foco aórtico, irradiado para as carótidas.",
    "reference": "Diretriz Brasileira de Valvopatias da SBC (2020)",
    "tags": [
      "cardiologia",
      "valvopatias",
      "estenose mitral",
      "febre reumática"
    ]
  },
  {
    "id": "hnmd2026-19",
    "topography": "9",
    "topic": "Síndrome de lise tumoral",
    "module": "Clínica Médica",
    "text": "Qual alteração a seguir está presente na Síndrome de Lise Tumoral?",
    "options": [
      "(A) Hipouricemia.",
      "(B) Hipofosfatemia.",
      "(C) Hipercalemia.",
      "(D) Hipocalemia.",
      "(E) Hipercalcemia."
    ],
    "correctAnswer": 2,
    "explanation": "Na síndrome de lise tumoral, a destruição maciça de células libera conteúdo intracelular: hipercalemia, hiperfosfatemia e hiperuricemia, com hipocalcemia secundária (o fosfato precipita com o cálcio). Pode levar a lesão renal aguda e arritmias.",
    "commentary": "Hipouricemia (A): há hiperuricemia, pela degradação de ácidos nucleicos.\n\nHipofosfatemia (B): há hiperfosfatemia.\n\nHipocalemia (D): há hipercalemia.\n\nHipercalcemia (E): há hipocalcemia.",
    "reference": "Cairo-Bishop / Howard SC et al. The tumor lysis syndrome. N Engl J Med 2011",
    "tags": [
      "oncologia",
      "síndrome de lise tumoral",
      "distúrbios hidroeletrolíticos"
    ]
  },
  {
    "id": "hnmd2026-20",
    "topography": "14",
    "topic": "Emergências pediátricas",
    "module": "Pediatria",
    "text": "Um paciente de 3 anos, foi internado na unidade de terapia intensiva (UTI) Pediátrica, intubado e ventilando com parâmetros elevados, começa a apresentar queda de saturação e bradicardia. A Equipe de enfermagem chama a médica que está de plantão na UTI Pediátrica. Começam a ventilar manualmente o paciente com bolsa a 100%, obtendo melhora da cor, frequência cardíaca e saturação. A médica realiza aspiração do tubo sem saída de secreção significativa e a sonda passa sem dificuldade, checa o tamanho e posição de tubo orotraqueal (TOT) sem alteração e realiza ausculta respiratória evidenciando murmúrio reduzido em hemitórax direito, hipertimpânico a percussão e expansibilidade reduzida a direita. Qual foi a causa da piora súbita da criança?",
    "options": [
      "(A) Deslocamento do TOT.",
      "(B) Obstrução do TOT.",
      "(C) Pneumotórax a D.",
      "(D) Equipamento (respirador) não funcionante adequadamente.",
      "(E) Atelectasia a D."
    ],
    "correctAnswer": 2,
    "explanation": "Na piora súbita da criança intubada, usa-se o mnemônico DOPE: Deslocamento do tubo, Obstrução, Pneumotórax e falha do Equipamento. A melhora com ventilação manual, a passagem livre da sonda de aspiração e o tubo bem posicionado excluem deslocamento, obstrução e equipamento. Murmúrio reduzido, hipertimpanismo e menor expansibilidade à direita indicam pneumotórax.",
    "commentary": "Deslocamento do TOT (A): a posição e o tamanho do tubo foram checados e estão corretos.\n\nObstrução do TOT (B): a sonda passou sem dificuldade e sem secreção.\n\nFalha do respirador (D): explicaria a melhora com a bolsa, mas não o hipertimpanismo e a assimetria da ausculta.\n\nAtelectasia (E): causa macicez à percussão, não hipertimpanismo.",
    "reference": "AHA — Pediatric Advanced Life Support (PALS) / Diretrizes Brasileiras de Ventilação Mecânica",
    "tags": [
      "medicina intensiva pediátrica",
      "ventilação mecânica",
      "pneumotórax",
      "DOPE"
    ]
  },
  {
    "id": "hnmd2026-21",
    "topography": "9",
    "topic": "CIVD",
    "module": "Clínica Médica",
    "text": "O diagnóstico de coagulação intravascular disseminada (CIVD) é baseado nos achados clínicos em combinação com parâmetros laboratoriais e somente pode ser feito se houver uma condição primária sabidamente associada a CIVD. Dentre os achados laboratoriais, qual NÃO está associado ao CIVD?",
    "options": [
      "(A) Diminuição de fibrinogênio.",
      "(B) Trombocitopenia.",
      "(C) Tempo de protrombina prolongado.",
      "(D) Diminuição de d-dímero.",
      "(E) PTT prolongado."
    ],
    "correctAnswer": 3,
    "explanation": "Na CIVD há consumo de plaquetas e fatores de coagulação, com fibrinólise secundária: trombocitopenia, alargamento do TP e do TTPa, queda do fibrinogênio e aumento do D-dímero e dos produtos de degradação da fibrina. D-dímero diminuído não é compatível com CIVD.",
    "commentary": "Fibrinogênio baixo (A): ocorre por consumo.\n\nTrombocitopenia (B): ocorre por consumo; é um dos achados mais sensíveis.\n\nTP prolongado (C): ocorre por consumo dos fatores.\n\nTTPa prolongado (E): também ocorre por consumo dos fatores.",
    "reference": "ISTH — Diagnosis and management of disseminated intravascular coagulation (escore ISTH)",
    "tags": [
      "hematologia",
      "coagulação intravascular disseminada",
      "distúrbios da coagulação"
    ]
  },
  {
    "id": "hnmd2026-22",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma mulher de 68 anos, nulípara, com menarca aos 11 anos e menopausa aos 55, com mãe que teve câncer de mama aos 59 anos, procura atendimento para rastreamento de câncer de mama. Apresenta índice de massa corporal (IMC) de 32 kg/m², não usa terapia hormonal e nunca realizou mamografia. Diante do cenário clínico e com base nos dados estatísticos consolidados, qual das alternativas abaixo expressa corretamente os principais fatores de risco epidemiológicos para o desenvolvimento do câncer de mama?",
    "options": [
      "(A) A nuliparidade, obesidade e menarca precoce aumentam o risco, mas o fator mais relevante estatisticamente é o uso de contraceptivo oral por mais de 10 anos, que sozinho dobra o risco relativo para câncer de mama.",
      "(B) A presença de história familiar de primeiro grau e a menarca precoce são fatores de risco independentes, mas o tabagismo é considerado fator de risco de maior magnitude, superando inclusive a densidade mamária aumentada.",
      "(C) Fatores como nuliparidade, obesidade pós-menopausa, menopausa tardia e menarca precoce estão associados ao aumento de risco; a história familiar de câncer de mama em parente de primeiro grau antes dos 60 anos é um dos mais relevantes, dobrando aproximadamente o risco relativo.",
      "(D) O principal fator de risco estatístico é a reposição hormonal combinada, que aumenta o risco absoluto anual em mais de 5%, sendo os demais fatores considerados de impacto clínico desprezível.",
      "(E) A densidade mamária reduzida, nuliparidade e menopausa precoce são os principais preditores de risco aumentado para câncer de mama em mulheres acima dos 45 anos."
    ],
    "correctAnswer": 2,
    "explanation": "Nuliparidade, obesidade após a menopausa, menarca precoce e menopausa tardia aumentam a exposição estrogênica e o risco de câncer de mama. A história familiar em parente de primeiro grau, sobretudo antes da menopausa ou dos 60 anos, é dos fatores mais relevantes, praticamente dobrando o risco relativo.",
    "commentary": "Contraceptivo oral dobrando o risco (A): o aumento de risco com contraceptivos é pequeno e cai após a suspensão.\n\nTabagismo superando a densidade mamária (B): o tabagismo é fator fraco; a densidade mamária aumentada é fator importante.\n\nTerapia hormonal com aumento absoluto anual acima de 5% (D): o aumento absoluto é pequeno (poucos casos a mais por 1.000 mulheres em 5 anos), e os outros fatores não são desprezíveis.\n\nDensidade reduzida e menopausa precoce (E): são o contrário; densidade aumentada e menopausa tardia elevam o risco.",
    "reference": "INCA — Câncer de mama: fatores de risco / Febrasgo — Tratado de Ginecologia",
    "tags": [
      "mastologia",
      "câncer de mama",
      "fatores de risco"
    ]
  },
  {
    "id": "hnmd2026-23",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "A prevenção de deficiência de vitamina D, conforme o Departamento Científico de Nutrologia da Sociedade Brasileira de Pediatria, é realizada para todas as crianças:",
    "options": [
      "(A) após o 6º mês de vida.",
      "(B) após o 1º ano de vida.",
      "(C) exceto se a criança estiver em aleitamento materno exclusivo.",
      "(D) a partir do 7º dia de vida.",
      "(E) ao nascimento."
    ],
    "correctAnswer": 3,
    "explanation": "O Departamento de Nutrologia da SBP recomenda suplementar vitamina D (400 UI/dia) para todas as crianças a partir da primeira semana de vida até 12 meses, inclusive as em aleitamento materno exclusivo, e 600 UI/dia de 12 a 24 meses.",
    "commentary": "Após o 6º mês (A): a suplementação começa bem antes.\n\nApós o 1º ano (B): também atrasaria a profilaxia.\n\nExceto no aleitamento exclusivo (C): o leite materno tem pouca vitamina D; essas crianças são as que mais precisam.\n\nAo nascimento (E): a recomendação da SBP é a partir da primeira semana (7º dia).",
    "reference": "SBP — Departamento Científico de Nutrologia: Hipovitaminose D em pediatria (2016) / Manual de Alimentação da SBP (2018)",
    "tags": [
      "nutrologia pediátrica",
      "vitamina D",
      "puericultura"
    ]
  },
  {
    "id": "hnmd2026-24",
    "topography": "2.2",
    "topic": "Fibrilação atrial",
    "module": "Clínica Médica",
    "text": "Um homem de 70 anos, obeso e hipertenso, procura pronto-socorro por sensação de \"batedeira\" há 2 dias. Ao solicitar um eletrocardiograma (ECG), observa-se um ritmo irregular, frequência cardíaca em torno de 120 bpm, ausência de onda P, QRS estreito, sem sinais de sobrecarga ou isquemia. Somente pela descrição, é possível concluir que esse paciente possui:",
    "options": [
      "(A) fibrilação atrial.",
      "(B) extrassístoles.",
      "(C) taquicardia sinusal.",
      "(D) taquicardia ventricular.",
      "(E) flutter atrial."
    ],
    "correctAnswer": 0,
    "explanation": "Ritmo irregularmente irregular, ausência de onda P e QRS estreito definem fibrilação atrial. Idade, obesidade e hipertensão são fatores de risco típicos.",
    "commentary": "Extrassístoles (B): há ondas P nos batimentos sinusais, e o ritmo de base é regular.\n\nTaquicardia sinusal (C): ritmo regular, com onda P antes de cada QRS.\n\nTaquicardia ventricular (D): QRS largo.\n\nFlutter atrial (E): ondas F em dente de serra, com ritmo geralmente regular.",
    "reference": "Diretrizes Brasileiras de Fibrilação Atrial (SBC, 2016) / ESC Guidelines for Atrial Fibrillation (2024)",
    "tags": [
      "cardiologia",
      "arritmias",
      "fibrilação atrial",
      "eletrocardiograma"
    ]
  },
  {
    "id": "hnmd2026-25",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "No fluxograma de abordagem do paciente com suspeita de apendicite, um paciente do sexo masculino com menos de 48 horas de sintomas, peritonite localizada e apresentação clínica clássica deve ser inicialmente submetido a:",
    "options": [
      "(A) apendicectomia laparoscópica.",
      "(B) tomografia computadorizada com contraste oral e endovenoso.",
      "(C) ultrassonografia abdominal seriada.",
      "(D) observação clínica com antibioticoterapia empírica.",
      "(E) lavagem peritoneal diagnóstico e cultura."
    ],
    "correctAnswer": 0,
    "explanation": "Homem jovem com quadro clássico de apendicite, menos de 48 horas de sintomas e peritonite localizada tem alta probabilidade clínica (Alvarado elevado): o diagnóstico é clínico, e a conduta é a apendicectomia, preferencialmente laparoscópica, sem necessidade de imagem.",
    "commentary": "Tomografia (B): fica para casos duvidosos, idosos ou suspeita de complicação.\n\nUltrassonografia seriada (C): útil em crianças e gestantes, ou em dúvida diagnóstica.\n\nObservação com antibiótico (D): o tratamento não operatório é opção selecionada na apendicite não complicada, não a conduta padrão com peritonite.\n\nLavado peritoneal (E): não tem papel no diagnóstico de apendicite.",
    "reference": "WSES Jerusalem Guidelines for diagnosis and treatment of acute appendicitis (2020)",
    "tags": [
      "cirurgia geral",
      "abdome agudo",
      "apendicite aguda"
    ]
  },
  {
    "id": "hnmd2026-26",
    "topography": "3.1",
    "topic": "Diverticulose/diverticulite",
    "module": "Cirurgia",
    "text": "Segundo a classificação de Hinchey, qual o achado característico do Estágio III da diverticulite complicada?",
    "options": [
      "(A) Abscesso pericólico pequeno, confinado.",
      "(B) Peritonite purulenta generalizada.",
      "(C) Abscesso pélvico bloqueado, grande.",
      "(D) Peritonite fecal generalizada.",
      "(E) Fístula colovesical com abscesso."
    ],
    "correctAnswer": 1,
    "explanation": "Classificação de Hinchey: I — abscesso pericólico ou mesentérico confinado; II — abscesso pélvico, intra-abdominal ou retroperitoneal; III — peritonite purulenta generalizada; IV — peritonite fecal generalizada.",
    "commentary": "Abscesso pericólico pequeno (A): estágio I.\n\nAbscesso pélvico grande (C): estágio II.\n\nPeritonite fecal (D): estágio IV.\n\nFístula colovesical (E): é complicação crônica da doença diverticular, fora da classificação de Hinchey.",
    "reference": "WSES Guidelines for the management of acute left sided colonic diverticulitis (2020)",
    "tags": [
      "coloproctologia",
      "diverticulite aguda",
      "classificação de Hinchey"
    ]
  },
  {
    "id": "hnmd2026-27",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma gestante de 24 anos, primigesta, 14 semanas, tem dieta pobre em laticínios, e não aparenta comorbidades. Durante consulta de pré-natal, a médica assistente propõe o uso profilático de carbonato de cálcio. Qual é a justificativa mais adequada?",
    "options": [
      "(A) Prevenir anemia ferropriva.",
      "(B) Reduzir risco de restrição de crescimento fetal.",
      "(C) Prevenir pré-eclâmpsia em gestantes com baixa ingesta de cálcio.",
      "(D) Aumentar níveis séricos de vitamina D.",
      "(E) Corrigir hipocalcemia fisiológica da gravidez."
    ],
    "correctAnswer": 2,
    "explanation": "A suplementação de cálcio (1,0–1,5 g/dia de cálcio elementar) em gestantes com baixa ingestão de cálcio reduz o risco de pré-eclâmpsia. Recomenda-se iniciar a partir de 12 semanas, em especial nas de alto risco ou com dieta pobre em laticínios.",
    "commentary": "Prevenir anemia ferropriva (A): é a indicação do sulfato ferroso; o cálcio até reduz a absorção do ferro.\n\nReduzir restrição de crescimento fetal (B): não é o objetivo principal da suplementação.\n\nAumentar a vitamina D (D): o cálcio não aumenta os níveis de vitamina D.\n\nHipocalcemia fisiológica (E): não há hipocalcemia fisiológica na gravidez que precise ser corrigida.",
    "reference": "OMS — Recommendation on calcium supplementation during pregnancy for the prevention of pre-eclampsia (2020) / Febrasgo — Pré-eclâmpsia",
    "tags": [
      "obstetrícia",
      "pré-eclâmpsia",
      "suplementação de cálcio",
      "pré-natal"
    ]
  },
  {
    "id": "hnmd2026-28",
    "topography": "5.1",
    "topic": "Climatério e menopausa",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente climatérica de 50 anos procura alívio para fogachos, sem histórico de doença tromboembólica, mas com história prévia de câncer de mama. Qual a melhor abordagem?",
    "options": [
      "(A) Terapia Hormonal (TH) com estrógeno e progesterona.",
      "(B) Tibolona.",
      "(C) Inibidor da recaptação de serotonina e noradrenalina (ISRS) como venlafaxina.",
      "(D) Estrogênio isolado.",
      "(E) Terapia com base em fitoestrógenos."
    ],
    "correctAnswer": 2,
    "explanation": "Em mulher com história de câncer de mama, a terapia hormonal (estrogênio com ou sem progestagênio, tibolona) é contraindicada. Para os fogachos, as opções não hormonais são preferidas, com destaque para a venlafaxina (inibidor da recaptação de serotonina e noradrenalina), além de paroxetina, gabapentina e fezolinetanto.",
    "commentary": "Estrogênio com progesterona (A): contraindicado após câncer de mama.\n\nTibolona (B): aumenta o risco de recorrência do câncer de mama.\n\nEstrogênio isolado (D): também contraindicado.\n\nFitoestrogênios (E): eficácia limitada e segurança incerta em sobreviventes de câncer de mama.",
    "reference": "The Menopause Society — Nonhormone therapy position statement (2023) / Febrasgo — Climatério",
    "tags": [
      "ginecologia",
      "climatério",
      "fogachos",
      "câncer de mama"
    ]
  },
  {
    "id": "hnmd2026-29",
    "topography": "11",
    "topic": "Pneumonia infantil",
    "module": "Pediatria",
    "text": "Qual agente etiológico mais comum até os 2 meses de idade para pneumonia comunitária?",
    "options": [
      "(A) Streptococcus pneumoniae.",
      "(B) Mycobacterium tuberculosis.",
      "(C) Chlamydia pneumoniae.",
      "(D) Mycoplasma pneumoniae.",
      "(E) Chlamydia trachomatis."
    ],
    "correctAnswer": 4,
    "explanation": "A banca considerou a Chlamydia trachomatis o agente mais comum da pneumonia nos primeiros 2 meses, pela pneumonia afebril do lactente: adquirida no parto vaginal de mãe infectada, aparece entre 2 e 12 semanas, com tosse em staccato, taquipneia, sem febre, às vezes com conjuntivite prévia e eosinofilia.",
    "commentary": "Streptococcus pneumoniae (A): é o principal agente bacteriano a partir dos 2–3 meses.\n\nMycobacterium tuberculosis (B): não é causa habitual de pneumonia aguda nessa idade.\n\nChlamydia pneumoniae (C): acomete escolares e adolescentes.\n\nMycoplasma pneumoniae (D): típico de escolares e adolescentes.",
    "reference": "SBP — Diretrizes para o manejo da pneumonia adquirida na comunidade em pediatria / Nelson — Tratado de Pediatria",
    "tags": [
      "pneumologia pediátrica",
      "pneumonia comunitária",
      "clamídia",
      "pneumonia afebril do lactente"
    ],
    "alert": "Atenção: no período neonatal (até cerca de 3 semanas), predominam estreptococo do grupo B e bacilos gram-negativos. A Chlamydia trachomatis é o agente típico da pneumonia afebril de 1 a 3 meses, que é o que a banca considerou."
  },
  {
    "id": "hnmd2026-30",
    "topography": "1.1",
    "topic": "TCE",
    "module": "Pediatria",
    "text": "O traumatismo cranioencefálico (TCE) é um dos acidentes mais frequentes em pediatria. Os TCEs classificados como grave são aqueles onde a Escala de Coma de Glasgow (ECG) é menor ou igual a 8. O paciente que sofreu um acidente automobilístico e no momento do seu exame físico abre o olho em reposta a dor, apresenta-se falando sons incompreensíveis e com movimentos de decorticação, possui qual valor na ECG?",
    "options": [
      "(A) 8",
      "(B) 7",
      "(C) 6",
      "(D) 5",
      "(E) 4"
    ],
    "correctAnswer": 1,
    "explanation": "Escala de Coma de Glasgow: abertura ocular à dor = 2; sons incompreensíveis = 2; decorticação (flexão anormal) = 3. Total = 7, TCE grave (≤ 8).",
    "commentary": "8 (A): exigiria um ponto a mais, como retirada à dor (M4).\n\n6 (C): seria o caso com decerebração (M2).\n\n5 (D): não corresponde à pontuação descrita.\n\n4 (E): não corresponde à pontuação descrita.",
    "reference": "ATLS 10ª ed. / Teasdale G, Jennett B. Lancet 1974",
    "tags": [
      "trauma",
      "traumatismo cranioencefálico",
      "escala de coma de Glasgow"
    ]
  },
  {
    "id": "hnmd2026-31",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Qual das complicações abaixo está entre as mais graves e precoces após o bypass gástrico em Y de Roux laparoscópico, tendo a expertise do cirurgião uma influência significativa?",
    "options": [
      "(A) Estenose anastomótica da enteroanastomose distal.",
      "(B) Colelitíase associada à perda ponderal.",
      "(C) Úlcera marginal em anastomose gastrojejunal.",
      "(D) Fístula da anastomose proximal.",
      "(E) Obstrução por corpo estranho na alça alimentar."
    ],
    "correctAnswer": 3,
    "explanation": "A fístula (deiscência) da anastomose gastrojejunal (proximal) é uma das complicações precoces mais graves do bypass gástrico em Y de Roux, com sepse e alta mortalidade. Sua incidência depende muito da técnica e da curva de aprendizado do cirurgião. Taquicardia persistente é sinal precoce.",
    "commentary": "Estenose da enteroanastomose distal (A): é rara e geralmente não é a mais grave.\n\nColelitíase (B): complicação tardia, ligada à perda rápida de peso.\n\nÚlcera marginal (C): complicação mais tardia, ligada a tabagismo e AINE.\n\nObstrução por corpo estranho (E): rara e não precoce.",
    "reference": "Sabiston — Tratado de Cirurgia / Diretrizes da Sociedade Brasileira de Cirurgia Bariátrica e Metabólica",
    "tags": [
      "cirurgia bariátrica",
      "bypass gástrico em Y de Roux",
      "fístula anastomótica"
    ]
  },
  {
    "id": "hnmd2026-32",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "São exemplos de doenças de transmissão direta mediata, EXCETO:",
    "options": [
      "(A) sarampo, tuberculose pulmonar e hanseníase.",
      "(B) hepatite B, vírus da imunodeficiência humana e sarampo.",
      "(C) hepatite B, vírus da imunodeficiência humana e herpes genital.",
      "(D) vírus da imunodeficiência humana, herpes genital e esquistossomose mansônica.",
      "(E) doença de Chagas, cólera e esquistossomose mansônica."
    ],
    "correctAnswer": 4,
    "explanation": "Na transmissão direta, o agente passa do hospedeiro ao suscetível sem intermediários: de forma imediata (contato físico, como relação sexual) ou mediata (por gotículas e secreções em proximidade). Doença de Chagas (vetor), cólera (água e alimentos) e esquistossomose (caramujo e água) são de transmissão indireta, logo são a exceção.",
    "commentary": "Sarampo, tuberculose e hanseníase (A): transmitidos diretamente pelas vias respiratórias.\n\nHepatite B, HIV e sarampo (B): transmissão direta, sem vetor nem veículo ambiental.\n\nHepatite B, HIV e herpes genital (C): transmissão direta por contato com fluidos.\n\nHIV, herpes genital e esquistossomose (D): HIV e herpes são de transmissão direta; a esquistossomose é indireta, mas a única alternativa em que nenhuma das três doenças é de transmissão direta é a E.",
    "reference": "Rouquayrol & Gurgel — Epidemiologia & Saúde",
    "tags": [
      "epidemiologia",
      "cadeia de transmissão",
      "modos de transmissão"
    ]
  },
  {
    "id": "hnmd2026-33",
    "topography": "14",
    "topic": "Queimaduras",
    "module": "Cirurgia",
    "text": "Segundo a 'regra dos noves' aplicada na avaliação de queimaduras, qual é a estimativa da porcentagem da área de superfície corporal total (ASCT) correspondente à face anterior do tronco de uma criança?",
    "options": [
      "(A) 9",
      "(B) 14",
      "(C) 18",
      "(D) 27",
      "(E) 36"
    ],
    "correctAnswer": 2,
    "explanation": "Pela regra dos noves, o tronco anterior corresponde a 18% da superfície corporal, tanto no adulto quanto na criança. Na criança mudam a cabeça (18%) e os membros inferiores (14% cada).",
    "commentary": "9% (A): corresponde a cada membro superior ou à cabeça no adulto.\n\n14% (B): é cada membro inferior na criança.\n\n27% (D): não corresponde a nenhum segmento.\n\n36% (E): seria o tronco inteiro (anterior + posterior).",
    "reference": "ATLS 10ª ed. / Ministério da Saúde — Cartilha para tratamento de emergência das queimaduras",
    "tags": [
      "trauma",
      "queimaduras",
      "regra dos noves"
    ]
  },
  {
    "id": "hnmd2026-34",
    "topography": "14",
    "topic": "Insuficiência respiratória",
    "module": "Pediatria",
    "text": "Um paciente de 2 anos, foi internado na unidade de terapia intensiva (UTI) Pediátrica com quadro de pneumonia comunitária há 2 dias, em ventilação mecânica invasiva. Os parâmetros ventilatórios são: pressão inspiratória 16 cmH₂O (acima da PEEP) x PEEP 8 cmH₂O x FR 25 irpm x tempo inspiratório 0,7 x FiO₂ 100%, gerando volume corrente de 7,5 mL/kg. Colhida a gasometria arterial: pH 7,30, pO₂ 90, pCO₂ 45, bicarbonato 18 mEq/L, SatO₂ 90%. Qual parâmetro ventilatório pode ser alterado para melhorar a oxigenação do paciente?",
    "options": [
      "(A) Reduzir a frequência respiratória.",
      "(B) Aumentar o volume corrente.",
      "(C) Aumentar a PEEP.",
      "(D) Aumentar a pressão inspiratória.",
      "(E) Aumentar o tempo expiratório."
    ],
    "correctAnswer": 2,
    "explanation": "A oxigenação depende de FiO₂ e da pressão média de vias aéreas, cujo principal componente é a PEEP. Com FiO₂ de 100% e SatO₂ de 90%, a medida para melhorar a oxigenação é aumentar a PEEP, recrutando alvéolos colapsados. O volume corrente já é adequado (7,5 mL/kg).",
    "commentary": "Reduzir a frequência respiratória (A): diminui a ventilação e pioraria a acidose.\n\nAumentar o volume corrente (B): 7,5 mL/kg já é adequado; valores maiores aumentam o risco de lesão pulmonar.\n\nAumentar a pressão inspiratória (D): eleva o volume corrente e atua mais na ventilação (CO₂) que na oxigenação.\n\nAumentar o tempo expiratório (E): favorece a eliminação de CO₂, não a oxigenação.",
    "reference": "Pediatric Acute Lung Injury Consensus Conference (PALICC-2, 2023) / Diretrizes Brasileiras de Ventilação Mecânica",
    "tags": [
      "medicina intensiva pediátrica",
      "ventilação mecânica",
      "PEEP",
      "oxigenação"
    ]
  },
  {
    "id": "hnmd2026-35",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "São fatores que favorecem o aparecimento de doenças emergentes, EXCETO:",
    "options": [
      "(A) tecnologia de processamento de alimentos em massa, possibilitando a contaminação da carne.",
      "(B) sistemas de ar condicionado, pois microrganismos crescem em biofilmes formados nos reservatórios onde a água se acumula.",
      "(C) transporte, viagens, migração e urbanização.",
      "(D) hábitos e costumes culturais.",
      "(E) desflorestamento distante de áreas urbanas e outras condições que favorecem o desenvolvimento de vetores e de reservatórios secundários."
    ],
    "correctAnswer": 4,
    "explanation": "O desflorestamento favorece doenças emergentes justamente quando aproxima pessoas e animais domésticos de reservatórios e vetores silvestres, em áreas de expansão urbana e agrícola. A alternativa erra ao dizer \"distante de áreas urbanas\", pois sem interface com o ser humano não há emergência de doença.",
    "commentary": "Processamento de alimentos em massa (A): fator real; uma contaminação industrial atinge muitas pessoas.\n\nAr-condicionado (B): fator real; a Legionella cresce em biofilmes dos reservatórios.\n\nTransporte e urbanização (C): fatores reais de disseminação rápida.\n\nHábitos culturais (D): fator real (consumo de animais silvestres, práticas funerárias).",
    "reference": "Rouquayrol & Gurgel — Epidemiologia & Saúde / Morens DM, Fauci AS. Emerging infectious diseases. PLoS Pathog 2013",
    "tags": [
      "epidemiologia",
      "doenças emergentes"
    ]
  },
  {
    "id": "hnmd2026-36",
    "topography": "16",
    "topic": "Trauma abdominal",
    "module": "Cirurgia",
    "text": "Em relação à abordagem do trauma esplênico, assinale a alternativa correta.",
    "options": [
      "(A) A presença de líquido livre ao Focused Assessment with Sonography for Trauma (FAST) em paciente estável indica, necessariamente, laparotomia.",
      "(B) O baço raramente está envolvido nos traumas penetrantes.",
      "(C) A esplenectomia é a primeira escolha para todas as lesões esplênicas.",
      "(D) Pacientes instáveis com lesão esplênica devem ser levados imediatamente ao centro cirúrgico.",
      "(E) No trauma esplênico é essencial classificar o grau com tomografia antes de definir a conduta."
    ],
    "correctAnswer": 3,
    "explanation": "No trauma esplênico, a estabilidade hemodinâmica define a conduta. Pacientes instáveis com sangramento intra-abdominal devem ir direto ao centro cirúrgico para laparotomia; estáveis podem ser tratados de forma não operatória, com tomografia e, se necessário, angioembolização.",
    "commentary": "FAST positivo em estável indica laparotomia (A): no estável, o FAST positivo leva à tomografia e possível tratamento não operatório.\n\nBaço raramente lesado no trauma penetrante (B): pode ser lesado em ferimentos toracoabdominais e de flanco esquerdo; a afirmativa não procede.\n\nEsplenectomia para todos (C): a preservação esplênica é preferida sempre que possível.\n\nTC obrigatória antes da conduta (E): em instáveis, a tomografia atrasa o tratamento e não deve ser feita.",
    "reference": "WSES Guidelines for splenic trauma (2017) / ATLS 10ª ed.",
    "tags": [
      "trauma",
      "trauma abdominal",
      "trauma esplênico"
    ]
  },
  {
    "id": "hnmd2026-37",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Em relação aos estudos de caso controle, os principais vieses são:",
    "options": [
      "(A) seleção e verificação.",
      "(B) seleção e confusão.",
      "(C) verificação e confusão.",
      "(D) seleção, verificação e confusão.",
      "(E) seleção e memória."
    ],
    "correctAnswer": 4,
    "explanation": "Nos estudos caso-controle, os vieses mais característicos são o de seleção (escolha de casos e controles não comparáveis) e o de memória (casos lembram exposições passadas com mais detalhe que controles), pois a exposição é investigada retrospectivamente.",
    "commentary": "Seleção e verificação (A): o viés de verificação é mais característico de estudos de acurácia diagnóstica.\n\nSeleção e confusão (B): confusão pode ocorrer em qualquer estudo observacional, não é a marca do caso-controle.\n\nVerificação e confusão (C): omite os dois vieses característicos.\n\nSeleção, verificação e confusão (D): omite o viés de memória, o mais típico.",
    "reference": "Medronho — Epidemiologia / Gordis — Epidemiologia",
    "tags": [
      "epidemiologia",
      "estudo caso-controle",
      "vieses"
    ]
  },
  {
    "id": "hnmd2026-38",
    "topography": "3.1",
    "topic": "Hemorragia digestiva baixa",
    "module": "Cirurgia",
    "text": "Qual é a causa mais comum de hemorragia gastrointestinal baixa em adultos?",
    "options": [
      "(A) Doença diverticular.",
      "(B) Angiodisplasia.",
      "(C) Neoplasias.",
      "(D) Hemorroidas.",
      "(E) Colite isquêmica."
    ],
    "correctAnswer": 0,
    "explanation": "A doença diverticular é a causa mais comum de hemorragia digestiva baixa em adultos (cerca de 30–40% dos casos), geralmente com sangramento volumoso e indolor, que cessa espontaneamente na maioria das vezes.",
    "commentary": "Angiodisplasia (B): causa importante em idosos, mas menos frequente que a diverticular.\n\nNeoplasias (C): costumam causar sangramento crônico e oculto.\n\nHemorroidas (D): causa comum de sangramento leve, mas não da hemorragia digestiva baixa significativa.\n\nColite isquêmica (E): causa frequente em idosos, mas menos que a diverticular.",
    "reference": "ACG Clinical Guideline: Management of Patients With Acute Lower Gastrointestinal Bleeding (2023)",
    "tags": [
      "coloproctologia",
      "hemorragia digestiva baixa",
      "doença diverticular"
    ]
  },
  {
    "id": "hnmd2026-39",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Sobre o diabetes mellitus, assinale a alternativa correta.",
    "options": [
      "(A) Glicemia aleatória maior ou igual a 200 mg/dl confirma o diagnóstico de diabetes mellitus em assintomáticos.",
      "(B) Glicemia maior que 240mg/dl, uma hora após 75g de glicose oral confirma o diagnóstico de diabetes mellitus tipo 2.",
      "(C) Teste de tolerância oral com 75 g de glicose e com glicemia maior ou igual a 200mg/dl em uma ocasião, em assintomáticos, confirma diagnóstico de diabete mellitus tipo 2.",
      "(D) Hemoglobina glicada maior ou igual a 6%, em assintomático, confirma o diagnóstico de diabetes mellitus tipo 2.",
      "(E) Glicemia de jejum maior ou igual a 126 mg/dl, obtida em duas aferições em dias distintos, confirma o diagnóstico de diabetes mellitus tipo 2."
    ],
    "correctAnswer": 4,
    "explanation": "Em assintomáticos, o diagnóstico de diabetes exige dois exames alterados (o mesmo repetido ou dois diferentes): glicemia de jejum ≥ 126 mg/dL, HbA1c ≥ 6,5%, glicemia de 2 horas no TOTG ≥ 200 mg/dL ou glicemia de 1 hora no TOTG ≥ 209 mg/dL. Glicemia de jejum ≥ 126 em duas ocasiões confirma o diagnóstico.",
    "commentary": "Glicemia aleatória ≥ 200 em assintomático (A): só faz o diagnóstico na presença de sintomas clássicos.\n\nGlicemia de 1 hora > 240 (B): o ponto de corte da SBD para 1 hora é ≥ 209 mg/dL, e precisa de confirmação.\n\nTOTG ≥ 200 em uma ocasião em assintomático (C): exige confirmação com segundo exame.\n\nHbA1c ≥ 6% (D): o corte é 6,5%; entre 5,7 e 6,4% é pré-diabetes.",
    "reference": "Diretriz da Sociedade Brasileira de Diabetes — Diagnóstico de diabetes (2024)",
    "tags": [
      "endocrinologia",
      "diabetes mellitus",
      "diagnóstico"
    ]
  },
  {
    "id": "hnmd2026-40",
    "topography": "6.1",
    "topic": "Artrite reumatoide",
    "module": "Clínica Médica",
    "text": "O metotrexato é um dos fármacos para tratamento da artrite reumatoide. Os efeitos adversos mais frequentemente observados são anemia, neutropenia, náuseas e vômitos, mucosite e elevação de enzimas hepáticas. A fim de minimizar efeitos adversos, sugere-se associação do metotrexato com:",
    "options": [
      "(A) ácido fólico.",
      "(B) vitamina C.",
      "(C) carbonato de cálcio.",
      "(D) vitamina D.",
      "(E) magnésio."
    ],
    "correctAnswer": 0,
    "explanation": "O metotrexato inibe a di-hidrofolato redutase. A suplementação de ácido fólico (pelo menos 5 mg por semana, fora do dia do metotrexato) reduz mucosite, sintomas gastrointestinais, elevação de transaminases e citopenias, sem comprometer a eficácia na artrite reumatoide.",
    "commentary": "Vitamina C (B): não reduz a toxicidade do metotrexato.\n\nCarbonato de cálcio (C): usado na prevenção da osteoporose por corticoide, não para o metotrexato.\n\nVitamina D (D): mesma situação; não age sobre a toxicidade do metotrexato.\n\nMagnésio (E): sem papel nessa associação.",
    "reference": "Recomendações da Sociedade Brasileira de Reumatologia para o tratamento da artrite reumatoide (2017/2020) / PCDT Artrite Reumatoide — Ministério da Saúde",
    "tags": [
      "reumatologia",
      "artrite reumatoide",
      "metotrexato",
      "ácido fólico"
    ]
  },
  {
    "id": "hnmd2026-41",
    "topography": "5.2",
    "topic": "Diabetes gestacional",
    "module": "Ginecologia e Obstetrícia",
    "text": "Sobre o teste oral de tolerância à glicose (TOTG) de 75g na gestação, é correto afirmar que:",
    "options": [
      "(A) deve ser realizado apenas em gestantes com fatores de risco.",
      "(B) deve ser feito no primeiro trimestre em todas as gestantes.",
      "(C) o diagnóstico de diabetes gestacional exige alteração em duas glicemias.",
      "(D) não é recomendado para rastreio de diabetes gestacional.",
      "(E) o teste é feito entre 24 e 28 semanas, com diagnóstico se apenas uma glicemia estiver alterada."
    ],
    "correctAnswer": 4,
    "explanation": "O TOTG com 75 g é feito entre 24 e 28 semanas em todas as gestantes sem diagnóstico prévio, com glicemias em jejum, 1 hora e 2 horas. Basta um valor alterado (jejum ≥ 92, 1 h ≥ 180 ou 2 h ≥ 153 mg/dL) para diagnosticar diabetes gestacional.",
    "commentary": "Apenas com fatores de risco (A): o rastreio é universal.\n\nNo primeiro trimestre em todas (B): no primeiro trimestre faz-se a glicemia de jejum; o TOTG é de 24 a 28 semanas.\n\nDuas glicemias alteradas (C): pelo critério IADPSG/OMS adotado no Brasil, um valor alterado basta.\n\nNão recomendado (D): é o exame de escolha para diagnóstico de DMG.",
    "reference": "Febrasgo/OPAS/MS/SBD — Rastreamento e diagnóstico de diabetes mellitus gestacional no Brasil (2017)",
    "tags": [
      "obstetrícia",
      "diabetes mellitus gestacional",
      "TOTG"
    ]
  },
  {
    "id": "hnmd2026-42",
    "topography": "3.1",
    "topic": "Úlcera péptica",
    "module": "Cirurgia",
    "text": "De acordo com a classificação de Johnson para úlceras gástricas, qual tipo é mais frequentemente associado ao uso de anti-inflamatórios não esteroidais (AINES)?",
    "options": [
      "(A) I",
      "(B) II",
      "(C) III",
      "(D) IV",
      "(E) V"
    ],
    "correctAnswer": 4,
    "explanation": "Classificação de Johnson das úlceras gástricas: I — pequena curvatura (incisura), sem hipersecreção ácida; II — gástrica associada a duodenal; III — pré-pilórica; IV — alta na pequena curvatura, próxima à junção esofagogástrica; V — em qualquer local, induzida por AINE ou AAS.",
    "commentary": "Tipo I (A): pequena curvatura, sem hipersecreção; a mais comum no geral.\n\nTipo II (B): gástrica e duodenal associadas, com hipersecreção.\n\nTipo III (C): pré-pilórica, com hipersecreção.\n\nTipo IV (D): justacárdica, sem hipersecreção.",
    "reference": "Sabiston — Tratado de Cirurgia / Schwartz — Princípios de Cirurgia",
    "tags": [
      "cirurgia geral",
      "úlcera péptica",
      "classificação de Johnson",
      "AINE"
    ]
  },
  {
    "id": "hnmd2026-43",
    "topography": "2.1",
    "topic": "Pneumonia comunitária",
    "module": "Clínica Médica",
    "text": "Um homem de 84 anos marca uma consulta, pois está com uma tosse há 5 dias que não melhora com o xarope que está tomando em casa. A tosse, antes seca, começa a progredir com expectoração amarelada associada a picos febris recorrentes durante o dia. Na ausculta pulmonar, percebe-se estertores crepitantes em base esquerda. Qual é o provável diagnóstico do paciente?",
    "options": [
      "(A) Tromboembolismo pulmonar.",
      "(B) Pneumonia.",
      "(C) Infarto agudo do miocárdio.",
      "(D) Dissecção de aorta.",
      "(E) Sinusite."
    ],
    "correctAnswer": 1,
    "explanation": "Tosse que evolui de seca para produtiva com expectoração amarelada, febre e estertores crepitantes localizados em base esquerda: pneumonia adquirida na comunidade. Em idoso de 84 anos, a idade já pontua no CURB-65, e deve-se avaliar gravidade e local de tratamento.",
    "commentary": "Tromboembolismo pulmonar (A): dispneia súbita, sem expectoração purulenta e febre persistente.\n\nInfarto agudo do miocárdio (C): dor torácica e alterações eletrocardiográficas, não tosse produtiva com febre.\n\nDissecção de aorta (D): dor torácica súbita e intensa, irradiada para o dorso.\n\nSinusite (E): não explica os estertores crepitantes localizados.",
    "reference": "Diretrizes brasileiras para pneumonia adquirida na comunidade em adultos imunocompetentes (SBPT) / ATS/IDSA CAP Guideline (2019)",
    "tags": [
      "pneumologia",
      "pneumonia adquirida na comunidade",
      "geriatria"
    ]
  },
  {
    "id": "hnmd2026-44",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma pessoa de 17 anos é avaliada por amenorreia primária. Apresenta desenvolvimento mamário normal, pelos pubianos presentes e ausência de vagina ao exame físico. Ultrassonografia pélvica revela ausência de útero. Qual é o diagnóstico mais provável?",
    "options": [
      "(A) Síndrome de Kallmann.",
      "(B) Hiperplasia adrenal congênita.",
      "(C) Síndrome de Mayer-Rokitansky-Küster-Hauser.",
      "(D) Síndrome de Morris.",
      "(E) Disgenesia gonadal."
    ],
    "correctAnswer": 2,
    "explanation": "Amenorreia primária com mamas e pelos pubianos normais, ausência de vagina e de útero: agenesia mülleriana (síndrome de Mayer-Rokitansky-Küster-Hauser), com cariótipo 46,XX e ovários funcionantes.\n\nO principal diferencial é a insensibilidade completa aos androgênios, que tem pelos escassos.",
    "commentary": "Síndrome de Kallmann (A): hipogonadismo hipogonadotrófico, sem desenvolvimento mamário, com útero presente.\n\nHiperplasia adrenal congênita (B): virilização, com útero presente na mulher 46,XX.\n\nSíndrome de Morris (D): insensibilidade completa aos androgênios; tem mamas, mas os pelos pubianos são escassos ou ausentes (46,XY).\n\nDisgenesia gonadal (E): ausência de desenvolvimento puberal, com útero presente.",
    "reference": "Febrasgo — Tratado de Ginecologia / ACOG Committee Opinion 728: Müllerian Agenesis",
    "tags": [
      "ginecologia",
      "amenorreia primária",
      "síndrome de Mayer-Rokitansky-Küster-Hauser"
    ]
  },
  {
    "id": "hnmd2026-45",
    "topography": "5.1",
    "topic": "Doença inflamatória pélvica",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma mulher de 27 anos, sexualmente ativa, relata dor abdominal inferior há 3 dias, febre e corrimento vaginal purulento. Ao exame, paciente encontra-se estável hemodinamicamente, sendo observado dor à palpação em hipogástrio, secreção endocervical purulenta e dor à mobilização do colo uterino. Qual é a conduta inicial mais apropriada?",
    "options": [
      "(A) Solicitar laparoscopia diagnóstica.",
      "(B) Iniciar antibioticoterapia empírica ambulatorial.",
      "(C) Aguardar cultura vaginal antes de iniciar antibiótico.",
      "(D) Internar para antibioticoterapia venosa e avaliação cirúrgica.",
      "(E) Solicitar ultrassonografia transvaginal com doppler."
    ],
    "correctAnswer": 1,
    "explanation": "Dor abdominal inferior, febre, secreção endocervical purulenta e dor à mobilização do colo em mulher sexualmente ativa: doença inflamatória pélvica. Paciente estável, sem peritonite, abscesso ou outro critério de internação, deve iniciar antibiótico empírico ambulatorial (ceftriaxona IM + doxiciclina + metronidazol por 14 dias), com reavaliação em 72 horas.",
    "commentary": "Laparoscopia diagnóstica (A): reservada a dúvida diagnóstica ou falha do tratamento.\n\nAguardar cultura (C): o antibiótico deve começar sem demora, pelo risco de sequelas.\n\nInternar (D): não há critério de internação (gravidade, abscesso, gestação, intolerância à via oral, falha ambulatorial).\n\nUltrassonografia com doppler antes (E): é útil se houver suspeita de abscesso, mas não deve atrasar o tratamento.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022) / CDC STI Treatment Guidelines (2021)",
    "tags": [
      "ginecologia",
      "doença inflamatória pélvica",
      "IST"
    ]
  },
  {
    "id": "hnmd2026-46",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "Um lactente de 2 meses, sem internações prévias, apresenta quadro, há 4 dias, de coriza hialina e tosse. É levado à Emergência por apresentar piora da tosse e cansaço. A mãe nega febre e refere que o irmão mais velho está com resfriado. Ao exame físico, apresenta-se em regular estado geral, hidratado, corado, afebril, taquidispneico, com frequência respiratória de 67 irpm e uso de musculatura acessória. Apresenta roncos e sibilos difusos à ausculta pulmonar. O restante do exame físico é normal. Radiografia de tórax com sinais de hiperinsuflação, sem imagem de condensação e/ou atelectasia. Qual é o agente etiológico do quadro acima?",
    "options": [
      "(A) Bordetella pertussis.",
      "(B) Chlamydia trachomatis.",
      "(C) Mycoplasma pneumoniae.",
      "(D) Vírus sincicial respiratório.",
      "(E) Streptococcus pneumoniae."
    ],
    "correctAnswer": 3,
    "explanation": "Lactente de 2 meses com pródromo de coriza, contato com irmão resfriado, afebril, taquidispneico, com sibilos difusos e radiografia com hiperinsuflação: bronquiolite viral aguda, cujo principal agente é o vírus sincicial respiratório.",
    "commentary": "Bordetella pertussis (A): tosse paroxística com guincho, cianose ou apneia, e leucocitose com linfocitose; sibilância difusa não é típica.\n\nChlamydia trachomatis (B): pneumonia afebril com tosse em staccato e infiltrado intersticial, sem sibilos e hiperinsuflação como achados principais.\n\nMycoplasma pneumoniae (C): típico de escolares.\n\nStreptococcus pneumoniae (E): febre e consolidação na radiografia.",
    "reference": "SBP — Diretrizes para o manejo da infecção causada pelo vírus sincicial respiratório (2017) / AAP Bronchiolitis Guideline (2014)",
    "tags": [
      "pneumologia pediátrica",
      "bronquiolite viral aguda",
      "vírus sincicial respiratório"
    ]
  },
  {
    "id": "hnmd2026-47",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "O tema referente aos Determinantes Sociais da Saúde (DSS) impõe-se como pauta importante na contemporaneidade a partir da relação estabelecida entre a saúde e as condições sociais em que as pessoas vivem. Acerca disso, assinale a assertiva INCORRETA.",
    "options": [
      "(A) No Brasil, a Comissão Nacional sobre os Determinantes Sociais da Saúde (CNDSS) compreende os determinantes como fatores sociais, econômicos, culturais, étnicos/raciais, psicológicos e comportamentais que influenciam a ocorrência de problemas de saúde e seus fatores de risco na população.",
      "(B) O relatório Lalonde, construído no Canadá em 1974 foi o primeiro relatório a reconhecer a mudança no paradigma biomédico de seu Sistema Nacional de Saúde trazendo novas perspectivas de enfrentamento do processo saúde-doença. A estratégia criada por Lalonde gerou uma significativa sinergia entre os determinantes e a saúde das pessoas, o que embasou a estratégia \"Saúde para Todos no Ano 2000\".",
      "(C) Em 1978 foi realizada a reunião de Alma-Ata, que estabeleceu a doutrina da atenção primária, nela os DSS foram incluídos como um dos pilares básicos nesse nível de atenção.",
      "(D) Em razão de toda conscientização sobre os DSS, atualmente se observa a materialização dos DSS nas políticas de saúde, nos modelos de desenvolvimento e mesmo na concretude da vida das pessoas.",
      "(E) Em 2005 foi criada a Comissão sobre os Determinantes Sociais da Saúde pela Organização Mundial de Saúde (OMS)."
    ],
    "correctAnswer": 3,
    "explanation": "A afirmativa incorreta é a D: apesar do reconhecimento dos determinantes sociais, sua incorporação efetiva nas políticas, nos modelos de desenvolvimento e na vida das pessoas ainda é limitada; as iniquidades em saúde persistem.",
    "commentary": "Conceito da CNDSS (A): correto; é a definição adotada pela comissão brasileira.\n\nRelatório Lalonde (B): correto; de 1974, propôs o campo da saúde com biologia, ambiente, estilo de vida e organização dos serviços.\n\nAlma-Ata (C): correta; a conferência de 1978 vinculou a atenção primária às condições de vida.\n\nComissão da OMS em 2005 (E): correta; a Comissão sobre Determinantes Sociais da Saúde foi criada pela OMS em 2005.",
    "reference": "Buss PM, Pellegrini Filho A. A saúde e seus determinantes sociais. Physis 2007 / CNDSS — As causas sociais das iniquidades em saúde no Brasil (2008)",
    "tags": [
      "saúde coletiva",
      "determinantes sociais da saúde",
      "promoção da saúde"
    ]
  },
  {
    "id": "hnmd2026-48",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "Sobre o coeficiente de mortalidade na infância, assinale a assertiva correta sobre o tema.",
    "options": [
      "(A) É medido a partir do número de óbitos de menores de 12 anos de idade dividido por 1.000 nascidos vivos na população residente em determinado espaço geográfico e ano.",
      "(B) O uso desse coeficiente tem por objetivos estimar a probabilidade que os nascidos vivos têm de morrer nos primeiros 2 anos de vida e avaliar, de maneira indireta, o desenvolvimento e a infraestrutura ambiental que potencializam a ocorrência de doenças ou agravos que podem causar a morte nesse grupo etário, e ainda, a qualidade e o acesso aos recursos disponíveis para a atenção materno-infantil.",
      "(C) Consta no quarto Objetivo do Milênio do UNICEF, que define redução de dois terços do coeficiente mundial entre 1990 e 2015.",
      "(D) As principais causas de morte estão associadas a uma combinação de fatores relacionados a condições de vida e de atenção à saúde, além de fatores socioeconômicos e ambientais. São mais importantes as doenças infecciosas e parasitárias e a desnutrição. Os acidentes, principalmente no ambiente doméstico, como quedas, intoxicações e queimaduras não se mostram tão determinantes ainda.",
      "(E) Dentre as limitações para o uso desse indicador, destaca-se a subnumeração de óbitos e de nascidos vivos para o cálculo direto do coeficiente, porém não demostra impacto nas principais regiões do país ou nos estados."
    ],
    "correctAnswer": 2,
    "explanation": "A banca considerou correta a referência ao quarto Objetivo de Desenvolvimento do Milênio: reduzir em dois terços a mortalidade na infância (menores de 5 anos) entre 1990 e 2015. (Os ODM foram estabelecidos pela ONU, e o UNICEF acompanha esse indicador.)",
    "commentary": "Menores de 12 anos (A): a mortalidade na infância considera óbitos de menores de 5 anos por 1.000 nascidos vivos.\n\nPrimeiros 2 anos (B): o indicador estima a probabilidade de morrer antes dos 5 anos.\n\nAcidentes pouco determinantes (D): as causas externas, como acidentes domésticos, são relevantes nessa faixa etária.\n\nSubnumeração sem impacto regional (E): a subnumeração de óbitos e nascidos vivos afeta sobretudo as regiões Norte e Nordeste.",
    "reference": "RIPSA — Indicadores Básicos para a Saúde no Brasil (2008) / ONU — Objetivos de Desenvolvimento do Milênio",
    "tags": [
      "epidemiologia",
      "indicadores de saúde",
      "mortalidade na infância"
    ]
  },
  {
    "id": "hnmd2026-49",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Em pacientes com trauma penetrante de pescoço, na presença de sinais de gravidade de lesão arterial ou instabilidade hemodinâmica, o tratamento inicial adequado consiste em:",
    "options": [
      "(A) realizar apenas angiotomografia computadorizada do pescoço para avaliar necessidade de cirurgia.",
      "(B) endoscopia digestiva alta e broncoscopia para avaliação de lesão traqueoesofágica.",
      "(C) observação rigorosa e avaliação seriada com exame físico e exames laboratoriais.",
      "(D) assegurar via aérea, aplicar pressão direta e realizar cirurgia exploradora do pescoço.",
      "(E) encaminhar para embolização angiográfica e reavaliação em 24 horas."
    ],
    "correctAnswer": 3,
    "explanation": "No trauma penetrante cervical com sinais graves (hard signs: sangramento ativo, hematoma expansivo, frêmito ou sopro, déficit de pulso, choque, enfisema extenso, borbulhamento) ou instabilidade hemodinâmica, a conduta é garantir a via aérea, comprimir diretamente o sangramento e levar à exploração cirúrgica imediata, independentemente da zona.",
    "commentary": "Apenas angiotomografia (A): é usada em pacientes estáveis, sem sinais graves.\n\nEDA e broncoscopia (B): investigam lesões aerodigestivas em estáveis, não substituem a cirurgia na instabilidade.\n\nObservação seriada (C): só para pacientes sem sinais de lesão.\n\nEmbolização (E): pode ser útil em estáveis com lesões de difícil acesso, não na instabilidade.",
    "reference": "ATLS 10ª ed. / WTA Algorithm: Penetrating neck trauma (2013)",
    "tags": [
      "trauma",
      "trauma cervical",
      "trauma penetrante"
    ]
  },
  {
    "id": "hnmd2026-50",
    "topography": "5.2",
    "topic": "Placenta prévia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma gestante de 34 semanas, G2P1, chega à emergência com sangramento vaginal indolor, em moderada quantidade, sem sinais de trabalho de parto. Ao exame físico, o colo está fechado e íntegro. Qual a principal hipótese diagnóstica e conduta inicial?",
    "options": [
      "(A) Descolamento prematuro de placenta; realizar toque vaginal.",
      "(B) Placenta prévia; evitar toque e solicitar ultrassonografia.",
      "(C) Rutura uterina; preparar para cesariana imediata.",
      "(D) Parto prematuro iminente; prescrever betabloqueador.",
      "(E) Placenta acreta; solicitar ressonância magnética de pelve."
    ],
    "correctAnswer": 1,
    "explanation": "Sangramento vaginal indolor, vermelho vivo, no terceiro trimestre, sem trabalho de parto: placenta prévia até prova em contrário. A conduta inicial é evitar o toque vaginal (pode desencadear hemorragia grave) e confirmar a localização da placenta por ultrassonografia.",
    "commentary": "DPP com toque vaginal (A): o descolamento cursa com dor e hipertonia; o toque é proibido até excluir placenta prévia.\n\nRotura uterina (C): dor intensa, sofrimento fetal e perda da apresentação, geralmente em trabalho de parto ou com cicatriz uterina.\n\nParto prematuro com betabloqueador (D): não há contrações, e betabloqueador não é tocolítico.\n\nPlacenta acreta com ressonância (E): a acreta geralmente não sangra antes do parto; a ressonância complementa a investigação, não é a conduta inicial.",
    "reference": "Febrasgo — Hemorragias da segunda metade da gestação / RCOG Green-top Guideline No. 27a: Placenta Praevia and Placenta Accreta (2018)",
    "tags": [
      "obstetrícia",
      "hemorragia do terceiro trimestre",
      "placenta prévia"
    ]
  }
];
