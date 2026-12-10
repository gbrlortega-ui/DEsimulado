import { Question } from '../types';

// INTO 2026 (RJ) — residência médica (acesso direto). 50 questões, 5 alternativas.
// Gabarito conferido no gabarito do AjudaMédico; explicações com texto próprio.
export const INTO_2026_QUESTIONS: Question[] = [
  {
    "id": "into2026-1",
    "topography": "2.2",
    "topic": "Síndrome coronariana aguda",
    "module": "Clínica Médica",
    "text": "Mulher, 71 anos, procurou a emergência por dor torácica opressiva desencadeada ao subir escadas, com início há 90 minutos e alívio parcial em repouso. Antecedentes: hipertensão arterial, DRC estágio 3, dislipidemia e ex-tabagista. ECG da admissão reproduzido a seguir.\n\nAssinale a alternativa com a conduta mais adequada.",
    "options": [
      "Cateterismo precoce.",
      "Aas, clopidogrel + morfina e cateterismo para estratificação em um segundo momento, antes da alta.",
      "Aas, clopidogrel e angiotomografia de coronária ambulatorialmente.",
      "Aas, clopidogrel, heparina e cateterismo na mesma internação, antes da alta.",
      "Aas, clopidogrel e angiotomografia de coronária na mesma internação."
    ],
    "correctAnswer": 0,
    "explanation": "Angina de esforço recente em idosa com múltiplos fatores de risco. O ECG mostra ondas T bifásicas (positivas-negativas) em V2–V3, sem supradesnivelamento de ST nem ondas Q: padrão de Wellens tipo A, que indica suboclusão crítica proximal da artéria descendente anterior, com alto risco de infarto anterior extenso. A conduta é cateterismo precoce; testes provocativos de isquemia estão contraindicados.",
    "commentary": "Morfina e cateterismo antes da alta (B): adiar a estratificação invasiva é inadequado diante do padrão de Wellens; a morfina não é rotina e pode mascarar sintomas.\n\nAngiotomografia ambulatorial (C): conduta para dor torácica de baixo risco; aqui o risco é alto.\n\nCateterismo na mesma internação, antes da alta (D): o ECG de alto risco exige estratégia invasiva precoce, e não apenas 'antes da alta'.\n\nAngiotomografia na internação (E): não substitui a coronariografia quando há indicação de revascularização provável, e a DRC 3 aumenta o risco do contraste duplicado.",
    "reference": "Diretrizes da SBC sobre Angina Instável e IAM sem Supradesnível de ST (2021); ESC Guidelines for ACS (2023)",
    "tags": [
      "síndrome de Wellens",
      "síndrome coronariana aguda",
      "eletrocardiograma",
      "cardiologia"
    ],
    "tip": "T bifásica/profundamente negativa em V2–V3 sem dor = Wellens: cateterismo precoce, sem teste de esforço.",
    "image": "/images/into2026-1.webp"
  },
  {
    "id": "into2026-2",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "Homem, 68 anos, portador de cardiomiopatia isquêmica com ICFEr (FEVE 25%), chega ao pronto-socorro com dispneia em repouso, oligúria e piora do edema em membros inferiores. Ao exame: PA 85 x 55 mmHg, FC 118 bpm, FR 28 irpm, saturação 89% em O₂ nasal 2 L/min, turgência jugular aumentada, crepitações bibasais, extremidades frias e tempo de enchimento capilar prolongado.\n\nConsiderando o perfil hemodinâmico do paciente como tipo C, qual conduta terapêutica inicial é mais adequada?",
    "options": [
      "Iniciar ieca ou bra e um antagonista de aldosterona em doses baixas e observar por 48h antes de outras intervenções.",
      "Administrar betabloqueador em dose plena e iniciar vasodilatadores de ação prolongada para melhorar o débito.",
      "Iniciar diurético de alça intravenoso para reduzir a congestão e um inotrópico, como dobutamina, para melhorar a perfusão, monitorando de perto a resposta hemodinâmica.",
      "Restringir líquidos e sódio e apenas acompanhar a pressão arterial nas primeiras 24h antes de introduzir terapias medicamentosas.",
      "Iniciar nitroprussiato/nitroglicerina em doses altas para rápida redução da pós-carga, apesar da hipotensão, sem suporte inotrópico."
    ],
    "correctAnswer": 2,
    "explanation": "ICFEr descompensada com congestão (turgência jugular, estertores, edema) e baixa perfusão (extremidades frias, enchimento capilar lento, oligúria, hipotensão): perfil hemodinâmico C, 'frio e úmido'. A conduta é aliviar a congestão com diurético de alça IV e melhorar o débito com inotrópico (dobutamina ou levosimendana), com monitorização próxima; se hipotensão grave persistir, associa-se vasopressor (noradrenalina).",
    "commentary": "IECA/BRA e antagonista de aldosterona e observar (A): pioram a hipotensão e a função renal no paciente em baixo débito; são terapias crônicas.\n\nBetabloqueador em dose plena e vasodilatador (B): betabloqueador é contraindicado em baixo débito agudo e vasodilatadores agravam a hipotensão.\n\nSó restrição hídrica e observação (D): o paciente está em choque cardiogênico iminente; não se pode adiar o tratamento.\n\nNitroprussiato em doses altas sem inotrópico (E): com PA 85 x 55 mmHg, vasodilatadores puros são contraindicados.",
    "reference": "Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda – SBC (2018, atualização 2021)",
    "tags": [
      "insuficiência cardíaca descompensada",
      "perfil hemodinâmico",
      "dobutamina",
      "cardiologia"
    ],
    "tip": "Frio e úmido (C) = diurético + inotrópico."
  },
  {
    "id": "into2026-3",
    "topography": "8",
    "topic": "Cetoacidose diabética",
    "module": "Clínica Médica",
    "text": "Mulher, 62 anos, diabética tipo 2 há 10 anos, interrompeu as medicações há 6 semanas. Referia usar NPH 2x/dia, metformina e gliclazida. Chega ao pronto-socorro com poliúria, polidipsia, náuseas e perda ponderal de 6% em 1 mês. Ao exame: mucosas secas, PA 100 x 65 mmHg, FC 104 bpm. Glicemia capilar = 460 mg/dL; cetonúria: traços.\n\nQual medicação antidiabética deve ser evitada nesse contexto clínico?",
    "options": [
      "Liraglutida.",
      "Alogliptina.",
      "Acarbose.",
      "Insulina.",
      "Dapagliflozina."
    ],
    "correctAnswer": 4,
    "explanation": "Diabética com glicemia de 460 mg/dL, poliúria, polidipsia, perda de peso e desidratação (mucosas secas, PA limítrofe, taquicardia): estado hiperglicêmico com depleção volêmica e catabolismo, que exige insulinização. A dapagliflozina (iSGLT2) deve ser evitada: aumenta a diurese osmótica e a depleção de volume, pode piorar a função renal e predispõe à cetoacidose (inclusive euglicêmica) em contexto de insulinopenia e desidratação.",
    "commentary": "Liraglutida (A): agonista de GLP-1, não é a melhor escolha na descompensação aguda (náuseas, efeito lento), mas não tem o risco específico de depleção volêmica e cetoacidose do iSGLT2.\n\nAlogliptina (B): inibidor de DPP-4, de baixa potência porém seguro.\n\nAcarbose (C): pouco eficaz nessa situação, mas sem risco relevante.\n\nInsulina (D): é justamente o tratamento indicado na hiperglicemia grave sintomática com catabolismo.",
    "reference": "Sociedade Brasileira de Diabetes – Diretriz 2024; ADA Standards of Care in Diabetes (2025)",
    "tags": [
      "inibidores de SGLT2",
      "hiperglicemia grave",
      "cetoacidose euglicêmica",
      "endocrinologia"
    ],
    "tip": "Desidratado e catabólico: insulina; suspender iSGLT2."
  },
  {
    "id": "into2026-4",
    "topography": "2.2",
    "topic": "Endocardite infecciosa",
    "module": "Clínica Médica",
    "text": "Mulher, 69 anos, é admitida na Emergência por febre há 8 dias e piora da dispneia há 2 dias, sem outros sintomas. Portadora de prótese valvar mitral mecânica implantada há 6 anos; encontrava-se em classe funcional NYHA I antes da piora recente. Exame cardíaco com bulhas normofonéticas e clique metálico de prótese; demais achados sem novidades, exceto temperatura axilar de 38,2 °C. ECG, radiografia de tórax e ecocardiograma transtorácico sem alterações.\n\nConsiderando a principal hipótese diagnóstica, qual exame de imagem deve ser solicitado?",
    "options": [
      "Tomografia computadoriza de tórax.",
      "Tomografia computadoriza de abdômen.",
      "Ecocardiograma transesofágico.",
      "Ressonância magnética cardíaca.",
      "Cintilografia miocárdica."
    ],
    "correctAnswer": 2,
    "explanation": "Febre há mais de uma semana em portadora de prótese valvar mecânica: endocardite infecciosa de prótese até prova em contrário (critério de Duke menor: febre e cardiopatia predisponente). O ecocardiograma transtorácico tem baixa sensibilidade em próteses (sombra acústica); o transesofágico é obrigatório, com sensibilidade > 90% para vegetações, abscessos e deiscência. Devem-se coletar hemoculturas antes do antibiótico. PET-CT é alternativa complementar em próteses.",
    "commentary": "TC de tórax (A) e TC de abdome (B): podem buscar embolização ou focos, mas não avaliam a prótese; a TC cardíaca é complementar, não substitui o ETE.\n\nRessonância cardíaca (D): pouco útil para vegetações em prótese mecânica (artefato metálico).\n\nCintilografia miocárdica (E): avalia isquemia, não infecção valvar.",
    "reference": "ESC Guidelines for the management of endocarditis (2023); Diretriz Brasileira de Valvopatias – SBC (2020)",
    "tags": [
      "endocardite infecciosa",
      "prótese valvar",
      "ecocardiograma transesofágico",
      "cardiologia"
    ],
    "tip": "Prótese + febre: ETE mesmo com ETT normal."
  },
  {
    "id": "into2026-5",
    "topography": "9",
    "topic": "Leucemias",
    "module": "Clínica Médica",
    "text": "Homem, 81 anos, sofreu queda em casa e fraturou o colo do fêmur esquerdo há 3 dias, estando internado para correção cirúrgica. AP: HAS em uso de losartana. Exame físico: dor à mobilização do membro inferior E e equimose em face lateral da coxa; pequenos linfonodos cervicais e axilares (0,5-1 cm), móveis e indolores. Exames laboratoriais pré-operatórios: Hb = 12,9 g/dL; Ht = 39%; plaquetas = 262.000/mm³; leucócitos = 58.700/mm³ (contagem diferencial = 2.900 neutrófilos/mm³; 55.000 linfócitos/mm³; 450 eosinófilos/mm³; 350 monócitos/mm³); DHL = 310 U/L (VN 120-246); ácido úrico = 5,1 mg/dL; PCR = 1,1 mg/dL; Cr = 1,0 mg/dL; Ureia = 41 mg/dL.\n\nAssinale a alternativa correta:",
    "options": [
      "Trata-se de leucocitose reacional ao estresse metabólico da fratura; sem necessidade de abordagem adicional. prosseguir com a cirurgia como programado.",
      "Linfocitose reacional típica do idoso sob inflamação aguda; mediada por citocinas e autolimitada após a correção do fator desencadeante.",
      "O diagnóstico mais provável é de doença linfoproliferativa crônica (ex.: llc). a investigação pode ser feita na rotina, dado que o paciente estava assintomático, e não há contraindicação para prosseguir com a cirurgia proposta.",
      "Em idosos com fratura, leucocitose sugere infecção; coletar culturas, iniciar antibiótico empírico e adiar a cirurgia até normalização clínica e laboratorial.",
      "Hiperleucocitose com risco iminente de leucostase; indicar leucoaférese e quimioterapia citorredutora de urgência, adiando indefinidamente a cirurgia."
    ],
    "correctAnswer": 2,
    "explanation": "Idoso assintomático com leucocitose de 58.700/mm³ às custas de linfócitos maduros (55.000/mm³), linfonodos pequenos, sem anemia ou plaquetopenia significativas: o diagnóstico mais provável é leucemia linfocítica crônica (Rai 0–I/Binet A), confirmada por imunofenotipagem do sangue periférico (CD5, CD19, CD23). Na LLC, a leucostase é excepcional mesmo com linfocitoses muito maiores. Não há contraindicação à cirurgia, e a investigação pode ser feita depois, ambulatorialmente.",
    "commentary": "Leucocitose reacional ao estresse (A): a reação ao estresse eleva neutrófilos, não linfócitos para 55.000/mm³; exige investigação.\n\nLinfocitose reacional autolimitada (B): linfocitose reacional raramente passa de 10–15 mil/mm³ e ocorre em infecções virais, não em fraturas.\n\nInfecção e adiar a cirurgia (D): os neutrófilos estão normais e o PCR é baixo; adiar a correção de fratura de colo do fêmur aumenta a mortalidade.\n\nLeucostase e leucoaférese (E): leucostase ocorre em leucemias agudas (blastos grandes, sobretudo mieloides) com leucócitos > 100 mil; não na LLC com essa contagem.",
    "reference": "Hallek et al. – iwCLL guidelines for diagnosis and treatment of CLL (Blood, 2018); ABHH",
    "tags": [
      "leucemia linfocítica crônica",
      "linfocitose",
      "hematologia"
    ],
    "tip": "Idoso + linfocitose madura assintomática = LLC (imunofenotipagem)."
  },
  {
    "id": "into2026-6",
    "topography": "3.2",
    "topic": "Encefalopatia hepática",
    "module": "Clínica Médica",
    "text": "Homem, 45 anos, etilista ativo, com cirrose hepática Child-Pugh C12 e ascite, é trazido ao pronto-socorro por sonolência e desorientação há 48 horas. Há antecedente de episódio semelhante há dois meses, na ocasião precipitado por constipação. Nega sangramento digestivo, febre ou uso de benzodiazepínicos. Exame: asterixis presente, sonolento porém desperta ao chamado, sem rigidez de nuca. Eletrólitos e hemograma sem alterações significativas; TC de crânio sem alterações agudas.\n\nQual das seguintes alternativas está correta?",
    "options": [
      "Testes psicométricos e eletroencefalograma não são usados rotineiramente para estabelecer a etiologia da encefalopatia hepática; o diagnóstico é clínico, após excluir causas alternativas.",
      "Pela sonolência com resposta a estímulos verbais, o quadro deve ser classificado como encefalopatia hepática grau 4.",
      "Paracentese diagnóstica não está indicada, pois o procedimento aumenta o risco de translocação bacteriana.",
      "Há forte correlação entre gravidade clínica da encefalopatia e níveis de amônia, especialmente quando superiores a 10 μmol/l.",
      "Após resolução do episódio, não se recomenda profilaxia secundária com lactulose."
    ],
    "correctAnswer": 0,
    "explanation": "Cirrótico com rebaixamento do sensório, asterixis e evento semelhante prévio desencadeado por constipação: encefalopatia hepática grau II–III (sonolento, desperta ao chamado). O diagnóstico é clínico, por exclusão de outras causas (TC normal, eletrólitos normais); testes psicométricos e EEG servem para encefalopatia mínima/encoberta ou pesquisa, não para a forma manifesta. Deve-se buscar o fator precipitante (infecção, inclusive PBE, sangramento, distúrbio hidroeletrolítico, constipação, drogas).",
    "commentary": "Grau 4 (B): grau 4 é coma, sem resposta a estímulos; quem desperta ao chamado está em grau II–III (West Haven).\n\nParacentese contraindicada (C): ao contrário, todo cirrótico com ascite internado deve fazer paracentese diagnóstica para excluir PBE, causa frequente de encefalopatia.\n\nCorrelação forte com amônia (D): a amônia sérica correlaciona-se mal com a gravidade; amônia normal (< 50 µmol/L) ajuda a questionar o diagnóstico, mas não estadia.\n\nSem profilaxia secundária (E): após o primeiro episódio de encefalopatia manifesta, recomenda-se lactulose contínua; após recorrência, associar rifaximina.",
    "reference": "AASLD/EASL – Hepatic Encephalopathy in Chronic Liver Disease Practice Guideline (2014); EASL (2022)",
    "tags": [
      "encefalopatia hepática",
      "cirrose hepática",
      "critérios de West Haven",
      "hepatologia"
    ],
    "tip": "EH: diagnóstico clínico; amônia não estadia; profilaxia secundária com lactulose."
  },
  {
    "id": "into2026-7",
    "topography": "10",
    "topic": "Dengue",
    "module": "Clínica Médica",
    "text": "Homem, 34 anos, previamente hígido, residente em Salvador (BA), há 5 dias com febre alta contínua, cefaleia intensa, mialgia e artralgias. Hoje iniciou dispneia leve. Exame: PA 100 x 62 mmHg, FC 96 bpm, FR 28 irpm, SpO₂ 93% em ar ambiente, 38,7 °C. Hemograma: Hb = 15,1 g/dL, Ht = 46%, leucócitos = 3.900/mm³, plaquetas = 72.000/mm³. Ultrassom pulmonar: linhas B difusas bilaterais sem consolidação.\n\nA conduta mais adequada é:",
    "options": [
      "Alta com orientações de hidratação e hemograma diário.",
      "Alta com hemograma diário e prescrição de doxiciclina.",
      "Internação para monitoramento da contagem de plaquetas e observação clínica.",
      "Internação para tratamento com doxiciclina e observação clínica.",
      "Alta com prescrição de ácido acetilsalicílico para controle da dor, por provável dengue, e retorno ambulatorial."
    ],
    "correctAnswer": 2,
    "explanation": "Febre alta há 5 dias com cefaleia, mialgia e artralgia em área endêmica, com plaquetopenia, leucopenia e hematócrito no limite superior (46%): dengue. A dispneia, a queda da saturação (93%) e as linhas B difusas no ultrassom indicam extravasamento plasmático (acúmulo de líquido), sinal de alarme que coloca o paciente no grupo C, com indicação de internação para hidratação venosa e monitorização clínica e laboratorial (hematócrito e plaquetas).",
    "commentary": "Alta com hidratação (A) e alta com AAS (E): há sinal de alarme, que impõe internação; AAS e AINE são contraindicados na dengue pelo risco hemorrágico.\n\nAlta com doxiciclina (B) e internação com doxiciclina (D): a doxiciclina trataria leptospirose ou riquetsioses, mas o quadro (artralgia, leucopenia, plaquetopenia, extravasamento) é típico de dengue, sem icterícia, insuficiência renal ou dor em panturrilha.",
    "reference": "Ministério da Saúde – Dengue: diagnóstico e manejo clínico, adulto e criança (6ª ed., 2024)",
    "tags": [
      "dengue",
      "sinais de alarme",
      "extravasamento plasmático",
      "infectologia"
    ],
    "tip": "Dengue com sinal de alarme (desconforto respiratório, derrame) = grupo C: internar."
  },
  {
    "id": "into2026-8",
    "topography": "10",
    "module": "Clínica Médica",
    "text": "Preencha corretamente as lacunas com os nomes dos fármacos associados às seguintes descrições: __________ 1: Antibiótico macrolídeo de meia-vida longa, com alta penetração intracelular, que se liga à subunidade 50S do ribossomo e é usado em pneumonias atípicas e uretrite por Chlamydia trachomatis. __________ 2: Cefalosporina de 3ª geração com boa penetração no LCR e eliminação predominantemente biliar, indicada em meningite bacteriana e gonorreia.\n\nAs lacunas são corretamente preenchidas, respectivamente, por:",
    "options": [
      "Claritromicina, cefazolina.",
      "Eritromicina, meropenem.",
      "Doxiciclina, cefepima.",
      "Roxitromicina, piperacilina.",
      "Azitromicina, ceftriaxona."
    ],
    "correctAnswer": 4,
    "explanation": "1: macrolídeo de meia-vida longa, com grande penetração intracelular, que se liga à subunidade 50S, usado em pneumonia atípica e uretrite por clamídia em dose única de 1 g: azitromicina. 2: cefalosporina de 3ª geração, de eliminação predominantemente biliar (dispensa ajuste renal), com boa penetração no LCR, usada em meningite bacteriana e gonorreia (500 mg–1 g IM): ceftriaxona.",
    "commentary": "Claritromicina, cefazolina (A): a claritromicina tem meia-vida menor; cefazolina é de 1ª geração, não atravessa a barreira hematoencefálica.\n\nEritromicina, meropenem (B): a eritromicina tem meia-vida curta; meropenem é carbapenêmico.\n\nDoxiciclina, cefepima (C): doxiciclina é tetraciclina (subunidade 30S); cefepima é de 4ª geração e de eliminação renal.\n\nRoxitromicina, piperacilina (D): piperacilina é penicilina antipseudomonas, não cefalosporina.",
    "reference": "Goodman & Gilman – As Bases Farmacológicas da Terapêutica (13ª ed.); Ministério da Saúde – PCDT IST (2022)",
    "tags": [
      "antibióticos",
      "macrolídeos",
      "cefalosporinas",
      "farmacologia"
    ],
    "tip": "Ceftriaxona: eliminação biliar, sem ajuste renal, boa no LCR."
  },
  {
    "id": "into2026-9",
    "topography": "1.1",
    "topic": "AVC",
    "module": "Clínica Médica",
    "text": "Mulher, 52 anos, é levada ao pronto-socorro por cefaleia em trovoada de início súbito (menos de 1 minuto) há 45 minutos, acompanhada de breve síncope. Ao exame: PA 185 x 105 mmHg, Glasgow 15, rigidez de nuca; sem déficits focais. TC de crânio: hemorragia subaracnoidea. Angio-TC: aneurisma de artéria comunicante anterior. Prescritas: analgesia (dipirona/morfina), controle pressórico com nicardipina EV, nimodipina VO, e fenitoína. A neurocirurgia informa disponibilidade de sala para clipagem em 1-2 horas.\n\nQual medida realizada reduz especificamente a chance de isquemia cerebral tardia?",
    "options": [
      "Nitroprussiato de sódio.",
      "Nimodipina.",
      "Clipagem do aneurisma antes de 12 horas.",
      "Fenitoína.",
      "Atorvastatina em alta dose nas primeiras 24 horas."
    ],
    "correctAnswer": 1,
    "explanation": "A isquemia cerebral tardia (associada ao vasoespasmo) ocorre entre o 3º e o 14º dia após a HSA aneurismática. A única medida comprovada para reduzir isquemia tardia e melhorar o desfecho é a nimodipina oral 60 mg a cada 4 horas por 21 dias. A oclusão precoce do aneurisma (clipagem ou embolização) previne o ressangramento, mas não o vasoespasmo.",
    "commentary": "Nitroprussiato (A): é anti-hipertensivo; pode aumentar a pressão intracraniana e não previne isquemia.\n\nClipagem antes de 12 horas (C): reduz o ressangramento, não a isquemia tardia.\n\nFenitoína (D): anticonvulsivante; o uso profilático está associado a pior desfecho cognitivo e não previne isquemia.\n\nEstatina em alta dose (E): estudos (STASH) não mostraram benefício na isquemia tardia.",
    "reference": "AHA/ASA – Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage (2023)",
    "tags": [
      "hemorragia subaracnoidea",
      "nimodipina",
      "vasoespasmo",
      "neurologia"
    ],
    "tip": "HSA: nimodipina 21 dias contra isquemia tardia; tratar o aneurisma contra ressangramento."
  },
  {
    "id": "into2026-10",
    "topography": "12",
    "topic": "Delirium",
    "module": "Clínica Médica",
    "text": "Mulher, 79 anos, frágil e hipertensa, internada por pielonefrite. No 2º dia, evolui com agitação, desorientação e inversão do ciclo sono–vigília. Exame: estado geral regular, confusa, desidratada +/4+, PA 152x 70 mmHg, FC 96 bpm, FR 20 irpm, SatO₂ 95% em O₂ a 2 L/min. Ausculta com roncos difusos. Sem uso de álcool ou benzodiazepínicos.\n\nQual é o tratamento medicamentoso mais adequado para a alteração comportamental?",
    "options": [
      "Diazepam.",
      "Clorpromazina.",
      "Clonazepam.",
      "Haloperidol.",
      "Risperidona."
    ],
    "correctAnswer": 3,
    "explanation": "Idosa frágil, internada com infecção, com início agudo de agitação, desorientação e inversão do ciclo sono-vigília: delirium hiperativo. A base do tratamento é corrigir a causa (infecção, desidratação) e medidas não farmacológicas (orientação, sono, óculos, família). Antipsicóticos em dose baixa são reservados para agitação com risco ao paciente ou à equipe; o haloperidol é o mais estudado e usado (0,25–0,5 mg).",
    "commentary": "Diazepam (A) e clonazepam (C): benzodiazepínicos pioram e prolongam o delirium em idosos; só são indicados em abstinência alcoólica ou de benzodiazepínicos.\n\nClorpromazina (B): antipsicótico de baixa potência, com efeito anticolinérgico e hipotensor importante, que pode piorar o delirium.\n\nRisperidona (E): antipsicótico atípico, alternativa possível, mas o gabarito considera o haloperidol a escolha clássica; a risperidona não está disponível por via parenteral de ação rápida.",
    "reference": "NICE – Delirium: prevention, diagnosis and management (2023); American Geriatrics Society",
    "tags": [
      "delirium",
      "haloperidol",
      "geriatria"
    ],
    "tip": "Delirium em idoso: tratar a causa; se agitação perigosa, haloperidol em dose baixa; evitar benzodiazepínicos."
  },
  {
    "id": "into2026-11",
    "topography": "16",
    "topic": "Nutrição cirúrgica",
    "module": "Clínica Médica",
    "text": "Em relação à terapia nutricional no paciente crítico, assinale a alternativa correta:",
    "options": [
      "Em pacientes previamente bem nutridos, quando a nutrição enteral não é possível, a nutrição parenteral pode ser adiada por cerca de 5-8 dias; já nos gravemente desnutridos, considerar np mais precoce.",
      "Estudos mostram que a nutrição enteral precoce é superior ao início tardio (> 48 horas) sendo, portanto, recomendada para todos pacientes críticos incapazes de se alimentar por via oral.",
      "A estratégia de hipocaloria permissiva não deve ser utilizada na fase aguda da doença crítica em hipótese alguma.",
      "É obrigatório monitorar resíduo gástrico rotineiramente antes mesmo da primeira infusão; volumes > 200 ml impõem suspensão imediata da dieta enteral.",
      "A suplementação de glutamina intravenosa de rotina é recomendada para todos os pacientes críticos em ne ou np por reduzir mortalidade."
    ],
    "correctAnswer": 0,
    "explanation": "Nas diretrizes de terapia nutricional no doente crítico (ASPEN/SCCM), em pacientes previamente bem nutridos e com baixo risco nutricional, a nutrição parenteral pode ser adiada até 5–7 dias (ou 7–8) se a enteral não for possível; nos gravemente desnutridos ou de alto risco (NUTRIC/NRS elevados), considera-se NP precoce. A ESPEN propõe NP entre o 3º e o 7º dia, com conceitos semelhantes.",
    "commentary": "NE precoce para todos (B): é recomendada em 24–48 h para quem não come, mas não para todos: há contraindicações (choque não controlado, isquemia intestinal, obstrução).\n\nHipocaloria permissiva nunca (C): nas diretrizes atuais, oferecer menos calorias na fase aguda é aceito e até recomendado.\n\nResíduo gástrico obrigatório e > 200 mL suspende (D): monitorar resíduo de rotina não é mais recomendado; volumes até 500 mL sem outros sinais de intolerância não justificam suspensão.\n\nGlutamina IV de rotina (E): não é recomendada; pode aumentar mortalidade em choque e falência de múltiplos órgãos (REDOXS).",
    "reference": "ASPEN/SCCM – Guidelines for Nutrition Support in the Adult Critically Ill Patient (2016, atualização 2022); ESPEN (2023)",
    "tags": [
      "terapia nutricional",
      "paciente crítico",
      "nutrição parenteral",
      "terapia intensiva"
    ],
    "tip": "Bem nutrido sem via enteral: NP pode esperar ~7 dias; desnutrido grave: NP precoce."
  },
  {
    "id": "into2026-12",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Paciente vítima de colisão auto x ônibus é trazido pelos bombeiros à sala de trauma com colar cervical. À monitorização: frequência cardíaca de 140 bpm, pressão arterial de 80 x 40 mmHg, frequência respiratória de 36 ipm, saturação de oxigênio (com máscara de O₂) de 84%. Apresenta instabilidade pélvica, equimose na parede abdominal na projeção do cinto de segurança e fratura exposta de tornozelo esquerdo sem sangramento ativo.\n\nQual a primeira conduta a ser tomada?",
    "options": [
      "Intubação orotraqueal.",
      "Tipagem sanguínea.",
      "Drenagem torácica.",
      "Realização de ultrassom fast na sala de trauma.",
      "Tomografia computadorizada de corpo inteiro com contraste."
    ],
    "correctAnswer": 0,
    "explanation": "No ATLS, o atendimento segue o XABCDE. O paciente está chocado, mas a prioridade imediata (A e B) é garantir via aérea e oxigenação: está taquipneico (FR 36), com SatO₂ de 84% mesmo com máscara, em choque grave e com múltiplas lesões. A intubação orotraqueal com proteção cervical é a primeira medida, seguida de controle de hemorragia (amarração pélvica), acessos, hemocomponentes e FAST. Não há sinais claros de pneumotórax hipertensivo que justifiquem descompressão imediata.",
    "commentary": "Tipagem sanguínea (B): faz parte do C, colhida durante a obtenção dos acessos, após garantir via aérea.\n\nDrenagem torácica (C): não há diagnóstico de pneumotórax ou hemotórax descrito.\n\nFAST (D): é adjunto do C, feito após estabelecer via aérea.\n\nTC de corpo inteiro (E): contraindicada no paciente instável.",
    "reference": "ATLS – Advanced Trauma Life Support (10ª ed.)",
    "tags": [
      "atendimento inicial ao politraumatizado",
      "ATLS",
      "via aérea definitiva",
      "cirurgia do trauma"
    ],
    "tip": "ATLS: via aérea vem antes da circulação, mesmo no choque."
  },
  {
    "id": "into2026-13",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Homem, 63 anos, IMC 32. No 2º dia de pós-operatório de colecistectomia videolaparoscópica eletiva por colelitíase. Refere dor leve em hipocôndrio direito e febre baixa. Exame: T axilar 37,8 °C, sem taquicardia, eupneico e anictérico. Feridas em bom aspecto. Abdome discretamente distendido, RHA presentes, sem defesa/irritação peritoneal e sem dor à palpação superficial. Registros de enfermagem mostram temperatura axilar oscilando entre 36,6-37,9 °C, com três medidas > 37 °C. Profilaxia antibiótica feita na indução e suspensa no D1.\n\nQual a conduta mais adequada?",
    "options": [
      "Sintomáticos (antipirético e analgésico).",
      "Exames laboratoriais para investigar infecção.",
      "Iniciar antibioticoterapia.",
      "Exame de imagem para investigar complicação.",
      "Drenagem percutânea sub-hepática guiada por imagem e antibiótico de amplo espectro."
    ],
    "correctAnswer": 0,
    "explanation": "No 2º dia de pós-operatório de colecistectomia laparoscópica, o paciente está bem, com febre baixa oscilante, sem taquicardia, sem peritonite e com feridas limpas. Febre nas primeiras 48–72 horas geralmente decorre da resposta inflamatória ao trauma cirúrgico (atelectasia é causa frequentemente citada, embora controversa) e não exige investigação extensa. Conduta: sintomáticos, estímulo à deambulação e fisioterapia respiratória, com reavaliação.",
    "commentary": "Exames laboratoriais (B), antibioticoterapia (C) e imagem (D): em febre baixa precoce com paciente estável e exame benigno, a investigação de rotina tem baixo rendimento e o antibiótico empírico não está indicado.\n\nDrenagem percutânea e antibiótico (E): não há coleção diagnosticada nem sinais de sepse.",
    "reference": "Sabiston – Tratado de Cirurgia (21ª ed.), cap. Complicações cirúrgicas",
    "tags": [
      "febre pós-operatória",
      "colecistectomia videolaparoscópica",
      "complicações pós-operatórias",
      "cirurgia geral"
    ],
    "tip": "Febre baixa nas primeiras 48 h com paciente bem: sintomáticos e observação."
  },
  {
    "id": "into2026-14",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Assinale a alternativa que apresenta corretamente como evitar a dor crônica no pós-operatório de herniorrafia inguinal.",
    "options": [
      "Identificação dos nervos cutâneos lateral da coxa, femoral e ramo femoral do nervo femoral nas inguinotomias.",
      "Localização e dissecção cuidadosa dos nervos em toda sua extensão.",
      "A fixação da tela na porção distal deve ser feita no ligamento reflexo de colles ou no ligamento inguinal, sem tocar no osso do púbis.",
      "Neurectomia profilática de rotina.",
      "Se algum nervo for tracionado de maneira intensa, deve ser seccionado e ligado com fio de sutura inabsorvível e somente o coto proximal deve ser sepultado dentro da musculatura adjacente."
    ],
    "correctAnswer": 2,
    "explanation": "A dor inguinal crônica pós-herniorrafia é complicação importante (10–12%). Na técnica de Lichtenstein, recomenda-se identificar e preservar os nervos ilioinguinal, ílio-hipogástrico e ramo genital do genitofemoral, evitando dissecção excessiva, e fixar a tela medialmente sobre a bainha do reto/aponeurose no tubérculo púbico, sem transfixar o periósteo do púbis (fixação no osso é causa de dor crônica, por periostite).",
    "commentary": "Nervos cutâneo lateral da coxa e femoral (A): esses nervos são relevantes na via laparoscópica ('triângulo da dor'), não na inguinotomia, cujos nervos são ilioinguinal, ílio-hipogástrico e genitofemoral.\n\nDissecção em toda extensão (B): a dissecção extensa dos nervos aumenta o risco de lesão; recomenda-se identificar sem 'esqueletizar'.\n\nNeurectomia profilática de rotina (D): não é recomendada; reservada a nervos lesados ou em risco.\n\nSepultar só o coto proximal com fio inabsorvível (E): diante de nervo lesado, faz-se neurectomia com ligadura do coto proximal e sepultamento na musculatura, mas o fio inabsorvível e a regra geral descrita não refletem as recomendações (HerniaSurge).",
    "reference": "HerniaSurge Group – International guidelines for groin hernia management (Hernia, 2018)",
    "tags": [
      "hérnia inguinal",
      "dor crônica pós-operatória",
      "técnica de Lichtenstein",
      "cirurgia geral"
    ],
    "tip": "Lichtenstein: preservar nervos e não fixar a tela no periósteo do púbis."
  },
  {
    "id": "into2026-15",
    "topography": "3.3",
    "topic": "Colangite aguda",
    "module": "Cirurgia",
    "text": "Homem, 55 anos, comparece no pronto-socorro com quadro de dor abdominal, vômitos, icterícia, febre, colúria e oligúria com início há 3 dias. Portador de hipertensão arterial sistêmica e hipertrigliceridemia e em uso de omelsartana e rosuvastatina. Apresenta antecedente de prostatectomia radical robótica há 2 anos. Ao exame físico, apresentou temperatura 38,2 °C, ictérico ++/4+, FC de 110 ipm, PA de 130 x 75 mmHg, Sat. O₂ de 94% em ar ambiente. Exames laboratoriais: Hb = 13,5 g/dL; Plaquetas = 160.000/mm³; Leucograma = 15.500/mm³; Bilirrubina total = 6,0 mg/dL; Bilirrubina direta = 4,5 mg/dL; TGO/AST = 120 U/L; TGP/ALT = 110 U/L; GGT = 350 U/L; K⁺ = 3,0 mEq/L; Cr = 2,2 mg/dL; Ur = 80 mg/dL. A ultrassonografia abdominal demonstrou vesícula biliar normodistendida, com paredes espessadas e cálculos até 10 mm, sem líquido perivesicular, presença de dilatação de vias biliares intra e extra-hepáticas, com hepatocolédoco de 10 mm associado a cálculos de até 8 mm em seu interior.\n\nQual o diagnóstico e o grau pelos critérios de Tóquio?",
    "options": [
      "Colangite aguda leve (grau I).",
      "Colangite aguda moderada (grau II).",
      "Colangite aguda grave (grau III).",
      "Ausência de colangite aguda.",
      "Nenhuma das anteriores."
    ],
    "correctAnswer": 2,
    "explanation": "Febre, icterícia e dor abdominal (tríade de Charcot) com leucocitose, colestase e coledocolitíase com dilatação de vias biliares: colangite aguda. Pelos critérios de Tóquio (TG18), é grave (grau III) quando há disfunção de qualquer órgão: cardiovascular (vasopressor), neurológica, respiratória (PaO₂/FiO₂ < 300), renal (oligúria ou creatinina > 2,0 mg/dL), hepática (INR > 1,5) ou hematológica (plaquetas < 100 mil). Aqui há oligúria e creatinina de 2,2 mg/dL: grau III, que exige suporte, antibiótico e drenagem biliar urgente (CPRE).",
    "commentary": "Leve (A): grau I não tem critérios de moderado nem disfunção orgânica.\n\nModerada (B): grau II tem leucocitose > 12 mil, febre ≥ 39 °C, idade ≥ 75 anos, bilirrubina ≥ 5 mg/dL ou hipoalbuminemia, sem disfunção orgânica; a disfunção renal eleva para grau III.\n\nSem colangite (D) e nenhuma (E): os critérios diagnósticos estão claramente presentes (inflamação sistêmica, colestase e imagem).",
    "reference": "Tokyo Guidelines 2018 (TG18) – Diagnostic criteria and severity grading of acute cholangitis",
    "tags": [
      "colangite aguda",
      "critérios de Tóquio",
      "coledocolitíase",
      "cirurgia geral"
    ],
    "tip": "Colangite + qualquer disfunção orgânica (Cr > 2) = grau III."
  },
  {
    "id": "into2026-16",
    "topography": "6.2",
    "topic": "Lesões do manguito rotador",
    "module": "Cirurgia",
    "text": "A tendinite dos rotadores é a principal causa de dor no ombro e caracteriza-se, ao exame físico, por:",
    "options": [
      "Aumento de volume da região deltoidea.",
      "Atrofia da musculatura bicipital.",
      "Edema na articulação do ombro.",
      "Luxação da cabeça umeral.",
      "Dor à flexão do ombro contra resistência e à abdução ativa."
    ],
    "correctAnswer": 4,
    "explanation": "A síndrome do impacto/tendinite do manguito rotador (principalmente supraespinal) causa dor no ombro à elevação e abdução ativa (arco doloroso entre 60° e 120°) e à flexão/elevação contra resistência. Testes de Neer, Hawkins e Jobe são positivos. Não há deformidade, atrofia grosseira ou luxação.",
    "commentary": "Aumento de volume deltoideo (A) e edema articular (C): não são achados típicos da tendinite; sugeririam artrite, bursite volumosa ou outras causas.\n\nAtrofia bicipital (B): não ocorre; na ruptura do cabo longo do bíceps há deformidade ('sinal de Popeye'), não atrofia.\n\nLuxação umeral (D): é evento traumático com deformidade e perda de função, diferente da tendinopatia.",
    "reference": "Hebert – Ortopedia e Traumatologia: princípios e prática (5ª ed.)",
    "tags": [
      "síndrome do impacto",
      "manguito rotador",
      "dor no ombro",
      "ortopedia"
    ],
    "tip": "Manguito: arco doloroso + Neer/Hawkins/Jobe."
  },
  {
    "id": "into2026-17",
    "topography": "3.1",
    "topic": "DRGE",
    "module": "Cirurgia",
    "text": "Em relação à Doença do Refluxo Gastroesofágico (DRGE), assinale a alternativa correta.",
    "options": [
      "A manometria auxilia no diagnóstico da DRGE através da medida da pressão de repouso do esfíncter inferior do esôfago.",
      "O tratamento cirúrgico da doença do refluxo deve ser realizado em pacientes que apresentam hérnias hiatais mesmo sem a presença de esofagite erosiva.",
      "Os consensos atuais da doença do refluxo gastroesofágico (Lyon e Lyon 2.0) utilizam além dos critérios pH-métricos, a presença de alterações endoscópicas específicas para definição da doença.",
      "Os pacientes com sintomas atípicos da doença do refluxo, apresentam melhores respostas ao tratamento cirúrgico que ao clínico, devido ao refluxo não ácido que está muito presente nas queixas atípicas.",
      "Uma vez desenvolvido o esôfago de Barrett, a conduta resolutiva mais indicada é a cirurgia antirrefluxo."
    ],
    "correctAnswer": 2,
    "explanation": "O Consenso de Lyon (2018) e o Lyon 2.0 (2023) definem DRGE conclusiva com base em evidências objetivas: achados endoscópicos (esofagite LA graus B — no Lyon 2.0 — C ou D, esôfago de Barrett longo, estenose péptica) e/ou pHmetria com tempo de exposição ácida > 6%. Métricas adjuvantes incluem número de episódios de refluxo e impedância basal noturna.",
    "commentary": "Manometria diagnóstica (A): a manometria não diagnostica DRGE; serve para posicionar o cateter da pHmetria e avaliar motilidade antes da cirurgia.\n\nCirurgia em toda hérnia hiatal (B): hérnia hiatal sem DRGE comprovada/sintomática não indica fundoplicatura (exceto hérnias paraesofágicas volumosas).\n\nSintomas atípicos respondem melhor à cirurgia (D): ao contrário, sintomas atípicos (tosse, rouquidão) respondem pior à cirurgia que os típicos.\n\nCirurgia como solução do Barrett (E): a cirurgia antirrefluxo controla o refluxo, mas não reverte o Barrett nem elimina o risco de adenocarcinoma; o seguimento endoscópico continua.",
    "reference": "Gyawali et al. – Updates to the modern diagnosis of GERD: Lyon Consensus 2.0 (Gut, 2024)",
    "tags": [
      "doença do refluxo gastroesofágico",
      "consenso de Lyon",
      "pHmetria",
      "cirurgia do aparelho digestivo"
    ],
    "tip": "Lyon: DRGE = esofagite B/C/D, Barrett, estenose ou exposição ácida > 6%."
  },
  {
    "id": "into2026-18",
    "topography": "3.4",
    "topic": "Pancreatite aguda",
    "module": "Cirurgia",
    "text": "A tomografia computadorizada de abdome de um paciente em seguimento de pancreatite, realizada 5 semanas após o evento, evidenciou uma área circunscrita bem definida, arredondada, contendo líquido e restos pancreáticos necróticos localizado no corpo do pâncreas.\n\nEsse achado é compatível com:",
    "options": [
      "Pseudocisto pancreático.",
      "Neoplasia mucinosa intraductal.",
      "Pancreatite aguda.",
      "Necrose pancreática delimitada.",
      "Adenocarcinoma."
    ],
    "correctAnswer": 3,
    "explanation": "Pela classificação de Atlanta revisada (2012), coleções após pancreatite com mais de 4 semanas de evolução, bem encapsuladas, que contêm restos necróticos sólidos, são necrose delimitada (walled-off necrosis, WON). O pseudocisto também surge após 4 semanas, mas contém apenas líquido, sem necrose, e decorre de pancreatite intersticial edematosa.",
    "commentary": "Pseudocisto (A): coleção encapsulada exclusivamente líquida; a presença de restos necróticos o exclui.\n\nNeoplasia mucinosa intraductal (B): lesão cística comunicante com ductos, não coleção pós-pancreatite.\n\nPancreatite aguda (C): é a doença de base, não a descrição da coleção tardia.\n\nAdenocarcinoma (E): massa sólida hipoatenuante, não coleção com necrose após pancreatite.",
    "reference": "Banks et al. – Classification of acute pancreatitis 2012: revision of the Atlanta classification (Gut, 2013)",
    "tags": [
      "pancreatite aguda",
      "necrose pancreática delimitada",
      "classificação de Atlanta",
      "cirurgia geral"
    ],
    "tip": "> 4 semanas: só líquido = pseudocisto; com necrose = WON."
  },
  {
    "id": "into2026-19",
    "topography": "7.1",
    "topic": "Aneurisma de aorta abdominal",
    "module": "Cirurgia",
    "text": "Homem, 65 anos, foi submetido à correção aberta de aneurisma roto da aorta abdominal infrarrenal com instabilidade hemodinâmica. Houve necessidade de clampeamento temporário de aorta supracelíaca e ligadura do óstio da artéria mesentérica inferior; com sucesso técnico. No pós-operatório, necessitou do uso de fármacos vasoativos para manutenção da pressão arterial, em redução progressiva. No 2º pós-operatório houve redução progressiva da ventilação mecânica até a extubação, porém com quadro de distensão abdominal, associada ao desconforto à palpação abdominal, sem sinais de irritação peritoneal e redução de ruídos hidroaéreos. Os exames laboratoriais revelaram Hb = 9,6 g/dL; leucócitos = 13.400, sendo 80% de neutrófilos; gasometria arterial: pH = 7,32, creatinina = 1,7.\n\nDiante do quadro, qual a conduta recomendada?",
    "options": [
      "Verificar o posicionamento e a funcionalidade da sonda nasogástrica, uma vez que provavelmente trata-se de um íleo em pós-operatório de intervenção abdominal de grande porte, por não haver acidose significativa.",
      "Realizar tomografia computadorizada com contraste, pela possibilidade de isquemia intestinal.",
      "Realizar ultrassonografia de abdômen e pelve, pela possibilidade de abdômen agudo ou colecistite alitiásica.",
      "Solicitar retosigmoidoscopia, pela possibilidade de colite isquêmica.",
      "Proceder à troca da sonda nasogástrica e programar laparotomia em 18 a 24 horas."
    ],
    "correctAnswer": 3,
    "explanation": "Após correção aberta de aneurisma roto, com instabilidade, ligadura da artéria mesentérica inferior e clampeamento supracelíaco, o paciente evolui com distensão, dor abdominal, leucocitose, acidose discreta e insuficiência renal: suspeita de colite isquêmica (cólon sigmoide), complicação de 1–2% (até 10% nos rotos). O exame de escolha é a retossigmoidoscopia (ou colonoscopia) à beira do leito, que avalia a mucosa; necrose transmural indica laparotomia com colectomia.",
    "commentary": "Íleo pós-operatório (A): diagnóstico de exclusão; a ausência de acidose grave não afasta isquemia, e o contexto é de alto risco.\n\nTC com contraste (B): pouco específica para isquemia colônica precoce e o paciente tem disfunção renal.\n\nUltrassonografia (C): não avalia isquemia de cólon; colecistite alitiásica é menos provável que colite isquêmica nesse contexto.\n\nTrocar a sonda e programar laparotomia (E): laparotomia sem diagnóstico, em 18–24 horas, é conduta arbitrária.",
    "reference": "SVS – Society for Vascular Surgery Practice Guidelines on the care of patients with an abdominal aortic aneurysm (2018)",
    "tags": [
      "aneurisma de aorta abdominal",
      "colite isquêmica",
      "complicações pós-operatórias",
      "cirurgia vascular"
    ],
    "tip": "Após cirurgia de aorta + diarreia/distensão: retossigmoidoscopia para colite isquêmica."
  },
  {
    "id": "into2026-20",
    "topography": "3.1",
    "topic": "Hemorragia digestiva alta",
    "module": "Clínica Médica",
    "text": "Homem, 32 anos, é admitido em UTI, após controle endoscópico de hemorragia digestiva alta secundária a varizes esofágicas provenientes de cirrose alcoólica. Paciente Child B, apresenta-se em estabilização hemodinâmica progressiva e os exames a seguir: Hb = 6,0 g/dL, plaquetas = 65.000/mm³ e INR = 2,5, creatinina = 2,0 mg/dL.\n\nA melhor prescrição nesse caso, dentre as opções abaixo, é:",
    "options": [
      "Transfusão de 2 concentrados de hemácias e de plasma, ácido tranexâmico, ciprofloxacina.",
      "Transfusão de 2 concentrados de hemácias, terlipressina, ceftriaxone.",
      "Transfusão de 2 concentrados de hemácias, de plasma e de plaquetas, octreotide, norfloxacina.",
      "Transfusão de 3 concentrados plasmas frescos, octreotide, ciprofloxacina, vitamina K.",
      "Transfusão de 2 concentrados de hemácias, de plasma e de plaquetas, terlipressina, vitamina K."
    ],
    "correctAnswer": 1,
    "explanation": "Hemorragia digestiva alta varicosa em cirrótico, já com controle endoscópico: (1) transfusão restritiva de hemácias, com alvo de Hb entre 7 e 8 g/dL (Hb 6 indica transfusão); (2) vasoconstritor esplâncnico (terlipressina, octreotide ou somatostatina) por 2–5 dias; (3) antibioticoprofilaxia — ceftriaxona 1 g/dia por até 7 dias, preferida em cirrose avançada ou na prevalência de resistência a quinolonas. Não se corrigem INR e plaquetas com plasma/plaquetas de rotina (não refletem o risco de sangramento no cirrótico e o plasma aumenta a pressão portal).",
    "commentary": "Plasma, ácido tranexâmico e ciprofloxacina (A): plasma não é recomendado para corrigir INR; o tranexâmico não tem benefício em HDA (HALT-IT) e aumenta trombose; falta o vasoconstritor.\n\nPlasma, plaquetas, octreotide e norfloxacina (C): plasma e plaquetas de rotina não são indicados; norfloxacino oral é menos eficaz que ceftriaxona na cirrose avançada.\n\nSó plasma, octreotide, ciprofloxacina e vitamina K (D): não corrige a anemia grave (Hb 6) e o plasma não é indicado.\n\nPlasma, plaquetas, terlipressina e vitamina K (E): falta o antibiótico, que reduz mortalidade, e inclui hemocomponentes sem indicação.",
    "reference": "Baveno VII – Renewing consensus in portal hypertension (J Hepatol, 2022); AASLD (2024)",
    "tags": [
      "hemorragia digestiva alta varicosa",
      "cirrose hepática",
      "terlipressina",
      "gastroenterologia"
    ],
    "tip": "HDA varicosa: hemácias com alvo Hb 7–8 + terlipressina + ceftriaxona + EDA."
  },
  {
    "id": "into2026-21",
    "topography": "11",
    "topic": "Aleitamento materno",
    "module": "Pediatria",
    "text": "O aleitamento materno é a melhor opção para a alimentação de lactentes, mas em situações em que ela não é possível, as fórmulas lácteas são alternativas para garantir o aporte nutricional adequado.\n\nConsiderando as recomendações do Ministério da Saúde do Brasil sobre as fórmulas lácteas para lactentes, qual das seguintes afirmações está correta?",
    "options": [
      "As fórmulas infantis à base de leite de vaca integral são as mais indicadas para lactentes com menos de 6 meses de idade, por serem mais próximas da composição do leite materno.",
      "As fórmulas infantis à base de soja são indicadas para todos os lactentes que não podem ser amamentados, sendo a primeira escolha na impossibilidade do aleitamento materno.",
      "As fórmulas infantis devem ser preparadas com água fervida e devem ser oferecidas ao lactente em temperatura ambiente, evitando o aquecimento excessivo.",
      "A adição de açúcar, mel ou outros adoçantes às fórmulas infantis é recomendada para melhorar a aceitação e o sabor, especialmente nos primeiros meses de vida.",
      "O uso de mamadeiras e bicos artificiais deve ser incentivado desde o nascimento, para facilitar a transição para a alimentação com fórmulas lácteas."
    ],
    "correctAnswer": 2,
    "explanation": "Na impossibilidade do aleitamento materno, o Ministério da Saúde recomenda fórmula infantil adequada à idade, preparada com água potável fervida (e resfriada até ~70 °C para a diluição, depois esfriada), na diluição correta, oferecida em temperatura próxima à ambiente/morna, testando no punho, e nunca aquecida em micro-ondas (aquecimento irregular). Idealmente oferecida em copo ou xícara.",
    "commentary": "Leite de vaca integral antes dos 6 meses (A): é contraindicado antes de 1 ano; fórmulas infantis são modificadas justamente para se aproximar do leite materno.\n\nFórmula de soja como primeira escolha (B): indicada apenas em situações específicas (galactosemia, famílias veganas, alergia à proteína do leite em > 6 meses); não é primeira escolha.\n\nAdicionar açúcar ou mel (D): açúcar é contraindicado antes de 2 anos e mel antes de 1 ano (risco de botulismo).\n\nIncentivar mamadeira e bicos (E): mamadeiras e chupetas interferem na amamentação e aumentam risco de infecções e alterações orofaciais; o MS desaconselha.",
    "reference": "Ministério da Saúde – Guia Alimentar para Crianças Brasileiras Menores de 2 Anos (2019); SBP – Manual de Alimentação (2018)",
    "tags": [
      "fórmulas infantis",
      "aleitamento materno",
      "alimentação do lactente",
      "pediatria"
    ],
    "tip": "Sem aleitamento: fórmula infantil, água fervida, sem açúcar/mel, preferir copinho."
  },
  {
    "id": "into2026-22",
    "topography": "11",
    "module": "Pediatria",
    "text": "Thales, 13 anos, comparece ao consultório pediátrico com queixa de que demora para pegar no sono, sente incômodo nas pernas, que piora ao deitar-se à noite e melhora com massagem ou quando se movimenta. Não apresenta outras queixas ou comorbidades.\n\nQual é o exame complementar mais indicado nesse caso?",
    "options": [
      "Saturação de transferrina.",
      "Dosagem de ferritina.",
      "Dosagem de ferro sérico.",
      "Hemograma completo.",
      "Receptor solúvel de transferrina."
    ],
    "correctAnswer": 1,
    "explanation": "Desconforto nas pernas com urgência de movimentá-las, que piora em repouso e à noite e melhora com movimento ou massagem: síndrome das pernas inquietas (doença de Willis-Ekbom). A deficiência de ferro no sistema nervoso central é o principal fator associado, e o exame indicado é a ferritina sérica: suplementa-se ferro quando a ferritina < 50 ng/mL (alguns usam < 75).",
    "commentary": "Saturação de transferrina (A) e ferro sérico (C): variam muito e refletem pior os estoques; a ferritina é o marcador de referência nas diretrizes.\n\nHemograma (D): a síndrome pode ocorrer com deficiência de ferro sem anemia; o hemograma normal não afasta o diagnóstico.\n\nReceptor solúvel de transferrina (E): útil em situações de inflamação, mas não é o exame inicial recomendado.",
    "reference": "International Restless Legs Syndrome Study Group – Iron treatment guideline (Sleep Med, 2018); AASM (2024)",
    "tags": [
      "síndrome das pernas inquietas",
      "ferritina",
      "distúrbios do sono",
      "neurologia pediátrica"
    ],
    "tip": "Pernas inquietas: dosar ferritina; tratar se < 50–75 ng/mL."
  },
  {
    "id": "into2026-23",
    "topography": "4.1",
    "topic": "Lesão renal aguda",
    "module": "Pediatria",
    "text": "Dálton, 4 anos, há 5 dias voltou de uma viagem a uma fazenda com diarreia líquida. Evoluiu com redução do volume urinário, dor abdominal difusa e algum edema ocular. Hoje apresentou sangue em uma das evacuações e \"manchas avermelhadas\" não pruriginosas em nádegas e membros inferiores. No momento, apresenta-se em regular estado geral, prostrado e subfebril (temperatura: 37 °C). Pressão arterial 125 x 80 mmHg, FC 110 bpm, FR 24 ipm. Presença de petéquias e equimoses em membros inferiores e edema nas pernas e pés. Abdome doloroso à palpação difusa, sem massas palpáveis.\n\nEm relação à investigação laboratorial, espera-se encontrar:",
    "options": [
      "Testes de coagulação alterados.",
      "Coprocultura positiva para Entamoeba histolytica.",
      "Presença de esquizócitos em sangue periférico.",
      "ASLO positiva.",
      "Nenhuma das anteriores."
    ],
    "correctAnswer": 2,
    "explanation": "Criança com diarreia após contato rural (provável E. coli produtora de toxina Shiga, O157:H7), seguida de oligúria, edema, hipertensão, palidez/prostração e petéquias: síndrome hemolítico-urêmica (anemia hemolítica microangiopática, plaquetopenia e lesão renal aguda). No esfregaço de sangue periférico esperam-se esquizócitos (hemácias fragmentadas), com Coombs negativo, DHL alta e haptoglobina baixa.",
    "commentary": "Coagulação alterada (A): na SHU, TP e TTPa costumam ser normais, o que a diferencia da CIVD.\n\nEntamoeba histolytica (B): amebíase causa disenteria, mas não SHU; o agente típico é a E. coli O157:H7 (às vezes Shigella).\n\nASLO positiva (D): sugeriria glomerulonefrite pós-estreptocócica, que não cursa com plaquetopenia e hemólise.\n\nNenhuma das anteriores (E): os esquizócitos são esperados.",
    "reference": "Nelson – Tratado de Pediatria (21ª ed.), cap. Síndrome hemolítico-urêmica; SBP",
    "tags": [
      "síndrome hemolítico-urêmica",
      "lesão renal aguda",
      "nefrologia pediátrica"
    ],
    "tip": "Diarreia sanguinolenta + anemia + plaquetopenia + LRA = SHU (esquizócitos)."
  },
  {
    "id": "into2026-24",
    "topography": "11",
    "topic": "Calendário vacinal",
    "module": "Pediatria",
    "text": "Augusto, 15 meses de idade, é levado à unidade básica de saúde para uma consulta de rotina e o pediatra indica a realização das vacinas preconizadas para essa idade.\n\nDe acordo com o Programa Nacional de Imunizações, qual vacina deve receber, considerando-se que recebeu todas as vacinas recomendadas até os 12 meses de idade?",
    "options": [
      "Reforço de antipneumocócica 10-valente.",
      "Reforço de antimeningocócica C.",
      "Reforço de antipoliomielite inativada.",
      "Reforço de anti-hemófilos B.",
      "Reforço de febre amarela."
    ],
    "correctAnswer": 2,
    "explanation": "No calendário do PNI, aos 15 meses a criança recebe: DTP (1º reforço), poliomielite (reforço — desde 2024 com a VIP, substituindo a VOP), hepatite A e tetraviral (ou varicela). Os reforços da pneumocócica 10-valente e da meningocócica C são aos 12 meses, e a febre amarela tem dose aos 9 meses e reforço aos 4 anos.",
    "commentary": "Pneumocócica 10-valente (A) e meningocócica C (B): reforços aplicados aos 12 meses.\n\nHaemophilus influenzae b (D): no PNI o esquema é a pentavalente aos 2, 4 e 6 meses; o reforço aos 15 meses é a DTP, sem Hib.\n\nFebre amarela (E): reforço aos 4 anos.",
    "reference": "Ministério da Saúde – Calendário Nacional de Vacinação (2024/2025)",
    "tags": [
      "calendário vacinal",
      "PNI",
      "imunizações",
      "pediatria"
    ],
    "tip": "15 meses: DTP + VIP + hepatite A + tetraviral."
  },
  {
    "id": "into2026-25",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Pediatria",
    "text": "Aioros, 7 anos, vem acompanhado por sua avó que se revela preocupada. O paciente reside com a avó, o avô e seu irmão mais velho, de 20 anos, que foi diagnosticado com tuberculose há cerca de 3 semanas. O irmão está realizando tratamento. após diagnóstico, mas a avó gostaria de saber o que fazer com seu neto menor. Ao exame, paciente encontra-se assintomático, sem perda de peso e cartão vacinal completo com presença de cicatriz de BCG em seu braço.\n\nA melhor conduta nesse caso é:",
    "options": [
      "Solicitar radiografia de tórax e realizar prova tuberculínica.",
      "Solicitar BAAR e aguardar resultado para início de tratamento.",
      "Realizar tomografia de tórax e manter criança afastada de suas atividades.",
      "Iniciar tratamento para tuberculose com rifampicina e isoniazida.",
      "Observar, sem necessidade de tratamento, tendo em vista que está assintomático."
    ],
    "correctAnswer": 0,
    "explanation": "Criança assintomática, contato domiciliar de adulto com tuberculose pulmonar: deve-se excluir TB ativa e investigar infecção latente. Em crianças, a avaliação inicial é radiografia de tórax e prova tuberculínica (ou IGRA). Se RX normal e PT ≥ 5 mm (independentemente do BCG, nas recomendações atuais), trata-se ILTB (preferência por rifampicina por 4 meses ou 3HP); se PT negativa, repete-se em 8 semanas.",
    "commentary": "BAAR (B): crianças pequenas assintomáticas raramente produzem escarro e são paucibacilares; não é o primeiro passo.\n\nTC e afastamento (C): a TC não é exame inicial e a criança assintomática (contato) não transmite.\n\nIniciar RH (D): tratamento de TB ativa sem diagnóstico; antes, é preciso investigar.\n\nApenas observar (E): contatos devem ser sempre avaliados, sobretudo crianças, pelo alto risco de adoecimento grave.",
    "reference": "Ministério da Saúde – Manual de Recomendações para o Controle da Tuberculose no Brasil (2ª ed., 2019) e Protocolo de vigilância da ILTB (2022)",
    "tags": [
      "tuberculose",
      "infecção latente por tuberculose",
      "avaliação de contatos",
      "pediatria"
    ],
    "tip": "Contato de TB: RX + PT; RX normal e PT ≥ 5 mm = tratar ILTB."
  },
  {
    "id": "into2026-26",
    "topography": "14",
    "topic": "Emergências pediátricas",
    "module": "Pediatria",
    "text": "Elisa, 3 anos de idade, deu entrada no PS infantil com quadro de tosse e febre há um dia. Há 6 horas, a menor começou a apresentar tosse ladrante, cansaço, rouquidão, estridor, e a febre chegou a 40 °C. Ao exame físico de entrada, apresentou-se em mau estado geral, toxemiada, taquidispneica, cianótica, taquicárdica e febril, com os seguintes sinais vitais: FC = 185, FR = 54, SatO2 = 78% (em ar ambiente), temperatura = 40,1 °C e PA = 98 mmHg x 56 mmHg. A paciente recebeu uma inalação com adrenalina e dose de dexametasona IM, sem que houvesse resposta clínica.\n\nNo tocante ao caso relatado, assinale a alternativa que apresenta a conduta mais indicada.",
    "options": [
      "Proceder à intubação orotraqueal sob sequência rápida de intubação (de preferência pelo médico mais capacitado) e iniciar antibiótico.",
      "Repetir inalação com adrenalina e iniciar antibiótico.",
      "Repetir inalação com adrenalina com dose maior e usar b2 agonista associado a corticoide inalatório.",
      "Prescrever adrenalina intramuscular, anti-histamínico e corticoide sistêmico.",
      "Proceder à intubação orotraqueal sob sequência rápida de intubação (de preferência pelo médico mais capacitado) e administrar corticoide sistêmico."
    ],
    "correctAnswer": 0,
    "explanation": "Criança com quadro inicial de crupe que evolui rapidamente com toxemia, febre alta (40 °C), estridor, insuficiência respiratória grave (SatO₂ 78%) e sem resposta a adrenalina inalatória e dexametasona: traqueíte bacteriana (crupe bacteriano, geralmente S. aureus). Há secreção purulenta e membranas obstruindo a traqueia; a conduta é garantir via aérea (intubação pelo profissional mais experiente, com tubo menor) e antibiótico IV (ex.: ceftriaxona + oxacilina/vancomicina).",
    "commentary": "Repetir adrenalina e antibiótico (B): não houve resposta, e a hipoxemia grave exige via aérea definitiva.\n\nAdrenalina em dose maior com β2 e corticoide inalatório (C): ignora a etiologia bacteriana e a falência respiratória.\n\nAdrenalina IM e anti-histamínico (D): tratamento de anafilaxia, sem urticária, angioedema ou exposição alérgica.\n\nIntubação com corticoide sistêmico (E): o corticoide já foi feito e não trata a infecção; falta o antibiótico.",
    "reference": "Nelson – Tratado de Pediatria (21ª ed.), cap. Obstrução inflamatória aguda das vias aéreas superiores; SBP",
    "tags": [
      "traqueíte bacteriana",
      "crupe",
      "obstrução de vias aéreas superiores",
      "emergência pediátrica"
    ],
    "tip": "'Crupe' tóxico, febre alta e sem resposta à adrenalina = traqueíte bacteriana: IOT + antibiótico."
  },
  {
    "id": "into2026-27",
    "topography": "11",
    "topic": "Síndrome do desconforto respiratório neonatal",
    "module": "Pediatria",
    "text": "Lucas, recém-nascido, 37 semanas de idade gestacional, parto cesáreo, sem indicação obstétrica. Apgar de 6 e 8 no primeiro e quinto minutos. Após os procedimentos de reanimação, com 10 minutos de vida, apresenta desconforto respiratório com batimento de asa nasal, tiragem intercostal e retração diafragmática. A saturação de oxigênio pré-ductal é de 90% com FC de 120 bpm e FR de 72 irpm.\n\nQual a conduta mais adequada?",
    "options": [
      "Iniciar oferta de oxigênio por via inalatória, via cateter.",
      "Administrar surfactante exógeno o mais precocemente possível.",
      "Indicar suporte respiratório com pressão contínua nas vias aéreas (CPAP).",
      "Colher hemograma e iniciar antibioticoterapia.",
      "Realizar VPP com balão e máscara com oxigênio a 40%."
    ],
    "correctAnswer": 2,
    "explanation": "RN a termo precoce (37 semanas), nascido de cesárea eletiva sem trabalho de parto, com desconforto respiratório precoce (taquipneia, tiragens, batimento de asa) e SatO₂ pré-ductal de 90% aos 10 minutos (alvo 85–95%): quadro compatível com taquipneia transitória do RN (atraso na reabsorção do líquido pulmonar). Com FC > 100 bpm e respiração espontânea, porém com desconforto, a conduta é CPAP em sala de parto/transporte, que ajuda a recrutar alvéolos e a eliminar o líquido.",
    "commentary": "Oxigênio por cateter (A): não trata o desconforto mecânico e a saturação está dentro do alvo para 10 minutos; CPAP é superior.\n\nSurfactante precoce (B): indicado na síndrome do desconforto respiratório do pré-termo, sobretudo < 30 semanas ou com necessidade crescente de O₂ em CPAP.\n\nHemograma e antibiótico (D): sem fatores de risco infeccioso (cesárea eletiva, sem bolsa rota ou febre materna) não há indicação imediata.\n\nVPP com 40% (E): VPP é indicada para apneia, respiração irregular ou FC < 100 bpm.",
    "reference": "Sociedade Brasileira de Pediatria – Reanimação do recém-nascido ≥ 34 semanas em sala de parto (2022)",
    "tags": [
      "taquipneia transitória do recém-nascido",
      "CPAP",
      "reanimação neonatal",
      "neonatologia"
    ],
    "tip": "RN com desconforto, FC > 100 e respirando: CPAP."
  },
  {
    "id": "into2026-28",
    "topography": "11",
    "topic": "Icterícia neonatal",
    "module": "Pediatria",
    "text": "Mãe tem tipagem sanguínea O Rh negativo com anticorpos anti-D 1/128. Recém-nascido com idade gestacional de 38 semanas, tipagem sanguínea A Rh positivo, com 18 horas de vida apresenta icterícia Zona V, hemoglobina de 8.5 mg/dL e bilirrubina indireta de 20 mg/dL.\n\nQual é a conduta mais apropriada?",
    "options": [
      "Iniciar a fototerapia com irradiância de 15 mcwatts/cm²/nm, repetir a bilirrubina em 6 horas e transfundir concentrado de hemácias A RH negativo.",
      "Iniciar a fototerapia com irradiância de 8 mcwatts/cm²/nm, repetir a bilirrubina em 6 horas e transfundir concentrado de hemácias A RH positivo.",
      "Iniciar a fototerapia com irradiância de 30 mcwatts/cm²/nm, repetir a bilirrubina em 3 horas e transfundir concentrado de hemácias A RH negativo.",
      "Iniciar a fototerapia com irradiância de 8 mcwatts/cm²/nm, repetir a bilirrubina em 3 horas e transfundir concentrado de hemácias A RH positivo.",
      "Nenhuma das respostas anteriores está adequada."
    ],
    "correctAnswer": 2,
    "explanation": "Doença hemolítica perinatal por incompatibilidade Rh grave: mãe O Rh negativo sensibilizada (anti-D 1:128), RN A Rh positivo com icterícia precoce intensa, anemia (Hb 8,5 g/dL) e bilirrubina indireta de 20 mg/dL com 18 horas de vida. A conduta imediata é fototerapia intensiva (irradiância ≥ 30 µW/cm²/nm), controle seriado frequente da bilirrubina (2–3 horas) e hemocomponente Rh negativo, preparando a exsanguineotransfusão, já indicada por esses níveis nas primeiras 24 horas. Ressalva: o sangue deve ser Rh negativo e compatível também com o plasma materno — como a mãe é O, o ideal é hemácia O Rh negativo; a alternativa oficial fala em 'A Rh negativo', ponto que torna a questão discutível.",
    "commentary": "Fototerapia de 15 µW e controle em 6 horas (A): irradiância convencional e intervalo longo para hemólise grave com bilirrubina em ascensão rápida.\n\n8 µW e hemácias Rh positivo (B): fototerapia de baixa potência e hemácias Rh positivo seriam destruídas pelo anti-D materno circulante.\n\n8 µW, controle em 3 horas e hemácias Rh positivo (D): mesmos erros de irradiância e de tipagem.\n\nNenhuma das anteriores (E): defensável por quem considera que o sangue deveria ser O Rh negativo (compatível com o anti-A materno) e que a exsanguineotransfusão já está indicada; a banca, porém, manteve a C.",
    "reference": "SBP – Icterícia no recém-nascido com idade gestacional ≥ 35 semanas (2021); AAP – Clinical Practice Guideline Revision: Hyperbilirubinemia (2022)",
    "tags": [
      "doença hemolítica perinatal",
      "isoimunização Rh",
      "fototerapia",
      "exsanguineotransfusão",
      "neonatologia"
    ],
    "tip": "Hemólise Rh: fototerapia intensiva (≥ 30 µW) + sangue Rh negativo; exsanguíneo se BI alta nas primeiras horas."
  },
  {
    "id": "into2026-29",
    "topography": "11",
    "module": "Pediatria",
    "text": "Amanda, 3 anos de idade, com quadro gripal em tratamento, evoluindo afebril e em bom estado geral, apresenta claudicação há 1 dia, evitando andar e poupando o membro inferior esquerdo quando anda. Ao exame físico, nota-se limitação da mobilização ativa e passiva do quadril esquerdo, sem outras alterações.\n\nCom base nessas informações, assinale o diagnóstico ortopédico mais provável.",
    "options": [
      "Doença de Legg-Calvé-Perthes.",
      "Pioartrite do quadril.",
      "Sinovite transitória do quadril.",
      "Epifisiólise do quadril.",
      "Piomiosite do psoas."
    ],
    "correctAnswer": 2,
    "explanation": "Pré-escolar (3–10 anos), após infecção de vias aéreas, com claudicação aguda e limitação dolorosa do quadril, afebril e em bom estado geral: sinovite transitória do quadril, causa mais comum de dor no quadril na infância. É autolimitada (dias a 2 semanas) e trata-se com repouso e anti-inflamatório. Critérios de Kocher (febre > 38,5 °C, incapacidade de apoiar o peso, VHS > 40, leucócitos > 12 mil) ajudam a afastar artrite séptica.",
    "commentary": "Legg-Calvé-Perthes (A): necrose avascular da cabeça femoral em 4–8 anos, com claudicação insidiosa e pouco dolorosa por semanas.\n\nPioartrite (B): febre, toxemia, recusa total de apoio e marcadores inflamatórios elevados.\n\nEpifisiólise (D): adolescentes obesos (10–16 anos), com rotação externa obrigatória à flexão (sinal de Drehmann).\n\nPiomiosite do psoas (E): febre, dor e flexão antálgica do quadril, com quadro infeccioso.",
    "reference": "Hebert – Ortopedia e Traumatologia (5ª ed.); SBP – Ortopedia pediátrica",
    "tags": [
      "sinovite transitória do quadril",
      "claudicação na infância",
      "ortopedia pediátrica",
      "pediatria"
    ],
    "tip": "Claudicação após IVAS, afebril, bom estado = sinovite transitória."
  },
  {
    "id": "into2026-30",
    "topography": "9",
    "topic": "Anemia falciforme",
    "module": "Pediatria",
    "text": "Patrícia, 12 anos de idade, admitida por dispneia progressiva, cansaço e astenia nos últimos 3 dias. Tem antecedente pessoal de doença hematológica (foi adotada e os pais não sabem referir exatamente o histórico prévio), com quadros anteriores de dor intensa, infecções respiratórias e edema de dedos das mãos. Apresenta, neste momento, os seguintes sinais vitais: PA 98 x 66 mmHg; FC 101 bpm, FR 18 irpm e temperatura de 37°C. Ao exame físico, encontra-se pálida, sem alterações à ausculta pulmonar, com presença de um sopro sistólico audível em todo o precórdio e exame abdominal inocente. Exames laboratoriais demonstram: Hb = 4,5 g/dLl; reticulócitos corrigidos de 0,1%; plaquetas = 180.000/mm³ e leucócitos totais = 8.000/mm³.\n\nDentre os seguintes, qual é o mais provável contribuidor para o quadro descrito?",
    "options": [
      "Sequestro esplênico.",
      "Hemólise intensa mediada por complemento.",
      "Infecção prévia por parvovirus B19.",
      "Mudança brusca de temperatura no inverno.",
      "Transfusão sanguínea."
    ],
    "correctAnswer": 2,
    "explanation": "Menina com provável doença falciforme (crises dolorosas, infecções, dactilite) que apresenta anemia grave (Hb 4,5 g/dL) com reticulocitopenia (0,1%) e sem esplenomegalia: crise aplástica transitória, causada pela infecção pelo parvovírus B19, que infecta precursores eritroides e interrompe a eritropoese por 7–10 dias. Em pacientes com hemólise crônica (hemácias de vida curta), isso leva a queda abrupta da hemoglobina. Tratamento: transfusão.",
    "commentary": "Sequestro esplênico (A): cursa com esplenomegalia aguda e reticulocitose; aos 12 anos a maioria dos falcêmicos já tem autoesplenectomia.\n\nHemólise mediada por complemento (B): elevaria os reticulócitos (resposta medular preservada).\n\nMudança de temperatura (D): o frio pode precipitar crise vaso-oclusiva, não aplasia eritroide.\n\nTransfusão (E): reações transfusionais tardias causam hemólise com reticulocitose, não aplasia.",
    "reference": "Ministério da Saúde – Doença Falciforme: condutas básicas para tratamento (2ª ed., 2012)",
    "tags": [
      "doença falciforme",
      "crise aplástica",
      "parvovírus B19",
      "hematologia pediátrica"
    ],
    "tip": "Falciforme + Hb despencando + reticulócitos baixos = parvovírus B19."
  },
  {
    "id": "into2026-31",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante na 40ª semana de gestação é internada para a indução do parto. Para tal procedimento, foi utilizado o Índice de Bishop. O objetivo do uso desse índice é:",
    "options": [
      "Avaliar as condições cervicais para a indução do trabalho parto.",
      "Avaliar a vitalidade fetal para a indução do trabalho de parto.",
      "Preparo cervical para a indução do trabalho de parto.",
      "Avaliar a resposta da contratilidade uterina.",
      "Avaliar a maturidade fetal para a indução do trabalho de parto."
    ],
    "correctAnswer": 0,
    "explanation": "O índice de Bishop avalia as condições do colo uterino (dilatação, apagamento, consistência, posição e altura da apresentação) para predizer o sucesso da indução do parto. Índice ≥ 7–9 indica colo favorável (pode-se usar ocitocina direto); índice baixo (≤ 6) indica colo desfavorável, exigindo preparo cervical (misoprostol, sonda de Foley).",
    "commentary": "Vitalidade fetal (B): avaliada por cardiotocografia e perfil biofísico.\n\nPreparo cervical (C): o Bishop orienta a necessidade de preparo, mas não é o preparo em si.\n\nContratilidade uterina (D): avaliada por palpação ou tocodinamometria.\n\nMaturidade fetal (E): era avaliada por testes do líquido amniótico (relação L/E), hoje pouco usados.",
    "reference": "FEBRASGO – Indução do trabalho de parto (2021); Zugaib – Obstetrícia",
    "tags": [
      "índice de Bishop",
      "indução do trabalho de parto",
      "obstetrícia"
    ],
    "tip": "Bishop ≤ 6: preparar colo; ≥ 7–9: ocitocina."
  },
  {
    "id": "into2026-32",
    "topography": "5.2",
    "topic": "Placenta prévia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante, 37 anos, G2P1, com 32 semanas de gestação, foi diagnosticada com placenta prévia total por ultrassonografia morfológica. Comparece ao pronto atendimento com sangramento vaginal moderado, sem dor. Exame físico com PA de 110 x 70 mmHg, sem sinais de choque. Frequência cardíaca fetal de 145 bpm.\n\nQual o manejo mais adequado?",
    "options": [
      "Internação hospitalar e monitoramento clínico e ultrassonográfico.",
      "Indução imediata do parto por via vaginal.",
      "Administração de tocolíticos e alta com repouso absoluto em domicílio.",
      "Resolução imediata da gestação por cesariana.",
      "Amniocentese para avaliação de maturidade pulmonar fetal."
    ],
    "correctAnswer": 0,
    "explanation": "Placenta prévia total com sangramento moderado aos 32 semanas, mãe estável e feto bem (BCF 145 bpm): conduta expectante em ambiente hospitalar — internação, monitorização materna e fetal, corticoide para maturação pulmonar (< 34 semanas), sulfato de magnésio para neuroproteção se parto iminente (< 32 semanas), imunoglobulina anti-D se Rh negativo e reserva de sangue. Cesariana eletiva por volta de 36–37 semanas, ou antes se sangramento grave.",
    "commentary": "Indução por via vaginal (B): placenta prévia total contraindica parto vaginal.\n\nTocolítico e alta para casa (C): após sangramento, a paciente deve ficar internada; tocolíticos são controversos e o repouso domiciliar não é seguro.\n\nCesariana imediata (D): indicada com sangramento grave, instabilidade materna ou sofrimento fetal, não com quadro estável aos 32 semanas.\n\nAmniocentese para maturidade (E): não é recomendada; o manejo baseia-se na idade gestacional e na condição clínica.",
    "reference": "FEBRASGO – Placenta prévia e acretismo placentário; Ministério da Saúde – Manual de Gestação de Alto Risco (2022)",
    "tags": [
      "placenta prévia",
      "sangramento da segunda metade",
      "obstetrícia"
    ],
    "tip": "Placenta prévia com sangramento e tudo estável < 34 sem: internar + corticoide."
  },
  {
    "id": "into2026-33",
    "topography": "5.2",
    "topic": "Diabetes gestacional",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante, 31 anos, com 28 semanas de gestação, foi diagnosticada com diabetes melito gestacional controlado exclusivamente com dieta nas últimas 2 semanas. Apresenta os seguintes controles de glicemia capilar da última semana: Jejum = 105 a 115 mg/dL; 1 hora após o café da manhã = 135 a 172 mg/dL; 1 hora após o almoço = 110 a 120 mg/dL; 1 hora após o jantar = 140 a 168 mg/dL. A ecografia obstétrica recente mostra um peso fetal estimado no percentil 60.\n\nCom base nos dados apresentados, a conduta recomendada é:",
    "options": [
      "Prescrever análogo de GLP-1.",
      "Prescrever metformina e glibenclamida.",
      "Reforçar dieta e exercício físico.",
      "Solicitar Hb glicada para definir tratamento.",
      "Prescrever insulina esquema basal-bólus."
    ],
    "correctAnswer": 4,
    "explanation": "Pelas metas da SBD/FEBRASGO, o controle no DMG é jejum < 95 mg/dL, 1 hora pós-prandial < 140 mg/dL e 2 horas < 120 mg/dL. Após 2 semanas de dieta, a paciente mantém jejum entre 105–115 e pós-prandiais acima de 140 em várias medidas: falha da terapia não farmacológica (> 30% das medidas alteradas). A primeira escolha farmacológica é a insulina (NPH para o jejum e insulina rápida/ultrarrápida para os pós-prandiais — esquema basal-bólus).",
    "commentary": "Análogo de GLP-1 (A): contraindicado na gestação.\n\nMetformina e glibenclamida (B): a glibenclamida não é recomendada (macrossomia e hipoglicemia neonatal); a metformina é alternativa quando a insulina não é possível, não primeira escolha.\n\nReforçar dieta e exercício (C): a meta não foi atingida após 2 semanas; postergar a insulina aumenta riscos fetais.\n\nHbA1c para decidir (D): a HbA1c não guia o tratamento do DMG; a decisão se baseia no perfil glicêmico capilar.",
    "reference": "Sociedade Brasileira de Diabetes – Diretriz 2024 (DMG); FEBRASGO/OPAS/MS – Rastreamento e diagnóstico de DMG no Brasil (2017)",
    "tags": [
      "diabetes mellitus gestacional",
      "insulinoterapia",
      "pré-natal",
      "obstetrícia"
    ],
    "tip": "DMG: falhou dieta em 1–2 semanas = insulina."
  },
  {
    "id": "into2026-34",
    "topography": "1.5",
    "topic": "Hipertireoidismo",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante, 28 anos, comparece à consulta do pré-natal com queixa de insônia, palpitações, fadiga, ansiedade e perda de peso. Na avaliação dos exames de pré-natal, observa-se que o valor do TSH está abaixo de 0,1 µUI/L e do T4L está igual a 4,0 ng/dL (acima do valor de referência do laboratório).\n\nQual o diagnóstico mais provável?",
    "options": [
      "Hipertiroidismo clínico.",
      "Tireotoxicose gravídica.",
      "Hipotiroidismo subclínico.",
      "Alterações fisiológicas da gestação.",
      "Síndrome do eutireoideo doente."
    ],
    "correctAnswer": 0,
    "explanation": "TSH suprimido (< 0,1 µUI/mL) com T4 livre claramente elevado (4,0 ng/dL) e sintomas de tireotoxicose (insônia, palpitações, ansiedade, perda de peso): hipertireoidismo clínico, cuja causa mais comum na gestação é a doença de Graves. Deve-se pesquisar TRAb e tratar com tionamida (propiltiouracil no 1º trimestre, metimazol depois).",
    "commentary": "Tireotoxicose gravídica (B): transitória, do 1º trimestre, mediada pelo hCG, com T4 livre discretamente elevado, sem bócio ou oftalmopatia e com hiperêmese; a perda de peso aqui e o T4 muito alto favorecem hipertireoidismo verdadeiro. A idade gestacional não é informada, mas o gabarito considera o quadro clínico franco.\n\nHipotireoidismo subclínico (C): TSH elevado com T4 livre normal.\n\nAlterações fisiológicas (D): o TSH pode cair discretamente no 1º trimestre, mas T4 livre de 4,0 ng/dL não é fisiológico.\n\nEutireóideo doente (E): ocorre em doença grave não tireoidiana, com T3 baixo.",
    "reference": "ATA – Guidelines for the Diagnosis and Management of Thyroid Disease During Pregnancy and the Postpartum (2017); FEBRASGO",
    "tags": [
      "hipertireoidismo na gestação",
      "doença de Graves",
      "tireoide",
      "obstetrícia"
    ],
    "tip": "TSH suprimido + T4L muito alto + sintomas = hipertireoidismo (TRAb)."
  },
  {
    "id": "into2026-35",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Secundigesta, 39 semanas, em trabalho de parto com 8 cm de dilatação, realiza cardiotocografia. O traçado mostra:",
    "options": [
      "Padrão pseudo-sinusoidal, compatível com uso de analgésicos pela mãe.",
      "Desacelerações prolongadas, compatíveis com sofrimento fetal.",
      "Desacelerações tardias compatíveis com hipoxemia fetal.",
      "Padrão sinusoidal, compatível com hipoxemia fetal grave.",
      "Desacelerações variáveis compatíveis com compressão de cordão."
    ],
    "correctAnswer": 2,
    "explanation": "O traçado mostra, após as contrações, quedas uniformes e graduais da frequência cardíaca fetal, que começam após o pico da contração e retornam à linha de base depois do fim dela (decalagem), recorrentes: desacelerações tardias (DIP II). Refletem insuficiência uteroplacentária com hipoxemia fetal e caracterizam padrão de risco, exigindo medidas de reanimação intraútero e, se persistirem, abreviação do parto.",
    "commentary": "Pseudo-sinusoidal (A): oscilações em 'dente de serra' irregulares, transitórias, associadas a opioides ou sucção fetal.\n\nDesacelerações prolongadas (B): queda ≥ 15 bpm por 2 a 10 minutos, não recorrentes a cada contração.\n\nSinusoidal (D): ondulação regular, lisa, de 3–5 ciclos/min, sem variabilidade, típica de anemia fetal grave.\n\nDesacelerações variáveis (E): quedas abruptas, de forma e momento variáveis, por compressão de cordão (DIP umbilical).",
    "reference": "FEBRASGO – Monitorização fetal intraparto; FIGO – Intrapartum fetal monitoring guidelines (2015)",
    "tags": [
      "cardiotocografia",
      "desacelerações tardias",
      "vitalidade fetal",
      "obstetrícia"
    ],
    "tip": "DIP II (tardia) começa depois do pico da contração = insuficiência placentária.",
    "image": "/images/into2026-35.webp"
  },
  {
    "id": "into2026-36",
    "topography": "10",
    "topic": "Sífilis",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 29 anos, foi diagnosticada com sífilis. Ela tem um título de VDRL persistentemente elevado de 1/32, apesar do tratamento com penicilina benzatina 2,4 milhões de UI por semana durante um total de 3 semanas. Ela queixa-se de leve tontura e marcha descordenada faz 6 meses.\n\nQual dos seguintes exames é o melhor para diagnosticar neurossífilis?",
    "options": [
      "Radiografia simples do crânio com nódulos radiotranspacentes na calota.",
      "Eletroencefalógrafo (EEG).",
      "Tomografia computadorizada do crânio com contraste.",
      "Punção lombar.",
      "Nenhum das anteriores"
    ],
    "correctAnswer": 3,
    "explanation": "Paciente tratada para sífilis com título persistente (1:32), sem queda adequada, e sintomas neurológicos (tontura, ataxia de marcha — sugestivo de tabes dorsalis): suspeita de neurossífilis. O exame indicado é a punção lombar com análise do LCR (VDRL no líquor, pleocitose, proteína elevada). O tratamento é penicilina cristalina IV por 14 dias.",
    "commentary": "Radiografia de crânio (A): não tem papel no diagnóstico de neurossífilis.\n\nEEG (B): inespecífico.\n\nTC com contraste (C): pode mostrar gomas ou infartos, mas não confirma neurossífilis.\n\nNenhum dos anteriores (E): a punção lombar é o exame indicado.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST (2022)",
    "tags": [
      "neurossífilis",
      "sífilis",
      "punção lombar",
      "infectologia"
    ],
    "tip": "Sífilis + sintoma neurológico ou falha sorológica: punção lombar (VDRL no líquor)."
  },
  {
    "id": "into2026-37",
    "topography": "6.1",
    "topic": "Osteoporose",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 64 anos, retorna em consulta, assintomática, com resultados dos últimos exames realizados. Já conhecida de consultas anteriores, é uma senhora ativa, branca, magra e tabagista. Sua densitometria óssea apresenta um T-score de -2,72 desvios padrões em coluna lombar.\n\nAssinale qual o diagnóstico e conduta recomendada, respectivamente.",
    "options": [
      "Osteopenia leve; orientar dieta rica em cálcio e atividade física.",
      "Osteopenia grave; suplementação de cálcio, atividade física sem impacto e evitar musculação.",
      "Massa óssea normal; orientar parar de fumar e iniciar atividade física.",
      "Osteoporose; bifosfonatos associados à suplementação de cálcio.",
      "Massa óssea normal; orientar parar de fumar interromper temporariamente atividade física."
    ],
    "correctAnswer": 3,
    "explanation": "Pela OMS, T-score ≤ −2,5 na coluna lombar, colo do fêmur, fêmur total ou rádio 33% define osteoporose em mulheres na pós-menopausa. Com T-score de −2,72, a paciente tem osteoporose, além de fatores de risco (tabagismo, baixo peso, idade). O tratamento de primeira linha são os bifosfonatos (alendronato, risedronato, zoledronato), com cálcio e vitamina D adequados, exercícios e cessação do tabagismo.",
    "commentary": "Osteopenia leve (A) e osteopenia grave (B): osteopenia é T-score entre −1,0 e −2,5; a musculação/treino resistido é recomendada, não proibida.\n\nMassa óssea normal (C) e (E): normal é T-score ≥ −1,0; a atividade física não deve ser interrompida.",
    "reference": "FEBRASGO – Osteoporose (2021); Ministério da Saúde – PCDT Osteoporose (2023)",
    "tags": [
      "osteoporose",
      "densitometria óssea",
      "bifosfonatos",
      "ginecologia"
    ],
    "tip": "T-score ≤ −2,5 = osteoporose → bifosfonato."
  },
  {
    "id": "into2026-38",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 58 anos, realizou mamografia que revelou microcalcificações pleomórficas agrupadas de 2 mm no Quadrante Supero-Medial (QSM) da mama direita. Foi realizada biópsia com agulhamento que demonstrou tratar-se de carcinoma intraductal in situ com margens livres de mais de 3 mm. Os receptores estrogênicos e de progesterona eram positivos e o HER 2 negativo.\n\nAssinale a alternativa que apresenta a conduta correta.",
    "options": [
      "Ampliação das margens.",
      "Avaliação de linfonodo sentinela.",
      "Radioterapia.",
      "Mastectomia.",
      "Quimioterapia."
    ],
    "correctAnswer": 2,
    "explanation": "Carcinoma ductal in situ (CDIS) de pequeno volume, receptores hormonais positivos, ressecado por setorectomia guiada por fio (agulhamento) com margens livres (≥ 2 mm é a margem adequada). Após cirurgia conservadora, a radioterapia adjuvante da mama reduz a recorrência local em cerca de 50% e é a conduta padrão; hormonioterapia (tamoxifeno ou inibidor de aromatase) pode ser considerada nos RH positivos.",
    "commentary": "Ampliação de margens (A): margens > 2–3 mm já são adequadas no CDIS.\n\nLinfonodo sentinela (B): não indicado no CDIS tratado com cirurgia conservadora (risco de metástase linfonodal desprezível); considerar só se mastectomia ou suspeita de invasão.\n\nMastectomia (D): reservada a CDIS extenso/multicêntrico ou margens persistentemente comprometidas.\n\nQuimioterapia (E): não tem papel no carcinoma in situ.",
    "reference": "NCCN Guidelines – Breast Cancer (DCIS); Sociedade Brasileira de Mastologia",
    "tags": [
      "carcinoma ductal in situ",
      "cirurgia conservadora da mama",
      "radioterapia",
      "mastologia"
    ],
    "tip": "CDIS + cirurgia conservadora = radioterapia; sem linfonodo sentinela."
  },
  {
    "id": "into2026-39",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 30 anos, G2P1, 1 parto pré-termo anterior por restrição de crescimento fetal e alteração da vitalidade fetal com 31 semanas. Comparece ao consultório para iniciar pré-natal com atraso menstrual de 9 semanas. Refere náuseas e vômitos. Nega outras queixas clínicas e obstétricas.\n\nAlém da propedêutica pré-natal de rotina, qual deve ser a orientação para esta paciente?",
    "options": [
      "Investigar síndrome do anticorpo antifosfolípide.",
      "Investigar mutação do Fator V de Leiden e mutação do gene da protombina.",
      "Não é necessária complementação da propedêutica nesse momento.",
      "Investigar deficiência de proteína C e mutação da tetrahidrofolatoredutase.",
      "Investigar doença de von Willebrand."
    ],
    "correctAnswer": 0,
    "explanation": "Parto prematuro antes de 34 semanas por insuficiência placentária grave (restrição de crescimento com alteração da vitalidade fetal) é critério clínico da síndrome do anticorpo antifosfolípide (critérios de Sapporo/Sydney). Por isso, deve-se investigar SAF com anticoagulante lúpico, anticardiolipina e anti-β2-glicoproteína I (positivos em duas ocasiões com 12 semanas de intervalo). Se confirmada, trata-se com AAS e heparina profilática.",
    "commentary": "Fator V de Leiden e protrombina (B) e proteína C e MTHFR (D): trombofilias hereditárias não devem ser investigadas por desfechos obstétricos adversos, pois não há associação consistente nem benefício do tratamento; MTHFR não é recomendada em nenhuma situação.\n\nNada a complementar (C): o antecedente obstétrico preenche critério clínico de SAF e merece investigação.\n\nVon Willebrand (E): causa sangramento, não insuficiência placentária.",
    "reference": "Miyakis et al. – International consensus statement on APS classification criteria (2006); FEBRASGO – Trombofilias e gestação",
    "tags": [
      "síndrome do anticorpo antifosfolípide",
      "restrição de crescimento fetal",
      "trombofilias",
      "obstetrícia"
    ],
    "tip": "Parto < 34 sem por insuficiência placentária = critério clínico de SAF."
  },
  {
    "id": "into2026-40",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 43 anos, com 3 filhos vivos, foi submetida à colposcopia e biópsia de colo uterino por colpocitologia oncótica NIC 3. A biópsia revelou carcinoma epidermoide in situ. O exame ginecológico era normal e os paramétrios livres. Foi submetida à histerectomia total abdominal. O exame anatomopatológico revelou corpo uterino normal e colo com carcinoma epidermoide invasivo com mais de 5 mm de profundidade.\n\nPode-se concluir que:",
    "options": [
      "A conduta foi correta e a paciente deve ser considerada curada.",
      "A conduta foi correta e a paciente deve receber radioterapia pélvica adjuvante.",
      "A conduta foi inadequada, deveria ter sido feito cirurgia de Wertheim Meigs, visto que a biópsia da colposcopia já mostrava carcinoma in situ.",
      "A conduta foi inadequada, deveria ter sido feito conização de colo uterino para definição diagnóstica e melhor escolha terapêutica.",
      "A conduta foi inadequada, pois carcinoma epidermoide “in situ” tem ótima resposta ao tratamento radioterápico exclusivo."
    ],
    "correctAnswer": 3,
    "explanation": "Diante de citologia NIC 3 e biópsia com carcinoma in situ, a conduta correta seria a conização (excisão da zona de transformação) para diagnóstico e tratamento, pois a biópsia colposcópica pode subestimar a lesão. A histerectomia direta foi inadequada: o anatomopatológico revelou carcinoma invasor com mais de 5 mm de profundidade (estádio ≥ IB1), que exigiria histerectomia radical (Wertheim-Meigs) com linfadenectomia pélvica ou quimiorradiação. Agora a paciente precisará de tratamento complementar (geralmente quimiorradioterapia).",
    "commentary": "Conduta correta e cura (A): a invasão > 5 mm não é tratada adequadamente com histerectomia simples.\n\nConduta correta e radioterapia (B): a radioterapia é necessária agora, mas a conduta inicial não foi correta.\n\nWertheim-Meigs pela biópsia (C): carcinoma in situ não indica cirurgia radical; a conização é que definiria a extensão.\n\nRadioterapia para o in situ (E): o carcinoma in situ é tratado com conização, não radioterapia.",
    "reference": "INCA/MS – Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero (2016); FIGO (2018)",
    "tags": [
      "neoplasia intraepitelial cervical",
      "câncer de colo do útero",
      "conização",
      "ginecologia oncológica"
    ],
    "tip": "NIC 3/in situ na biópsia: conização antes de qualquer histerectomia."
  },
  {
    "id": "into2026-41",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "As Redes de Atenção à Saúde (RAS) são determinantes para assegurar a integralidade do cuidado dos usuários do sistema de saúde, caracterizando uma atenção contínua, com a coordenação integrada entre os níveis de atenção e a centralização dos cuidados na atenção primária.\n\nSobre as RAS, é correto afirmar:",
    "options": [
      "A organização das RAS prioriza exclusivamente o cuidado às condições agudas, reduzindo a relevância das condições crônicas no planejamento da atenção à saúde.",
      "As RAS buscam substituir os sistemas fragmentados por sistemas integrados, promovendo uma atenção à saúde proativa e contínua, considerando a rede hospitalar como o ponto principal do cuidado.",
      "O modelo de financiamento das RAS deve ser baseado exclusivamente no volume de recursos, sem levar em consideração a geração de valor para os usuários dos serviços de saúde.",
      "Nas RAS tem-se um cuidado pautado na atenção colaborativa realizada por equipes multiprofissionais.",
      "O modelo de gestão das RAS é caracterizado pela gestão por estruturas isoladas (gerência hospitalar, gerência da atenção básica, gerência dos ambulatórios especializados)."
    ],
    "correctAnswer": 3,
    "explanation": "As Redes de Atenção à Saúde (Portaria nº 4.279/2010; Mendes) são arranjos poliárquicos de serviços, articulados por sistemas logísticos, de apoio e de governança, coordenados pela atenção primária, para oferecer atenção contínua e integral. O cuidado nas RAS é multiprofissional e colaborativo, com plano de cuidado compartilhado entre equipes e o usuário.",
    "commentary": "Exclusivamente agudas (A): as RAS respondem sobretudo às condições crônicas, que predominam no perfil epidemiológico brasileiro.\n\nHospital como ponto principal (B): o centro de comunicação das RAS é a atenção primária, não o hospital.\n\nFinanciamento por volume (C): as RAS propõem financiamento por valor/desempenho, não por volume de procedimentos.\n\nGestão por estruturas isoladas (E): é característica dos sistemas fragmentados; as RAS adotam gestão de base populacional, integrada.",
    "reference": "Ministério da Saúde – Portaria nº 4.279/2010; Mendes E.V. – As Redes de Atenção à Saúde (OPAS, 2011)",
    "tags": [
      "redes de atenção à saúde",
      "SUS",
      "atenção primária",
      "saúde coletiva"
    ],
    "tip": "RAS: APS no centro, cuidado multiprofissional, foco em condições crônicas."
  },
  {
    "id": "into2026-42",
    "topography": "7.2",
    "topic": "Hanseníase",
    "module": "Clínica Médica",
    "text": "Homem, 40 anos de idade, está em tratamento para hanseníase dimorfo-virchowiana há 2 meses com poliquimioterapia multibacilar. Refere, há três dias, \"caroços\" dolorosos na face, tronco e membros, associados a febre de 38,5°C, edema nas mãos e pés, e dor no trajeto dos nervos ulnares bilateralmente.\n\nQual é a conduta mais adequada?",
    "options": [
      "Suspender o tratamento para a hanseníase e iniciar anti-inflamatórios não hormonais.",
      "Manter o tratamento para a hanseníase e associar claritromicina.",
      "Suspender o tratamento para a hanseníase e iniciar metotrexato via oral.",
      "Manter o tratamento para a hanseníase e iniciar prednisona e talidomida.",
      "Entrar com imunoglobulina intravenosa."
    ],
    "correctAnswer": 3,
    "explanation": "Paciente multibacilar em poliquimioterapia que desenvolve nódulos eritematosos dolorosos disseminados, febre, edema de mãos e pés e neurite: reação hansênica tipo 2 (eritema nodoso hansênico), mediada por imunocomplexos. A PQT deve ser mantida. O tratamento de escolha do ENH é a talidomida (100–400 mg/dia), contraindicada em mulheres em idade fértil; havendo neurite, orquite, irite ou mãos/pés reacionais, associa-se prednisona (1 mg/kg/dia).",
    "commentary": "Suspender PQT e AINE (A): a PQT nunca deve ser suspensa nas reações; AINEs são insuficientes com neurite.\n\nAssociar claritromicina (B): é droga alternativa da PQT, sem efeito sobre a reação imunológica.\n\nSuspender PQT e metotrexato (C): a PQT não se suspende e o metotrexato é opção apenas em casos refratários.\n\nImunoglobulina IV (E): sem indicação no ENH.",
    "reference": "Ministério da Saúde – Protocolo Clínico e Diretrizes Terapêuticas da Hanseníase (2022)",
    "tags": [
      "hanseníase",
      "eritema nodoso hansênico",
      "reações hansênicas",
      "dermatologia"
    ],
    "tip": "Reação tipo 2 (ENH): manter PQT + talidomida (prednisona se neurite)."
  },
  {
    "id": "into2026-43",
    "topography": "7.2",
    "module": "Clínica Médica",
    "text": "Uma paciente jovem comparece ao consultório com queixas de lesões cutâneas, eritematosas, acompanhadas de pápulas e vesículas, nas áreas expostas ao sol, como face, braços e pescoço. Ela relata que essas lesões surgiram após uma viagem para uma área rural, onde passou algum tempo ao ar livre, e que as lesões são intensamente pruriginosas. Ao exame, observam-se lesões ulceradas de bordas elevadas e bem delimitadas em algumas áreas, com presença de crostas e escoriações secundárias ao prurido.\n\nConsiderando o contexto clínico e epidemiológico, qual é o diagnóstico mais provável?",
    "options": [
      "Leishmaniose cutânea.",
      "Escabiose.",
      "Tinha corporis.",
      "Impetigo.",
      "Cromoblastomicose."
    ],
    "correctAnswer": 0,
    "explanation": "Lesões cutâneas em áreas expostas surgidas após permanência em área rural, evoluindo para úlceras de bordas elevadas e bem delimitadas ('em moldura'), com crostas: o quadro e a epidemiologia apontam leishmaniose tegumentar americana (transmitida pelo flebotomíneo, que pica áreas descobertas). O diagnóstico é feito por pesquisa do parasita (escarificação/biópsia), PCR ou intradermorreação de Montenegro; trata-se com antimoniato de meglumina ou anfotericina, conforme o caso.",
    "commentary": "Escabiose (B): pápulas e túneis em interdígitos, punhos, axilas e genitais, com prurido noturno e contactantes acometidos; não forma úlceras de borda elevada.\n\nTinha corporis (C): placas anulares com borda descamativa ativa e centro claro, sem ulceração.\n\nImpetigo (D): vesículas e crostas melicéricas, superficiais, comum em crianças.\n\nCromoblastomicose (E): lesões verrucosas crônicas, de evolução em anos, geralmente em membros inferiores de trabalhadores rurais.",
    "reference": "Ministério da Saúde – Manual de Vigilância da Leishmaniose Tegumentar (2017)",
    "tags": [
      "leishmaniose tegumentar americana",
      "úlceras cutâneas",
      "dermatologia",
      "infectologia"
    ],
    "tip": "Úlcera de borda elevada em área exposta após área rural/silvestre = leishmaniose."
  },
  {
    "id": "into2026-44",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "A medicina com base em evidências (MBE) é um paradoxo que mudou a forma de se praticar a medicina no mundo. O artigo de 1996, de David Sackett, intitulado “Evidence based medicine: what it is and what it isn't”, define a conceitualização primordial do conceito. Na pandemia de covid, esse conceito foi posto à prova com diversos profissionais de saúde lançando mão de terapias hoje sabidamente ineficazes para o tratamento da infecção por SARS-CoV-2. Um dos tratamentos mais polêmicos foi o uso de ivermectina em quadros com gravidade variável. A respeito da MBE e do uso de ivermectina para a covid, é correto afirmar que o(a)",
    "options": [
      "Espera por novos dados da literatura, para a tomada de decisão clínica, é um processo que aumenta o risco, por atrasar o início dos tratamentos.",
      "Ausência de dados da literatura em situações extremas justifica condutas clínicas fundamentadas na autonomia profissional.",
      "Experiência profissional, que não faz parte da MBE, foi o principal argumento de muitos profissionais para justificar o uso da droga.",
      "Desejo do paciente é superior aos dados da literatura e da experiência profissional na tomada de decisão clínica.",
      "Decisão clínica fundamentada em erro e em acerto justifica erroneamente as condutas inseguras."
    ],
    "correctAnswer": 4,
    "explanation": "Pelo conceito de Sackett (1996), a medicina baseada em evidências integra a melhor evidência científica disponível, a experiência clínica e os valores e preferências do paciente. A observação de 'acertos' isolados (pacientes que melhoraram após usar o fármaco) sem grupo controle, ignorando os 'erros' e a evolução natural da doença, cria a falsa impressão de eficácia e foi usada para justificar condutas inseguras, como a ivermectina na covid-19.",
    "commentary": "Esperar dados aumenta o risco (A): usar terapias sem evidência expõe o paciente a efeitos adversos sem benefício; aguardar evidências é o caminho seguro.\n\nAusência de dados justifica a autonomia (B): a autonomia profissional não autoriza ignorar evidências; na incerteza, a conduta deve ser de suporte ou dentro de pesquisa.\n\nExperiência não faz parte da MBE (C): a experiência clínica é um dos três pilares da MBE; o erro foi usá-la isoladamente.\n\nDesejo do paciente superior (D): as preferências são consideradas, mas não se sobrepõem à evidência e à segurança.",
    "reference": "Sackett D.L. et al. – Evidence based medicine: what it is and what it isn't (BMJ, 1996)",
    "tags": [
      "medicina baseada em evidências",
      "covid-19",
      "epidemiologia clínica",
      "saúde coletiva"
    ],
    "tip": "MBE = evidência + experiência + preferência do paciente."
  },
  {
    "id": "into2026-45",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Um estudo mostrou que uma nova vacina reduziu a incidência de uma doença em 80% em uma população.\n\nCom base nessa situação hipotética, é correto afirmar que esse é um exemplo de um tipo de medida epidemiológica denominado:",
    "options": [
      "Risco relativo.",
      "Incidência cumulativa.",
      "Redução de risco relativo.",
      "Redução de risco absoluto.",
      "Prevalência."
    ],
    "correctAnswer": 2,
    "explanation": "A redução de risco relativo (RRR) é a proporção do risco basal que a intervenção elimina: RRR = (risco no controle − risco no tratado) / risco no controle = 1 − RR. 'Reduziu a incidência em 80%' corresponde a RRR de 80% (RR = 0,2) — no caso de vacinas, isso é a eficácia vacinal.",
    "commentary": "Risco relativo (A): seria 0,2 (risco no vacinado / risco no não vacinado), não a redução percentual.\n\nIncidência cumulativa (B): proporção de casos novos em um período, uma medida de frequência.\n\nRedução de risco absoluto (D): diferença absoluta entre os riscos (ex.: 10% − 2% = 8%), não expressa em percentual do risco basal.\n\nPrevalência (E): proporção de casos existentes em um momento.",
    "reference": "Medronho – Epidemiologia (2ª ed.); Fletcher – Epidemiologia Clínica (5ª ed.)",
    "tags": [
      "redução de risco relativo",
      "medidas de associação",
      "eficácia vacinal",
      "epidemiologia"
    ],
    "tip": "'Reduziu em X%' = RRR; eficácia vacinal = 1 − RR."
  },
  {
    "id": "into2026-46",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Sobre as diretrizes organizativas do Sistema Único de Saúde (SUS), assinale a alternativa correta.",
    "options": [
      "A regionalização e a hierarquização são princípios do SUS que determinam a implementação dos serviços hospitalares nas regiões metropolitanas, priorizando os grandes centros urbanos.",
      "A descentralização administrativa no SUS é caracterizada pela transferência de responsabilidades exclusivamente para os municípios, excluindo os estados e a União.",
      "A participação social é uma diretriz do SUS que se concretiza por meio de conselhos e conferências de saúde, permitindo o controle social na gestão do sistema.",
      "A integralidade da atenção à saúde no SUS é restrita aos serviços preventivos, sem incluir ações de diagnóstico e tratamento.",
      "A universalidade do acesso no SUS prevê atendimento prioritário para pessoas com baixa renda e grupos vulneráveis."
    ],
    "correctAnswer": 2,
    "explanation": "A participação da comunidade (controle social) é diretriz organizativa do SUS (Constituição, art. 198, e Lei nº 8.142/1990), exercida por meio dos conselhos de saúde (permanentes e deliberativos, com 50% de usuários) e das conferências de saúde (a cada 4 anos), em cada esfera de governo.",
    "commentary": "Regionalização prioriza grandes centros (A): a regionalização organiza serviços por regiões de saúde para garantir acesso a toda a população, não priorizar metrópoles.\n\nDescentralização só para municípios (B): há direção única em cada esfera, com responsabilidades compartilhadas entre União, estados e municípios.\n\nIntegralidade restrita à prevenção (D): integralidade abrange promoção, prevenção, diagnóstico, tratamento e reabilitação.\n\nUniversalidade com prioridade para baixa renda (E): universalidade é acesso a todos; priorizar quem mais precisa é a equidade.",
    "reference": "Constituição Federal (art. 198); Lei nº 8.080/1990; Lei nº 8.142/1990",
    "tags": [
      "princípios e diretrizes do SUS",
      "controle social",
      "SUS",
      "saúde coletiva"
    ],
    "tip": "Controle social = conselhos + conferências (Lei 8.142)."
  },
  {
    "id": "into2026-47",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "Um hospital está avaliando a inclusão do teste pesquisa de antígeno urinário de pneumococo para pacientes com pneumonia. Esse teste tem sensibilidade de 70%, especificidade de 98%, razão de verossimilhança positiva de 35, razão de verossimilhança negativa de 0,31.\n\nEm relação a este teste, é correto afirmar que:",
    "options": [
      "Há 98% de chance de se identificar falso-negativos (especificidade).",
      "Há 70% de chance de se identificar os verdadeiros negativos (sensibilidade).",
      "Resultado positivo aumentaria a probabilidade pós-teste de pneumococo.",
      "31% dos pacientes com resultado negativo são verdadeiro-negativos.",
      "35% dos pacientes com resultado positivo são falso-positivos."
    ],
    "correctAnswer": 2,
    "explanation": "Com razão de verossimilhança positiva de 35 (muito alta), um teste positivo aumenta fortemente a probabilidade pós-teste de pneumonia pneumocócica: odds pós-teste = odds pré-teste × 35. Na prática, RV+ > 10 tem grande impacto para confirmar o diagnóstico. A sensibilidade de 70% e a RV− de 0,31 tornam o teste ruim para excluir a doença.",
    "commentary": "98% de falso-negativos (A): especificidade de 98% significa que 98% dos sem pneumococo testam negativo (verdadeiros negativos).\n\n70% de verdadeiros negativos (B): sensibilidade de 70% é a proporção de doentes com teste positivo (verdadeiros positivos).\n\n31% dos negativos são verdadeiros negativos (D): 0,31 é a RV negativa, não o valor preditivo; essa proporção depende da prevalência.\n\n35% dos positivos são falso-positivos (E): 35 é a RV positiva (uma razão), não uma porcentagem.",
    "reference": "Fletcher – Epidemiologia Clínica: elementos essenciais (5ª ed.)",
    "tags": [
      "razão de verossimilhança",
      "testes diagnósticos",
      "epidemiologia clínica",
      "saúde coletiva"
    ],
    "tip": "RV+ > 10 confirma bem; RV− < 0,1 exclui bem."
  },
  {
    "id": "into2026-48",
    "topography": "13",
    "topic": "Depressão maior",
    "module": "Clínica Médica",
    "text": "Homem, 36 anos de idade, em tratamento para o primeiro episódio depressivo com fluoxetina 20 mg de manhã. Após 12 semanas de tratamento nesta dose, refere melhora significativa dos sintomas, mas continua acordando mais cedo do que o habitual e ainda não tem energia para retomar as atividades físicas que praticava antes do início do quadro.\n\nAssinale a alternativa que apresenta a conduta mais adequada para a continuidade do tratamento.",
    "options": [
      "Manter a dose da fluoxetina.",
      "Trocar fluoxetina por sertralina.",
      "Aumentar a dose da fluoxetina.",
      "Associar clonazepam para insônia.",
      "Trocar o horário da fluoxetina para a noite."
    ],
    "correctAnswer": 2,
    "explanation": "Após 12 semanas de fluoxetina 20 mg, houve resposta parcial: melhora significativa, mas persistem sintomas residuais (despertar precoce, falta de energia). O objetivo do tratamento é a remissão completa, pois sintomas residuais aumentam o risco de recaída. Como a dose é a inicial e houve resposta (tolerando bem), a conduta é otimizar a dose da fluoxetina (até 40–60 mg/dia) antes de trocar ou potencializar.",
    "commentary": "Manter a dose (A): aceitar remissão parcial aumenta recaída e cronicidade.\n\nTrocar por sertralina (B): a troca é indicada quando não há resposta ou há intolerância, após otimização de dose.\n\nAssociar clonazepam (D): benzodiazepínico não trata a depressão residual e traz risco de dependência.\n\nPassar para a noite (E): a fluoxetina é ativadora e pode piorar a insônia se tomada à noite.",
    "reference": "CANMAT – Clinical Guidelines for the Management of Adults with Major Depressive Disorder (2023); ABP",
    "tags": [
      "depressão",
      "fluoxetina",
      "resposta parcial",
      "psiquiatria"
    ],
    "tip": "Resposta parcial na dose inicial: otimizar a dose antes de trocar."
  },
  {
    "id": "into2026-49",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Uma equipe da Estratégia Saúde da Família (ESF), em um município rural, identificou um aumento significativo de casos de diarreia aguda em uma comunidade local. Durante as visitas domiciliares, constatou-se que a maioria das famílias utilizava água de um poço sem tratamento, enquanto outras armazenavam água em recipientes destampados. A equipe notificou a vigilância ambiental, que realizou análises da água e confirmou a presença de coliformes fecais em níveis elevados.\n\nCom base no caso apresentado e considerando as ações integradas entre a vigilância ambiental e a Atenção Primária à Saúde (APS), assinale a alternativa correta.",
    "options": [
      "A Vigilância Ambiental atua apenas na análise da qualidade da água, com pouca articulação com a equipe da APS.",
      "Cabe à APS realizar intervenções como tratamento da água e orientações sobre o armazenamento correto, sem a participação presencial da Vigilância Ambiental.",
      "A atuação conjunta da Vigilância Ambiental e da APS deve incluir ações de educação em saúde, identificação de riscos ambientais e promoção de soluções para o abastecimento de água segura.",
      "A notificação do surto deve ser feita apenas após a confirmação laboratorial das condições da água, não sendo necessária qualquer ação imediata.",
      "A Vigilância Ambiental é responsável exclusivamente por atuar em áreas urbanas, não abrangendo comunidades rurais ou situações relacionadas à água."
    ],
    "correctAnswer": 2,
    "explanation": "A vigilância em saúde ambiental e a APS devem atuar de forma integrada no território: identificação de riscos (fonte de água contaminada, armazenamento inadequado), investigação e controle do surto, educação em saúde (tratamento domiciliar da água com hipoclorito, fervura, tampar recipientes) e articulação intersetorial para garantir abastecimento de água segura. A notificação do surto deve ser imediata.",
    "commentary": "Pouca articulação com a APS (A): a integração entre vigilância e APS é diretriz da Política Nacional de Vigilância em Saúde.\n\nAPS sozinha, sem a vigilância (B): o controle exige ação conjunta; a vigilância ambiental realiza inspeção, coleta e orientação técnica.\n\nNotificar só após confirmação laboratorial (D): surtos são de notificação imediata pela suspeita, e as medidas de controle não devem esperar o laboratório.\n\nSó em áreas urbanas (E): a vigilância ambiental atua em todo o território, incluindo zona rural e qualidade da água (Vigiagua).",
    "reference": "Ministério da Saúde – Política Nacional de Vigilância em Saúde (Resolução CNS nº 588/2018); Programa Vigiagua",
    "tags": [
      "vigilância ambiental",
      "surto de diarreia",
      "atenção primária",
      "saúde coletiva"
    ],
    "tip": "Surto: notificar já e agir junto (vigilância + APS + intersetorial)."
  },
  {
    "id": "into2026-50",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Segundo a Portaria nº 2.436, de 21 de setembro de 2017, a Equipe de Saúde da Família deve ser composta:",
    "options": [
      "No mínimo por médico, enfermeiro, auxiliar e/ou técnico de enfermagem e agente comunitário de saúde (ACS), podendo fazer parte o agente de combate às endemias e os profissionais de saúde bucal.",
      "No mínimo por médico e enfermeiro, podendo fazer parte o auxiliar e/ou técnico de enfermagem e agente comunitário de saúde (ACS).",
      "No mínimo por médico, enfermeiro, auxiliar e/ou técnico de enfermagem e agente comunitário de saúde (ACS), podendo fazer parte o nutricionista e o psicólogo.",
      "No mínimo por médico, enfermeiro e auxiliar e/ou técnico de enfermagem.",
      "No mínimo por médico e enfermeiro, podendo fazer parte o nutricionista, o psicólogo e o fisioterapeuta."
    ],
    "correctAnswer": 0,
    "explanation": "A PNAB (Portaria nº 2.436/2017) define a composição mínima da equipe de Saúde da Família: médico, enfermeiro, auxiliar e/ou técnico de enfermagem e agente comunitário de saúde. Podem fazer parte da equipe o agente de combate às endemias e os profissionais de saúde bucal (cirurgião-dentista e auxiliar/técnico em saúde bucal).",
    "commentary": "Mínimo médico e enfermeiro (B) e (E): técnico de enfermagem e ACS são obrigatórios; nutricionista, psicólogo e fisioterapeuta compõem equipes multiprofissionais (antigo NASF, atual eMulti), não a eSF.\n\nPodendo fazer parte nutricionista e psicólogo (C): esses profissionais não são previstos na eSF, e sim nas equipes multiprofissionais.\n\nSem ACS (D): o ACS é integrante obrigatório da eSF.",
    "reference": "Ministério da Saúde – Política Nacional de Atenção Básica (Portaria nº 2.436/2017)",
    "tags": [
      "estratégia saúde da família",
      "PNAB",
      "atenção primária",
      "saúde coletiva"
    ],
    "tip": "eSF: médico, enfermeiro, técnico/auxiliar de enfermagem e ACS; ACE e saúde bucal opcionais."
  }
];
