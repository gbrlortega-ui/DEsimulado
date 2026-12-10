import { Question } from '../types';

// Hospital Dr. Adolfo Bezerra de Menezes (SP) 2026 — residência médica. 80 questões, 4 alternativas.
// Gabarito conferido no gabarito comentado do AjudaMédico; explicações com texto próprio.
// Onde o oficial é discutível: outra alternativa aceita em `alsoAccepted` (com `alert`) ou marcada em `disputed`.
export const HABM_2026_QUESTIONS: Question[] = [
  {
    "id": "habm2026-1",
    "topography": "14",
    "topic": "Crise hipertensiva",
    "module": "Clínica Médica",
    "text": "Você, Médico, está atendendo na emergência psiquiátrica do Hospital Dr Adolfo Bezerra de Menezes (HABM) quando a enfermeira da triagem te chama para avaliar uma paciente. L.A.F., sexo feminino de 42 anos, sem comorbidades prévias conhecidas além do diagnóstico psiquiátrico de depressão. A paciente procurou o atendimento assintomática, apenas para renovar a receita do seu medicamento antidepressivo. Na triagem foi aferida a pressão arterial de 190x120 mmHg. A pressão foi aferida nos 4 membros não apresentando diferença nas aferições. Considerando a nova diretriz brasileira de hipertensão arterial, atualizada em 2025, qual das seguintes alternativas classifica melhor esse evento e qual seria a conduta adequada:",
    "options": [
      "(A) Crise hipertensiva, com indicação do uso anti-hipertensivos imediatamente, com o objetivo de alcançar uma pressão arterial alvo menor do que 120x80mmHg nas primeiras 3 horas, devendo ser reavaliada a cada 1 hora.",
      "(B) Emergência hipertensiva, um quadro de provável dissecção de aorta. Prescrever anti hipertensivos imediatamente e manter níveis de pressão arterial sistólica abaixo de 140 mmHg.",
      "(C) Urgência hipertensiva, orientar acompanhamento ambulatorial para investigação de hipertensão arterial sistêmica.",
      "(D) Elevação importante da pressão arterial, definida por pressão arterial maior ou igual a 180x110 mmHg, sem evidência clínica de lesão de órgão alvo progressiva. Pode ser prescrito anti-hipertensivo oral e a paciente deve ser reavaliada clinicamente em até 7 dias com um alvo pressórico menor do que 160x100mmHg, sem necessidade de observação em unidade de emergência."
    ],
    "correctAnswer": 3,
    "explanation": "PA ≥ 180 x 110 mmHg sem sintomas nem sinais de lesão aguda de órgão-alvo não é emergência. A Diretriz Brasileira de Hipertensão de 2025 descreve esse quadro como elevação importante da pressão arterial, em vez do antigo termo \"urgência hipertensiva\": inicia-se ou ajusta-se o anti-hipertensivo oral e reavalia-se em até 7 dias, sem necessidade de observação na emergência nem de redução rápida da PA.",
    "commentary": "Crise hipertensiva com alvo < 120 x 80 em 3 h (A): queda rápida da PA em assintomático pode causar isquemia cerebral e coronariana.\n\nEmergência por dissecção de aorta (B): não há dor nem diferença de pressão entre os membros.\n\nUrgência hipertensiva com seguimento ambulatorial (C): é a nomenclatura antiga, e a conduta omite o ajuste do tratamento e o prazo de reavaliação.",
    "reference": "Diretriz Brasileira de Hipertensão Arterial — SBC/SBH/SBN (2025)",
    "tags": [
      "cardiologia",
      "hipertensão arterial",
      "crise hipertensiva"
    ]
  },
  {
    "id": "habm2026-2",
    "topography": "2.1",
    "topic": "Pneumonia comunitária",
    "module": "Clínica Médica",
    "text": "E.N.S., 24 anos, está em observação na emergência do Hospital Psiquiátrico Dr. Adolfo Bezerra de Menezes, há 6 horas, devido a transtornos mentais e comportamentais devido ao uso de múltiplas drogas e ao uso de outras substâncias psicoativas (Cid.10 F19). Não apresenta nenhuma comorbidade clínica, não faz uso de nenhuma medicação de uso contínuo, queixa-se de tosse produtiva e febre com início dos sintomas há 6 dias. Ao exame físico apresenta-se febril 38ºC, em regular estado geral. A ausculta pulmonar apresenta murmúrio vesicular presente bilateral, diminuído com base direita com a presença de crepitações. Sinais vitais estão estáveis com pressão arterial de 110x80 mmHg; Frequência cardíaca de 82 bpm, Saturação de 96% em ar ambiente. Considerando a hipótese diagnóstica de pneumonia bacteriana adquirida na comunidade, qual o principal agente etiológico:",
    "options": [
      "(A) Staphylococcus aureus",
      "(B) Streptococcus pneumoniae",
      "(C) Legionella spp",
      "(D) Pseudomonas aeruginosa"
    ],
    "correctAnswer": 1,
    "explanation": "Adulto jovem, sem comorbidades, estável, com quadro clínico de pneumonia adquirida na comunidade: o principal agente em todos os cenários é o Streptococcus pneumoniae.",
    "commentary": "Staphylococcus aureus (A): considerar pós-influenza, usuários de drogas injetáveis com endocardite ou pneumonia necrosante.\n\nLegionella (C): atípico, mais em formas graves e surtos ligados à água.\n\nPseudomonas (D): em bronquiectasia, DPOC grave, uso recente de antibiótico ou internação.",
    "reference": "Diretrizes Brasileiras para Pneumonia Adquirida na Comunidade — SBPT (2018) / ATS/IDSA (2019)",
    "tags": [
      "pneumologia",
      "pneumonia adquirida na comunidade",
      "pneumococo"
    ]
  },
  {
    "id": "habm2026-3",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Devido ao número elevado de pacientes internados com diagnóstico de diabetes melitus tipo 2 (DM2) internados no Hospital Psiquiátrico Dr. Adolfo Bezerra de Menezes, foi solicitado pela diretoria clínica que o tratamento para diabetes desses pacientes fosse revisado, pelo médico assistente desses pacientes. Com base nas diretrizes da Sociedade Brasileira de Diabetes julgue as afirmativas abaixo em verdadeiro e falso e assinale a alternativa correta:\n\nI- Paciente diabético, sem sobrepeso, com risco cardiovascular baixo e hemoglobina glicada (HBA1C) menor que 7,5% está indicado o tratamento com metformina.\nII- Paciente diabético, obeso, com risco cardiovascular baixo e hemoglobina glicada (HBA1C) menor que 7,5% está indicado o tratamento com Tirzepatida e Análogo de GLP-1.\nIII- Não é indicada a estratificação de risco cardiovascular para iniciar o tratamento de pacientes com DM2.\nIV- Os medicamentos da classe dos Inibidores de SGLT-2 e dos Análogos de GLP-1, além de serem usados no tratamento da diabetes atuam diminuindo risco de eventos cardiovasculares.\nV- Para pacientes obesos e com alto risco cardiovascular está contra-indicado o uso isolado de apenas um medicamento antidiabético.",
    "options": [
      "(A) V, V, V, V, F",
      "(B) V, F, V, F, V",
      "(C) V, F, F, V, V",
      "(D) F, F, F, F, V"
    ],
    "correctAnswer": 2,
    "explanation": "I verdadeira: sem obesidade, baixo risco e HbA1c < 7,5%, começa-se com metformina.\n\nII falsa: o paciente obeso pode receber agonista de GLP-1 ou tirzepatida, mas não as duas juntas (a tirzepatida já é agonista GIP/GLP-1).\n\nIII falsa: a SBD orienta estratificar o risco cardiovascular, que define a escolha inicial.\n\nIV verdadeira: iSGLT2 e agonistas de GLP-1 reduzem eventos cardiovasculares.\n\nV verdadeira: com alto risco cardiovascular, a SBD recomenda associar desde o início um fármaco com benefício cardiovascular à metformina.",
    "commentary": "V, V, V, V, F (A): II e III são falsas e V é verdadeira.\n\nV, F, V, F, V (B): III é falsa e IV é verdadeira.\n\nF, F, F, F, V (D): I e IV são verdadeiras.",
    "reference": "Diretriz da Sociedade Brasileira de Diabetes (2024)",
    "tags": [
      "endocrinologia",
      "diabetes tipo 2",
      "iSGLT2",
      "agonistas de GLP-1"
    ]
  },
  {
    "id": "habm2026-4",
    "topography": "10",
    "topic": "HIV/AIDS",
    "module": "Clínica Médica",
    "text": "Durante o processo de internação hospitalar psiquiátrica em nosso serviço são solicitados exames laboratoriais admissionais. Você, médico de plantão, recebe os exames da paciente M.R.B., 23 anos, sexo feminino, com diagnóstico de HIV há 2 anos, em tratamento regular com o esquema antirretroviral habitual (Tenofovir, Lamivudina e Dolutegravir), sem outras comorbidades. A paciente foi internada devido ao diagnóstico recente de transtorno afetivo bipolar (CID10 - F31.9), sem tratamento até o momento. Você recebe os exames dessa paciente que apresenta alteração apenas no valor da creatinina plasmática (Cr) 1,4 mg/dl (Valor de referência: 0,6 a 1,2mg/dl). Em relação ao aumento da creatinina e o uso TARV da paciente é correto afirmar:",
    "options": [
      "(A) O dolutegravir aumenta a creatinina sérica por meio da inibição dos transportadores renais de excreção, o que leva ao aumento da sua concentração no sangue, sem afetar a taxa de filtração glomerular, indicando que a função renal pode não estar comprometida.",
      "(B) Não há relatos na literatura de disfunção renal devido ao uso do tenofovir.",
      "(C) O mais indicado seria suspender a TARV e repetir o exame alterado em 2 semanas.",
      "(D) O valor alterado da creatinina certamente não tem nenhuma relação com a terapia antirretroviral (TARV) da paciente."
    ],
    "correctAnswer": 0,
    "explanation": "O dolutegravir inibe o transportador OCT2 na secreção tubular de creatinina e eleva a creatinina sérica em 0,1–0,15 mg/dL nas primeiras semanas, sem alterar a filtração glomerular real. O tenofovir (TDF), por outro lado, pode causar lesão tubular verdadeira, de modo que a função renal deve ser acompanhada (taxa de filtração, fósforo, proteinúria).",
    "commentary": "Sem relatos de lesão por tenofovir (B): o TDF é nefrotóxico (síndrome de Fanconi, queda da TFG).\n\nSuspender a TARV (C): interromper a TARV traz risco de falha e resistência; ajusta-se o esquema se houver lesão comprovada.\n\nCertamente sem relação com a TARV (D): tanto o dolutegravir quanto o tenofovir podem alterar a creatinina.",
    "reference": "Ministério da Saúde — PCDT para Manejo da Infecção pelo HIV em Adultos (2024)",
    "tags": [
      "infectologia",
      "HIV",
      "TARV",
      "dolutegravir",
      "creatinina"
    ]
  },
  {
    "id": "habm2026-5",
    "topography": "13",
    "topic": "TEPT",
    "module": "Clínica Médica",
    "text": "Um paciente de 32 anos, vítima de assalto há 4 meses, apresenta pesadelos recorrentes com o evento, evita sair de casa, tem hipervigilância e irritabilidade. Qual das opções abaixo é critérios diagnósticos obrigatórios segundo o DSM-5 para o diagnóstico de TEPT?",
    "options": [
      "(A) Presença de sintomas dissociativos e psicóticos.",
      "(B) Exposição a evento traumático real ou ameaçador.",
      "(C) Sintomas depressivos com anedonia.",
      "(D) Lembranças intrusivas de caráter vago, sem relação com o trauma."
    ],
    "correctAnswer": 1,
    "explanation": "O critério A do TEPT no DSM-5 é obrigatório: exposição a morte real ou ameaçada, lesão grave ou violência sexual, vivida diretamente, testemunhada, ocorrida com pessoa próxima ou por exposição repetida a detalhes aversivos. Somam-se sintomas intrusivos, evitação, alterações negativas de cognição e humor e hiperexcitação por mais de 1 mês.",
    "commentary": "Sintomas dissociativos e psicóticos (A): podem ocorrer (subtipo dissociativo), mas não são obrigatórios.\n\nSintomas depressivos com anedonia (C): podem aparecer no grupo de alterações do humor, mas não são critério obrigatório.\n\nLembranças vagas sem relação com o trauma (D): as intrusões são lembranças do próprio evento traumático.",
    "reference": "DSM-5-TR",
    "tags": [
      "psiquiatria",
      "transtorno de estresse pós-traumático",
      "trauma psicológico"
    ]
  },
  {
    "id": "habm2026-6",
    "topography": "13",
    "module": "Clínica Médica",
    "text": "Sobre a Síndrome de Tourette, assinale a alternativa correta:",
    "options": [
      "(A) Os tiques motores são sempre complexos e iniciam-se na adolescência.",
      "(B) O diagnóstico requer a presença de tiques motores e vocais por pelo menos 1 ano.",
      "(C) O transtorno está frequentemente associado ao autismo.",
      "(D) O tratamento de primeira linha é o uso de antidepressivos tricíclicos."
    ],
    "correctAnswer": 1,
    "explanation": "Na síndrome de Tourette, há múltiplos tiques motores e pelo menos um vocal (não necessariamente ao mesmo tempo), por mais de 1 ano desde o primeiro tique, com início antes dos 18 anos.",
    "commentary": "Tiques sempre complexos na adolescência (A): começam em geral entre 4 e 6 anos, como tiques motores simples.\n\nAssociação frequente com autismo (C): as comorbidades mais comuns são TDAH e TOC.\n\nTricíclicos como primeira linha (D): o tratamento inicial é comportamental (CBIT); entre os medicamentos usam-se alfa-2 agonistas (clonidina, guanfacina) e antipsicóticos (aripiprazol).",
    "reference": "DSM-5-TR / AAN — Practice Guideline on Treatment of Tics (2019)",
    "tags": [
      "psiquiatria",
      "síndrome de Tourette",
      "tiques"
    ]
  },
  {
    "id": "habm2026-7",
    "topography": "13",
    "topic": "Esquizofrenia",
    "module": "Clínica Médica",
    "text": "Durante uma entrevista, o paciente afirma: “Eu sei que as pessoas estão falando de mim pelas cores das roupas que vestem”. Esse fenômeno é melhor classificado como:",
    "options": [
      "(A) Ideia supervalorizada",
      "(B) Delírio de referência",
      "(C) Alucinação auditiva",
      "(D) Delírio místico"
    ],
    "correctAnswer": 1,
    "explanation": "O paciente atribui significado pessoal e autorreferente a fatos neutros (as cores das roupas) com convicção inabalável: delírio de referência.",
    "commentary": "Ideia supervalorizada (A): crença compreensível, carregada de afeto, mas sem a irredutibilidade e o absurdo do delírio.\n\nAlucinação auditiva (C): percepção sem objeto; aqui há interpretação delirante de algo real.\n\nDelírio místico (D): tem tema religioso ou sobrenatural.",
    "reference": "Dalgalarrondo — Psicopatologia e Semiologia dos Transtornos Mentais",
    "tags": [
      "psiquiatria",
      "psicopatologia",
      "delírio"
    ]
  },
  {
    "id": "habm2026-8",
    "topography": "13",
    "topic": "Risco de suicídio",
    "module": "Clínica Médica",
    "text": "Um homem de 28 anos é levado ao pronto-socorro por familiares após apresentar comportamento desorganizado, agitação psicomotora e discurso incoerente. Ele tenta agredir a equipe e recusa qualquer contato. Qual é a conduta mais adequada e imediata?",
    "options": [
      "(A) Tentar entrevista diagnóstica detalhada antes de qualquer intervenção.",
      "(B) Contê-lo fisicamente apenas com familiares, evitando uso de medicamentos.",
      "(C) Priorizar a contenção física e química para garantir segurança do paciente e da equipe.",
      "(D) Encaminhar diretamente para internação psiquiátrica sem abordagem inicial."
    ],
    "correctAnswer": 2,
    "explanation": "Paciente agitado que tenta agredir a equipe e recusa contato: com risco iminente, prioriza-se a segurança de todos com contenção mecânica (por equipe treinada) e tranquilização medicamentosa (antipsicótico e/ou benzodiazepínico), seguidas de avaliação clínica e psiquiátrica.\n\nNos protocolos atuais, a abordagem verbal (desescalonamento) é sempre a primeira tentativa; a contenção física e química fica para quando ela falha ou o risco é iminente, como neste caso.",
    "commentary": "Entrevista detalhada antes de intervir (A): é impossível e insegura num paciente agressivo.\n\nContenção só pelos familiares, sem medicação (B): perigosa e inadequada; a contenção é feita pela equipe e geralmente com medicação.\n\nInternação direta sem abordagem (D): é preciso estabilizar e afastar causas orgânicas (intoxicação, delirium) antes.",
    "reference": "ABP — Diretrizes para o manejo da agitação psicomotora (Consenso Brasileiro, 2019)",
    "tags": [
      "psiquiatria",
      "agitação psicomotora",
      "emergência psiquiátrica",
      "contenção"
    ]
  },
  {
    "id": "habm2026-9",
    "topography": "13",
    "topic": "Esquizofrenia",
    "module": "Clínica Médica",
    "text": "Uma paciente de 26 anos previamente higida apresenta, há 10 dias, delírios persecutórios e alucinações auditivas. Os sintomas começaram após intensa situação de estresse familiar. O\n\nexame físico é normal, e não há uso de substâncias psicoativas. Qual é o diagnóstico mais provável?",
    "options": [
      "(A) Esquizofrenia",
      "(B) Transtorno esquizofreniforme",
      "(C) Transtorno psicótico breve",
      "(D) Transtorno delirante persistente"
    ],
    "correctAnswer": 2,
    "explanation": "Sintomas psicóticos (delírios, alucinações) de início súbito após estressor importante, com duração de 10 dias: transtorno psicótico breve (mais de 1 dia e menos de 1 mês, com retorno ao funcionamento prévio).",
    "commentary": "Esquizofrenia (A): exige 6 meses de doença.\n\nEsquizofreniforme (B): entre 1 e 6 meses.\n\nTranstorno delirante (D): delírio isolado por mais de 1 mês, sem alucinações proeminentes.",
    "reference": "DSM-5-TR",
    "tags": [
      "psiquiatria",
      "transtorno psicótico breve",
      "psicoses"
    ]
  },
  {
    "id": "habm2026-10",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Clínica Médica",
    "text": "Mulher, 45 anos, recém-diagnosticada com vírus da imunodeficiência humana, com contagem de células CD4 de 80. Apresenta tosse seca, febre baixa e emagrecimento. Radiografia de tórax mostra infiltrado com cavitação em lobo superior direito. Duas baciloscopias de escarro foram negativas. Qual exame é mais indicado para confirmar o provável diagnóstico?",
    "options": [
      "(A) PPD",
      "(B) Teste rápido molecular para Mycobacterium tuberculosis (GeneXpert) em escarro ou lavado broncoalveolar",
      "(C) Cultura em meio de Löwenstein-Jensen apenas",
      "(D) TC de tórax de alta resolução com biópsia de pele simultânea."
    ],
    "correctAnswer": 1,
    "explanation": "PVHIV com CD4 baixo, sintomas e cavitação apical sugerem tuberculose pulmonar, mesmo com baciloscopia negativa (a paucibacilaridade é comum em imunossuprimidos). O teste rápido molecular (GeneXpert MTB/RIF) em escarro ou lavado broncoalveolar é o exame indicado: mais sensível e já detecta resistência à rifampicina. Cultura e teste de sensibilidade completam a investigação.",
    "commentary": "PPD (A): avalia infecção latente e é frequentemente anérgico com CD4 baixo.\n\nApenas cultura (C): é demorada (semanas); deve ser solicitada junto com o TRM, não isoladamente.\n\nTC de alta resolução com biópsia de pele (D): não confirma tuberculose.",
    "reference": "Ministério da Saúde — Manual de Recomendações para o Controle da Tuberculose no Brasil (2019)",
    "tags": [
      "infectologia",
      "tuberculose",
      "HIV",
      "teste rápido molecular"
    ]
  },
  {
    "id": "habm2026-11",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Clínica Médica",
    "text": "Homem, 29 anos, usuário de cocaína, álcool e crack, morador de áreas livres, em tratamento para TB pulmonar, apresenta melhora inicial. Após 4 meses em uso regular do tratamento supervisionado pela equipe do “Consultório na Rua”, apresentou nova positivação de bacilo álcool ácido resistente no escarro 3+/4+. O achado sugere:",
    "options": [
      "(A) Tratamento irregular",
      "(B) Superinfecção por outra micobactéria",
      "(C) Tuberculose multirresistente (TB-MDR)",
      "(D) Erro laboratorial na baciloscopia com viés na coleta do exame."
    ],
    "correctAnswer": 2,
    "explanation": "Baciloscopia novamente positiva (3+) no 4º mês de tratamento supervisionado e regular define falência terapêutica. Com adesão garantida, a principal suspeita é tuberculose resistente (TB-MDR), e deve-se pedir TRM, cultura e teste de sensibilidade.",
    "commentary": "Tratamento irregular (A): o enunciado diz que o tratamento foi supervisionado e regular.\n\nSuperinfecção por outra micobactéria (B): possível, mas muito menos provável; a cultura com identificação esclarece.\n\nErro laboratorial (D): não se presume erro diante de baciloscopia 3+ coerente com falência.",
    "reference": "Ministério da Saúde — Manual de Recomendações para o Controle da Tuberculose no Brasil (2019)",
    "tags": [
      "infectologia",
      "tuberculose",
      "tuberculose multirresistente",
      "falência terapêutica"
    ]
  },
  {
    "id": "habm2026-12",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Clínica Médica",
    "text": "Homem, 40 anos, tabagista, usuário e com dependência ao álcool, apresenta tosse perda de peso e sudorese noturna. Baciloscopia positiva. Inicia tratamento com RHZE. Após 2 semanas, houve melhora parcial dos sintomas iniciais e iniciou quadro sugestivo de neuropatia periférica. Qual medida deve ser instituída para o tratamento deste quadro?",
    "options": [
      "(A) Uso piridoxina (vitamina B6)",
      "(B) Uso de sulfametoxazol-trimetoprim",
      "(C) Suspensão imediata da rifampicina",
      "(D) Uso de ácido folínico."
    ],
    "correctAnswer": 0,
    "explanation": "A isoniazida causa neuropatia periférica por deficiência de piridoxina (vitamina B6), com risco maior em etilistas, desnutridos, diabéticos, PVHIV e gestantes. O tratamento (e a profilaxia nesses grupos) é piridoxina, mantendo-se o esquema.",
    "commentary": "Sulfametoxazol-trimetoprim (B): profilaxia de pneumocistose, sem relação com neuropatia.\n\nSuspender a rifampicina (C): a rifampicina não causa neuropatia, e a isoniazida também é mantida.\n\nÁcido folínico (D): usado com pirimetamina ou metotrexato.",
    "reference": "Ministério da Saúde — Manual de Recomendações para o Controle da Tuberculose no Brasil (2019)",
    "tags": [
      "infectologia",
      "tuberculose",
      "isoniazida",
      "neuropatia periférica"
    ]
  },
  {
    "id": "habm2026-13",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Clínica Médica",
    "text": "Paciente de 30 anos, PVHIV diagnosticado concomitante com tuberculose pulmonar. Após 4 semanas de tratamento para TB e início da TARV, evolui com febre, linfonodomegalias e piora radiológica. O quadro é sugestivo de:",
    "options": [
      "(A) Falha terapêutica por resistência da micobactéria ao etambutol",
      "(B) Síndrome inflamatória da reconstituição imune (IRIS)",
      "(C) Infecção oportunista concomitante",
      "(D) Reação adversa ao etambutol."
    ],
    "correctAnswer": 1,
    "explanation": "Piora clínica e radiológica paradoxal (febre, linfonodomegalia, novos infiltrados) poucas semanas após iniciar a TARV em paciente tratando tuberculose: síndrome inflamatória da reconstituição imune. Mantêm-se TARV e tuberculostáticos; anti-inflamatório ou corticoide nos casos moderados a graves.",
    "commentary": "Resistência ao etambutol (A): falência por resistência não costuma aparecer em 4 semanas com piora inflamatória.\n\nInfecção oportunista concomitante (C): deve ser excluída, mas o padrão temporal indica IRIS.\n\nReação adversa ao etambutol (D): causa neurite óptica, não febre e linfonodomegalia.",
    "reference": "Ministério da Saúde — PCDT para Manejo da Infecção pelo HIV em Adultos (2024)",
    "tags": [
      "infectologia",
      "HIV",
      "tuberculose",
      "síndrome inflamatória da reconstituição imune"
    ]
  },
  {
    "id": "habm2026-14",
    "topography": "2.1",
    "topic": "Pneumonia hospitalar",
    "module": "Clínica Médica",
    "text": "Homem, 68 anos, com DPOC, diabetes mellitus e insuficiência renal crônica (ClCr 35 mL/min), interna por pneumonia associada à ventilação mecânica (PAV). No terceiro dia de internação, apresenta febre, secreção purulenta abundante no tubo orotraqueal e leucocitose. A gasometria mostra hipoxemia moderada. Foi iniciada terapia empírica com meropenem e vancomicina. Após 48h, o resultado de cultura de aspirado traqueal identificou Klebsiella pneumoniae, ESBL + e com sensibilidade plena aos carbapenêmicos, e hemoculturas negativas. O paciente apresenta melhora clínica e estabilidade hemodinâmica. Com base nos princípios de Stewardship Antimicrobiano, qual deve ser a conduta mais adequada?",
    "options": [
      "(A) Manter meropenem e vancomicina por 14 dias, devido à gravidade do quadro inicial",
      "(B) Suspender vancomicina, manter meropenem em monoterapia ajustado à função renal e reavaliar tempo de tratamento total",
      "(C) Descalonar meropenem para ceftriaxona, já que houve melhora clínica",
      "(D) Suspender todos os antimicrobianos, já que as hemoculturas foram negativas"
    ],
    "correctAnswer": 1,
    "explanation": "Princípio do stewardship: diante da cultura, descalonar. Sem MRSA, a vancomicina deve ser suspensa (também pela função renal). Para Klebsiella ESBL+, o carbapenêmico é a escolha; o meropenem segue ajustado ao clearance, e o tempo total de tratamento da PAV costuma ser de 7 dias com boa resposta.",
    "commentary": "Manter os dois por 14 dias (A): contraria o descalonamento e expõe o paciente a toxicidade e resistência.\n\nCeftriaxona (C): é hidrolisada pelas ESBL e falharia.\n\nSuspender tudo (D): hemocultura negativa não exclui pneumonia; a cultura do aspirado identificou o agente.",
    "reference": "IDSA/ATS — HAP/VAP Guidelines (2016) / IDSA — Guidance on AMR Gram-Negative Infections (2024)",
    "tags": [
      "infectologia",
      "pneumonia associada à ventilação",
      "stewardship antimicrobiano",
      "ESBL"
    ]
  },
  {
    "id": "habm2026-15",
    "topography": "14",
    "topic": "Sepse e choque séptico",
    "module": "Clínica Médica",
    "text": "Homem, 67 anos, hipertenso e diabético, chega ao pronto-socorro com história de febre, tosse produtiva e dispneia há 3 dias. Exame físico: PA 85/50 mmHg, FC 118 bpm, FR 32 irpm, SpO₂ 86% em ar ambiente, Glasgow 13. Lactato sérico: 3,2 mmol/L. Exames laboratoriais iniciais mostram leucocitose com desvio à esquerda e creatinina elevada (2,1 mg/dL, basal 1,0 mg/dL). Foram colhidas hemoculturas e iniciado oxigênio suplementar. Com base nas recomendações mais recentes do Surviving Sepsis Campaign, qual a sequência de condutas prioritárias?",
    "options": [
      "(A) Administrar antibióticos dentro da primeira hora, iniciar ressuscitação volêmica com 30 mL/kg de cristaloide, monitorar PAM e iniciar vasopressores se necessário para manter PAM ≥65 mmHg.",
      "(B) Iniciar antibioticoterapia apenas após resultado das culturas, administrar 20 mL/kg de cristaloide e aguardar nova gasometria antes de considerar vasopressor.",
      "(C) Repor 10 mL/kg de albumina, iniciar vasopressor imediato sem volume prévio e retardar antibiótico até estabilização hemodinâmica.",
      "(D) Solicitar TC de tórax e cultura urinária antes de iniciar antibióticos e adiar volume até confirmação do foco infeccioso."
    ],
    "correctAnswer": 0,
    "explanation": "Pneumonia com hipotensão, taquipneia, rebaixamento da consciência, hiperlactatemia e lesão renal: sepse com hipoperfusão. Pelo Surviving Sepsis Campaign: culturas e antibiótico em até 1 hora, 30 mL/kg de cristaloide nas primeiras 3 horas e vasopressor (noradrenalina) para manter PAM ≥ 65 mmHg se a hipotensão persistir.",
    "commentary": "Antibiótico só após as culturas (B): o resultado demora dias; cada hora de atraso aumenta a mortalidade.\n\nAlbumina e vasopressor sem volume, retardando antibiótico (C): o cristaloide é a primeira escolha e o antibiótico não pode esperar.\n\nTC e urocultura antes do antibiótico, adiando volume (D): exames não devem atrasar o tratamento.",
    "reference": "Surviving Sepsis Campaign — International Guidelines (2021) / ILAS",
    "tags": [
      "medicina intensiva",
      "sepse",
      "choque séptico"
    ]
  },
  {
    "id": "habm2026-16",
    "topography": "13",
    "topic": "Abstinência alcoólica",
    "module": "Clínica Médica",
    "text": "Um homem de 54 anos procura o pronto-atendimento com queixa de insônia, ansiedade intensa, palpitações e tremores nas mãos há 3 dias. Refere histórico de etilismo crônico (1 litro de destilado/dia por 10 anos) e nega uso de outras substâncias. Está em abstinência há 48 horas por orientação médica após internação por gastrite erosiva. Ao exame, encontra-se agitado, sudoreico, taquicárdico (FC 118 bpm) e com pressão arterial 150x95 mmHg. Não há sinais neurológicos focais nem delirium. Com base no quadro descrito, qual é a conduta inicial mais adequada?",
    "options": [
      "(A) Iniciar quetiapina 50 mg à noite para controle da agitação e insônia.",
      "(B) Prescrever clonazepam 0,5 mg sob demanda e manter observação ambulatorial.",
      "(C) Iniciar diazepam e monitorar sinais vitais e eletrólitos em ambiente hospitalar.",
      "(D) Administrar haloperidol intramuscular e observar melhora clínica nas próximas horas."
    ],
    "correctAnswer": 2,
    "explanation": "Síndrome de abstinência alcoólica moderada (ansiedade, tremor, sudorese, taquicardia, hipertensão) 48 horas após parar de beber, em etilista pesado: risco de convulsões e delirium tremens. A conduta é benzodiazepínico de meia-vida longa (diazepam), tiamina antes de soro glicosado e observação hospitalar com monitorização de sinais vitais e eletrólitos (CIWA-Ar).",
    "commentary": "Quetiapina (A): antipsicóticos reduzem o limiar convulsivo e não tratam a abstinência.\n\nClonazepam em baixa dose sob demanda ambulatorial (B): dose insuficiente para quadro moderado em etilista pesado, sem vigilância.\n\nHaloperidol IM (D): não previne convulsões nem delirium; só é usado como adjuvante para alucinações.",
    "reference": "ABP — Diretrizes para o tratamento da síndrome de abstinência alcoólica / ASAM — Alcohol Withdrawal Management Guideline (2020)",
    "tags": [
      "psiquiatria",
      "síndrome de abstinência alcoólica",
      "benzodiazepínicos",
      "delirium tremens"
    ]
  },
  {
    "id": "habm2026-17",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Considerando-se as hérnias inguinais oblíquas externas em crianças e adultos, pode-se dizer que:",
    "options": [
      "(A) Diferem quanto a etiologia, sendo congênitas nas crianças e adquiridas quando surgem em adultos",
      "(B) Guardam diferença quanto a relação do saco herniário com os vasos epigástricos",
      "(C) Sugerem tratamento diferente quanto a altura de ligadura do saco herniário",
      "(D) Todas as afirmações acima são verdadeiras"
    ],
    "correctAnswer": 3,
    "explanation": "A banca considerou verdadeiras as três afirmações: na criança, a hérnia indireta é congênita (persistência do conduto peritoniovaginal) e, no adulto, tratada como adquirida (fraqueza da parede somada à predisposição); a anatomia do canal muda com a idade (na criança o canal é curto e os anéis quase se sobrepõem); e o tratamento difere — na criança basta a ligadura alta do saco (herniotomia), enquanto no adulto é preciso reforçar a parede (hernioplastia).",
    "commentary": "Diferem quanto à etiologia (A): considerada correta, mas não é a única.\n\nRelação com os vasos epigástricos (B): considerada correta pela banca.\n\nAltura da ligadura do saco (C): considerada correta pela banca.",
    "reference": "Sabiston — Tratado de Cirurgia / HerniaSurge — International Guidelines for Groin Hernia Management (2018)",
    "tags": [
      "cirurgia",
      "hérnia inguinal",
      "anatomia do canal inguinal"
    ],
    "alert": "Gabarito discutível: a hérnia oblíqua externa (indireta) é sempre lateral aos vasos epigástricos inferiores, na criança e no adulto, de modo que a afirmação B é questionável; a ligadura alta do saco também é feita nas duas idades (o que muda é o reforço da parede). Se B e C forem consideradas falsas, a resposta seria A. A banca manteve D.",
    "disputed": [
      0
    ]
  },
  {
    "id": "habm2026-18",
    "topography": "3.1",
    "topic": "Úlcera péptica",
    "module": "Cirurgia",
    "text": "Ao entrar na Cavidade Abdominal, para execução de Vagotomias, a relação habitual dos dois Nervos Vagos é:",
    "options": [
      "(A) O Nervo Vago direito entra por trás do Esôfago e é distribuído para a superfície posterior do Estômago, enquanto o Nervo Vago esquerdo fica na face anterior",
      "(B) O Nervo Vago direito fica na superfície anterior e o Nervo Vago esquerdo na face posterior",
      "(C) Ambos os Nervos Vago ficam na face posterior do Estômago",
      "(D) Ambos os Nervos Vago ficam na face anterior do Estômago"
    ],
    "correctAnswer": 0,
    "explanation": "Pela rotação do estômago no período embrionário, o vago esquerdo passa a ocupar a face anterior do esôfago e do estômago, e o vago direito, a face posterior (\"LARP\": left anterior, right posterior).",
    "commentary": "Direito anterior e esquerdo posterior (B): é o inverso da anatomia habitual.\n\nAmbos posteriores (C) ou ambos anteriores (D): cada tronco fica em uma face.",
    "reference": "Sabiston — Tratado de Cirurgia / Netter — Atlas de Anatomia Humana",
    "tags": [
      "cirurgia",
      "anatomia do estômago",
      "nervo vago",
      "vagotomia"
    ]
  },
  {
    "id": "habm2026-19",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "O tumor carcinóide do apêndice cecal:",
    "options": [
      "(A) Quando localizado na base de implantação do apêndice deve ser tratado com hemicolectomia",
      "(B) É o mais raro dos tumores apendiculares",
      "(C) Apresenta quadro clínico típico o que facilita seu diagnóstico",
      "(D) Tem maior tendência a metastatizar que os carcinóides ileais"
    ],
    "correctAnswer": 0,
    "explanation": "O tumor neuroendócrino (carcinoide) do apêndice costuma ser achado incidental de apendicectomia. Apendicectomia simples basta para tumores < 1–2 cm na ponta; a hemicolectomia direita é indicada para tumores > 2 cm, na base do apêndice com margem comprometida ou invasão do mesoapêndice, invasão angiolinfática ou linfonodos.",
    "commentary": "Mais raro dos tumores apendiculares (B): é o tumor mais comum do apêndice.\n\nQuadro clínico típico (C): quase sempre é assintomático ou se apresenta como apendicite.\n\nMais metástases que os ileais (D): os carcinoides do íleo têm comportamento mais agressivo.",
    "reference": "ENETS — Guidance on Appendiceal Neuroendocrine Neoplasms (2023) / Sabiston",
    "tags": [
      "cirurgia",
      "tumor neuroendócrino",
      "apêndice cecal"
    ]
  },
  {
    "id": "habm2026-20",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Hérnia que tem um divertículo de Meckel no seu saco herniário é:",
    "options": [
      "(A) De Spinel",
      "(B) De Meckel",
      "(C) De Littre",
      "(D) Mcvay."
    ],
    "correctAnswer": 2,
    "explanation": "Hérnia de Littré: hérnia (geralmente inguinal ou femoral) cujo conteúdo é um divertículo de Meckel.",
    "commentary": "Spiegel (A): hérnia através da linha semilunar (aponeurose de Spiegel).\n\n\"De Meckel\" (B): não é epônimo de hérnia.\n\nMcVay (D): é uma técnica de herniorrafia (ligamento de Cooper), não um tipo de hérnia.",
    "reference": "Sabiston — Tratado de Cirurgia",
    "tags": [
      "cirurgia",
      "hérnias",
      "hérnia de Littré",
      "divertículo de Meckel"
    ]
  },
  {
    "id": "habm2026-21",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "A lei de Goodsall-Salmon é importante para localização de:",
    "options": [
      "(A) da doença de Crohn no delgado",
      "(B) do apêndice retrocecal",
      "(C) das fístulas ano retais.",
      "(D) do carcinoma de reto"
    ],
    "correctAnswer": 2,
    "explanation": "A regra de Goodsall-Salmon relaciona o orifício externo ao trajeto da fístula anorretal: com o paciente em litotomia e uma linha transversa pelo ânus, orifícios anteriores tendem a trajeto radial e reto até a cripta; posteriores, a trajeto curvo até a linha média posterior.",
    "commentary": "Doença de Crohn no delgado (A), apêndice retrocecal (B) e carcinoma de reto (D): a regra não se aplica a essas situações.",
    "reference": "ASCRS — Clinical Practice Guideline for Anorectal Abscess, Fistula-in-Ano and Rectovaginal Fistula (2022)",
    "tags": [
      "coloproctologia",
      "fístula anal",
      "regra de Goodsall"
    ]
  },
  {
    "id": "habm2026-22",
    "topography": "1.5",
    "module": "Cirurgia",
    "text": "Durante uma Tireoidectomia devemos ter atenção cuidadosa com um nervo específico. Qual seu nome?",
    "options": [
      "(A) Nervo Trigêmeo",
      "(B) Nervo Alveolar Inferior",
      "(C) Nervo Vago",
      "(D) Nervo Laríngeo Recorrente"
    ],
    "correctAnswer": 3,
    "explanation": "O nervo laríngeo recorrente corre no sulco traqueoesofágico, junto à artéria tireoidiana inferior, e inerva quase toda a musculatura intrínseca da laringe. Sua lesão causa rouquidão (unilateral) ou insuficiência respiratória (bilateral). Também se preserva o ramo externo do laríngeo superior.",
    "commentary": "Trigêmeo (A) e alveolar inferior (B): nervos da face, fora do campo da tireoidectomia.\n\nVago (C): passa na bainha carotídea, lateral ao campo; o nervo em risco é o seu ramo recorrente.",
    "reference": "ATA — Management Guidelines for Thyroid Cancer (2015) / Sabiston",
    "tags": [
      "cirurgia de cabeça e pescoço",
      "tireoidectomia",
      "nervo laríngeo recorrente"
    ]
  },
  {
    "id": "habm2026-23",
    "topography": "16",
    "topic": "Obstrução intestinal",
    "module": "Cirurgia",
    "text": "A obstrução intestinal funcional corresponde ao chamado íleo paralítico porque nessas circunstâncias o intestino perde sua capacidade contrátil.",
    "options": [
      "(A) Afirmação e razão corretas e se correspondem",
      "(B) Afirmação e razão corretas, mas não se correspondem",
      "(C) Afirmação correta, razão falsa",
      "(D) Afirmação falsa, razão correta"
    ],
    "correctAnswer": 0,
    "explanation": "A obstrução funcional (íleo paralítico ou adinâmico) ocorre sem barreira mecânica: o intestino perde a capacidade de peristalse (pós-operatório, distúrbios eletrolíticos, peritonite, opioides). A afirmação e a razão estão corretas, e a segunda explica a primeira.",
    "commentary": "Corretas sem correspondência (B), afirmação correta com razão falsa (C) e afirmação falsa (D): a perda da contratilidade é exatamente o que define o íleo paralítico.",
    "reference": "Sabiston — Tratado de Cirurgia",
    "tags": [
      "cirurgia",
      "obstrução intestinal",
      "íleo paralítico"
    ]
  },
  {
    "id": "habm2026-24",
    "topography": "16",
    "topic": "Obstrução intestinal",
    "module": "Cirurgia",
    "text": "Diante da suspeita de obstrução intestinal, na análise do Rx simples de abdome, devemos ter em mente que:",
    "options": [
      "(A) No adulto normal, o delgado é visualizado pela distribuição regular de ar em toda sua extensão",
      "(B) A visualização de ar na zona proximal a obstrução é um dos sinais radiológicos tardios",
      "(C) A presença de ar no delgado em qualquer grupo etário só ocorre em casos de obstrução intestinal",
      "(D) A presença de ar no delgado, no adulto, só ocorre em casos de obstrução intestinal"
    ],
    "correctAnswer": 2,
    "explanation": "A banca seguiu o raciocínio clássico de que o delgado é zona de trânsito rápido e normalmente não se vê ar nele na radiografia simples, de modo que ar no delgado sugeriria obstrução.",
    "commentary": "Distribuição regular de ar no delgado do adulto (A): o adulto normal tem pouco ou nenhum gás visível no delgado.\n\nAr proximal à obstrução como sinal tardio (B): a distensão gasosa proximal é sinal precoce.\n\nAlternativa D: é a afirmação tecnicamente mais aceitável. Em lactentes e crianças pequenas é normal haver gás no delgado (a C erra ao dizer \"qualquer grupo etário\"), enquanto no adulto ele é incomum, embora também possa aparecer em íleo adinâmico e gastroenterites.",
    "reference": "Sabiston — Tratado de Cirurgia / Radiologia do abdome agudo — CBR",
    "tags": [
      "cirurgia",
      "obstrução intestinal",
      "radiografia de abdome"
    ],
    "alert": "Gabarito discutível: a alternativa C diz \"em qualquer grupo etário\", mas em lactentes o gás no delgado é achado normal. A alternativa D, restrita ao adulto, é a mais correta. A banca manteve C. Neste simulado, a alternativa D também é aceita como correta.",
    "alsoAccepted": [
      3
    ]
  },
  {
    "id": "habm2026-25",
    "topography": "16",
    "topic": "Isquemia mesentérica",
    "module": "Cirurgia",
    "text": "Quais as estruturas que compõe o Tronco Celíaco?",
    "options": [
      "(A) Artéria Gástrica Esquerda, Artéria Hepática Comum, Artéria Esplênica",
      "(B) Artéria Mesentérica Superior, Artéria Esplênica, Artéria Mesentérica Inferior",
      "(C) Artéria Ileoceco Cólica, Artéria Gástrica Direita, Artéria Esplênica",
      "(D) Artéria Mesentérica Superior, Artéria Cólica Media, Artéria Hepática Comum"
    ],
    "correctAnswer": 0,
    "explanation": "O tronco celíaco, primeiro ramo ventral da aorta abdominal (altura de T12), divide-se em artéria gástrica esquerda, artéria hepática comum e artéria esplênica (tripé de Haller).",
    "commentary": "Mesentérica superior e inferior (B e D): são ramos diretos da aorta, independentes do tronco celíaco.\n\nIleocólica (C): ramo da mesentérica superior; a gástrica direita vem da hepática própria.\n\nCólica média (D): ramo da mesentérica superior.",
    "reference": "Netter — Atlas de Anatomia Humana / Moore — Anatomia Orientada para a Clínica",
    "tags": [
      "cirurgia",
      "anatomia",
      "tronco celíaco"
    ]
  },
  {
    "id": "habm2026-26",
    "topography": "3.3",
    "topic": "Colelitíase",
    "module": "Cirurgia",
    "text": "Existe um Triângulo Anatômico, referência em uma Colecistectomia Videolaparoscópica. Qual seu nome?",
    "options": [
      "(A) Triângulo de Saint",
      "(B) Triângulo de Charcot",
      "(C) Triângulo de Silvius",
      "(D) Triângulo de Calot"
    ],
    "correctAnswer": 3,
    "explanation": "O triângulo de Calot (hepatocístico) é a principal referência da colecistectomia: sua dissecção permite obter a \"visão crítica de segurança\" antes de clipar ducto e artéria císticos.",
    "commentary": "Triângulo de Saint (A): não existe; Saint dá nome a uma tríade.\n\nCharcot (B): tríade da colangite.\n\nSilvius (C): epônimo de estruturas cerebrais (aqueduto, fissura).",
    "reference": "SAGES — Safe Cholecystectomy Program / Sabiston",
    "tags": [
      "cirurgia",
      "colecistectomia",
      "triângulo de Calot"
    ]
  },
  {
    "id": "habm2026-27",
    "topography": "3.3",
    "topic": "Colelitíase",
    "module": "Cirurgia",
    "text": "No Triângulo citado acima, quais são as estruturas anatômicas?",
    "options": [
      "(A) Artéria Cística, Ducto Cístico, Vesícula Biliar",
      "(B) Ducto Cístico, Ducto Hepático Comum, Borda Inferior Do Fígado",
      "(C) Artéria Cística, Papila De Vater, Ducto Colédoco",
      "(D) Ducto Colédoco, Ducto Cístico, Gânglio De Mascagni"
    ],
    "correctAnswer": 1,
    "explanation": "O triângulo hepatocístico, usado na cirurgia, é limitado pelo ducto cístico, pelo ducto hepático comum e pela borda inferior do fígado; contém a artéria cística e o linfonodo de Mascagni. Na descrição original de Calot, o limite superior era a artéria cística.",
    "commentary": "Artéria cística, ducto cístico e vesícula (A): a artéria é conteúdo (ou limite original), e a vesícula não é limite.\n\nPapila de Vater e colédoco (C): ficam no duodeno e no ligamento hepatoduodenal, longe do triângulo.\n\nColédoco, cístico e gânglio de Mascagni (D): o gânglio é conteúdo, e o limite medial é o hepático comum.",
    "reference": "SAGES — Safe Cholecystectomy Program / Sabiston",
    "tags": [
      "cirurgia",
      "colecistectomia",
      "triângulo de Calot",
      "anatomia biliar"
    ]
  },
  {
    "id": "habm2026-28",
    "topography": "3.1",
    "topic": "Úlcera péptica",
    "module": "Cirurgia",
    "text": "A Síndrome de Zollinger-Ellison é caracterizada por:",
    "options": [
      "(A) Lesão Ulcerada Do Estômago, Adenoma De Pâncreas, Hipocloridria",
      "(B) Lesão Ulcerada Do Estômago, Adenoma De Pâncreas, Hipercloridria",
      "(C) Lesão Ulcerada Do Duodeno, Carcinoma De Pâncreas, Hipercloridria",
      "(D) Lesão Ulcerada Do Duodeno, Adenoma De Pâncreas, Hipocloridria"
    ],
    "correctAnswer": 1,
    "explanation": "A síndrome de Zollinger-Ellison é causada por gastrinoma (tumor de células não beta, em geral no duodeno ou pâncreas), que produz gastrina em excesso, hipercloridria e úlceras pépticas refratárias. A banca adotou a descrição clássica de livros antigos: úlcera, \"adenoma\" de pâncreas e hipercloridria.",
    "commentary": "Hipocloridria (A e D): a gastrina causa hipersecreção ácida.\n\nAlternativa C: úlcera duodenal (a localização mais comum na SZE), tumor maligno (60–90% dos gastrinomas são malignos) e hipercloridria — tecnicamente tão defensável quanto a B, ou mais.",
    "reference": "Sabiston — Tratado de Cirurgia / NANETS — Gastrinoma Guidelines",
    "tags": [
      "cirurgia",
      "síndrome de Zollinger-Ellison",
      "gastrinoma"
    ],
    "alert": "Gabarito discutível: as úlceras da Zollinger-Ellison são mais frequentes no duodeno, e a maioria dos gastrinomas é maligna, o que torna a alternativa C defensável. A banca manteve B (descrição clássica de \"adenoma\" com úlcera gástrica).",
    "disputed": [
      2
    ]
  },
  {
    "id": "habm2026-29",
    "topography": "3.3",
    "topic": "Colangite aguda",
    "module": "Cirurgia",
    "text": "A Tríade de Charcot é composta por:",
    "options": [
      "(A) Febre, vômitos, diarréia",
      "(B) Dor abdominal, febre, icterícia",
      "(C) Icterícia, vômitos, diarréia.",
      "(D) Dor abdominal, diarréia e icterícia"
    ],
    "correctAnswer": 1,
    "explanation": "Tríade de Charcot da colangite aguda: dor no hipocôndrio direito, febre (com calafrios) e icterícia. Com hipotensão e confusão mental, forma a pêntade de Reynolds.",
    "commentary": "Febre, vômitos e diarreia (A), icterícia, vômitos e diarreia (C), e dor, diarreia e icterícia (D): misturam sintomas que não compõem a tríade.",
    "reference": "Tokyo Guidelines (TG18) — Colangite aguda",
    "tags": [
      "cirurgia",
      "colangite",
      "tríade de Charcot"
    ]
  },
  {
    "id": "habm2026-30",
    "topography": "3.1",
    "topic": "Hemorragia digestiva alta",
    "module": "Cirurgia",
    "text": "A síndrome de teleangiectasia dos lábios, da língua e da mucosa bucal, associada a sangramento gastrointestinal é:",
    "options": [
      "(A) Moléstia de von Hippel-Lindau",
      "(B) Síndrome de Mallory-Weiss",
      "(C) Escorbuto",
      "(D) Moléstia de Rendu-Osler-Weber"
    ],
    "correctAnswer": 3,
    "explanation": "Telangiectasias em lábios, língua e mucosa oral, com sangramento digestivo (e epistaxes) recorrente: telangiectasia hemorrágica hereditária (doença de Rendu-Osler-Weber), autossômica dominante, com malformações arteriovenosas viscerais.",
    "commentary": "Von Hippel-Lindau (A): hemangioblastomas, carcinoma renal e feocromocitoma.\n\nMallory-Weiss (B): laceração da junção esofagogástrica após vômitos.\n\nEscorbuto (C): sangramento gengival e petéquias perifoliculares por falta de vitamina C, sem telangiectasias.",
    "reference": "Critérios de Curaçao / Harrison — Medicina Interna",
    "tags": [
      "gastroenterologia",
      "telangiectasia hemorrágica hereditária",
      "hemorragia digestiva"
    ]
  },
  {
    "id": "habm2026-31",
    "topography": "3.3",
    "topic": "Colelitíase",
    "module": "Cirurgia",
    "text": "Quais são as patologias envolvidas na Tríade de Saint?",
    "options": [
      "(A) Hérnia De Hiato Esofageano, Colelitíase, Doença Diverticular Dos Cólons",
      "(B) Hérnia De Hiato Esofageano, Polipose Intestinal, Úlcera Duodenal",
      "(C) Pancreatite Aguda, Retocolite Ulcerativa, Hiperesplenismo",
      "(D) Úlcera Péptica, Colelitíase, Hérnia De Hiato Esofageano"
    ],
    "correctAnswer": 0,
    "explanation": "A tríade de Saint é a associação de hérnia de hiato, colelitíase e doença diverticular dos cólons, lembrada para não atribuir todos os sintomas a uma só causa.",
    "commentary": "Polipose e úlcera duodenal (B), pancreatite, retocolite e hiperesplenismo (C), úlcera péptica (D): não compõem a tríade.",
    "reference": "Sabiston — Tratado de Cirurgia",
    "tags": [
      "cirurgia",
      "tríade de Saint",
      "doença diverticular"
    ]
  },
  {
    "id": "habm2026-32",
    "topography": "3.2",
    "topic": "Hipertensão portal",
    "module": "Cirurgia",
    "text": "A Veia Porta é formada por quais estruturas anatômicas?",
    "options": [
      "(A) Veia Cística, Veia Gástrica Esquerda, Veia Hepática Comum",
      "(B) Veia Mesentérica Inferior, Veia Esplênica, Veia Cólica Media",
      "(C) Veia Mesentérica Superior, Veia Mesentérica Inferior, Veia Esplênica, Veias Gástricas, Veias Císticas",
      "(D) Veia Retal Superior, Veia Esplênica, Veia Gástrica Direita"
    ],
    "correctAnswer": 2,
    "explanation": "A veia porta forma-se atrás do colo do pâncreas pela união da mesentérica superior com a esplênica; a mesentérica inferior costuma drenar na esplênica. Recebe ainda as gástricas (esquerda e direita) e as císticas. A banca listou esse conjunto de afluentes na alternativa C.",
    "commentary": "Veia hepática comum (A): não existe; as veias hepáticas drenam para a cava.\n\nVeia cólica média (B): é afluente da mesentérica superior, e falta a mesentérica superior.\n\nVeia retal superior (D): continua como mesentérica inferior; falta a mesentérica superior.",
    "reference": "Netter — Atlas de Anatomia Humana / Moore",
    "tags": [
      "cirurgia",
      "anatomia",
      "veia porta",
      "sistema porta"
    ]
  },
  {
    "id": "habm2026-33",
    "topography": "11",
    "module": "Pediatria",
    "text": "Menina de 7 anos é avaliada por dificuldades escolares persistentes e atraso na coordenação motora fina. A mãe relata que desde o nascimento a criança apresenta múltiplas manchas hiperpigmentadas na pele. Ao exame físico, observam-se 10 manchas café-com-leite medindo entre 0,6 e 1,5 cm, distribuídas no tronco e membros, além de efélides em regiões axilares e inguinais. A mãe apresenta lesões semelhantes e tumorações cutâneas indolores. Não há linfadenomegalia, hepatoesplenomegalia ou sinais de doença sistêmica. Qual a hipótese diagnóstica mais provável?",
    "options": [
      "(A) Neurofibromatose tipo 1, diagnóstico clínico baseado em critérios cutâneos e história familiar positiva.",
      "(B) Síndrome de McCune-Albright, diagnóstico genético com manchas pigmentares e alterações endócrinas.",
      "(C) Vitiligo, diagnóstico por biópsia de pele com padrão de despigmentação acral.",
      "(D) Nevo melanocítico congênito, diagnóstico clínico com risco de transformação maligna."
    ],
    "correctAnswer": 0,
    "explanation": "Seis ou mais manchas café com leite (> 5 mm antes da puberdade), efélides axilares e inguinais (sinal de Crowe) e parente de primeiro grau afetado (mãe com neurofibromas): neurofibromatose tipo 1, diagnóstico clínico. Dificuldades de aprendizagem e de coordenação são comuns.",
    "commentary": "McCune-Albright (B): poucas manchas grandes, de bordas irregulares (\"costa do Maine\"), displasia fibrosa e puberdade precoce.\n\nVitiligo (C): manchas despigmentadas, não hiperpigmentadas.\n\nNevo melanocítico congênito (D): lesão única ou poucas, sem efélides e sem história familiar.",
    "reference": "Critérios diagnósticos revisados de NF1 (Legius et al., 2021) / SBP",
    "tags": [
      "neurologia pediátrica",
      "neurofibromatose tipo 1",
      "genodermatoses"
    ]
  },
  {
    "id": "habm2026-34",
    "topography": "11",
    "module": "Pediatria",
    "text": "Menino de 2 anos, previamente saudável, é levado ao pronto atendimento com febre moderada há 3 dias, associada a recusa alimentar, irritabilidade e lesões vesiculares dolorosas na mucosa oral. Apresenta exantema maculopapular nas palmas das mãos, plantas dos pés e região glútea. Está hidratado, aceita líquidos e não apresenta sinais de toxemia. A mãe relata que há outros casos semelhantes na creche. Considerando o quadro clínico, a epidemiologia e a principal hipótese diagnóstica, qual é a conduta mais adequada?",
    "options": [
      "(A) Iniciar aciclovir oral, pois o padrão vesicular oral sugere infecção por Herpes simples tipo 1, que pode evoluir com complicações.",
      "(B) Prescrever antibióticos tópicos e sistêmicos para prevenir infecção secundária das lesões cutâneas e orais, especialmente em áreas úmidas.",
      "(C) Realizar manejo clínico com hidratação, analgesia e antipiréticos, orientar afastamento escolar até resolução das lesões e reforçar medidas de higiene, sem indicação de antivirais ou antibióticos.",
      "(D) Prescrever pleconaril, antiviral experimental contra enterovírus, indicado em casos de doença mão-pé-boca com lesões extensas e dor oral intensa."
    ],
    "correctAnswer": 2,
    "explanation": "Febre, vesículas dolorosas na boca e exantema em palmas, plantas e glúteos em criança de creche, com casos semelhantes: doença mão-pé-boca (enterovírus, principalmente Coxsackie A16 e EV-A71). É autolimitada; o tratamento é de suporte (hidratação, analgesia, antitérmico), com afastamento da escola até a resolução das lesões e reforço da higiene.",
    "commentary": "Aciclovir (A): a gengivoestomatite herpética não tem exantema palmoplantar.\n\nAntibióticos (B): não há infecção bacteriana.\n\nPleconaril (D): experimental, sem indicação na prática.",
    "reference": "SBP — Doença mão-pé-boca / Nelson — Tratado de Pediatria",
    "tags": [
      "infectologia pediátrica",
      "doença mão-pé-boca",
      "enterovírus",
      "doenças exantemáticas"
    ]
  },
  {
    "id": "habm2026-35",
    "topography": "11",
    "topic": "Aleitamento materno",
    "module": "Pediatria",
    "text": "Uma lactante vem à consulta com seu bebê de 2 meses, exclusivamente amamentado. O bebê tem episódio isolado de cólica há algumas semanas, mas está ganhando peso adequadamente e sem sinais dermatológicos, respiratórios ou gastrointestinais significativos. A mãe lê na internet que deve eliminar da dieta o leite de vaca e ovo para prevenir alergias no filho. Qual a conduta mais apropriada?",
    "options": [
      "(A) Indicar restrição na dieta materna, excluindo leite de vaca e ovo, como forma profilática de prevenção de alergias nos primeiros meses de vida.",
      "(B) Manter a amamentação exclusiva e incentivar uma dieta materna variada e equilibrada, sem restrições, pois não há evidência de benefício da restrição.",
      "(C) Trocar para fórmula parcialmente hidrolisada para prevenir alergias, já que o bebê apresenta risco potencial por cólicas.",
      "(D) Aconselhar introduzir fórmula de soja para diversificar a alimentação do bebê e prevenir alergias futuras."
    ],
    "correctAnswer": 1,
    "explanation": "Não há evidência de que restringir leite ou ovo na dieta da mãe que amamenta previna alergias no filho. Recomenda-se manter o aleitamento materno exclusivo e uma dieta materna variada. Exclusões só se justificam com diagnóstico de alergia no lactente.",
    "commentary": "Restrição profilática na dieta materna (A): sem benefício e com risco nutricional para a mãe.\n\nFórmula parcialmente hidrolisada (C): interromper o aleitamento é inadequado e a fórmula não previne alergia.\n\nFórmula de soja (D): não previne alergia e não substitui o leite materno.",
    "reference": "SBP/ASBAI — Consenso Brasileiro sobre Alergia Alimentar (2018) / Guia Alimentar para Crianças Menores de 2 Anos (2019)",
    "tags": [
      "pediatria",
      "aleitamento materno",
      "alergia alimentar",
      "prevenção"
    ]
  },
  {
    "id": "habm2026-36",
    "topography": "2.2",
    "topic": "Miocardite",
    "module": "Pediatria",
    "text": "Um menino de 4 anos é levado à emergência com quadro de fadiga progressiva, inapetência, taquipneia aos mínimos esforços e tosse seca há cerca de três semanas. Os pais relatam episódios frequentes de sudorese noturna, palidez cutânea e redução significativa da atividade lúdica habitual. Ao exame físico: frequência cardíaca de 138 bpm, bulhas cardíacas hipofonéticas, crepitações bibasais, hepatomegalia de 4 cm abaixo do rebordo costal e pulsos periféricos diminuídos. Saturação de oxigênio em ar ambiente: 94%. Radiografia de tórax revela aumento da área cardíaca com congestão vascular pulmonar. O ECG mostra ritmo sinusal, sobrecarga de câmaras esquerdas e inversão da onda T em derivações precordiais. Qual é o diagnóstico mais provável?",
    "options": [
      "(A) Pneumonia viral com comprometimento pulmonar bilateral e repercussão sistêmica.",
      "(B) Miocardite viral com disfunção ventricular esquerda e sinais de insuficiência cardíaca congestiva.",
      "(C) Asma moderada persistente com infecção respiratória e hipoxemia leve.",
      "(D) Endocardite bacteriana subaguda com comprometimento valvar e congestão pulmonar secundária."
    ],
    "correctAnswer": 1,
    "explanation": "Insuficiência cardíaca em criança antes saudável (taquicardia, bulhas abafadas, crepitações, hepatomegalia, pulsos fracos), com cardiomegalia, congestão e alterações de repolarização após quadro arrastado: miocardite viral com disfunção do ventrículo esquerdo.",
    "commentary": "Pneumonia viral (A): não explica cardiomegalia, hepatomegalia e bulhas hipofonéticas.\n\nAsma (C): sibilância, sem sinais de insuficiência cardíaca.\n\nEndocardite (D): exige cardiopatia prévia, febre persistente, sopro novo e fenômenos embólicos.",
    "reference": "SBC — Diretriz Brasileira de Miocardites (2022) / Nelson — Tratado de Pediatria",
    "tags": [
      "cardiologia pediátrica",
      "miocardite viral",
      "insuficiência cardíaca"
    ]
  },
  {
    "id": "habm2026-37",
    "topography": "11",
    "topic": "Refluxo gastroesofágico",
    "module": "Pediatria",
    "text": "Um lactente de 3 meses apresenta regurgitações frequentes (mais de 2 vezes ao dia, há pelo menos 3 semanas), sem sinais de alerta como recusa alimentar, hematoquezia, dificuldade para ganhar peso ou apneias. O exame físico está normal. Os pais relatam que o bebê está bem, com bom ganho de peso e sem desconforto significativo. Não há suspeita de doença associada. O diagnóstico mais provável e conduta inicial mais adequada nesse caso são:",
    "options": [
      "(A) Refluxo gastroesofágico fisiológico; iniciar imediatamente inibidor de bomba de prótons (IBP).",
      "(B) DRGE (doença do refluxo gastroesofágico) manifestada por regurgitação; solicitar pHmetria e iniciar bloqueador H₂ como teste terapêutico.",
      "(C) Refluxo gastroesofágico fisiológico; adotar medidas conservadoras (como espessar a dieta e manter aleitamento) e evitar tratamento farmacológico",
      "(D) Suspeita de DRGE (doença do refluxo gastroesofágico) complicada; encaminhar para endoscopia digestiva alta imediatamente."
    ],
    "correctAnswer": 2,
    "explanation": "Lactente de 3 meses com regurgitações, bom ganho de peso e sem sinais de alarme: refluxo gastroesofágico fisiológico. A conduta é tranquilizar a família e adotar medidas conservadoras (manter o aleitamento, evitar excesso de volume, espessar a fórmula se não estiver em aleitamento exclusivo), sem medicamento.",
    "commentary": "IBP imediato (A): sem indicação no refluxo fisiológico.\n\npHmetria e bloqueador H₂ (B): não há doença do refluxo; exames e tratamento são desnecessários.\n\nEndoscopia imediata (D): reservada a sinais de alarme ou complicações.",
    "reference": "NASPGHAN/ESPGHAN — Pediatric GER Guidelines (2018) / SBP",
    "tags": [
      "gastroenterologia pediátrica",
      "refluxo gastroesofágico",
      "lactente"
    ]
  },
  {
    "id": "habm2026-38",
    "topography": "11",
    "topic": "Obesidade infantil",
    "module": "Pediatria",
    "text": "João, 12 anos, comparece à consulta pediátrica com queixa de cansaço aos esforços. Tem histórico familiar de diabetes tipo 2, hipertensão arterial e dislipidemia. Ao exame físico, apresenta circunferência abdominal no percentil 95 para idade e sexo, IMC no percentil 97, acantose nigricans em região cervical e pressão arterial de 132/86 mmHg (percentil >95 para idade, sexo e estatura). Os exames laboratoriais revelam: triglicérides = 160 mg/dL, HDL = 38 mg/dL, glicemia de jejum = 102 mg/dL, insulina de jejum = 22 µU/mL e HOMA-IR = 5,5. Com base nas diretrizes da SBP para obesidade infantil e nos critérios da International Diabetes Federation (IDF) para diagnóstico de síndrome metabólica em crianças ≥10 anos, qual é a conduta diagnóstica mais adequada?",
    "options": [
      "(A) João preenche critérios diagnósticos para síndrome metabólica, pois apresenta obesidade abdominal e pelo menos dois critérios adicionais: dislipidemia e hipertensão.",
      "(B) João apresenta resistência insulínica, mas não preenche critérios para síndrome metabólica, pois sua glicemia está abaixo de 110 mg/dl.",
      "(C) O diagnóstico de síndrome metabólica não pode ser feito, pois o IMC não é considerado critério pela IDF.",
      "(D) O diagnóstico de síndrome metabólica só pode ser estabelecido em adolescentes com idade ≥16 anos, segundo a SBP."
    ],
    "correctAnswer": 0,
    "explanation": "Pelos critérios da IDF para crianças a partir de 10 anos, a síndrome metabólica exige obesidade abdominal (circunferência ≥ percentil 90) e pelo menos 2 de: triglicérides ≥ 150, HDL < 40, PA ≥ 130 x 85 e glicemia de jejum ≥ 100 mg/dL. João tem obesidade abdominal, triglicérides 160, HDL 38, PA 132/86 e glicemia 102: preenche os critérios.",
    "commentary": "Glicemia abaixo de 110 (B): o ponto de corte da IDF é 100 mg/dL; e mesmo sem a glicemia ele já teria critérios suficientes.\n\nIMC não é critério (C): o critério obrigatório é a circunferência abdominal, que está alterada.\n\nSó a partir de 16 anos (D): a IDF permite o diagnóstico a partir dos 10 anos (com critérios adaptados até 16).",
    "reference": "IDF — Consensus Definition of the Metabolic Syndrome in Children and Adolescents (2007) / SBP — Manual de Obesidade (2019)",
    "tags": [
      "endocrinologia pediátrica",
      "síndrome metabólica",
      "obesidade infantil"
    ]
  },
  {
    "id": "habm2026-39",
    "topography": "11",
    "module": "Pediatria",
    "text": "Miguel, 2 anos, é avaliado por atraso na marcha e deformidades ósseas progressivas. Os pais relatam que ele foi alimentado exclusivamente com leite materno até os 12 meses, sem suplementação vitamínica, e que raramente é exposto ao sol. Ao exame físico, observam-se arqueamento bilateral dos membros inferiores, alargamento dos punhos, craniotabes e atraso na erupção dentária. Radiografia de joelhos mostra desorganização da placa de crescimento e rarefação óssea. Os exames laboratoriais revelam: 25(OH) vitamina D = 10 ng/mL, hipocalcemia, hipofosfatemia, fosfatase alcalina elevada e PTH elevado. Considerando os achados clínicos, laboratoriais e radiológicos, qual o diagnóstico mais provável?",
    "options": [
      "(A) Osteomalácia nutricional com hipocalcemia secundária à má absorção intestinal",
      "(B) Raquitismo carencial por deficiência de vitamina D com hiperparatireoidismo secundário",
      "(C) Displasia metafisária congênita com alterações da placa de crescimento",
      "(D) Hipoparatireoidismo primário com hipocalcemia e alterações ósseas"
    ],
    "correctAnswer": 1,
    "explanation": "Criança com aleitamento exclusivo prolongado sem suplementação de vitamina D e pouca exposição solar, com genu varo, alargamento dos punhos, craniotabes, atraso dentário, alterações metafisárias, 25(OH)D muito baixa, cálcio e fósforo baixos, fosfatase alcalina e PTH altos: raquitismo carencial por deficiência de vitamina D, com hiperparatireoidismo secundário.",
    "commentary": "Osteomalácia por má absorção (A): osteomalácia é a forma do adulto (placas de crescimento fechadas); não há sinais de má absorção.\n\nDisplasia metafisária (C): cursa com cálcio, fósforo e vitamina D normais.\n\nHipoparatireoidismo primário (D): o PTH estaria baixo e o fósforo alto.",
    "reference": "SBP — Deficiência de vitamina D na infância / Consenso Global sobre Raquitismo Nutricional (2016)",
    "tags": [
      "endocrinologia pediátrica",
      "raquitismo",
      "vitamina D",
      "hiperparatireoidismo secundário"
    ]
  },
  {
    "id": "habm2026-40",
    "topography": "9",
    "topic": "Trombocitopenias",
    "module": "Pediatria",
    "text": "Criança de 4 anos, previamente saudável, é levada ao pronto atendimento com história de surgimento súbito de petéquias em membros inferiores, equimoses espontâneas e sangramento gengival leve. A mãe relata quadro viral de vias aéreas superiores há cerca de duas semanas, sem uso de medicamentos recentes. Ao exame físico, a criança está ativa, sem febre, com exame neurológico normal, sem linfadenomegalia ou hepatoesplenomegalia. O hemograma revela: plaquetas = 18.000/mm³, hemoglobina = 12,4 g/dL, leucócitos = 7.800/mm³. Coagulograma e função renal normais. Não há evidência de esquizócitos no esfregaço periférico. Qual a hipótese diagnóstica mais provável?",
    "options": [
      "(A) Leucemia linfoblástica aguda, com plaquetopenia isolada e ausência de blastos periféricos",
      "(B) Púrpura trombocitopênica trombótica, com plaquetopenia e ausência de anemia hemolítica microangiopática.",
      "(C) Trombocitopenia Imune Primária (PTI) aguda pós-infecciosa, com plaquetopenia isolada.",
      "(D) Coagulação intravascular disseminada (CIVD), com plaquetopenia e coagulograma normal."
    ],
    "correctAnswer": 2,
    "explanation": "Criança previamente saudável com petéquias, equimoses e plaquetopenia isolada (18.000), 2 semanas após infecção viral, sem visceromegalias nem linfonodos, com hemoglobina, leucócitos e coagulograma normais: púrpura trombocitopênica imune aguda pós-infecciosa.",
    "commentary": "Leucemia (A): costuma ter anemia, alterações leucocitárias, dor óssea e visceromegalias.\n\nPTT (B): exige anemia hemolítica microangiopática com esquizócitos.\n\nCIVD (D): coagulograma estaria alterado, em paciente grave.",
    "reference": "ASH — Guidelines for Immune Thrombocytopenia (2019) / SBP",
    "tags": [
      "hematologia pediátrica",
      "púrpura trombocitopênica imune",
      "plaquetopenia"
    ]
  },
  {
    "id": "habm2026-41",
    "topography": "11",
    "module": "Pediatria",
    "text": "Lactente de 3 meses, é levado ao pronto atendimento com história de tosse intensa há 10 dias, que evoluiu para crises paroxísticas com cianose e vômitos pós-tosse. A mãe relata que ele ainda não completou o esquema vacinal primário. Ao exame, o lactente encontra-se em bom estado geral entre as crises, sem febre, mas com episódios de apneia durante a tosse. O restante do exame físico é normal. Com base no quadro clínico e nas recomendações da SBP, qual é a principal hipótese diagnóstica?",
    "options": [
      "(A) Bronquiolite viral aguda, orientar solução fisiológica nasal e observar padrão respiratório.",
      "(B) Laringotraqueíte viral (crupe), iniciar dexametasona oral.",
      "(C) Coqueluche (pertussis), iniciar azitromicina por 5 dias e monitorar complicações respiratórias.",
      "(D) Asma viral induzida, prescrever broncodilatadores e corticosteroides inalados."
    ],
    "correctAnswer": 2,
    "explanation": "Lactente de 3 meses com esquema vacinal incompleto, tosse paroxística há 10 dias, cianose, vômitos pós-tosse e apneia, afebril e bem entre as crises: coqueluche. O tratamento é azitromicina por 5 dias (dose de 10 mg/kg/dia), com internação em menores de 6 meses pelo risco de apneia, e quimioprofilaxia dos contatos.",
    "commentary": "Bronquiolite (A): tosse e sibilância contínuas com desconforto, sem paroxismos com vômitos.\n\nCrupe (B): tosse ladrante, estridor e rouquidão.\n\nAsma viral (D): sibilância recorrente, sem crises paroxísticas com apneia.",
    "reference": "Ministério da Saúde — Guia de Vigilância em Saúde (coqueluche) / SBP",
    "tags": [
      "infectologia pediátrica",
      "coqueluche",
      "lactente"
    ]
  },
  {
    "id": "habm2026-42",
    "topography": "15",
    "topic": "Imunização",
    "module": "Pediatria",
    "text": "Helena, 9 meses, foi vacinada com BCG, hepatite B, pentavalente, VIP, rotavírus e pneumocócica 10V. Ainda não recebeu a vacina meningocócica C. Segundo o calendário da SBP e o PNI (Programa Nacional de Imunização), qual é a conduta correta?",
    "options": [
      "(A) Aguardar até 12 meses para iniciar a vacina meningocócica C.",
      "(B) Não é necessário vacinar, pois já passou da idade ideal.",
      "(C) Administrar apenas a vacina meningocócica ACWY.",
      "(D) Iniciar imediatamente a vacina meningocócica C, com reforço posterior."
    ],
    "correctAnswer": 3,
    "explanation": "A meningocócica C conjugada é dada aos 3 e 5 meses, com reforço aos 12 meses. Criança de 9 meses sem nenhuma dose deve iniciar a vacina imediatamente (2 doses com intervalo de 2 meses no primeiro ano) e receber o reforço depois dos 12 meses, respeitando o intervalo mínimo.",
    "commentary": "Esperar até 12 meses (A): deixa a criança desprotegida na idade de maior risco.\n\nNão vacinar (B): a vacina está indicada até 4 anos 11 meses e 29 dias no PNI.\n\nApenas ACWY (C): no PNI a ACWY é aplicada aos 11–14 anos; no lactente, a vacina do calendário público é a meningocócica C (a ACWY pode substituí-la na rede privada, segundo a SBP).",
    "reference": "Ministério da Saúde — Calendário Nacional de Vacinação / SBP — Calendário de Vacinação (2025)",
    "tags": [
      "pediatria",
      "vacinação",
      "meningocócica C",
      "PNI"
    ]
  },
  {
    "id": "habm2026-43",
    "topography": "11",
    "topic": "Convulsão febril",
    "module": "Pediatria",
    "text": "Menino de 2 anos é levado ao pronto atendimento com febre que varia de 38,5° C a 39,2°C há 24 horas, sem sintomas associados. Está ativo, hidratado, responsivo e com exame físico normal. Tem vacinação completa pelo PNI. A mãe está muito preocupada, pois teme convulsões febris, já que um primo teve esse diagnóstico. Ela administrou uma dose de antitérmico (paracetamol) com melhora temporária, mas a febre retornou. A criança não apresenta sinais de toxemia, e não há história de convulsão prévia. Qual é a conduta mais adequada?",
    "options": [
      "(A) Solicitar hemograma, PCR e urocultura, pois toda febre sem foco em menores de 3 anos deve ser investigada laboratorialmente.",
      "(B) Internar para observação e controle rigoroso da temperatura, devido ao risco familiar de convulsão febril.",
      "(C) Orientar sobre a natureza benigna da febre, reforçar sinais de alerta e manter antitérmico conforme necessidade, evitando alternância de fármacos.",
      "(D) Prescrever dois antitérmicos em esquema alternado para evitar picos febris e reduzir risco de convulsão."
    ],
    "correctAnswer": 2,
    "explanation": "Criança de 2 anos com febre há 24 horas, ativa, hidratada, vacinada e com exame normal: febre sem sinais de gravidade. Orienta-se a família sobre a natureza benigna da febre, sinais de alerta e uso de antitérmico apenas para conforto, sem alternar medicamentos. O antitérmico não previne convulsão febril.",
    "commentary": "Exames para toda febre sem foco abaixo de 3 anos (A): em vacinados com bom estado geral e menos de 48–72 h de febre, a investigação não é rotineira (pode-se considerar urina).\n\nInternação por risco familiar de convulsão (B): sem indicação.\n\nAlternar antitérmicos (D): aumenta o risco de erro e intoxicação, sem prevenir convulsões.",
    "reference": "SBP — Manejo da febre aguda (2021) / NICE — Fever in under 5s (2019)",
    "tags": [
      "pediatria",
      "febre",
      "convulsão febril",
      "antitérmicos"
    ]
  },
  {
    "id": "habm2026-44",
    "topography": "11",
    "topic": "Desenvolvimento neuropsicomotor",
    "module": "Pediatria",
    "text": "Adolescente de 13 anos, com diagnóstico de TDAH tipo predominantemente desatento, apresenta dificuldade de concentração, esquecimento frequente e baixo desempenho escolar, mas sem hiperatividade ou impulsividade. Está em acompanhamento regular. Qual é a abordagem terapêutica recomendada?",
    "options": [
      "(A) Apenas psicoterapia cognitivo-comportamental.",
      "(B) Suspender acompanhamento, pois o quadro é leve.",
      "(C) Abordagem multimodal, incluindo intervenções psicossociais, escolares e, se necessário, farmacológicas.",
      "(D) Uso exclusivo de medicação estimulante."
    ],
    "correctAnswer": 2,
    "explanation": "O tratamento do TDAH, em qualquer apresentação, é multimodal: psicoeducação, intervenções comportamentais e escolares e, quando há prejuízo importante, medicação (metilfenidato ou lisdexanfetamina são primeira linha a partir de 6 anos).",
    "commentary": "Apenas TCC (A): pode ser insuficiente se houver prejuízo escolar importante.\n\nSuspender o acompanhamento (B): há prejuízo escolar; o quadro não é leve.\n\nSó medicação (D): ignora as intervenções psicossociais e escolares.",
    "reference": "ABDA / AAP — Clinical Practice Guideline for ADHD (2019)",
    "tags": [
      "psiquiatria infantil",
      "TDAH",
      "tratamento multimodal"
    ]
  },
  {
    "id": "habm2026-45",
    "topography": "11",
    "topic": "Asma infantil",
    "module": "Pediatria",
    "text": "Um menino de 3 anos apresenta episódios recorrentes de sibilância e tosse seca, especialmente durante infecções virais. Os sintomas ocorrem cerca de 4 vezes por mês, inclusive à noite, e já houve duas idas ao pronto-socorro nos últimos 6 meses por dificuldade respiratória. A mãe relata que ele também tosse ao correr, rir ou chorar. Não há história familiar de asma ou alergias, e o exame físico está normal fora das crises. Após um ciclo terapêutico de 4 semanas com corticosteroide inalatório de baixa dose, houve melhora significativa dos sintomas. Segundo os critérios do GINA 2025 para crianças menores de 5 anos, qual é a conduta mais apropriada?",
    "options": [
      "(A) Manter apenas broncodilatador de resgate, pois a ausência de história familiar torna improvável o diagnóstico de asma.",
      "(B) Solicitar espirometria para confirmar asma antes de iniciar qualquer tratamento de manutenção.",
      "(C) Iniciar antibiótico profilático para prevenir infecções respiratórias virais recorrentes.",
      "(D) Confirmar o diagnóstico funcional de asma e manter corticosteroide inalatório de baixa dose como tratamento de manutenção."
    ],
    "correctAnswer": 3,
    "explanation": "Pelo GINA 2025, em menores de 5 anos o diagnóstico de asma é clínico: sibilância recorrente, sintomas entre as crises (tosse ao correr, rir, chorar; sintomas noturnos) e resposta ao tratamento de prova com corticoide inalatório. A melhora confirma o diagnóstico, e o corticoide inalatório em dose baixa é mantido como manutenção.",
    "commentary": "Só broncodilatador de resgate (A): os sintomas frequentes e as idas à emergência indicam controle diário; a falta de história familiar não exclui asma.\n\nEspirometria antes de tratar (B): não é viável de forma confiável nessa idade.\n\nAntibiótico profilático (C): as exacerbações são virais.",
    "reference": "GINA — Global Initiative for Asthma (2025) / SBP",
    "tags": [
      "pneumologia pediátrica",
      "asma",
      "pré-escolar",
      "corticoide inalatório"
    ]
  },
  {
    "id": "habm2026-46",
    "topography": "9",
    "module": "Pediatria",
    "text": "Adolescente de 14 anos, previamente saudável, apresenta dor persistente no joelho direito há 3 semanas, de padrão noturno, progressivo, sem melhora com analgésicos comuns. Refere também episódios de febre baixa vespertina. Ao exame físico, observa-se leve edema local, sem sinais inflamatórios evidentes, e limitação funcional do membro. Radiografia mostra lesão osteolítica em metáfise distal do fêmur com reação periosteal com reação periosteal em “raios de sol” e áreas de esclerose adjacente. Exames laboratoriais revelam elevação discreta de DHL e fosfatase alcalina. Qual é a principal hipótese diagnóstica?",
    "options": [
      "(A) Sarcoma de Ewing com envolvimento diafisário e sintomas sistêmicos.",
      "(B) Osteossarcoma metafisário com padrão radiológico agressivo.",
      "(C) Condrossarcoma de baixo grau com crescimento lento e dor mecânica.",
      "(D) Osteomielite crônica com reação periosteal e febre de origem infecciosa."
    ],
    "correctAnswer": 1,
    "explanation": "Adolescente com dor no joelho noturna e progressiva, lesão na metáfise distal do fêmur, padrão lítico/esclerótico com reação periosteal em \"raios de sol\" e fosfatase alcalina e DHL elevadas: osteossarcoma, o tumor ósseo maligno primário mais comum nessa faixa etária.",
    "commentary": "Sarcoma de Ewing (A): mais diafisário, com reação periosteal em \"casca de cebola\" e sintomas sistêmicos mais intensos.\n\nCondrossarcoma (C): adultos de meia-idade, com calcificações de matriz condroide.\n\nOsteomielite (D): febre mais alta e sinais inflamatórios; o raio de sol sugere tumor.",
    "reference": "Nelson — Tratado de Pediatria / Sociedade Brasileira de Oncologia Pediátrica",
    "tags": [
      "oncologia pediátrica",
      "osteossarcoma",
      "tumores ósseos"
    ]
  },
  {
    "id": "habm2026-47",
    "topography": "14",
    "topic": "Emergências pediátricas",
    "module": "Pediatria",
    "text": "Lívia, 5 anos, previamente hígida, é admitida com febre alta há 12 horas, taquicardia, sonolência e extremidades frias. Apresenta tempo de enchimento capilar de 5 segundos, oligúria, pulsos filiformes e necessidade de oxigênio suplementar com FiO₂ de 40% para manter saturação acima de 92%. O lactato sérico está em 7,8 mmol/L. Após 40 ml/kg de reposição volêmica em 1 hora, mantém hipotensão (PA sistólica de 70 mmHg), má perfusão periférica e necessidade de suporte respiratório. Não há sinais de sangramento ou plaquetopenia. Segundo os critérios de Phoenix para sepse pediátrica, qual é a classificação mais adequada para este caso?",
    "options": [
      "(A) Sepse com disfunção respiratória isolada, sem critérios cardiovasculares.",
      "(B) Sepse com disfunção orgânica múltipla, sem critérios para choque séptico.",
      "(C) Choque séptico, com disfunção cardiovascular e respiratória persistentes após reposição volêmica.",
      "(D) Sepse, sem disfunção orgânica, com resposta adequada à reposição volêmica."
    ],
    "correctAnswer": 2,
    "explanation": "Pelos critérios de Phoenix (2024), sepse é infecção com escore ≥ 2 e choque séptico é sepse com pelo menos 1 ponto cardiovascular (hipotensão, lactato > 5 ou necessidade de vasoativo). A criança tem hipotensão persistente após 40 mL/kg, lactato de 7,8 e necessidade de oxigênio: choque séptico com disfunção cardiovascular e respiratória.",
    "commentary": "Disfunção respiratória isolada (A): há disfunção cardiovascular clara.\n\nDisfunção múltipla sem choque (B): a pontuação cardiovascular já define choque.\n\nSepse sem disfunção, com boa resposta (D): a hipotensão persiste após o volume.",
    "reference": "Critérios de Phoenix para sepse pediátrica (JAMA, 2024) / Surviving Sepsis Campaign — Pediatria (2020)",
    "tags": [
      "medicina intensiva pediátrica",
      "sepse",
      "choque séptico",
      "critérios de Phoenix"
    ]
  },
  {
    "id": "habm2026-48",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "Uma criança de 2 anos, previamente saudável, é admitida no pronto-socorro com quadro de bronquiolite viral. Apresenta desconforto respiratório moderado, com taquipneia, retrações subcostais e saturação de oxigênio de 91% em ar ambiente. Após tentativa com oxigênio de baixo fluxo por cateter nasal, a saturação permanece abaixo de 92% e o esforço respiratório não melhora. A equipe decide iniciar oxigenoterapia por cânula nasal de alto fluxo (CNAF)\n\ncom 10 L/min e FiO₂ de 40%. Qual é a justificativa mais adequada para o uso da CNAF nesse caso?",
    "options": [
      "(A) A CNAF é indicada apenas em casos de insuficiência respiratória grave com necessidade de intubação.",
      "(B) A CNAF é contraindicada em crianças com bronquiolite viral devido ao risco de hiperóxia.",
      "(C) A CNAF pode ser utilizada como suporte não invasivo em crianças com desconforto respiratório moderado que não respondem ao oxigênio de baixo fluxo.",
      "(D) A CNAF deve ser evitada em menores de 5 anos por risco de barotrauma."
    ],
    "correctAnswer": 2,
    "explanation": "A cânula nasal de alto fluxo é suporte não invasivo: oferece fluxo aquecido e umidificado (cerca de 1–2 L/kg/min), lava o espaço morto e gera pressão positiva leve. Está indicada na bronquiolite com desconforto moderado e hipoxemia que não melhoram com oxigênio de baixo fluxo.",
    "commentary": "Só para casos com indicação de intubação (A): nesses casos a CNAF pode atrasar a intubação; ela é usada antes disso.\n\nContraindicada por hiperóxia (B): a FiO₂ é titulada.\n\nEvitar abaixo de 5 anos por barotrauma (D): é muito usada em lactentes, com baixo risco de barotrauma.",
    "reference": "SBP — Diretrizes para o manejo da bronquiolite / Franklin et al., NEJM (2018)",
    "tags": [
      "pneumologia pediátrica",
      "bronquiolite viral aguda",
      "cânula nasal de alto fluxo"
    ]
  },
  {
    "id": "habm2026-49",
    "topography": "5.1",
    "topic": "Climatério e menopausa",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente de 53 anos, veio para consulta ginecológica com queixa de fogachos, irritabilidade, labilidade emocional e secura vaginal. A data da última menstruação foi há 18 meses e ela acredita ser um problema hormonal. Sobre as alterações hormonais características do climatério, assinale a alternativa correta:",
    "options": [
      "(A) Os níveis de testosterona e estradiol aumentam progressivamente, enquanto o FSH e LH diminuem.",
      "(B) A queda de estrogênio estimula a produção de FSH e LH pela hipófise.",
      "(C) A progesterona aumenta devido à persistência do corpo lúteo em ciclos anovulatórios.",
      "(D) O climatério é caracterizado por aumento progressivo da inibição hipotalâmica da GnRH."
    ],
    "correctAnswer": 1,
    "explanation": "Na pós-menopausa, o esgotamento folicular reduz estradiol e inibina; sem o retrocontrole negativo, a hipófise aumenta muito a secreção de FSH (e de LH). O FSH elevado é o marcador hormonal do climatério.",
    "commentary": "Testosterona e estradiol aumentam (A): o estradiol cai; a testosterona diminui pouco.\n\nProgesterona aumenta (C): sem ovulação não há corpo lúteo, e a progesterona cai.\n\nMaior inibição do GnRH (D): o GnRH aumenta pela falta do retrocontrole estrogênico.",
    "reference": "FEBRASGO — Climatério / NAMS — Menopause Practice",
    "tags": [
      "ginecologia",
      "climatério",
      "menopausa",
      "FSH"
    ]
  },
  {
    "id": "habm2026-50",
    "topography": "15",
    "topic": "Imunização",
    "module": "Ginecologia e Obstetrícia",
    "text": "O Ministério da Saúde iniciou recentemente a implementação de mudanças no rastreamento e prevenção do Câncer de Colo de Útero no Sistema Único de Saúde (SUS). Nesse sentido, Dona Maria comparece na unidade básica de saúde (UBS) com seus 3 filhos, um menino de 8 anos, uma menina de 12 anos e uma menina de 13 anos, buscando orientações quanto à vacinação contra o HPV. Diante desse quadro, qual a orientação correta?",
    "options": [
      "(A) O menino e as meninas podem receber dose única nessa visita e necessitam de mais 1 dose em 6 meses.",
      "(B) O menino e as meninas podem receber a primeira dose nessa visita e agendar a segunda dose em 60 dias.",
      "(C) As meninas não devem ser vacinadas e o menino poderá receber a primeira dose ao completar 11 anos.",
      "(D) As meninas podem ser vacinadas em dose única nessa visita e não há indicação para que o filho seja vacinado agora."
    ],
    "correctAnswer": 3,
    "explanation": "Desde 2024 o PNI vacina contra HPV meninas e meninos de 9 a 14 anos com dose única. As meninas de 12 e 13 anos podem receber a dose única agora; o menino de 8 anos ainda não tem idade (a partir de 9 anos).",
    "commentary": "Dose única e mais uma em 6 meses (A): contraditório; o esquema atual é de dose única, e o menino ainda não pode receber.\n\nDuas doses com 60 dias (B): esquema inexistente para essa idade.\n\nNão vacinar as meninas e o menino só aos 11 anos (C): as meninas estão na faixa indicada, e os meninos podem ser vacinados a partir dos 9 anos.",
    "reference": "Ministério da Saúde — Nota Técnica sobre dose única da vacina HPV (2024)",
    "tags": [
      "ginecologia",
      "HPV",
      "vacinação",
      "PNI"
    ]
  },
  {
    "id": "habm2026-51",
    "topography": "5.2",
    "topic": "Diabetes gestacional",
    "module": "Ginecologia e Obstetrícia",
    "text": "Ana, 37 anos, G2P1, está gestante com idade gestacional de 35 semanas e diagnóstico de diabetes gestacional desde a 25ª semana de gestação quando fez o teste oral de tolerância a glicose e o mesmo apresentou-se com 2 valores alterados. Ela vem em acompanhamento com uso de insulina NPH e regular, em doses elevadas, com controle glicêmico satisfatório até então. Relata nas últimas 48 horas episódios de sudorese fria, tremores e confusão mental, com verificação de glicemias capilares em torno de 40 mg/dL. Não houve mudanças no esquema de insulina, dieta ou atividade física. Ao exame físico, apresenta-se normotensa, normocárdica, sem edemas, com ausculta fetal presente e rítmica. Diante do quadro clínico descrito, qual a principal hipótese diagnóstica?",
    "options": [
      "(A) Redução da função pancreática materna no terceiro trimestre",
      "(B) Melhora da sensibilidade periférica à insulina com a progressão da gestação",
      "(C) Síndrome da hipoglicemia tardia gestacional",
      "(D) Provável insuficiência placentária"
    ],
    "correctAnswer": 3,
    "explanation": "Gestante com DMG em uso de insulina em altas doses, que no fim do 3º trimestre passa a ter hipoglicemias sem mudança de dieta, atividade ou doses: queda da necessidade de insulina sugere redução dos hormônios placentários contrainsulínicos (lactogênio placentário, cortisol), sinal de insuficiência placentária. Exige avaliação da vitalidade fetal e considerar a resolução da gestação.",
    "commentary": "Redução da função pancreática materna (A): causaria hiperglicemia, não hipoglicemia.\n\nMelhora da sensibilidade à insulina com a progressão (B): a resistência insulínica aumenta até o termo; a queda tardia não é fisiológica.\n\n\"Síndrome da hipoglicemia tardia gestacional\" (C): entidade inexistente.",
    "reference": "SBD/FEBRASGO/OPAS — Rastreamento e diagnóstico de diabetes mellitus gestacional / Ministério da Saúde — Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "obstetrícia",
      "diabetes gestacional",
      "insuficiência placentária",
      "hipoglicemia"
    ]
  },
  {
    "id": "habm2026-52",
    "topography": "5.2",
    "topic": "Diabetes gestacional",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente apresentou-se na consulta de pré natal com glicemia de jejum de 95 no terceiro trimestre. Sobre o acompanhamento da diabetes gestacional (DMG) e os cuidados associados ao parto, assinale a alternativa correta:",
    "options": [
      "(A) Se o controle glicêmico for satisfatório a gestação pode ser acompanhada até 42 semanas e a via de parto é obstétrica.",
      "(B) Após o parto, a insulina, para a maioria dos casos de DMG, a insulina deverá ser suspensa.",
      "(C) Se o controle glicêmico for insatisfatório, pode se considerar a resolução eletiva da gestação a partir de 32 semanas.",
      "(D) Recomenda-se nova avaliação glicêmica após aproximadamente 14 dias do parto com TOTG 100g."
    ],
    "correctAnswer": 1,
    "explanation": "Glicemia de jejum entre 92 e 125 mg/dL na gestação define diabetes gestacional. Após o parto, a resistência insulínica placentária desaparece: na maioria dos casos de DMG a insulina é suspensa, com monitorização glicêmica, e a reavaliação é feita com TOTG 75 g entre 6 e 12 semanas pós-parto.",
    "commentary": "Até 42 semanas (A): no DMG com bom controle a resolução é recomendada até 40–41 semanas.\n\nResolução a partir de 32 semanas (C): com mau controle, considera-se a partir de 37 semanas (ou antes, só por indicação materno-fetal).\n\nTOTG 100 g após 14 dias (D): o teste é com 75 g e entre 6 e 12 semanas pós-parto.",
    "reference": "SBD/FEBRASGO/OPAS — Rastreamento e diagnóstico de diabetes mellitus gestacional / Ministério da Saúde — Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "obstetrícia",
      "diabetes gestacional",
      "pós-parto"
    ]
  },
  {
    "id": "habm2026-53",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Joana, 36 anos, gestante com idade gestacional de 12 semanas apresenta-se na unidade básica de saúde para iniciar a rotina pré natal. Sobre o atendimento pré natal adequado, assinale a alternativa correta:",
    "options": [
      "(A) Recomenda-se a ingestão de dois comprimidos por dia de carbonato de cálcio (1000mg de cálcio elementar) para todas as gestantes com dieta pobre em cálcio, para prevenção de pré-eclâmpsia.",
      "(B) Durante a anamnese, a identificação de fatores de alto risco para pré eclampsia, obriga a manutenção do ácido fólico desde o primeiro trimestre até o final da gestação.",
      "(C) A aspirina em alta dose deve ser introduzida em mulheres identificadas como com risco aumentado de pré-eclâmpsia, devendo ser iniciada antes das 16 semanas de gestação.",
      "(D) Artérias uterinas com incisura protodiastólica ao doppler e índice de pulsatilidade médio acima do percentil 95 para a idade gestacional no ultrassom morfológico do 1º trimestre evidenciam baixo risco de pré-eclâmpsia."
    ],
    "correctAnswer": 0,
    "explanation": "O Ministério da Saúde e a FEBRASGO recomendam carbonato de cálcio (1.000 mg de cálcio elementar por dia, em geral 2 comprimidos de 1.250 mg de carbonato) para gestantes com dieta pobre em cálcio, a partir de 12–20 semanas, para prevenir pré-eclâmpsia.",
    "commentary": "Ácido fólico até o fim da gestação por alto risco de pré-eclâmpsia (B): o ácido fólico é para prevenção de defeitos do tubo neural, não da pré-eclâmpsia.\n\nAspirina em alta dose (C): a dose é baixa (100–150 mg/dia, à noite), iniciada entre 12 e 16 semanas.\n\nDoppler de uterinas alterado como baixo risco (D): incisura e IP > p95 indicam risco aumentado.",
    "reference": "Ministério da Saúde — Manual de Gestação de Alto Risco (2022) / FEBRASGO — Pré-eclâmpsia (2023)",
    "tags": [
      "obstetrícia",
      "pré-natal",
      "pré-eclâmpsia",
      "cálcio"
    ]
  },
  {
    "id": "habm2026-54",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Marina, 31 anos G3 PC2C A0, em pós-parto imediato, em uso de sulfato de magnésio por sintomas de iminência de eclâmpsia alega HAC prévia. Submetida a parto cesáreo com 35 semanas de gestação devido a aumento dos níveis pressóricos associado a descolamento prematuro de placenta, sofrimento fetal agudo e iminência de eclampsia. Nos exames laboratoriais de entrada ao PSO: Hb 11; ht 33; plaquetas 120.000; TGO 40; TGP 30; DHL 900; Ur 1,0; ácido úrico: 8; relação proteína na urina/ creatinina na urina: 0,4. Com relação ao diagnóstico da paciente, assinale a alternativa correta.",
    "options": [
      "(A) Eclâmpsia.",
      "(B) Pré-eclâmpsia.",
      "(C) Pré-eclâmpsia sobreposta a HAC.",
      "(D) Síndrome HELLP."
    ],
    "correctAnswer": 2,
    "explanation": "Hipertensa crônica (HAC prévia) que desenvolve proteinúria (relação proteína/creatinina 0,4 ≥ 0,3) e sinais de gravidade (iminência de eclâmpsia, DPP): pré-eclâmpsia sobreposta à hipertensão arterial crônica. Plaquetas de 120 mil e TGO de 40 não completam síndrome HELLP.",
    "commentary": "Eclâmpsia (A): exige convulsão.\n\nPré-eclâmpsia (B): sem citar a HAC prévia, a classificação fica incompleta.\n\nHELLP (D): exige plaquetas < 100.000, AST ≥ 70 e hemólise (DHL > 600 é só um dos critérios).",
    "reference": "FEBRASGO — Pré-eclâmpsia (2023) / Ministério da Saúde — Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "obstetrícia",
      "pré-eclâmpsia sobreposta",
      "hipertensão arterial crônica",
      "síndrome HELLP"
    ]
  },
  {
    "id": "habm2026-55",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Apresenta-se em consulta pré natal, uma gestante , 19 anos, G1, 10 semanas de idade gestacional, com VDRL 1:64 e demais sorologias negativas. Seu parceiro obteve resultado negativo para sífilis. Ao ser questionada, a paciente nega percepção de úlcera genital e nega tratamento anterior para sífilis. Diante desse quadro, qual a conduta correta no seguimento pré-natal?",
    "options": [
      "(A) Tratamento com Penicilina Benzatina 2.400.000UI em 3 doses(1 dose/semana) para gestante e 3 doses ao parceiro.",
      "(B) Tratamento com Penicilina Benzatina 2.400.000UI em 3 doses(1 dose/semana) para gestante. Não há necessidade de tratamento ao parceiro devido a teste negativo.",
      "(C) Tratamento com Penicilina Benzatina 2.400.000UI em 3 doses(1 dose/semana) para gestante. Solicitar VDRL ao parceiro.",
      "(D) Tratamento com Penicilina Benzatina 2.400.000UI em 3 doses(1 dose/semana) para gestante e 1 dose ao parceiro."
    ],
    "correctAnswer": 3,
    "explanation": "Gestante com VDRL 1:64 sem tratamento prévio e sem lesão: sífilis de duração indeterminada, tratada como latente tardia (3 doses semanais de penicilina benzatina 2,4 milhões UI). O parceiro com teste negativo recebe tratamento presuntivo com 1 dose de 2,4 milhões UI, pela possibilidade de infecção recente ainda não detectada.",
    "commentary": "Três doses ao parceiro (A): com teste negativo, basta a dose presuntiva única.\n\nNão tratar o parceiro (B): o PCDT recomenda tratamento presuntivo mesmo com teste negativo.\n\nSó solicitar VDRL ao parceiro (C): ele já testou negativo; o que falta é a dose presuntiva.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "obstetrícia",
      "sífilis na gestação",
      "penicilina benzatina",
      "tratamento do parceiro"
    ]
  },
  {
    "id": "habm2026-56",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Ananda, 22 anos, inicia o pré-natal de maneira tardia com 24 semanas de gestação, apresentando sorologia colhida nesta semana com IgG e IgM reagentes para toxoplasmose. Segundo o manual de pré-natal de alto risco do Ministério da Saúde 2022, qual deve ser a conduta mais adequada neste caso?",
    "options": [
      "(A) Iniciar espiramicina e solicitar teste de avidez da IgG.",
      "(B) Iniciar espiramicina e solicitar amniocentese com PCR para T. gondii no líquido amniótico.",
      "(C) Iniciar sulfadiazina, pirimetamina e ácido folínico, além de solicitar amniocentese com PCR para T. gondii no líquido amniótico.",
      "(D) Solicitar amniocentese com PCR para T. gondii no líquido amniótico para definir a conduta e manter seguimento pré-natal."
    ],
    "correctAnswer": 2,
    "explanation": "IgG e IgM reagentes no primeiro exame com 24 semanas: pelo Manual de Gestação de Alto Risco (2022), após 16 semanas o teste de avidez já não data a infecção. Deve-se iniciar o esquema tríplice (sulfadiazina, pirimetamina e ácido folínico) e investigar infecção fetal com amniocentese (PCR no líquido amniótico) e ultrassonografia.",
    "commentary": "Espiramicina e avidez (A): a avidez só é útil até 16 semanas, e nesta idade gestacional o esquema é o tríplice.\n\nEspiramicina e amniocentese (B): a espiramicina previne a transmissão em infecções do início da gestação; após 16 semanas a recomendação é o tríplice.\n\nSó amniocentese, sem tratar (D): não se adia o tratamento à espera do resultado.",
    "reference": "Ministério da Saúde — Manual de Gestação de Alto Risco (2022) / Protocolo de Toxoplasmose Gestacional e Congênita (2020)",
    "tags": [
      "obstetrícia",
      "toxoplasmose gestacional",
      "esquema tríplice"
    ]
  },
  {
    "id": "habm2026-57",
    "topography": "5.2",
    "topic": "Gravidez ectópica",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 30 anos de idade chega ao pronto-socorro com história de dor em baixo ventre associada a sangramento vaginal em pequena quantidade. Não lembra a data da última menstruação e não usa método contraceptivo. Ao exame: PA: 90 × 60 mmHg. P: 120bpm, corada, com descompressão brusca positiva em baixo ventre. Ao exame especular apresenta discreto sangramento vaginal, o colo está amolecido e impérvio. A dosagem de beta HCG è alta, e o ultrassom mostra líquido livre na cavidade pélvica, formação heterogénea vascularizada de 5 cm em anexo direito. Dentre as opções abaixo, a melhor indicação é:",
    "options": [
      "(A) Laparoscopia com drenagem do abcesso e da cavidade.",
      "(B) Laparotomia com salpingectomia à direita.",
      "(C) Metotrexato e nova dosagem de beta-HCG em 6 horas.",
      "(D) Aspiração manual intrauterina."
    ],
    "correctAnswer": 1,
    "explanation": "Beta-hCG positivo, dor, irritação peritoneal, massa anexial com líquido livre e instabilidade hemodinâmica (PA 90 x 60, FC 120): gravidez ectópica rota. A conduta é cirúrgica imediata; com instabilidade, a laparotomia com salpingectomia é a opção clássica (laparoscopia se houver equipe e condições).",
    "commentary": "Drenagem de abscesso (A): o quadro é de gravidez ectópica, não de DIP.\n\nMetotrexato (C): contraindicado com instabilidade e rotura.\n\nAMIU (D): trata abortamento intrauterino.",
    "reference": "FEBRASGO — Gravidez ectópica / ACOG — Tubal Ectopic Pregnancy (2018)",
    "tags": [
      "obstetrícia",
      "gravidez ectópica",
      "abdome agudo hemorrágico"
    ]
  },
  {
    "id": "habm2026-58",
    "topography": "5.2",
    "topic": "Placenta prévia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Kamila, 30 anos, G3PC2 idade gestacional de 37 semanas, deu entrada no pronto-socorro obstétrico com queixa de sangramento vaginal vermelho-vivo, sem outras queixas. Ao exame físico: PA = 110 x 70 mmHg, AU = 36 cm, BCF = 130 bpm, dinâmica uterina ausente, especular: sangramento vermelho-vivo exteriorizando-se pelo orifício externo do colo uterino. Baseando-se na principal hipótese diagnóstica, qual a conduta mais adequada para esse caso?",
    "options": [
      "(A) Indução do trabalho de parto com misoprostol.",
      "(B) Passagem de sonda de Foley no colo uterino e a interrupção do sangramento.",
      "(C) Indução do trabalho de parto com ocitocina.",
      "(D) Indicar cesárea para resolução da gestação."
    ],
    "correctAnswer": 3,
    "explanation": "Sangramento vermelho vivo, indolor, sem contrações, em multípara com duas cesáreas: hipótese principal de placenta prévia. Com 37 semanas (termo), a gestação deve ser resolvida, e a via é a cesárea (na placenta prévia que recobre ou está muito próxima do orifício interno).",
    "commentary": "Misoprostol (A) e ocitocina (C): induzir parto vaginal na placenta prévia é contraindicado, além de haver duas cesáreas prévias.\n\nSonda de Foley no colo (B): contraindicada na suspeita de placenta prévia e não interrompe o sangramento.",
    "reference": "FEBRASGO — Placenta prévia / Ministério da Saúde — Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "obstetrícia",
      "placenta prévia",
      "hemorragia da segunda metade"
    ]
  },
  {
    "id": "habm2026-59",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma paciente de 24 anos de idade, apresenta -se em ambulatório de ginecologia com queixa de prurido e dor vaginais, associados a secreção abundante com aspecto grumoso branco. Ao exame clínico, observa-se o conteúdo vaginal aumentado com aspecto em grumos aderente às paredes vaginais. O exame do material apresenta: pH de 4; bacterioscopia (Gram) com aumento excessivo de Lactobacillus sp.; raros leucócitos; restos celulares (lise das células epiteliais). Não são identificados hifas ou esporos. Sobre o caso, assinale a alternativa que contém o tratamento vaginal mais adequado.",
    "options": [
      "(A) Ácido acético.",
      "(B) Clotrimazol.",
      "(C) Probiótico.",
      "(D) Bicarbonato de sódio."
    ],
    "correctAnswer": 3,
    "explanation": "Corrimento branco grumoso com prurido, pH ácido (4), excesso de lactobacilos com lise de células epiteliais e sem hifas ou esporos: vaginose citolítica. O tratamento é alcalinizar o meio, com duchas ou banhos de assento com bicarbonato de sódio.",
    "commentary": "Ácido acético (A): acidificaria ainda mais o meio.\n\nClotrimazol (B): trataria candidíase, que não foi encontrada (sem hifas ou esporos); a vaginose citolítica é muitas vezes confundida com ela.\n\nProbiótico (C): o problema já é o excesso de lactobacilos.",
    "reference": "FEBRASGO — Vulvovaginites / Cibley & Cibley — Cytolytic vaginosis (1991)",
    "tags": [
      "ginecologia",
      "vaginose citolítica",
      "corrimento vaginal"
    ]
  },
  {
    "id": "habm2026-60",
    "topography": "5.1",
    "topic": "Doença inflamatória pélvica",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 26 anos agenda consulta com ginecologista devido à dor pélvica há 10 dias. Não tem parceiro fixo e não faz uso de métodos contraceptivos. Ao exame especular, apresenta secreção purulenta proveniente do colo do útero e, no toque vaginal, dor à mobilização do colo do útero e anexos. O ultrassom ginecológico não mostrou anormalidades. Sobre o caso apresentado, qual esquema antibiótico recomendado pelo Protocolo do Ministério da Saúde de 2022?",
    "options": [
      "(A) Ceftriaxona e amoxicilina.",
      "(B) Cefalexina, ciprofloxacino e fluconazol.",
      "(C) Doxiciclina e Gentamicina.",
      "(D) Ceftriaxona,Doxiciclina e Metronidazol"
    ],
    "correctAnswer": 3,
    "explanation": "Dor pélvica, cervicite purulenta e dor à mobilização do colo e dos anexos em mulher sexualmente ativa: doença inflamatória pélvica. O tratamento ambulatorial pelo PCDT-IST 2022 é ceftriaxona 500 mg IM dose única, doxiciclina 100 mg 12/12 h por 14 dias e metronidazol 500 mg 12/12 h por 14 dias.",
    "commentary": "Ceftriaxona e amoxicilina (A): não cobre clamídia nem anaeróbios.\n\nCefalexina, ciprofloxacino e fluconazol (B): esquema sem fundamento para DIP.\n\nDoxiciclina e gentamicina (C): incompleto; o esquema hospitalar com gentamicina usa clindamicina.",
    "reference": "Ministério da Saúde — PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "ginecologia",
      "doença inflamatória pélvica",
      "IST"
    ]
  },
  {
    "id": "habm2026-61",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Aline, 36 anos, obesa, comparece à consulta para método de escolha contraceptiva. Encontra se em novo relacionamento sexual, e não pretende engravidar nos próximos 3 anos. Refere ter esteatose hepática não alcoólica, e encontra-se em acompanhamento com hepatologista, sem necessidade de medicações. Apresenta ciclos menstruais irregulares e acne, e preferiria ter ciclos regulares. Têm medo de engordar com o uso do método. Assinale a opção contraceptiva mais adequada para paciente:",
    "options": [
      "(A) Injetável trimestral.",
      "(B) Injetável combinado.",
      "(C) DIU de cobre.",
      "(D) DIU hormonal."
    ],
    "correctAnswer": 1,
    "explanation": "Mulher de 36 anos, obesa, com esteatose sem cirrose, ciclos irregulares e acne, que quer ciclos regulares e teme ganhar peso: o injetável combinado mensal regulariza o ciclo, melhora a acne e não costuma engordar. A esteatose sem disfunção hepática e a obesidade isolada não o contraindicam (categoria 2).",
    "commentary": "Injetável trimestral (A): causa ganho de peso e sangramento irregular ou amenorreia.\n\nDIU de cobre (C): não regulariza o ciclo nem trata a acne, e pode aumentar o fluxo.\n\nDIU hormonal (D): excelente método, mas não regulariza o padrão de sangramento (amenorreia ou escapes) nem trata a acne.",
    "reference": "OMS — Critérios Médicos de Elegibilidade para Uso de Contraceptivos (2015) / FEBRASGO — Manual de Anticoncepção",
    "tags": [
      "ginecologia",
      "contracepção",
      "injetável combinado",
      "obesidade"
    ]
  },
  {
    "id": "habm2026-62",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Betina, 24 anos de idade , vem para consulta ginecológica com ausência de menstruação há 6 meses. Relata que vem passando por momentos muito estressantes em sua vida pessoal e apresenta insônia/ irritabilidade. Realiza provas de triátlon e há 3 meses perdeu algumas competições importantes. Nega comorbidades e o exame físico e ginecológico foram normais. As dosagens hormonais resultaram FSH 4,26 mUI/mL (normal 7,7 – 21,5 mUI/mL), LH 5,68 mUI/mL (normal 11,4 – 95,6 mUI/mL) e Estradiol 3,28 pg/mL (normal 166 – 498 pg/mL). Sobre este caso, assinale a alternativa correta:",
    "options": [
      "(A) São exemplos de amenorreia hipotalâmica: amenorreia hipotalâmica funcional, a síndrome de Kalmann e a falência ovariana precoce.",
      "(B) O teste de estrogênio positivo após teste de progesterona negativo pode ser compatível com valores de FSH acima de 40 mUI/mL e estradiol baixo.",
      "(C) Em situações de estresse a corticotrofina provoca diminuição do GnRh e valores de altos de LH e FSH.",
      "(D) A atleta em consequência à fadiga muscular há aumento de endorfinas pode apresentar aumento do fluxo menstrual, mas não amenorreia."
    ],
    "correctAnswer": 1,
    "explanation": "A afirmativa B é verdadeira como conceito: na falência ovariana, o teste da progesterona é negativo (endométrio sem estrogênio) e o teste do estrogênio com progesterona é positivo (útero responsivo), com FSH > 40 mUI/mL e estradiol baixo. O caso descrito é de amenorreia hipotalâmica funcional (estresse e exercício intenso), com FSH, LH e estradiol baixos.",
    "commentary": "Falência ovariana como amenorreia hipotalâmica (A): é causa ovariana (hipergonadotrófica).\n\nCRH eleva LH e FSH (C): o estresse suprime o GnRH, reduzindo LH e FSH.\n\nAtletas com aumento do fluxo (D): o exercício intenso e as endorfinas causam amenorreia, não aumento do fluxo.",
    "reference": "FEBRASGO — Amenorreias / Endocrine Society — Functional Hypothalamic Amenorrhea (2017)",
    "tags": [
      "ginecologia",
      "amenorreia",
      "amenorreia hipotalâmica funcional",
      "falência ovariana"
    ]
  },
  {
    "id": "habm2026-63",
    "topography": "5.1",
    "topic": "Endometriose",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 30 anos de idade, nuligesta, apresenta-se em ambulatório de ginecologia e relata que há 1 ano está tentando engravidar sem sucesso. Nega comorbidades. Ciclos regulares com 21 dias de duração, 5 dias de fluxo e dismenorreia moderada. Vida sexual ativa. Realizou investigação para infertilidade com FSH: 3 mUl/mL (normal), Prolactina: 5 ng/ml. (normal), TSH: 1,9 microUl/mL (normal), ultrassonografia endovaginal: útero 35 mL, espessura endometrial: 7mm, ovário direito e ovário esquerdo sem alterações, espessamento dos ligamentos útero-sacrais e lesão hipoecoica irregular no sigmoide medindo 7mm. O espermograma do parceiro estava dentro dos parâmetros da normalidade. A conduta mais adequada para paciente é:",
    "options": [
      "(A) Análogos GnRH por 6 meses para estimulação ovariana.",
      "(B) cirurgia videolaparoscópica e remoção de focos endometrióticos.",
      "(C) colonoscopia com biópsia e anatomopatológico.",
      "(D) fertilização in vitro com ovodoação."
    ],
    "correctAnswer": 1,
    "explanation": "Infertilidade com dismenorreia, espessamento dos uterossacros e nódulo no sigmoide sugere endometriose profunda com acometimento intestinal. A banca indicou videolaparoscopia para confirmação e ressecção dos focos, o que pode melhorar a fertilidade espontânea.",
    "commentary": "Análogos de GnRH (A): suprimem a ovulação e não melhoram a fertilidade.\n\nColonoscopia com biópsia (C): a endometriose intestinal raramente invade a mucosa; o diagnóstico é por imagem (USG com preparo ou RM).\n\nFIV com ovodoação (D): a reserva ovariana está normal (FSH 3); ovodoação não faz sentido.\n\nObservação: diretrizes como a da ESHRE (2022) consideram a fertilização in vitro com óvulos próprios uma alternativa à cirurgia em mulheres inférteis com endometriose profunda, sobretudo com outros fatores; a cirurgia não é a única conduta aceitável.",
    "reference": "ESHRE — Endometriosis Guideline (2022) / FEBRASGO — Endometriose",
    "tags": [
      "ginecologia",
      "endometriose profunda",
      "infertilidade",
      "videolaparoscopia"
    ]
  },
  {
    "id": "habm2026-64",
    "topography": "5.1",
    "topic": "Infertilidade",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente, 28 anos, realiza ultrassonografias seriadas para investigação da infertilidade, há 2 anos sem sucesso e o espermograma do parceiro apresenta-se normal. O laudo da ultrassonografia realizada na data do atendimento: mostra no ovário esquerdo, 1 imagem de bordas irregulares, com conteúdo heterogêneo, parcialmente hipoecogênico, presença de halo vascular ao Doppler sugerindo corpo amarelo, endométrio de aspecto hiperecogênico, homogêneo, medindo 9,5mm de espessura; fundo de saco posterior com pequena quantidade de líquido livre. Sobre a ovulação e fase do ciclo menstrual, pode-se afirmar, que essa paciente:",
    "options": [
      "(A) ainda não ovulou e encontra-se na fase lútea.",
      "(B) ainda não ovulou e encontra-se na fase folicular.",
      "(C) já ovulou e encontra-se na fase folicular.",
      "(D) já ovulou e encontra-se na fase lútea."
    ],
    "correctAnswer": 3,
    "explanation": "Corpo lúteo (cisto de bordas irregulares com halo vascular, \"anel de fogo\"), endométrio hiperecogênico e homogêneo (secretor) e pequena quantidade de líquido livre no fundo de saco (rotura folicular): a ovulação já ocorreu e a paciente está na fase lútea.",
    "commentary": "Não ovulou e está na fase lútea (A): contraditório; fase lútea só existe após a ovulação.\n\nNão ovulou, fase folicular (B): haveria folículo dominante e endométrio trilaminar.\n\nOvulou e fase folicular (C): após a ovulação começa a fase lútea.",
    "reference": "FEBRASGO — Ultrassonografia em ginecologia / Speroff — Endocrinologia Ginecológica",
    "tags": [
      "ginecologia",
      "ciclo menstrual",
      "ovulação",
      "ultrassonografia"
    ]
  },
  {
    "id": "habm2026-65",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "Um novo teste rápido para diagnóstico de tuberculose surgiu e apresentou sensibilidade de 95% em um estudo. O que significa esse valor?",
    "options": [
      "(A) Que 95% dos indivíduos sem a doença terão teste negativo.",
      "(B) Que 95% dos indivíduos com a doença terão teste positivo.",
      "(C) Que 95% dos testes positivos realmente têm a doença.",
      "(D) Que o teste identifica 95% de toda a população estudada."
    ],
    "correctAnswer": 1,
    "explanation": "Sensibilidade é a proporção de doentes com teste positivo: sensibilidade de 95% significa que, entre os doentes, 95% terão teste positivo (5% de falsos negativos).",
    "commentary": "95% dos sem a doença com teste negativo (A): é a especificidade.\n\n95% dos positivos realmente doentes (C): é o valor preditivo positivo.\n\nIdentifica 95% de toda a população (D): definição sem sentido; aproxima-se da acurácia, que considera acertos totais.",
    "reference": "Fletcher — Epidemiologia Clínica / Medronho — Epidemiologia",
    "tags": [
      "epidemiologia",
      "testes diagnósticos",
      "sensibilidade"
    ]
  },
  {
    "id": "habm2026-66",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "Um teste rápido para influenza apresenta valor preditivo positivo (VPP) de 70% em uma população com alta prevalência da doença. Qual a melhor interpretação?",
    "options": [
      "(A) Quando o teste é positivo, há 70% de chance de o indivíduo realmente ter influenza.",
      "(B) O teste é capaz de identificar 70% dos doentes.",
      "(C) 70% dos indivíduos sadios terão teste negativo.",
      "(D) O teste exclui a doença em 70% dos negativos."
    ],
    "correctAnswer": 0,
    "explanation": "O valor preditivo positivo é a probabilidade de ter a doença quando o teste é positivo: VPP de 70% significa que 70% dos positivos têm influenza.",
    "commentary": "Identifica 70% dos doentes (B): é a sensibilidade.\n\n70% dos sadios com teste negativo (C): é a especificidade.\n\nExclui a doença em 70% dos negativos (D): aproxima-se do valor preditivo negativo.",
    "reference": "Fletcher — Epidemiologia Clínica",
    "tags": [
      "epidemiologia",
      "testes diagnósticos",
      "valor preditivo positivo"
    ]
  },
  {
    "id": "habm2026-67",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "Sobre sensibilidade, especificidade, VPP e VPN, assinale a alternativa correta:",
    "options": [
      "(A) Sensibilidade e especificidade variam conforme a prevalência da doença.",
      "(B) O valor preditivo positivo aumenta quando a prevalência da doença na população aumenta.",
      "(C) O valor preditivo negativo aumenta quando a prevalência da doença aumenta.",
      "(D) Valores preditivos não sofrem influência da prevalência."
    ],
    "correctAnswer": 1,
    "explanation": "Sensibilidade e especificidade são propriedades do teste e não dependem da prevalência. Os valores preditivos dependem: quanto maior a prevalência, maior o VPP e menor o VPN.",
    "commentary": "Sensibilidade e especificidade variam com a prevalência (A): são intrínsecas ao teste.\n\nVPN aumenta com a prevalência (C): o VPN diminui.\n\nValores preditivos não dependem da prevalência (D): dependem diretamente dela.",
    "reference": "Fletcher — Epidemiologia Clínica",
    "tags": [
      "epidemiologia",
      "testes diagnósticos",
      "prevalência",
      "valores preditivos"
    ]
  },
  {
    "id": "habm2026-68",
    "topography": "7.2",
    "topic": "Escabiose",
    "module": "Saúde Coletiva",
    "text": "Homem de 28 anos apresenta prurido intenso de início noturno há 3 semanas. No exame físico, observam-se pápulas eritematosas e trajetos lineares em regiões interdigitais e punhos. Raspado de pele identifica grande quantidade de ectoparasitose. O diagnóstico de escabiose é confirmado. Assinale a alternativa correta:",
    "options": [
      "(A) O tratamento deve ser restrito ao paciente sintomático, evitando tratar os contatos assintomáticos.",
      "(B) Instituir precaução padrão associada a precaução específica para aerossol deve ser realizada uma vez que o agente etiológico pode ficar suspenso no ar.",
      "(C) Instituir precaução padrão associada a precaução de contato para o paciente fonte por 24h após iniciar o tratamento eficaz é o suficiente para diminuir a transmissibilidade.",
      "(D) Instituir precaução padrão associada a precaução de contato por 7 dias para o paciente fonte e tratamento de escolha é anti-histamínico para resolução do quadro infeccioso."
    ],
    "correctAnswer": 2,
    "explanation": "A escabiose é transmitida por contato direto pele a pele ou por fômites. Além da precaução padrão, usa-se precaução de contato até 24 horas após o início do tratamento eficaz (permetrina ou ivermectina); os contactantes são tratados ao mesmo tempo.",
    "commentary": "Não tratar contatos assintomáticos (A): todos os contactantes próximos devem ser tratados simultaneamente.\n\nPrecaução para aerossol (B): o ácaro não fica suspenso no ar.\n\nContato por 7 dias e anti-histamínico como tratamento (D): o anti-histamínico só alivia o prurido; o tratamento é escabicida, e 24 horas bastam.",
    "reference": "CDC — Scabies: Information for Health Professionals / ANVISA — Medidas de precaução",
    "tags": [
      "dermatologia",
      "escabiose",
      "precauções",
      "controle de infecção"
    ]
  },
  {
    "id": "habm2026-69",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Paciente de 72 anos, masculino, portador de valvopatia reumática, em uso crônico de anticoagulante oral, será submetido a colectomia por adenocarcinoma de cólon. Segundo as recomendações mais atuais, qual a profilaxia antimicrobiana mais adequada?",
    "options": [
      "(A) Nenhuma profilaxia antimicrobiana peri-operatória é necessária, visto que a colectomia é uma cirurgia limpa.",
      "(B) Cefazolina isolada em dose única pré-operatória é suficiente.",
      "(C) Cefalosporina de terceira geração (ceftriaxona) associada a metronidazol é adequada para cobrir flora entérica neste tipo de abordagem.",
      "(D) Ciprofloxacino via retal é a profilaxia de escolha para cirurgias colorretais."
    ],
    "correctAnswer": 2,
    "explanation": "Colectomia é cirurgia potencialmente contaminada e exige profilaxia que cubra gram-negativos e anaeróbios, em dose única na indução (repetida se a cirurgia se prolongar): por exemplo, cefazolina + metronidazol, cefoxitina, ou ceftriaxona + metronidazol, como na alternativa C. A valvopatia não muda a profilaxia cirúrgica.",
    "commentary": "Sem profilaxia por ser cirurgia limpa (A): colectomia é potencialmente contaminada.\n\nCefazolina isolada (B): não cobre anaeróbios intestinais.\n\nCiprofloxacino retal (D): via e fármaco sem indicação.",
    "reference": "ASHP/IDSA/SIS/SHEA — Clinical Practice Guidelines for Antimicrobial Prophylaxis in Surgery (2013) / ANVISA",
    "tags": [
      "cirurgia",
      "antibioticoprofilaxia",
      "cirurgia colorretal"
    ]
  },
  {
    "id": "habm2026-70",
    "topography": "6.2",
    "module": "Cirurgia",
    "text": "Mulher, 72 anos, portadora de artrite reumatoide em uso crônico de metotrexato e prednisona, será submetida a artroplastia total de quadril. Sobre os fatores de risco para infecção peri-protética (IPP) nesse caso, assinale a correta:",
    "options": [
      "(A) O uso de corticoide e imunossupressores não influencia no risco de IPP, apenas aumenta outras complicações não-infecciosas",
      "(B) A artrite reumatoide e o uso de imunossupressores estão associados a maior risco de infecção precoce e tardia após artroplastia",
      "(C) O principal fator de risco neste caso é a idade avançada, e não a imunossupressão",
      "(D) Apenas doenças hematológicas representam risco significativo para IPP."
    ],
    "correctAnswer": 1,
    "explanation": "A artrite reumatoide e o uso de imunossupressores (corticoide, metotrexato e sobretudo biológicos) aumentam o risco de infecção periprotética precoce e tardia.",
    "commentary": "Corticoide e imunossupressores sem efeito no risco (A): aumentam o risco infeccioso.\n\nIdade como principal fator (C): a imunossupressão pesa mais neste caso.\n\nApenas doenças hematológicas (D): obesidade, diabetes, DRC, tabagismo e imunossupressão também são fatores de risco.",
    "reference": "International Consensus Meeting on Periprosthetic Joint Infection (2018) / ACR/AAHKS — Perioperative Management (2022)",
    "tags": [
      "ortopedia",
      "infecção periprotética",
      "artroplastia",
      "imunossupressão"
    ]
  },
  {
    "id": "habm2026-71",
    "topography": "6.2",
    "module": "Cirurgia",
    "text": "Homem, 68 anos, obeso (IMC 37), com insuficiência renal crônica em diálise peritoneal, foi submetido a artroplastia total de joelho. Evoluiu com infecção periprotética em 3 semanas. Qual dos fatores abaixo não é considerado de risco para infecção periprotética nesta situação?",
    "options": [
      "(A) Obesidade grau II",
      "(B) Doença renal crônica em diálise",
      "(C) Cirurgia prolongada com necessidade de transfusão intraoperatória",
      "(D) Sexo masculino"
    ],
    "correctAnswer": 3,
    "explanation": "Obesidade, doença renal crônica em diálise e cirurgia prolongada com transfusão são fatores de risco reconhecidos para infecção periprotética. O sexo masculino não é considerado fator de risco estabelecido nas diretrizes (alguns estudos sugerem associação fraca).",
    "commentary": "Obesidade grau II (A): aumenta o risco de infecção da ferida e da prótese.\n\nDRC em diálise (B): fator de risco importante.\n\nCirurgia prolongada com transfusão (C): ambos aumentam o risco.",
    "reference": "International Consensus Meeting on Periprosthetic Joint Infection (2018)",
    "tags": [
      "ortopedia",
      "infecção periprotética",
      "artroplastia"
    ]
  },
  {
    "id": "habm2026-72",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "O Sistema Único de Saúde (SUS), criado pela Constituição de 1988 e regulamentado pela Lei 8.080/1990, garante a saúde como direito universal. Baseia-se nos princípios de universalidade, integralidade e equidade, e organiza-se por diretrizes como descentralização, regionalização, hierarquização e participação social. Sobre a hierarquização assinale a alternativa correta:",
    "options": [
      "(A) Os serviços de saúde devem ser divididos por regiões, garantindo descentralização administrativa.",
      "(B) O atendimento deve obedecer a um fluxo progressivo de complexidade, partindo da atenção primária até os serviços de maior densidade tecnológica.",
      "(C) O financiamento deve ser organizado em níveis federal, estadual, municipal e inter-bairros.",
      "(D) A gestão deve ser compartilhada entre diferentes esferas de governo."
    ],
    "correctAnswer": 1,
    "explanation": "Hierarquização é a organização dos serviços em níveis de complexidade crescente, com fluxo de referência e contrarreferência: a atenção primária como porta de entrada e ordenadora do cuidado, chegando aos serviços de maior densidade tecnológica quando necessário.",
    "commentary": "Divisão por regiões (A): descreve a regionalização.\n\nFinanciamento em níveis \"inter-bairros\" (C): não existe; o financiamento é tripartite.\n\nGestão compartilhada entre as esferas (D): descreve a descentralização/gestão tripartite.",
    "reference": "Lei 8.080/1990 / Decreto 7.508/2011",
    "tags": [
      "saúde coletiva",
      "SUS",
      "hierarquização",
      "princípios do SUS"
    ]
  },
  {
    "id": "habm2026-73",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Além de assegurar ações de promoção, prevenção, diagnóstico, tratamento e reabilitação, o SUS é responsável por programas estratégicos como imunizações, transplantes e fornecimento de medicamentos de alto custo. Também desempenha papel central no enfrentamento de epidemias e na vigilância sanitária, epidemiológica e ambiental. Sua estrutura, financiada de forma tripartite (União, estados e municípios), busca reduzir desigualdades regionais e sociais, consolidando-se como um dos maiores sistemas públicos de saúde do mundo em cobertura e complexidade. Em relação ao princípio da equidade, assinale a alternativa correta:",
    "options": [
      "(A) Todos os indivíduos devem receber exatamente os mesmos recursos de saúde, sem distinção de classe social ou religião",
      "(B) Deve-se oferecer mais recursos a quem mais precisa, reduzindo desigualdades sociais e regionais",
      "(C) É sinônimo de universalidade.",
      "(D) Refere-se apenas à distribuição de verbas entre estados e municípios."
    ],
    "correctAnswer": 1,
    "explanation": "Equidade é tratar de forma desigual os desiguais: oferecer mais a quem mais precisa, para reduzir desigualdades sociais e regionais em saúde.",
    "commentary": "Os mesmos recursos para todos (A): isso é igualdade, não equidade.\n\nSinônimo de universalidade (C): universalidade é o acesso de todos.\n\nApenas distribuição de verbas (D): a equidade orienta todo o sistema, não só o financiamento.",
    "reference": "Lei 8.080/1990 / Constituição Federal (art. 196)",
    "tags": [
      "saúde coletiva",
      "SUS",
      "equidade",
      "princípios do SUS"
    ]
  },
  {
    "id": "habm2026-74",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "A Vigilância Sanitária é uma das áreas estratégicas do Sistema Único de Saúde (SUS). De acordo com a Lei nº 8.080/1990, qual das alternativas representa corretamente sua definição?",
    "options": [
      "(A) Conjunto de ações voltadas apenas à fiscalização de estabelecimentos de saúde.",
      "(B) Conjunto de ações capaz de eliminar, diminuir ou prevenir riscos à saúde e intervir nos problemas sanitários decorrentes do ambiente, da produção e circulação de bens e da prestação de serviços de interesse da saúde.",
      "(C) Atividade exclusiva da ANVISA, sem participação das secretarias estaduais e municipais.",
      "(D) Ações restritas ao controle de medicamentos e alimentos industrializados."
    ],
    "correctAnswer": 1,
    "explanation": "A Lei 8.080/90 (art. 6º, §1º) define vigilância sanitária como o conjunto de ações capaz de eliminar, diminuir ou prevenir riscos à saúde e de intervir nos problemas sanitários decorrentes do meio ambiente, da produção e circulação de bens e da prestação de serviços de interesse da saúde.",
    "commentary": "Apenas fiscalização de estabelecimentos de saúde (A) e apenas medicamentos e alimentos (D): a atuação é muito mais ampla.\n\nExclusiva da ANVISA (C): estados e municípios também executam ações de vigilância sanitária.",
    "reference": "Lei 8.080/1990 (art. 6º)",
    "tags": [
      "saúde coletiva",
      "vigilância sanitária",
      "SUS"
    ]
  },
  {
    "id": "habm2026-75",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Qual das situações abaixo não corresponde a uma atribuição típica da Vigilância Sanitária?",
    "options": [
      "(A) Controle de qualidade da água para consumo humano.",
      "(B) Fiscalização da produção e comercialização de medicamentos, alimentos e cosméticos.",
      "(C) Monitoramento de surtos de doenças transmissíveis em escolas e creches.",
      "(D) Inspeção de serviços de saúde, como hospitais e clínicas."
    ],
    "correctAnswer": 2,
    "explanation": "Monitorar surtos de doenças transmissíveis em escolas e creches é atribuição da vigilância epidemiológica, não da sanitária.",
    "commentary": "Qualidade da água (A): ação de vigilância sanitária/ambiental (VIGIAGUA).\n\nFiscalização de medicamentos, alimentos e cosméticos (B) e inspeção de serviços de saúde (D): atribuições típicas da vigilância sanitária.",
    "reference": "Lei 8.080/1990 (art. 6º) / Ministério da Saúde — Guia de Vigilância em Saúde",
    "tags": [
      "saúde coletiva",
      "vigilância sanitária",
      "vigilância epidemiológica"
    ]
  },
  {
    "id": "habm2026-76",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Entre as atribuições da Vigilância Epidemiológica no SUS, qual das alternativas abaixo está correta?",
    "options": [
      "(A) Fiscalização de estabelecimentos de saúde, como clínicas e hospitais.",
      "(B) Inspeção de medicamentos e cosméticos antes da comercialização.",
      "(C) Coleta, análise e interpretação sistemática de dados sobre saúde, com a finalidade de planejar, executar e avaliar medidas de saúde pública.",
      "(D) Controle de riscos ambientais relacionados à poluição do ar e da água."
    ],
    "correctAnswer": 2,
    "explanation": "A vigilância epidemiológica coleta, analisa e interpreta sistematicamente dados sobre doenças e agravos, para planejar, executar e avaliar medidas de saúde pública (informação para ação).",
    "commentary": "Fiscalização de estabelecimentos (A) e inspeção de medicamentos e cosméticos (B): vigilância sanitária.\n\nControle de riscos ambientais (D): vigilância ambiental.",
    "reference": "Lei 8.080/1990 / Ministério da Saúde — Guia de Vigilância em Saúde (2024)",
    "tags": [
      "saúde coletiva",
      "vigilância epidemiológica",
      "SUS"
    ]
  },
  {
    "id": "habm2026-77",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Um homem de 55 anos, hipertenso controlado, comparece à consulta anual de rotina em posto de saúde. Apesar de estar assintomático e com todos os exames dentro da normalidade, ele já realizou diversos check-ups em clínicas privadas, incluindo tomografias, ressonâncias magnéticas e marcadores tumorais sem indicação formal. Refere ansiedade diante da possibilidade de “descobrir doenças ocultas” e relata uso de polivitamínicos prescritos em consultas rápidas de caráter preventivo. O médico da ESF, ao avaliá-lo, discute sobre a necessidade de racionalizar intervenções médicas, explicando que nem todo exame traz benefícios e que algumas condutas podem causar danos desnecessários, como radiação, achados falso-positivos e sobretratamento. Esse cenário exemplifica a aplicação de qual conceito da Medicina Preventiva?",
    "options": [
      "(A) Diagnóstico precoce de doenças silenciosas (prevenção secundária).",
      "(B) Ações de promoção da saúde voltadas a grupos de risco (prevenção primária).",
      "(C) Evitar excesso de intervenções médicas desnecessárias, prevenindo iatrogenias (prevenção quaternária).",
      "(D) Recuperação funcional de pacientes com doenças crônicas estabelecidas (prevenção terciária)."
    ],
    "correctAnswer": 2,
    "explanation": "Prevenção quaternária é identificar pessoas em risco de excesso de intervenção médica (exames e tratamentos sem indicação) e protegê-las de danos — radiação, falsos positivos, sobrediagnóstico e sobretratamento.",
    "commentary": "Prevenção secundária (A): rastreamento com indicação e diagnóstico precoce.\n\nPrevenção primária (B): promoção e proteção específica antes da doença.\n\nPrevenção terciária (D): reabilitação e redução de sequelas.",
    "reference": "Jamoulle — Prevenção quaternária / SBMFC",
    "tags": [
      "saúde coletiva",
      "prevenção quaternária",
      "níveis de prevenção",
      "sobrediagnóstico"
    ]
  },
  {
    "id": "habm2026-78",
    "topography": "15",
    "topic": "Imunização",
    "module": "Saúde Coletiva",
    "text": "Gestante de 28 anos, 24 semanas, comparece à consulta de pré-natal. Refere ter recebido todas as vacinas da infância, incluindo hepatite B. Não lembra de reforço de dT nos últimos anos. Não recebeu nenhuma vacina durante a gestação atual. De acordo com as recomendações do PNI, quais vacinas devem ser aplicadas neste momento?",
    "options": [
      "(A) Influenza e dTpa (tríplice bacteriana acelular do adulto), independentemente do histórico vacinal prévio.",
      "(B) Influenza, dTpa e hepatite B obrigatoriamente, pois a gestante sempre deve receber reforço desta última.",
      "(C) Apenas dTpa, pois a gestante já recebeu todas as demais vacinas anteriormente.",
      "(D) Influenza, dTpa e tríplice viral, pois gestantes são grupo de risco para sarampo."
    ],
    "correctAnswer": 0,
    "explanation": "Toda gestante deve receber dTpa a cada gestação (a partir de 20 semanas), independentemente de vacinas anteriores, para proteger o recém-nascido contra coqueluche, e influenza em qualquer idade gestacional na campanha. Com hepatite B completa, não precisa de reforço; vacinas de vírus vivo (tríplice viral) são contraindicadas na gestação.",
    "commentary": "Hepatite B obrigatória (B): com esquema completo documentado não há reforço.\n\nApenas dTpa (C): a influenza também é indicada.\n\nTríplice viral (D): vacina de vírus vivo atenuado, contraindicada na gestação.",
    "reference": "Ministério da Saúde — Calendário Nacional de Vacinação da Gestante / FEBRASGO",
    "tags": [
      "obstetrícia",
      "vacinação na gestação",
      "dTpa",
      "influenza"
    ]
  },
  {
    "id": "habm2026-79",
    "topography": "10",
    "topic": "HIV/AIDS",
    "module": "Saúde Coletiva",
    "text": "Mulher, 24 anos de idade, tatuadora, comparece em um serviço de atendimento especializado em um ambulatório de doenças crônicas transmissíveis com a informação de um acidente ocupacional há três horas do atendimento. Relata que equivocadamente perfurou com instrumental do procedimento e o cliente que estava sendo tatuado se declarou uma pessoa que vive com o vírus da imunodeficiência humana (PVHIV) e está mostra indetectabilidade da carga viral. Além disso, a tatuadora relata que faz uso recreativo de cocaína e que possui vida sexual ativa sem proteção de preservativo com parceiro ocasional, sendo a última exposição há cerca de 46 horas antes do atendimento. Diante das informações, assinale a alternativa correta:",
    "options": [
      "(A) Há indicação para realização de profilaxia pré-exposição devido uso de cocaína e também o acidente ocupacional",
      "(B) Há indicação para realização de profilaxia pré-exposição devido a exposição sexual",
      "(C) Não há indicação formal para realização de profilaxia pós-exposição devido acidente ocupacional, contudo, há indicação desta profilaxia devido exposição sexual",
      "(D) Não há indicação para realizar profilaxia pré-exposição por ter passado 42h da última exposição sexual e sim pelo uso de cocaína."
    ],
    "correctAnswer": 2,
    "explanation": "Acidente ocupacional com fonte PVHIV em tratamento e carga viral indetectável: a banca seguiu o entendimento de que o risco é desprezível e não há indicação formal de PEP por esse evento. Já a relação sexual desprotegida com parceiro de status desconhecido há 46 horas está dentro da janela de 72 horas: há indicação de PEP por essa exposição. Depois do curso de PEP, a paciente é candidata a PrEP (uso de drogas e sexo sem preservativo).",
    "commentary": "PrEP pelo uso de cocaína e pelo acidente (A): diante de exposição recente, a medida é PEP (pós-exposição), não PrEP.\n\nPrEP pela exposição sexual (B): mesma confusão entre pré e pós-exposição.\n\nSem PEP por ter passado 42 horas (D): o prazo da PEP é de até 72 horas.\n\nObservação: o PCDT de PEP aplica o conceito indetectável = intransmissível sobretudo às exposições sexuais; em acidente percutâneo com fonte indetectável muitos serviços ainda oferecem PEP. Como a PEP já está indicada pela exposição sexual, a conduta prática é a mesma.",
    "reference": "Ministério da Saúde — PCDT para Profilaxia Pós-Exposição ao HIV, IST e Hepatites Virais (2021)",
    "tags": [
      "infectologia",
      "profilaxia pós-exposição",
      "HIV",
      "acidente ocupacional"
    ]
  },
  {
    "id": "habm2026-80",
    "topography": "15",
    "topic": "Imunização",
    "module": "Saúde Coletiva",
    "text": "Homem de 68 anos, portador de diabetes mellitus e DPOC, comparece à UBS para revisão de seu esquema vacinal. Relata já ter recebido duas doses de Coronavac contra COVID-19 em 2021, mas não realizou doses subsequentes. Nunca recebeu vacina pneumocócica e desconhece histórico de vacinação contra influenza nos últimos anos. Segundo recomendações atuais do PNI e sociedades médicas, quais vacinas devem ser priorizadas para este paciente?",
    "options": [
      "(A) Apenas atualização da vacina contra COVID-19.",
      "(B) Vacina pneumocócica (conjugada e polissacarídica, conforme esquema sequencial), influenza anual e reforço da vacina COVID-19.",
      "(C) Apenas influenza anual e tétano/difteria (dT).",
      "(D) Reinício do calendário vacinal infantil adaptado para adultos."
    ],
    "correctAnswer": 1,
    "explanation": "Idoso de 68 anos com diabetes e DPOC: priorizar vacina pneumocócica (esquema sequencial conjugada seguida de polissacarídica 23-valente), influenza anual e reforço da vacina contra COVID-19 (idosos devem receber doses periódicas).",
    "commentary": "Apenas COVID-19 (A): deixa de fora influenza e pneumococo, importantes em DPOC e diabetes.\n\nApenas influenza e dT (C): falta a pneumocócica e o reforço da COVID-19 (a dT também deve ser atualizada, mas não basta).\n\nReiniciar o calendário infantil (D): sem indicação.",
    "reference": "Ministério da Saúde — Calendário Nacional de Vacinação do Adulto e Idoso / SBIm — Calendário do Idoso (2025)",
    "tags": [
      "saúde coletiva",
      "vacinação do idoso",
      "pneumocócica",
      "DPOC"
    ]
  }
];
