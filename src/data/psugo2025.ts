import { Question } from '../types';

// PSU-GO 2025 — Processo Seletivo Unificado de Goiás (residência médica). 100 questões, 4 alternativas.
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
export const PSUGO_2025_QUESTIONS: Question[] = [
  {
    "id": "psugo2025-1",
    "topography": "11",
    "topic": "Diarreia aguda",
    "module": "Pediatria",
    "text": "O Ministério da Saúde define diarreia aguda como uma síndrome na qual ocorre três ou mais episódios diários de evacuações com fezes diarreicas e que apresenta evolução autolimitada com duração máxima de 14 dias. No manejo da diarreia aguda em crianças, sabe-se que:",
    "options": [
      "(A) as variáveis para avaliação do estado de hidratação do paciente que têm maior relação de sensibilidade e especificidade são pulso (fraco ou débil), lágrimas (ausentes) e boca/ língua (seca ou muito seca).",
      "(B) se a criança apresentar temperatura de 39 °C ou mais, além do quadro diarreico, deve-se investigar outras possíveis causas como pneumonia, infecção urinária, dengue.",
      "(C) no PLANO A, é recomendada a administração precoce do antiemético ondansetrona, mantida por pelo menos dois dias, para que a criança mantenha a alimentação habitual e aceite a solução de sais de reidratação oral.",
      "(D) para crianças de 3 meses a 10 anos, com sangue nas fezes, a antibioticoterapia é contra indicada, independente do estado geral, desde que não apresente imunodeficiência."
    ],
    "correctAnswer": 1,
    "explanation": "Na diarreia aguda, febre alta (≥ 39 °C) não é típica de gastroenterite simples: o manual do Ministério da Saúde orienta procurar outros focos infecciosos que podem cursar com diarreia, como pneumonia, infecção urinária, otite ou dengue.",
    "commentary": "Sinais de hidratação (A): os sinais com melhor desempenho para estimar desidratação são o estado geral (irritado ou letárgico), olhos fundos, sede e sinal da prega; pulso, lágrimas e boca entram na avaliação, mas não são os mais acurados.\n\nOndansetrona no Plano A (C): o Plano A é domiciliar, para criança sem desidratação; antiemético não é rotina e, quando usado, é dose pontual na unidade (Plano B) para permitir a terapia de reidratação oral.\n\nDisenteria (D): sangue nas fezes indica antibiótico (ciprofloxacino, pensando em Shigella), não contraindica.",
    "reference": "Ministério da Saúde. Manejo do paciente com diarreia (cartaz e manual), 2023; SBP — Diarreia aguda: diagnóstico e tratamento",
    "tags": [
      "diarreia aguda",
      "desidratação",
      "pediatria"
    ]
  },
  {
    "id": "psugo2025-2",
    "topography": "11",
    "topic": "Maus-tratos infantis",
    "module": "Pediatria",
    "text": "Segundo o documento \"Panorama da violência letal e sexual contra crianças e adolescentes no Brasil (2021-2023), 2ª edição, 2024\", as mortes violentas contra crianças de até 9 anos cresceram no país: foram 520 vitimas de violência letal nesses três anos. O aumento foi mais sensível entre aqueles de até 4 anos, o que acende um alerta sobre os riscos a que estão submetidas as crianças na fase inicial de vida. Considerando o contexto apresentado, na abordagem de suspeita de violência contra crianças, deve ser observado que:",
    "options": [
      "(A) as fraturas espiraladas em diáfises em úmero e fêmur, em crianças que ainda não andam, decorrentes de torção e rotação forçada da extremidade sugerem maus-tratos, mesmo se isoladas.",
      "(B) o mais importante diagnóstico diferencial de fraturas na infância deve ser realizado com a osteogênese imperfeita, cuja apresentação típica inclui fraturas de costela e fraturas múltiplas em vários estágios de cura.",
      "(C) a combinação de hemorragia retiniana e subdural crônica indicam o diagnóstico provável de doença hemorrágica, portanto, uma vez que os cuidadores neguem história de trauma, a criança deve ser encaminhada para avaliação do hematologista.",
      "(D) a investigação e a identificação do(a) agressor(a) são processos demorados, portanto a notificação deve ser postergada aguardando evidências conclusivas para evitar falsas denúncias e a possibilidade de revitimização."
    ],
    "correctAnswer": 0,
    "explanation": "Fratura espiral de diáfise de úmero ou fêmur exige torção vigorosa do membro. Em criança que ainda não anda, esse mecanismo dificilmente é acidental, por isso a lesão — mesmo isolada — deve levantar suspeita de maus-tratos.",
    "commentary": "Osteogênese imperfeita (B): é diagnóstico diferencial, mas fraturas de costela (sobretudo posteriores) e fraturas múltiplas em fases diferentes de consolidação são justamente os achados mais específicos de violência física.\n\nHemorragia retiniana + hematoma subdural (C): é a combinação típica do traumatismo craniano abusivo (bebê sacudido); coagulopatia se exclui, mas a suspeita de violência é a prioridade.\n\nNotificação (D): é compulsória diante da simples suspeita; não se espera confirmação nem identificação do agressor.",
    "reference": "SBP — Manual de atendimento às crianças e adolescentes vítimas de violência, 2ª ed., 2018; ECA (Lei 8.069/1990), art. 13",
    "tags": [
      "maus-tratos",
      "violência infantil",
      "fratura",
      "notificação compulsória"
    ]
  },
  {
    "id": "psugo2025-3",
    "topography": "14",
    "topic": "Anafilaxia",
    "module": "Pediatria",
    "text": "O médico, na unidade básica de urgência, atende a uma criança de 9 anos com relato de ter iniciado vômitos e manchas no corpo cerca de 30 minutos após a participação em uma festa de aniversário na escola. A professora não sabe informar detalhes. Ao exame, observa-se: REG, dispneia leve, corado, hidratada, afebril, acianótica; ACV: RCR 2T. FC: 120; PA: 80/50 mmHg, presença de sibilos difusos; placas urticariformes generalizadas. Sat de oxigênio: 94%.\n\nA prescrição imediata e essencial deve ser:",
    "options": [
      "(A) anti-histamínico injetável, preferencialmente por via intravenosa.",
      "(B) salbutamol inalatório com uso de espaçador e máscara.",
      "(C) adrenalina aplicada por via intramuscular.",
      "(D) corticoide, preferencialmente metilprednisolona, por via intravenosa."
    ],
    "correctAnswer": 2,
    "explanation": "Vômitos, urticária generalizada, sibilância e hipotensão (PA 80/50 mmHg aos 9 anos) minutos após festa com alimentos: anafilaxia com comprometimento cardiovascular. O tratamento de primeira linha, imediato, é adrenalina intramuscular (0,01 mg/kg da solução 1 mg/mL, máximo 0,5 mg, na face anterolateral da coxa), que pode ser repetida a cada 5–15 minutos.",
    "commentary": "Anti-histamínico (A): alivia prurido e urticária, mas não reverte hipotensão nem broncoespasmo; é adjuvante.\n\nSalbutamol (B): pode ser associado para broncoespasmo persistente, nunca no lugar da adrenalina.\n\nCorticoide (D): tem início lento e papel incerto na prevenção de reação bifásica; também é adjuvante.",
    "reference": "ASBAI — Guia para o manejo da anafilaxia, 2022; World Allergy Organization Anaphylaxis Guidance 2020",
    "tags": [
      "anafilaxia",
      "adrenalina",
      "emergência pediátrica"
    ]
  },
  {
    "id": "psugo2025-4",
    "topography": "14",
    "topic": "Emergências pediátricas",
    "module": "Pediatria",
    "text": "O risco de aspiração de corpo estranho é maior em crianças entre 1 e 3 anos de idade, quando houver suspeita de aspiração de corpo estranho, deve se observar que:",
    "options": [
      "(A) a anamnese essencial, uma vez que é improvável a ocorrência de aspiração de corpo estranho na ausência de relato de engasgo/sufocação, sem relatos confiáveis, os exames de imagem são desnecessários, pois acrescentam mais riscos que beneficios aos pacientes.",
      "(B) para casos de dispneia súbita, devem ser realizadas radiografias simples do tórax com vistas posteroanterior e lateral (ou decúbito), sendo suficientes para excluir o diagnóstico de aspiração de corpo estranho quando não apresentarem alterações.",
      "(C) se houver estridor súbito, deve ser realizada radiografias do pescoço póstero-anterior e lateral; mesmo que o corpo estranho seja radiolúcido, as radiografias podem sugerir o diagnóstico se mostrarem densidade subglótica.",
      "(D) após relato de suspeita de engasgo/sufocação, com exame fisico inalterado, o paciente deve ser reavaliado após um periodo de 24 horas. se permanecer assintomático nesse período, nenhum exame é necessário."
    ],
    "correctAnswer": 2,
    "explanation": "No estridor de início súbito, a radiografia cervical em PA e perfil é útil: mesmo quando o corpo estranho é radiotransparente, uma densidade subglótica ou edema podem sugerir o diagnóstico. A conduta definitiva diante de suspeita consistente é a broncoscopia.",
    "commentary": "Anamnese sem engasgo (A): a ausência de relato de engasgo não afasta aspiração (muitos episódios não são presenciados), e exames de imagem fazem parte da investigação.\n\nRadiografia de tórax normal (B): a maioria dos corpos estranhos é radiotransparente e a radiografia pode ser normal; ela não exclui o diagnóstico.\n\nObservação por 24 h (D): história de engasgo é o dado mais sensível; mesmo com exame normal, a suspeita deve ser investigada (inclusive com broncoscopia), não apenas observada.",
    "reference": "SBP — Aspiração de corpo estranho na infância; Nelson Textbook of Pediatrics, 21ª ed.",
    "tags": [
      "corpo estranho",
      "via aérea",
      "broncoscopia",
      "estridor"
    ]
  },
  {
    "id": "psugo2025-5",
    "topography": "11",
    "module": "Pediatria",
    "text": "S. J., sexo masculino, 14 anos de idade, veio para consulta apresentando aumento bilateral do volume das mamas, com 3 cm de diâmetro. Relata que notou esta alteração desde os 13 anos de idade. Nega uso prolongado de medicamentos. Está preocupado com a persistência desta alteração, sentindo-se envergonhado ao retirar a blusa na frente dos colegas que fazem brincadeiras desagradáveis. Apresenta IMC entre Z-escore +2 e +3. De acordo com o relato, o diagnóstico e a conduta recomendada são, respectivamente:",
    "options": [
      "(A) pseudolipomastia ou lipomastia; orientar o emagrecimento devido à obesidade.",
      "(B) ginecomastia fisiológica; conduta expectante, pois é secundária ao desequilíbrio entre estrógenos e andrógenos próprios da adolescência.",
      "(C) ginecomastia persistente; investigar uso de drogas ilícitas ou outras causas do aumento das mamas por período prolongado",
      "(D) ginecomastia patológica; encaminhar para cirurgião, pois precisa ser corrigida e, assim, reduzir os danos psicossociais."
    ],
    "correctAnswer": 1,
    "explanation": "Ginecomastia bilateral de 3 cm surgida aos 13 anos, em adolescente sem uso de medicamentos, corresponde à ginecomastia puberal (fisiológica), resultado do desequilíbrio transitório entre estrógenos e andrógenos. Costuma regredir em 1 a 2 anos; a conduta é expectante, com acolhimento da queixa estética e psicológica.",
    "commentary": "Lipomastia (A): o adolescente tem sobrepeso, mas o enunciado descreve aumento glandular; pseudoginecomastia é acúmulo de gordura sem tecido mamário palpável.\n\nGinecomastia persistente (C): fala-se em persistência após cerca de 2 anos ou ao fim da puberdade; com 1 ano de evolução ainda é esperada a regressão.\n\nGinecomastia patológica com cirurgia (D): cirurgia fica para casos persistentes após a puberdade ou volumosos (macroginecomastia), não é a conduta inicial.",
    "reference": "SBP — Departamento de Adolescência: Ginecomastia na adolescência; Tratado de Pediatria SBP, 5ª ed.",
    "tags": [
      "ginecomastia",
      "puberdade",
      "adolescência"
    ]
  },
  {
    "id": "psugo2025-6",
    "topography": "15",
    "module": "Pediatria",
    "text": "Os pais e muitos profissionais que trabalham com jovens têm dificuldade de compreender e saber lidar com os adolescentes. Torna-se difícil estabelecer o limite entre o normal e o patológico em relação ao comportamento, Como, nesta fase da vida, estão passando por muitos desafios devido às transformações biopsicossociais, observa-se uma situação de desestabilidade. Neste contexto, o comportamento do adolescente considerado \"normal\" pelos profissionais de saúde envolve:",
    "options": [
      "(A) agressividade e violência, tentando se impor e se defender frente aos conflitos próprios da idade.",
      "(B) isolamento social, pela dificuldade de integração aos grupos de jovens da sua idade.",
      "(C) autolesões, pela identificação com os colegas que se comportam dessa maneira para lidar com as dificuldades da vida.",
      "(D) afastamento progressivo dos pais, com momentos de desobediência e de rebeldia."
    ],
    "correctAnswer": 3,
    "explanation": "Na \"síndrome da adolescência normal\" descrita por Aberastury e Knobel, o afastamento progressivo dos pais, com contestação, momentos de desobediência e rebeldia, faz parte da busca de identidade e autonomia.",
    "commentary": "Agressividade e violência (A): conflitos são esperados, mas violência não é considerada normal e merece avaliação.\n\nIsolamento social (B): o adolescente normal tende a se aproximar do grupo de pares; isolamento é sinal de alerta (depressão, bullying).\n\nAutolesões (C): nunca são comportamento normal; exigem avaliação de saúde mental e de risco de suicídio.",
    "reference": "Aberastury A, Knobel M. Adolescência normal; SBP — Manual de Adolescência",
    "tags": [
      "adolescência",
      "saúde mental",
      "desenvolvimento"
    ]
  },
  {
    "id": "psugo2025-7",
    "topography": "11",
    "module": "Pediatria",
    "text": "J.P.O, sexo feminino, de 14 anos de idade, veio para avaliação por ainda não apresentar nenhuma mudança puberal. Apresenta estatura abaixo do Z escore -2 (z < -2) e idade óssea igual à idade cronológica. A paciente pratica ginástica olímpica e treina 6 horas por dia, pois quer participar de um campeonato. De acordo com o relato deste caso, o retardo puberal da paciente pode ser secundário ao",
    "options": [
      "(A) atraso constitucional do crescimento e puberdade.",
      "(B) hipogonadismo hipergonadotrófico da Síndrome de Turner.",
      "(C) hipogonadismo hipergonadotrófico da Síndrome de Kallmann.",
      "(D) hipogonadismo hipergonadotrófico pela atividade física excessiva."
    ],
    "correctAnswer": 3,
    "explanation": "Menina de 14 anos sem caracteres sexuais secundários, baixa estatura, idade óssea igual à cronológica e 6 horas diárias de ginástica de alto rendimento: o atraso puberal é atribuído ao exercício excessivo (com baixa disponibilidade energética), que suprime o eixo hipotálamo-hipófise-gonadal.",
    "commentary": "Atraso constitucional (A): cursa com idade óssea atrasada em relação à cronológica, o que não ocorre aqui.\n\nSíndrome de Turner (B): é causa de hipogonadismo hipergonadotrófico, mas o enunciado oferece um fator causal claro (treino intenso) e nenhum estigma da síndrome.\n\nSíndrome de Kallmann (C): é hipogonadismo hipogonadotrófico congênito com anosmia — e não hipergonadotrófico como diz a alternativa.",
    "reference": "SBP / SBEM — Puberdade atrasada; Sperling Pediatric Endocrinology, 5ª ed.",
    "tags": [
      "puberdade atrasada",
      "hipogonadismo",
      "atleta"
    ],
    "alert": "Gabarito discutível: o exercício excessivo causa hipogonadismo HIPOgonadotrófico (funcional, hipotalâmico), e não hipergonadotrófico como escrito na alternativa D. A banca manteve D, que é a única que aponta o exercício como causa."
  },
  {
    "id": "psugo2025-8",
    "topography": "11",
    "topic": "Icterícia neonatal",
    "module": "Pediatria",
    "text": "Lactente, 65 dias de vida, vêm a consulta com história de icterícia desde a segunda semana de vida. Nasceu de parto normal, pesando 3,150 Kg e medindo 50 cm. Faz uso exclusivo de leite materno. As fezes estão esbranquiçadas e a urina encontra-se amarela. Lactente vem fazendo banhos de sol desde o inicio sem melhora. Ao exame, encontra-se bem nutrida, ictérica ++/++++ e fígado medindo 3,5cm do RDC na linha hemiclavicular direita. O pediatra, preocupado, coletou bilirrubinas totais e frações, hemograma e reticulócitos que vieram com os seguintes resultados: bilirrubina total = 7,1; bilirrubina direta = 4,1; hemograma normal e reticulócitos normais. A investigação e o diagnóstico inicial mais provável são, respectivamente,",
    "options": [
      "(A) sorologias, checar teste do pezinho, teste do suor; fibrose cística.",
      "(B) sorologias, triagem de erros inatos do metabolismo, dosagem de AST, ALT, FA e GGT; erro inato do metabolismo.",
      "(C) dosagem de G6PD, checar teste do pezinho, tipagem sanguínea da mãe e da criança; colestase neonatal idiopática.",
      "(D) internação imediata, administração de vitamina K, dosagem de AST, ALT, FA e GGT, ultrassonografia abdominal; atresia biliar."
    ],
    "correctAnswer": 3,
    "explanation": "Icterícia que persiste além de 14 dias, com bilirrubina direta de 4,1 mg/dL (> 1 mg/dL e > 20% da total), fezes esbranquiçadas (acolia) e hepatomegalia: colestase neonatal. Em lactente de 65 dias com acolia, a principal hipótese é atresia de vias biliares, cujo prognóstico depende de cirurgia (Kasai) antes de 60 dias de vida. É urgência: internar, dar vitamina K (risco de sangramento por má absorção), dosar enzimas hepáticas e canaliculares e fazer ultrassonografia abdominal.",
    "commentary": "Fibrose cística (A): pode causar colestase, mas não é a primeira hipótese diante de acolia, e a investigação proposta não é a inicial.\n\nErro inato do metabolismo (B): também entra no diferencial, porém a acolia persistente aponta para obstrução biliar e a conduta não contempla a urgência.\n\nG6PD e tipagem (C): investigam hiperbilirrubinemia indireta (hemólise), e o quadro é de hiperbilirrubinemia direta.",
    "reference": "SBP — Colestase neonatal: Alerta Amarelo, 2023; Caderneta da Criança (MS)",
    "tags": [
      "colestase neonatal",
      "atresia biliar",
      "icterícia",
      "neonatologia"
    ]
  },
  {
    "id": "psugo2025-9",
    "topography": "11",
    "topic": "Desenvolvimento neuropsicomotor",
    "module": "Pediatria",
    "text": "O desenvolvimento infantil e a plasticidade cerebral são maiores nos primeiros anos de vida, período onde diversos fatores podem agir de forma positiva ou negativa. Assim, os programas voltados para o desenvolvimento na primeira infância, particularmente os primeiros 1000 dias, priorizando a saúde, nutrição e estimulação precoce, trazem grandes benefícios em termos de saúde pública e desenvolvimento global. Dentre os benefícios diretos da intervenção precoce encontram-se-se:",
    "options": [
      "(A) a diminuição da prevalência de mortes por causas externas e por infecções.",
      "(B) o incremento na capacidade de aprendizagem e reprodutiva.",
      "(C) o aumento na estatura final e no desenvolvimento cognitivo.",
      "(D) a aquisição precoce das habilidades motoras e sensoriais."
    ],
    "correctAnswer": 3,
    "explanation": "Programas de estimulação, nutrição e cuidado nos primeiros 1000 dias aproveitam o período de maior plasticidade cerebral; o benefício direto citado é a aquisição mais precoce de habilidades motoras, sensoriais e de linguagem, com reflexos depois na escolaridade e na renda.",
    "commentary": "Mortes por causas externas e infecções (A): são desfechos influenciados por outras políticas (saneamento, vacinação, segurança), não o benefício direto da intervenção precoce no desenvolvimento.\n\nAprendizagem e capacidade reprodutiva (B): capacidade reprodutiva não é desfecho desses programas.\n\nEstatura final (C): a nutrição adequada influencia o crescimento, mas a banca considerou o ganho em habilidades motoras e sensoriais como o efeito direto da estimulação precoce.",
    "reference": "SBP — Os primeiros 1000 dias de vida, 2021; Ministério da Saúde — Caderneta da Criança",
    "tags": [
      "desenvolvimento infantil",
      "primeira infância",
      "estimulação precoce"
    ],
    "alert": "Gabarito discutível: a alternativa C (estatura e desenvolvimento cognitivo) também descreve benefícios conhecidos de intervenções nutricionais e de estimulação nos primeiros 1000 dias."
  },
  {
    "id": "psugo2025-10",
    "topography": "11",
    "topic": "Desenvolvimento neuropsicomotor",
    "module": "Pediatria",
    "text": "B.V.S., 6 meses de vida, nascido a termo, sem intercorrências, vem sendo acompanhado na Unidade Básica de Saúde e é encaminhado para primeira consulta com pediatra. Na consulta a mãe do paciente traz a queixa que seu filho quase não emite sons e não atende pelo nome. Questiona se o filho pode ter algum problema de audição apesar do teste da orelhinha normal. Ao avaliar o paciente observa-se que o mesmo faz contato visual e interage aos estímulos após algumas tentativas.\n\nQual é a conduta adequada?",
    "options": [
      "(A) avaliar outros marcos do DNPM, fatores de risco para atraso do DNPM, história familiar de surdez, agendar retorno para reavaliação do DNPM e solicitar novo teste de audição.",
      "(B) avaliar outros marcos do DNPM, fatores de risco para atraso do DNPM, orientar estimulação e agendar retorno para reavaliar o DNPM.",
      "(C) avaliar outros marcos do DNPM, fatores de risco para atraso do DNPM, orientar estimulação, encaminhar para fonoaudiologia e agendar retorno para reavaliar o DNPM.",
      "(D) avaliar outros marcos do DNPM, fatores de risco para atraso do DNPM, aplicar M-CHAT, se pontuação obtida estiver acima de 8 encaminhar para avaliação diagnóstica e intervenção."
    ],
    "correctAnswer": 1,
    "explanation": "Aos 6 meses, a criança tem triagem auditiva normal, faz contato visual e interage após algumas tentativas. Ainda é cedo para fechar diagnóstico; a conduta é avaliar os demais marcos do desenvolvimento e os fatores de risco, orientar a família a estimular (conversar, nomear, brincar) e reavaliar em curto prazo.",
    "commentary": "Novo teste de audição (A): com teste da orelhinha normal e sem indicador de risco para perda auditiva, não há indicação imediata de repetir o exame.\n\nEncaminhar para fonoaudiologia (C): o encaminhamento é feito se o atraso se confirmar na reavaliação.\n\nM-CHAT (D): é instrumento de rastreio de autismo validado a partir de 16 meses (aplicado entre 16 e 30 meses); não se aplica aos 6 meses.",
    "reference": "Ministério da Saúde — Caderneta da Criança, 2024; SBP — Triagem precoce para autismo, 2019",
    "tags": [
      "desenvolvimento infantil",
      "marcos do desenvolvimento",
      "M-CHAT"
    ]
  },
  {
    "id": "psugo2025-11",
    "topography": "11",
    "topic": "Alimentação complementar",
    "module": "Pediatria",
    "text": "A alimentação complementar consiste no fornecimento de alimentos quando o leite materno ou a fórmula infantil por si só não são mais adequados para atender as necessidades nutricionais da criança e, geralmente, inicia aos 6 meses de idade. Durante a semana dedicada à primeira infância um profissional de saúde é convidado para participar de uma roda de conversa com mães de bebês de uma creche do município. Após alguns minutos de conversa com as mães o profissional constata que as mesmas apresentam muitas dúvidas sobre a alimentação complementar. Sobre este assunto específico, o profissional orienta:",
    "options": [
      "(A) nos lactentes amamentados exclusivamente com leite materno até os 6 meses de idade, o mecanismo de autorregularão alimentar não está bem estabelecido o que pode levar, como consequência, à má nutrição.",
      "(B) a oferta de água não se faz necessária para os bebês que ainda continuam recebendo o leite materno.",
      "(C) a introdução do glúten na dieta deverá ser postergada (após 6 meses de idade) naqueles lactentes com maior risco para Doença celíaca.",
      "(D) a restrição de gordura e colesterol durante os dois primeiros anos está contra indicada."
    ],
    "correctAnswer": 3,
    "explanation": "Gorduras e colesterol são essenciais para o crescimento e a mielinização do sistema nervoso nos dois primeiros anos de vida; restringi-los nessa fase é contraindicado.",
    "commentary": "Autorregulação (A): o lactente amamentado exclusivamente tem bom mecanismo de autorregulação da ingestão, um dos argumentos a favor do aleitamento.\n\nÁgua (B): a partir da introdução alimentar (6 meses) a água deve ser oferecida, mesmo para quem segue mamando.\n\nGlúten (C): não se recomenda adiar o glúten em crianças de risco para doença celíaca; ele é introduzido junto com os demais alimentos, a partir dos 6 meses.",
    "reference": "Ministério da Saúde — Guia alimentar para crianças brasileiras menores de 2 anos, 2019; SBP — Manual de Alimentação, 4ª ed., 2018",
    "tags": [
      "alimentação complementar",
      "nutrição infantil",
      "aleitamento materno"
    ]
  },
  {
    "id": "psugo2025-12",
    "topography": "11",
    "topic": "Anemia ferropriva",
    "module": "Pediatria",
    "text": "Num lactente de 10 meses de idade com baixa aceitação da alimentação complementar o hemograma revela hemoglobina de 9.2 g/dL, VCM de 65 fL, anisocitose e nivel de ferritina 9 ng/mL. É iniciado tratamento com ferro na dose de 4 mg/Kg/dia. Qual é o parâmetro considerado o indicador mais precoce de resposta a este tratamento?",
    "options": [
      "(A) Ferritina.",
      "(B) RDW.",
      "(C) Contagem de reticulócitos.",
      "(D) Hemoglobina."
    ],
    "correctAnswer": 2,
    "explanation": "Anemia microcítica com ferritina baixa: anemia ferropriva. Após iniciar o ferro, a primeira resposta mensurável é a reticulocitose, que começa em 3–5 dias e atinge o pico entre o 5º e o 10º dia. A hemoglobina sobe depois (cerca de 1–2 g/dL em 4 semanas) e a ferritina é a última a se normalizar, refletindo a reposição dos estoques.",
    "commentary": "Ferritina (A): é a última a se recompor; por isso o ferro é mantido por meses após a correção da hemoglobina.\n\nRDW (B): pode até aumentar no início pela mistura de populações de hemácias; não é marcador de resposta precoce.\n\nHemoglobina (D): responde depois dos reticulócitos, em semanas.",
    "reference": "SBP — Consenso sobre anemia ferropriva, 2021",
    "tags": [
      "anemia ferropriva",
      "reticulócitos",
      "lactente"
    ]
  },
  {
    "id": "psugo2025-13",
    "topography": "11",
    "topic": "Icterícia neonatal",
    "module": "Pediatria",
    "text": "Na Caderneta da Criança, disponibilizada pelo Ministério da Saúde aos familiares após a alta hospitalar do RN, encontra-se uma página que tem como titulo: Alerta Amarelo. A página explica aos pais que, caso o RN ou o lactente apresente icterícia clínica deve ser observada a coloração das fezes. A caderneta traz fotografia de fezes normais e fezes suspeitas. Esse Alerta Amarelo tem como finalidade a abordagem diagnóstica rápida de:",
    "options": [
      "(A) encefalopatia induzida por bilirrubina.",
      "(B) icterícia causada pelo leite materno.",
      "(C) colestase neonatal.",
      "(D) intolerância à lactose."
    ],
    "correctAnswer": 2,
    "explanation": "O Alerta Amarelo da Caderneta da Criança ensina os pais a comparar as fezes do bebê ictérico com uma escala de cores: fezes claras (acólicas) indicam colestase neonatal e motivam avaliação imediata. O objetivo é diagnosticar cedo a atresia de vias biliares, que tem melhor resultado com cirurgia antes de 60 dias de vida.",
    "commentary": "Encefalopatia bilirrubínica (A): decorre de hiperbilirrubinemia indireta grave; a cor das fezes não a identifica.\n\nIcterícia do leite materno (B): é benigna, de bilirrubina indireta, com fezes normais.\n\nIntolerância à lactose (D): não causa icterícia.",
    "reference": "Ministério da Saúde — Caderneta da Criança; SBP — Alerta Amarelo",
    "tags": [
      "colestase neonatal",
      "atresia biliar",
      "caderneta da criança"
    ]
  },
  {
    "id": "psugo2025-14",
    "topography": "11",
    "topic": "Prematuridade",
    "module": "Pediatria",
    "text": "Os problemas neonatais associados à prematuridade, geralmente aumentam de gravidade na mesma proporção em que o RN seja mais prematuro. A alimentação em RNs prematuros moderados e extremos é um desafio para o Neonatologista. Quanto mais precoce for o início da nutrição enteral (alimentação trófica) para o RN de muito baixo peso, maiores serão as vantagens, dentre elas,",
    "options": [
      "(A) a redução do desconforto respiratório mais rapidamente.",
      "(B) a ausência da necessidade de suplementação vitamínica.",
      "(C) o menor risco de septicemia.",
      "(D) a ausência da necessidade de suplementação de ferro em altas doses."
    ],
    "correctAnswer": 2,
    "explanation": "A nutrição enteral trófica precoce no recém-nascido de muito baixo peso estimula a maturação intestinal, reduz o tempo de nutrição parenteral e de cateter venoso central e, com isso, reduz o risco de sepse tardia, além de favorecer a tolerância alimentar e o ganho de peso.",
    "commentary": "Desconforto respiratório (A): a nutrição enteral não acelera a resolução do desconforto respiratório.\n\nVitaminas (B) e ferro (D): o prematuro continua precisando de suplementação de vitaminas e ferro, independentemente de quando a dieta começa.",
    "reference": "SBP — Nutrição do recém-nascido pré-termo; Ministério da Saúde — Atenção à saúde do recém-nascido, vol. 2",
    "tags": [
      "prematuridade",
      "nutrição enteral",
      "neonatologia"
    ]
  },
  {
    "id": "psugo2025-15",
    "topography": "11",
    "topic": "Aleitamento materno",
    "module": "Pediatria",
    "text": "Em relação ao aleitamento materno exclusivo em RN a termo, sabe-se que",
    "options": [
      "(A) é contraindicado em mães infectadas por Hepatite B.",
      "(B) pode ocorrer perda de peso de aproximadamente 7% nos primeiros 5 dias.",
      "(C) em caso de mastite materna, inicia-se imediatamente fórmula láctea para o RN.",
      "(D) em caso de bebê ictérico em tratamento com fototerapia deve ser oferecido fórmula láctea para suplementação pelo risco de desidratação."
    ],
    "correctAnswer": 1,
    "explanation": "Nos primeiros dias, o recém-nascido a termo em aleitamento exclusivo perde peso fisiologicamente, em geral até 7% a 10% do peso de nascimento, com recuperação até 10–14 dias. Perda de cerca de 7% é esperada e não indica fórmula.",
    "commentary": "Hepatite B (A): não contraindica a amamentação; o RN recebe vacina e imunoglobulina ao nascer.\n\nMastite (C): a amamentação deve continuar (inclusive pela mama afetada), pois o esvaziamento é parte do tratamento.\n\nFototerapia (D): o bebê deve mamar com mais frequência; fórmula não é indicada de rotina.",
    "reference": "Ministério da Saúde — Saúde da criança: aleitamento materno e alimentação complementar, Cadernos de Atenção Básica nº 23",
    "tags": [
      "aleitamento materno",
      "perda de peso neonatal",
      "neonatologia"
    ]
  },
  {
    "id": "psugo2025-16",
    "topography": "11",
    "topic": "Pneumonia infantil",
    "module": "Pediatria",
    "text": "Criança, 10 anos de idade, previamente hígida, chega ao pronto socorro com história de febre há três dias, tosse produtiva e prostração. Ao exame físico foram observados estertores finos e taquidispneia. A radiografia de tórax é mostrada na imagem a seguir. Diante do quadro clínico relatado e da análise da imagem, qual é a principal hipótese diagnóstica?",
    "options": [
      "(A) Aspiração de corpo estranho.",
      "(B) Crise de broncoespasmo.",
      "(C) Pneumonia em lobo médio.",
      "(D) Pneumonia em lobo inferior direito."
    ],
    "correctAnswer": 2,
    "explanation": "Febre, tosse produtiva, estertores e taquidispneia indicam pneumonia comunitária. A radiografia mostra opacidade no campo inferior direito que apaga a borda direita do coração (sinal da silhueta), o que localiza a consolidação no lobo médio — estrutura que se encosta no átrio direito. Consolidação de lobo inferior apagaria a hemicúpula diafragmática, preservando a borda cardíaca.",
    "commentary": "Corpo estranho (A): costuma dar hiperinsuflação ou atelectasia, com história de engasgo; não febre e estertores com consolidação.\n\nBroncoespasmo (B): cursa com sibilos e hiperinsuflação, sem consolidação.\n\nLobo inferior direito (D): apagaria o contorno do diafragma, e não o do coração.",
    "reference": "SBP — Pneumonia adquirida na comunidade na infância, 2018",
    "tags": [
      "pneumonia",
      "sinal da silhueta",
      "radiografia de tórax"
    ],
    "image": "/images/psugo2025-16.webp"
  },
  {
    "id": "psugo2025-17",
    "topography": "11",
    "module": "Pediatria",
    "text": "Criança, sexo masculino, 7 anos de idade, apresenta hematúria macroscópica. Exames laboratoriais mostram proteinúria leve e função renal normal. O histórico familiar revela que o pai também teve hematúria e evoluiu com perda de função renal. Qual é o diagnóstico provável?",
    "options": [
      "(A) Síndrome nefrótica.",
      "(B) Nefropatia por IgA.",
      "(C) Síndrome de Alport.",
      "(D) Pielonefrite aguda."
    ],
    "correctAnswer": 2,
    "explanation": "Hematúria em criança, com pai que também teve hematúria e evoluiu para perda de função renal, sugere doença glomerular hereditária: síndrome de Alport (defeito do colágeno IV, geralmente ligada ao X), que pode associar surdez neurossensorial e alterações oculares.",
    "commentary": "Síndrome nefrótica (A): predomina proteinúria maciça com edema e hipoalbuminemia, não hematúria com história familiar.\n\nNefropatia por IgA (B): hematúria macroscópica sincrônica a infecções, geralmente esporádica, sem o padrão familiar de perda renal.\n\nPielonefrite (D): cursa com febre, dor lombar e leucocitúria.",
    "reference": "SBP — Hematúria na infância; Nelson Textbook of Pediatrics, 21ª ed.",
    "tags": [
      "síndrome de Alport",
      "hematúria",
      "nefrologia pediátrica"
    ]
  },
  {
    "id": "psugo2025-18",
    "topography": "4.1",
    "topic": "Lesão renal aguda",
    "module": "Pediatria",
    "text": "Um menino de 1 ano é levado ao pronto-socorro com dor abdominal, vômitos e diarreia. Os exames laboratoriais revelaram anemia hemolítica microangiopática, trombocitopenia e insuficiência renal aguda. Qual é o diagnóstico mais provável?",
    "options": [
      "(A) Síndrome hemolítico-urêmica.",
      "(B) Púrpura de Henoch-Schönlein.",
      "(C) Glomerulonefrite pós-estreptocócica.",
      "(D) Lúpus eritematoso sistêmico."
    ],
    "correctAnswer": 0,
    "explanation": "A tríade anemia hemolítica microangiopática + trombocitopenia + lesão renal aguda, após quadro diarreico em criança pequena, é a síndrome hemolítico-urêmica típica, em geral pela toxina Shiga de E. coli O157:H7.",
    "commentary": "Púrpura de Henoch-Schönlein (B): púrpura palpável com plaquetas normais, artralgia e dor abdominal.\n\nGlomerulonefrite pós-estreptocócica (C): síndrome nefrítica após faringite ou piodermite, sem anemia hemolítica nem plaquetopenia.\n\nLúpus (D): raro aos 1 ano e não explica o quadro após diarreia.",
    "reference": "SBP — Síndrome hemolítico-urêmica; KDIGO Glomerular Diseases 2021",
    "tags": [
      "síndrome hemolítico-urêmica",
      "lesão renal aguda",
      "nefrologia pediátrica"
    ]
  },
  {
    "id": "psugo2025-19",
    "topography": "11",
    "module": "Pediatria",
    "text": "Uma gestante com pré-natal inadequado chega na maternidade em período expulsivo e, após o rompimento da bolsa amniótica, observa-se um grande volume de líquido amniótico (polidrâmnio). O neonato não apresenta alterações aparentes ao nascimento e é liberado para o ALCON. Com aproximadamente 6 horas de vida, o bebê começa a vomitar em moderada quantidade. Ao exame físico, não há achados significativos. Uma radiografia abdominal é obtida e a imagem é mostrada a seguir. De acordo com o relato e a imagem, qual é o diagnóstico mais provável?",
    "options": [
      "(A) Volvo de intestino.",
      "(B) Atresia de esôfago.",
      "(C) Duplicação gástrica.",
      "(D) Obstrução duodenal."
    ],
    "correctAnswer": 3,
    "explanation": "Polidrâmnio e vômitos nas primeiras horas de vida sugerem obstrução alta do trato digestivo. Nesse cenário, a imagem clássica é a da dupla bolha (estômago e bulbo duodenal distendidos, sem gás distal), que indica obstrução duodenal — atresia, membrana ou pâncreas anular —, condição associada à síndrome de Down.",
    "commentary": "Volvo (A): costuma ocorrer com vômitos biliosos e distensão, frequentemente após período assintomático, e a radiografia pode ter gás distal.\n\nAtresia de esôfago (B): também cursa com polidrâmnio, mas o RN tem salivação excessiva e engasgo à primeira mamada; a sonda não progride.\n\nDuplicação gástrica (C): é rara e se apresenta como massa cística, não com dupla bolha.",
    "reference": "Sociedade Brasileira de Cirurgia Pediátrica; Holcomb and Ashcraft's Pediatric Surgery, 7ª ed.",
    "tags": [
      "obstrução duodenal",
      "dupla bolha",
      "neonatologia",
      "cirurgia pediátrica"
    ],
    "alert": "A radiografia original desta questão não está disponível no caderno usado na importação (a imagem impressa repetia a da questão 16). O enunciado descreve a radiografia típica de dupla bolha."
  },
  {
    "id": "psugo2025-20",
    "topography": "11",
    "module": "Pediatria",
    "text": "L., menino, 2 anos de idade é uma criança saudável. Ele foi visitar seu primo, A., de 3 anos de idade. Brincaram juntos por cerca de 60 minutos. No dia seguinte, A. amanheceu com catapora. A mãe de L. refere que ele não fez a vacina de varicela porque na época estava doente e depois a aplicação da vacina ficou esquecida. De acordo com o relato, a melhor profilaxia para o L. é:",
    "options": [
      "(A) imunoglobulina hiperimune (VZIG) em até 96 horas após o contágio.",
      "(B) aplicar a vacina contra a varicela em até 5 dias após o contágio.",
      "(C) administrar aciclovir via oral por 5 dias até 48 horas após o contágio.",
      "(D) o tempo de contato de 60 min. não configura risco de infecção, dispensando qualquer profilaxia."
    ],
    "correctAnswer": 1,
    "explanation": "Contato domiciliar ou prolongado (brincar junto por 1 hora) com caso de varicela é exposição significativa. Em criança suscetível, imunocompetente e com mais de 9 meses, a profilaxia de escolha é a vacina contra varicela, aplicada até 5 dias (120 horas) após o contato.",
    "commentary": "Imunoglobulina (A): é reservada a quem não pode receber vacina (imunodeprimidos, gestantes suscetíveis, RN de mães com varicela perinatal, prematuros).\n\nAciclovir (C): não é a profilaxia de primeira escolha em criança saudável, e o momento indicado seria a partir do 7º dia após o contato, não nas primeiras 48 horas.\n\nTempo de contato (D): uma hora brincando junto em ambiente fechado já é exposição significativa.",
    "reference": "Ministério da Saúde — Manual dos Centros de Referência para Imunobiológicos Especiais (CRIE), 6ª ed., 2023",
    "tags": [
      "varicela",
      "profilaxia pós-exposição",
      "vacinação"
    ]
  },
  {
    "id": "psugo2025-21",
    "topography": "5.1",
    "topic": "Síndrome dos ovários policísticos",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 28 anos de idade, diagnosticada com Síndrome dos Ovários Policísticos (SOP) e resistência insulínica, está em tratamento com metformina para melhorar sua sensibilidade à insulina e regular seus ciclos menstruais. Apesar do tratamento, ela ainda apresenta dificuldades para engravidar e deseja conceber em breve. Parceiro com avaliação seminal normal. De acordo com os consensos de 2018 e 2023, qual outra medicação pode ser indicada para melhoria da fertilidade?",
    "options": [
      "(A) Citrato de clomifeno.",
      "(B) Inibidor de aromatase.",
      "(C) Espironolactona.",
      "(D) Inositol."
    ],
    "correctAnswer": 1,
    "explanation": "Na síndrome dos ovários policísticos com anovulação e desejo de gestação, o consenso internacional de 2018 (reafirmado em 2023) recomenda o letrozol (inibidor da aromatase) como primeira linha para indução de ovulação, por resultar em mais nascidos vivos que o clomifeno.",
    "commentary": "Citrato de clomifeno (A): continua sendo alternativa, mas foi superado pelo letrozol como primeira escolha.\n\nEspironolactona (C): trata o hirsutismo e é contraindicada quando se busca gestação (antiandrogênico, risco ao feto masculino).\n\nInositol (D): é considerado experimental, com evidência insuficiente para fertilidade.",
    "reference": "International Evidence-based Guideline for the Assessment and Management of PCOS, 2023; FEBRASGO — SOP",
    "tags": [
      "síndrome dos ovários policísticos",
      "infertilidade",
      "letrozol"
    ]
  },
  {
    "id": "psugo2025-22",
    "topography": "5.1",
    "topic": "Câncer de endométrio",
    "module": "Ginecologia e Obstetrícia",
    "text": "Pactente de 60 anos de idade, com histórico de menopausa há 12 anos, comparece a clínica com queixa de sangramento vaginal inesperado e persistente. Ela relata que o sangramento ocorreu duas vezes nos últimos três meses, descrevendo-o como leve a moderado. Não apresenta dor ou outros sintomas associados, como perda de peso ou alterações no apetite. A paciente também menciona que teve uma conização para lesão intraepitelial escamosa de alto grau (LIEAG) aos 40 anos. Considerando a situação clínica relatada, qual é a conduta inicial apropriada para investigar a causa do sangramento?",
    "options": [
      "(A) Solicitar ultrassonografia transvaginal para avaliação do eco endometrial.",
      "(B) Colher colpocitológico, para avaliação do câncer de colo.",
      "(C) Indicar histeroscopia, devido a possibilidade de atrofia endometrial.",
      "(D) Realizar biopsia endometrial, devido possibilidade de neoplasia."
    ],
    "correctAnswer": 0,
    "explanation": "Sangramento pós-menopausa obriga a excluir câncer de endométrio. O primeiro exame é a ultrassonografia transvaginal: eco endometrial ≤ 4 mm tem alto valor preditivo negativo; espessamento ou sangramento persistente levam à avaliação histológica (histeroscopia com biópsia).",
    "commentary": "Colpocitologia (B): pode ser feita, mas não investiga a causa principal do sangramento (endométrio).\n\nHisteroscopia pela atrofia (C): atrofia é a causa mais comum, mas a histeroscopia é indicada depois da ultrassonografia, conforme a espessura endometrial.\n\nBiópsia endometrial imediata (D): é a etapa seguinte quando o eco está espessado; o primeiro passo é a ultrassonografia.",
    "reference": "FEBRASGO — Sangramento uterino pós-menopausa; ACOG Committee Opinion 734",
    "tags": [
      "sangramento pós-menopausa",
      "câncer de endométrio",
      "ultrassonografia transvaginal"
    ]
  },
  {
    "id": "psugo2025-23",
    "topography": "5.2",
    "topic": "Isoimunização Rh",
    "module": "Ginecologia e Obstetrícia",
    "text": "A imunoglobulina anti-RH é indicada em qual situação?",
    "options": [
      "(A) Puérpera Rh negativa, coombs indireto negativo e RN Rh negativo.",
      "(B) Puérpera Rh negativa, coombs indireto negativo e RN Rh positivo.",
      "(C) Puérpera Rh negativa, Coombs indireto positivo e RN Rh negativo.",
      "(D) Puérpera Rh negativa, Coombs indireto positivo e RN Rh positivo."
    ],
    "correctAnswer": 1,
    "explanation": "A imunoglobulina anti-D previne a aloimunização: é indicada para puérpera Rh negativo, ainda não sensibilizada (Coombs indireto negativo), cujo recém-nascido é Rh positivo, até 72 horas após o parto.",
    "commentary": "RN Rh negativo (A e C): não há exposição a hemácias Rh positivas; não há indicação.\n\nCoombs indireto positivo (D): a mãe já está sensibilizada; a imunoglobulina não desfaz a aloimunização.",
    "reference": "Ministério da Saúde — Manual de gestação de alto risco, 2022; FEBRASGO — Aloimunização Rh",
    "tags": [
      "aloimunização Rh",
      "imunoglobulina anti-D",
      "puerpério"
    ]
  },
  {
    "id": "psugo2025-24",
    "topography": "5.1",
    "topic": "Infertilidade",
    "module": "Ginecologia e Obstetrícia",
    "text": "Um casal de 32 anos tenta engravidar há seis meses, sem obter sucesso. Durante a avaliação da infertilidade, a mulher apresenta ciclos regulares e tubas obstruídas, na histerossalpingografia. Tem como relato, infecção de clamídia não tratada há 3 anos, enquanto o exame do parceiro revela um espermograma normal. Com base nos relatos, qual é a próxima etapa no tratamento da infertilidade?",
    "options": [
      "(A) Aguardar engravidar por mais seis meses.",
      "(B) Iniciar tratamento com indutor de ovulação.",
      "(C) Encaminhar para fertilização in vitro.",
      "(D) Realizar cirurgia para desobstrução tubária."
    ],
    "correctAnswer": 2,
    "explanation": "Infertilidade por fator tubário (obstrução tubária bilateral na histerossalpingografia, após clamídia), com ovulação regular e espermograma normal: a melhor opção é a fertilização in vitro, que contorna as tubas.",
    "commentary": "Aguardar (A): com obstrução tubária documentada, esperar não resolve.\n\nIndutor de ovulação (B): a paciente já ovula; o problema é mecânico.\n\nCirurgia tubária (D): tem baixas taxas de gravidez e risco de gravidez ectópica em lesões pós-infecciosas; a FIV é mais eficaz.",
    "reference": "FEBRASGO — Infertilidade conjugal; ASRM Committee Opinion on tubal factor infertility, 2021",
    "tags": [
      "infertilidade",
      "fator tubário",
      "fertilização in vitro"
    ]
  },
  {
    "id": "psugo2025-25",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma menina de 12 anos, que teve sua menarca há 6 meses, apresenta queixas de dismenorreia moderada, descrevendo dor no abdômen inferior que se inicia no primeiro dia da menstruação e dura cerca de 2 a 3 dias. Ultrassonografia sem alterações. Qual é a abordagem inicial adequada para o manejo dessa paciente?",
    "options": [
      "(A) Iniciar anti-inflamatório não esteroide antes do inicio da menstruação.",
      "(B) Encaminhar para laparoscopia diagnóstica.",
      "(C) Prescrever anticoncepcional oral imediatamente.",
      "(D) Aguardar até que a menstruação se regularize naturalmente."
    ],
    "correctAnswer": 0,
    "explanation": "Dor em cólica que começa com a menstruação e dura 2–3 dias, em adolescente com ultrassonografia normal: dismenorreia primária. O tratamento inicial é anti-inflamatório não esteroide (inibe prostaglandinas), idealmente começando um a dois dias antes ou no início do fluxo.",
    "commentary": "Laparoscopia (B): reservada a casos refratários a AINE e hormônios, com suspeita de endometriose.\n\nAnticoncepcional imediato (C): é segunda linha ou opção quando também se deseja contracepção.\n\nAguardar (D): a dor é tratável; não se espera regularização.",
    "reference": "FEBRASGO — Dismenorreia; ACOG Committee Opinion 760",
    "tags": [
      "dismenorreia primária",
      "AINE",
      "adolescência"
    ]
  },
  {
    "id": "psugo2025-26",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, 20 anos de idade, G1P1N, sem comorbidades, procurou o ambulatório de ginecologia referindo estar 6 meses sem menstruar. Faz parte da propedêutica inicial:",
    "options": [
      "(A) BHCG, RNM de hipófise e ultrassonografia transvaginal.",
      "(B) BHCG, ultrassonografia transvaginal e estrogênio.",
      "(C) BHCG, TSH e prolactina.",
      "(D) TSH, estrogênio e RNM de hipófise."
    ],
    "correctAnswer": 2,
    "explanation": "Na amenorreia secundária, a propedêutica inicial é excluir gravidez (beta-hCG) e dosar TSH e prolactina, que identificam causas comuns e tratáveis. O teste de progesterona e as gonadotrofinas vêm em seguida.",
    "commentary": "RNM de hipófise (A e D): só depois de prolactina elevada ou suspeita de lesão; não é exame inicial.\n\nEstrogênio (B e D): a dosagem de estradiol não faz parte da primeira etapa.",
    "reference": "FEBRASGO — Amenorreia; Manual de Ginecologia Endócrina",
    "tags": [
      "amenorreia secundária",
      "prolactina",
      "TSH"
    ]
  },
  {
    "id": "psugo2025-27",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "L., 26 anos, GIIPIN, 32 semanas pela ultrassonografia de 1º trimestre, vem à consulta de pré-natal de baixo risco. No exame físico, foi realizada a segunda manobra de Leopold com o objetivo de",
    "options": [
      "(A) determinar o fundo uterino e facilitar a condução.",
      "(B) identificar a apresentação e altura.",
      "(C) avaliar a insinuação.",
      "(D) determinar a situação e posição fetal e facilitar a avaliação do dorso fetal."
    ],
    "correctAnswer": 3,
    "explanation": "A segunda manobra de Leopold é a palpação das laterais do útero para identificar de que lado está o dorso fetal, definindo a posição; ela também ajuda a confirmar a situação (longitudinal ou transversa) e orienta o local de ausculta dos batimentos.",
    "commentary": "Fundo uterino (A): é a primeira manobra, que identifica o polo no fundo.\n\nApresentação (B): é a terceira manobra (palpação do polo sobre o estreito superior).\n\nInsinuação (C): é a quarta manobra.",
    "reference": "Ministério da Saúde — Atenção ao pré-natal de baixo risco, Cadernos de Atenção Básica nº 32; Rezende Obstetrícia",
    "tags": [
      "manobras de Leopold",
      "pré-natal",
      "exame obstétrico"
    ]
  },
  {
    "id": "psugo2025-28",
    "topography": "5.2",
    "topic": "Diabetes gestacional",
    "module": "Ginecologia e Obstetrícia",
    "text": "A realização do Teste oral de tolerância à glicose 75 g (TOTG) é o teste diagnóstico para diabetes mellitus gestacional, por todas as gestantes que apresentem resultado de glicemia em jejum solicitada na primeira consulta de pré-natal inferior a 92 mg/dL, de forma universal, no periodo:",
    "options": [
      "(A) entre a 18ª e 24ª semana de gestação.",
      "(B) entre a 22ª e 24ª semana de gestação.",
      "(C) entre a 24ª e 28ª semana de gestação.",
      "(D) entre a 28º e 32ª semana de gestação."
    ],
    "correctAnswer": 2,
    "explanation": "Pelo protocolo brasileiro (OPAS/MS/FEBRASGO/SBD), gestantes com glicemia de jejum < 92 mg/dL no início do pré-natal fazem TOTG com 75 g entre 24 e 28 semanas.",
    "commentary": "18–24 semanas (A) e 22–24 semanas (B): cedo demais; a resistência insulínica gestacional ainda não atingiu o pico.\n\n28–32 semanas (D): tardio; o diagnóstico deixaria pouco tempo para tratamento.",
    "reference": "OPAS/MS/FEBRASGO/SBD — Rastreamento e diagnóstico de diabetes mellitus gestacional no Brasil, 2017",
    "tags": [
      "diabetes gestacional",
      "TOTG",
      "pré-natal"
    ]
  },
  {
    "id": "psugo2025-29",
    "topography": "5.1",
    "topic": "Climatério e menopausa",
    "module": "Ginecologia e Obstetrícia",
    "text": "O climatério é caracterizado como a fase de transição entre a menacme e a senectude. Dentre as transformações que ocorrem nesta fase, observa-se que nas mulheres:",
    "options": [
      "(A) pode ocorrer elevação de FSH, mesmo com ciclos menstruais presentes.",
      "(B) pode ocorrer elevação do LH superior à elevação do FSH.",
      "(C) o estradiol é mantido como o principal estrogênio circulante no plasma.",
      "(D) a testosterona plasmática apresenta uma queda abrupta no seu nível."
    ],
    "correctAnswer": 0,
    "explanation": "Na transição menopausal, a queda da inibina B pela redução dos folículos faz o FSH subir antes mesmo de os ciclos cessarem; FSH elevado com ciclos ainda presentes é um marco precoce do climatério.",
    "commentary": "LH maior que FSH (B): na pós-menopausa o FSH sobe mais que o LH.\n\nEstradiol (C): após a menopausa, o principal estrogênio circulante passa a ser a estrona (conversão periférica de androstenediona).\n\nTestosterona (D): diminui de forma gradual com a idade, não abrupta (exceto após ooforectomia).",
    "reference": "FEBRASGO — Climatério; Speroff Clinical Gynecologic Endocrinology, 9ª ed.",
    "tags": [
      "climatério",
      "FSH",
      "menopausa"
    ]
  },
  {
    "id": "psugo2025-30",
    "topography": "5.1",
    "topic": "Prolapso genital",
    "module": "Ginecologia e Obstetrícia",
    "text": "O aparelho de suspensão dos órgãos pélvicos femininos é constituído por tecido conjuntivo elástico e musculatura lisa, localizados entre o assoalho pélvico e assoalho perineal. São estruturas que constituem este aparelho:",
    "options": [
      "(A) diafragmas pélvico e urogenital.",
      "(B) ligamentos pubouretral e pubovesical.",
      "(C) diafragma pélvico e ligamentos cardinais.",
      "(D) ligamentos uterossacros e diafragma urogenital."
    ],
    "correctAnswer": 1,
    "explanation": "O aparelho de suspensão (fixação) dos órgãos pélvicos é formado por ligamentos de tecido conjuntivo com fibras musculares lisas: anteriormente os pubovesicais e pubouretrais, lateralmente os cardinais (de Mackenrodt) e posteriormente os uterossacros. O aparelho de sustentação é muscular: diafragmas pélvico e urogenital.",
    "commentary": "Diafragmas pélvico e urogenital (A): constituem o aparelho de sustentação, não de suspensão.\n\nAlternativas C e D: misturam um elemento de suspensão (ligamentos) com um de sustentação (diafragma).",
    "reference": "Girão MJBC et al. Tratado de Uroginecologia e Disfunções do Assoalho Pélvico; FEBRASGO",
    "tags": [
      "anatomia pélvica",
      "assoalho pélvico",
      "prolapso genital"
    ]
  },
  {
    "id": "psugo2025-31",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, 24 anos de idade, hígida, primigesta, compareceu ao ambulatório de obstetrícia para realização da primeira consulta de pré-natal com 11 semanas de gestação. Sem queixas e exame físico sem alterações. Segundo o Ministério da Saúde, os exames complementares a serem solicitados na primeira consulta de pré-natal de baixo risco são",
    "options": [
      "(A) Hemograma, urina I, TGP",
      "(B) VDRL, FSH, tipagem sanguínea ABO",
      "(C) HBsAG, glicemia de jejum, urina I",
      "(D) FSH, LH e VDRL"
    ],
    "correctAnswer": 2,
    "explanation": "Na primeira consulta de pré-natal de baixo risco, o Ministério da Saúde solicita, entre outros: hemograma, tipagem ABO/Rh, glicemia de jejum, urina tipo I e urocultura, testes para sífilis, HIV, hepatite B (HBsAg) e C, toxoplasmose, e ultrassonografia. A única alternativa com exames todos pertencentes à rotina é HBsAg, glicemia de jejum e urina I.",
    "commentary": "TGP (A): transaminases não fazem parte da rotina do pré-natal de baixo risco.\n\nFSH (B e D): gonadotrofinas não são exames de pré-natal.",
    "reference": "Ministério da Saúde — Atenção ao pré-natal de baixo risco, Cadernos de Atenção Básica nº 32; Rede Alyne (2024)",
    "tags": [
      "pré-natal",
      "exames de rotina",
      "atenção primária"
    ]
  },
  {
    "id": "psugo2025-32",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Na gestação, durante o exame físico materno, o aparecimento de coloração violácea na vulva, caracteriza o sinal de:",
    "options": [
      "(A) Jacquemier - Chadwick.",
      "(B) Hunter.",
      "(C) Goodell.",
      "(D) Piskacek."
    ],
    "correctAnswer": 0,
    "explanation": "A coloração violácea da vulva e da vagina, pela congestão venosa da gestação, é o sinal de Jacquemier-Chadwick (sinal de presunção/probabilidade).",
    "commentary": "Hunter (B): pigmentação areolar secundária (aréola secundária).\n\nGoodell (C): amolecimento do colo uterino.\n\nPiskacek (D): assimetria uterina pela implantação do ovo em um dos cornos.",
    "reference": "Rezende J. Obstetrícia Fundamental, 14ª ed.",
    "tags": [
      "diagnóstico de gravidez",
      "sinais de gravidez",
      "semiologia obstétrica"
    ]
  },
  {
    "id": "psugo2025-33",
    "topography": "5.2",
    "module": "Ginecologia e Obstetrícia",
    "text": "Em relação às modificações do organismo materno, em uma gestação sem comorbidade, deve-se observar que:",
    "options": [
      "(A) há mais acréscimo de eritrócitos que de plasma no volume sanguíneo total de sangue.",
      "(B) há uma diminuição da frequência respiratória.",
      "(C) há um aumento da resistência vascular periférica.",
      "(D) há uma tendência a hipoglicemia e cetonúria de jejum no início da gestação."
    ],
    "correctAnswer": 3,
    "explanation": "No início da gestação, o consumo contínuo de glicose pelo concepto e o aumento da sensibilidade à insulina tornam a gestante propensa à hipoglicemia e à cetonúria no jejum (\"jejum acelerado\"). A resistência insulínica aparece depois, no segundo e terceiro trimestres.",
    "commentary": "Eritrócitos x plasma (A): o volume plasmático aumenta mais (≈ 40–50%) que a massa eritrocitária (≈ 20–30%) — daí a anemia dilucional.\n\nFrequência respiratória (B): praticamente não muda; aumenta o volume corrente.\n\nResistência vascular periférica (C): cai, pela ação da progesterona e da vasodilatação.",
    "reference": "Zugaib Obstetrícia, 5ª ed.; Williams Obstetrics, 26ª ed.",
    "tags": [
      "fisiologia da gestação",
      "adaptações maternas",
      "metabolismo"
    ]
  },
  {
    "id": "psugo2025-34",
    "topography": "5.2",
    "topic": "Rotura prematura de membranas",
    "module": "Ginecologia e Obstetrícia",
    "text": "A rotura prematura das membranas amnióticas ou amniorrexe prematura é definida quando ocorre:",
    "options": [
      "(A) no trabalho de parto e acima da 28ª semana de gestação.",
      "(B) antes do trabalho de parto e acima da 16ª semana de gestação.",
      "(C) no trabalho de parto e acima da 24ª semana de gestação.",
      "(D) antes do trabalho de parto e acima da 20ª semana de gestação."
    ],
    "correctAnswer": 3,
    "explanation": "Rotura prematura das membranas é a ruptura espontânea antes do início do trabalho de parto. A banca adotou o recorte a partir de 20 semanas (abaixo disso o quadro é tratado como abortamento).",
    "commentary": "Alternativas A e C: rotura durante o trabalho de parto não é prematura — é tempestiva ou precoce.\n\n16 semanas (B): antes de 20 semanas fala-se de abortamento.",
    "reference": "FEBRASGO — Rotura prematura das membranas ovulares, 2021; Ministério da Saúde — Manual de gestação de alto risco, 2022",
    "tags": [
      "rotura prematura de membranas",
      "amniorrexe",
      "obstetrícia"
    ]
  },
  {
    "id": "psugo2025-35",
    "topography": "15",
    "topic": "Imunização",
    "module": "Ginecologia e Obstetrícia",
    "text": "São vacinas que podem ser utilizadas na gestação:",
    "options": [
      "(A) covid-19, dupla adulto e varicela.",
      "(B) rubéola, tétano e Salk.",
      "(C) hepatite B, dupla adulto e influenza.",
      "(D) Sabin, febre amarela, hepatite B."
    ],
    "correctAnswer": 2,
    "explanation": "Na gestação são indicadas vacinas inativadas: hepatite B (se suscetível), dupla adulto (dT) ou dTpa, influenza e covid-19. Vacinas de vírus vivo atenuado (rubéola, varicela, febre amarela, Sabin) são contraindicadas de rotina.",
    "commentary": "Varicela (A): vacina viva, contraindicada.\n\nRubéola (B): vacina viva, contraindicada.\n\nSabin e febre amarela (D): vírus vivos; a febre amarela só em situação de risco epidemiológico inevitável.",
    "reference": "Ministério da Saúde — Calendário Nacional de Vacinação da Gestante, 2024; SBIm — Calendário da gestante",
    "tags": [
      "vacinação na gestação",
      "imunização",
      "pré-natal"
    ]
  },
  {
    "id": "psugo2025-36",
    "topography": "5.1",
    "topic": "Infertilidade",
    "module": "Ginecologia e Obstetrícia",
    "text": "Analise o gráfico a seguir, que representa a variação das concentrações hormonais, no ciclo menstrual normal. No gráfico, os números 1, 2, 3 e 4 representam, respectivamente:",
    "options": [
      "(A) LH; Estrógeno; Progesterona e FSH.",
      "(B) LH; Estrógeno; FSH e Progesterona.",
      "(C) FSH; LH; Estrógeno e Progesterona.",
      "(D) LH; Progesterona; FSH e Estrógeno."
    ],
    "correctAnswer": 3,
    "explanation": "No gráfico, a curva 1 tem o pico estreito e alto imediatamente antes da ovulação: é o LH. A curva 2 sobe só na fase lútea, com o maior platô após a ovulação: progesterona, produzida pelo corpo lúteo. A curva 3 sobe no início da fase folicular e tem um pequeno pico junto ao LH: FSH. A curva 4 tem pico pré-ovulatório e um segundo pico menor na fase lútea: estrogênio (estradiol).",
    "commentary": "Alternativas A, B e C: trocam a ordem das curvas. O traço mais característico é a progesterona, que só se eleva na segunda metade do ciclo, e o estrogênio, que tem dois picos (pré-ovulatório e lúteo, este menor).",
    "reference": "Speroff Clinical Gynecologic Endocrinology and Infertility, 9ª ed.; FEBRASGO — Fisiologia do ciclo menstrual",
    "tags": [
      "ciclo menstrual",
      "fisiologia hormonal",
      "LH",
      "progesterona"
    ],
    "image": "/images/psugo2025-36.webp"
  },
  {
    "id": "psugo2025-37",
    "topography": "5.2",
    "module": "Ginecologia e Obstetrícia",
    "text": "A mensuração da transluscência nucal (TN) marcador de doenças cromossomiais, deve ser realizada por meio de ultrassonografia",
    "options": [
      "(A) entre a 6ª e 8ª semana.",
      "(B) entre a 8ª e 10ª semana e 6 dias.",
      "(C) entre a 11ª e 13ª semana e 6 dias.",
      "(D) na 20ª semana."
    ],
    "correctAnswer": 2,
    "explanation": "A translucência nucal é medida na ultrassonografia morfológica de primeiro trimestre, entre 11 semanas e 13 semanas e 6 dias (CCN de 45 a 84 mm).",
    "commentary": "6ª–8ª semana (A) e 8ª–10ª semana (B): cedo demais; o embrião ainda não tem as dimensões que permitem a medida padronizada.\n\n20ª semana (D): é o período do morfológico de segundo trimestre; a TN já não é avaliável.",
    "reference": "Fetal Medicine Foundation; FEBRASGO — Rastreamento de aneuploidias no primeiro trimestre",
    "tags": [
      "translucência nucal",
      "ultrassonografia obstétrica",
      "aneuploidias"
    ]
  },
  {
    "id": "psugo2025-38",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Durante avaliação de risco, nas pacientes com história prévia de parto prematuro, a medida do comprimento do colo uterino deve ser realizada:",
    "options": [
      "(A) por meio de ultrassonografia abdominal.",
      "(B) por via endovaginal no segundo trimestre de gestação.",
      "(C) preferencialmente, no primeiro trimestre de gestação.",
      "(D) pelo toque vaginal."
    ],
    "correctAnswer": 1,
    "explanation": "Em gestantes com parto prematuro anterior, o rastreamento do colo curto é feito por ultrassonografia transvaginal, de forma seriada no segundo trimestre (aprox. 16 a 24 semanas). Colo < 25 mm orienta progesterona vaginal e/ou cerclagem.",
    "commentary": "Via abdominal (A): é menos precisa e reprodutível que a transvaginal.\n\nPrimeiro trimestre (C): a medida não tem valor preditivo nessa fase.\n\nToque vaginal (D): é subjetivo e não mede o comprimento do colo.",
    "reference": "FEBRASGO — Prevenção do parto pré-termo, 2021; FIGO Good Practice Recommendations on progesterone, 2021",
    "tags": [
      "parto prematuro",
      "colo uterino",
      "ultrassonografia transvaginal"
    ]
  },
  {
    "id": "psugo2025-39",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Ginecologia e Obstetrícia",
    "text": "Nas últimas décadas, em todo o mundo, houve um significativo aumento de câncer de mama. Para prevenção desse câncer, o médico deve:",
    "options": [
      "(A) Solicitar, anualmente, mamografia a mulheres com 40 anos ou mais, porque porque é o único método capaz de diminuir a mortalidade.",
      "(B) Solicitar mamografia a mulheres de 30 anos ou mais para servir de parâmetro comparativo com outros exames realizados.",
      "(C) Solicitar ressonância magnética antes da mamografia, por ser o método que possui maior visibilidade do parênquima mamário.",
      "(D) Realizar apenas exame clínico de mamas, a cada um ou dois anos, nas mulheres entre 50 e 69 anos de idade."
    ],
    "correctAnswer": 0,
    "explanation": "Seguindo as sociedades de especialidade (FEBRASGO, SBM e CBR), a banca considerou correta a mamografia anual a partir dos 40 anos, por ser o método de rastreamento que comprovadamente reduz a mortalidade por câncer de mama.",
    "commentary": "Mamografia aos 30 anos (B): não há indicação de exame basal nessa idade em mulheres de risco habitual.\n\nRessonância (C): é reservada a mulheres de alto risco (mutação BRCA, irradiação torácica), como complemento.\n\nApenas exame clínico (D): não substitui a mamografia; o MS recomenda mamografia bienal de 50 a 69 anos.",
    "reference": "FEBRASGO/SBM/CBR — Recomendações para o rastreamento do câncer de mama, 2023; INCA — Diretrizes para a detecção precoce do câncer de mama, 2015",
    "tags": [
      "câncer de mama",
      "rastreamento",
      "mamografia"
    ],
    "alert": "Gabarito discutível: o Ministério da Saúde/INCA recomenda mamografia bienal de 50 a 69 anos para mulheres de risco habitual (com acesso a partir dos 40 anos por decisão compartilhada, desde 2025). A banca seguiu as sociedades de especialidade, que indicam mamografia anual a partir dos 40 anos."
  },
  {
    "id": "psugo2025-40",
    "topography": "8",
    "module": "Ginecologia e Obstetrícia",
    "text": "A denominação hiperplasia adrenal congênita (HAC), engloba um conjunto de síndromes transmitidas de forma autossômica recessiva que se caracterizam por diferentes deficiências enzimáticas na síntese dos esteroides. Dessa forma, qual é a enzima recorrente, e qual hormônio é quantificado para fins diagnósticos, respectivamente?",
    "options": [
      "(A) Enzima: 17 α-hidroxilase; hormônio dosado: 17-OH-Pregnenolona.",
      "(B) Enzima: 17 ß-hidroxilase; hormônio dosado: 17-OH-Progesterona.",
      "(C) Enzima: 21 ß-hidroxilase; hormônio dosado: Progesterona.",
      "(D) Enzima: 21 α-hidroxilase; hormônio dosado: a 17-OH-Progesterona."
    ],
    "correctAnswer": 3,
    "explanation": "A forma mais comum de hiperplasia adrenal congênita (> 90% dos casos) é a deficiência da 21-hidroxilase. O substrato acumulado antes do bloqueio é a 17-hidroxiprogesterona, dosada para diagnóstico (inclusive no teste do pezinho).",
    "commentary": "17α-hidroxilase (A): forma rara, com hipertensão e hipogonadismo; e 17-OH-pregnenolona é marcador da deficiência de 3β-hidroxiesteroide desidrogenase.\n\n17β-hidroxilase (B): não é enzima da via adrenal clássica da HAC.\n\nProgesterona (C): o marcador é a 17-OH-progesterona, não a progesterona.",
    "reference": "SBEM — Hiperplasia adrenal congênita; Endocrine Society Clinical Practice Guideline on CAH, 2018",
    "tags": [
      "hiperplasia adrenal congênita",
      "21-hidroxilase",
      "17-hidroxiprogesterona"
    ]
  },
  {
    "id": "psugo2025-41",
    "topography": "6.2",
    "topic": "Lesões do manguito rotador",
    "module": "Clínica Médica",
    "text": "Paciente de 55 anos de idade, comparece à consulta com queixa de dor no ombro direito há cerca de 3 meses associada à sensação de fraqueza no braço ipsilateral. Nega traumas recentes, e relata que a dor piora ao longo do dia, particularmente após esforços repetitivos. Ao exame físico, o paciente apresenta fraqueza e dor na abdução ativa do ombro à 80°. O teste de elevação do braço a 90° em abdução com o polegar para baixo e resistência aplicada pelo médico é positivo, com dor e perda de força. Além disso, a elevação passiva do braço com o cotovelo em flexão e rotação interna e a elevação passiva do braço em rotação interna também provocam dor. O paciente não tem dificuldade de realizar o movimento de afastar a mão das costas, ao tentar levantar a mão enquanto ela está posicionada atrás do tronco. A ultrassonografia revelou espessamento do tendão da estrutura acometida, sem evidências de ruptura completa. Considerando o caso, qual é o provável músculo lesado e qual é a conduta terapêutica, respectivamente?",
    "options": [
      "(A) subescapular; indicar infiltração subacromial de corticoide associada à fisioterapia para alívio rápido da dor e permitir melhor adesão ao tratamento conservador.",
      "(B) infraespinal; prescrever crioterapia diária e fisioterapia após imobilização do ombro por 2 semanas, com uso de anti-inflamatórios não esteroides para controle da inflamação.",
      "(C) supraespinal; iniciar fisioterapia com fortalecimento progressivo do manguito rotador e alongamento, associada ao uso de anti-inflamatórios não esteroides para controle da inflamação.",
      "(D) levantador da escápula; iniciar tratamento com exercícios de fortalecimento isométrico e recomendar o uso de analgésicos com opioides fracos, visando reduzir a dor."
    ],
    "correctAnswer": 2,
    "explanation": "Dor no ombro com fraqueza à abdução, teste de Jobe positivo (elevação a 90° com polegar para baixo contra resistência), testes de impacto de Neer e Hawkins positivos e teste de Gerber (lift-off) normal: tendinopatia do supraespinal, sem ruptura completa. O tratamento é conservador: fisioterapia com fortalecimento do manguito rotador e alongamento, associada a analgésico/AINE.",
    "commentary": "Subescapular (A): seria avaliado pelo teste de Gerber (afastar a mão das costas), que está normal.\n\nInfraespinal (B): é testado pela rotação externa contra resistência (Patte); além disso, imobilizar o ombro favorece rigidez.\n\nLevantador da escápula (D): não faz parte do manguito rotador nem explica o quadro; opioide não é primeira linha.",
    "reference": "Sociedade Brasileira de Ortopedia e Traumatologia — Síndrome do impacto e lesões do manguito rotador",
    "tags": [
      "ombro doloroso",
      "manguito rotador",
      "supraespinal",
      "ortopedia"
    ]
  },
  {
    "id": "psugo2025-42",
    "topography": "7.2",
    "topic": "Escabiose",
    "module": "Clínica Médica",
    "text": "J.S.S, 32 anos de idade, sexo masculino, apresenta queixa de prurido intenso há cerca de 3 semanas, que piora à noite. Relata que o desconforto se iniciou nas regiões interdigitais das mãos e, posteriormente, se espalhou para os punhos, região periumbilical e genitália. No exame físico, observam-se linhas acinzentadas onduladas semelhantes a fios na superfície da pele, micropapulas com crostas em algumas áreas, além de erupções nas regiões mencionadas. J.S.S. é casado, e sua esposa também apresenta sintomas semelhantes. Ele nega febre ou outros sintomas sistêmicos. Considerando o diagnóstico mais provável e o tratamento, a conduta terapêutica adequada é prescrever:",
    "options": [
      "(A) permetrina 5% tópica, aplicada durante a noite, seguida de banho após 8 a 14 horas.",
      "(B) ivermectina 6 mg oral por 2 dias e recomendar compressas frias para aliviar os sintomas.",
      "(C) terbinafina 400 mg, associado a hidrocortisona 2,5% tópica, 2 vezes ao dia, até remissão dos sintomas.",
      "(D) cetoconazol 2% xampu, 2 vezes ao dia, por 14 dias, e orientar medidas gerais de higiene."
    ],
    "correctAnswer": 0,
    "explanation": "Prurido noturno intenso, lesões em interdígitos, punhos, região periumbilical e genitais, com túneis (sulcos acinzentados) e acometimento do parceiro: escabiose. O tratamento de primeira linha é permetrina 5% em loção, aplicada do pescoço para baixo à noite e retirada no banho após 8 a 14 horas, repetindo em 7 dias, com tratamento simultâneo dos contactantes.",
    "commentary": "Ivermectina (B): é alternativa, mas em dose por peso (200 mcg/kg) repetida após 7 a 14 dias, não em dois dias seguidos.\n\nTerbinafina e hidrocortisona (C): tratam dermatofitose; o corticoide pode até piorar a escabiose.\n\nCetoconazol xampu (D): trata dermatite seborreica e pitiríase versicolor.",
    "reference": "Sociedade Brasileira de Dermatologia; Ministério da Saúde — Dermatologia na Atenção Básica",
    "tags": [
      "escabiose",
      "permetrina",
      "dermatologia"
    ]
  },
  {
    "id": "psugo2025-43",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Um paciente com baixa escolaridade e dificuldades em entender informações médicas apresenta queixas relacionadas a diabetes. O médico decide usar aplicativos de suporte à decisão clínica e explicar o processo de tomada de decisão de forma acessível. O próximo passo para facilitar a decisão compartilhada com esse paciente é",
    "options": [
      "(A) introduzir diagramas visuais ou aplicativos interativos como ferramentas de apoio, adaptados ao letramento do paciente, para explicar os tratamentos disponíveis de forma simplificada.",
      "(B) explicar detalhadamente os estudos mais recentes sobre diabetes e pré-diabetes, utilizando termos técnicos e fornecendo subsídios científicos para aprofundamento.",
      "(C) encaminhar o paciente para um especialista focal, considerando que o baixo letramento em saúde pode comprometer sua capacidade de tomar decisões complexas sobre seu tratamento.",
      "(D) propor que o paciente busque mais informações online sobre suas condições antes de prosseguir com o tratamento, incentivando a autonomia, o autoaprendizado e a pesquisa independente."
    ],
    "correctAnswer": 0,
    "explanation": "A decisão compartilhada pressupõe que o paciente entenda as opções. Diante de baixo letramento em saúde, o próximo passo é usar ferramentas de apoio à decisão adaptadas — diagramas, figuras, aplicativos interativos — com linguagem simples.",
    "commentary": "Estudos com termos técnicos (B): ignora o letramento do paciente e dificulta a decisão.\n\nEncaminhar ao especialista (C): baixo letramento não retira a capacidade de decidir; cabe ao médico adaptar a comunicação.\n\nPesquisa online (D): transfere ao paciente uma tarefa difícil, com risco de informação de má qualidade.",
    "reference": "Gusso G, Lopes JMC. Tratado de Medicina de Família e Comunidade, 2ª ed. — Decisão compartilhada",
    "tags": [
      "decisão compartilhada",
      "letramento em saúde",
      "medicina de família"
    ]
  },
  {
    "id": "psugo2025-44",
    "topography": "1.3",
    "topic": "Amigdalite/faringoamigdalite",
    "module": "Clínica Médica",
    "text": "A.L.C., 28 anos de idade, sexo feminino, comparece à consulta com queixa de dor de garganta há 3 dias, associada a febrícula intermitente (temperatura axilar máxima relatada de 37.7°C), tosse seca e dificuldade para engolir. Nega coriza, obstrução nasal ou outros sintomas respiratórios. Ao exame físico, observa-se tonsilas palatinas de tamanho habitual com exsudato purulento abundante, sem adenomegalia cervical palpável. A conduta adequada e sua justificativa para este caso é:",
    "options": [
      "(A) iniciar antibiótico empírico com penicilina benzatina, pois a ausência de sintomas respiratórios sugere que a infecção é estreptocócica, carecendo de tratamento precoce.",
      "(B) solicitar teste rápido para Streptococcus pyogenes (RADT) para confirmar a necessidade de antibiótico, já que o diagnóstico clinico nem sempre é preciso, e o RADT pode evitar tratamentos desnecessários",
      "(C) prescrever antibioticoterapia empírica com amoxicilina-clavunato e anti-inflamatório oral, ambos no primeiro momento, considerando a presença de exsudato tonsilar purulento, que pode evoluir para complicações, como abscesso peritonsilar.",
      "(D) tratar a paciente com anti-inflamatório oral e gargarejo com benzidamina colutório para alívio, já que o quadro clínico é autolimitado e provavelmente de etiologia viral."
    ],
    "correctAnswer": 3,
    "explanation": "Pelo escore de Centor/McIsaac, a paciente de 28 anos pontua apenas pelo exsudato: tem tosse, febre < 38 °C e não tem adenomegalia cervical anterior. Escore de 0–1 indica baixa probabilidade de estreptococo e dispensa teste e antibiótico; o tratamento é sintomático.",
    "commentary": "Penicilina empírica (A): antibiótico empírico só se cogita com escore alto (4–5); a tosse inclusive fala contra estreptococo.\n\nTeste rápido (B): é indicado nos escores intermediários (2–3), não em escore 1.\n\nAmoxicilina-clavulanato (C): o exsudato isolado não justifica antibiótico, muito menos de espectro ampliado.",
    "reference": "IDSA — Guideline for Group A Streptococcal Pharyngitis, 2012; Tratado de Medicina de Família e Comunidade",
    "tags": [
      "faringoamigdalite",
      "escore de Centor",
      "uso racional de antibióticos"
    ]
  },
  {
    "id": "psugo2025-45",
    "topography": "1.3",
    "topic": "Vertigem",
    "module": "Clínica Médica",
    "text": "Paciente comparece à consulta relatando vertigem objetiva há três meses, de caráter episódico e remissão espontânea, com duração de segundos. Informa que os sintomas são desencadeados ao deitar-se ou levantar-se da cama. Refere que há dois anos teve um quadro similar. Nega uso de quaisquer medicamentos e outras queixas. Ao exame físico, apresenta pressão arterial de 152 x 96 mmHg deitado e 140 x 92 mmHg em pé. Considerando o quadro apresentado, qual conduta o médico assistente deve adotar?",
    "options": [
      "(A) Orientar o paciente sobre o possível diagnóstico de labirintite e iniciar betaistina 24 mg.",
      "(B) Esclarecer sobre o possível diagnóstico de hipotensão postural e estimular o aumento da ingesta hídrica diária.",
      "(C) Atribuir a vertigem ao possível diagnóstico de hipertensão arterial e iniciar enalapril 10 mg.",
      "(D) Realizar a manobra de Dix-Hallpike e, se positiva, orientar sobre a possível vertigem posicional paroxística benigna."
    ],
    "correctAnswer": 3,
    "explanation": "Vertigem de segundos, desencadeada por mudança de posição da cabeça (deitar e levantar), recorrente e sem outros sintomas: vertigem posicional paroxística benigna. O diagnóstico é confirmado pela manobra de Dix-Hallpike (nistagmo torcional após latência) e o tratamento é a manobra de reposicionamento (Epley).",
    "commentary": "Labirintite e betaistina (A): labirintite causa vertigem contínua por dias, muitas vezes com perda auditiva; betaistina não trata VPPB.\n\nHipotensão postural (B): a queda pressórica foi de apenas 12/4 mmHg (critério: ≥ 20/10 mmHg), e o paciente tem vertigem rotatória, não pré-síncope.\n\nHipertensão (C): não causa vertigem posicional; a PA elevada merece seguimento, mas não explica o quadro.",
    "reference": "Associação Brasileira de Otorrinolaringologia; AAO-HNS Clinical Practice Guideline: BPPV, 2017",
    "tags": [
      "vertigem",
      "VPPB",
      "manobra de Dix-Hallpike"
    ]
  },
  {
    "id": "psugo2025-46",
    "topography": "12",
    "topic": "Cuidados paliativos",
    "module": "Clínica Médica",
    "text": "F.A.N., 72 anos de idade, sexo masculino, é portador de insuficiência cardíaca com fração de ejeção reduzida (classe funcional IV da NYHA), DPOC avançada, e doença renal crônica, estágio 4. Nos últimos 12 meses, ele foi internado quatro vezes por descompensações da insuficiência cardíaca e exacerbações da DPOC, o que resultou em aumento progressivo de sua terapia medicamentosa. Relata efeitos colaterais dos medicamentos, como hipotensão frequente e episódios de tontura, além de perda de peso significativa (15 Kg em 6 meses). Seu último clearance de creatinina foi de 18 mL/min. O paciente está em oxigenoterapia contínua e, mesmo com o uso de diuréticos de alça e broncodilatadores, refere dispneia progressiva mesmo em repouso. Sua pressão arterial é de 92x60 mmHg. O paciente e sua família estão emocionalmente esgotados pelas frequentes hospitalizações e questionam se vale a pena continuar com tratamentos agressivos. A família também relatou preocupações sobre a situação financeira devido aos custos dos tratamentos e hospitalizações frequentes. Seu médico de família, gerente de sua saúde, questiona se as abordagens terapêuticas atuais estão melhorando a qualidade de vida de F.A.N. e considera ajustes na estratégia de tratamento. Com base nos indicadores gerais de saúde, qual é a conduta para o manejo deste paciente?",
    "options": [
      "(A) Manter o tratamento atual e ajustar doses de diuréticos e broncodilatadores para controle dos sintomas; encaminhar para avaliação nefrológica, considerando a possibilidade de iniciar diálise para melhorar a função renal e aliviar a sobrecarga cardíaca, com o objetivo de reduzir hospitalizações e aumentar o tempo de sobrevida.",
      "(B) Priorizar uma abordagem curativa com ventilação não invasiva e ajuste de vasodilatadores para melhorar a perfusão e aliviar a dispneia; considerar internação em centro de terapia intensiva para manejo e avaliação de terapias avançadas, como suporte inotrópico, na tentativa de estabilizar o quadro clínico e proporcionar uma melhora significativa na qualidade de vida.",
      "(C) Iniciar cuidados paliativos focados no alívio de sintomas, priorizando a melhoria da qualidade de vida; discutir com F.A.N. e sua família as opções de manejo, enfatizando a importância do controle da dor e da dispneia, suporte emocional, e um plano de cuidados domiciliares; avaliar a possibilidade de interromper terapias agressivas e manter tratamentos que proporcionem conforto.",
      "(D) Encaminhar para avaliação de transplante cardíaco e pulmonar, considerando a falência terapêutica das intervenções convencionais, embora a idade e as comorbidades possam representar barreiras, o transplante em pacientes idosos com múltiplas doenças tem sido estudado com resultados promissores em casos selecionados."
    ],
    "correctAnswer": 2,
    "explanation": "Idoso com insuficiência cardíaca classe IV, DPOC avançada em oxigenoterapia, DRC estágio 4, perda de peso, internações repetidas e dispneia em repouso apesar do tratamento otimizado: preenche critérios de doença avançada com indicação de cuidados paliativos. A conduta é priorizar conforto e qualidade de vida, com decisão compartilhada com paciente e família, controle de sintomas, suporte emocional e plano de cuidado domiciliar, considerando desintensificar tratamentos.",
    "commentary": "Diálise para melhorar função renal (A): não melhora o prognóstico global nesse contexto e não atende aos objetivos expressos pela família.\n\nUTI e inotrópicos (B): aumentam a carga terapêutica sem perspectiva de melhora significativa.\n\nTransplante cardíaco e pulmonar (D): idade, multimorbidade e DRC avançada contraindicam.",
    "reference": "Academia Nacional de Cuidados Paliativos — Manual de Cuidados Paliativos, 2ª ed.; SPICT-BR",
    "tags": [
      "cuidados paliativos",
      "insuficiência cardíaca",
      "multimorbidade"
    ]
  },
  {
    "id": "psugo2025-47",
    "topography": "7.1",
    "topic": "Insuficiência venosa crônica",
    "module": "Cirurgia",
    "text": "M.LP. 58 anos de idade, sexo feminino, comparece à consulta com queixa de dor e sensação de peso nas pernas, principalmente no final do dia, há aproximadamente 5 anos. Refere que os sintomas pioram com o calor e após longos períodos em pé, aliviando com a elevação das pernas. Ao exame físico, observa-se edema maleolar bilateral, mais pronunciado à direita, presença de veias varicosas calibrosas e hiperpigmentação na região de tornozelos. Os pulsos periféricos são palpáveis. Não há úlceras ativas, mas nota-se uma área cicatrizada de úlcera venosa prévia, tratada há 1 um ano, na perna direita. Com base no quadro clínico e no exame físico, qual é a classe clinica (C) na classificação CEAP e qual é o tratamento sintomático, respectivamente, para este caso?",
    "options": [
      "(A) 2; elevação dos membros inferiores, além de considerar safenectomia bilateral.",
      "(B) 3; uso de flebotônicos, além de anticoagulante oral preventivo para novas úlceras",
      "(C) 4; uso de meias de compressão, flebotônicos e cuidado dermatológico preventivo.",
      "(D) 5; uso de meias de compressão, além de cuidado dermatológico preventivo."
    ],
    "correctAnswer": 3,
    "explanation": "Na classificação CEAP, a presença de úlcera venosa cicatrizada define a classe C5, mesmo com varizes, edema e hiperpigmentação. O tratamento clínico inclui terapia compressiva (meias) para prevenir recidiva e cuidados com a pele.",
    "commentary": "C2 (A): apenas varizes; a paciente já teve úlcera.\n\nC3 (B): edema; e anticoagulação não previne úlcera venosa.\n\nC4 (C): alterações de pele (hiperpigmentação, lipodermatosclerose) sem úlcera; a úlcera cicatrizada a coloca em C5.",
    "reference": "SBACV — Diretrizes para doença venosa crônica; CEAP revisada, 2020",
    "tags": [
      "insuficiência venosa crônica",
      "classificação CEAP",
      "úlcera venosa"
    ]
  },
  {
    "id": "psugo2025-48",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "O Método Clínico Centrado na Pessoa (MCCP) é uma abordagem que valoriza o entendimento integral do paciente e a construção conjunta de planos de cuidado, levando em consideração não apenas a doença, mas também as experiências pessoais e sociais associadas ao paciente, em suas diferentes fases de vida. Um dos princípios do MCCP é:",
    "options": [
      "(A) promover o cuidado aliado aos objetivos de saúde pública, como a redução da mortalidade infantil e a melhoria da saúde materna, a fim de melhorar a qualidade de vida",
      "(B) considerar uma abordagem ampla durante a consulta, abordando os sentimentos, as ideações e as expectativas do paciente, explorando a doença, a saúde e a experiência da doença.",
      "(C) incorporar uma visão integral do paciente que considere o bem-estar e a sustentabilidade, alinhando o cuidado ao desenvolvimento social e ambiental para promover uma vida saudável.",
      "(D) incentivar o paciente a seguir um acompanhamento multiprofissional semestral, assegurando a prevenção, a vacinação e o rastreamento de doenças de forma integrada ao seu cuidado pessoal."
    ],
    "correctAnswer": 1,
    "explanation": "O primeiro componente do Método Clínico Centrado na Pessoa é explorar a saúde, a doença e a experiência da doença: além da investigação clínica, abordar os sentimentos, as ideias, o impacto no funcionamento e as expectativas do paciente (SIFE).",
    "commentary": "Objetivos de saúde pública (A), sustentabilidade e desenvolvimento social (C) e acompanhamento multiprofissional semestral (D): não correspondem a nenhum dos componentes do MCCP, que são explorar doença e experiência da doença, entender a pessoa como um todo, elaborar plano conjunto e fortalecer a relação médico-pessoa.",
    "reference": "Stewart M et al. Medicina centrada na pessoa: transformando o método clínico, 3ª ed.",
    "tags": [
      "método clínico centrado na pessoa",
      "medicina de família",
      "comunicação clínica"
    ]
  },
  {
    "id": "psugo2025-49",
    "topography": "6.1",
    "topic": "Gota",
    "module": "Clínica Médica",
    "text": "Homem de 65 anos de idade, com diagnóstico de gota é trazido à consulta por seu filho, que está preocupado com o estado de saúde do pai e relata não saber como cuidar adequadamente da doença. O filho deseja mais informações sobre a condição e como pode ajudar a prevenir novas crises e cuidar das complicações. Qual é a orientação a ser fornecida ao filho sobre esta doença e sobre os cuidados necessários?",
    "options": [
      "(A) Orientar que familiares de primeiro grau com hiperuricemia devem ser monitorados regularmente com exames laboratoriais; iniciar tratamento profilático se os níveis de ácido úrico estiverem persistentemente elevados.",
      "(B) Evitar dietas restritivas que promovam perda rápida de peso, incentivando a adoção da dieta DASH (Dietary Approach to Stop Hypertension), que é rica em frutas, vegetais e laticínios com baixo teor de gordura.",
      "(C) Explicar que as articulações acometidas pela gota variam em cada individuo, sendo comum o envolvimento de joelhos, tornozelos, mãos e punhos em crises agudas nas fases iniciais da doença.",
      "(D) Orientar que o uso de colchicina, uma medicação de baixo custo e de fácil acesso, é eficaz na prevenção de crises agudas de gota por seu efeito terapêutico hipouricemiante, semelhante ao alopurinol."
    ],
    "correctAnswer": 1,
    "explanation": "Na orientação sobre gota, recomenda-se perda de peso gradual (dietas muito restritivas elevam o ácido úrico por cetose) e padrão alimentar saudável como a dieta DASH, rica em frutas, vegetais e laticínios magros, que reduz o urato sérico.",
    "commentary": "Rastrear familiares (A): hiperuricemia assintomática não é tratada; não há indicação de rastreio e profilaxia em parentes.\n\nArticulações (C): o padrão típico inicial é a monoartrite da primeira metatarsofalângica (podagra); mãos e punhos são mais tardios.\n\nColchicina (D): previne crises por ação anti-inflamatória, mas não reduz o ácido úrico — não é hipouricemiante.",
    "reference": "SBR — Recomendações para o diagnóstico e tratamento da gota, 2023; ACR Guideline for the Management of Gout, 2020",
    "tags": [
      "gota",
      "hiperuricemia",
      "dieta DASH"
    ]
  },
  {
    "id": "psugo2025-50",
    "topography": "7.2",
    "module": "Clínica Médica",
    "text": "Uma paciente de 32 anos de idade, comparece à clinica com queixa de dor, edema e eritema na base da unha do dedo anelar da mão esquerda, iniciado há 3 dias, após remover as cuticulas durante um procedimento de manicure. No exame fisico, observa-se discreto edema periungueal, calor local e presença de uma pequena coleção purulenta ao longo da borda lateral da unha. A paciente está afebril e não há sinais de linfadenopatia regional ou distorção anatômica do dedo. Diante deste quadro, qual é o diagnóstico provável e a conduta terapêutica apropriada, respectivamente?",
    "options": [
      "(A) Paroniquia bacteriana; indicado a drenagem da coleção purulenta e o uso de ácido fusidico 2%, tópico, aplicado 3 vezes ao dia.",
      "(B) Celulite periungueal; indicado o uso de compressas quentes tópicas e ácido fusidico 2%, tópico, aplicado 3 vezes ao dia.",
      "(C) Paroniquia bacteriana; indicado o uso de compressas quentes tópicas e cefalexina 500 mg, 1 comprimido 4 vezes ao dia.",
      "(D) Cetutite periungueal; indicado a drenagem da coleção purulenta e o uso de cefalexina 500 mg. 1 comprimido 4 vezes ao dia."
    ],
    "correctAnswer": 0,
    "explanation": "Inflamação aguda da prega ungueal após retirada de cutícula, com pequena coleção purulenta e sem sinais sistêmicos: paroníquia bacteriana aguda (S. aureus, estreptococos) com abscesso. Havendo coleção, o tratamento é a drenagem, complementada com antibiótico tópico; antibiótico oral fica para celulite associada ou imunossupressão.",
    "commentary": "Celulite (B e D): não há eritema difuso que caracterize celulite, e sim coleção localizada na prega ungueal.\n\nCompressas e cefalexina sem drenar (C): com pus formado, compressas e antibiótico isolado não resolvem; a drenagem é necessária.",
    "reference": "Sociedade Brasileira de Dermatologia; Rockwell PG. Acute and chronic paronychia, Am Fam Physician 2001",
    "tags": [
      "paroníquia",
      "abscesso",
      "dermatologia"
    ]
  },
  {
    "id": "psugo2025-51",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Em 05 de julho de 2024, a Sociedade Brasileira de Diabetes (SBD) divulgou um novo capitulo, denominado \"Diagnóstico de diabetes mellitus\". Esse adendo à diretriz atual de 2024 apresenta novos conceitos diagnósticos que caracterizam como portadores de",
    "options": [
      "(A) perfil glicémico normal, pacientes com glicemia de jejum e hemoglobina glicada normais e que, apresentando 3 ou mais fatores de risco. possuam glicemia menor que 209 mg/dL na 1ª hora no teste de tolerância à glicose por via oral.",
      "(B) pré-diabetes, pacientes com glicemia de jejum e hemoglobina glicada normais e que, apresentando 3 ou mais fatores de risco, possuam glicemia de 155 a 208 mg/dl na 1ª hora no teste de tolerância à glicose por via oral.",
      "(C) diabetes, pacientes com glicemia acima de 155 mg/dL na 1ª hora no teste de tolerância à glicose por via oral.",
      "(D) diabetes, pacientes com glicemia de jejum e hemoglobina glicada normais e que, apresentando 3 ou mais fatores de risco, possuam glicemia ≥200 mg/dL na 1ª hora no teste de tolerância à glicose por via oral em duas testagens."
    ],
    "correctAnswer": 1,
    "explanation": "O capítulo de 2024 da SBD incorporou a glicemia de 1 hora no TOTG: em pessoas com glicemia de jejum e HbA1c normais e 3 ou mais fatores de risco, glicemia de 1 h entre 155 e 208 mg/dL define pré-diabetes, e ≥ 209 mg/dL define diabetes.",
    "commentary": "Perfil normal com 1 h < 209 (A): valores de 155–208 mg/dL já são pré-diabetes.\n\nDiabetes com 1 h > 155 (C): 155 é o limite de pré-diabetes, não de diabetes.\n\nDiabetes com 1 h ≥ 200 em duas testagens (D): o ponto de corte de diabetes na 1ª hora é 209 mg/dL.",
    "reference": "Sociedade Brasileira de Diabetes — Diagnóstico de diabetes mellitus (Diretriz 2024, capítulo de julho de 2024)",
    "tags": [
      "diabetes mellitus",
      "pré-diabetes",
      "TOTG de 1 hora"
    ]
  },
  {
    "id": "psugo2025-52",
    "topography": "7.2",
    "topic": "Herpes-zóster",
    "module": "Clínica Médica",
    "text": "Leia o relato do caso clinico a seguir. Paciente J.C.M., masculino, 63 anos de idade, casado, pedreiro, sedentário, nega comorbidades, nega alergia a medicamentos, nega etilismo, nega tabagismo e nega consumo de outras drogas. S1. Paciente relata há 3 dias (menos de 72 horas de evolução) dor moderada e ardor no lado direito do tórax, seguido de eritema e posterior alteração de relevo na pele da região dolorosa, acompanhada de cefaleia e mal estar. Refere ainda, na localização afetada, prurido pra leve ora moderado. Não teve episódios parecidos na vida. O1. Observa-se eritema e múltiplas vesículas agrupadas sobre uma base eritematosa, com distribuição dermatomal em topografia torácica direita, sem cruzar a linha média. Algumas lesões com evoluções para pústulas, não se observam crostas. Com base nas informações apresentadas, qual é o complemento do registro do \"A\" e \"P\" neste modelo?",
    "options": [
      "(A) A1. Herpes simples. P1. Inicio aciclovir 200 mg 1 comprimido cinco vezes ao dia por 7 dias, lidocaina tópica gel (2%) para aplicar na área afetada de quatro a seis vezes ao dia objetivando alívio da dor e paracetamol 750 mg 1 comprimido quatro vezes ao dia.",
      "(B) A1 Herpes-zoster. P1. Infsio aciclovir tópico (5%) para aplicar na área afetada cinco vezes ao dia, betametasona creme (0,1%) para aplicar de duas a três vezes ao dia por 7 dias ou até obter melhora e ibuprofeno 400 mg 1 cápsula 4 vezes ao dia.",
      "(C) A1. Herpes-zoster. P1. Inicio valaciclovir 500 mg 2 comprimidos três vezes ao dia por 7 dias, lidocaina tópica gel (2%) para aplicar na área afetada de quatro a seis vezes ao dia objetivando alívio da dor e paracetamol 750 mg 1 comprimido 4 vezes ao dia.",
      "(D) A1. Herpes simples. P1. Inicio aciclovir tópico (5%) para aplicar na área afetada cinco vezes ao dia, betametasona creme (0,1%) para aplicar de duas a três vezes ao dia por 7 dias ou até obter melhora e ibuprofeno 400 mg 1 cápsula 4 vezes ao dia,"
    ],
    "correctAnswer": 2,
    "explanation": "Dor e ardor em hemitórax seguidos de vesículas agrupadas sobre base eritematosa em distribuição dermatomal unilateral, sem cruzar a linha média: herpes-zóster. Com menos de 72 horas de lesões e idade > 50 anos, está indicado antiviral oral — valaciclovir 1 g de 8/8 h por 7 dias (ou aciclovir 800 mg 5x/dia) —, além de analgesia.",
    "commentary": "Herpes simples (A e D): não segue dermátomo; e aciclovir 200 mg é dose de herpes simples, insuficiente para zóster.\n\nAciclovir tópico e corticoide tópico (B): antiviral tópico não tem papel no zóster, e corticoide tópico não é indicado.",
    "reference": "Sociedade Brasileira de Dermatologia — Consenso de herpes-zóster; Ministério da Saúde — RENAME",
    "tags": [
      "herpes-zóster",
      "valaciclovir",
      "registro SOAP"
    ]
  },
  {
    "id": "psugo2025-53",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "A tabela a seguir apresenta o Número Necessário para Dano (NNH), do inglês number needed to harm, e a eficácia do fármaco sumatriptana em relação ao placebo.\n\n• Sumatriptana subcutânea 6 mg: NNH 3; ganho terapêutico em relação ao placebo 51%\n• Sumatriptana oral 100 mg: NNH 6; ganho terapêutico em relação ao placebo 31%\n\nUtilizando os dados da tabela e considerando um cenário no qual se valorizem a aplicabilidade da Medicina Baseada em Evidências (MBE) no tópico do Tratamento, os aspectos do Método Clínico Centrado na Pessoa (MCCP), bem como do tratamento da enxaqueca, a conduta do médico é",
    "options": [
      "(A) informar o paciente sobre o potencial maior beneficio no abortamento da crise de migrânea com a apresentação subcutânea e, também, da menor incidência de colaterais em relação ao oral.",
      "(B) prescrever prontamente a apresentação subcutânea já que a maior eficácia para abortamento da crise de migrânea sempre será desejável neste cenário.",
      "(C) informar o paciente sobre o potencial maior beneficio em relação ao abortamento da crise de migrânea com a apresentação subcutânea, todavia ponderar sua maior incidência de colaterais em relação ao oral.",
      "(D) prescrever prontamente a apresentação oral já que, mesmo com incidência de efeitos colaterais maior, evitar o medicamento injetável sempre é desejável neste cenário."
    ],
    "correctAnswer": 2,
    "explanation": "Pela tabela, a sumatriptana subcutânea tem maior ganho terapêutico (51% contra 31%), mas NNH de 3 — a cada 3 pacientes tratados, um tem efeito adverso a mais que com placebo —, contra NNH de 6 da via oral. Integrando evidência e preferências do paciente (MCCP), o médico apresenta o benefício maior da via subcutânea e pondera os efeitos colaterais mais frequentes, decidindo em conjunto.",
    "commentary": "Menos efeitos colaterais com a via subcutânea (A): é o contrário; NNH menor significa dano mais frequente.\n\nPrescrever a subcutânea prontamente (B) e a oral prontamente (D): ambas decidem pelo paciente, sem compartilhar a decisão; além disso, a D afirma erroneamente que a via oral tem mais efeitos colaterais.",
    "reference": "Tratado de Medicina de Família e Comunidade — Medicina baseada em evidências; Cochrane: Sumatriptan for acute migraine attacks in adults, 2012",
    "tags": [
      "medicina baseada em evidências",
      "NNH",
      "enxaqueca",
      "decisão compartilhada"
    ]
  },
  {
    "id": "psugo2025-54",
    "topography": "6.1",
    "module": "Clínica Médica",
    "text": "A sindrome dolorosa miofascial é, provavelmente, a principal causa de dor musculoesquelética. Nessa condição, a dor muscular regional está associada à presença de um ou mais pontos de gatilho definidos por três critérios fundamentais, que são:",
    "options": [
      "(A) hipotonia muscular, sensibilidade dolorosa aumentada em um ponto do músculo e reproçdução da dor do paciente á contração voluntária do músculo.",
      "(B) banda rigida no músculo, sensibilidade dolorosa aumentada em um ponto da faixa tensa e reprodução da dor do paciente à palpação do músculo.",
      "(C) presença de edema no músculo, sensibilidade dolorosa difusa na área afetada e limitação da ampitude do movimento da musculatura acometida.",
      "(D) hipertonia muscular, sensibilidade dolorosa aumentada em um ponto da faixa tensa e sinais autonómicos como eritema cutâneo, lacrimejamento ou piloereção."
    ],
    "correctAnswer": 1,
    "explanation": "Os três critérios essenciais do ponto-gatilho miofascial são: banda tensa (rígida) palpável no músculo, ponto de sensibilidade aumentada dentro dessa banda e reprodução da dor referida do paciente à compressão (palpação) do ponto.",
    "commentary": "Hipotonia (A): o achado é banda tensa, e a dor é reproduzida pela palpação, não pela contração.\n\nEdema e dor difusa (C): a dor miofascial é localizada em pontos, sem edema.\n\nSinais autonômicos (D): podem ocorrer, mas não estão entre os critérios essenciais.",
    "reference": "Travell & Simons — Myofascial Pain and Dysfunction: The Trigger Point Manual; SBED",
    "tags": [
      "síndrome dolorosa miofascial",
      "ponto-gatilho",
      "dor musculoesquelética"
    ]
  },
  {
    "id": "psugo2025-55",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Clínica Médica",
    "text": "Segundo a Diretriz Brasileira de Hipertensão (2020), para o hipertenso estágio 1 de alto risco cardiovascular, a farmacoterapia inicial e o alvo pressórico são, respectivamente,",
    "options": [
      "(A) dupla e <130 X 80 mmHg.",
      "(B) monoterapia e <140 X 90 mmHg.",
      "(C) dupla e <140 x 90 mmHg.",
      "(D) monoterapia e <130 X 80 mmHg."
    ],
    "correctAnswer": 0,
    "explanation": "A Diretriz Brasileira de Hipertensão de 2020 recomenda iniciar com combinação dupla de fármacos na maioria dos hipertensos, incluindo estágio 1 de alto risco cardiovascular, com meta < 130/80 mmHg para os pacientes de alto risco.",
    "commentary": "Monoterapia (B e D): reservada a estágio 1 de baixo risco, pré-hipertensos de alto risco ou idosos frágeis.\n\nMeta < 140/90 (C): é a meta para baixo e moderado risco; no alto risco o alvo é < 130/80 mmHg.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial — 2020 (Arq Bras Cardiol 2021;116(3):516-658)",
    "tags": [
      "hipertensão arterial",
      "meta pressórica",
      "terapia combinada"
    ]
  },
  {
    "id": "psugo2025-56",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Segundo o \"Standards of Care in Diabetes-2024\" da American Diabetes Association, pode-se objetivar metas diferentes de hemoglobina glicada no diabético a depender de suas caracteristicas. No diabético",
    "options": [
      "(A) jovem e com grande expectativa de vida, niveis mais restritos como <5,5% podem ser desejáveis.",
      "(B) idoso e frágil, níveis mais altos como <7% são tolerados visando diminuir a polifarmácia.",
      "(C) jovem e com grande expectativa de vida, niveis mais restritos como <6,4% podem ser desejáveis.",
      "(D) idoso e frágil, níveis mais altos como <9% são tolerados visando diminuir a polifarmácia."
    ],
    "correctAnswer": 2,
    "explanation": "A ADA (Standards of Care 2024) recomenda meta geral de HbA1c < 7%, admitindo metas mais estritas (< 6,5%) em jovens com longa expectativa de vida, sem hipoglicemia e com poucos fármacos. A alternativa que expressa a meta mais rígida aceitável é < 6,4%.",
    "commentary": "< 5,5% (A): é nível de não diabético; buscá-lo aumenta o risco de hipoglicemia.\n\nIdoso frágil < 7% (B): é a meta geral, não uma meta afrouxada.\n\nIdoso frágil < 9% (D): para idosos com saúde muito comprometida a ADA aceita < 8,0% (ou evitar sintomas), e não < 9%.",
    "reference": "American Diabetes Association — Standards of Care in Diabetes 2024, seções 6 e 13",
    "tags": [
      "diabetes mellitus",
      "hemoglobina glicada",
      "metas glicêmicas"
    ]
  },
  {
    "id": "psugo2025-57",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "Um médico de família aplica raciocínio bayesiano e o diagnóstico probabilistico em situações potencialmente não letais e de baixo risco de sequelaridade. Em atendimento a um paciente apresentando corrimento vaginal, coletou a informação de um corrimento branco grumoso, com prurido e ausência de odor fétido. Ao checar no tratado de sua especialidade, observou um Likelihood Ratio positivo (LR+) de 23,1 para candidiase vulvovaginal, mediante esses achados. Considerando a prevalência de 26% da doença na comunidade e utilizando o normograma de Fagan, qual foi, aproximadamente, a probabilidade pós-teste encontrada?",
    "options": [
      "(A) 56%.",
      "(B) 63%.",
      "(C) 89%.",
      "(D) 100%."
    ],
    "correctAnswer": 2,
    "explanation": "Pelo nomograma de Fagan (ou pelo cálculo): chance pré-teste = 0,26/0,74 ≈ 0,35; chance pós-teste = 0,35 × 23,1 ≈ 8,1; probabilidade pós-teste = 8,1/9,1 ≈ 0,89, isto é, cerca de 89%.",
    "commentary": "56% (A) e 63% (B): subestimam o efeito de uma razão de verossimilhança tão alta (> 10).\n\n100% (D): nenhum achado clínico leva a certeza absoluta; a probabilidade pós-teste é sempre < 100%.",
    "reference": "Fletcher RH. Epidemiologia Clínica, 5ª ed.; Tratado de Medicina de Família e Comunidade — Raciocínio clínico",
    "tags": [
      "razão de verossimilhança",
      "nomograma de Fagan",
      "probabilidade pós-teste",
      "candidíase vulvovaginal"
    ],
    "image": "/images/psugo2025-57.webp"
  },
  {
    "id": "psugo2025-58",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Clínica Médica",
    "text": "A rotina de exames de análises clinicas para o hipertenso, segundo a Diretriz Brasileira de Hipertensão (2020), constitui-se de:",
    "options": [
      "(A) hemograma, sódio, potássio, lipidograma, glicemia de jejum, hemoglobina glicada, creatinina (para estimativa da taxa de filtração glomerular), ácido úrico e elementos anormais do sedimento urinário.",
      "(B) potássio, lipidograma, glicemia de jejum, hemoglobina glicada, creatinina (para estimativa da taxa de filtração glomerular), ácido úrico e elementos anormais do sedimento urinário.",
      "(C) sódio, potássio, lipidograma, glicemia de jejum, hemoglobina glicada, ureia, creatinina (para estimativa da taxa de filtração glomerular), ácido úrico e elementos anormais do sedimento urinário.",
      "(D) hemograma, potássio, lipidograma, glicemia de jejum, hemoglobina glicada, ureia, creatinina (para estimativa da taxa de filtração glomerular), ácido úrico e elementos anormais do sedimento urinário."
    ],
    "correctAnswer": 1,
    "explanation": "A rotina laboratorial do hipertenso na diretriz de 2020 inclui: potássio, glicemia de jejum e HbA1c, creatinina com estimativa da TFG, colesterol total, HDL e triglicerídeos (lipidograma), ácido úrico e urina (elementos anormais e sedimento), além do ECG.",
    "commentary": "Alternativas A, C e D: incluem hemograma, sódio ou ureia, que não fazem parte da avaliação de rotina recomendada.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial — 2020",
    "tags": [
      "hipertensão arterial",
      "avaliação laboratorial",
      "rastreio de lesão de órgão-alvo"
    ]
  },
  {
    "id": "psugo2025-59",
    "topography": "3.1",
    "topic": "Úlcera péptica",
    "module": "Saúde Coletiva",
    "text": "Paciente se apresentou em consulta com quadro de epigastralgia, queimação epigástrica, empachamento pós-prandial desconfortável saciedade precoce. Negou pirose e regurgitação; embora apresentara perda de peso não intencional recente. Ao ser submetido à endoscopia digestiva alta (EDA) apresentou úlcera gástrica, sem mais alterações. Teste respiratório com ureia negativo. De acordo com essas informações, o diagnóstico e o nível de prevenção, segundo Leavell e Clark (1976), aplicado ao fazer a EDA são, respectivamente,",
    "options": [
      "(A) Dispepsia funcional e prevenção terciária.",
      "(B) Dispepsia orgânica e prevenção terciária",
      "(C) Dispepsia funcional e prevenção secundária.",
      "(D) Dispepsia orgânica e prevenção secundária"
    ],
    "correctAnswer": 3,
    "explanation": "Dispepsia com úlcera gástrica identificada na endoscopia é dispepsia orgânica (há causa estrutural). Realizar a endoscopia diante de sinais de alarme (perda de peso) busca diagnóstico precoce de doença já presente — prevenção secundária na classificação de Leavell e Clark.",
    "commentary": "Dispepsia funcional (A e C): só é diagnosticada quando a endoscopia não mostra causa estrutural.\n\nPrevenção terciária (A e B): refere-se à reabilitação e à limitação de sequelas de doença estabelecida, não ao diagnóstico.",
    "reference": "Leavell HR, Clark EG. Medicina Preventiva, 1976; Critérios de Roma IV; FBG — Consenso de dispepsia",
    "tags": [
      "dispepsia",
      "úlcera gástrica",
      "níveis de prevenção"
    ]
  },
  {
    "id": "psugo2025-60",
    "topography": "6.1",
    "topic": "Fibromialgia",
    "module": "Clínica Médica",
    "text": "O tratamento farmacológico da fibromialgia inclui diferentes classes de fármacos, tais como, anticonvulsivantes, antidepressivos e relaxantes musculares, como opções primárias e secundárias. Para o tratamento desta doença, quais são as opções que correspondem, respectivamente, a essas classes?",
    "options": [
      "(A) Carbamazepina, duloxetina e amitriptilina.",
      "(B) Pregabalina, venlafaxina e amitriptilina.",
      "(C) Pregabalina, amitriptilina e ciclobenzaprina.",
      "(D) Gabapentina, duloxetina e carisoprodol."
    ],
    "correctAnswer": 2,
    "explanation": "Na fibromialgia, os fármacos com melhor evidência são: anticonvulsivante — pregabalina (ou gabapentina); antidepressivo — amitriptilina (ou duloxetina, milnaciprano); relaxante muscular — ciclobenzaprina. A alternativa C traz um representante correto de cada classe, na ordem pedida.",
    "commentary": "Carbamazepina (A): não tem eficácia na fibromialgia; e amitriptilina não é relaxante muscular.\n\nVenlafaxina e amitriptilina (B): a terceira deveria ser relaxante muscular, e amitriptilina é antidepressivo.\n\nCarisoprodol (D): não é opção recomendada na fibromialgia.",
    "reference": "SBR — Recomendações para o tratamento da fibromialgia, 2017; EULAR revised recommendations, 2017",
    "tags": [
      "fibromialgia",
      "pregabalina",
      "amitriptilina",
      "ciclobenzaprina"
    ]
  },
  {
    "id": "psugo2025-61",
    "topography": "2.1",
    "topic": "DPOC",
    "module": "Clínica Médica",
    "text": "Paciente, 56 anos de idade, feminino, aposentada, queixa de dispneia e tosse produtiva há muito tempo. Relata piora da dispneia e sensação de abafamento torácico há 8 dias e da tosse produtiva (escarro mucoide) há 30 dias. Negou febre. Negou queixas de outros sistemas. Negou antecedente de doença pulmonar pessoal ou familiar. A paciente é tabagista 40a/maço e traz espirometria realizada há 6 meses com laudo de distúrbio ventilatório obstrutivo moderado e prova broncodilatadora negativa. Ao exame físico observou-se murmúrio vesicular diminuído e roncos discretos inspiratórios e expiratórios, ausência de outros achados pertinentes. Sinais vitais: frequência respiratória = 22 ipm, FC = 85 bpm, PA = 128/84 mmHg, oximetria de pulso em ar ambiente = 94%. Relata uso de tiotrópio e formoterol há 6 meses. Qual é o diagnóstico dessa paciente?",
    "options": [
      "(A) DPOC em tratamento, exacerbação leve.",
      "(B) DPOC sem tratamento, estável.",
      "(C) DPOC em tratamento, exacerbação moderada.",
      "(D) DPOC em tratamento, estável."
    ],
    "correctAnswer": 0,
    "explanation": "Tabagista com DPOC já em tratamento (LAMA + LABA) apresenta piora da dispneia e da tosse há 8 dias, sem febre, com saturação de 94% e FR 22. É uma exacerbação; segundo o GOLD, é leve quando tratada apenas com broncodilatador de curta ação, e moderada quando exige corticoide oral e/ou antibiótico.",
    "commentary": "Sem tratamento e estável (B) e estável (D): há piora aguda dos sintomas — é exacerbação.\n\nExacerbação moderada (C): não há critérios que indiquem corticoide ou antibiótico (sem escarro purulento, sem gravidade).",
    "reference": "GOLD Report 2024; SBPT — Diretrizes de DPOC",
    "tags": [
      "DPOC",
      "exacerbação",
      "GOLD"
    ],
    "alert": "Gabarito discutível: a gravidade da exacerbação no GOLD é definida pelo tratamento necessário (leve = só broncodilatador de curta ação); classificar antes de decidir a conduta é circular. A banca considerou leve pela ausência de sinais de gravidade."
  },
  {
    "id": "psugo2025-62",
    "topography": "2.1",
    "topic": "DPOC",
    "module": "Clínica Médica",
    "text": "Paciente, 56 anos de idade, feminino, aposentada, queixa de dispneia e tosse produtiva há muito tempo. Relata piora da dispneia e sensação de abafamento torácico há 8 dias e da tosse produtiva (escarro mucoide) há 30 dias. Negou febre. Negou queixas de outros sistemas. Negou antecedente de doença pulmonar pessoal ou familiar. A paciente é tabagista 40a/maço e traz espirometria realizada há 6 meses com laudo de distúrbio ventilatório obstrutivo moderado e prova broncodilatadora negativa. Ao exame físico observou-se murmúrio vesicular diminuído e roncos discretos inspiratórios e expiratórios, ausência de outros achados pertinentes. Sinais vitais: frequência respiratória = 22 ipm, FC = 85 bpm, PA = 128/84 mmHg, oximetria de pulso em ar ambiente = 94%. Relata uso de tiotrópio e formoterol há 6 meses. Qual conduta médica deve ser orientada para essa paciente?",
    "options": [
      "(A) Suspender a medicação em uso, orientar parar de fumar e iniciar corticoide inalatório por 7 dias.",
      "(B) Suspender a medicação em uso, orientar parar de fumar posteriormente, iniciar β2 agonista de curta ação inalatório por 7 dias.",
      "(C) Manter a medicação em uso, orientar parar de fumar, adicionar corticoide inalatório por 7 dias",
      "(D) Manter a medicação em uso, orientar parar de fumar, adicionar β2 agonista de curta ação inalatório por 7 dias."
    ],
    "correctAnswer": 3,
    "explanation": "Na exacerbação leve de DPOC, mantém-se a terapia de manutenção (LAMA + LABA), reforça-se a cessação do tabagismo e acrescenta-se broncodilatador de curta ação inalatório (salbutamol, com ou sem ipratrópio) enquanto durarem os sintomas.",
    "commentary": "Suspender a manutenção (A e B): a terapia broncodilatadora de longa ação não deve ser interrompida na exacerbação.\n\nCorticoide inalatório por 7 dias (A e C): quando há corticoide na exacerbação, é sistêmico (prednisona 40 mg por 5 dias), e isso a tornaria moderada; ICS em curso curto não é conduta.",
    "reference": "GOLD Report 2024; SBPT — Diretrizes de DPOC",
    "tags": [
      "DPOC",
      "exacerbação",
      "broncodilatador de curta ação",
      "tabagismo"
    ]
  },
  {
    "id": "psugo2025-63",
    "topography": "6.1",
    "topic": "Síndrome de Sjögren",
    "module": "Clínica Médica",
    "text": "Paciente, sexo feminino, 35 anos de idade, apresenta púrpura de membros inferiores associada à mononeurite múltipla e pneumopatia intersticial não especifica (PINE). Na investigação foi encontrado fator reumatoide 88 UI (VR<14UI), anti-Ro 240 UI (reagente), anti-La, anti-Sm, anti-RNP e anti-DNA não são reagentes e hipergamaglobulinemia policional. Biopsia de glândula sublingual mostra sialoadenite linfocitica focal, com focus score = 2. Qual é o diagnóstico?",
    "options": [
      "(A) Doença por IgG4.",
      "(B) Artrite reumatoide.",
      "(C) Doença de Sjogren.",
      "(D) Crioglobulinemia mista."
    ],
    "correctAnswer": 2,
    "explanation": "Anti-Ro positivo, fator reumatoide alto, hipergamaglobulinemia e biópsia de glândula salivar menor com sialadenite linfocítica focal (focus score ≥ 1) somam 6 pontos nos critérios ACR/EULAR 2016 (são necessários ≥ 4): doença de Sjögren. Púrpura, mononeurite múltipla e pneumopatia intersticial são manifestações extraglandulares.",
    "commentary": "Doença por IgG4 (A): a histologia típica é infiltrado plasmocitário IgG4+ com fibrose estoriforme, sem anti-Ro.\n\nArtrite reumatoide (B): FR positivo é inespecífico; não há artrite descrita.\n\nCrioglobulinemia mista (D): pode causar púrpura e neuropatia (e ocorrer no próprio Sjögren), mas a biópsia salivar e o anti-Ro fecham Sjögren.",
    "reference": "Critérios de classificação ACR/EULAR 2016 para síndrome de Sjögren; SBR — Recomendações para Sjögren, 2019",
    "tags": [
      "síndrome de Sjögren",
      "anti-Ro",
      "reumatologia"
    ]
  },
  {
    "id": "psugo2025-64",
    "topography": "6.1",
    "topic": "Esclerose sistêmica",
    "module": "Clínica Médica",
    "text": "Paciente, sexo feminino, 45 anos de idade, há 1 ano vem apresentando tosse seca, sendo que há 6 meses houve piora, evoluindo com dispneia aos esforços. Nega comorbidades como hipertensão arterial sistêmica, diabetes e dislipidemia. Ao exame apresenta edema difuso nas mãos, presença de fenômeno de Raynaud, telangiectasias em face e microcicatrizes em polpas digitais. Ausculta pulmonar apresenta estertores crepitantes em bases pulmonares. Qual é o anticorpo associado ao caso clínico?",
    "options": [
      "(A) Anti-Ro.",
      "(B) Anti-centrômero.",
      "(C) Anti-Scl70.",
      "(D) Ant-Sm."
    ],
    "correctAnswer": 2,
    "explanation": "Raynaud, edema de mãos (puffy hands), telangiectasias faciais, microcicatrizes em polpas digitais e doença intersticial pulmonar (tosse seca, dispneia, crepitantes em bases): esclerose sistêmica, forma difusa com acometimento pulmonar. O anticorpo associado é o anti-Scl-70 (antitopoisomerase I).",
    "commentary": "Anti-Ro (A): associa-se a Sjögren e lúpus neonatal/cutâneo subagudo.\n\nAnticentrômero (B): marca a forma limitada (CREST), mais associada a hipertensão pulmonar que a fibrose.\n\nAnti-Sm (D): é específico de lúpus.",
    "reference": "Critérios ACR/EULAR 2013 para esclerose sistêmica; SBR",
    "tags": [
      "esclerose sistêmica",
      "anti-Scl-70",
      "doença pulmonar intersticial"
    ]
  },
  {
    "id": "psugo2025-65",
    "topography": "6.1",
    "topic": "Osteoporose",
    "module": "Clínica Médica",
    "text": "Paciente, sexo feminino, 56 anos de idade, tem diagnóstico de lúpus eritematoso sistêmico com envolvimento cutâneo-articular-renal há 40 anos. Fez uso de pulso de metilprednisolona e ciclofosfamida. Atualmente em uso de hidroxicloroquina 400 mg/dia e prednisona 5 mg/dia (faz uso desde o diagnóstico). É tabagista 36 anos/maço, nega exercício físico. Os resultados dos exames complementares mostram:\n\n• Hemoglobina: 12 g/dL (VR: 11,5–15,5)\n• Leucócitos: 4.400/mm³ (VR: 3.600–11.000)\n• Plaquetas: 150.000/mm³ (VR: 150.000–400.000)\n• Creatinina: 1,8 mg/dL (VR: 0,6–1,1)\n• Taxa de filtração glomerular estimada: 28 mL/min (VR: > 90)\n• Cálcio: 10,0 mg/dL (VR: 8,4–10,6)\n• 25(OH)vitamina D: 20,0 ng/mL (VR: 20–60)\n\nDensitometria óssea:\n• Coluna lombar L1-L4: DMO 0,844 g/cm²; T-score −3,0; Z-score −2,0\n• Colo do fêmur: DMO 0,860 g/cm²; T-score −1,3; Z-score −1,1\n• Fêmur total: DMO 0,863 g/cm²; T-score −1,2; Z-score −1,0\n\nDe acordo com o relato do caso e com os dados apresentados, qual é a recomendação para o caso?",
    "options": [
      "(A) Cálcio e vitamina D.",
      "(B) Cálcio, vitamina D e alendronato de sódio.",
      "(C) Cálcio, vitamina D e ácido zoledrônico.",
      "(D) Cálcio, vitamina D e denosumabe."
    ],
    "correctAnswer": 3,
    "explanation": "Corticoterapia crônica, tabagismo e T-score de −3,0 na coluna: osteoporose com indicação de tratamento. A TFG de 28 mL/min contraindica bisfosfonatos (alendronato se TFG < 35; zoledronato se < 35). O denosumabe não tem eliminação renal e pode ser usado, associado a cálcio e vitamina D (com correção da insuficiência de vitamina D).",
    "commentary": "Só cálcio e vitamina D (A): insuficiente diante de osteoporose densitométrica em uso de corticoide.\n\nAlendronato (B) e ácido zoledrônico (C): contraindicados com TFG < 30–35 mL/min.",
    "reference": "SBR — Recomendações para osteoporose induzida por glicocorticoide; ACR Guideline for Glucocorticoid-Induced Osteoporosis, 2022",
    "tags": [
      "osteoporose",
      "lúpus eritematoso sistêmico",
      "denosumabe",
      "doença renal crônica"
    ]
  },
  {
    "id": "psugo2025-66",
    "topography": "1.1",
    "topic": "Demências",
    "module": "Clínica Médica",
    "text": "É uma Red Flag (bandeira vermelha) no diagnóstico de Doença de Alzheimer.",
    "options": [
      "(A) Logopenia",
      "(B) Agnosia",
      "(C) Propasognosia",
      "(D) Alucinações"
    ],
    "correctAnswer": 3,
    "explanation": "Alucinações (sobretudo visuais) no início do quadro demencial são bandeira vermelha contra Doença de Alzheimer típica e sugerem demência com corpos de Lewy, além de causas secundárias (delirium, drogas).",
    "commentary": "Logopenia (A): é uma forma de apresentação atípica da própria Doença de Alzheimer (afasia logopênica).\n\nAgnosia (B) e prosopagnosia (C): ocorrem na Doença de Alzheimer, inclusive na variante posterior (atrofia cortical posterior).",
    "reference": "Academia Brasileira de Neurologia — Diagnóstico de Doença de Alzheimer no Brasil, 2022; NIA-AA",
    "tags": [
      "doença de Alzheimer",
      "demência",
      "demência com corpos de Lewy"
    ]
  },
  {
    "id": "psugo2025-67",
    "topography": "1.1",
    "topic": "Esclerose múltipla",
    "module": "Clínica Médica",
    "text": "Qual vírus é, reconhecidamente, envolvido com a gênese da Esclerose Múltipla?",
    "options": [
      "(A) Epstein-Baar",
      "(B) Citomegalovirus",
      "(C) Herpes simples",
      "(D) Herpes Zoster"
    ],
    "correctAnswer": 0,
    "explanation": "O vírus Epstein-Barr é o agente infeccioso mais associado à esclerose múltipla: estudos de coorte mostram aumento de cerca de 30 vezes do risco após a soroconversão, e praticamente todos os pacientes são soropositivos.",
    "commentary": "Citomegalovírus (B), herpes simples (C) e herpes-zóster (D): não têm associação causal estabelecida com a esclerose múltipla; o CMV até parece ter relação inversa.",
    "reference": "Bjornevik K et al. Science 2022;375:296-301; Academia Brasileira de Neurologia",
    "tags": [
      "esclerose múltipla",
      "Epstein-Barr",
      "neurologia"
    ]
  },
  {
    "id": "psugo2025-68",
    "topography": "1.1",
    "module": "Clínica Médica",
    "text": "Dentre as doenças renais cisticas de caráter genético, a presença de cistos renais múltiplos, angiomiolipomas renais, angiofibromas de fronte, rabdomioma cardiaco, linfangioleiomiomatose e lesões cutâneas em confete são critérios diagnóstico para qual doença?",
    "options": [
      "(A) Doença de Fabry (DF).",
      "(B) Complexo esclerose tuberosa (CET).",
      "(C) Doença renal policística autossômica dominante (DRPAD).",
      "(D) Rim esponja medular (REM)."
    ],
    "correctAnswer": 1,
    "explanation": "Cistos renais, angiomiolipomas, angiofibromas faciais, rabdomioma cardíaco, linfangioleiomiomatose e lesões cutâneas em confete são critérios diagnósticos do complexo esclerose tuberosa (mutações TSC1/TSC2).",
    "commentary": "Doença de Fabry (A): doença lisossômica com angioqueratomas, acroparestesias e proteinúria.\n\nDRPAD (C): cistos renais múltiplos e hepáticos, aneurismas cerebrais, sem angiomiolipomas ou lesões cutâneas.\n\nRim esponja medular (D): ectasia de ductos coletores, com nefrocalcinose; não é sindrômica.",
    "reference": "International Tuberous Sclerosis Complex Consensus Conference, 2021",
    "tags": [
      "esclerose tuberosa",
      "angiomiolipoma",
      "doença renal cística"
    ]
  },
  {
    "id": "psugo2025-69",
    "topography": "4.1",
    "topic": "Pielonefrite",
    "module": "Clínica Médica",
    "text": "Mulher, 24 anos de idade, estudante universitária, vida sexual ativa. Desenvolveu febre (39°C), dor lombar direita, apesar de ter tomado nitrofurantoina por três dias, prescrita empiricamente pelo profissional do pronto-socorro devido à sintomas de cistite. Foi solicitado urocultura enquanto aguarda o resultado. Recomenda-se, para o tratamento empirico de pielonefrite aguda,",
    "options": [
      "(A) aguardar o resultado da urocultura e mante a nitrofurantoina por via oral",
      "(B) trocar a nitrofurantoina por amoxacilina/clavulonato 500/125 mg por via oral, 7dias.",
      "(C) iniciar ciprofloxacin 500 mg de 12/12h, via oral por 7 dias.",
      "(D) suspender nitrofurantoina e iniciar ceftriaxoral 2,0g endovenoso por 7 dias."
    ],
    "correctAnswer": 2,
    "explanation": "Febre e dor lombar durante nitrofurantoína para cistite: pielonefrite aguda (falha também porque a nitrofurantoína não atinge nível tecidual renal). Em paciente estável, sem critérios de internação, o tratamento ambulatorial empírico é fluoroquinolona — ciprofloxacino 500 mg 12/12 h por 7 dias — após colher urocultura.",
    "commentary": "Manter nitrofurantoína (A): não é eficaz para infecção do parênquima renal.\n\nAmoxicilina-clavulanato (B): betalactâmicos orais são menos eficazes e exigem cursos mais longos (10–14 dias).\n\nCeftriaxona EV por 7 dias (D): indicada se houver necessidade de internação; a paciente pode ser tratada por via oral.",
    "reference": "IDSA — Guideline for acute uncomplicated cystitis and pyelonephritis, 2011; SBU/SBI — Diretrizes de ITU",
    "tags": [
      "pielonefrite aguda",
      "infecção urinária",
      "ciprofloxacino"
    ]
  },
  {
    "id": "psugo2025-70",
    "topography": "4.1",
    "topic": "Doença renal crônica",
    "module": "Clínica Médica",
    "text": "Paciente com doença renal crônica por doença renal diabética, estágio G3bA2, apresenta deficiência de ferro. Esta deficiência, nesse paciente, pode ser explicada por:",
    "options": [
      "(A) perda de sangue na hemodiálise.",
      "(B) diminuição da absorção de ferro pelo aumento de hepcidina.",
      "(C) aumento da perda renal de ferro por diminuição da reabsorção tubular.",
      "(D) depósito de ferro nos tecidos por sua ligação ao paratormônio."
    ],
    "correctAnswer": 1,
    "explanation": "Na DRC, a inflamação crônica e a menor depuração renal elevam a hepcidina, que degrada a ferroportina: cai a absorção intestinal de ferro e o ferro fica retido nos macrófagos (deficiência funcional e absoluta). O paciente em G3b não faz hemodiálise.",
    "commentary": "Perda na hemodiálise (A): o paciente está em estágio G3b, sem diálise.\n\nPerda renal de ferro (C): não é mecanismo relevante.\n\nLigação ao paratormônio (D): mecanismo inexistente.",
    "reference": "KDIGO Clinical Practice Guideline for Anemia in CKD, 2012; SBN — Diretrizes de anemia na DRC",
    "tags": [
      "doença renal crônica",
      "anemia",
      "hepcidina",
      "deficiência de ferro"
    ]
  },
  {
    "id": "psugo2025-71",
    "topography": "3.2",
    "topic": "Ascite",
    "module": "Clínica Médica",
    "text": "Paciente portador de cirrose por hepatite C vem ao ambulatório para consulta de rotina relatando aumento do volume abdominal nos últimos 15 dias, associado a edema de MMII, além de insônia e lentificação dos pensamentos. Encontra-se lúcido, orientado no tempo e espaço, sem flapping, levemente ictérico. Presença de ascite detectada por macicez móvel, sinal do piparote negativo. Os exames laboratoriais mostram:\n\n• AST: 43\n• ALT: 30\n• GGT: 57\n• Bilirrubina total: 3,5 (BD 2,9; BI 0,6)\n• INR: 1,4\n• Albumina sérica: 3,1\n\nDe acordo com a escala de Child-Pugh, esse paciente se classifica como",
    "options": [
      "(A) Child-Pugh A, 5 pontos.",
      "(B) Child-Pugh B, 8 pontos.",
      "(C) Child-Pugh B, 9 pontos.",
      "(D) Child-Pugh C, 10 pontos."
    ],
    "correctAnswer": 3,
    "explanation": "Child-Pugh: bilirrubina 3,5 mg/dL (> 3) = 3 pontos; albumina 3,1 g/dL (2,8–3,5) = 2; INR 1,4 (< 1,7) = 1; ascite detectável ao exame (moderada) = 2; encefalopatia grau I–II (insônia e lentificação, sem flapping) = 2. Total: 10 pontos — Child-Pugh C (10–15).",
    "commentary": "Child A, 5 pontos (A): seria tudo normal.\n\nChild B, 8 (B) ou 9 pontos (C): ignoram pontos da bilirrubina, da ascite ou da encefalopatia.",
    "reference": "Sociedade Brasileira de Hepatologia; Pugh RNH et al. Br J Surg 1973",
    "tags": [
      "cirrose",
      "Child-Pugh",
      "encefalopatia hepática",
      "ascite"
    ]
  },
  {
    "id": "psugo2025-72",
    "topography": "3.2",
    "topic": "Peritonite bacteriana espontânea",
    "module": "Clínica Médica",
    "text": "Paciente portador de cirrose chega ao pronto-socorro com dor abdominal há 2 dias, aumento do volume abdominal, oligúria e confusão mental. Ao exame apresenta flapping, desorientação no tempo, ascite tensa, com dor à palpação superficial e profunda, descompressão brusca negativa. Realizada paracentese, com os seguintes resultados na análise do líquido ascítico:\n\n• Albumina: 0,9\n• Celularidade: 740 células, com 81% de polimorfonucleares\n• Cultura: negativa\n\nDe acordo com o relato e com os resultados da análise do líquido ascítico, qual é o diagnóstico para este paciente?",
    "options": [
      "(A) Peritonite bacteriana espontânea.",
      "(B) Ascite neutrofilica.",
      "(C) Bacterioascite.",
      "(D) Peritonite bacteriana secundária."
    ],
    "correctAnswer": 1,
    "explanation": "Líquido ascítico com 740 células e 81% de polimorfonucleares (≈ 600 PMN/mm³, ≥ 250) e cultura negativa, em cirrótico sem antibiótico prévio e sem sinais de peritonite secundária: ascite neutrofílica com cultura negativa, variante da PBE tratada da mesma forma (cefalosporina de 3ª geração e albumina).",
    "commentary": "PBE clássica (A): exige PMN ≥ 250 com cultura positiva (geralmente monomicrobiana).\n\nBacterioascite (C): é cultura positiva com PMN < 250.\n\nPeritonite secundária (D): sugerida por cultura polimicrobiana, glicose < 50, proteína > 1 g/dL, LDH alta ou sinais de perfuração — não descritos.",
    "reference": "Sociedade Brasileira de Hepatologia — Recomendações sobre ascite e PBE; EASL Clinical Practice Guidelines on decompensated cirrhosis, 2018",
    "tags": [
      "cirrose",
      "peritonite bacteriana espontânea",
      "ascite neutrofílica",
      "paracentese"
    ]
  },
  {
    "id": "psugo2025-73",
    "topography": "3.2",
    "topic": "Hepatocarcinoma",
    "module": "Clínica Médica",
    "text": "Paciente portador de cirrose de etiologia metabólica, diabetes tipo 2 e obesidade, retorna na consulta assintomático, compensado, trazendo consigo uma tomografia computadorizada onde se evidencia uma lesão nodular medindo 2,3 cm no lobo direito, com captação precoce do contraste na fase arterial e lavagem rápida na fase portal e tardia, apresentando pseudocápsula. De acordo com o relato apresentado, qual é o provável diagnóstico para este paciente?",
    "options": [
      "(A) Lesão metastática.",
      "(B) Hemangioma.",
      "(C) Nódulo de regeneração.",
      "(D) Carcinoma hepatocelular."
    ],
    "correctAnswer": 3,
    "explanation": "Em cirrótico, nódulo ≥ 1 cm com hiperrealce arterial e washout na fase portal/tardia, com pseudocápsula, é diagnóstico de carcinoma hepatocelular (LI-RADS 5) sem necessidade de biópsia.",
    "commentary": "Metástase (A): é rara no fígado cirrótico e costuma ter realce periférico, sem o padrão de washout com cápsula.\n\nHemangioma (B): realce periférico nodular descontínuo com preenchimento centrípeto, sem washout.\n\nNódulo de regeneração (C): não tem hiperrealce arterial com washout.",
    "reference": "Sociedade Brasileira de Hepatologia — Recomendações sobre CHC, 2020; AASLD/LI-RADS v2018",
    "tags": [
      "carcinoma hepatocelular",
      "cirrose",
      "LI-RADS"
    ]
  },
  {
    "id": "psugo2025-74",
    "topography": "10",
    "topic": "Sífilis",
    "module": "Clínica Médica",
    "text": "A sífilis é uma infecção sexualmente transmissível (IST) de grande relevância, pois além da possibilidade de transmissão vertical com morbimortalidade fetal, durante a infecção adquirida, pode curar com sequelas neurológicas incapacitantes. Na avaliação dos casas é indicado:",
    "options": [
      "(A) Tratar o paciente sem histórico de tratamento, que apresente VDRL 1/2 e dois testes treponêmicos de metodologias diferentes reagentes",
      "(B) Investigar neurosífilis em pacientes vivendo com HIV que apresentam queda de 1 diluição do VDRL após 3 meses de tratamento",
      "(C) Acompanhar gestantes infectadas com VDRL quantitativa de controle a cada 3 meses",
      "(D) Solicitar FTA-Abs no líquor nos casos suspeitos de neurosífilis."
    ],
    "correctAnswer": 0,
    "explanation": "Paciente sem tratamento prévio com teste não treponêmico reagente (qualquer título, mesmo 1/2) e testes treponêmicos reagentes tem sífilis e deve ser tratado — títulos baixos podem ser sífilis latente.",
    "commentary": "Neurossífilis em PVHIV (B): queda de apenas 1 diluição aos 3 meses ainda é esperada; o critério de falha é ausência de queda de 2 diluições em 6 meses (sífilis recente), e não justifica punção por si só.\n\nControle trimestral na gestante (C): o MS recomenda VDRL mensal na gestante após o tratamento.\n\nFTA-Abs no líquor (D): o exame recomendado no líquor é o VDRL; FTA-Abs no líquor não é usado de rotina pelo MS.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST, 2022",
    "tags": [
      "sífilis",
      "VDRL",
      "teste treponêmico",
      "IST"
    ]
  },
  {
    "id": "psugo2025-75",
    "topography": "9",
    "topic": "Leucemias",
    "module": "Clínica Médica",
    "text": "São critérios para início de tratamento de pacientes com leucemia linfocitica crônica (LLC):",
    "options": [
      "(A) Esplenomegalia progressiva e sintomática; linfadenomegana progressiva e sintomática; evidência de falência medular progressiva com Hb < 10g/ dL e/ou plaquetopenia < 100.000/ mm³",
      "(B) Anemia hemolítica autoimune recém diagnosticada secundárla a LLC; linfadenomegalia progressiva e sintomática; evidência de falência medular progressiva com Hb < 10g/dL e/ou plaquetopenia < 100.000/mmm³",
      "(C) Anemia hemolítica autoimune recém diagnosticada secundária a LLC, linfadenomegalia progressiva e sintomática; linfocitose > 300.000 cel./ mm³.",
      "(D) Evidência de falência medular progressiva com Hb < 10g/dL e/ou plaquetopenia < 100.000/mmm³; linfadenomegalia progressiva e sintomática; linfocitose > 300.000 cel./ mm³."
    ],
    "correctAnswer": 0,
    "explanation": "Pelos critérios iwCLL, tratar a LLC quando há doença ativa: falência medular progressiva (Hb < 10 g/dL e/ou plaquetas < 100.000/mm³), esplenomegalia volumosa/progressiva/sintomática, linfonodomegalia volumosa/progressiva/sintomática, tempo de duplicação linfocitária < 6 meses, citopenias autoimunes refratárias a corticoide, sintomas B.",
    "commentary": "AIHA recém-diagnosticada (B e C): só é critério quando não responde a corticoide ou outra terapia padrão.\n\nLinfocitose > 300.000 (C e D): a contagem absoluta isolada não é critério; o que conta é a velocidade de duplicação.",
    "reference": "iwCLL Guidelines 2018 (Hallek M et al. Blood 2018); ABHH",
    "tags": [
      "leucemia linfocítica crônica",
      "critérios iwCLL",
      "hematologia"
    ]
  },
  {
    "id": "psugo2025-76",
    "topography": "9",
    "topic": "CIVD",
    "module": "Cirurgia",
    "text": "Paciente submetido a laparotomia exploratória de urgência após quadro de abdome agudo perfurativo, evoluiu em pós-operatório com plaquetopenia progressiva, alargamento de tempo de protrombina (TP) e tempo de tromboplastina parcial ativado (TTPA) e fibrinogênio consumido < 85 mg/dL, sem sangramento ativo. Qual é a conduta hemoterápica adequada para este caso?",
    "options": [
      "(A) Transfusão de plasma fresco congelado (PFC) 20 ml/Kg",
      "(B) Transfusão de plasma fresco congelado (PFC) 1UI/10 Kg",
      "(C) Transfusão de Crioprecipitado 1 UI/10 Kg.",
      "(D) Transfusão de Crioprecipitado 20 mL/Kg."
    ],
    "correctAnswer": 2,
    "explanation": "Plaquetopenia, TP e TTPa prolongados e fibrinogênio consumido (< 85 mg/dL) no pós-operatório séptico: coagulação intravascular disseminada com hipofibrinogenemia grave. Fibrinogênio < 100 mg/dL indica reposição com crioprecipitado, na dose de 1 unidade para cada 10 kg.",
    "commentary": "Plasma fresco congelado (A e B): repõe fatores, mas é pouco concentrado em fibrinogênio; a dose usual de PFC é 10–20 mL/kg, e 1 UI/10 kg não é dose de plasma.\n\nCrioprecipitado 20 mL/kg (D): dose incorreta; o crio é dosado em unidades por peso.",
    "reference": "Ministério da Saúde — Guia para uso de hemocomponentes, 2ª ed., 2015",
    "tags": [
      "coagulação intravascular disseminada",
      "crioprecipitado",
      "hemoterapia"
    ]
  },
  {
    "id": "psugo2025-77",
    "topography": "8",
    "topic": "Obesidade",
    "module": "Clínica Médica",
    "text": "Sobre o tratamento farmacológico crônico da obesidade, é indicado",
    "options": [
      "(A) a liraglutida, análogo ao hormônio peptídeo semelhante ao glucagon-1 (GLP-1) endógeno, inibidos de glucagon e somatostatina, de uso diário, tendo como vantagem o uso permitido em gestantes e lactantes.",
      "(B) a semaglutida, peptídeo sintético com ação de duplo agonismo nos receptores de GLP-1 e GIP, é a medicação que demonstrou o maior percentual de perda de peso até o momento.",
      "(C) as medicações aprovadas para perda de peso no Brasil demonstraram efeitos benéficos sobre o perfil lipídico, exceto a sibutramina, que demonstrou aumento do risco cardiovascular em pacientes dislipidêmicos.",
      "(D) o orlistate tem o potencial de aumento de risco de cálculos renais, pelo aumento da absorção intestinal de oxalato, o que pode levar a hiperoxalúria."
    ],
    "correctAnswer": 3,
    "explanation": "O orlistate bloqueia lipases intestinais; a gordura não absorvida se liga ao cálcio luminal, deixando oxalato livre para ser absorvido — hiperoxalúria entérica e risco de cálculo renal e nefropatia por oxalato.",
    "commentary": "Liraglutida (A): é contraindicada na gestação e na lactação.\n\nSemaglutida (B): é agonista apenas do receptor de GLP-1; o duplo agonista GLP-1/GIP é a tirzepatida, que obteve as maiores perdas de peso.\n\nSibutramina (C): o estudo SCOUT mostrou aumento de eventos cardiovasculares em pacientes com doença cardiovascular estabelecida, não especificamente em dislipidêmicos.",
    "reference": "ABESO/SBEM — Posicionamento sobre tratamento farmacológico da obesidade, 2022",
    "tags": [
      "obesidade",
      "orlistate",
      "hiperoxalúria",
      "farmacologia"
    ]
  },
  {
    "id": "psugo2025-78",
    "topography": "1.5",
    "topic": "Hipertireoidismo",
    "module": "Clínica Médica",
    "text": "Homem, 71 anos de idade, após diagnóstico de fibrilação atrial, iniciou uso de amiodarona. Após três meses, retorna para reavaliação com o cardiologista. Ao exame fisico: PA 120 x 70 mmHg, FC 116 bpm com ritmo cardiaco irregular. Tireoide com volume levemente aumentado e sem nódulos palpáveis. Ausência de alterações oculares e presença de leve tremores de extremidades. Exames laboratoriais: TSH < 0,031 mUI/L (VR: 0,4 a 4,0); T4 livre 3,8 ng/dL (VR: 0,8 a 1,9); TRAb 4,5 U/L (VR: < 1,0). A ecografia da tireoide mostrou aumento difuso da vascularização, com pico sistólico de artérias tireoidianas > 60 cm/s. Na impossibilidade da suspensão da amiodarona, qual é a conduta inicial recomendada?",
    "options": [
      "(A) Começar com glicocorticoide oral na dose de prednisona 0,5 mg/kg/dia.",
      "(B) Introduzir tionamida, como tapazol 20 mg/dia.",
      "(C) Encaminhar para radioiodoterapia para tratamento definitivo.",
      "(D) Observar clinicamente, repetir e reavaliar exames em três meses."
    ],
    "correctAnswer": 1,
    "explanation": "Tireotoxicose com TRAb positivo, bócio difuso e hipervascularização ao Doppler, em uso de amiodarona: tireotoxicose induzida por amiodarona tipo 1 (aumento de síntese pela carga de iodo em tireoide doente, aqui com doença de Graves). O tratamento é tionamida em dose alta (metimazol), podendo associar perclorato.",
    "commentary": "Glicocorticoide (A): é tratamento do tipo 2 (tireoidite destrutiva, sem hipervascularização).\n\nRadioiodo (C): a captação está baixa pela carga de iodo, tornando-o ineficaz no momento.\n\nObservação (D): tireotoxicose em paciente com FA de alta resposta precisa ser tratada.",
    "reference": "SBEM — Disfunção tireoidiana induzida por amiodarona; ETA Guidelines 2018",
    "tags": [
      "amiodarona",
      "tireotoxicose",
      "hipertireoidismo",
      "TRAb"
    ]
  },
  {
    "id": "psugo2025-79",
    "topography": "2.2",
    "topic": "Síndrome coronariana aguda",
    "module": "Clínica Médica",
    "text": "A troponina I cardíaca (TnIc) tem sensibilidade e especificidade clínica para o diagnóstico de infarto agudo do miocárdio (IAM), respectivamente, na ordem de:",
    "options": [
      "(A) 80% e 90%",
      "(B) 85% e 90%",
      "(C) 90% e 90%",
      "(D) 90% e 97%"
    ],
    "correctAnswer": 3,
    "explanation": "A troponina I cardíaca tem, para infarto agudo do miocárdio, sensibilidade da ordem de 90% e especificidade em torno de 97% (dados clássicos de troponina convencional, após 6 horas). Com ensaios de alta sensibilidade, a sensibilidade passa de 95%.",
    "commentary": "Alternativas A, B e C: subestimam a especificidade, que é a grande vantagem da troponina em relação à CK-MB.",
    "reference": "Diretriz da SBC sobre angina instável e IAM sem supradesnível, 2021",
    "tags": [
      "troponina",
      "infarto agudo do miocárdio",
      "marcadores de necrose"
    ]
  },
  {
    "id": "psugo2025-80",
    "topography": "13",
    "topic": "Depressão maior",
    "module": "Clínica Médica",
    "text": "Qual é o medicamento considerado como de primeira linha para o tratamento de uma paciente de 32 anos portadora de transtorno depressivo maior (TDM), sem comorbidades clínicas?",
    "options": [
      "(A) Lítio.",
      "(B) Fluoxetina.",
      "(C) Haloperidol.",
      "(D) Clonazepam."
    ],
    "correctAnswer": 1,
    "explanation": "Os inibidores seletivos da recaptação de serotonina (como fluoxetina e sertralina) são primeira linha no transtorno depressivo maior por eficácia, segurança e tolerabilidade.",
    "commentary": "Lítio (A): estabilizador do humor (transtorno bipolar) ou potencializador na depressão refratária.\n\nHaloperidol (C): antipsicótico típico, sem indicação na depressão sem sintomas psicóticos.\n\nClonazepam (D): benzodiazepínico; não trata depressão e tem risco de dependência.",
    "reference": "Associação Brasileira de Psiquiatria; CANMAT 2023 Update on Clinical Guidelines for MDD",
    "tags": [
      "depressão",
      "ISRS",
      "fluoxetina",
      "psiquiatria"
    ]
  },
  {
    "id": "psugo2025-81",
    "topography": "7.1",
    "topic": "Insuficiência venosa crônica",
    "module": "Cirurgia",
    "text": "A insuficiência venosa crônica é considerada uma doença muito prevalente cujo tratamento farmacológico possibilita a melhora de sua sintomologia. Qual fármaco apresenta como mecanismos de ação a diminuição da distensibilidade venosa e a redução da estase venosa?",
    "options": [
      "(A) Ácido acetilsalicílico",
      "(B) Cilostazol",
      "(C) Diosmina",
      "(D) Rivaroxabana"
    ],
    "correctAnswer": 2,
    "explanation": "A diosmina (flavonoide venoativo, flebotônico) aumenta o tônus venoso, reduzindo a distensibilidade da parede e a estase, além de diminuir a permeabilidade capilar e a inflamação; melhora dor, peso e edema na doença venosa crônica.",
    "commentary": "AAS (A): antiagregante plaquetário.\n\nCilostazol (B): inibidor da fosfodiesterase 3, usado na claudicação da doença arterial periférica.\n\nRivaroxabana (D): inibidor do fator Xa, anticoagulante.",
    "reference": "SBACV — Diretrizes de doença venosa crônica; ESVS Guidelines on Chronic Venous Disease, 2022",
    "tags": [
      "insuficiência venosa crônica",
      "diosmina",
      "flebotônicos"
    ]
  },
  {
    "id": "psugo2025-82",
    "topography": "7.1",
    "topic": "Trombose venosa profunda",
    "module": "Cirurgia",
    "text": "Paciente procura atendimento médico para quadro de edema em membro inferior esquerdo, sendo diagnosticada com a síndrome de May-Thurner. Esta síndrome tem como característica anatômica a:",
    "options": [
      "(A) compressão da artéria femoral pela veia femoral.",
      "(B) compressão da veia ilíaca pela artéria ilíaca.",
      "(C) compressão da artéria ilíaca pela veia ilíaca.",
      "(D) compressão da veia femoral pela artéria femoral."
    ],
    "correctAnswer": 1,
    "explanation": "Na síndrome de May-Thurner (Cockett), a veia ilíaca comum esquerda é comprimida entre a artéria ilíaca comum direita e o corpo vertebral, levando a edema e trombose venosa do membro inferior esquerdo.",
    "commentary": "Alternativas A, C e D: invertem a relação ou trocam o vaso — o comprimido é a veia ilíaca e o compressor é a artéria ilíaca, não os vasos femorais.",
    "reference": "SBACV; ESVS Clinical Practice Guidelines on Venous Thrombosis, 2021",
    "tags": [
      "síndrome de May-Thurner",
      "trombose venosa profunda",
      "cirurgia vascular"
    ]
  },
  {
    "id": "psugo2025-83",
    "topography": "7.1",
    "topic": "Trombose venosa profunda",
    "module": "Clínica Médica",
    "text": "Dentre os tratamentos farmacológicos para a trombose venosa profunda destacam-se os anticoagulantes orais diretos (DOACs). Qual é o principal mecanismo de ação dos DOACs?",
    "options": [
      "(A) Inibição direta da vitamina K.",
      "(B) Inibição direta do fator Xa.",
      "(C) Inibição direta do fator VII.",
      "(D) Inibição direta da agregação plaquetária."
    ],
    "correctAnswer": 1,
    "explanation": "Os anticoagulantes orais diretos usados na TVP são, em sua maioria, inibidores diretos do fator Xa (rivaroxabana, apixabana, edoxabana); a dabigatrana é inibidora direta da trombina. Entre as alternativas, o mecanismo correto é a inibição direta do fator Xa.",
    "commentary": "Vitamina K (A): a varfarina antagoniza a vitamina K (indiretamente, pela vitamina K epóxido redutase); não é mecanismo dos DOACs.\n\nFator VII (C): nenhum DOAC atua diretamente no fator VII.\n\nAgregação plaquetária (D): é mecanismo de antiplaquetários.",
    "reference": "SBACV; ISTH/CHEST Antithrombotic Therapy for VTE, 2021",
    "tags": [
      "anticoagulantes orais diretos",
      "fator Xa",
      "trombose venosa profunda"
    ]
  },
  {
    "id": "psugo2025-84",
    "topography": "6.1",
    "topic": "Vasculites",
    "module": "Clínica Médica",
    "text": "As vasculites podem ser caracterizadas conforme o calibre do vaso acometido. De acordo com o Consenso de Chapel Hill (2012), um exemplo de vasculite de grande vaso é:",
    "options": [
      "(A) granulomatose de Wegener.",
      "(B) púrpura de Henoch-Schönlein.",
      "(C) poliarterite nodosa.",
      "(D) arterite de Takayasu."
    ],
    "correctAnswer": 3,
    "explanation": "Pelo Consenso de Chapel Hill 2012, as vasculites de grandes vasos são a arterite de Takayasu e a arterite de células gigantes.",
    "commentary": "Granulomatose com poliangiite (A) e púrpura de Henoch-Schönlein / vasculite por IgA (B): vasculites de pequenos vasos.\n\nPoliarterite nodosa (C): vasculite de médios vasos.",
    "reference": "Jennette JC et al. 2012 Revised International Chapel Hill Consensus Conference Nomenclature of Vasculitides",
    "tags": [
      "vasculites",
      "consenso de Chapel Hill",
      "arterite de Takayasu"
    ]
  },
  {
    "id": "psugo2025-85",
    "topography": "7.1",
    "topic": "Doença arterial periférica",
    "module": "Cirurgia",
    "text": "A classificação de Rutherford é utilizada para avaliar a gravidade da doença arterial obstrutiva periférica (DAOP) e divide-se em duas classificações, avaliando separadamente isquemia crônica ameaçadora de membro (ICAM) e isquemia de membro aguda (IMA). Ao se considerar a ICAM, o que caracteriza a classificação Rutherford estágio 3?",
    "options": [
      "(A) Claudicação severa.",
      "(B) Dor de repouso.",
      "(C) Lesão trófica pequena.",
      "(D) Necrose extensa."
    ],
    "correctAnswer": 0,
    "explanation": "Na classificação de Rutherford para doença arterial periférica crônica: 0 assintomático; 1 claudicação leve; 2 moderada; 3 claudicação grave (severa); 4 dor isquêmica em repouso; 5 lesão trófica pequena; 6 lesão trófica extensa/gangrena.",
    "commentary": "Dor em repouso (B): é o estágio 4.\n\nLesão trófica pequena (C): é o estágio 5.\n\nNecrose extensa (D): é o estágio 6.",
    "reference": "SBACV — Diretrizes de doença arterial obstrutiva periférica; Rutherford RB et al. J Vasc Surg 1997",
    "tags": [
      "doença arterial obstrutiva periférica",
      "classificação de Rutherford",
      "claudicação"
    ]
  },
  {
    "id": "psugo2025-86",
    "module": "Cirurgia",
    "text": "O fármaco dexmetomidina é muito utilizado em pacientes no ambiente intensivo (UTI). Ele age como agonista α2 não-seletivo em receptores α2-adrenérgicos acoplados à proteína G. Existem três tipos de receptores α2: α2A, α2B e α2C. Qual é a principal ação deste fármaco no receptor α2B?",
    "options": [
      "(A) Analgesia.",
      "(B) Vasodilatação.",
      "(C) Antitremor.",
      "(D) Sedação."
    ],
    "correctAnswer": 2,
    "explanation": "A dexmedetomidina age em três subtipos de receptor α2: o α2A medeia sedação, analgesia e simpatólise; o α2B medeia a vasoconstrição transitória (com bolus rápido) e o efeito antitremor (anti-shivering); o α2C participa da modulação cognitiva e da liberação de catecolaminas.",
    "commentary": "Analgesia (A) e sedação (D): são efeitos mediados principalmente pelo α2A.\n\nVasodilatação (B): a ação α2B periférica é vasoconstritora, não vasodilatadora.",
    "reference": "Barash Clinical Anesthesia, 9ª ed.; Sociedade Brasileira de Anestesiologia",
    "tags": [
      "dexmedetomidina",
      "receptores alfa-2",
      "anestesiologia",
      "farmacologia"
    ],
    "alert": "Gabarito discutível: a literatura atribui ao receptor α2B principalmente a vasoconstrição e o efeito antitremor; a banca destacou o efeito antitremor."
  },
  {
    "id": "psugo2025-87",
    "topography": "3.3",
    "topic": "Colangite aguda",
    "module": "Cirurgia",
    "text": "Paciente do sexo feminino, 66 anos de idade, cursando há 2 dias com quadro de dor intensa em abdome superior, principalmente à direita, associado a febre aferida e icterícia discreta de início há 1 dia. Apresenta também calafrios e leve confusão mental. O diagnóstico e a conduta no momento são, respectivamente,",
    "options": [
      "(A) Colangite aguda; antibioticoterapia parenteral e CPRE.",
      "(B) Colecistite aguda; antibioticoterapia parenteral e colecistectomia videolaparoscópica.",
      "(C) Pancreatite aguda; dieta zero, expansão volêmica e analgesia.",
      "(D) Pancreatite aguda; dieta zero, antibioticoterapia parenteral, expansão volêmica e CPRE."
    ],
    "correctAnswer": 0,
    "explanation": "Dor no hipocôndrio direito, febre com calafrios e icterícia (tríade de Charcot) mais confusão mental: colangite aguda grave (pêntade de Reynolds quando há também hipotensão). O tratamento é antibiótico parenteral e drenagem biliar de urgência, preferencialmente por CPRE.",
    "commentary": "Colecistite (B): não costuma causar icterícia e confusão; a conduta também não drenaria a via biliar.\n\nPancreatite (C e D): dor em faixa com elevação de amilase/lipase; e na D a CPRE só se indica na pancreatite biliar com colangite associada, o que já seria o diagnóstico de colangite.",
    "reference": "Tokyo Guidelines 2018 (TG18) para colangite aguda",
    "tags": [
      "colangite aguda",
      "tríade de Charcot",
      "CPRE"
    ]
  },
  {
    "id": "psugo2025-88",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Após uma cirurgia abdominal, o paciente desenvolveu uma fístula com débito aproximado de 400 a 500 mL por dia. Esse líquido foi enviado para análise e em sua composição consta:\n\n• Cloro: 95 mEq/L\n• Sódio: 140 mEq/L\n• Potássio: 8 mEq/L\n• HCO₃⁻: 30 mEq/L\n\nPelo relato, qual é a provável origem desta fístula?",
    "options": [
      "(A) Cólon.",
      "(B) Delgado.",
      "(C) Estômago.",
      "(D) Trato biliar."
    ],
    "correctAnswer": 3,
    "explanation": "A composição do líquido (sódio ≈ 140, cloro ≈ 95, potássio baixo e bicarbonato ≈ 30 mEq/L) com débito de 400–500 mL/dia é compatível com bile, rica em bicarbonato e sódio, isotônica ao plasma: fístula do trato biliar.",
    "commentary": "Cólon (A): débito baixo, rico em potássio, pobre em sódio.\n\nDelgado (B): débito costuma ser mais alto e o bicarbonato varia, geralmente menor.\n\nEstômago (C): rico em cloro e hidrogênio, com sódio baixo e sem bicarbonato.",
    "reference": "Sabiston Textbook of Surgery, 21ª ed. — Fístulas digestivas e distúrbios hidroeletrolíticos",
    "tags": [
      "fístula",
      "distúrbios hidroeletrolíticos",
      "cirurgia geral"
    ]
  },
  {
    "id": "psugo2025-89",
    "topography": "3.4",
    "topic": "Câncer de pâncreas",
    "module": "Cirurgia",
    "text": "Paciente JSG, sexo feminino, 57 anos de idade, com diagnóstico de câncer de pâncreas avançado com dor abdominal intensa, foi submetida a bloqueio transcrusral para analgesia. Qual é a complicação mais prevalente decorrente desse procedimento?",
    "options": [
      "(A) Bloqueio peridural.",
      "(B) Constipação intestinal.",
      "(C) Hipertensão arterial.",
      "(D) Perfuração uterina."
    ],
    "correctAnswer": 0,
    "explanation": "No bloqueio do plexo celíaco por via transcrural (retrocrural), a agulha passa próximo ao espaço peridural e às raízes; a banca considerou a difusão do anestésico para o espaço peridural/somático como a complicação mais prevalente entre as oferecidas.",
    "commentary": "Constipação (B): o bloqueio simpático deixa o parassimpático sem oposição e causa diarreia, não constipação.\n\nHipertensão (C): o efeito esperado é hipotensão (ortostática) por simpatólise.\n\nPerfuração uterina (D): não tem relação anatômica com o procedimento.",
    "reference": "Sociedade Brasileira para o Estudo da Dor; Bonica's Management of Pain, 5ª ed.",
    "tags": [
      "bloqueio do plexo celíaco",
      "câncer de pâncreas",
      "dor oncológica"
    ],
    "alert": "Gabarito discutível: na literatura, as complicações mais frequentes do bloqueio do plexo celíaco são hipotensão ortostática e diarreia transitórias, que não aparecem entre as alternativas. A banca marcou o bloqueio peridural."
  },
  {
    "id": "psugo2025-90",
    "topography": "8",
    "topic": "Obesidade",
    "module": "Clínica Médica",
    "text": "No obeso, qual é o tecido responsável por produzir o inibidor do ativador do plasminogênio tecidual característico da hipofibrinólise?",
    "options": [
      "(A) Intestinal.",
      "(B) Adiposo.",
      "(C) Hepático.",
      "(D) Hematopoético."
    ],
    "correctAnswer": 1,
    "explanation": "No obeso, o tecido adiposo (sobretudo visceral) produz grandes quantidades de inibidor do ativador do plasminogênio tipo 1 (PAI-1), reduzindo a fibrinólise e favorecendo o estado pró-trombótico.",
    "commentary": "Intestinal (A), hepático (C) e hematopoético (D): o fígado e o endotélio também produzem PAI-1, mas o aumento característico da obesidade vem do tecido adiposo.",
    "reference": "Alessi MC, Juhan-Vague I. PAI-1 and the metabolic syndrome. Arterioscler Thromb Vasc Biol 2006",
    "tags": [
      "obesidade",
      "PAI-1",
      "fibrinólise",
      "fisiopatologia"
    ]
  },
  {
    "id": "psugo2025-91",
    "module": "Cirurgia",
    "text": "Sobre o bloqueio de fase II do suxametônio, sabe-se que:",
    "options": [
      "(A) apresenta fadiga e facilitação pós-tetânica.",
      "(B) o uso de anticolinesterásicos está proscrito para reversão do bloqueio.",
      "(C) pode acelerar recuperação do bloqueio.",
      "(D) é comum de ocorrer com o uso de doses únicas de 1 mg/Kg de succinilcolina."
    ],
    "correctAnswer": 0,
    "explanation": "O bloqueio de fase II da succinilcolina surge com doses altas repetidas ou infusão prolongada e se comporta como bloqueio não despolarizante: há fadiga (fade) na sequência de quatro estímulos e no tétano e facilitação pós-tetânica.",
    "commentary": "Anticolinesterásicos proscritos (B): podem reverter o bloqueio de fase II (com cautela), ao contrário do de fase I.\n\nAcelerar recuperação (C): o bloqueio de fase II prolonga a recuperação.\n\nDose única de 1 mg/kg (D): é a dose de intubação, que produz bloqueio de fase I; o de fase II ocorre com doses cumulativas (> 3–5 mg/kg).",
    "reference": "Miller's Anesthesia, 9ª ed.; Sociedade Brasileira de Anestesiologia",
    "tags": [
      "succinilcolina",
      "bloqueio neuromuscular",
      "anestesiologia"
    ]
  },
  {
    "id": "psugo2025-92",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "A fistula anorretal de etiologia criptoglandular mais frequente é a:",
    "options": [
      "(A) supraesfincteriana.",
      "(B) transesfincteriana.",
      "(C) interesfincteriana.",
      "(D) extraesfincteriana."
    ],
    "correctAnswer": 2,
    "explanation": "Na classificação de Parks das fístulas criptoglandulares, a interesfincteriana é a mais frequente (cerca de 45–70%), seguida da transesfincteriana.",
    "commentary": "Supraesfincteriana (A): cerca de 5%.\n\nTransesfincteriana (B): é a segunda mais comum (≈ 25–30%).\n\nExtraesfincteriana (D): rara, em geral iatrogênica ou de origem pélvica.",
    "reference": "Sociedade Brasileira de Coloproctologia; ASCRS Clinical Practice Guidelines for Anorectal Abscess, Fistula-in-Ano, 2022",
    "tags": [
      "fístula anal",
      "classificação de Parks",
      "coloproctologia"
    ]
  },
  {
    "id": "psugo2025-93",
    "topography": "3.1",
    "topic": "Constipação intestinal",
    "module": "Cirurgia",
    "text": "O reflexo inibitório anorretal, em pacientes constipados com sorologia reagente para a Doença de Chagas, evidencia o diagnóstico de megacólon chagásico por meio do exame de:",
    "options": [
      "(A) enema opaco.",
      "(B) manometria anorretal.",
      "(C) ultrassonografia.",
      "(D) radiografia."
    ],
    "correctAnswer": 1,
    "explanation": "No megacólon chagásico, a destruição dos plexos mioentéricos abole o reflexo inibitório retoanal. A manometria anorretal demonstra a ausência desse reflexo (como na doença de Hirschsprung), corroborando o diagnóstico em paciente constipado com sorologia positiva.",
    "commentary": "Enema opaco (A): mostra a dilatação do cólon, mas não avalia reflexos.\n\nUltrassonografia (C) e radiografia (D): não avaliam a função esfincteriana.",
    "reference": "Sociedade Brasileira de Coloproctologia; II Consenso Brasileiro em Doença de Chagas, 2015",
    "tags": [
      "megacólon chagásico",
      "doença de Chagas",
      "manometria anorretal"
    ]
  },
  {
    "id": "psugo2025-94",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Clínica Médica",
    "text": "A bacteriúria assintomática é definida por uma amostra de jato médio de urina mostrando crescimento bacteriano ≥ 100.000 unidades formadoras de colônia/mL em duas amostras consecutivas em mulheres e em uma única amostra em homens, ambos sem sintomas do trato urinário. A triagem ou tratamento da bacteriúria assintomática deve ocorrer nas seguintes condições:",
    "options": [
      "(A) mulheres sem fatores de risco para infecção urinária ou pacientes com diabetes mellitus bem controlado.",
      "(B) mulheres na pós-menopausa ou pacientes idosos institucionalizados.",
      "(C) pacientes com trato urinário inferior disfuncional e/ou reconstruído ou pacientes com transplantes renais.",
      "(D) mulheres grávidas ou paciente que vão se submeter a procedimentos urológicos que rompam a mucosa."
    ],
    "correctAnswer": 3,
    "explanation": "A bacteriúria assintomática só deve ser rastreada e tratada em gestantes (risco de pielonefrite e prematuridade) e antes de procedimentos urológicos com lesão de mucosa (como ressecção transuretral).",
    "commentary": "Mulheres sem fatores de risco e diabéticos (A), pós-menopausa e idosos institucionalizados (B), trato urinário disfuncional ou reconstruído e transplantados renais (C): tratar não reduz infecção sintomática e aumenta resistência.",
    "reference": "EAU Guidelines on Urological Infections, 2024; IDSA Guideline for Asymptomatic Bacteriuria, 2019",
    "tags": [
      "bacteriúria assintomática",
      "gestação",
      "infecção urinária"
    ]
  },
  {
    "id": "psugo2025-95",
    "topography": "4.1",
    "topic": "Cistite",
    "module": "Clínica Médica",
    "text": "As infecções do trato urinário (ITUs) recorrentes não complicadas e/ou complicadas, são aquelas com frequência de pelo menos três/ano ou duas nos últimos seis meses. Para o seu tratamento/profilaxia é importante usar de",
    "options": [
      "(A) reposição vaginal de estrogênio em mulheres na pré-menopausa.",
      "(B) profilaxia imunoativa em mulheres na pós-menopausa e evitar em mulheres jovens pela sua baixa eficácia nesta faixa etária.",
      "(C) produtos à base de cranberry, já que as evidências atuais sustentam a eficácia destes produtos e permitem sua ampla recomendação no primeiro episódio de recorrência.",
      "(D) hipurato de metenamina em mulheres sem anormalidades do trato urinário."
    ],
    "correctAnswer": 3,
    "explanation": "Para prevenção de ITU recorrente, as diretrizes da EAU recomendam o hipurato de metenamina em mulheres sem anormalidades do trato urinário, como alternativa não antibiótica.",
    "commentary": "Estrogênio vaginal (A): é recomendado na pós-menopausa, não na pré-menopausa.\n\nImunoprofilaxia (B): é recomendada para mulheres de todas as idades, não só na pós-menopausa.\n\nCranberry (C): a evidência é fraca e controversa; não permite ampla recomendação.",
    "reference": "EAU Guidelines on Urological Infections, 2024",
    "tags": [
      "infecção urinária recorrente",
      "metenamina",
      "profilaxia"
    ]
  },
  {
    "id": "psugo2025-96",
    "topography": "10",
    "topic": "Infecções relacionadas à assistência",
    "module": "Clínica Médica",
    "text": "A infecção do trato urinário (ITU) associada à cateter vesical é aquela que ocorre em pessoas cujo trato urinário está atualmente cateterizado ou foi cateterizado nas últimas 48 horas; para prevenção recomenda-se que seja",
    "options": [
      "(A) tratada a ITU associada a cateter sintomática de acordo com as recomendações para a ITU não complicada.",
      "(B) substituído ou removido o cateter permanente antes de iniciar a terapia antimicrobiana.",
      "(C) usado antimicrobianos profiláticos para prevenção.",
      "(D) aplicado antisepticos topics increases no cateter, uretra e mesto para prevenção."
    ],
    "correctAnswer": 1,
    "explanation": "Na ITU associada a cateter, a EAU recomenda substituir ou remover o cateter de longa permanência antes de iniciar o antimicrobiano, pois o biofilme mantém a infecção e contamina a urocultura.",
    "commentary": "Tratar como ITU não complicada (A): a ITU associada a cateter é complicada.\n\nProfilaxia antimicrobiana (C): não é recomendada; seleciona resistência.\n\nAntissépticos tópicos (D): não reduzem a infecção associada ao cateter.",
    "reference": "EAU Guidelines on Urological Infections, 2024",
    "tags": [
      "infecção urinária associada a cateter",
      "cateter vesical",
      "infecção hospitalar"
    ]
  },
  {
    "id": "psugo2025-97",
    "topography": "4.2",
    "topic": "Câncer renal",
    "module": "Cirurgia",
    "text": "O carcinoma de células renais (CCR) é o tipo mais comum de neoplasia renal no adulto. Para a maioria dos pacientes com doença metastática e CCR avançado/metastático, deve-se realizar nefrectomia citorredutora (NC) é paliativa e tratamentos sistêmicos são necessários. A NC para terapia local de CCR avançado/metastático deve ser realizada em pacientes:",
    "options": [
      "(A) com oligometástases quando o tratamento local completo das metástases puder ser alcançado.",
      "(B) de alto risco de acordo com a classificação de risco de tumores renais do Memorial Sloan Kettering Cancer Center.",
      "(C) de risco intermediário que tenham um tumor primário síncrono assintomático e necessitem de terapia sistêmica.",
      "(D) com um bom status performance que requerem terapia sistêmica."
    ],
    "correctAnswer": 0,
    "explanation": "No carcinoma de células renais metastático, a terapia sistêmica é a base. A abordagem local (incluindo nefrectomia e metastasectomia) é recomendada quando há oligometástases e é possível tratar completamente todas as lesões.",
    "commentary": "Alto risco do MSKCC (B): a nefrectomia citorredutora não é recomendada em risco desfavorável.\n\nRisco intermediário com primário assintomático que precisa de terapia sistêmica (C): o estudo CARMENA mostrou que a nefrectomia imediata não beneficia esse grupo.\n\nBom performance que requer terapia sistêmica (D): a indicação de nefrectomia depende do risco e da carga tumoral, não do performance isolado.",
    "reference": "EAU Guidelines on Renal Cell Carcinoma, 2024",
    "tags": [
      "carcinoma de células renais",
      "nefrectomia citorredutora",
      "oncologia urológica"
    ]
  },
  {
    "id": "psugo2025-98",
    "topography": "4.2",
    "module": "Cirurgia",
    "text": "O angiomiolipoma é um tumor benigno composto de tecido vascular, muscular e adiposo, pode acometer o parênquima renal e ser reconhecido na tomografia de abdome como lesão sólida com baixa densidade, a maioria das vezes podendo ser diferenciada radiologicamente de lenções malignas renais. A embolização arterial seletiva ou a cirurgia preservada de néfrons é indicada no tratamento de angiomiolipomas renais em",
    "options": [
      "(A) tumores grandes com limiar para intervenção, recomendado, de 3 cm de diâmetro.",
      "(B) mulheres em idade fértil.",
      "(C) jovens do sexo masculino hipertensos mesmo que estejam adequadamente acompanhados.",
      "(D) caso de dor intermitente ou episódios crônicos e intermitentes de sangramento."
    ],
    "correctAnswer": 3,
    "explanation": "Angiomiolipoma renal deve ser tratado (embolização seletiva ou nefrectomia parcial) quando há sintomas como dor ou sangramento, além de outros cenários específicos. A banca considerou correta a indicação por dor e sangramento intermitentes.",
    "commentary": "Limite de 3 cm (A): o tamanho isolado (antes 4 cm) não é mais critério absoluto, e 3 cm não é limiar recomendado.\n\nMulheres em idade fértil (B): também aparecem entre as indicações da EAU (risco de ruptura na gestação).\n\nJovens hipertensos (C): não é indicação de intervenção.",
    "reference": "EAU Guidelines on Renal Cell Carcinoma, 2024 — Angiomiolipoma",
    "tags": [
      "angiomiolipoma",
      "nefrectomia parcial",
      "embolização"
    ],
    "alert": "Gabarito discutível: as diretrizes da EAU incluem mulheres em idade fértil (B) entre as indicações de tratamento do angiomiolipoma, junto com tumores grandes, sintomas e seguimento inadequado. A banca marcou D."
  },
  {
    "id": "psugo2025-99",
    "topography": "4.2",
    "topic": "Câncer renal",
    "module": "Cirurgia",
    "text": "As biopsias percutâneas de tumores renais são eventualmente indicadas; a maioria dos pacientes com tumores renais é tratada sem o conhecimento prévio histológico destas lesões. Entretanto, essas biópsias podem ser indicadas para",
    "options": [
      "(A) Obter histologia de massas renais radiologicamente indeterminadas.",
      "(B) Selecionar pacientes com pequenas massas renais para espera vigilante (Watchful waiting).",
      "(C) Obter histologia antes ou simultaneamente com tratamentos ablativos como a nefrectomia parcial.",
      "(D) Selecionar a forma mais adequada de estratégia médica e cirúrgica no cenário de doença localizada em pacientes frágeis."
    ],
    "correctAnswer": 0,
    "explanation": "A biópsia percutânea de massa renal é indicada para obter histologia de lesões indeterminadas na imagem, selecionar pacientes com pequenas massas para vigilância ativa, obter histologia antes ou durante tratamentos ablativos e orientar terapia sistêmica na doença metastática.",
    "commentary": "Watchful waiting (B): a diretriz fala em vigilância ativa (active surveillance), conceito diferente.\n\nAblação \"como a nefrectomia parcial\" (C): nefrectomia parcial não é tratamento ablativo.\n\nDoença localizada em frágeis (D): a indicação descrita é para doença metastática, para escolher a terapia sistêmica.",
    "reference": "EAU Guidelines on Renal Cell Carcinoma, 2024",
    "tags": [
      "biópsia renal",
      "massa renal",
      "oncologia urológica"
    ]
  },
  {
    "id": "psugo2025-100",
    "topography": "4.2",
    "topic": "Câncer de próstata",
    "module": "Cirurgia",
    "text": "A biópsia de próstata é o método que, definitivamente, diagnostica o câncer deste órgão. Sua realização requer cuidados para obter os melhores resultados e evitar complicações. Para realizar este procedimento é recomendado que se use",
    "options": [
      "(A) abordagem transperineal devido ao menor risco de complicações hemorrágicas.",
      "(B) desinfecção cirúrgica de rotina da pele perineal para biópsia transperineal.",
      "(C) limpeza retal com iodopovidona antes da biópsia transretal de próstata se paciente tem história previa de prostatite pós biópsia prostática.",
      "(D) profilaxia alvo com base em swab retal ou cultura de fezes; ou profilaxia aumentada (duas ou mais classes diferentes de antibióticos); para biópsia transperineais."
    ],
    "correctAnswer": 1,
    "explanation": "Para biópsia de próstata por via transperineal, recomenda-se desinfecção cirúrgica de rotina da pele do períneo.",
    "commentary": "Transperineal pelo menor risco hemorrágico (A): a vantagem da via transperineal é o menor risco infeccioso, não hemorrágico.\n\nLimpeza retal apenas se prostatite prévia (C): a limpeza retal com iodopovidona é recomendada antes de toda biópsia transretal.\n\nProfilaxia dirigida por swab retal para transperineal (D): essas estratégias se aplicam à via transretal.",
    "reference": "EAU Guidelines on Prostate Cancer, 2024",
    "tags": [
      "biópsia de próstata",
      "câncer de próstata",
      "profilaxia antibiótica"
    ]
  }
];
