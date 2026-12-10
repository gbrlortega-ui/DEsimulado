import { Question } from '../types';

// Mackenzie 2026 (Mackenzie – PR) — residência médica (acesso direto).
// 100 questões, 5 alternativas. Gabarito conferido no gabarito comentado do AjudaMédico;
// explicações e comentários com texto próprio.

export const MACKENZIE_2026_QUESTIONS: Question[] = [
  {
    "id": "mackenzie2026-1",
    "topography": "2.1",
    "topic": "Fibrose pulmonar",
    "module": "Clínica Médica",
    "text": "Mulher, 34 anos, apresenta tosse seca e dispneia há 8 semanas, associadas à lesão cutânea infiltrada em asa nasal sugestiva de lúpus pérnio. Nega febre, calafrios e sudorese noturna. Radiografia de tórax sugestiva de alargamento da região hilar, complementada por tomografia computadorizada de tórax, que revela linfadenopatia mediastinal e nódulos com distribuição perilinfática nos lobos superiores.\n\nA prova de função pulmonar foi compatível com distúrbio restritivo leve. Na sequência da investigação, realizou-se broncoscopia com EBUS: o lavado broncoalveolar (BAL) foi negativo para BAAR, GeneXpert e prata-metenamina de Grocott (GMS).\n\nA punção aspirativa transbrônquica guiada por EBUS (EBUS-TBNA) de linfonodo mediastinal demonstrou granulomas epitelioides não caseosos, com células gigantes multinucleadas e ausência de necrose.\n\nCom base nos dados clínicos, radiológicos e histopatológicos, o diagnóstico mais provável é de",
    "options": [
      "tuberculose pulmonar.",
      "histoplasmose disseminada.",
      "poliarterite nodosa (PAN).",
      "sarcoidose pulmonar.",
      "carcinoma broncogênico."
    ],
    "correctAnswer": 3,
    "explanation": "Quadro subagudo em mulher jovem, sem sintomas constitucionais, com lúpus pérnio (lesão cutânea típica), linfadenopatia hilar/mediastinal bilateral e nódulos de distribuição perilinfática nos lobos superiores. O EBUS-TBNA mostrou granulomas epitelioides não caseosos, e as pesquisas de micobactérias e fungos foram negativas. Clínica, imagem e histologia compatíveis, com exclusão de outras granulomatoses, fecham o diagnóstico de sarcoidose pulmonar.",
    "commentary": "Tuberculose pulmonar (A): o granuloma costuma ter necrose caseosa, há sintomas constitucionais e o lavado foi negativo para BAAR e GeneXpert.\n\nHistoplasmose disseminada (B): cursa com febre, perda de peso e imunossupressão; a coloração de Grocott foi negativa.\n\nPoliarterite nodosa (C): vasculite de médios vasos que poupa o pulmão e não forma granulomas.\n\nCarcinoma broncogênico (E): não explica lúpus pérnio nem granulomas não caseosos; a biópsia não mostrou células neoplásicas.",
    "reference": "ATS Clinical Practice Guideline: Diagnosis and Detection of Sarcoidosis (2020); SBPT – Consenso Brasileiro de Sarcoidose",
    "tags": [
      "sarcoidose",
      "lúpus pérnio",
      "granuloma não caseoso",
      "EBUS",
      "doença pulmonar intersticial"
    ],
    "tip": "Linfonodo hilar bilateral + lúpus pérnio + granuloma não caseoso = sarcoidose."
  },
  {
    "id": "mackenzie2026-2",
    "topography": "4.1",
    "topic": "Glomerulonefrite",
    "module": "Clínica Médica",
    "text": "A nefropatia por IgA é uma das formas mais comuns de glomerulonefrite no mundo. Pode ocorrer em qualquer faixa etária, mas apresenta maior incidência entre a segunda e a terceira décadas de vida. O achado característico é a demonstração, na imunofluorescência da biópsia renal, de depósitos de IgA na região mesangial.\n\nEm relação ao tema, avalie as afirmativas a seguir.\nI. A hematúria microscópica é característica da doença, sendo tipicamente dismórfica à sedimentoscopia.\nII. Episódios de hematúria macroscópica podem ocorrer em associação com infecções de vias aéreas superiores.\nIII. A síndrome nefrótica constitui uma apresentação frequente da doença.\n\n\nEstá correto o que se afirma em",
    "options": [
      "I, II e III.",
      "I e II, apenas.",
      "II, apenas.",
      "I e III, apenas.",
      "I, apenas."
    ],
    "correctAnswer": 1,
    "explanation": "A nefropatia por IgA é a glomerulonefrite primária mais comum. Hematúria microscópica dismórfica (origem glomerular) é o achado característico (I correta). Os episódios de hematúria macroscópica surgem tipicamente 1–3 dias após infecção de vias aéreas superiores — a chamada hematúria sinfaringítica (II correta). A síndrome nefrótica é apresentação rara; a proteinúria costuma ser subnefrótica (III incorreta).",
    "commentary": "I, II e III (A): a III está errada — síndrome nefrótica é incomum na nefropatia por IgA.\n\nII, apenas (C) e I, apenas (E): deixam de fora uma afirmativa correta.\n\nI e III (D): inclui a III, que é falsa, e exclui a II, que descreve a apresentação clássica.",
    "reference": "KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases",
    "tags": [
      "nefropatia por IgA",
      "glomerulonefrite",
      "hematúria",
      "doença de Berger"
    ],
    "tip": "IgA: hematúria 1–3 dias após IVAS (sinfaringítica); GNPE: 2–3 semanas depois."
  },
  {
    "id": "mackenzie2026-3",
    "topography": "2.2",
    "topic": "Valvopatias",
    "module": "Clínica Médica",
    "text": "Com relação à Semiologia Cardíaca, avalie as afirmativas a seguir e assinale (V) para a afirmativa verdadeira e (F) para a falsa.\n( ) Na estenose aórtica, o sopro é sistólico em diamante (crescendo–decrescendo), audível principalmente no foco aórtico, com irradiação típica para a fúrcula e as carótidas, podendo estar associado ao fenômeno de Gallavardin, presença de B4 e pulso parvus et tardus.\n( ) Na insuficiência aórtica, o sopro é diastólico aspirativo, melhor audível no foco aórtico acessório, com o paciente sentado e inclinado para frente (anteflexão do tronco) e em expiração forçada, com intensidade aumentada pela manobra de handgrip, podendo estar associado à B3, ao sopro de Austin Flint e a pulso em martelo d’água (Corrigan).\n( ) Na cardiomiopatia hipertrófica, o sopro é sistólico, audível em bordo esternal inferior esquerdo, com intensidade que aumenta durante a manobra de Valsalva ou ortostatismo e diminui com o agachamento, podendo estar associado à B4 e à presença de pulso bisferiens.\n\nAs afirmativas são, respectivamente,",
    "options": [
      "V – V – F.",
      "V – F – V.",
      "V – V – V.",
      "F – V – V.",
      "F – F – V."
    ],
    "correctAnswer": 2,
    "explanation": "As três descrições estão corretas. Estenose aórtica: sopro sistólico ejetivo em diamante no foco aórtico, irradiado para carótidas e fúrcula, com fenômeno de Gallavardin (irradiação para o ápice), B4 e pulso parvus et tardus. Insuficiência aórtica: sopro diastólico aspirativo, melhor no foco aórtico acessório com o paciente sentado, inclinado para frente e em expiração; o handgrip aumenta a pós-carga e o refluxo; pode haver B3, sopro de Austin Flint e pulso em martelo d'água. Cardiomiopatia hipertrófica obstrutiva: sopro sistólico na borda esternal esquerda que aumenta com Valsalva e ortostatismo (menor pré-carga) e diminui com agachamento; B4 e pulso bisferiens são achados possíveis.",
    "commentary": "V – V – F (A) e V – F – V (B): marcam como falsa uma afirmativa correta.\n\nF – V – V (D) e F – F – V (E): a descrição da estenose aórtica está correta, inclusive o fenômeno de Gallavardin.",
    "reference": "Porto CC – Semiologia Médica, 8ª ed.; Braunwald's Heart Disease, 12ª ed.",
    "tags": [
      "semiologia cardíaca",
      "sopros cardíacos",
      "estenose aórtica",
      "insuficiência aórtica",
      "cardiomiopatia hipertrófica"
    ],
    "tip": "CMH é o sopro que cresce com Valsalva/ortostatismo e cai com agachamento/handgrip."
  },
  {
    "id": "mackenzie2026-4",
    "topography": "9",
    "topic": "Síndrome de lise tumoral",
    "module": "Clínica Médica",
    "text": "A Síndrome de Lise Tumoral representa uma emergência metabólica potencialmente fatal no paciente oncológico, sendo classicamente associada a terapias que induzem rápida destruição celular.\n\nSobre a Síndrome de Lise Tumoral, assinale a afirmativa correta.",
    "options": [
      "A alcalinização urinária é uma medida preventiva amplamente recomendada para reduzir a deposição de cristais renais.",
      "A rasburicase atua corrigindo distúrbios como hipocalcemia e hipermagnesemia, sendo indicada principalmente nesses contextos.",
      "O tratamento inicial da Leucemia Linfoblástica Aguda e do Linfoma de Burkitt raramente leva à Síndrome de Lise Tumoral, sendo considerada uma complicação incomum.",
      "A insuficiência renal aguda associada à Síndrome de Lise tumoral pode resultar dos efeitos combinados da hiperuricemia e da hiperfosfatemia sobre os rins.",
      "Hipercalcemia e hipocalemia fazem parte dos critérios diagnósticos laboratoriais obrigatórios da Síndrome de Lise Tumoral."
    ],
    "correctAnswer": 3,
    "explanation": "Na síndrome de lise tumoral, a liberação de conteúdo intracelular causa hiperuricemia, hiperfosfatemia, hipercalemia e hipocalcemia secundária. A lesão renal aguda resulta da precipitação de cristais de ácido úrico e de fosfato de cálcio nos túbulos, somada a alterações hemodinâmicas — exatamente o que afirma a alternativa D.",
    "commentary": "Alcalinização urinária (A): não é mais recomendada; favorece a precipitação de fosfato de cálcio e de xantina.\n\nRasburicase (B): é uma urato-oxidase que degrada o ácido úrico; não corrige cálcio nem magnésio.\n\nLLA e Burkitt (C): são justamente as neoplasias de maior risco, pela alta taxa de proliferação e quimiossensibilidade.\n\nHipercalcemia e hipocalemia (E): os critérios de Cairo-Bishop incluem hipocalcemia e hipercalemia, o oposto.",
    "reference": "Cairo MS, Bishop M. Tumour lysis syndrome: new therapeutic strategies and classification. Br J Haematol 2004; NCCN/ASCO – recomendações para síndrome de lise tumoral",
    "tags": [
      "síndrome de lise tumoral",
      "emergência oncológica",
      "hiperuricemia",
      "rasburicase",
      "lesão renal aguda"
    ],
    "tip": "SLT: tudo sobe (K, P, ácido úrico), menos o cálcio."
  },
  {
    "id": "mackenzie2026-5",
    "topography": "2.2",
    "topic": "Insuficiência cardíaca",
    "module": "Clínica Médica",
    "text": "Um homem de 60 anos comparece à consulta de acompanhamento. Ele tem histórico de hipertensão arterial e insuficiência cardíaca com fração de ejeção reduzida (FEVE = 35%). Usa atualmente enalapril e metoprolol. Há três meses, seu médico introduziu uma novo medicamento para melhorar o controle pressórico e reduzir os sintomas de congestão.\n\nDesde então, o paciente relata dor e aumento do volume mamário bilateral, que lhe causa constrangimento. Nega secreção pelo mamilo, alterações cutâneas ou dor em outras regiões. O exame físico mostra pressão arterial de 122/70 mmHg, frequência cardíaca de 66 bpm, melhora do edema de membros inferiores e testículos sem alterações.\n\nO mecanismo de ação do medicamento mais provavelmente responsável pelo efeito adverso descrito, é",
    "options": [
      "antagonista do receptor de aldosterona.",
      "antagonista do receptor de angiotensina II.",
      "bloqueador beta-1 adrenérgico.",
      "inibidor do cotransportador sódio-glicose 2 (SGLT2).",
      "bloqueador do canal de cálcio tipo L."
    ],
    "correctAnswer": 0,
    "explanation": "Paciente com ICFEr que recebeu nova droga com melhora da congestão e da PA e passou a ter ginecomastia dolorosa bilateral: o responsável é a espironolactona, antagonista do receptor mineralocorticoide. Por ser pouco seletiva, ela também bloqueia o receptor androgênico e aumenta a conversão periférica de testosterona em estradiol, causando ginecomastia. A troca por eplerenona (mais seletiva) costuma resolver.",
    "commentary": "Antagonista do receptor de angiotensina II (B): não causa ginecomastia; além disso, não se associa BRA a IECA.\n\nBetabloqueador β1 (C): o paciente já usava metoprolol antes do sintoma.\n\nInibidor de SGLT2 (D): efeitos típicos são infecção genital e depleção de volume, não ginecomastia.\n\nBloqueador de canal de cálcio tipo L (E): não é droga para ICFEr e não causa ginecomastia (edema é o efeito clássico das di-hidropiridinas).",
    "reference": "Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda – SBC, 2018 (atualização 2021)",
    "tags": [
      "insuficiência cardíaca",
      "espironolactona",
      "ginecomastia",
      "efeitos adversos de medicamentos"
    ],
    "tip": "Ginecomastia em ICFEr = espironolactona; trocar por eplerenona."
  },
  {
    "id": "mackenzie2026-6",
    "topography": "1.1",
    "module": "Clínica Médica",
    "text": "Durante o exame neurológico de um paciente adulto, foram observados:\n• estrabismo divergente ao teste de motricidade ocular;\n• assimetria da mímica facial;\n• elevação assimétrica do palato mole à fonação.\n\nCom base nesses achados de nervos cranianos, avalie as afirmativas a seguir.\nI. A paralisia do III par craniano pode cursar com estrabismo divergente, podendo estar associada à ptose e à midríase.\nII. Na lesão central do VII par craniano, ocorre acometimento de toda a hemiface ipsilateral; já a lesão periférica tende a poupar os movimentos da musculatura frontal e o fechamento ocular.\nIII. O comprometimento dos nervos IX e X pode se manifestar por elevação assimétrica do palato e alteração da voz (disfonia).\n\n\nEstá correto o que se afirma em",
    "options": [
      "I e II, apenas.",
      "II e III, apenas.",
      "I e III, apenas.",
      "I, II e III.",
      "I, apenas."
    ],
    "correctAnswer": 2,
    "explanation": "I correta: a paralisia do III par deixa o olho desviado para baixo e para fora (estrabismo divergente), com ptose e, quando há compressão das fibras parassimpáticas, midríase. II incorreta: está invertida — a lesão periférica (do núcleo ou do nervo) acomete toda a hemiface, inclusive a testa; a central (supranuclear) poupa o terço superior, que tem inervação cortical bilateral. III correta: lesão de IX e X causa elevação assimétrica do palato (desvio da úvula para o lado são) e disfonia/disfagia.",
    "commentary": "I e II (A), II e III (B) e I, II e III (D): incluem a II, que troca lesão central por periférica.\n\nI, apenas (E): deixa de fora a III, que está correta.",
    "reference": "Campbell WW – DeJong: O Exame Neurológico, 8ª ed.",
    "tags": [
      "nervos cranianos",
      "paralisia facial",
      "paralisia do III par",
      "exame neurológico"
    ],
    "tip": "Paralisia facial que pega a testa = periférica."
  },
  {
    "id": "mackenzie2026-7",
    "module": "Clínica Médica",
    "text": "Uma mulher de 45 anos procura atendimento ambulatorial por dificuldade progressiva para deambular, nos últimos 4 meses. Refere parestesia em mãos e pés, associada a tropeços frequentes e dificuldade para realizar movimentos finos, como abotoar roupas.\n\nHá cerca de um ano apresenta esteatorreia crônica e episódios ocasionais de distensão abdominal, ainda em investigação. Relata perda ponderal discreta de 3 kg, apesar de apetite preservado (IMC: 25 kg/m²). Ao exame físico, observa-se redução da sensibilidade vibratória e da propriocepção em todos os membros, força muscular discretamente diminuída de forma difusa, marcha de base alargada com sinal de Romberg positivo e reflexos reduzidos nos membros inferiores. Exames laboratoriais de rotina mostram hemoglobina, eletrólitos e glicemia dentro da normalidade.\n\nUma causa provável para os achados descritos é a deficiência da vitamina",
    "options": [
      "A.",
      "C.",
      "D.",
      "E.",
      "K."
    ],
    "correctAnswer": 3,
    "explanation": "Esteatorreia crônica indica má absorção de gorduras e, com ela, das vitaminas lipossolúveis (A, D, E, K). O quadro neurológico — ataxia sensitiva com perda de propriocepção e vibração, Romberg positivo, arreflexia e neuropatia periférica, sem anemia — é a síndrome espinocerebelar típica da deficiência de vitamina E, que protege as membranas neuronais da peroxidação lipídica.",
    "commentary": "Vitamina A (A): causa cegueira noturna, xeroftalmia e hiperceratose, não ataxia.\n\nVitamina C (B): é hidrossolúvel; o escorbuto dá sangramento gengival, petéquias perifoliculares e má cicatrização.\n\nVitamina D (C): causa osteomalácia, dor óssea e fraqueza proximal, não perda proprioceptiva.\n\nVitamina K (E): causa sangramentos por deficiência de fatores II, VII, IX e X.",
    "reference": "Harrison's Principles of Internal Medicine, 21ª ed. – Deficiências vitamínicas",
    "tags": [
      "deficiência de vitamina E",
      "má absorção",
      "ataxia sensitiva",
      "vitaminas lipossolúveis",
      "neuropatia periférica"
    ],
    "tip": "Má absorção + ataxia com Romberg + sem anemia = vitamina E (com anemia megaloblástica, pensar em B12)."
  },
  {
    "id": "mackenzie2026-8",
    "topography": "4.1",
    "topic": "Lesão renal aguda",
    "module": "Clínica Médica",
    "text": "Um homem de 75 anos apresenta deterioração progressiva da função renal acompanhada de alterações cutâneas, três semanas após ter sido submetido a reparo eletivo de aneurisma de aorta abdominal. Tem antecedentes de hipertensão arterial, tabagismo e doença arterial periférica.\n\nO exame físico revela livedo reticularis em membros inferiores e dor em pododáctilos com coloração azulada, apesar de pulsos periféricos palpáveis. A investigação laboratorial mostra elevação progressiva da creatinina sérica e eosinofilia.\n\nA urinálise evidencia discreta leucocitúria, sem proteinúria significativa. A biópsia renal mostra fendas alongadas, em forma de agulhas, e vazias no interior de arteríolas ocluídas. Nesse caso, o diagnóstico mais provável é",
    "options": [
      "ateroembolismo (embolização por cristais de colesterol).",
      "embolia gordurosa.",
      "infarto renal agudo por trombose arterial.",
      "embolia pulmonar.",
      "vasculite leucocitoclástica."
    ],
    "correctAnswer": 0,
    "explanation": "Idoso aterosclerótico que, semanas após manipulação da aorta, desenvolve livedo reticular, dedos azulados com pulsos palpáveis (síndrome do dedo azul), piora renal progressiva e eosinofilia. A biópsia com fendas vazias em forma de agulha nas arteríolas corresponde aos cristais de colesterol dissolvidos no processamento: é a doença ateroembólica (embolização por cristais de colesterol).",
    "commentary": "Embolia gordurosa (B): ocorre 24–72 h após fratura de ossos longos, com petéquias, hipoxemia e confusão mental.\n\nInfarto renal por trombose (C): causa dor lombar aguda, hematúria e LDH elevado, sem livedo, eosinofilia ou fendas de colesterol.\n\nEmbolia pulmonar (D): não explica as lesões cutâneas nem a histologia renal.\n\nVasculite leucocitoclástica (E): dá púrpura palpável e inflamação neutrofílica da parede vascular, não cristais intraluminais.",
    "reference": "Harrison's Principles of Internal Medicine, 21ª ed. – Doença renal ateroembólica",
    "tags": [
      "doença ateroembólica",
      "embolia de colesterol",
      "lesão renal aguda",
      "livedo reticular",
      "eosinofilia"
    ],
    "tip": "Manipulação arterial + livedo + dedo azul com pulso + eosinofilia = embolia de colesterol."
  },
  {
    "id": "mackenzie2026-9",
    "topography": "1.1",
    "topic": "AVC",
    "module": "Clínica Médica",
    "text": "Mulher de 60 anos, com longa história de hipertensão arterial mal controlada e tabagismo, é levada ao pronto-socorro após desenvolver cefaleia súbita, intensa, descrita como “a pior de sua vida”, durante subida de escada. Logo após o início da dor, apresentou breve perda de consciência.\n\nNo momento da avaliação, encontra-se sonolenta, com fotofobia, cefaleia difusa intensa e rigidez de nuca. O exame neurológico não identificou déficit focal. Sinais vitais: PA 186 x 106 mmHg e FC 88 bpm. A tomografia computadorizada de crânio sem contraste foi inconclusiva. A punção lombar revelou líquor xantocrômico, com aumento difuso do número de hemácias em todos os tubos coletados.\n\nAssinale o mecanismo mais provável para a condição apresentada.",
    "options": [
      "Angiopatia amiloide cerebral.",
      "Trombose de seio venoso intracraniano.",
      "Ruptura de aneurisma sacular cerebral.",
      "Ruptura de veias de ponte.",
      "Ruptura de artéria meníngea."
    ],
    "correctAnswer": 2,
    "explanation": "Cefaleia súbita e explosiva (\"a pior da vida\") durante esforço, com perda transitória da consciência e rigidez de nuca, sugere hemorragia subaracnóidea. A TC pode ser normal em parte dos casos; o líquor com xantocromia e hemácias que não diminuem do primeiro ao último tubo confirma sangramento antigo no espaço subaracnóideo. Em adulto hipertenso e tabagista, a causa mais comum de HSA não traumática é a ruptura de aneurisma sacular.",
    "commentary": "Angiopatia amiloide (A): causa hemorragia intraparenquimatosa lobar em idosos.\n\nTrombose venosa cerebral (B): cefaleia mais progressiva, com hipertensão intracraniana, convulsões e déficits; não é a causa típica de HSA aguda com esse líquor.\n\nRuptura de veias em ponte (D): causa hematoma subdural, geralmente após trauma.\n\nRuptura da artéria meníngea média (E): causa hematoma extradural pós-traumático, com intervalo lúcido.",
    "reference": "AHA/ASA 2023 Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage",
    "tags": [
      "hemorragia subaracnóidea",
      "aneurisma cerebral",
      "cefaleia em trovoada",
      "xantocromia"
    ],
    "tip": "Xantocromia + hemácias constantes nos tubos = HSA verdadeira, não punção traumática."
  },
  {
    "id": "mackenzie2026-10",
    "topography": "9",
    "module": "Clínica Médica",
    "text": "Uma mulher de 30 anos procura o pronto-socorro devido a episódios recorrentes de cólicas abdominais, intensificados nos últimos dias, acompanhados de fadiga persistente. Refere ainda episódios ocasionais de dormência em mãos e pés, além de dificuldade de concentração. Recentemente, tratou infecção de vias aéreas com antibióticos e analgésicos. Nega febre, vômitos, diarreia, icterícia, mialgia ou alteração do hábito intestinal. Não faz uso de álcool nem tabaco, e segue dieta restritiva para controle de peso.\n\nAo exame, apresenta-se ansiosa, porém orientada. O abdome é discretamente doloroso à palpação profunda, sem sinais de irritação peritoneal. O exame neurológico mostra redução da sensibilidade dolorosa em distribuição tipo “bota e luva”. Exames laboratoriais revelam hiponatremia leve, albumina normal e ausência de proteinúria. Apesar de negar queixas urinárias irritativas, a paciente relata episódios frequentes de escurecimento da coloração da urina.\n\nO exame complementar mais adequado para confirmar a hipótese diagnóstica inicial é realizar",
    "options": [
      "dosagem sérica de C4 e inibidor de C1.",
      "dosagem urinária de porfobilinogênio (PBG).",
      "pesquisa de anticorpos anti-RNP.",
      "pesquisa de anticorpos anti-GAD.",
      "eletroforese de proteínas urinárias."
    ],
    "correctAnswer": 1,
    "explanation": "Mulher jovem com dor abdominal em cólica sem peritonite, neuropatia periférica, alterações psíquicas, hiponatremia e urina que escurece, desencadeados por medicamentos e dieta restritiva (jejum): é a apresentação clássica da porfiria aguda intermitente. O exame de triagem/confirmação na crise é a dosagem de porfobilinogênio (PBG) urinário, que está muito elevado.",
    "commentary": "C4 e inibidor de C1 (A): investigam angioedema hereditário, que causa edema e dor abdominal, mas não neuropatia nem urina escura.\n\nAnti-RNP (C): marcador da doença mista do tecido conjuntivo.\n\nAnti-GAD (D): associado a diabetes tipo 1 autoimune e síndrome da pessoa rígida.\n\nEletroforese de proteínas urinárias (E): pesquisa proteína de Bence Jones (mieloma); a paciente não tem proteinúria.",
    "reference": "Balwani M et al. Acute hepatic porphyrias: Recommendations for evaluation and long-term management. Hepatology 2017",
    "tags": [
      "porfiria aguda intermitente",
      "dor abdominal",
      "neuropatia periférica",
      "hiponatremia",
      "porfobilinogênio"
    ],
    "tip": "Dor abdominal + neuropatia + psiquiatria + urina escura após droga/jejum = porfiria; pedir PBG urinário."
  },
  {
    "id": "mackenzie2026-11",
    "topography": "6.1",
    "topic": "Vasculites",
    "module": "Clínica Médica",
    "text": "Um homem de 39 anos procura atendimento ambulatorial por congestão nasal persistente e dor facial há 6 meses. Nas últimas semanas, passou a apresentar tosse com hemoptise e dispneia progressiva. Refere também febre baixa recorrente, fadiga e perda de 5 kg nesse período.\n\nAo exame físico, observam-se úlceras na mucosa nasal, estertores crepitantes difusos em ambos os pulmões e púrpura palpável nos membros inferiores. Os exames laboratoriais revelam anemia normocítica, creatinina de 2,3 mg/dL e hematúria com cilindros hemáticos. A radiografia de tórax evidencia múltiplos nódulos, alguns cavitados, associados a opacidades bilaterais em regiões hilo pulmonares.\n\nEsses achados sugerem, entre as hipóteses diagnósticas, uma vasculite primária associada a autoanticorpos dirigidos contra antígenos, que estão presentes no seguinte tipo celular:",
    "options": [
      "células parietais gástricas.",
      "pneumócitos tipo II.",
      "neutrófilos.",
      "plaquetas.",
      "células da junção neuromuscular."
    ],
    "correctAnswer": 2,
    "explanation": "Acometimento de vias aéreas superiores (sinusopatia, úlceras nasais), pulmão (nódulos cavitados, hemoptise) e rim (glomerulonefrite com cilindros hemáticos), com púrpura palpável e sintomas constitucionais: granulomatose com poliangeíte (Wegener). É uma vasculite associada a ANCA, autoanticorpos dirigidos contra antígenos do citoplasma dos neutrófilos — principalmente a proteinase 3 (c-ANCA).",
    "commentary": "Células parietais gástricas (A): alvo dos anticorpos da anemia perniciosa.\n\nPneumócitos tipo II (B): não são alvo de autoanticorpos nas vasculites; a síndrome de Goodpasture tem anticorpo contra a membrana basal (colágeno IV).\n\nPlaquetas (D): alvo de anticorpos na trombocitopenia imune.\n\nJunção neuromuscular (E): alvo dos anticorpos antirreceptor de acetilcolina na miastenia gravis.",
    "reference": "Chung SA et al. 2021 ACR/Vasculitis Foundation Guideline for the Management of ANCA-Associated Vasculitis",
    "tags": [
      "granulomatose com poliangeíte",
      "vasculite",
      "ANCA",
      "síndrome pulmão-rim"
    ],
    "tip": "Nariz + pulmão cavitado + rim = GPA; c-ANCA (anti-PR3) contra antígenos do neutrófilo."
  },
  {
    "id": "mackenzie2026-12",
    "topography": "3.2",
    "topic": "Hepatites virais",
    "module": "Clínica Médica",
    "text": "Um homem de 28 anos vem à consulta para avaliação clínica e traz dúvidas em relação a exames pré-admissionais recentes. Refere sentir-se bem e estar assintomático. Nega história prévia de icterícia, uso de drogas intravenosas ou transfusão sanguínea.\n\nA sorologia para hepatite B revelou:\n• HBsAg: negativo;\n• Anti-HBs: positivo;\n• Anti-HBc: negativo;\n• HBeAg: negativo;\n• Anti-HBe: negativo.\n\nDentre as opções a seguir, assinale a que melhor descreve a situação sorológica desse paciente em relação à hepatite B.",
    "options": [
      "Infecção aguda pelo vírus da hepatite B.",
      "Infecção crônica pelo vírus da hepatite B.",
      "Infecção prévia resolvida por hepatite B.",
      "História de vacinação contra hepatite B.",
      "Suscetibilidade à infecção pelo vírus da hepatite B."
    ],
    "correctAnswer": 3,
    "explanation": "Anti-HBs isolado positivo, com HBsAg e anti-HBc negativos, indica imunidade conferida pela vacina: a vacina contém apenas o antígeno de superfície e não gera anti-HBc. Na imunidade por infecção resolvida, o anti-HBc total seria positivo.",
    "commentary": "Infecção aguda (A): teria HBsAg positivo e anti-HBc IgM positivo.\n\nInfecção crônica (B): HBsAg positivo por mais de 6 meses e anti-HBc positivo.\n\nInfecção prévia resolvida (C): anti-HBs positivo com anti-HBc total positivo.\n\nSuscetibilidade (E): todos os marcadores seriam negativos.",
    "reference": "Ministério da Saúde – PCDT de Hepatite B e Coinfecções, 2023",
    "tags": [
      "hepatite B",
      "sorologia",
      "vacinação",
      "anti-HBs"
    ],
    "tip": "Anti-HBs sozinho = vacina; anti-HBs + anti-HBc = cura de infecção."
  },
  {
    "id": "mackenzie2026-13",
    "topography": "2.1",
    "topic": "Câncer de pulmão",
    "module": "Clínica Médica",
    "text": "Um homem de 70 anos procura atendimento ambulatorial devido à tosse persistente e a uma fadiga, nos últimos 3 meses. Relata também perda de peso não intencional e alguns episódios de tosse acompanhados de hemoptise. É tabagista crônico, com carga de 45 maços/ano.\n\nNega febre ou infecções respiratórias recentes.\n\nAo exame físico, observa-se redução do murmúrio vesicular no terço superior do hemitórax direito.\n\nA tomografia de tórax evidencia massa cavitada localizada no lobo superior direito. Foi agendada broncoscopia para investigação diagnóstica complementar.\n\nExames laboratoriais revelam:\n• Hemoglobina: 13,4 g/dL (VR: 13,5–17,5 g/dL);\n• Leucócitos: 7.200/mm³ (VR: 4.000–11.000/mm³);\n• Plaquetas: 275.000/mm³ (VR: 150.000–450.000/mm³);\n• Sódio sérico: 139 mEq/L (VR: 135–145 mEq/L);\n• Potássio sérico: 4,1 mEq/L (VR: 3,5–5,0 mEq/L);\n• Cálcio sérico: 12,5 mg/dL (VR: 8,5–10,5 mg/dL);\n• Albumina sérica: 4,0g/dl (VR: 3,5-5,0 g/dL);\n• Paratormônio: 5 pg/mL (VR: 15–65 pg/mL);\n• Creatinina sérica: 0,9 mg/dL (VR: 0,7–1,3 mg/dL).\n\nCom base nesse quadro clínico, o diagnóstico mais provável é",
    "options": [
      "carcinoma de pequenas células de pulmão.",
      "tumor carcinoide brônquico.",
      "mesotelioma pleural.",
      "hamartoma pulmonar.",
      "carcinoma escamoso de pulmão."
    ],
    "correctAnswer": 4,
    "explanation": "Tabagista pesado com massa cavitada central/lobo superior e hipercalcemia com PTH suprimido: hipercalcemia humoral da malignidade, mediada por PTHrP. Entre os tumores de pulmão, o carcinoma escamoso (epidermoide) é o que mais produz PTHrP e também o que mais cavita.",
    "commentary": "Carcinoma de pequenas células (A): associa-se a SIADH (hiponatremia) e síndrome de Cushing ectópica; o sódio está normal.\n\nTumor carcinoide (B): geralmente endobrônquico, em pacientes mais jovens, com síndrome carcinoide rara.\n\nMesotelioma (C): tumor pleural ligado ao asbesto, com derrame pleural, não massa cavitada.\n\nHamartoma (D): nódulo benigno, com calcificação em pipoca, sem hipercalcemia.",
    "reference": "Harrison's Principles of Internal Medicine, 21ª ed. – Síndromes paraneoplásicas; INCA – Câncer de pulmão",
    "tags": [
      "câncer de pulmão",
      "carcinoma escamoso",
      "hipercalcemia",
      "PTHrP",
      "síndrome paraneoplásica"
    ],
    "tip": "Escamoso = cavita e faz hipercalcemia (PTHrP); pequenas células = SIADH e Cushing."
  },
  {
    "id": "mackenzie2026-14",
    "topography": "3.1",
    "topic": "Diarreia aguda",
    "module": "Clínica Médica",
    "text": "Uma mulher de 60 anos procura o pronto-socorro com quadro de dor abdominal tipo cólica em quadrante inferior e diarreia há quatro dias. Refere de seis a sete evacuações diárias, aquosas, sem muco ou sangue. Relata náuseas, mas sem vômitos ou febre. Os sintomas iniciaram cerca de uma semana após o término de um tratamento de dez dias com clindamicina para abscesso dentário. Nega doenças intestinais prévias, viagens recentes ou contato com pessoas com sintomas semelhantes.\n\nNo exame físico, encontra-se afebril, com dor à palpação no quadrante inferior esquerdo, sem sinais de irritação peritoneal. Exames laboratoriais mostram função renal preservada e hemograma sem alterações significativas.\n\nDos agentes a seguir, assinale o mais provável responsável pelo quadro clínico dessa paciente.",
    "options": [
      "Escherichia coli enteroinvasiva.",
      "Shigella spp.",
      "Clostridium difficile.",
      "Salmonella enterica.",
      "Escherichia coli entero-hemorrágica."
    ],
    "correctAnswer": 2,
    "explanation": "Diarreia aquosa com cólica iniciada pouco depois de um curso de clindamicina, antibiótico classicamente associado à colite por Clostridioides (Clostridium) difficile. O uso recente de antibiótico altera a microbiota e permite a proliferação do agente produtor de toxinas A e B. Diagnóstico por pesquisa de toxina/PCR nas fezes e tratamento com vancomicina oral ou fidaxomicina.",
    "commentary": "E. coli enteroinvasiva (A) e Shigella (B): causam disenteria febril com muco e sangue, associada à exposição alimentar/fecal-oral.\n\nSalmonella (D): gastroenterite febril após alimento contaminado.\n\nE. coli entero-hemorrágica (E): diarreia sanguinolenta, risco de síndrome hemolítico-urêmica.",
    "reference": "IDSA/SHEA 2021 Focused Update Guidelines on Management of Clostridioides difficile Infection in Adults",
    "tags": [
      "infecção por Clostridioides difficile",
      "diarreia associada a antibiótico",
      "colite pseudomembranosa",
      "clindamicina"
    ],
    "tip": "Diarreia após antibiótico (sobretudo clindamicina) = C. difficile até prova em contrário."
  },
  {
    "id": "mackenzie2026-15",
    "topography": "3.1",
    "topic": "Úlcera péptica",
    "module": "Clínica Médica",
    "text": "Um homem de 39 anos procura atendimento devido à dor epigástrica em queimação e episódios de diarreia aquosa. Os sintomas vêm se mantendo há mais de um ano e pioram em jejum, apresentando melhora parcial com uso de antiácidos. Nos últimos três meses, houve piora dos sintomas preexistentes, associada a perda ponderal de 6 kg. O exame físico não revelou alterações relevantes.\n\nA endoscopia digestiva alta evidenciou múltiplas úlceras no duodeno e jejuno proximal.\n\nDiante desses achados endoscópicos, deve-se solicitar exame laboratorial de dosagem de",
    "options": [
      "peptídeo intestinal vasoativo (VIP).",
      "colecistocinina (CCK).",
      "polipeptídeo pancreático.",
      "somatostatina.",
      "gastrina sérica."
    ],
    "correctAnswer": 4,
    "explanation": "Úlceras pépticas múltiplas, em localização atípica (duodeno distal e jejuno), refratárias, associadas a diarreia (inativação da lipase pela acidez) sugerem síndrome de Zollinger-Ellison, causada por gastrinoma. O primeiro exame é a gastrina sérica em jejum (idealmente sem IBP); valores muito elevados com pH gástrico ácido, ou teste da secretina positivo, confirmam.",
    "commentary": "VIP (A): o VIPoma causa diarreia aquosa volumosa com hipocalemia e acloridria, sem úlceras.\n\nCCK (B), polipeptídeo pancreático (C) e somatostatina (D): não explicam úlceras múltiplas por hipersecreção ácida; o somatostatinoma cursa com diabetes, colelitíase e esteatorreia.",
    "reference": "NCCN Guidelines – Neuroendocrine and Adrenal Tumors, 2024",
    "tags": [
      "síndrome de Zollinger-Ellison",
      "gastrinoma",
      "úlcera péptica",
      "gastrina"
    ],
    "tip": "Úlceras múltiplas, jejunais, refratárias + diarreia = gastrinoma."
  },
  {
    "id": "mackenzie2026-16",
    "topography": "6.1",
    "topic": "Lúpus eritematoso sistêmico",
    "module": "Clínica Médica",
    "text": "Sobre as manifestações clínicas e laboratoriais do lúpus eritematoso sistêmico (LES), avalie as afirmativas a seguir.\nI. O envolvimento das membranas serosas, como pleurite ou pericardite, pode ocorrer como manifestação da doença.\nII. A trombocitose (plaquetas > 450.000/mm³) é considerada critério hematológico característico do LES.\nIII. A proteinúria persistente (> 0,5 g/24h) não é reconhecida como manifestação renal da doença.\n\n\nEstá correto o que se afirma em",
    "options": [
      "I, apenas.",
      "II, apenas.",
      "I e III, apenas.",
      "II e III, apenas.",
      "I e II, apenas."
    ],
    "correctAnswer": 0,
    "explanation": "Serosite (pleurite, pericardite) é manifestação reconhecida do LES e critério de classificação (I correta). O critério hematológico é a trombocitopenia (< 100.000/mm³), não a trombocitose (II incorreta). Proteinúria > 0,5 g/24 h é critério renal tanto no SLICC quanto no EULAR/ACR 2019 (III incorreta).",
    "commentary": "II, apenas (B), II e III (D) e I e II (E): incluem a II, mas o LES causa plaquetopenia.\n\nI e III (C): a III é falsa — proteinúria > 0,5 g/dia é a manifestação renal clássica e indica investigar nefrite lúpica.",
    "reference": "Aringer M et al. 2019 EULAR/ACR Classification Criteria for Systemic Lupus Erythematosus",
    "tags": [
      "lúpus eritematoso sistêmico",
      "critérios de classificação",
      "serosite",
      "nefrite lúpica"
    ],
    "tip": "LES: citopenias (leucopenia, linfopenia, plaquetopenia), nunca trombocitose."
  },
  {
    "id": "mackenzie2026-17",
    "topography": "3.4",
    "topic": "Câncer de pâncreas",
    "module": "Clínica Médica",
    "text": "Um homem de 64 anos procura atendimento ambulatorial por fadiga progressiva e perda ponderal não voluntária de 6 kg, nos últimos 2 meses. Relata náuseas ocasionais e desconforto abdominal difuso, sem relação com alimentação ou evacuação, e nega sangramentos. A filha notou coloração amarelada discreta na pele recentemente. Tabagista há 40 anos, faz uso ocasional de bebidas alcoólicas aos fins de semana.\n\nAo exame, apresenta icterícia, sem dor ou massas palpáveis. Exames laboratoriais mostram padrão colestático discreto. A tomografia abdominal evidencia lesão tumoral na cabeça do pâncreas com dilatação da via biliar. A biópsia por ultrassom endoscópico confirma adenocarcinoma pancreático.\n\nDos fatores a seguir, assinale o mais associado ao desenvolvimento desse tipo de tumor.",
    "options": [
      "Intolerância à lactose.",
      "Colelitíase.",
      "Tabagismo.",
      "Hipercalcemia.",
      "Síndrome do intestino irritável."
    ],
    "correctAnswer": 2,
    "explanation": "O tabagismo é o principal fator de risco modificável para adenocarcinoma de pâncreas, dobrando o risco. Outros fatores: obesidade, diabetes de longa data, pancreatite crônica, história familiar e síndromes hereditárias (BRCA2, Lynch, Peutz-Jeghers).",
    "commentary": "Intolerância à lactose (A) e síndrome do intestino irritável (E): não se associam a câncer de pâncreas.\n\nColelitíase (B): é fator de risco para câncer de vesícula biliar, não de pâncreas.\n\nHipercalcemia (D): causa pancreatite aguda, mas não é fator de risco reconhecido para o adenocarcinoma.",
    "reference": "INCA – Câncer de pâncreas; NCCN Guidelines – Pancreatic Adenocarcinoma",
    "tags": [
      "câncer de pâncreas",
      "tabagismo",
      "fatores de risco",
      "icterícia obstrutiva"
    ],
    "tip": "Pâncreas: tabagismo é o principal fator de risco modificável."
  },
  {
    "id": "mackenzie2026-18",
    "topography": "8",
    "topic": "Insuficiência adrenal",
    "module": "Clínica Médica",
    "text": "Mulher de 38 anos, com diagnóstico prévio de hipotireoidismo em uso de levotiroxina, com exames recentes (TSH e T4 livre) dentro da normalidade, procura atendimento ambulatorial por fadiga intensa, perda de 4 kg nos últimos 2 meses e náuseas recorrentes.\n\nAo exame físico, destaca-se hiperpigmentação difusa da pele, mais evidente em áreas expostas ao Sol. Nega febre, tosse ou sudorese noturna.\n\nOs exames laboratoriais revelam:\n• sódio sérico de 128 mEq/L;\n• potássio de 6,1 mEq/L;\n• cortisol plasmático matinal de 2 µg/dL (valor de referência: 5–25 µg/dL);\n• hemoglobina de 13,2 g/dL;\n• leucócitos totais normais com eosinofilia leve (800/µL);\n• proteína C-reativa dentro da normalidade.\n\nCom base nesses achados, a fisiopatologia mais provável da condição apresentada é",
    "options": [
      "a supressão crônica do eixo hipotálamo-hipófise-adrenal por uso de glicocorticoides exógenos.",
      "a destruição autoimune da adrenal com perda de secreção de glicocorticoides e mineralocorticoides.",
      "a produção ectópica de ACTH por neoplasia neuroendócrina.",
      "a redução da secreção de ACTH pela hipófise anterior.",
      "o defeito congênito na conversão de colesterol em pregnenolona."
    ],
    "correctAnswer": 1,
    "explanation": "Fadiga, perda de peso, náuseas, hiperpigmentação, hiponatremia, hipercalemia, eosinofilia e cortisol matinal muito baixo indicam insuficiência adrenal primária (doença de Addison). A hiperpigmentação vem do ACTH elevado (POMC), e a hipercalemia mostra deficiência também de aldosterona, típica da lesão da própria adrenal. Em mulher com hipotireoidismo autoimune, a causa mais provável é a adrenalite autoimune (síndrome poliglandular autoimune tipo 2).",
    "commentary": "Supressão por corticoide exógeno (A) e redução de ACTH hipofisário (D): causam insuficiência adrenal secundária/terciária, sem hiperpigmentação e sem hipercalemia (aldosterona preservada).\n\nACTH ectópico (C): causa hipercortisolismo, com cortisol alto e hipocalemia.\n\nDefeito na conversão de colesterol em pregnenolona (E): hiperplasia adrenal congênita lipoide, que se manifesta no período neonatal.",
    "reference": "Bornstein SR et al. Diagnosis and Treatment of Primary Adrenal Insufficiency: An Endocrine Society Clinical Practice Guideline, 2016",
    "tags": [
      "insuficiência adrenal",
      "doença de Addison",
      "hiperpigmentação",
      "hipercalemia",
      "síndrome poliglandular autoimune"
    ],
    "tip": "Hiperpigmentação + hipercalemia = insuficiência adrenal primária."
  },
  {
    "id": "mackenzie2026-19",
    "topography": "6.1",
    "topic": "Esclerose sistêmica",
    "module": "Clínica Médica",
    "text": "Uma mulher de 35 anos apresenta episódios recorrentes de mudança de coloração e dor nos dedos das mãos, ao serem expostos ao frio. Refere que os dedos ficam inicialmente pálidos e dormentes, depois arroxeados, tornando-se em seguida eritematosos e dolorosos.\n\nRelata, ainda, fadiga, rigidez em mãos e punhos, pirose e disfagia de condução para alimentos sólidos. Ao exame, observa-se espessamento cutâneo na região das mãos, com esclerodactilia e redução da abertura oral. O exame físico pulmonar, cardiovascular e abdominal é normal. Exames laboratoriais revelam fator antinuclear (ANA) positivo, com padrão centromérico na imunofluorescência.\n\nO diagnóstico mais provável é",
    "options": [
      "lúpus eritematoso sistêmico.",
      "miastenia gravis.",
      "polimiosite.",
      "esclerose sistêmica cutânea limitada.",
      "hipotireoidismo de Hashimoto."
    ],
    "correctAnswer": 3,
    "explanation": "Raynaud trifásico, esclerodactilia, espessamento cutâneo restrito às mãos, dismotilidade esofágica (pirose e disfagia), microstomia e anticorpo anticentrômero: esclerose sistêmica cutânea limitada (antiga síndrome CREST). O anticentrômero é o marcador típico dessa forma; o anti-Scl-70 associa-se à forma difusa e à doença intersticial.",
    "commentary": "LES (A): o padrão de FAN costuma ser homogêneo/pontilhado, com anti-DNA; não causa esclerodactilia.\n\nMiastenia gravis (B): fraqueza flutuante com ptose e diplopia.\n\nPolimiosite (C): fraqueza muscular proximal com CK elevada.\n\nTireoidite de Hashimoto (E): não explica Raynaud, esclerodactilia e anticentrômero.",
    "reference": "van den Hoogen F et al. 2013 ACR/EULAR Classification Criteria for Systemic Sclerosis",
    "tags": [
      "esclerose sistêmica",
      "fenômeno de Raynaud",
      "anticentrômero",
      "síndrome CREST"
    ],
    "tip": "Anticentrômero = esclerose sistêmica limitada; anti-Scl-70 = difusa."
  },
  {
    "id": "mackenzie2026-20",
    "topography": "9",
    "topic": "Anemia ferropriva",
    "module": "Clínica Médica",
    "text": "Homem de 60 anos apresenta quadro de cansaço aos esforços há 4 meses, dor abdominal e sangramento persistente nas fezes. O exame físico revela mucosas descoradas e massa palpável em quadrante inferior esquerdo.\n\nDiante da hipótese de anemia ferropriva associada a sangramento gastrointestinal crônico, esperam-se da cinética do ferro as seguintes características:",
    "options": [
      "reticulócitos aumentados, ferro sérico elevado, ferritina elevada, TIBC reduzido e IST aumentado.",
      "reticulócitos reduzidos, ferro sérico reduzido, ferritina reduzida, TIBC aumentado e IST reduzido.",
      "reticulócitos aumentados, ferro sérico normal, ferritina normal, TIBC normal e IST normal.",
      "reticulócitos reduzidos, ferro sérico reduzido, ferritina elevada, TIBC reduzido e IST normal.",
      "reticulócitos aumentados, ferro sérico elevado, ferritina reduzida, TIBC aumentado e IST aumentado."
    ],
    "correctAnswer": 1,
    "explanation": "Na anemia ferropriva por perda crônica, os estoques acabam: ferritina e ferro sérico baixos, transferrina/TIBC aumentada (o fígado produz mais transportador) e índice de saturação da transferrina reduzido. A medula, sem ferro, não consegue responder, então os reticulócitos ficam baixos (anemia hipoproliferativa). Em homem de 60 anos com massa em fossa ilíaca esquerda, investigar câncer colorretal.",
    "commentary": "(A): ferro e ferritina elevados com TIBC baixo sugerem sobrecarga de ferro.\n\n(C): cinética normal com reticulocitose descreve sangramento agudo ou hemólise, antes da depleção dos estoques.\n\n(D): ferritina alta, TIBC baixo e ferro baixo é o padrão da anemia de doença crônica.\n\n(E): combinação incoerente — ferro elevado com ferritina baixa e saturação alta não ocorre na ferropenia.",
    "reference": "Ministério da Saúde – PCDT Anemia por Deficiência de Ferro; Hoffman – Hematology: Basic Principles and Practice",
    "tags": [
      "anemia ferropriva",
      "cinética do ferro",
      "ferritina",
      "sangramento gastrointestinal",
      "câncer colorretal"
    ],
    "tip": "Ferropriva: só a TIBC sobe; o resto cai."
  },
  {
    "id": "mackenzie2026-21",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Cirurgia",
    "text": "O paciente é um homem de 62 anos, obeso (IMC 34), hipertenso controlado com losartana e diabético tipo 2 em uso de metformina. Ele foi indicado para colecistectomia eletiva devido à colelitíase sintomática recorrente.\n\nNa consulta pré-operatória, apresenta dispneia leve aos grandes esforços, sem dor torácica. Ao exame físico, PA 135 x 80 mmHg, FC 78 bpm, ausculta cardíaca normal, saturação O₂ 97% em ar ambiente. O ECG mostra hipertrofia ventricular esquerda. O paciente não apresenta história de infarto, angina instável ou insuficiência cardíaca descompensada.\n\nNesse caso, a conduta mais adequada em relação à avaliação do risco cirúrgico será",
    "options": [
      "indicar teste ergométrico antes da cirurgia, pois todo paciente com comorbidades deve ser estratificado com teste funcional.",
      "solicitar ecocardiograma transtorácico de rotina para avaliar fração de ejeção antes de liberar a cirurgia.",
      "suspender a cirurgia até otimizar o controle glicêmico e encaminhar para avaliação cardiológica, pois se trata de cirurgia de médio risco com comorbidades relevantes.",
      "prosseguir com a cirurgia, mantendo o controle clínico das comorbidades, sem necessidade de exames adicionais, pois não há critérios de alto risco cardiovascular.",
      "cancelar a cirurgia eletiva, pois o paciente tem risco cardiovascular aumentado e não deve ser submetido a procedimentos eletivos."
    ],
    "correctAnswer": 3,
    "explanation": "Pelo algoritmo das diretrizes de avaliação perioperatória: colecistectomia é cirurgia de risco intermediário/baixo, o paciente não tem condição cardíaca ativa, tem dispneia apenas aos grandes esforços (capacidade funcional ≥ 4 METs) e comorbidades controladas. Nessas condições, nenhum exame adicional muda a conduta — prossegue-se com a cirurgia, mantendo as medicações (com atenção à suspensão da metformina e ao manejo da glicemia perioperatória).",
    "commentary": "Teste ergométrico para todos (A): testes funcionais só se indicam quando a capacidade funcional é ruim ou desconhecida e o resultado mudaria a conduta.\n\nEcocardiograma de rotina (B): indicado apenas se houver suspeita de disfunção ventricular, valvopatia ou piora de dispneia não explicada.\n\nSuspender para otimizar glicemia (C): o diabetes está em tratamento e não há dado de descontrole; não há indicação de adiar.\n\nCancelar a cirurgia (E): o risco cardiovascular não contraindica cirurgia eletiva sem condição cardíaca ativa.",
    "reference": "SBC – 3ª Diretriz de Avaliação Cardiovascular Perioperatória, 2017 (atualização 2024); ESC 2022 Guidelines on Cardiovascular Assessment in Non-cardiac Surgery",
    "tags": [
      "avaliação pré-operatória",
      "risco cirúrgico",
      "risco cardiovascular",
      "colecistectomia"
    ],
    "tip": "Sem condição cardíaca ativa e ≥ 4 METs: operar sem exames extras."
  },
  {
    "id": "mackenzie2026-22",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Cirurgia",
    "text": "Uma mulher de 78 anos, portadora de hipertensão controlada, apresenta colelitíase sintomática e foi indicada para colecistectomia eletiva. Relata fadiga aos mínimos esforços, histórico de duas quedas nos últimos 6 meses e perda de peso não intencional de 5 kg no último ano.\n\nNo exame físico:\n• IMC 20 kg/m²;\n• pressão arterial 128/70 mmHg;\n• FC 74 bpm;\n• ausculta cardíaca normal.\n\nA avaliação laboratorial está dentro da normalidade.\n\nPara essa paciente, a conduta mais adequada quanto à avaliação de risco cirúrgico é",
    "options": [
      "prosseguir com a cirurgia sem necessidade de avaliação adicional, pois não há doença cardíaca ativa.",
      "cancelar a cirurgia, pois a fragilidade contra-indica qualquer procedimento eletivo.",
      "avaliar a fragilidade como fator de risco independente e considerar medidas de otimização pré-operatória, incluindo suporte nutricional e fisioterapia.",
      "solicitar teste ergométrico, pois pacientes idosos devem sempre ser submetidos a estratificação funcional antes da cirurgia.",
      "solicitar ecocardiograma de rotina para todos os pacientes idosos antes de qualquer cirurgia abdominal."
    ],
    "correctAnswer": 2,
    "explanation": "Idosa com perda de peso não intencional, fadiga, quedas e baixo IMC preenche critérios de fragilidade (fenótipo de Fried). Fragilidade é fator de risco independente para complicações, delirium, perda funcional e mortalidade pós-operatória. A conduta é identificá-la e otimizar antes da cirurgia eletiva (pré-habilitação: suporte nutricional, fisioterapia/exercício, revisão de medicações).",
    "commentary": "Prosseguir sem avaliação (A): ignora a fragilidade, que não depende de doença cardíaca.\n\nCancelar a cirurgia (B): fragilidade não é contraindicação absoluta; colelitíase sintomática tem indicação e o risco pode ser reduzido com otimização.\n\nTeste ergométrico (D) e ecocardiograma (E) de rotina: não há indicação pela idade isolada.",
    "reference": "ACS NSQIP/AGS – Optimal Preoperative Assessment of the Geriatric Surgical Patient, 2012; SBC – Diretriz de Avaliação Cardiovascular Perioperatória",
    "tags": [
      "fragilidade",
      "idoso",
      "avaliação pré-operatória",
      "pré-habilitação"
    ],
    "tip": "Idoso frágil: pré-habilitar (nutrição + exercício) antes da cirurgia eletiva."
  },
  {
    "id": "mackenzie2026-23",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "O paciente é um homem de 58 anos com diagnóstico de adenocarcinoma de cólon direito, que foi indicado para colectomia eletiva. Relata perda de 12% do peso corporal nos últimos 3 meses, inapetência e fadiga. IMC atual: 18 kg/m².\n\nAo exame físico, apresenta atrofia muscular difusa e hipoalbuminemia (2,8 g/dL). Não há evidências de sepse ou obstrução intestinal aguda.\n\nNesse caso, a conduta mais adequada em relação ao suporte nutricional pré-operatório será",
    "options": [
      "prosseguir diretamente para a cirurgia, pois a nutrição prévia não altera os desfechos.",
      "solicitar apenas suplementação de vitaminas e minerais, sem necessidade de suporte calórico-proteico.",
      "adiar a cirurgia até que o paciente atinja IMC > 20, independentemente do tempo necessário.",
      "indicar suporte nutricional exclusivo por via parenteral total, mesmo na ausência de falência intestinal.",
      "iniciar suporte nutricional oral ou enteral por pelo menos 7 a 14 dias antes da cirurgia eletiva, se possível."
    ],
    "correctAnswer": 4,
    "explanation": "Paciente com desnutrição grave pré-operatória (perda > 10–15% do peso em 6 meses, IMC < 18,5, albumina < 3,0 g/dL). As diretrizes (ESPEN, ACERTO, BRASPEN) recomendam terapia nutricional por 7 a 14 dias antes de cirurgia de grande porte, preferindo a via oral/enteral, mesmo que isso adie a cirurgia oncológica por esse período.",
    "commentary": "Operar direto (A): a desnutrição grave aumenta complicações e mortalidade; o suporte prévio reduz esse risco.\n\nSó vitaminas e minerais (B): não corrige o déficit calórico-proteico.\n\nAdiar até IMC > 20 (C): retardo indefinido de cirurgia oncológica é inaceitável; o objetivo é 7–14 dias de terapia nutricional.\n\nNutrição parenteral total (D): reservada para quem não pode usar o trato gastrointestinal ou não atinge as metas por via enteral.",
    "reference": "ESPEN Guideline: Clinical Nutrition in Surgery, 2021; Projeto ACERTO; BRASPEN – Diretriz de Terapia Nutricional no Paciente Cirúrgico",
    "tags": [
      "terapia nutricional",
      "desnutrição",
      "pré-operatório",
      "câncer colorretal",
      "ACERTO"
    ],
    "tip": "Desnutrido grave: 7–14 dias de nutrição (oral/enteral) antes da cirurgia de grande porte."
  },
  {
    "id": "mackenzie2026-24",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Sua equipe é a responsável por um paciente de 62 anos, submetido, há 7 dias, à colectomia esquerda por neoplasia. Evolui com febre, taquicardia, dor abdominal difusa e saída de secreção purulenta pela ferida operatória.\n\nExame físico: abdome distendido, defesa involuntária difusa. Hemograma mostra leucocitose. Nesse caso, a principal complicação cirúrgica e a conduta imediata adequada são, respectivamente,",
    "options": [
      "íleo paralítico e tratamento conservador com hidratação venosa e correção hidroeletrolítica.",
      "infecção do sítio cirúrgico superficial e antibiótico oral e curativos locais.",
      "fístula anastomótica e reabordagem cirúrgica com lavagem e drenagem.",
      "obstrução mecânica e observação, pois geralmente cursa sem febre ou secreção purulenta.",
      "abscesso intra-abdominal tardio e drenagem percutânea guiada por imagem."
    ],
    "correctAnswer": 2,
    "explanation": "Febre, taquicardia, dor abdominal difusa com defesa (peritonite) e saída de secreção purulenta pela ferida no 5º–7º dia após colectomia caracterizam deiscência/fístula da anastomose com peritonite difusa. Com peritonite generalizada, a conduta é reabordagem cirúrgica (lavagem, drenagem e, em geral, desfazer a anastomose com estomia), além de antibiótico e suporte.",
    "commentary": "Íleo paralítico (A): não causa febre, defesa e secreção purulenta.\n\nInfecção superficial da ferida (B): não explica peritonite difusa.\n\nObstrução mecânica (D): não cursa com febre e pus; e a conduta proposta ignora a peritonite.\n\nAbscesso tardio com drenagem percutânea (E): reservada a coleção localizada em paciente estável, não a peritonite difusa.",
    "reference": "Townsend CM – Sabiston Textbook of Surgery, 21ª ed.; ASCRS Clinical Practice Guidelines",
    "tags": [
      "fístula anastomótica",
      "deiscência de anastomose",
      "complicações pós-operatórias",
      "peritonite",
      "colectomia"
    ],
    "tip": "Fístula com peritonite difusa = reoperar; coleção localizada em paciente estável = drenagem percutânea."
  },
  {
    "id": "mackenzie2026-25",
    "topography": "2.1",
    "topic": "Embolia pulmonar",
    "module": "Cirurgia",
    "text": "Paciente feminina, de 48 anos, obesa, foi submetida à histerectomia abdominal há 6 dias. Evolui com dispneia súbita, taquicardia, dor torácica pleurítica e saturação de O₂ em 84%. Exame físico: estertores discretos à ausculta pulmonar.\n\nNesse caso, a complicação cirúrgica mais provável e a conduta inicial mais adequada são",
    "options": [
      "pneumonia lobar / iniciar antibiótico empírico.",
      "atelectasia / realizar fisioterapia respiratória intensiva.",
      "tromboembolismo pulmonar / iniciar anticoagulação com heparina.",
      "embolia gasosa / reposicionar em decúbito lateral esquerdo.",
      "infarto agudo do miocárdio / encaminhar para cateterismo cardíaco imediato."
    ],
    "correctAnswer": 2,
    "explanation": "Pós-operatório de cirurgia pélvica em mulher obesa, com dispneia súbita, taquicardia, dor pleurítica e hipoxemia importante: tromboembolismo pulmonar até prova em contrário. Com alta probabilidade clínica e sem contraindicação, inicia-se anticoagulação (heparina) enquanto se confirma com angiotomografia, ponderando o risco de sangramento do pós-operatório recente.",
    "commentary": "Pneumonia lobar (A): instalação mais insidiosa, com febre e consolidação.\n\nAtelectasia (B): é precoce (primeiras 48 h) e não causa quadro súbito tão grave.\n\nEmbolia gasosa (D): ocorre durante procedimentos com acesso venoso ou cirurgia, não no 6º dia.\n\nInfarto agudo do miocárdio (E): dor pleurítica e hipoxemia grave favorecem TEP.",
    "reference": "ESC 2019 Guidelines for the Diagnosis and Management of Acute Pulmonary Embolism",
    "tags": [
      "tromboembolismo pulmonar",
      "complicações pós-operatórias",
      "anticoagulação",
      "trombose venosa"
    ],
    "tip": "Dispneia súbita + dor pleurítica + hipoxemia no pós-operatório = TEP."
  },
  {
    "id": "mackenzie2026-26",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Paciente, 70 anos, foi submetido à gastrectomia subtotal por câncer gástrico. No 4º dia de pós-operatório, apresenta febre (39 °C), taquicardia, hipotensão (PA 85 x 60 mmHg), taquipneia e alteração do nível de consciência. O exame físico revela pele fria, extremidades mal perfundidas, débito urinário reduzido.\n\nNesse caso, a principal hipótese diagnóstica e a conduta inicial imediata a ser adotada são",
    "options": [
      "choque hipovolêmico por sangramento oculto e reposição volêmica com cristaloides.",
      "trombose venosa profunda e anticoagulação com heparina.",
      "insuficiência cardíaca descompensada e uso de diuréticos.",
      "atelectasia extensa e fisioterapia respiratória intensiva.",
      "sepse pós-operatória e coleta de culturas, antibiótico de amplo espectro e reposição volêmica precoce."
    ],
    "correctAnswer": 4,
    "explanation": "Febre alta, taquicardia, taquipneia, hipotensão, alteração do nível de consciência, má perfusão e oligúria no 4º dia após gastrectomia: sepse/choque séptico de foco provável abdominal (fístula do coto ou da anastomose). O pacote da primeira hora inclui coleta de lactato e hemoculturas, antibiótico de amplo espectro, cristaloide 30 mL/kg e vasopressor se a hipotensão persistir — seguido da busca e controle do foco.",
    "commentary": "Choque hipovolêmico (A): febre alta e taquipneia apontam para sepse, não para sangramento isolado.\n\nTVP (B): não explica choque com febre e disfunção orgânica.\n\nInsuficiência cardíaca (C): diurético pioraria a hipoperfusão de um paciente séptico e hipotenso.\n\nAtelectasia (D): causa febre baixa precoce, sem choque.",
    "reference": "Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock, 2021; ILAS – Instituto Latino-Americano de Sepse",
    "tags": [
      "sepse",
      "choque séptico",
      "complicações pós-operatórias",
      "gastrectomia"
    ],
    "tip": "Sepse: culturas + antibiótico na 1ª hora + volume; depois, controle do foco."
  },
  {
    "id": "mackenzie2026-27",
    "topography": "16",
    "topic": "Perfuração de víscera oca",
    "module": "Cirurgia",
    "text": "No Serviço de Emergência, dá entrada uma mulher de 60 anos que apresenta dor torácica súbita e intensa após episódio de vômitos repetidos. O exame físico mostra taquicardia, febre, enfisema subcutâneo cervical. Na TC de tórax, há extravasamento de contraste do esôfago distal para mediastino.\n\nNesse caso, a principal hipótese diagnóstica e a conduta inicial mais adequada são",
    "options": [
      "ruptura espontânea do esôfago (síndrome de Boerhaave) / estabilização clínica, antibióticos e drenagem cirúrgica precoce.",
      "esofagite erosiva / IBP e dieta líquida.",
      "perfuração por corpo estranho / retirada endoscópica.",
      "pneumotórax espontâneo / drenagem torácica simples.",
      "refluxo gastroesofágico grave / cirurgia antirrefluxo."
    ],
    "correctAnswer": 0,
    "explanation": "Dor torácica intensa após vômitos repetidos, enfisema subcutâneo e extravasamento de contraste do esôfago distal para o mediastino: síndrome de Boerhaave (ruptura transmural espontânea, geralmente na parede posterolateral esquerda do esôfago distal). É emergência com alta mortalidade por mediastinite: jejum, suporte hemodinâmico, antibiótico de amplo espectro (cobrindo anaeróbios e fungos) e abordagem cirúrgica precoce (sutura primária quando possível e drenagem), idealmente nas primeiras 24 h.",
    "commentary": "Esofagite erosiva (B) e refluxo grave (E): não causam extravasamento de contraste nem enfisema.\n\nPerfuração por corpo estranho (C): não há história de ingestão; o mecanismo após vômitos é barotrauma.\n\nPneumotórax espontâneo (D): pode coexistir, mas não explica o extravasamento esofágico para o mediastino.",
    "reference": "Townsend CM – Sabiston Textbook of Surgery, 21ª ed. – Perfurações esofágicas",
    "tags": [
      "síndrome de Boerhaave",
      "perfuração esofágica",
      "mediastinite",
      "emergência cirúrgica"
    ],
    "tip": "Vômitos + dor torácica + enfisema subcutâneo (tríade de Mackler) = Boerhaave."
  },
  {
    "id": "mackenzie2026-28",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Paciente, sexo masculino, de 58 anos, tabagista e etilista, com história clínica de esôfago de Barrett, diagnosticado há 5 anos. Refere disfagia progressiva para sólidos, odinofagia e emagrecimento de 2 kg em 3 meses. Uma endoscopia mostra lesão estenosante no terço distal do esôfago. A biópsia teve, como diagnóstico histopatológico, adenocarcinoma.\n\nA melhor conduta terapêutica com intenção curativa será",
    "options": [
      "radioterapia exclusiva.",
      "miotomia de Heller.",
      "quimioterapia paliativa isolada.",
      "esofagectomia com linfadenectomia regional.",
      "dilatação endoscópica seriada."
    ],
    "correctAnswer": 3,
    "explanation": "Adenocarcinoma do esôfago distal sobre esôfago de Barrett, com disfagia e estenose, sem menção a metástases: em doença localmente avançada ressecável, o tratamento com intenção curativa é a esofagectomia com linfadenectomia regional, habitualmente precedida de quimiorradioterapia (CROSS) ou quimioterapia perioperatória (FLOT).",
    "commentary": "Radioterapia exclusiva (A): não é curativa no adenocarcinoma ressecável; reservada a quem não pode operar, associada a quimioterapia.\n\nMiotomia de Heller (B): tratamento da acalasia.\n\nQuimioterapia paliativa (C): reservada para doença metastática.\n\nDilatação endoscópica (E): medida paliativa para disfagia.",
    "reference": "NCCN Guidelines – Esophageal and Esophagogastric Junction Cancers, 2024; INCA",
    "tags": [
      "câncer de esôfago",
      "adenocarcinoma de esôfago",
      "esôfago de Barrett",
      "esofagectomia"
    ],
    "tip": "Câncer de esôfago ressecável: neoadjuvância + esofagectomia com linfadenectomia."
  },
  {
    "id": "mackenzie2026-29",
    "topography": "3.1",
    "topic": "Hemorragia digestiva alta",
    "module": "Cirurgia",
    "text": "Homem de 52 anos, etilista crônico, cirrótico por hepatite C, é admitido no pronto-socorro com hematêmese volumosa e instabilidade hemodinâmica. A endoscopia digestiva alta mostra sangramento ativo de varizes esofágicas de grosso calibre.\n\nDiante desse caso, a conduta inicial mais apropriada será",
    "options": [
      "iniciar propranolol oral imediatamente.",
      "apenas iniciar reposição volêmica sem intervenção.",
      "indicar esplenectomia de urgência.",
      "realizar cirurgia de derivação portossistêmica imediatamente.",
      "realizar ligadura elástica endoscópica das varizes."
    ],
    "correctAnswer": 4,
    "explanation": "Hemorragia digestiva alta por varizes esofágicas em cirrótico: após estabilização (via aérea, acesso, reposição volêmica restritiva, transfusão com alvo de Hb 7–8 g/dL), inicia-se droga vasoativa (terlipressina, octreotida), antibiótico profilático (ceftriaxona) e endoscopia nas primeiras 12 h. Com sangramento ativo de varizes esofágicas, o tratamento endoscópico de escolha é a ligadura elástica.",
    "commentary": "Propranolol (A): betabloqueador é contraindicado no sangramento agudo com instabilidade; é usado na profilaxia.\n\nSó reposição volêmica (B): o sangramento ativo exige terapia vasoativa e endoscópica.\n\nEsplenectomia (C): não trata varizes esofágicas (pode ser útil na hipertensão segmentar por trombose de veia esplênica).\n\nDerivação portossistêmica cirúrgica (D): resgate para falha da terapia endoscópica, hoje substituída pelo TIPS.",
    "reference": "Baveno VII – Renewing consensus in portal hypertension, 2022; SBH – Recomendações sobre hemorragia digestiva varicosa",
    "tags": [
      "hemorragia digestiva alta",
      "varizes esofágicas",
      "cirrose",
      "ligadura elástica",
      "hipertensão portal"
    ],
    "tip": "Varizes sangrando: vasoativo + antibiótico + ligadura em até 12 h."
  },
  {
    "id": "mackenzie2026-30",
    "topography": "3.1",
    "topic": "Úlcera péptica",
    "module": "Cirurgia",
    "text": "Paciente de 44 anos apresenta dor epigástrica intensa, diarreia crônica e perda ponderal. Endoscopia mostra múltiplas úlceras duodenais distais. Dosagem sérica: gastrina = 1.500 pg/mL (VR < 150). Teste de secretina positivo (elevação paradoxal da gastrina). Uma TC de abdome sugere nódulo pancreático na cabeça.\n\nA conduta mais adequada, nesse caso, será",
    "options": [
      "ressecção cirúrgica do gastrinoma, após localização tumoral adequada.",
      "apenas tratamento clínico com IBP em altas doses, sem investigação adicional.",
      "pancreatectomia total profilática, devido ao risco de múltiplos tumores.",
      "radioterapia abdominal como tratamento de primeira escolha.",
      "colectomia subtotal, pois diarreia é o principal sintoma."
    ],
    "correctAnswer": 0,
    "explanation": "Úlceras duodenais distais, diarreia, gastrina > 10 vezes o normal e teste da secretina positivo confirmam síndrome de Zollinger-Ellison; a TC sugere gastrinoma na cabeça do pâncreas. No gastrinoma esporádico localizado e sem metástases, o tratamento é a ressecção cirúrgica após localização adequada (TC, ultrassom endoscópico, PET com análogo de somatostatina), com IBP em altas doses para controle sintomático até a cirurgia.",
    "commentary": "Apenas IBP (B): controla a acidez, mas não trata um tumor com potencial maligno.\n\nPancreatectomia total profilática (C): cirurgia mórbida e não indicada; mesmo na NEM-1 a conduta é individualizada.\n\nRadioterapia (D): não é tratamento de gastrinoma.\n\nColectomia (E): a diarreia decorre da hipersecreção ácida, não de doença colônica.",
    "reference": "NCCN Guidelines – Neuroendocrine and Adrenal Tumors, 2024; ENETS Consensus Guidelines",
    "tags": [
      "gastrinoma",
      "síndrome de Zollinger-Ellison",
      "tumor neuroendócrino",
      "pâncreas"
    ],
    "tip": "Gastrinoma esporádico localizado = ressecar."
  },
  {
    "id": "mackenzie2026-31",
    "topography": "3.1",
    "module": "Cirurgia",
    "text": "Uma paciente de 63 anos apresenta emagrecimento de 12 kg em 3 meses, anorexia e plenitude pós-prandial precoce. Uma endoscopia digestiva alta mostra lesão vegetante e infiltrativa no antro gástrico. A biópsia caracteriza um adenocarcinoma gástrico. TC de abdome mostra ausência de metástases à distância e doença restrita ao estômago.\n\nA conduta cirúrgica mais apropriada para o caso será",
    "options": [
      "gastrectomia total com linfadenectomia D2.",
      "gastrectomia subtotal distal com linfadenectomia D2.",
      "apenas gastrojejunostomia paliativa.",
      "radioterapia exclusiva.",
      "endoscopia terapêutica com mucosectomia."
    ],
    "correctAnswer": 1,
    "explanation": "Adenocarcinoma de antro gástrico sem metástases a distância: o tratamento curativo é a gastrectomia subtotal distal (com margem proximal adequada, ≥ 5 cm no tipo difuso, ≥ 3 cm no intestinal) e linfadenectomia D2 (pelo menos 15–16 linfonodos), em geral com quimioterapia perioperatória nos tumores localmente avançados.",
    "commentary": "Gastrectomia total (A): reservada a tumores do corpo/fundo ou proximais; no antro a subtotal tem resultado oncológico igual e melhor qualidade de vida.\n\nGastrojejunostomia paliativa (C): para obstrução em doença irressecável.\n\nRadioterapia exclusiva (D): não é curativa.\n\nMucosectomia (E): apenas para câncer precoce restrito à mucosa, sem fatores de risco — não é o caso de lesão vegetante e infiltrativa com emagrecimento.",
    "reference": "Japanese Gastric Cancer Treatment Guidelines 2021 (6ª ed.); NCCN – Gastric Cancer",
    "tags": [
      "câncer gástrico",
      "gastrectomia subtotal",
      "linfadenectomia D2",
      "adenocarcinoma gástrico"
    ],
    "tip": "Antro = subtotal + D2; corpo/proximal = total + D2."
  },
  {
    "id": "mackenzie2026-32",
    "topography": "16",
    "topic": "Obstrução intestinal",
    "module": "Cirurgia",
    "text": "Paciente de 58 anos, submetido a laparotomia por apendicite complicada há 10 anos, apresenta dor abdominal difusa, vômitos biliosos, distensão abdominal e ausência de evacuação há 36h.\n\nExame físico: abdome distendido, timpanismo difuso, sem sinais peritoneais. RX de abdome mostra níveis hidroaéreos em alças delgadas e ausência de ar no cólon.\n\nDiante desse caso, a conduta inicial mais adequada será",
    "options": [
      "colonoscopia de urgência para descompressão.",
      "cirurgia imediata com laparotomia exploradora obrigatória.",
      "antibioticoterapia isolada, sem outras medidas.",
      "tratamento conservador com hidratação, descompressão nasogástrica e observação clínica.",
      "alta hospitalar após analgesia."
    ],
    "correctAnswer": 3,
    "explanation": "Laparotomia prévia, dor e distensão, vômitos, parada de eliminação e níveis hidroaéreos de delgado: obstrução de intestino delgado por bridas. Sem sinais de estrangulamento ou peritonite, o tratamento inicial é conservador — jejum, hidratação, correção de eletrólitos, sonda nasogástrica e observação seriada, com contraste hidrossolúvel (gastrografina) como teste diagnóstico-terapêutico. A cirurgia é indicada se houver sinais de sofrimento ou falha após 48–72 h.",
    "commentary": "Colonoscopia (A): descompressão colonoscópica serve para volvo de sigmoide ou pseudo-obstrução, não para delgado.\n\nLaparotomia imediata obrigatória (B): só se houver peritonite, isquemia ou estrangulamento.\n\nAntibiótico isolado (C): não trata obstrução.\n\nAlta após analgesia (E): obstrução intestinal exige internação.",
    "reference": "Bologna Guidelines for Diagnosis and Management of Adhesive Small Bowel Obstruction (WSES, 2017)",
    "tags": [
      "obstrução intestinal",
      "bridas",
      "abdome agudo obstrutivo",
      "tratamento conservador"
    ],
    "tip": "Obstrução por brida sem sofrimento: SNG + hidratação + gastrografina."
  },
  {
    "id": "mackenzie2026-33",
    "topography": "16",
    "topic": "Obstrução intestinal",
    "module": "Cirurgia",
    "text": "Na emergência do seu hospital dá entrada uma mulher de 75 anos, com história de constipação crônica, que apresenta distensão abdominal progressiva, dor difusa e vômitos. Uma telerradiografia do abdome mostra distensão de alça sigmoide em “grão de café”. Não há sinais clínicos de peritonite.\n\nDiante desse quadro, a sua conduta inicial será",
    "options": [
      "radioterapia abdominal.",
      "laparotomia imediata com colectomia total obrigatória.",
      "antibioticoterapia isolada e observação.",
      "alta hospitalar após analgesia.",
      "colonoscopia descompressiva com passagem de sonda retal."
    ],
    "correctAnswer": 4,
    "explanation": "Idosa com constipação crônica, distensão importante e sinal do \"grão de café\" no RX: volvo de sigmoide. Sem peritonite ou sinais de isquemia, a primeira conduta é a descompressão endoscópica (retossigmoidoscopia/colonoscopia) com passagem de sonda retal. Como a recidiva é alta, indica-se sigmoidectomia eletiva na mesma internação.",
    "commentary": "Radioterapia (A): sem papel.\n\nLaparotomia com colectomia total imediata (B): cirurgia de urgência é reservada a peritonite, necrose ou falha da descompressão — e seria sigmoidectomia, não colectomia total.\n\nAntibiótico e observação (C): não desfaz a torção.\n\nAlta (D): inaceitável diante do risco de isquemia e perfuração.",
    "reference": "ASCRS Clinical Practice Guidelines for the Management of Colonic Volvulus and Acute Colonic Pseudo-Obstruction, 2021",
    "tags": [
      "volvo de sigmoide",
      "obstrução intestinal",
      "descompressão endoscópica",
      "abdome agudo obstrutivo"
    ],
    "tip": "Volvo de sigmoide sem peritonite: distorcer por endoscopia e operar eletivamente depois."
  },
  {
    "id": "mackenzie2026-34",
    "topography": "16",
    "topic": "Apendicite aguda",
    "module": "Cirurgia",
    "text": "No hospital, você é chamado para um parecer no serviço de Obstetrícia. A paciente é uma gestante de 28 semanas, com dor abdominal difusa iniciada em epigástrio, migrando para hipocôndrio direito. Tem febre baixa e uma leucocitose moderada. Realiza-se uma USG, que mostra o apêndice aumentado de 10 mm, sem líquido livre.\n\nDiante desse caso, a sua conduta será indicar",
    "options": [
      "observação clínica até o parto.",
      "apendicectomia laparoscópica, com cuidados para evitar aumento da pressão intra-abdominal.",
      "radioterapia abdominal para controle inflamatório.",
      "apenas antibióticos até a regressão da dor.",
      "apendicectomia aberta obrigatória por laparotomia mediana."
    ],
    "correctAnswer": 1,
    "explanation": "Apendicite é a causa mais comum de abdome agudo cirúrgico não obstétrico na gestação. Com o útero aumentado, o apêndice é deslocado para cima, e a dor pode ser no hipocôndrio direito. Confirmado o diagnóstico, a conduta é apendicectomia sem demora — a perfuração aumenta muito a perda fetal. A via laparoscópica é segura em qualquer trimestre, com pressão de pneumoperitônio baixa (10–15 mmHg), entrada por técnica aberta acima do fundo uterino e decúbito lateral esquerdo.",
    "commentary": "Observação até o parto (A): adiar aumenta o risco de perfuração, aborto e parto prematuro.\n\nRadioterapia (C): absurda, sobretudo na gestação.\n\nApenas antibiótico (D): não é a conduta de escolha em gestante, pela taxa de falha e risco de perfuração.\n\nLaparotomia mediana obrigatória (E): a via aberta é aceitável, mas não obrigatória; a laparoscopia é preferida pelas diretrizes.",
    "reference": "SAGES Guidelines for the Use of Laparoscopy during Pregnancy, 2017",
    "tags": [
      "apendicite aguda",
      "gestação",
      "apendicectomia laparoscópica",
      "abdome agudo"
    ],
    "tip": "Gestante com apendicite: operar logo; laparoscopia é segura em todos os trimestres."
  },
  {
    "id": "mackenzie2026-35",
    "topography": "16",
    "topic": "Pós-operatório",
    "module": "Cirurgia",
    "text": "Você atende a um paciente, de 36 anos, que foi submetido à gastrectomia vertical (Sleeve) há 2 anos. Queixa-se de parestesia em extremidades, dificuldade de marcha e língua dolorosa. O hemograma mostra anemia macrocítica.\n\nA principal hipótese diagnóstica é deficiência de",
    "options": [
      "ferro.",
      "vitamina K.",
      "vitamina D.",
      "vitamina B12.",
      "ácido fólico."
    ],
    "correctAnswer": 3,
    "explanation": "Após gastrectomia vertical há anos, a redução da secreção de fator intrínseco e de ácido (e da ingestão) leva a deficiência de vitamina B12, cujos estoques duram de 2 a 5 anos. O quadro — anemia macrocítica, glossite dolorosa e neuropatia com ataxia (degeneração combinada subaguda da medula) — é típico da deficiência de B12.",
    "commentary": "Ferro (A): causa anemia microcítica, sem neuropatia.\n\nVitamina K (B): causa distúrbio de coagulação.\n\nVitamina D (C): osteomalácia e hiperparatireoidismo secundário.\n\nÁcido fólico (E): também causa macrocitose e glossite, mas não costuma causar alterações neurológicas.",
    "reference": "ASMBS Integrated Health Nutritional Guidelines for the Surgical Weight Loss Patient – 2019 Update",
    "tags": [
      "cirurgia bariátrica",
      "deficiência de vitamina B12",
      "anemia megaloblástica",
      "gastrectomia vertical"
    ],
    "tip": "Macrocitose + neuropatia = B12; macrocitose sem neuropatia pode ser folato."
  },
  {
    "id": "mackenzie2026-36",
    "topography": "1.5",
    "topic": "Nódulos tireoidianos",
    "module": "Cirurgia",
    "text": "Sua paciente é uma mulher de 42 anos que apresenta um nódulo tireoidiano de 2,5 cm, detectado em ultrassonografia. O exame mostra nódulo sólido, hipoecoico, com microcalcificações e margens irregulares. Não há linfonodos palpáveis.\n\nDiante desse caso, a melhor conduta inicial será",
    "options": [
      "radioiodoterapia diagnóstica.",
      "tireoidectomia total imediata.",
      "punção aspirativa por agulha fina (PAAF) guiada por ultrassonografia.",
      "observação clínica e ultrassonografia em 6 meses.",
      "exérese cirúrgica por lobectomia sem biópsia prévia."
    ],
    "correctAnswer": 2,
    "explanation": "Nódulo sólido hipoecoico com microcalcificações e margens irregulares é de alta suspeita (TI-RADS 5 / ATA alta suspeita). Com ≥ 1 cm, está indicada a punção aspirativa por agulha fina guiada por ultrassom, com classificação citológica de Bethesda, antes de definir a cirurgia.",
    "commentary": "Radioiodoterapia (A): é tratamento adjuvante após tireoidectomia, não diagnóstico.\n\nTireoidectomia total imediata (B) e lobectomia sem biópsia (E): a cirurgia é decidida após a citologia.\n\nObservação (D): inadequada para nódulo de alta suspeita de 2,5 cm.",
    "reference": "Haugen BR et al. 2015 American Thyroid Association Management Guidelines for Adult Patients with Thyroid Nodules and Differentiated Thyroid Cancer; ACR TI-RADS",
    "tags": [
      "nódulo tireoidiano",
      "PAAF",
      "câncer de tireoide",
      "TI-RADS"
    ],
    "tip": "Nódulo de alta suspeita ≥ 1 cm = PAAF."
  },
  {
    "id": "mackenzie2026-37",
    "topography": "7.2",
    "topic": "Melanoma",
    "module": "Cirurgia",
    "text": "Paciente de 45 anos apresenta lesão pigmentada irregular, 1,8 mm de espessura (Breslow) em região plantar. Não há linfonodomegalias palpáveis.\n\nDiante desse caso, a conduta cirúrgica indicada é",
    "options": [
      "ressecção com margem de 1 cm.",
      "radioterapia adjuvante do leito operatório.",
      "ressecção com margem de 5 mm + observação clínica.",
      "ressecção com margem de 3 cm obrigatória em todos os melanomas.",
      "ressecção com margem de 2 cm + biópsia de linfonodo sentinela."
    ],
    "correctAnswer": 4,
    "explanation": "Melanoma com Breslow de 1,8 mm (T2, entre 1 e 2 mm) sem linfonodos palpáveis: ampliação de margens de 1 a 2 cm (a alternativa traz 2 cm) e biópsia do linfonodo sentinela, indicada a partir de Breslow > 0,8 mm ou com ulceração.",
    "commentary": "Margem de 1 cm (A): é a margem para melanoma ≤ 1 mm; isolada, deixa de fora a pesquisa do sentinela.\n\nRadioterapia adjuvante (B): não é rotina nesse estágio.\n\nMargem de 5 mm (C): é a margem do melanoma in situ.\n\nMargem de 3 cm em todos (D): não há benefício de margens > 2 cm.",
    "reference": "NCCN Guidelines – Cutaneous Melanoma, 2024; Grupo Brasileiro de Melanoma",
    "tags": [
      "melanoma",
      "espessura de Breslow",
      "linfonodo sentinela",
      "margens cirúrgicas",
      "melanoma acral"
    ],
    "tip": "Breslow > 0,8 mm = biópsia de linfonodo sentinela; margem de 1–2 cm entre 1 e 2 mm."
  },
  {
    "id": "mackenzie2026-38",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Homem de 52 anos, obeso, etilista crônico, apresenta hérnia umbilical de 4 cm, redutível, assintomática, descoberta em exame de rotina.\n\nA conduta recomendada, segundo as diretrizes cirúrgicas, é",
    "options": [
      "observação indefinida, pois hérnias umbilicais em adultos não complicam.",
      "antibioticoterapia preventiva.",
      "redução manual e acompanhamento ambulatorial.",
      "correção cirúrgica eletiva com uso de tela.",
      "hernioplastia somente se houver encarceramento."
    ],
    "correctAnswer": 3,
    "explanation": "Hérnia umbilical do adulto tem tendência a aumentar e risco de encarceramento, sobretudo com obesidade e aumento da pressão abdominal. Defeitos ≥ 1 cm em pacientes aptos devem ser corrigidos eletivamente, e as diretrizes recomendam o uso de tela para reduzir a recidiva (defeito de 4 cm).",
    "commentary": "Observação indefinida (A): ao contrário da criança, no adulto a hérnia umbilical não fecha e pode complicar.\n\nAntibiótico preventivo (B): não tem indicação.\n\nRedução manual e acompanhamento (C): não resolve o defeito.\n\nOperar só se encarcerar (E): a cirurgia de urgência tem morbimortalidade bem maior que a eletiva.",
    "reference": "Henriksen NA et al. Guidelines for treatment of umbilical and epigastric hernias from the European Hernia Society and Americas Hernia Society, 2020",
    "tags": [
      "hérnia umbilical",
      "hernioplastia",
      "tela",
      "hérnia da parede abdominal"
    ],
    "tip": "Hérnia umbilical no adulto: corrigir eletivamente; tela se defeito ≥ 1 cm."
  },
  {
    "id": "mackenzie2026-39",
    "topography": "3.3",
    "topic": "Colangite aguda",
    "module": "Cirurgia",
    "text": "Mulher de 48 anos chega ao pronto-socorro com febre alta, icterícia e dor em hipocôndrio direito. Na avaliação, apresenta pressão arterial (PA) 85 × 50 mmHg e confusão mental.\n\nRealizou exame físico doloroso em hipocôndrio direito, sem sinais peritoneais.\n\nDiante desse caso, a conduta prioritária será",
    "options": [
      "observação clínica.",
      "alta hospitalar após analgesia.",
      "radioterapia abdominal.",
      "apenas antibióticos orais.",
      "reanimação hemodinâmica + antibióticos endovenosos e descompressão biliar urgente (CPRE)."
    ],
    "correctAnswer": 4,
    "explanation": "Febre, icterícia e dor em hipocôndrio direito (tríade de Charcot) com hipotensão e confusão mental (pêntade de Reynolds): colangite aguda grave (Tóquio grau III). A conduta é ressuscitação volêmica, antibiótico endovenoso de amplo espectro e drenagem biliar urgente, preferencialmente por CPRE.",
    "commentary": "Observação (A), alta (B) e antibiótico oral (D): inadequados para colangite com choque.\n\nRadioterapia (C): sem papel.",
    "reference": "Tokyo Guidelines 2018 (TG18) – Management of acute cholangitis",
    "tags": [
      "colangite aguda",
      "pêntade de Reynolds",
      "CPRE",
      "sepse biliar"
    ],
    "tip": "Pêntade de Reynolds = drenagem biliar urgente."
  },
  {
    "id": "mackenzie2026-40",
    "topography": "8",
    "topic": "Feocromocitoma",
    "module": "Cirurgia",
    "text": "Você atende a uma mulher de 42 anos que apresenta crises recorrentes de cefaleia, palpitações e sudorese intensa. PA em repouso: 180 x 110 mmHg. Exames de catecolaminas urinárias: elevadas. TC de abdome mostra massa de 4 cm em adrenal direita.\n\nDiante desse quadro, a conduta cirúrgica adequada é",
    "options": [
      "adrenalectomia imediata, sem preparo pré-operatório.",
      "radioterapia abdominal profilática.",
      "adrenalectomia, após preparo com bloqueio alfa-adrenérgico.",
      "quimioterapia exclusiva com ciclofosfamida.",
      "apenas acompanhamento clínico, sem cirurgia."
    ],
    "correctAnswer": 2,
    "explanation": "Crises de cefaleia, palpitações e sudorese com hipertensão grave, catecolaminas elevadas e massa adrenal: feocromocitoma. O tratamento é a adrenalectomia (preferencialmente laparoscópica), mas só após preparo pré-operatório com bloqueio alfa-adrenérgico (doxazosina ou fenoxibenzamina) por 7–14 dias, expansão volêmica e, depois do alfa, betabloqueador se houver taquicardia — para evitar crise hipertensiva intraoperatória.",
    "commentary": "Adrenalectomia sem preparo (A): risco de crise hipertensiva, arritmias e morte durante a manipulação do tumor.\n\nRadioterapia (B) e quimioterapia exclusiva (D): não são tratamento do feocromocitoma localizado.\n\nApenas acompanhamento (E): o tumor deve ser ressecado.",
    "reference": "Lenders JWM et al. Pheochromocytoma and Paraganglioma: An Endocrine Society Clinical Practice Guideline, 2014",
    "tags": [
      "feocromocitoma",
      "adrenalectomia",
      "bloqueio alfa-adrenérgico",
      "hipertensão secundária"
    ],
    "tip": "Feocromocitoma: alfa antes do beta, depois cirurgia."
  },
  {
    "id": "mackenzie2026-41",
    "topography": "3.1",
    "topic": "Hemorragia digestiva baixa",
    "module": "Pediatria",
    "text": "Lactente de 18 meses é trazido para atendimento ambulatorial com sangramento intestinal vivo, indolor e intermitente, há aproximadamente 6 meses. Não há perda ponderal.\n\nHemograma apresenta anemia microcítica e hipocrômica. Está em bom estado geral e o exame físico é normal.\n\nA hipótese diagnóstica para o caso é",
    "options": [
      "intolerância à lactose.",
      "volvo intestinal.",
      "intussuscepção intestinal.",
      "alergia à proteína do leite de vaca (APLV).",
      "divertículo de Meckel."
    ],
    "correctAnswer": 4,
    "explanation": "Sangramento retal vivo, indolor, intermitente e com anemia ferropriva em criança pequena e saudável é a apresentação clássica do divertículo de Meckel com mucosa gástrica ectópica, que ulcera o íleo adjacente. O exame de escolha é a cintilografia com tecnécio-99m (pertecnetato).",
    "commentary": "Intolerância à lactose (A): causa diarreia, distensão e flatulência, sem sangramento.\n\nVolvo intestinal (B) e intussuscepção (C): são quadros agudos com dor, vômitos e obstrução; a intussuscepção dá fezes em \"geleia de framboesa\" com cólica.\n\nAPLV (D): a proctocolite alérgica ocorre em lactentes jovens (primeiros meses), com raias de sangue e muco nas fezes.",
    "reference": "Nelson Textbook of Pediatrics, 21ª ed. – Divertículo de Meckel",
    "tags": [
      "divertículo de Meckel",
      "hemorragia digestiva baixa",
      "anemia ferropriva",
      "cintilografia"
    ],
    "tip": "Regra dos 2 do Meckel: 2% da população, 2 pés da válvula ileocecal, sintomas antes dos 2 anos."
  },
  {
    "id": "mackenzie2026-42",
    "topography": "3.1",
    "topic": "Doença celíaca",
    "module": "Pediatria",
    "text": "Pré-escolar de 3 anos, com diarreia crônica, distensão abdominal e baixo peso, é submetido à investigação e o diagnóstico de doença celíaca é confirmado.\n\nO tratamento nesse caso é",
    "options": [
      "dieta isenta de glúten por toda a vida.",
      "dieta sem lactose.",
      "com uso de probióticos.",
      "com dieta isenta de proteína do leite de vaca.",
      "com dieta sem carboidrato."
    ],
    "correctAnswer": 0,
    "explanation": "O único tratamento da doença celíaca é a dieta isenta de glúten (trigo, centeio, cevada e contaminação cruzada) por toda a vida, que leva à recuperação da mucosa e evita complicações (osteoporose, linfoma, baixa estatura).",
    "commentary": "Dieta sem lactose (B): pode ser útil de forma transitória pela deficiência secundária de lactase, mas não trata a doença.\n\nProbióticos (C): não são tratamento.\n\nDieta sem proteína do leite de vaca (D): é o tratamento da APLV.\n\nDieta sem carboidrato (E): sem fundamento.",
    "reference": "Ministério da Saúde – PCDT da Doença Celíaca, 2015; ESPGHAN 2020 Guidelines for Diagnosing Coeliac Disease",
    "tags": [
      "doença celíaca",
      "dieta sem glúten",
      "diarreia crônica"
    ],
    "tip": "Celíaca: glúten zero, para sempre."
  },
  {
    "id": "mackenzie2026-43",
    "topography": "4.1",
    "topic": "Síndrome nefrítica",
    "module": "Pediatria",
    "text": "Escolar de 8 anos é trazido à emergência com queixa de inapetência, “urina escura e inchaço nas pernas e face”, de início há uma semana, associados à oligúria. Realizou tratamento para impetigo duas semanas antes do início dos sintomas. Ao exame, encontra-se em regular estado geral, com edema em membros inferiores e periorbitário, e hipertensão arterial.\n\nA hipótese diagnóstica, nesse caso, é",
    "options": [
      "síndrome nefrótica.",
      "glomerulonefrite aguda pós-estreptocócica.",
      "vasculite por IgA.",
      "pielonefrite aguda.",
      "nefropatia por IgA."
    ],
    "correctAnswer": 1,
    "explanation": "Escolar com síndrome nefrítica (hematúria/urina escura, edema, hipertensão e oligúria) duas semanas após impetigo: glomerulonefrite aguda pós-estreptocócica. O período de latência após piodermite é de 3 a 6 semanas (1–3 após faringite). Espera-se C3 baixo, que normaliza em até 8 semanas.",
    "commentary": "Síndrome nefrótica (A): edema com proteinúria maciça e hipoalbuminemia, geralmente sem hipertensão e sem hematúria macroscópica.\n\nVasculite por IgA (C): púrpura palpável, artralgia e dor abdominal.\n\nPielonefrite (D): febre, dor lombar e piúria, sem edema e hipertensão.\n\nNefropatia por IgA (E): hematúria 1–3 dias após infecção, sem latência de semanas.",
    "reference": "Sociedade Brasileira de Pediatria – Tratado de Pediatria, 5ª ed.; Nelson Textbook of Pediatrics, 21ª ed.",
    "tags": [
      "glomerulonefrite pós-estreptocócica",
      "síndrome nefrítica",
      "impetigo",
      "hematúria"
    ],
    "tip": "Piodermite → GNPE em 3–6 semanas; faringite → 1–3 semanas."
  },
  {
    "id": "mackenzie2026-44",
    "topography": "15",
    "topic": "Imunização",
    "module": "Pediatria",
    "text": "Um escolar de 9 anos, sexo masculino, é trazido à consulta pediátrica de rotina, e sua mãe questiona quando ele deverá receber a vacina de papilomavírus humano (HPV), no Sistema Único de Saúde.\n\nDe acordo com as recomendações do Programa Nacional de Imunizações do Ministério da Saúde, a vacinação contra o HPV, nesse caso,",
    "options": [
      "deve ser feita com uma dose a partir de 11 anos.",
      "deve ser feita com duas doses.",
      "não está indicada, pois a recomendação é apenas para sexo feminino.",
      "deve ser feita com duas doses a partir de 11 anos.",
      "deve ser feita com uma única dose."
    ],
    "correctAnswer": 4,
    "explanation": "Desde 2024 o PNI adota esquema de dose única da vacina HPV4 para meninas e meninos de 9 a 14 anos. Portanto, o menino de 9 anos já pode receber a vacina agora, em dose única.",
    "commentary": "Dose única a partir de 11 anos (A): a faixa etária atual para meninos começa aos 9 anos (a idade de 11 era da época da introdução para meninos).\n\nDuas doses (B) e (D): o esquema de 2 doses foi substituído por dose única na faixa de 9 a 14 anos.\n\nSó para meninas (C): meninos são vacinados no SUS desde 2017.",
    "reference": "Ministério da Saúde – Nota Técnica nº 41/2024-CGICI/DPNI/SVSA (dose única de HPV)",
    "tags": [
      "vacina HPV",
      "calendário vacinal",
      "PNI",
      "imunização"
    ],
    "tip": "HPV no SUS: dose única de 9 a 14 anos, meninas e meninos."
  },
  {
    "id": "mackenzie2026-45",
    "topography": "15",
    "topic": "Imunização",
    "module": "Pediatria",
    "text": "Durante consulta de puericultura de um lactente de 7 meses, ao conferir a história imunológica, você identifica que foi administrada uma dose da vacina de Influenza aos 6 meses de vida.\n\nDe acordo com as recomendações do Programa Nacional de Imunizações, a orientação sobre a vacinação de Influenza no caso apresentado é",
    "options": [
      "administrar uma dose em um ano.",
      "administrar uma dose com 12 meses de idade.",
      "administrar uma dose em um ano com 0,5 mL.",
      "completar o esquema com uma dose.",
      "dizer que o esquema vacinal está completo."
    ],
    "correctAnswer": 3,
    "explanation": "Crianças de 6 meses a menores de 9 anos que recebem vacina influenza pela primeira vez precisam de 2 doses, com intervalo de 30 dias. Como o lactente recebeu a primeira dose aos 6 meses, deve completar o esquema com a segunda dose (0,25 mL nessa faixa, conforme o produto) — depois, uma dose anual.",
    "commentary": "Uma dose em um ano (A) ou aos 12 meses (B) e dose de 0,5 mL em um ano (C): ignoram que a primovacinação nessa idade exige duas doses com 30 dias de intervalo.\n\nEsquema completo (E): uma dose isolada não completa a primovacinação.",
    "reference": "Ministério da Saúde – Informe Técnico da Campanha Nacional de Vacinação contra a Influenza, 2025",
    "tags": [
      "vacina influenza",
      "calendário vacinal",
      "PNI",
      "imunização"
    ],
    "tip": "Influenza: primeira vez antes dos 9 anos = 2 doses com 30 dias."
  },
  {
    "id": "mackenzie2026-46",
    "topography": "15",
    "topic": "Imunização",
    "module": "Pediatria",
    "text": "Menino, 7 meses, é trazido para consulta pediátrica de rotina, e a mãe quer saber quando será a próxima dose da vacina meningocócica no Sistema Único de Saúde. Ela traz a Caderneta de Vacinação do menor e, até o momento, foram administradas duas doses da vacina meningocócica C (a primeira aos 3 e a segunda aos 5 meses de vida).\n\nSobre a vacinação contra meningite, seguindo a recomendação do Programa Nacional de Imunizações vigente a partir de julho de 2025, nesse caso, a orientação é",
    "options": [
      "administrar uma dose de reforço da vacina meningocócica C aos 12 meses.",
      "administrar uma dose de reforço da vacina meningocócica ACWY aos 12 meses.",
      "administrar uma dose de reforço da vacina meningocócica C aos 15 meses.",
      "administrar uma dose de reforço da vacina meningocócica C imediatamente.",
      "ressaltar que a vacinação meningocócica C está completa."
    ],
    "correctAnswer": 1,
    "explanation": "A partir de julho de 2025, o PNI substituiu o reforço da meningocócica C aos 12 meses pela vacina meningocócica ACWY. O esquema ficou: meningocócica C aos 3 e 5 meses e reforço com ACWY aos 12 meses (além da dose de ACWY na adolescência).",
    "commentary": "Reforço com meningocócica C aos 12 meses (A): era o esquema anterior à mudança de 2025.\n\nReforço com C aos 15 meses (C) ou imediatamente (D): idades/intervalos incorretos.\n\nEsquema completo (E): falta o reforço aos 12 meses.",
    "reference": "Ministério da Saúde – Nota Técnica sobre a ampliação da vacina meningocócica ACWY no Calendário Nacional (2025)",
    "tags": [
      "vacina meningocócica",
      "calendário vacinal",
      "PNI",
      "imunização"
    ],
    "tip": "Desde 07/2025: MenC aos 3 e 5 meses, reforço com ACWY aos 12 meses."
  },
  {
    "id": "mackenzie2026-47",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Pediatria",
    "text": "Lactente de 12 meses é trazido à consulta pediátrica porque a mãe, que coabita com ele, recebeu diagnóstico de tuberculose pulmonar (forma bacilífera), há 10 dias. O menor está assintomático, recebeu BCG ao nascer, tem radiografia de tórax normal e prova tuberculínica de 7 mm.\n\nA conduta para o lactente é",
    "options": [
      "iniciar tratamento para tuberculose ativa.",
      "repetir a prova tuberculínica em 8 semanas.",
      "realizar acompanhamento clínico por 8 semanas.",
      "repetir radiografia de tórax em 8 semanas.",
      "iniciar tratamento preventivo para tuberculose."
    ],
    "correctAnswer": 4,
    "explanation": "Criança contato de caso bacilífero, assintomática e com radiografia normal: exclui-se tuberculose ativa. Para contatos, PT ≥ 5 mm é considerada positiva, independentemente da BCG — assim, a PT de 7 mm define infecção latente (ILTB). Lactentes têm alto risco de progressão para formas graves (miliar, meníngea), por isso se indica tratamento preventivo (rifampicina por 4 meses ou isoniazida por 6–9 meses).",
    "commentary": "Tratar tuberculose ativa (A): não há sintomas nem alteração radiológica.\n\nRepetir a PT em 8 semanas (B): é a conduta quando a PT inicial é < 5 mm, para detectar viragem.\n\nApenas acompanhamento (C): deixaria sem tratamento uma ILTB de alto risco.\n\nRepetir RX em 8 semanas (D): não há indicação com criança assintomática e ILTB definida.",
    "reference": "Ministério da Saúde – Manual de Recomendações para o Controle da Tuberculose no Brasil, 2ª ed. atualizada (2019); Protocolo de Vigilância da ILTB, 2022",
    "tags": [
      "tuberculose",
      "infecção latente por tuberculose",
      "prova tuberculínica",
      "contato domiciliar"
    ],
    "tip": "Contato com PT ≥ 5 mm e RX normal = tratar ILTB."
  },
  {
    "id": "mackenzie2026-48",
    "topography": "11",
    "module": "Pediatria",
    "text": "Um lactente de 2 meses é internado com tosse paroxística precedida de sintomas gripais, e o diagnóstico de coqueluche é confirmado.\n\nA antibioticoterapia de primeira escolha para o tratamento da coqueluche deve ser feita com",
    "options": [
      "azitromicina por 3 dias.",
      "azitromicina por 5 dias.",
      "sulfametoxazol e trimetropim por 7 dias.",
      "eritromicina por 5 dias.",
      "claritromicina por 5 dias."
    ],
    "correctAnswer": 1,
    "explanation": "O macrolídeo de escolha para coqueluche, em qualquer idade, é a azitromicina por 5 dias (10 mg/kg/dia nos menores de 6 meses). É preferida à eritromicina, sobretudo em menores de 1 mês, pelo risco de estenose hipertrófica do piloro associado à eritromicina e pela melhor posologia.",
    "commentary": "Azitromicina por 3 dias (A): o esquema preconizado é de 5 dias.\n\nSulfametoxazol-trimetoprima (C): alternativa para alérgicos a macrolídeos, contraindicada em menores de 2 meses.\n\nEritromicina (D): alternativa, por 7–14 dias, e evitada em lactentes jovens.\n\nClaritromicina (E): alternativa, por 7 dias, não recomendada em menores de 1 mês.",
    "reference": "Ministério da Saúde – Guia de Vigilância em Saúde, 6ª ed. (2024) – Coqueluche",
    "tags": [
      "coqueluche",
      "azitromicina",
      "infecção por Bordetella pertussis",
      "lactente"
    ],
    "tip": "Coqueluche: azitromicina 5 dias (D1 10 mg/kg/dia)."
  },
  {
    "id": "mackenzie2026-49",
    "topography": "10",
    "topic": "Tuberculose",
    "module": "Pediatria",
    "text": "Um lactente de 10 meses é trazido ao ambulatório de Pediatria porque está apresentando febre e tosse há aproximadamente um mês, além de perda de peso (não aferida) no período. Já realizou tratamento por duas vezes, com antibioticoterapia oral, desde o início dos sintomas, sem melhora. A radiografia de tórax atual demonstra adenomegalia hilar à direita. A mãe, que é a cuidadora do menor, recebeu diagnóstico de tuberculose pulmonar há uma semana (baciloscopia do escarro +++). A prova tuberculínica do lactente em questão é de 9 mm, seu exame físico é normal, e encontra-se abaixo do Z score -3 nas curvas peso para idade e índice de massa corporal para idade.\n\nDe acordo com o Sistema de Pontuação para Diagnóstico de tuberculose em Crianças do Ministério da Saúde, o somatório foi de",
    "options": [
      "50 pontos, e a recomendação é iniciar tratamento para tuberculose ativa.",
      "35 pontos, e a recomendação é iniciar tratamento para tuberculose ativa.",
      "40 pontos, e a recomendação é iniciar tratamento para tuberculose ativa.",
      "30 pontos, e a recomendação é iniciar tratamento para tuberculose ativa à critério clínico.",
      "25 pontos, e a recomendação é iniciar tratamento para tuberculose ativa."
    ],
    "correctAnswer": 0,
    "explanation": "Aplicando o escore do Ministério da Saúde para crianças com baciloscopia negativa: quadro clínico — febre, tosse e emagrecimento há mais de 2 semanas, sem melhora com antibióticos (15 pontos); radiografia — adenomegalia hilar (15 pontos); contato com adulto bacilífero (10 pontos); prova tuberculínica de 9 mm em vacinado com BCG há menos de 2 anos, faixa de 5–9 mm (5 pontos); desnutrição grave, peso abaixo de escore Z −3 (5 pontos). Total: 50 pontos — ≥ 40 indica diagnóstico muito provável e início do tratamento.",
    "commentary": "35 pontos (B) e 40 pontos (C): somam menos que o caso pontua; 30–35 indicam diagnóstico possível.\n\n30 pontos a critério clínico (D): subestima a pontuação.\n\n25 pontos (E): ≤ 25 é diagnóstico pouco provável e não indicaria tratamento.",
    "reference": "Ministério da Saúde – Manual de Recomendações para o Controle da Tuberculose no Brasil, 2ª ed. atualizada (2019) – Escore para diagnóstico em crianças",
    "tags": [
      "tuberculose na infância",
      "escore diagnóstico",
      "prova tuberculínica",
      "desnutrição"
    ],
    "tip": "Escore TB infantil: ≥ 40 trata; 30–35 a critério clínico; ≤ 25 improvável."
  },
  {
    "id": "mackenzie2026-50",
    "topography": "11",
    "topic": "Pneumonia infantil",
    "module": "Pediatria",
    "text": "A frequência respiratória (FR) deve sempre ser aferida em caso de criança com infecção respiratória aguda, visando o diagnóstico de pneumonia adquirida na comunidade.\n\nNa ausência de febre ou sibilância, no momento do exame físico, a FR classificada como taquipneia, de acordo com a faixa etária, é",
    "options": [
      "≥ 60 irpm nos menores de 2 meses de idade.",
      "≥ 40 irpm naqueles entre 2 e 11 meses de idade.",
      "≥ 20 irpm naqueles entre 1 e 4 anos de idade.",
      "≥ 30 irpm naqueles entre 1 e 4 anos de idade.",
      "≥ 50 irpm nos menores de 2 meses de idade."
    ],
    "correctAnswer": 0,
    "explanation": "Pelos critérios da OMS/AIDPI, taquipneia é FR ≥ 60 irpm em menores de 2 meses, ≥ 50 irpm de 2 a 11 meses e ≥ 40 irpm de 1 a 4 anos. A única alternativa compatível é ≥ 60 irpm nos menores de 2 meses.",
    "commentary": "≥ 40 irpm entre 2 e 11 meses (B): o corte nessa faixa é 50.\n\n≥ 20 (C) e ≥ 30 irpm (D) entre 1 e 4 anos: o corte é 40.\n\n≥ 50 irpm nos menores de 2 meses (E): o corte é 60.",
    "reference": "Ministério da Saúde/OPAS – Manual AIDPI Criança; Sociedade Brasileira de Pediatria – Pneumonia adquirida na comunidade",
    "tags": [
      "pneumonia adquirida na comunidade",
      "taquipneia",
      "AIDPI",
      "frequência respiratória"
    ],
    "tip": "Taquipneia OMS: 60 (< 2 m), 50 (2–11 m), 40 (1–4 anos)."
  },
  {
    "id": "mackenzie2026-51",
    "topography": "11",
    "topic": "Convulsão febril",
    "module": "Pediatria",
    "text": "As crises convulsivas febris são aquelas que ocorrem em crianças neurologicamente normais com menos de 6 anos de idade.\n\nSobre a convulsão febril, é correto afirmar que",
    "options": [
      "um período de sonolência após o evento ictal de alguns minutos é incomum.",
      "não ocorre durante infecções virais ou bacterianas.",
      "em geral, ocorre no início da elevação rápida da temperatura.",
      "não acontece a recorrência após o primeiro episódio.",
      "não está relacionada à febre decorrente da vacinação contra alguns vírus."
    ],
    "correctAnswer": 2,
    "explanation": "A convulsão febril simples ocorre tipicamente nas primeiras horas da febre, durante a elevação rápida da temperatura, em crianças de 6 meses a 5 anos sem infecção do SNC. É generalizada, dura menos de 15 minutos e não se repete em 24 h; sonolência pós-ictal breve é esperada.",
    "commentary": "Sonolência pós-ictal incomum (A): um período curto de sonolência é comum.\n\nNão ocorre em infecções (B): a febre costuma vir de infecções virais (IVAS, otite, roséola) ou bacterianas extracranianas.\n\nNão recorre (D): cerca de 30% das crianças têm recorrência, mais ainda se o primeiro episódio ocorreu antes de 1 ano.\n\nNão se relaciona à febre vacinal (E): a febre pós-vacina (ex.: tríplice viral, DTP) também pode desencadear crise.",
    "reference": "American Academy of Pediatrics – Febrile Seizures: Clinical Practice Guideline, 2011; SBP – Tratado de Pediatria",
    "tags": [
      "convulsão febril",
      "crise convulsiva",
      "neurologia pediátrica"
    ],
    "tip": "Convulsão febril: na subida da febre, criança de 6 m a 5 anos, 1/3 recorre."
  },
  {
    "id": "mackenzie2026-52",
    "topography": "9",
    "topic": "Leucemias",
    "module": "Pediatria",
    "text": "Pré-escolar de 3 anos é trazido à emergência com queixa de dor óssea em membros inferiores, de início há aproximadamente 30 dias, que vem apresentando piora progressiva. Além da queixa álgica, apresenta febre associada.\n\nAo exame, apresenta palidez, petéquias e equimoses difusas, hepatoesplenomegalia e linfomegalias generalizadas. O hemograma realizado evidencia anemia, hiperleucocitose (50 mil leucócitos/mm³), presença de blastos e trombocitopenia.\n\nDe acordo com os dados apresentados, o diagnóstico mais provável é",
    "options": [
      "mononucleose infecciosa.",
      "leucemia linfoide aguda.",
      "artrite reumatoide juvenil.",
      "trombocitopenia imune primária.",
      "anemia aplástica."
    ],
    "correctAnswer": 1,
    "explanation": "Pré-escolar com dor óssea, febre, palidez, petéquias/equimoses, hepatoesplenomegalia e linfonodomegalias, com anemia, plaquetopenia, hiperleucocitose e blastos no sangue periférico: leucemia linfoide aguda, o câncer mais comum da infância, com pico entre 2 e 5 anos. Confirma-se por mielograma e imunofenotipagem.",
    "commentary": "Mononucleose (A): pode ter linfonodomegalia e esplenomegalia, mas com linfócitos atípicos, não blastos, e sem pancitopenia.\n\nArtrite idiopática juvenil (C): pode simular dor óssea e febre, mas não explica blastos e citopenias.\n\nTrombocitopenia imune (D): plaquetopenia isolada em criança bem, sem visceromegalias.\n\nAnemia aplástica (E): pancitopenia sem blastos e sem organomegalias.",
    "reference": "Ministério da Saúde/INCA – Diagnóstico precoce do câncer na criança e no adolescente; Nelson Textbook of Pediatrics, 21ª ed.",
    "tags": [
      "leucemia linfoide aguda",
      "câncer infantil",
      "dor óssea",
      "pancitopenia"
    ],
    "tip": "Dor óssea + citopenias + organomegalias em pré-escolar = LLA."
  },
  {
    "id": "mackenzie2026-53",
    "topography": "11",
    "topic": "Bronquiolite",
    "module": "Pediatria",
    "text": "A bronquiolite viral aguda (BVA) é uma infecção viral que acomete as vias aéreas de pequeno calibre dos lactentes. É uma das principais causas de morbimortalidade e internação hospitalar, dentre as afecções respiratórias no primeiro ano de vida.\n\nAcerca do diagnóstico da BVA, é correto afirmar que",
    "options": [
      "a radiografia de tórax é necessária mesmo nos casos leves.",
      "o hemograma é fundamental para descartar infecção bacteriana.",
      "é feito com base na história clínica e no exame físico.",
      "a gasometria está indicada em todos os casos para comprovar hipóxia.",
      "o isolamento do vírus sincicial é fundamental."
    ],
    "correctAnswer": 2,
    "explanation": "O diagnóstico de bronquiolite viral aguda é clínico: lactente (principalmente < 1 ano) com pródromo de coriza seguido de tosse, taquipneia, sibilos e/ou crepitações, no período sazonal. As diretrizes desaconselham exames de rotina; radiografia, hemograma, gasometria e pesquisa viral ficam para casos graves, atípicos ou para fins de isolamento hospitalar.",
    "commentary": "Radiografia mesmo em casos leves (A): não é recomendada; leva a uso desnecessário de antibiótico.\n\nHemograma (B): não diferencia infecção viral de bacteriana nesse contexto.\n\nGasometria em todos (D): a oximetria de pulso basta na maioria; gasometria só em quadros graves.\n\nIsolamento do VSR (E): não altera o tratamento; útil apenas para vigilância e coorte hospitalar.",
    "reference": "Sociedade Brasileira de Pediatria – Diretrizes para o manejo da infecção causada pelo VSR, 2017; AAP Clinical Practice Guideline: Bronchiolitis, 2014",
    "tags": [
      "bronquiolite viral aguda",
      "vírus sincicial respiratório",
      "lactente",
      "diagnóstico clínico"
    ],
    "tip": "Bronquiolite: diagnóstico clínico, sem exames de rotina."
  },
  {
    "id": "mackenzie2026-54",
    "topography": "11",
    "module": "Pediatria",
    "text": "Lactente de 1 mês de vida apresenta vômitos há 15 dias, não biliosos, em jato, que ocorrem 30 minutos após a mamada. A mãe se queixa de que ele apresenta uma fome insaciável, apesar dos vômitos. Ao exame do abdome, há uma tumoração móvel na topografia paramediana do quadrante superior direito.\n\nA hipótese diagnóstica, nesse caso, é",
    "options": [
      "doença do refluxo gastroesofágico.",
      "alergia à proteína do leite de vaca.",
      "hiperplasia congênita de suprarrenal.",
      "estenose hipertrófica do piloro.",
      "esofagite eosinofílica."
    ],
    "correctAnswer": 3,
    "explanation": "Lactente de 3 a 6 semanas com vômitos não biliosos, em jato, pós-prandiais, fome persistente após vomitar e \"oliva\" palpável no quadrante superior direito: estenose hipertrófica do piloro. Confirma-se por ultrassonografia (espessura do músculo ≥ 3–4 mm, comprimento ≥ 15–17 mm). Espera-se alcalose metabólica hipoclorêmica e hipocalêmica, que deve ser corrigida antes da piloromiotomia.",
    "commentary": "DRGE (A): regurgitações sem jato progressivo e sem massa palpável.\n\nAPLV (B): pode causar vômitos, mas sem oliva pilórica e geralmente com outras manifestações (sangue nas fezes, dermatite).\n\nHiperplasia adrenal congênita (C): a forma perdedora de sal dá vômitos com hiponatremia e hipercalemia, sem massa.\n\nEsofagite eosinofílica (E): rara nessa idade, com disfagia/recusa alimentar.",
    "reference": "Nelson Textbook of Pediatrics, 21ª ed. – Estenose hipertrófica do piloro",
    "tags": [
      "estenose hipertrófica do piloro",
      "vômitos no lactente",
      "alcalose metabólica",
      "cirurgia pediátrica"
    ],
    "tip": "Vômito em jato + fome + oliva = estenose de piloro; alcalose hipoclorêmica."
  },
  {
    "id": "mackenzie2026-55",
    "topography": "11",
    "module": "Pediatria",
    "text": "A melanose pustulosa transitória neonatal é uma dermatose benigna que acomete 1 a 4% dos recém-nascidos.\n\nSobre a doença em questão, é correto afirmar que",
    "options": [
      "são lesões vesicopustulosas que acometem apenas o tronco.",
      "as lesões vesicopustulosas estão presentes desde o nascimento.",
      "na evolução, as lesões não se rompem, mantendo aspecto de vesículas.",
      "é mais observada em crianças com fototipos I e III.",
      "as lesões não acometem palmas e plantas."
    ],
    "correctAnswer": 1,
    "explanation": "A melanose pustulosa transitória neonatal caracteriza-se por pústulas superficiais, estéreis e frágeis já presentes ao nascimento, que se rompem deixando colarete de descamação e, depois, máculas hiperpigmentadas que duram semanas a meses. É mais frequente em recém-nascidos de pele negra e pode acometer qualquer área, inclusive palmas, plantas, face e pescoço.",
    "commentary": "Apenas no tronco (A): pode acometer todo o corpo, inclusive extremidades.\n\nLesões não se rompem (C): são frágeis e se rompem facilmente, evoluindo com colarete e mácula pigmentada.\n\nFototipos I a III (D): predomina em fototipos altos (pele negra).\n\nPoupam palmas e plantas (E): podem acometê-las, ao contrário do eritema tóxico.",
    "reference": "Sociedade Brasileira de Pediatria – Dermatoses do recém-nascido; Paller AS – Hurwitz Clinical Pediatric Dermatology, 6ª ed.",
    "tags": [
      "melanose pustulosa transitória neonatal",
      "dermatologia neonatal",
      "recém-nascido"
    ],
    "tip": "Melanose pustulosa: já nasce com pústulas, pele negra, deixa mancha; eritema tóxico surge no 2º–3º dia."
  },
  {
    "id": "mackenzie2026-56",
    "topography": "11",
    "module": "Pediatria",
    "text": "Lactente de 18 meses é trazido à emergência com febre há 3 dias, evoluindo com pápulas e vesículas distribuídas em região oral, mãos e pés (principalmente em palmas e plantas).\n\nA hipótese diagnóstica para o caso é",
    "options": [
      "herpes zoster.",
      "varicela.",
      "sarampo.",
      "síndrome mão-pé-boca.",
      "eritema multiforme."
    ],
    "correctAnswer": 3,
    "explanation": "Criança pequena com febre seguida de vesículas na mucosa oral e lesões papulovesiculares em mãos e pés (palmas e plantas): doença mão-pé-boca, causada por enterovírus (principalmente Coxsackie A16 e enterovírus 71). Tratamento sintomático, com atenção à hidratação.",
    "commentary": "Herpes-zóster (A): lesões agrupadas em dermátomo, raro nessa idade.\n\nVaricela (B): vesículas em diferentes estágios, de distribuição centrípeta (tronco e face), poupando palmas e plantas.\n\nSarampo (C): exantema maculopapular craniocaudal com tosse, coriza, conjuntivite e manchas de Koplik.\n\nEritema multiforme (E): lesões em alvo, geralmente associadas a herpes simples ou drogas.",
    "reference": "Ministério da Saúde – Doença mão-pé-boca; SBP – Tratado de Pediatria",
    "tags": [
      "doença mão-pé-boca",
      "enterovírus",
      "doenças exantemáticas",
      "vírus Coxsackie"
    ],
    "tip": "Vesículas na boca + palmas + plantas = mão-pé-boca."
  },
  {
    "id": "mackenzie2026-57",
    "topography": "11",
    "module": "Pediatria",
    "text": "A hipertensão arterial sistêmica é um problema de saúde pública mundial, que tem sofrido um aumento da prevalência nos casos pediátricos, principalmente associado ao sobrepeso e obesidade nessa faixa etária.\n\nNa faixa etária de 1 a 13 anos, a hipertensão arterial sistêmica é definida como um valor da média da pressão arterial sistólica e/ou diastólica, aferida em três ou mais ocasiões diferentes, maior ou igual ao",
    "options": [
      "percentil 50 para sexo, idade e percentil de altura.",
      "percentil 50 para sexo, idade e percentil de peso.",
      "percentil 90 para sexo, idade e percentil de altura.",
      "percentil 95 para sexo, idade e percentil de altura.",
      "percentil 95 para sexo, idade e percentil de peso."
    ],
    "correctAnswer": 3,
    "explanation": "Pelas diretrizes da AAP (2017) e da SBP, em crianças de 1 a 13 anos, hipertensão arterial é PA sistólica e/ou diastólica ≥ percentil 95 para sexo, idade e percentil de altura, em três ou mais ocasiões. Entre o p90 e o p95 é PA elevada. A partir dos 13 anos usam-se valores fixos (≥ 130/80 mmHg).",
    "commentary": "Percentil 50 (A e B): representa a mediana, não o limite diagnóstico.\n\nPercentil 90 (C): define PA elevada, não hipertensão.\n\nPercentil 95 para peso (E): as tabelas são ajustadas pela altura, não pelo peso.",
    "reference": "Flynn JT et al. Clinical Practice Guideline for Screening and Management of High Blood Pressure in Children and Adolescents (AAP), 2017; SBP – Manual de Orientação: Hipertensão arterial na infância e adolescência, 2019",
    "tags": [
      "hipertensão arterial na infância",
      "pressão arterial",
      "percentil",
      "puericultura"
    ],
    "tip": "Criança 1–13 anos: HAS ≥ p95 para sexo, idade e altura."
  },
  {
    "id": "mackenzie2026-58",
    "topography": "11",
    "topic": "Cardiopatias congênitas",
    "module": "Pediatria",
    "text": "O teste do coraçãozinho foi realizado em um recém-nascido a termo com 24 horas de vida e evidenciou saturação no membro superior direito de 96% e no membro inferior esquerdo de 95%.\n\nEsse resultado está",
    "options": [
      "alterado e deve ser repetido dentro de uma hora.",
      "dentro dos valores da normalidade.",
      "alterado e deve ser realizado um ecocardiograma.",
      "normal, mas, por ser exame de triagem, deve ser repetido em uma hora.",
      "alterado e deve ser repetido em uma semana."
    ],
    "correctAnswer": 1,
    "explanation": "A oximetria de pulso neonatal (teste do coraçãozinho), feita entre 24 e 48 h de vida, é normal quando a saturação é ≥ 95% no membro superior direito e no membro inferior, com diferença menor que 3% entre eles. Com 96% e 95% (diferença de 1%), o resultado é normal e não precisa ser repetido.",
    "commentary": "Alterado e repetir em 1 hora (A): repete-se apenas quando a saturação está entre 90% e 94% ou a diferença é ≥ 3%.\n\nAlterado com ecocardiograma (C): indicado se a saturação for < 90% ou o teste continuar alterado após a repetição.\n\nNormal, mas repetir (D): resultado normal encerra a triagem.\n\nRepetir em uma semana (E): não existe essa recomendação.",
    "reference": "Sociedade Brasileira de Pediatria – Diagnóstico precoce de cardiopatia congênita crítica: oximetria de pulso como ferramenta de triagem neonatal, 2022",
    "tags": [
      "teste do coraçãozinho",
      "cardiopatia congênita",
      "triagem neonatal",
      "oximetria de pulso"
    ],
    "tip": "Coraçãozinho normal: ≥ 95% nos dois membros e diferença < 3%."
  },
  {
    "id": "mackenzie2026-59",
    "topography": "11",
    "topic": "Obesidade infantil",
    "module": "Pediatria",
    "text": "Dois irmãos, um de 4 anos e outro de 9 anos, são trazidos à consulta pediátrica de rotina, sem queixas. Seus dados antropométricos foram aferidos e plotados nos gráficos de crescimento. O menino de 4 anos encontrava-se com o índice de massa corporal (IMC) entre o escore Z +1 e +2; o de 9 anos, com o IMC acima do escore Z +3.\n\nAs classificações do IMC do menino de 4 anos e do de 9 anos são, respectivamente, de",
    "options": [
      "risco de sobrepeso e sobrepeso.",
      "risco de sobrepeso e obesidade grave.",
      "obesidade e obesidade grave.",
      "sobrepeso e obesidade.",
      "obesidade grave e obesidade."
    ],
    "correctAnswer": 1,
    "explanation": "Pelas curvas da OMS, até 5 anos: escore Z entre +1 e +2 é risco de sobrepeso, entre +2 e +3 é sobrepeso, > +3 é obesidade. De 5 a 19 anos: entre +1 e +2 é sobrepeso, entre +2 e +3 é obesidade, > +3 é obesidade grave. Assim, o menino de 4 anos tem risco de sobrepeso e o de 9 anos, obesidade grave.",
    "commentary": "Risco de sobrepeso e sobrepeso (A): o de 9 anos, acima de +3, tem obesidade grave.\n\nObesidade e obesidade grave (C) e obesidade grave e obesidade (E): a classificação do menino de 4 anos está errada.\n\nSobrepeso e obesidade (D): aplica os pontos de corte das duas faixas etárias de forma trocada.",
    "reference": "Ministério da Saúde – Orientações para a coleta e análise de dados antropométricos (SISVAN); SBP – Manual de Avaliação Nutricional, 2021",
    "tags": [
      "obesidade infantil",
      "IMC",
      "curvas de crescimento",
      "escore Z",
      "puericultura"
    ],
    "tip": "IMC/idade: < 5 anos o mesmo escore Z vale uma categoria abaixo (risco de sobrepeso → sobrepeso → obesidade)."
  },
  {
    "id": "mackenzie2026-60",
    "topography": "7.2",
    "topic": "Escabiose",
    "module": "Pediatria",
    "text": "Escolar de 8 anos apresenta lesões papulovesiculares eritematosas, muito pruriginosas, acometendo espaços interdigitais, axilas, punhos e regiões interglúteas. A mãe apresenta lesões semelhantes.\n\nA hipótese diagnóstica, nesse caso, é",
    "options": [
      "dermatite atópica.",
      "dermatite de contato.",
      "exantema viral.",
      "escabiose.",
      "Tinea cruris."
    ],
    "correctAnswer": 3,
    "explanation": "Lesões papulovesiculares muito pruriginosas em interdígitos, punhos, axilas e região interglútea, com acometimento de familiar: escabiose (sarna), causada pelo Sarcoptes scabiei. O prurido piora à noite. Trata-se o paciente e todos os contactantes ao mesmo tempo (permetrina 5% ou ivermectina), com lavagem de roupas de cama.",
    "commentary": "Dermatite atópica (A): flexuras, pele seca, história pessoal/familiar de atopia, sem caráter contagioso.\n\nDermatite de contato (B): restrita à área de contato com o agente.\n\nExantema viral (C): lesões difusas, geralmente pouco pruriginosas e com febre.\n\nTinea cruris (E): placa eritematosa de borda ativa na região inguinal.",
    "reference": "Ministério da Saúde – Guia Prático de Escabiose; SBD – Escabiose",
    "tags": [
      "escabiose",
      "prurido",
      "dermatologia pediátrica",
      "ectoparasitose"
    ],
    "tip": "Prurido noturno + interdígitos/punhos + familiar com o mesmo quadro = escabiose."
  },
  {
    "id": "mackenzie2026-61",
    "topography": "5.2",
    "topic": "Assistência ao parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Parturiente em expulsivo optou por parir em posição de quatro apoios. Após a liberação do polo cefálico, observou-se retração da cabeça contra o períneo (sinal da tartaruga) e falha da restituição da cabeça.\n\nApós chamar por ajuda, a primeira conduta a ser tomada, nesse caso, é",
    "options": [
      "aplicar pressão fúndica simultânea à tração cefálica para liberar o ombro.",
      "realizar a manobra de McRoberts.",
      "manter a paciente em quatro apoios e realizar pressão suprapúbica dirigida ao ombro anterior.",
      "realizar episiotomia ampla e proceder diretamente à extração do braço posterior como primeira medida.",
      "executar manobra de Zavanelli (reposição cefálica) seguida de cesariana."
    ],
    "correctAnswer": 2,
    "explanation": "O sinal da tartaruga e a falha da restituição indicam distocia de ombros. Pelo gabarito oficial, como a parturiente já está em quatro apoios (posição de Gaskin, que por si amplia os diâmetros pélvicos), a primeira medida após pedir ajuda seria manter a posição e aplicar pressão suprapúbica sobre o ombro anterior, buscando aduzi-lo e desimpactá-lo da sínfise.",
    "commentary": "Pressão fúndica (A): proscrita — agrava a impactação e aumenta o risco de lesão do plexo braquial e rotura uterina.\n\nManobra de McRoberts (B): é a primeira manobra na posição de litotomia; pelo gabarito, não seria necessário mudar a paciente de posição.\n\nEpisiotomia ampla e extração do braço posterior como primeira medida (D): a episiotomia não resolve a impactação óssea, e a extração do braço posterior é manobra de segunda linha.\n\nZavanelli (E): manobra de último recurso.\n\nGabarito discutível: os protocolos (RCOG, ALSO, FEBRASGO) colocam McRoberts com pressão suprapúbica como primeira linha, e a pressão suprapúbica é tecnicamente difícil de aplicar com a mulher em quatro apoios (o ombro anterior fica voltado para baixo). Em quatro apoios, o mais descrito é tentar o desprendimento do ombro posterior com tração suave ou passar às manobras internas — a questão pode ser contestada.",
    "reference": "RCOG Green-top Guideline nº 42 – Shoulder Dystocia, 2012; FEBRASGO – Protocolo de Distocia de Ombros",
    "tags": [
      "distocia de ombros",
      "manobra de Gaskin",
      "emergência obstétrica",
      "parto"
    ],
    "alert": "Gabarito oficial discutível: muitos protocolos indicam McRoberts com pressão suprapúbica como primeira linha.",
    "tip": "Distocia de ombros: pedir ajuda, nunca pressão fúndica; McRoberts + suprapúbica são a primeira linha."
  },
  {
    "id": "mackenzie2026-62",
    "topography": "5.2",
    "topic": "Puerpério",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 26 anos, primípara, 7 semanas após parto vaginal sem intercorrências, refere que há 1 mês apresenta humor persistentemente deprimido, tem perda de interesse pelas atividades, sente culpa excessiva, fadiga, redução do apetite e insônia de manutenção.\n\nRefere dificuldade relevante para cuidar do recém-nascido e para retomar atividades habituais. Escore da Escala de Depressão Pós-natal de Edimburgo EPDS = 17 no dia de hoje. Nega uso de álcool ou drogas. Exame do estado mental: colaborativa, discurso coerente, orientada no tempo e no espaço, sem agitação psicomotora; sinais vitais normais.\n\nA conduta terapêutica mais apropriada, nesse momento, é",
    "options": [
      "proceder à observação expectante, sem intervenção medicamentosa e reavaliar em 4-6 semanas.",
      "proceder à psicoterapia de suporte como única intervenção.",
      "iniciar antidepressivo com inibidor seletivo de recaptação de serotonina, com possibilidade de associação à psicoterapia.",
      "prescrever carbonato de lítio em dose terapêutica plena.",
      "proceder à eletroconvulsoterapia."
    ],
    "correctAnswer": 2,
    "explanation": "Puérpera com sintomas depressivos há 1 mês, iniciados após o parto, com prejuízo funcional importante e EPDS de 17 (≥ 13 sugere depressão): episódio depressivo maior com início no periparto, de intensidade moderada a grave. Indica-se antidepressivo (ISRS, como sertralina, compatível com amamentação), associado à psicoterapia.",
    "commentary": "Observação expectante (A): reservada ao baby blues (até 2 semanas após o parto, autolimitado).\n\nPsicoterapia isolada (B): opção para quadros leves; aqui há prejuízo funcional relevante.\n\nLítio (D): indicado no transtorno bipolar, não na depressão unipolar.\n\nEletroconvulsoterapia (E): reservada a casos graves com psicose, risco de suicídio ou refratariedade.",
    "reference": "FEBRASGO – Depressão pós-parto; ACOG Clinical Practice Guideline nº 5 – Treatment and Management of Mental Health Conditions During Pregnancy and Postpartum, 2023",
    "tags": [
      "depressão pós-parto",
      "escala de Edimburgo",
      "ISRS",
      "puerpério"
    ],
    "tip": "Depressão pós-parto moderada/grave: ISRS (sertralina) + psicoterapia."
  },
  {
    "id": "mackenzie2026-63",
    "topography": "5.2",
    "topic": "Trabalho de parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante em trabalho de parto. O exame clínico e a ultrassonografia intraparto sugerem insinuação da cabeça fetal com deslocamento da sutura sagital em direção ao púbis, como mostram as imagens.\n\nAssinale a opção que descreve corretamente o achado, na ordem apresentada.",
    "options": [
      "Obliquidade de Naegele; sutura sagital próxima ao sacro; parietal anterior como ponto apresentador.",
      "Obliquidade de Litzmann; sutura sagital próxima à sínfise púbica; parietal posterior como ponto apresentador.",
      "Sinclitismo; sutura sagital equidistante entre sacro e sínfise, sem parietal predominante.",
      "Deflexão grau I (bregma); apresentação de bregma com sutura sagital central.",
      "Deflexão grau II (naso); apresentação de bregma com sutura sagital central."
    ],
    "correctAnswer": 1,
    "explanation": "Assinclitismo é a inclinação lateral da cabeça fetal, de modo que a sutura sagital não fica equidistante do sacro e do púbis. Quando a sutura sagital se desloca em direção à sínfise púbica, o parietal posterior se apresenta primeiro: é o assinclitismo posterior ou obliquidade de Litzmann. A figura mostra a sutura sagital próxima ao púbis.",
    "commentary": "Obliquidade de Naegele (A): é o assinclitismo anterior — sutura sagital próxima ao sacro e parietal anterior como ponto apresentador; o oposto do achado.\n\nSinclitismo (C): sutura sagital equidistante, sem parietal predominante.\n\nDeflexão de 1º grau, bregma (D) e de 2º grau, fronte (E): são alterações de flexão da cabeça, não de inclinação lateral; a deflexão de 2º grau é a apresentação de fronte (ponto de referência o naso).",
    "reference": "Rezende J – Obstetrícia Fundamental, 14ª ed.; Zugaib M – Zugaib Obstetrícia, 4ª ed.",
    "tags": [
      "assinclitismo",
      "mecanismo de parto",
      "obliquidade de Litzmann",
      "estática fetal"
    ],
    "image": "/images/mackenzie2026-63.webp",
    "tip": "Litzmann = sutura perto do Púbis, Parietal Posterior apresenta."
  },
  {
    "id": "mackenzie2026-64",
    "topography": "5.2",
    "topic": "Assistência ao parto",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primípara a termo tem indicação de cesariana eletiva por feto em apresentação pélvica. No momento da internação na maternidade, encontrava-se com bolsa íntegra, fora de trabalho de parto. Trazia, de seu pré-natal, cultura vaginorretal para Streptococcus agalactiae negativa.\n\nEm relação à necessidade de antibioticoprofilaxia nessa cesariana, é correto afirmar que",
    "options": [
      "não é necessário fazer antibiótico, pois a bolsa está íntegra.",
      "não é necessário fazer antibiótico, pois a cultura vaginorretal para Streptococcus agalactiae é negativa.",
      "deve-se administrar cefazolina venosa até 60 minutos antes da incisão cutânea.",
      "deve-se administrar antibiótico logo após a incisão da pele.",
      "deve-se administrar antibiótico após o clampeamento do cordão umbilical para reduzir exposição neonatal."
    ],
    "correctAnswer": 2,
    "explanation": "Toda cesariana, eletiva ou intraparto, tem indicação de antibioticoprofilaxia, pois reduz endometrite e infecção de ferida. Recomenda-se cefazolina 2 g EV (3 g se ≥ 120 kg) até 60 minutos antes da incisão da pele — e não mais após o clampeamento do cordão, já que a administração prévia é mais eficaz e não prejudica o recém-nascido.",
    "commentary": "Bolsa íntegra (A): reduz o risco, mas não dispensa a profilaxia.\n\nCultura para estreptococo do grupo B negativa (B): a profilaxia cirúrgica não tem relação com a do GBS neonatal.\n\nApós a incisão (D) ou após o clampeamento (E): o antibiótico deve estar em nível tecidual antes da incisão.",
    "reference": "ACOG Practice Bulletin nº 199 – Use of Prophylactic Antibiotics in Labor and Delivery, 2018; FEBRASGO",
    "tags": [
      "cesariana",
      "antibioticoprofilaxia",
      "cefazolina",
      "infecção puerperal"
    ],
    "tip": "Cesárea: cefazolina até 60 min antes da incisão, sempre."
  },
  {
    "id": "mackenzie2026-65",
    "topography": "14",
    "topic": "Emergências obstétricas",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 32 anos, G3P2, 39 semanas, em trabalho de parto ativo. Durante o exame, a bolsa se rompe espontaneamente com saída abundante de líquido claro. Imediatamente após a ruptura, a ausculta revela bradicardia fetal sustentada em torno de 70 bpm. Ao exame vaginal, o médico percebe estrutura pulsátil à frente da apresentação fetal em posição cefálica alta.\n\nA conduta mais adequada, para esse caso, é",
    "options": [
      "reintroduzir a estrutura palpada no útero e aguardar a progressão espontânea do parto.",
      "indicar amnioinfusão profilática e aguardar melhora da frequência cardíaca fetal.",
      "iniciar ocitocina em infusão contínua para acelerar o trabalho de parto e permitir parto vaginal rápido.",
      "realizar parto vaginal instrumental imediato com fórcipe, independentemente da dilatação cervical.",
      "colocar a paciente em posição genupeitoral, elevar manualmente a apresentação e indicar cesariana imediata."
    ],
    "correctAnswer": 4,
    "explanation": "Bradicardia fetal súbita logo após a ruptura das membranas, com estrutura pulsátil palpável à frente da apresentação alta: prolapso de cordão umbilical. É emergência: pedir ajuda, elevar manualmente a apresentação para descomprimir o cordão (mantendo a mão no canal vaginal), posicionar a gestante em genupeitoral ou Trendelenburg, e realizar cesariana imediata se o parto vaginal não for iminente.",
    "commentary": "Reintroduzir o cordão no útero (A): a reposição não é recomendada e não evita a compressão; aguardar seria inaceitável.\n\nAmnioinfusão (B): não resolve a compressão por prolapso e atrasa a resolução.\n\nOcitocina (C): as contrações pioram a compressão do cordão.\n\nFórcipe imediato independentemente da dilatação (D): o parto instrumental só é possível com dilatação completa e apresentação insinuada.",
    "reference": "RCOG Green-top Guideline nº 50 – Umbilical Cord Prolapse, 2014; FEBRASGO",
    "tags": [
      "prolapso de cordão umbilical",
      "emergência obstétrica",
      "sofrimento fetal",
      "cesariana"
    ],
    "tip": "Prolapso de cordão: elevar a apresentação, genupeitoral e cesárea já."
  },
  {
    "id": "mackenzie2026-66",
    "topography": "5.2",
    "topic": "Abortamento",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 28 anos, G2P1, 17 semanas de gestação, procura emergência obstétrica com quadro de sangramento transvaginal de pequena intensidade associado à cólica uterina. Ao exame especular, observa-se o colo uterino aparentemente fechado. A ultrassonografia evidenciou o concepto sem batimentos cardíacos, compatível com morte fetal. Hemodinâmica estável.\n\nA melhor conduta para esse caso é",
    "options": [
      "conduta expectante, pois há 90% de chance de absorção fetal espontânea.",
      "curetagem uterina de urgência.",
      "aspiração manual intrauterina após amadurecimento cervical com misoprostol dose única.",
      "indução medicamentosa com misoprostol até expulsão fetal.",
      "microcesariana de urgência."
    ],
    "correctAnswer": 3,
    "explanation": "Óbito fetal com 17 semanas (aborto retido no segundo trimestre), com colo fechado e paciente estável. A partir de 12–14 semanas, com estruturas ósseas fetais, o esvaziamento é feito por indução medicamentosa com misoprostol até a expulsão do feto; depois, avalia-se a necessidade de complementação (curetagem/AMIU) se houver restos.",
    "commentary": "Conduta expectante pela absorção fetal (A): não há absorção do feto nessa idade gestacional; a expectativa prolongada aumenta o risco de coagulopatia e infecção.\n\nCuretagem de urgência (B): com feto de 17 semanas e colo fechado, o esvaziamento instrumental primário tem alto risco de perfuração e laceração.\n\nAMIU (C): adequada até 12 semanas.\n\nMicrocesariana (E): reservada a situações excepcionais, como falha da indução ou contraindicação ao misoprostol.",
    "reference": "Ministério da Saúde – Atenção Humanizada ao Abortamento: Norma Técnica, 2011; FEBRASGO – Protocolo de Abortamento; FIGO 2023 – Recomendações de misoprostol",
    "tags": [
      "aborto retido",
      "óbito fetal",
      "misoprostol",
      "abortamento"
    ],
    "tip": "Aborto retido > 12–14 semanas: misoprostol até a expulsão; AMIU só até 12 semanas."
  },
  {
    "id": "mackenzie2026-67",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 26 anos, G2P1, iniciou pré-natal no 2º trimestre com VDRL reagente 1:64 e FTA-ABS positivo. Foi tratada adequadamente com penicilina benzatina em dose compatível com a fase da doença. Após 3 meses, apresenta VDRL 1:16, e no 6º mês de gestação, o VDRL é 1:8. O FTA-ABS permanece positivo.\n\nAssinale a interpretação correta desse seguimento sorológico.",
    "options": [
      "O tratamento foi ineficaz, pois o FTA-ABS não negativou.",
      "Houve reinfecção, já que o VDRL permanece positivo.",
      "O tratamento deve ser repetido, pois o VDRL não zerou, após 6 meses.",
      "O FTA-ABS deveria ser utilizado para controle de cura, já que o VDRL não é confiável para esse fim.",
      "A resposta foi adequada ao tratamento."
    ],
    "correctAnswer": 4,
    "explanation": "Após tratamento adequado da sífilis, espera-se queda dos títulos não treponêmicos de pelo menos 2 diluições (4 vezes) em até 3–6 meses e queda progressiva depois. A paciente passou de 1:64 para 1:16 em 3 meses (2 diluições) e para 1:8 no 6º mês: resposta adequada. O FTA-ABS, treponêmico, permanece positivo por toda a vida (cicatriz sorológica) e não serve para controle de cura.",
    "commentary": "Tratamento ineficaz porque o FTA-ABS não negativou (A): o teste treponêmico costuma ficar positivo para sempre.\n\nReinfecção (B): seria sugerida por aumento de 2 ou mais diluições, não por títulos em queda.\n\nRetratar porque o VDRL não zerou (C): a negativação não é exigida; muitos pacientes ficam com títulos baixos persistentes.\n\nFTA-ABS para controle de cura (D): o controle é feito com o teste não treponêmico (VDRL), mensalmente na gestante.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST, 2022",
    "tags": [
      "sífilis na gestação",
      "VDRL",
      "controle de cura",
      "pré-natal",
      "IST"
    ],
    "tip": "Controle de cura da sífilis: VDRL caindo 2 diluições; FTA-ABS fica positivo para sempre."
  },
  {
    "id": "mackenzie2026-68",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 29 anos, G2P1, realiza pré-natal de rotina e apresenta sorologia positiva para HTLV-1, confirmada em dois testes diferentes. Evolui sem intercorrências durante a gestação, chegando ao parto com recém-nascido saudável.\n\nEm relação à orientação quanto ao aleitamento materno, assinale a afirmativa correta.",
    "options": [
      "O aleitamento materno é contraindicado, devendo ser substituído por fórmula láctea.",
      "O aleitamento materno exclusivo até 6 meses é recomendado, pois reduz risco de transmissão.",
      "O aleitamento materno deve ser mantido, mas complementado com fórmula, para reduzir risco de transmissão.",
      "A amamentação só deve ser evitada se a carga viral materna for elevada.",
      "Recomenda-se amamentação cruzada (com outra nutriz soronegativa para HTLV-1/2)."
    ],
    "correctAnswer": 0,
    "explanation": "O HTLV-1 é transmitido principalmente pelo aleitamento materno (linfócitos infectados no leite), com risco proporcional à duração da amamentação. Por isso, o Ministério da Saúde contraindica a amamentação e a amamentação cruzada para mães vivendo com HTLV-1/2, indicando fórmula láctea infantil (fornecida pelo SUS) e inibição da lactação.",
    "commentary": "Aleitamento exclusivo até 6 meses (B) ou complementado com fórmula (C): mantêm a exposição ao vírus; o aleitamento misto é o de maior risco de transmissão em outros vírus.\n\nEvitar só com carga viral alta (D): a recomendação independe da carga proviral.\n\nAmamentação cruzada (E): é contraindicada pelo Ministério da Saúde em qualquer situação.",
    "reference": "Ministério da Saúde – PCDT para Prevenção da Transmissão Vertical de HIV, Sífilis, Hepatites Virais e HTLV, 2022",
    "tags": [
      "HTLV",
      "aleitamento materno",
      "transmissão vertical",
      "pré-natal"
    ],
    "tip": "Contraindicam a amamentação no Brasil: HIV e HTLV-1/2."
  },
  {
    "id": "mackenzie2026-69",
    "topography": "5.2",
    "topic": "Diabetes gestacional",
    "module": "Ginecologia e Obstetrícia",
    "text": "Gestante de 32 anos, G2P1, 29 semanas, em seguimento pré-natal, apresenta TOTG 75 g de dextrosol com os seguintes resultados: jejum: 90 mg/dL, 1 h: 185 mg/dL, 2 h: 150 mg/dL. Foi orientada a iniciar plano alimentar fracionado. No controle glicêmico domiciliar, trouxe ao seu médico os seguintes valores médios de glicemia: jejum: 102-108 mg/dL, 2 h pós-prandial:\n\n135-148 mg/dL.\n\nConsiderando o quadro, a conduta correta a ser adotada é",
    "options": [
      "repetir TOTG.",
      "intensificar a dieta.",
      "associar exercício físico leve à dieta.",
      "iniciar pioglitazona.",
      "iniciar insulina."
    ],
    "correctAnswer": 4,
    "explanation": "O TOTG confirma diabetes gestacional, pois basta um valor alterado (jejum ≥ 92, 1 h ≥ 180 ou 2 h ≥ 153 mg/dL) — aqui, a glicemia de 1 h foi 185 mg/dL. Após 1–2 semanas de dieta e atividade física, se mais de 30% das glicemias ficam acima das metas (jejum < 95, 1 h pós-prandial < 140, 2 h < 120 mg/dL), indica-se insulina. Os valores trazidos (jejum 102–108 e 2 h 135–148 mg/dL) estão acima das metas: iniciar insulina.",
    "commentary": "Repetir TOTG (A): o diagnóstico já está feito.\n\nIntensificar a dieta (B) ou associar exercício (C): a terapia não farmacológica já falhou; manter a hiperglicemia aumenta macrossomia e complicações.\n\nPioglitazona (D): não é usada na gestação; entre os orais, apenas a metformina tem uso em situações específicas.",
    "reference": "OPAS/MS/FEBRASGO/SBD – Tratamento do diabetes mellitus gestacional no Brasil, 2019; Diretriz da SBD 2024",
    "tags": [
      "diabetes mellitus gestacional",
      "insulina",
      "TOTG",
      "pré-natal"
    ],
    "tip": "DMG: metas jejum < 95, 1 h < 140, 2 h < 120; falhou a dieta → insulina."
  },
  {
    "id": "mackenzie2026-70",
    "topography": "5.2",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 22 anos, G1P0, procura a emergência com quadro de emagrecimento, sudorese intensa, palpitações, taquicardia e hipertensão arterial. Refere também sangramento transvaginal irregular há 3 semanas, de moderada intensidade.\n\nAo exame físico, apresenta tireoide sem aumento palpável e útero aumentado.\n\nUltrassonografia obstétrica é compatível com a imagem a seguir:\n\nAssinale o mecanismo fisiopatológico mais provável para explicar os sintomas dessa paciente.",
    "options": [
      "Produção aumentada de T3 e T4 pela estimulação direta da hipófise.",
      "Níveis elevados de gonadotrofina coriônica humana.",
      "Mutação germinativa do receptor de TSH, levando à hiperplasia tireoidiana.",
      "Formação de autoanticorpos estimuladores contra o receptor de TSH.",
      "Degeneração nodular tóxica da tireoide associada à gestação."
    ],
    "correctAnswer": 1,
    "explanation": "Sangramento genital irregular, útero aumentado para a idade gestacional e ultrassom com padrão em \"flocos de neve\"/\"cacho de uva\" (múltiplas vesículas anecoicas): mola hidatiforme. Os níveis muito altos de hCG estimulam o receptor de TSH, pela semelhança estrutural entre as subunidades alfa e beta das duas moléculas, causando hipertireoidismo (emagrecimento, sudorese, palpitações, taquicardia). A hipertensão precoce sugere ainda pré-eclâmpsia associada à mola.",
    "commentary": "Estimulação direta da hipófise (A): no hipertireoidismo da mola o TSH está suprimido; o estímulo é o hCG agindo na tireoide.\n\nMutação germinativa do receptor de TSH (C): causa rara de hipertireoidismo não autoimune familiar, sem relação com a gestação molar.\n\nAnticorpos estimuladores do receptor de TSH (D): mecanismo da doença de Graves, geralmente com bócio.\n\nDegeneração nodular tóxica (E): não há nódulo nem aumento tireoidiano.",
    "reference": "FEBRASGO – Doença trofoblástica gestacional; Rezende J – Obstetrícia Fundamental, 14ª ed.",
    "tags": [
      "mola hidatiforme",
      "doença trofoblástica gestacional",
      "hipertireoidismo",
      "hCG"
    ],
    "image": "/images/mackenzie2026-70.webp",
    "tip": "Mola + hipertireoidismo = hCG mimetizando TSH."
  },
  {
    "id": "mackenzie2026-71",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 29 anos, HIV+, carga viral indetectável, CD4 560 células por mm³, em uso de tenofovir/lamivudina/efavirenz (uma vez que apresentou intolerância ao dolutegravir).\n\nRelata sangramento menstrual abundante e deseja um método altamente eficaz de longa duração, com mínimo de interações medicamentosas e que melhore o padrão de sangramento.\n\nConsiderando a condição da paciente e seu desejo, a melhor opção contraceptiva é",
    "options": [
      "implante de etonogestrel.",
      "DIU de levonorgestrel.",
      "contraceptivo oral combinado de baixa dose.",
      "pílula só de progestagênio contínua.",
      "acetato de medroxiprogesterona intramuscular, a cada 12 semanas."
    ],
    "correctAnswer": 1,
    "explanation": "O efavirenz é indutor enzimático (CYP3A4) e reduz significativamente os níveis de etonogestrel, levonorgestrel oral e combinados, aumentando a falha contraceptiva. O DIU hormonal de levonorgestrel age localmente no endométrio, com eficácia preservada mesmo com indutores, é de longa duração e reduz o sangramento menstrual — atende a todos os desejos da paciente. Mulheres com HIV controlado (critério 2 da OMS) podem usar DIU.",
    "commentary": "Implante de etonogestrel (A): é LARC muito eficaz, mas o efavirenz reduz seus níveis e há relatos de gestação.\n\nAnticoncepcional combinado (C) e pílula só de progestagênio (D): métodos de curta duração e com eficácia reduzida pelo efavirenz.\n\nAcetato de medroxiprogesterona trimestral (E): não sofre interação relevante, mas não é LARC e causa sangramento irregular e perda de massa óssea.",
    "reference": "OMS – Critérios Médicos de Elegibilidade para Uso de Contraceptivos, 5ª ed. (2015); Ministério da Saúde – PCDT HIV em Adultos",
    "tags": [
      "contracepção",
      "HIV",
      "DIU de levonorgestrel",
      "interações medicamentosas",
      "efavirenz"
    ],
    "tip": "Efavirenz derruba implante e pílulas; DIU-LNG e DMPA seguem eficazes."
  },
  {
    "id": "mackenzie2026-72",
    "topography": "5.1",
    "topic": "Câncer de colo uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 34 anos, assintomática, imunocompetente, útero in situ. Ingressou no programa primário de rastreio de câncer de colo uterino mediante análise de HPV-DNA do Ministério da Saúde. A amostra coletada veio positiva em painel estendido para HPV de alto risco não 16/18. A paciente não tem história prévia de lesões ou rastreios alterados.\n\nA melhor conduta é",
    "options": [
      "manter rastreamento de rotina com DNA de HPV, a cada 5 anos.",
      "realizar seguimento semestral com DNA de HPV.",
      "realizar citologia reflexa.",
      "encaminhar para colposcopia.",
      "proceder à conização diagnóstica."
    ],
    "correctAnswer": 2,
    "explanation": "Na diretriz de rastreamento do câncer do colo do útero com teste de DNA-HPV (Ministério da Saúde/INCA, 2024), resultado positivo para HPV de alto risco não 16/18 leva à citologia reflexa na mesma amostra (citologia em meio líquido). Se a citologia for normal, repete-se o teste de DNA-HPV em 1 ano; se alterada, encaminha-se à colposcopia.",
    "commentary": "Rastreamento de rotina em 5 anos (A): é a conduta para teste negativo.\n\nSeguimento semestral (B): não está previsto.\n\nColposcopia direta (D): indicada para HPV 16/18 positivo ou citologia reflexa alterada.\n\nConização diagnóstica (E): não há lesão demonstrada.",
    "reference": "INCA/Ministério da Saúde – Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero, Parte I: rastreamento organizado utilizando testes moleculares para detecção de DNA-HPV oncogênico, 2024",
    "tags": [
      "rastreamento do câncer de colo do útero",
      "DNA-HPV",
      "citologia reflexa",
      "HPV"
    ],
    "tip": "DNA-HPV: 16/18 → colposcopia; outros oncogênicos → citologia reflexa."
  },
  {
    "id": "mackenzie2026-73",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 27 anos, G1P0, usuária de DIU de cobre há 2 anos, procura a emergência relatando atraso menstrual de 6 semanas, náuseas e mamas doloridas. Ao exame especular, observa-se colo íntegro, com fio do DIU visível no orifício externo. O teste rápido de gravidez é positivo. A conduta diagnóstica imediata é",
    "options": [
      "solicitar ultrassonografia transvaginal para confirmar a localização da gestação.",
      "reassegurar a paciente de que, com o fio visível, trata-se de gravidez intrauterina viável.",
      "solicitar radiografia de abdômen para localizar o DIU e confirmar gravidez.",
      "solicitar histeroscopia para avaliar a posição do DIU em relação à gestação.",
      "prescrever progesterona e seguir a gestação."
    ],
    "correctAnswer": 0,
    "explanation": "Gestação na vigência de DIU tem risco aumentado de ser ectópica (embora o DIU reduza o número absoluto de gestações). A primeira conduta é a ultrassonografia transvaginal para localizar a gestação. Se intrauterina e com fio visível, retira-se o DIU por tração suave, o que reduz abortamento, infecção e parto prematuro.",
    "commentary": "Fio visível garante gestação tópica (B): o fio não informa a localização da gestação.\n\nRadiografia de abdome (C): expõe à radiação e não localiza a gestação; o DIU está no lugar.\n\nHisteroscopia (D): invasiva e desnecessária como primeiro passo.\n\nProgesterona e seguir a gestação (E): não há indicação de progesterona e é preciso antes localizar a gestação e retirar o DIU.",
    "reference": "FEBRASGO – Manual de Anticoncepção, 2015; ACOG Practice Bulletin nº 186 – Long-Acting Reversible Contraception",
    "tags": [
      "DIU",
      "gravidez ectópica",
      "ultrassonografia transvaginal",
      "contracepção"
    ],
    "tip": "Gravidez com DIU: USG TV primeiro (afastar ectópica); se tópica com fio visível, retirar o DIU."
  },
  {
    "id": "mackenzie2026-74",
    "topography": "5.1",
    "topic": "Tricomoníase",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 24 anos, nuligesta, procura atendimento na clínica da família queixando-se de corrimento vaginal abundante, amarelado, bolhoso, com odor desagradável, associado a prurido vulvar e dispareunia. Ao exame especular, observa-se colo hiperemiado com aspecto em “morango”. Foi realizada coleta de secreção vaginal para análise a fresco em soro fisiológico.\n\nAssinale o achado laboratorial compatível com o diagnóstico mais provável desse caso.",
    "options": [
      "Presença de células epiteliais recobertas por bacilos Gram variáveis.",
      "Hifas e brotamentos.",
      "Estruturas celulares móveis flageladas.",
      "Lactobacilos predominantes, bacilos Gram positivos longos.",
      "Ausência de leucócitos e microbiota vaginal escassa."
    ],
    "correctAnswer": 2,
    "explanation": "Corrimento amarelo-esverdeado, bolhoso e fétido, com prurido, dispareunia e colo em framboesa (colpite macular, \"colo em morango\"): tricomoníase. No exame a fresco em soro fisiológico, vê-se o Trichomonas vaginalis, protozoário flagelado e móvel, com muitos leucócitos. Trata-se com metronidazol para a paciente e a parceria sexual.",
    "commentary": "Células epiteliais recobertas por bacilos (A): são as clue cells da vaginose bacteriana.\n\nHifas e brotamentos (B): candidíase vulvovaginal.\n\nLactobacilos predominantes (D): flora normal.\n\nAusência de leucócitos e flora escassa (E): sugere vaginite atrófica ou flora normal, não tricomoníase.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST, 2022",
    "tags": [
      "tricomoníase",
      "corrimento vaginal",
      "colo em morango",
      "IST",
      "vulvovaginites"
    ],
    "tip": "Colo em framboesa + corrimento bolhoso = Trichomonas; flagelado móvel a fresco."
  },
  {
    "id": "mackenzie2026-75",
    "topography": "5.1",
    "topic": "Sangramento uterino anormal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 17 anos procura consulta por ausência de menstruação desde a puberdade.\n\nRefere desenvolvimento mamário desde os 13 anos e presença de pelos pubianos normais.\n\nNega galactorreia, hirsutismo ou sintomas vasomotores. Ao exame físico, a genitália externa apresenta-se normal. Ultrassonografia pélvica mostra útero ausente e ovários normais.\n\nO diagnóstico mais provável é",
    "options": [
      "síndrome de Mayer Rokitansky-Küster-Hauser.",
      "síndrome de Turner.",
      "hiperprolactinemia.",
      "insuficiência ovariana prematura.",
      "síndrome de Asherman."
    ],
    "correctAnswer": 0,
    "explanation": "Amenorreia primária com caracteres sexuais secundários normais (mamas e pelos, indicando estrogênio e androgênios funcionais), genitália externa normal, útero ausente e ovários normais: agenesia mülleriana, síndrome de Mayer-Rokitansky-Küster-Hauser. O cariótipo é 46,XX; o principal diagnóstico diferencial é a insensibilidade androgênica completa, que tem pelos escassos e gônadas masculinas.",
    "commentary": "Síndrome de Turner (B): baixa estatura, ausência de desenvolvimento puberal (hipogonadismo hipergonadotrófico) e útero presente.\n\nHiperprolactinemia (C): amenorreia com galactorreia e útero presente.\n\nInsuficiência ovariana prematura (D): sintomas vasomotores, FSH elevado e útero presente.\n\nSíndrome de Asherman (E): amenorreia secundária por sinéquias após curetagem.",
    "reference": "FEBRASGO – Amenorreia: Protocolo; Speroff – Clinical Gynecologic Endocrinology and Infertility, 9ª ed.",
    "tags": [
      "amenorreia primária",
      "síndrome de Mayer-Rokitansky-Küster-Hauser",
      "agenesia mülleriana"
    ],
    "tip": "Amenorreia primária + mamas e pelos normais + sem útero = MRKH (pelos ausentes: insensibilidade androgênica)."
  },
  {
    "id": "mackenzie2026-76",
    "topography": "5.1",
    "topic": "Doença inflamatória pélvica",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 23 anos, previamente saudável, procura pronto-socorro com dor abdominal em hipocôndrio direito há 3 dias, irradiada para ombro direito, de forte intensidade, associada a febre baixa e a corrimento vaginal purulento. Nega litíase biliar prévia.\n\nAo exame, apresenta dor à palpação do hipocôndrio direito sem icterícia. O exame ginecológico revela dor à mobilização do colo uterino. Ultrassonografia de abdome superior mostra vesícula biliar de paredes finas, sem cálculos, vias biliares sem dilatação.\n\nO diagnóstico mais provável é",
    "options": [
      "colecistite calculosa aguda.",
      "hepatite viral aguda.",
      "síndrome de Fitz-Hugh-Curtis.",
      "pancreatite aguda.",
      "abscesso hepático amebiano."
    ],
    "correctAnswer": 2,
    "explanation": "Mulher jovem com dor em hipocôndrio direito irradiada para o ombro, febre baixa, corrimento purulento e dor à mobilização do colo, com vias biliares normais ao ultrassom: síndrome de Fitz-Hugh-Curtis, peri-hepatite (aderências em \"corda de violino\" entre cápsula hepática e parede) secundária à doença inflamatória pélvica por clamídia ou gonococo. Trata-se como DIP (ceftriaxona + doxiciclina + metronidazol).",
    "commentary": "Colecistite calculosa (A): o ultrassom não mostra cálculos nem espessamento da parede.\n\nHepatite viral (B): sem icterícia e sem corrimento ou dor à mobilização do colo.\n\nPancreatite (D): dor epigástrica em faixa, sem achados ginecológicos.\n\nAbscesso hepático amebiano (E): o ultrassom mostraria lesão hepática.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST, 2022 – Doença inflamatória pélvica",
    "tags": [
      "síndrome de Fitz-Hugh-Curtis",
      "doença inflamatória pélvica",
      "peri-hepatite",
      "clamídia"
    ],
    "tip": "Dor em HD + DIP = Fitz-Hugh-Curtis."
  },
  {
    "id": "mackenzie2026-77",
    "topography": "15",
    "topic": "Saúde da mulher",
    "module": "Ginecologia e Obstetrícia",
    "text": "Adolescente de 15 anos procura o pronto atendimento acompanhada da mãe, relatando que sofreu violência sexual há cerca de 12 horas. Refere penetração vaginal sem uso de preservativo. Ao exame, encontra-se emocionalmente abalada, sem sinais de trauma grave.\n\nMenstruações regulares, sendo a última menstruação há 20 dias. Não faz uso de anticoncepção hormonal.\n\nA conduta imediata mais adequada nesse caso é",
    "options": [
      "orientar acompanhamento psicológico e agendar retorno em ambulatório especializado.",
      "solicitar exames sorológicos e aguardar resultados antes de qualquer intervenção medicamentosa.",
      "oferecer profilaxia pós-exposição para ISTs (HIV, hepatite B, sífilis), anticoncepção de emergência e encaminhar para apoio psicológico.",
      "realizar curetagem uterina para prevenção de gestação indesejada.",
      "prescrever anticoncepcional oral combinado por 3 meses para prevenir gravidez decorrente do abuso."
    ],
    "correctAnswer": 2,
    "explanation": "Violência sexual com penetração há 12 horas: dentro das 72 horas, oferecer de imediato anticoncepção de emergência (levonorgestrel), profilaxia pós-exposição ao HIV (tenofovir + lamivudina + dolutegravir por 28 dias), profilaxia de IST bacterianas (sífilis, gonorreia, clamídia, tricomoníase), vacina e imunoglobulina para hepatite B conforme a situação vacinal, coleta de exames basais e encaminhamento para acompanhamento psicológico e social, com notificação compulsória.",
    "commentary": "Apenas acompanhamento psicológico (A): perde a janela das profilaxias.\n\nAguardar resultados de sorologias (B): as profilaxias devem começar o quanto antes; os exames são basais, não condicionam o início.\n\nCuretagem (D): sem indicação — não há gestação.\n\nAnticoncepcional combinado por 3 meses (E): não é anticoncepção de emergência; o método indicado é o levonorgestrel em dose única.",
    "reference": "Ministério da Saúde – Norma Técnica Prevenção e Tratamento dos Agravos Resultantes da Violência Sexual contra Mulheres e Adolescentes, 2012; PCDT PEP, 2024",
    "tags": [
      "violência sexual",
      "profilaxia pós-exposição",
      "anticoncepção de emergência",
      "IST",
      "adolescente"
    ],
    "tip": "Violência sexual < 72 h: PEP HIV + IST + hepatite B + contracepção de emergência + notificação."
  },
  {
    "id": "mackenzie2026-78",
    "topography": "16",
    "topic": "Pré-operatório",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 28 anos, G2P1, internada para cesariana eletiva a termo. Durante o ato cirúrgico, houve falha na checagem pré-operatória e foi realizada histerectomia total em vez de apenas a cesariana planejada. Após o procedimento, constatou-se que a paciente não apresentava nenhuma indicação para retirada do útero.\n\nA classificação correta desse evento, em termos de segurança do paciente, é",
    "options": [
      "complicação inevitável.",
      "acidente.",
      "evento adverso.",
      "evento sentinela.",
      "quase-erro."
    ],
    "correctAnswer": 3,
    "explanation": "Evento adverso é o incidente que causa dano ao paciente. Quando esse dano é grave e inesperado — morte, perda permanente de função ou de órgão, como a histerectomia realizada por erro de checagem em paciente sem indicação —, ele é classificado como evento sentinela, que exige investigação imediata da causa raiz. Procedimento errado ou no paciente errado é exemplo clássico (\"never event\").",
    "commentary": "Complicação inevitável (A): o evento decorreu de falha evitável na checagem.\n\nAcidente (B): não é termo da taxonomia da OMS para segurança do paciente.\n\nEvento adverso (C): está correto de forma genérica, mas a classificação mais específica, pela gravidade, é evento sentinela.\n\nQuase-erro (E): incidente que não chega ao paciente.",
    "reference": "OMS – Classificação Internacional para a Segurança do Paciente (ICPS), 2009; Ministério da Saúde – Programa Nacional de Segurança do Paciente (Portaria 529/2013); Joint Commission – Sentinel Event Policy",
    "tags": [
      "segurança do paciente",
      "evento sentinela",
      "evento adverso",
      "cirurgia segura"
    ],
    "tip": "Dano grave/permanente por erro evitável = evento sentinela."
  },
  {
    "id": "mackenzie2026-79",
    "topography": "5.1",
    "topic": "Câncer de endométrio",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente de 49 anos, obesa (IMC 36) e diabética tipo 2, procura atendimento com queixa de menstruações irregulares e abundantes nos últimos 8 meses, associadas a episódios de sangramento intermenstrual. Refere fadiga progressiva e palpitações ocasionais. Ao exame, apresenta palidez cutâneo-mucosa. Ultrassonografia transvaginal mostra endométrio medindo 14 mm.\n\nA conduta inicial mais adequada, nesse caso, é",
    "options": [
      "prescrever anticoncepcional oral combinado para regularizar o ciclo.",
      "iniciar ácido tranexâmico para controle do sangramento agudo.",
      "realizar histeroscopia com biópsia de endométrio para investigação.",
      "indicar histerectomia total imediata como primeira escolha.",
      "solicitar hemograma e ferritina para orientar reposição férrica."
    ],
    "correctAnswer": 2,
    "explanation": "Mulher de 49 anos com sangramento uterino anormal (irregular, abundante e intermenstrual) e fatores de risco para câncer de endométrio (obesidade, diabetes, perimenopausa — exposição estrogênica sem oposição), com endométrio espessado (14 mm): é obrigatório investigar hiperplasia/câncer de endométrio. O padrão-ouro é a histeroscopia com biópsia dirigida.",
    "commentary": "Anticoncepcional combinado (A) e ácido tranexâmico (B): tratam o sintoma sem excluir neoplasia; não há sangramento agudo grave descrito.\n\nHisterectomia imediata (D): só após diagnóstico histológico, que define o tipo de cirurgia (estadiamento se for câncer).\n\nHemograma e ferritina (E): importantes para a anemia, mas não respondem à prioridade, que é excluir neoplasia.",
    "reference": "FEBRASGO – Sangramento uterino anormal; ACOG Committee Opinion nº 734 / Practice Bulletin nº 128 – Abnormal Uterine Bleeding",
    "tags": [
      "sangramento uterino anormal",
      "câncer de endométrio",
      "histeroscopia",
      "hiperplasia endometrial"
    ],
    "tip": "SUA após 45 anos ou com fatores de risco = biópsia de endométrio."
  },
  {
    "id": "mackenzie2026-80",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher de 24 anos, nulípara, com história familiar de câncer de mama e ovário em parentes de primeiro grau, realizou testagem genética que confirmou mutação patogênica no gene BRCA1. Está assintomática e deseja saber quais medidas pode adotar para reduzir seu risco de câncer de mama.\n\nDas opções a seguir, assinale a que representa a estratégia de prevenção primária mais eficaz do câncer de mama para essa paciente.",
    "options": [
      "Iniciar rastreamento anual precoce com ressonância magnética das mamas.",
      "Realizar mastectomia bilateral redutora de risco.",
      "Utilizar tamoxifeno como quimioprevenção, após os 35 anos.",
      "Indicar salpingo-ooforectomia redutora de risco, após completar desejo reprodutivo.",
      "Solicitar mamografia anual, a partir dos 30 anos."
    ],
    "correctAnswer": 1,
    "explanation": "Em portadoras de mutação BRCA1, a mastectomia bilateral redutora de risco reduz o risco de câncer de mama em cerca de 90–95%, sendo a medida de prevenção primária mais eficaz. A salpingo-ooforectomia é recomendada após a prole constituída (35–40 anos) principalmente para reduzir o risco de câncer de ovário.",
    "commentary": "Rastreamento com ressonância (A) e mamografia (E): são prevenção secundária (diagnóstico precoce), não reduzem a incidência.\n\nTamoxifeno (C): tem efeito limitado em BRCA1, cujos tumores são geralmente receptor hormonal negativos.\n\nSalpingo-ooforectomia (D): reduz principalmente câncer de ovário/tuba; o benefício para a mama em BRCA1 é menor e controverso.",
    "reference": "NCCN Guidelines – Genetic/Familial High-Risk Assessment: Breast, Ovarian, and Pancreatic, 2024; FEBRASGO",
    "tags": [
      "BRCA1",
      "câncer de mama",
      "mastectomia redutora de risco",
      "prevenção primária",
      "câncer hereditário"
    ],
    "tip": "BRCA: mastectomia redutora protege a mama; salpingo-ooforectomia protege o ovário."
  },
  {
    "id": "mackenzie2026-81",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Desde 2018, o Brasil conta com a Política Nacional de Vigilância em Saúde (PNVS), essencial para que doenças sigam prevenidas e controladas em todo o país.\n\nAs principais ações da PNVS são",
    "options": [
      "a Vigilância epidemiológica, a Vigilância sanitária e a Vigilância nutricional.",
      "a Vigilância epidemiológica, a Vigilância ambiental, a Vigilância em saúde do trabalhador e a Vigilância sanitária.",
      "a Vigilância epidemiológica e a Vigilância sanitária.",
      "a Vigilância epidemiológica, a Vigilância sanitária, a Vigilância nutricional e a Vigilância em saúde da mulher.",
      "a Vigilância epidemiológica, a Vigilância sanitária, a Vigilância em saúde do trabalhador e a Vigilância em imunização."
    ],
    "correctAnswer": 1,
    "explanation": "A Política Nacional de Vigilância em Saúde (Resolução CNS nº 588/2018) organiza a vigilância em saúde a partir de seus componentes: vigilância epidemiológica, vigilância sanitária, vigilância em saúde ambiental e vigilância em saúde do trabalhador (com apoio dos laboratórios de saúde pública).",
    "commentary": "(A) e (D): vigilância nutricional e \"vigilância em saúde da mulher\" não são componentes da PNVS; falta a ambiental e a do trabalhador.\n\n(C): incompleta.\n\n(E): imunização é ação do PNI dentro da vigilância epidemiológica, não componente próprio; falta a ambiental.",
    "reference": "Conselho Nacional de Saúde – Resolução nº 588, de 12 de julho de 2018 (Política Nacional de Vigilância em Saúde)",
    "tags": [
      "vigilância em saúde",
      "PNVS",
      "vigilância epidemiológica",
      "vigilância sanitária",
      "SUS"
    ],
    "tip": "PNVS: epidemiológica, sanitária, ambiental e do trabalhador."
  },
  {
    "id": "mackenzie2026-82",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Saúde Coletiva",
    "text": "Em relação ao rastreamento do câncer de colo do útero no Brasil, assinale a afirmativa correta, conforme as diretrizes do Ministério da Saúde (INCA, 2023).",
    "options": [
      "Deve ser iniciado aos 21 anos, independentemente do início da vida sexual.",
      "Deve ser realizado anualmente em todas as mulheres sexualmente ativas.",
      "Deve ser iniciado aos 25 anos, e a cada 3 anos, após dois exames anuais normais consecutivos.",
      "É recomendado para mulheres com sintomas.",
      "Deve ser encerrado aos 50 anos de idade."
    ],
    "correctAnswer": 2,
    "explanation": "Pela diretriz com citologia oncótica (INCA), o rastreamento é feito em pessoas com colo do útero que já iniciaram atividade sexual, dos 25 aos 64 anos; os dois primeiros exames são anuais e, se normais, passam a ser a cada 3 anos. A interrupção é aos 64 anos com pelo menos dois exames negativos nos últimos 5 anos. (Com a implantação do teste de DNA-HPV, o intervalo passa a 5 anos.)",
    "commentary": "Início aos 21 anos (A): é a recomendação norte-americana; no Brasil, 25 anos.\n\nAnual em todas (B): após dois exames normais, o intervalo é trienal.\n\nRecomendado para sintomáticas (D): rastreamento é para assintomáticas; sintomáticas fazem investigação diagnóstica.\n\nEncerrar aos 50 anos (E): o rastreamento vai até 64 anos.",
    "reference": "INCA – Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero, 2ª ed. (2016)",
    "tags": [
      "rastreamento do câncer de colo do útero",
      "citologia oncótica",
      "INCA",
      "prevenção"
    ],
    "tip": "Papanicolau: 25 a 64 anos; 2 anuais normais → a cada 3 anos."
  },
  {
    "id": "mackenzie2026-83",
    "topography": "15",
    "topic": "Saúde do idoso",
    "module": "Saúde Coletiva",
    "text": "A população brasileira está envelhecendo rapidamente: o número de idosos mais que dobrou em poucas décadas e a idade média da população aumentou significativamente. Com isso, temos o desafio de garantir um envelhecimento saudável com prevenção de doenças, acompanhamento médico adequado e cuidado integrado.\n\nTendo em mente essas informações, considere que um idoso de 75 anos apresenta queixas de perda de memória, e dificuldade de realizar as atividades diárias.\n\nA abordagem mais apropriada para avaliar a capacidade funcional desse paciente é",
    "options": [
      "realizar exames de imagem cerebral, como tomografia computadorizada ou ressonância magnética.",
      "utilizar escalas de avaliação cognitiva, como o Miniexame do Estado Mental (MEEM).",
      "avaliar a capacidade funcional através de atividades instrumentais da vida diária (AIVD).",
      "prescrever medicamentos para melhorar a memória sem avaliar a capacidade funcional.",
      "encaminhar o paciente para um especialista sem realizar uma avaliação inicial."
    ],
    "correctAnswer": 2,
    "explanation": "Capacidade funcional é a habilidade de realizar as atividades necessárias para viver de forma independente. Em idoso com queixa de memória e dificuldade nas tarefas diárias, ela é avaliada por escalas de atividades de vida diária — básicas (Katz) e, principalmente, instrumentais (Lawton-Brody: usar telefone, lidar com dinheiro, tomar remédios, fazer compras), que são as primeiras a se perder no declínio cognitivo.",
    "commentary": "Neuroimagem (A): investiga causa estrutural do declínio, não mede capacidade funcional.\n\nMEEM (B): avalia a cognição, não a funcionalidade — os dois se complementam no diagnóstico de demência.\n\nPrescrever sem avaliar (D) e encaminhar sem avaliação inicial (E): contrariam a avaliação geriátrica ampla na atenção primária.",
    "reference": "Ministério da Saúde – Caderno de Atenção Básica nº 19: Envelhecimento e Saúde da Pessoa Idosa, 2006",
    "tags": [
      "saúde do idoso",
      "capacidade funcional",
      "atividades instrumentais de vida diária",
      "avaliação geriátrica ampla"
    ],
    "tip": "Funcionalidade: Katz (básicas) e Lawton (instrumentais); cognição: MEEM."
  },
  {
    "id": "mackenzie2026-84",
    "topography": "6.1",
    "topic": "Osteoporose",
    "module": "Saúde Coletiva",
    "text": "O rastreamento de osteoporose em mulheres pós-menopáusicas com densitometria óssea (DXA) é indicado a partir da seguinte situação/idade, segundo as diretrizes brasileiras (SBOT, 2023):",
    "options": [
      "a partir de 40 anos, em todas as mulheres.",
      "apenas em mulheres que tenham histórico de fratura prévia.",
      "somente após a menopausa completa (> 70 anos).",
      "a partir dos 65 anos ou antes, se houver fatores de risco.",
      "apenas se houver sintomas de dor óssea."
    ],
    "correctAnswer": 3,
    "explanation": "As diretrizes brasileiras recomendam densitometria óssea para todas as mulheres a partir dos 65 anos e, antes disso, para mulheres na pós-menopausa com fatores de risco para fratura (baixo peso, fratura prévia por fragilidade, uso de corticoide, tabagismo, história familiar de fratura de quadril, doenças que causam perda óssea).",
    "commentary": "A partir dos 40 anos em todas (A): não há indicação de rastreamento universal nessa idade.\n\nSó com fratura prévia (B): a fratura por fragilidade já é critério diagnóstico; o rastreamento visa prevenir a primeira fratura.\n\nApós os 70 anos (C): a idade de rastreamento universal é 65 anos.\n\nSó com dor óssea (E): osteoporose é assintomática até a fratura.",
    "reference": "Radominski SC et al. Diretrizes brasileiras para o diagnóstico e tratamento da osteoporose em mulheres na pós-menopausa (SBR), 2017; FEBRASGO/SBOT",
    "tags": [
      "osteoporose",
      "densitometria óssea",
      "rastreamento",
      "pós-menopausa"
    ],
    "tip": "DXA: todas as mulheres ≥ 65 anos; antes disso se houver fator de risco."
  },
  {
    "id": "mackenzie2026-85",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "O objetivo principal da regionalização do SUS é",
    "options": [
      "centralizar a gestão das ações de saúde nos municípios.",
      "organizar a atenção à saúde por complexidade crescente, garantindo integralidade.",
      "concentrar serviços de alta complexidade nas capitais estaduais.",
      "garantir a participação social nos Conselhos de Saúde.",
      "reduzir custos por meio de privatização de rede hospitalar."
    ],
    "correctAnswer": 1,
    "explanation": "A regionalização, diretriz organizativa do SUS, articula os serviços de um espaço geográfico em redes hierarquizadas por níveis crescentes de complexidade, permitindo que municípios compartilhem serviços e que o usuário tenha acesso a todos os níveis de atenção — garantindo a integralidade. Foi reforçada pelo Pacto pela Saúde (2006) e pelo Decreto 7.508/2011 (Regiões de Saúde).",
    "commentary": "Centralizar nos municípios (A): municipalização é a descentralização; a regionalização integra vários municípios.\n\nConcentrar alta complexidade nas capitais (C): a meta é distribuir serviços em regiões de saúde, não concentrar.\n\nParticipação social (D): é outra diretriz (Lei 8.142/1990).\n\nPrivatização (E): contraria os princípios do SUS.",
    "reference": "Lei nº 8.080/1990; Decreto nº 7.508/2011",
    "tags": [
      "SUS",
      "regionalização",
      "integralidade",
      "hierarquização"
    ],
    "tip": "Regionalização + hierarquização = redes por complexidade crescente."
  },
  {
    "id": "mackenzie2026-86",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Sobre os Conselhos de Saúde, previstos na legislação do SUS, assinale a afirmativa correta.",
    "options": [
      "São órgãos consultivos que se reúnem a cada 4 anos.",
      "São compostos apenas por representantes do Poder Público.",
      "Devem ter caráter permanente e deliberativo, com composição paritária.",
      "Funcionam apenas em nível federal, vinculados ao Ministério da Saúde.",
      "Não têm poder de aprovar planos e relatórios de gestão."
    ],
    "correctAnswer": 2,
    "explanation": "Pela Lei 8.142/1990, os Conselhos de Saúde têm caráter permanente e deliberativo, existem nas três esferas de governo e têm composição paritária: 50% de usuários e 50% divididos entre trabalhadores de saúde (25%) e gestores/prestadores (25%). Atuam na formulação de estratégias e no controle da execução da política de saúde, inclusive aprovando planos e relatórios de gestão.",
    "commentary": "Consultivos a cada 4 anos (A): quem se reúne a cada 4 anos são as Conferências de Saúde; os conselhos são permanentes e deliberativos.\n\nSó Poder Público (B): metade dos membros são usuários.\n\nApenas federal (D): há conselhos nacional, estaduais e municipais.\n\nSem poder de aprovar planos (E): aprovar o Plano de Saúde e o Relatório de Gestão é atribuição do conselho.",
    "reference": "Lei nº 8.142/1990; Resolução CNS nº 453/2012",
    "tags": [
      "SUS",
      "controle social",
      "conselhos de saúde",
      "participação da comunidade"
    ],
    "tip": "Conselho: permanente, deliberativo, paritário. Conferência: a cada 4 anos."
  },
  {
    "id": "mackenzie2026-87",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Saúde Coletiva",
    "text": "O Ministério da Saúde mudou as diretrizes em relação ao rastreamento de câncer de mama, diante do aumento de casos nas mulheres mais jovens.\n\nConsiderando as diretrizes atuais para a prevenção do câncer de mama, a recomendação mais apropriada para uma mulher de 40 anos, com história familiar de câncer de mama em uma tia materna, mas sem outros fatores de risco conhecidos, é",
    "options": [
      "realizar ressonância magnética de mama anual, a partir dos 40 anos.",
      "realizar autoexame mensal e exame clinico anual.",
      "iniciar mamografia bienal, a partir dos 50 anos.",
      "iniciar mamografia anual, a partir dos 40 anos.",
      "realizar teste genético para mutações BRCA1 e BRCA2."
    ],
    "correctAnswer": 2,
    "explanation": "Pelo gabarito oficial, a mulher de 40 anos com câncer de mama apenas em tia materna (parente de 2º grau) é de risco habitual, e a recomendação do Ministério da Saúde para essa população é mamografia bienal dos 50 aos 69 anos (ampliada para até 74 anos em 2025). Os critérios de alto risco envolvem parente de 1º grau com câncer antes dos 50 anos, bilateral ou de ovário, ou câncer de mama masculino.",
    "commentary": "Ressonância anual (A): reservada a altíssimo risco (mutação BRCA, irradiação torácica).\n\nAutoexame mensal e exame clínico anual (B): o Ministério da Saúde não recomenda autoexame como rastreamento; estimula a conscientização sobre o corpo.\n\nMamografia anual a partir dos 40 anos (D): é a recomendação das sociedades de especialistas (SBM, CBR, FEBRASGO); em 2025 o Ministério da Saúde passou a permitir mamografia sob demanda entre 40 e 49 anos, após decisão compartilhada, mas sem rastreamento ativo nessa faixa.\n\nTeste genético (E): não indicado — uma tia com câncer de mama não preenche critério.\n\nAtenção: o enunciado cita a mudança recente das diretrizes; como o rastreamento organizado do MS segue começando aos 50 anos, a banca manteve a C, mas a questão é passível de recurso.",
    "reference": "INCA – Diretrizes para a Detecção Precoce do Câncer de Mama no Brasil, 2015; Ministério da Saúde – atualização do rastreamento do câncer de mama, 2025",
    "tags": [
      "rastreamento do câncer de mama",
      "mamografia",
      "INCA",
      "prevenção"
    ],
    "alert": "Questão discutível: a atualização de 2025 do Ministério da Saúde permite mamografia a partir dos 40 anos sob demanda; o gabarito oficial manteve o rastreamento bienal a partir dos 50 anos.",
    "tip": "MS: mamografia bienal dos 50 aos 74 anos; 40–49 anos sob demanda, por decisão compartilhada."
  },
  {
    "id": "mackenzie2026-88",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Saúde Coletiva",
    "text": "Uma gestante de 26 anos, G2P1A0 com 12 semanas, inicia pré natal na ESF (Estratégia da Saúde da Família).\n\nSegundo as diretrizes do Programa de Humanização no Pré-Natal e Nascimento (PHPN) e da Rede Cegonha, assinale a opção correta em relação ao número mínimo de consultas e intervenções obrigatórias para um pré-natal considerado adequado.",
    "options": [
      "3 consultas e 1 exame de ultrassom obstétrico e exames laboratoriais básicos.",
      "4 consultas, exame de HIV e sífilis e 1 vacina.",
      "6 consultas, exames laboratoriais básicos e testagem de ISTs.",
      "7 consultas e parto em hospital de referência terciária.",
      "7 consultas e acompanhamento odontológico."
    ],
    "correctAnswer": 2,
    "explanation": "O Programa de Humanização no Pré-Natal e Nascimento (PHPN, 2000) estabeleceu como pré-natal adequado: início até 120 dias de gestação, no mínimo 6 consultas (preferencialmente 1 no 1º trimestre, 2 no 2º e 3 no 3º), consulta puerperal e exames laboratoriais básicos (ABO-Rh, VDRL, urina, glicemia, hemoglobina/hematócrito, anti-HIV), além de vacinação antitetânica e atividades educativas. A Rede Cegonha manteve esse mínimo e ampliou a testagem rápida de HIV e sífilis.",
    "commentary": "3 consultas (A) e 4 consultas (B): abaixo do mínimo do PHPN.\n\n7 consultas com parto em hospital terciário (D): o parto deve ocorrer conforme o risco, não obrigatoriamente em serviço terciário.\n\n7 consultas e odontologia (E): o atendimento odontológico é recomendado, mas o número mínimo previsto é 6.",
    "reference": "Ministério da Saúde – Portaria GM nº 569/2000 (PHPN); Portaria nº 1.459/2011 (Rede Cegonha); Caderno de Atenção Básica nº 32",
    "tags": [
      "pré-natal",
      "PHPN",
      "programa Rede Cegonha",
      "atenção primária"
    ],
    "tip": "PHPN: mínimo de 6 consultas pré-natais + 1 puerperal."
  },
  {
    "id": "mackenzie2026-89",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Homem de 54 anos, IMC 30 kg/m², diagnóstico recente de Diabetes Tipo 2 (HbA1c = 8,1%).\n\nSem comorbidades, sem uso de medicações. Pressão arterial: 128/78 mmHg.\n\nApós aconselhamento sobre dieta e atividade física, a conduta inicial farmacológica mais adequada, segundo as diretrizes mais recentes, deve ser iniciar",
    "options": [
      "insulina NPH noturna.",
      "metformina.",
      "sulfoniluréia (glicazida).",
      "combinação metformina + inibidor de SGLT2.",
      "agonista de GLP-1 isolado."
    ],
    "correctAnswer": 1,
    "explanation": "DM2 recém-diagnosticado, com HbA1c de 8,1%, sem sintomas de hiperglicemia grave e sem doença cardiovascular aterosclerótica, insuficiência cardíaca ou doença renal crônica: a terapia inicial é metformina, associada às mudanças de estilo de vida. Terapia dupla inicial é considerada com HbA1c ≥ 7,5–8,5% conforme a diretriz, mas a primeira escolha consensual nesse cenário é a metformina.",
    "commentary": "Insulina NPH (A): indicada se HbA1c > 10% ou sintomas catabólicos/hiperglicemia grave.\n\nSulfonilureia (C): não é primeira linha (hipoglicemia e ganho de peso).\n\nMetformina + iSGLT2 (D): a associação inicial é preferida quando há DCV, IC ou DRC, ou HbA1c mais elevada; sem essas condições, a monoterapia com metformina é a resposta esperada.\n\nAgonista de GLP-1 isolado (E): opção para obesidade/DCV, mas não substitui a metformina como primeira linha no paciente sem comorbidades.",
    "reference": "Diretriz da Sociedade Brasileira de Diabetes, 2024 – Tratamento farmacológico do DM2; ADA Standards of Care in Diabetes, 2025",
    "tags": [
      "diabetes mellitus tipo 2",
      "metformina",
      "tratamento farmacológico",
      "atenção primária"
    ],
    "tip": "DM2 sem DCV/IC/DRC e HbA1c < 10%: começar por metformina."
  },
  {
    "id": "mackenzie2026-90",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Clínica Médica",
    "text": "Mulher de 60 anos, hipertensa há 10 anos, DM2 controlado com metformina. PA média: 148 x 92 mmHg. TFG 58mL/min/1,73 m².\n\nA melhor classe medicamentosa para iniciar ou intensificar o tratamento anti-hipertensivo é a de",
    "options": [
      "beta-bloqueadores isolados.",
      "diuréticos tiazídicos isolados.",
      "inibidores da ECA (IECA).",
      "antagonistas do canal de cálcio (verapamil).",
      "bloqueadores alfa-adrenérgico (doxazosina)."
    ],
    "correctAnswer": 2,
    "explanation": "Hipertensa diabética com doença renal crônica (TFG 58 mL/min/1,73 m², estágio G3a) fora da meta: o bloqueio do sistema renina-angiotensina-aldosterona (IECA ou BRA) é a classe preferencial, pelo efeito nefroprotetor (redução da proteinúria e da progressão da DRC), além do controle pressórico.",
    "commentary": "Betabloqueador isolado (A): não é primeira linha sem indicação específica (coronariopatia, IC, arritmia).\n\nTiazídico isolado (B): pode compor o esquema, mas não oferece a nefroproteção do bloqueio do SRAA.\n\nVerapamil (D): bloqueador de canal de cálcio não di-hidropiridínico, sem vantagem renal como primeira escolha.\n\nDoxazosina (E): alfabloqueador, não é primeira linha.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial – 2020 (SBC/SBH/SBN); Diretriz Brasileira de Hipertensão Arterial 2025",
    "tags": [
      "hipertensão arterial",
      "diabetes mellitus",
      "doença renal crônica",
      "IECA",
      "nefroproteção"
    ],
    "tip": "HAS + DM + DRC/albuminúria: IECA ou BRA."
  },
  {
    "id": "mackenzie2026-91",
    "topography": "1.2",
    "topic": "Retinopatia diabética",
    "module": "Clínica Médica",
    "text": "Mulher de 58 anos, DM2 há 12 anos, relata visão borrada progressiva. HbA1c: 7,8%, PA:\n\n136/84 mmHg, TFG:78 mL/min.\n\nO exame oftalmológico confirma retinopatia diabética não proliferativa.\n\nA estratégia preventiva mais eficaz, para retardar a progressão dessa complicação, é",
    "options": [
      "aumentar a dose de metformina.",
      "intensificar o controle glicêmico e pressórico.",
      "iniciar estatina em dose alta de uso contínuo.",
      "utilizar insulina basal independentemente da glicemia.",
      "suspender inibidor da enzima conversora de angiotensina (ECA) para proteger a retina."
    ],
    "correctAnswer": 1,
    "explanation": "A progressão da retinopatia diabética é retardada sobretudo pelo controle glicêmico intensivo (DCCT, UKPDS) e pelo controle pressórico (UKPDS). Por isso, a estratégia preventiva mais eficaz é intensificar o controle da glicemia (HbA1c 7,8%, acima da meta) e da pressão arterial (136/84 mmHg, acima da meta de < 130/80 mmHg), além de seguimento oftalmológico.",
    "commentary": "Aumentar a metformina (A): é uma ação possível, mas incompleta — ignora o controle pressórico.\n\nEstatina de alta potência (C): o fenofibrato tem algum benefício na retinopatia; a estatina não é a principal medida.\n\nInsulina basal independentemente da glicemia (D): sem critério clínico.\n\nSuspender IECA (E): os bloqueadores do SRAA não prejudicam a retina e podem ter efeito protetor.",
    "reference": "Diretriz da Sociedade Brasileira de Diabetes, 2024 – Retinopatia diabética; ADA Standards of Care in Diabetes, 2025",
    "tags": [
      "retinopatia diabética",
      "diabetes mellitus",
      "controle glicêmico",
      "complicações microvasculares"
    ],
    "tip": "Microvasculares: glicemia e PA sob controle são a base da prevenção."
  },
  {
    "id": "mackenzie2026-92",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Uma Unidade Básica de Saúde (UBS) inicia acompanhamento de um adolescente com asma leve persistente. O médico revisa o tratamento prescrito no pronto-socorro e orienta o uso regular de corticoide inalatório, agendando seguimento periódico.\n\nEssa situação ilustra predominantemente o seguinte atributo essencial da Atenção Primária:",
    "options": [
      "integralidade.",
      "coordenação do cuidado.",
      "longitudinalidade.",
      "acesso de primeiro contato.",
      "foco na comunidade."
    ],
    "correctAnswer": 2,
    "explanation": "A longitudinalidade é o acompanhamento do paciente pela mesma equipe ao longo do tempo, com vínculo, independentemente da presença de doença. A UBS assume o seguimento regular da asma, revisa o tratamento e agenda retornos periódicos — característica predominante desse atributo, segundo a gestão do cuidado na APS descrita por Starfield.",
    "commentary": "Integralidade (A): oferta de ações para todas as necessidades de saúde (promoção, prevenção, tratamento, reabilitação).\n\nCoordenação do cuidado (B): integração das informações e da atenção em diferentes pontos da rede; há elemento dela na revisão da prescrição do pronto-socorro, mas o foco do caso é o seguimento continuado.\n\nAcesso de primeiro contato (D): a APS como porta de entrada para cada novo problema.\n\nFoco na comunidade (E): atributo derivado, não essencial.",
    "reference": "Starfield B. Atenção Primária: equilíbrio entre necessidades de saúde, serviços e tecnologia. UNESCO/Ministério da Saúde, 2002",
    "tags": [
      "atenção primária",
      "atributos da APS",
      "longitudinalidade",
      "atributos de Starfield"
    ],
    "tip": "Mesmo profissional acompanhando ao longo do tempo = longitudinalidade."
  },
  {
    "id": "mackenzie2026-93",
    "topography": "15",
    "module": "Saúde Coletiva",
    "text": "Um homem negro de 55 anos, sem histórico familiar de câncer de próstata, comparece ao Núcleo de Apoio à Saúde da Família (NASF) buscando orientações sobre como reduzir seu risco de desenvolver a doença. Ele está preocupado com o fator racial de risco e deseja adotar medidas de prevenção primária baseada em evidências. Ele relata dieta rica em gorduras saturadas, sobrepeso e baixo consumo de vegetais.\n\nConsiderando os princípios da Medicina Preventiva e um maior nível de evidência disponível para redução do câncer de próstata clinicamente significativo, das seguintes orientações, assinale a que deve ser enfatizada pelo profissional de saúde como a estratégia de prevenção primária mais robusta.",
    "options": [
      "Recomendar o rastreamento anual com toque retal e dosagem de Antígeno Prostático Específico (PSA), por serem medidas eficazes para impedir o avanço da doença.",
      "Iniciar o uso de um suplemento diário de licopeno, devido às evidências conclusivas do seu potencial antioxidante na redução da proliferação celular prostática.",
      "Sugerir o uso de Finasterida (5mg/dia), explicando que a quimioprevenção é a principal estratégia para indivíduos com fatores de risco aumentado, como a raça.",
      "Aconselhar uma intervenção no estilo de vida, enfatizando o aumento da atividade física, a redução de gorduras saturadas e o consumo de uma dieta rica em verduras, frutas e grãos integrais, não fumar e evitar o consumo de álcool.",
      "Recomendar uma abstenção total de consumo de laticínios, pois o cálcio está consistentemente associado a um aumento significativo do câncer de próstata."
    ],
    "correctAnswer": 3,
    "explanation": "Não existe intervenção farmacológica ou suplemento com evidência robusta para prevenção primária do câncer de próstata clinicamente significativo. A orientação mais sustentada por evidências é a mudança de estilo de vida: atividade física, manutenção do peso, dieta rica em vegetais, frutas e grãos integrais e pobre em gordura saturada, sem tabagismo e com pouco álcool.",
    "commentary": "Rastreamento com PSA e toque (A): é prevenção secundária (detecção precoce) e o Ministério da Saúde não recomenda rastreamento populacional; não impede o surgimento da doença.\n\nLicopeno (B): as evidências são inconsistentes, não conclusivas.\n\nFinasterida (C): reduziu tumores de baixo grau em ensaios, sem impacto em mortalidade, e não é recomendada rotineiramente; 5 mg não é \"a principal estratégia\" por causa da raça.\n\nAbstenção de laticínios (E): a associação com cálcio é fraca e inconsistente.",
    "reference": "INCA – Câncer de próstata: prevenção e detecção precoce; World Cancer Research Fund/AICR – Diet, Nutrition, Physical Activity and Prostate Cancer, 2018",
    "tags": [
      "câncer de próstata",
      "prevenção primária",
      "estilo de vida",
      "medicina preventiva"
    ],
    "tip": "Próstata: prevenção primária = estilo de vida; PSA é prevenção secundária e não é rastreamento populacional no SUS."
  },
  {
    "id": "mackenzie2026-94",
    "topography": "2.2",
    "topic": "Hipertensão arterial sistêmica",
    "module": "Clínica Médica",
    "text": "Um homem de 55 anos, com histórico de Diabetes tipo 2 e dislipidemia, apresenta pressão arterial de 160 x 100 mmHg em uma consulta de rotina. Ele é fumante e tem um estilo de vida sedentário.\n\nO principal objetivo do tratamento da hipertensão arterial nesse paciente é",
    "options": [
      "reduzir a pressão arterial para valores normais (< 120 x 80 mmHg).",
      "reduzir a pressão arterial para valores < 140 x 90 mmHg.",
      "controlar os sintomas da hipertensão arterial.",
      "prevenir complicações cardiovasculares.",
      "reduzir o risco de doença renal crônica."
    ],
    "correctAnswer": 3,
    "explanation": "O objetivo final do tratamento da hipertensão não é o número em si, mas a prevenção de desfechos cardiovasculares — AVC, infarto, insuficiência cardíaca, doença renal e morte. Num paciente de alto risco (diabetes, dislipidemia, tabagismo), as metas pressóricas (< 130/80 mmHg) são o meio para alcançar esse objetivo, junto com controle dos demais fatores de risco.",
    "commentary": "Meta < 120/80 mmHg (A): não é a meta padrão; é uma estratégia, não o objetivo principal.\n\nMeta < 140/90 mmHg (B): insuficiente para paciente de alto risco, cuja meta é < 130/80 mmHg.\n\nControlar sintomas (C): a hipertensão é geralmente assintomática.\n\nReduzir doença renal crônica (E): é um dos desfechos a prevenir, mas parcial em relação à prevenção cardiovascular global.",
    "reference": "Diretrizes Brasileiras de Hipertensão Arterial – 2020 (SBC/SBH/SBN)",
    "tags": [
      "hipertensão arterial",
      "risco cardiovascular",
      "prevenção cardiovascular",
      "atenção primária"
    ],
    "tip": "Tratar HAS = prevenir eventos cardiovasculares; a PA é meio, não fim."
  },
  {
    "id": "mackenzie2026-95",
    "topography": "15",
    "topic": "Estudos epidemiológicos",
    "module": "Saúde Coletiva",
    "text": "Pesquisadores avaliaram, em 2024, a relação entre exposição a agrotóxicos e incidência de linfoma em uma população rural, comparando grupos expostos e não expostos, e acompanhando-os por 10 anos.\n\nAssinale a opção que apresenta o delineamento e a principal vantagem desse estudo.",
    "options": [
      "Transversal: mede prevalência e causa simultaneamente.",
      "Caso-controle: eficiente para doenças raras.",
      "Coorte: permite estimar incidência e risco relativo.",
      "Ecológico: útil para hipóteses populacionais.",
      "Ensaio clínico: permite controle completo de fatores de confusão."
    ],
    "correctAnswer": 2,
    "explanation": "O estudo parte da exposição (expostos e não expostos a agrotóxicos) e acompanha os grupos ao longo do tempo para observar o surgimento da doença: é um estudo de coorte (prospectivo). Sua principal vantagem é permitir calcular a incidência em cada grupo e o risco relativo, estabelecendo a temporalidade entre exposição e desfecho.",
    "commentary": "Transversal (A): mede exposição e desfecho no mesmo momento; estima prevalência, sem temporalidade.\n\nCaso-controle (B): parte da doença (casos e controles) e olha para trás; eficiente para doenças raras, mas estima odds ratio, não incidência.\n\nEcológico (D): usa dados agregados de populações, não indivíduos.\n\nEnsaio clínico (E): a exposição é alocada pelo pesquisador, o que não ocorre (nem seria ético) com agrotóxicos.",
    "reference": "Rouquayrol MZ, Gurgel M – Epidemiologia & Saúde, 8ª ed.; Medronho RA – Epidemiologia, 2ª ed.",
    "tags": [
      "epidemiologia",
      "estudo de coorte",
      "risco relativo",
      "incidência",
      "desenhos de estudo"
    ],
    "tip": "Parte da exposição e segue no tempo = coorte (incidência e RR)."
  },
  {
    "id": "mackenzie2026-96",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "As Unidades de Assistência de Alta Complexidade em Oncologia (UNACON) e os Centros de Assistência de Alta Complexidade (CACON) desempenham um papel fundamental no tratamento dos diversos tipos de câncer no SUS.\n\nA principal diferença entre essas unidades, em termos de atendimento oncológico, reside no fato de que",
    "options": [
      "as UNACON oferecem assistência de alta complexidade em Oncologia para pacientes com câncer de alta complexidade, enquanto as CACON oferecem assistência integral e continuada para todos os tipos de câncer.",
      "as UNACON são unidades hospitalares que atendem pacientes com câncer em estágio inicial, enquanto as CACON atendem pacientes com câncer em estágio avançado.",
      "as UNACON oferecem tratamento quimioterápico para pacientes com câncer, enquanto as CACON oferecem apenas tratamento cirúrgico e radioterápico.",
      "as UNACON são unidades que oferecem assistência de alta complexidade em Oncologia com foco em pesquisa clínica, enquanto as CACON oferecem assistência com foco em atendimento humanizado.",
      "as UNACON oferecem assistência de alta complexidade em Oncologia com equipe multidisciplinar para os canceres mais prevalentes, enquanto as CACON oferecem assistência integral para todos os tipos de câncer."
    ],
    "correctAnswer": 4,
    "explanation": "Pela Política Nacional para a Prevenção e Controle do Câncer (Portaria SAES/MS nº 1.399/2019), as UNACON são hospitais com estrutura para diagnóstico e tratamento dos cânceres mais prevalentes no país, e os CACON são habilitados para diagnóstico e tratamento de todos os tipos de câncer, incluindo obrigatoriamente radioterapia própria.",
    "commentary": "(A): inverte a lógica — as UNACON atendem os mais prevalentes, não os \"de alta complexidade\".\n\nEstágio inicial versus avançado (B): a diferença não é o estágio da doença.\n\nQuimioterapia versus cirurgia e radioterapia (C): ambas oferecem tratamento multimodal.\n\nPesquisa versus humanização (D): não é critério de habilitação.",
    "reference": "Ministério da Saúde – Portaria SAES/MS nº 1.399, de 17 de dezembro de 2019",
    "tags": [
      "oncologia",
      "UNACON",
      "CACON",
      "rede de atenção à saúde",
      "SUS"
    ],
    "tip": "UNACON: cânceres mais prevalentes. CACON: todos os tipos de câncer."
  },
  {
    "id": "mackenzie2026-97",
    "topography": "15",
    "topic": "Vigilância epidemiológica",
    "module": "Saúde Coletiva",
    "text": "Uma equipe da Atenção Primária identifica um aumento expressivo de quedas na população de idosos, após troca de medicamentos benzodiazepínicos na rede municipal.\n\nA ação prioritária da equipe da AP deve ser",
    "options": [
      "notificar o evento ao Centro de Informação e Assistência Toxicológica (CIATox).",
      "suspender imediatamente o medicamento em todos os pacientes.",
      "realizar investigação de farmacovigilância e acionar a Vigilância Sanitária local.",
      "classificar o evento ocorrido como erro técnico da equipe de Enfermagem.",
      "encaminhar os casos ao hospital de referência para avaliação cuidadosa."
    ],
    "correctAnswer": 4,
    "explanation": "O gabarito oficial indica encaminhar os casos ao hospital de referência para avaliação. Na lógica da banca, quedas em idosos após troca de benzodiazepínico podem ter causado lesões (fraturas, trauma craniano) que exigem avaliação hospitalar, priorizando a segurança individual dos pacientes afetados.",
    "commentary": "Notificar ao CIATox (A): o CIATox orienta intoxicações agudas; o problema aqui é reação adversa a medicamento em uso terapêutico.\n\nSuspender o medicamento em todos (B): a retirada abrupta de benzodiazepínico causa abstinência, inclusive convulsões; qualquer ajuste deve ser individual e gradual.\n\nInvestigação de farmacovigilância e acionamento da Vigilância Sanitária (C): é a conduta que a maioria dos comentadores considera correta — aumento de eventos adversos após troca de medicamento/fornecedor é sinal de farmacovigilância, a ser investigado e notificado (Notivisa) para proteger toda a rede.\n\nErro da enfermagem (D): não há evidência de falha na administração; o problema parece relacionado ao medicamento.\n\nGabarito discutível: encaminhar todos os casos ao hospital não resolve a causa do problema na comunidade; a alternativa C descreve a ação de vigilância esperada da APS.",
    "reference": "Ministério da Saúde/Anvisa – Farmacovigilância e Notivisa; Política Nacional de Vigilância em Saúde (Resolução CNS 588/2018)",
    "tags": [
      "farmacovigilância",
      "benzodiazepínicos",
      "quedas em idosos",
      "vigilância sanitária",
      "segurança do paciente"
    ],
    "alert": "Gabarito oficial discutível: a investigação de farmacovigilância com acionamento da Vigilância Sanitária (C) é a resposta defendida pela maioria dos comentadores.",
    "tip": "Aumento de eventos adversos após troca de medicamento = sinal de farmacovigilância."
  },
  {
    "id": "mackenzie2026-98",
    "topography": "15",
    "topic": "Imunização",
    "module": "Saúde Coletiva",
    "text": "Uma residente em Medicina Preventiva está em uma Unidade Básica de Saúde (UBS) e recebe uma paciente de 16 anos, imunocompetente, que nunca foi vacinada contra o Papilomavírus Humano (HPV). Além disso, a residente é questionada sobre o esquema vacinal para um paciente transplantado renal de 35 anos, que também não recebeu nenhuma dose.\n\nConsiderando as diretrizes atuais do Programa Nacional de Imunização (PNI), assinale a opção que apresenta as recomendações para esses 2 casos.",
    "options": [
      "A adolescente de 16 anos não tem mais indicação de vacinação de rotina pelo PNI, mas o paciente renal de 35 anos deve receber o esquema de dose única.",
      "A adolescente de 16 anos deve ser vacinada com dose única por meio de estratégia de resgate, e o paciente transplantado renal de 35 anos deve receber 3 doses (0, 2 e 6 meses).",
      "Ambos os pacientes devem ser vacinados com dose única, pois o PNI adotou essa diretriz para todas as faixas etárias e condições clínicas.",
      "A adolescente de 16 anos deve receber o esquema de 2 doses (0 e 6 meses) e o paciente transplantado renal de 35 anos não tem indicação de vacinação pelo PNI por causa da idade.",
      "A adolescente de 16 anos tem indicação de 3 doses (0, 2 e 6 meses) devido á sua idade, e o paciente transplantado renal de 35 anos deve receber 2 doses (0 e 6 meses)."
    ],
    "correctAnswer": 1,
    "explanation": "Desde 2024, o PNI usa dose única da vacina HPV para 9 a 14 anos e, temporariamente, fez estratégia de resgate com dose única para adolescentes e jovens de 15 a 19 anos não vacinados — o caso da paciente de 16 anos. Pessoas imunossuprimidas (transplantados, vivendo com HIV, em quimioterapia) de 9 a 45 anos continuam com esquema de 3 doses (0, 2 e 6 meses).",
    "commentary": "Adolescente sem indicação e transplantado com dose única (A): os dois pontos estão errados.\n\nDose única para todos (C): imunossuprimidos mantêm 3 doses.\n\nAdolescente com 2 doses e transplantado sem indicação por idade (D): imunossuprimidos são vacinados até 45 anos.\n\nAdolescente com 3 doses e transplantado com 2 (E): inverte os esquemas.",
    "reference": "Ministério da Saúde – Nota Técnica nº 41/2024-CGICI/DPNI/SVSA; Manual dos CRIE, 6ª ed. (2023)",
    "tags": [
      "vacina HPV",
      "imunossupressão",
      "transplante renal",
      "PNI",
      "imunização"
    ],
    "tip": "HPV: imunocompetente = dose única; imunossuprimido (9–45 anos) = 3 doses."
  },
  {
    "id": "mackenzie2026-99",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Uma das competências da Atenção Primária à Saúde (APS) é o cuidado da gestante de forma integral. Durante o período da gravidez, é natural e esperado que a paciente apresente ganho de peso.\n\nSabe-se, no entanto, que se houver excesso de ganho de peso nesse período, aumenta o risco de Diabetes gestacional.\n\nO ganho de peso recomendado para uma mulher com IMC pré-gestacional entre 25 e 30 kg/m², para todo o período gestacional, deve estar entre",
    "options": [
      "5,0 kg e 10,0 kg.",
      "12,5 kg e 18,0 kg.",
      "7,0 kg e 11,5 kg.",
      "18,0 kg e 24,0 kg.",
      "10,5 kg e 16,0 kg."
    ],
    "correctAnswer": 2,
    "explanation": "As recomendações do Institute of Medicine (2009), adotadas pelo Ministério da Saúde, definem o ganho de peso total pelo IMC pré-gestacional: baixo peso 12,5–18 kg; eutrofia 11,5–16 kg; sobrepeso (IMC 25–29,9) 7–11,5 kg; obesidade 5–9 kg. Para IMC entre 25 e 30, o ganho recomendado é de 7 a 11,5 kg.",
    "commentary": "5 a 10 kg (A): aproxima-se da recomendação para obesidade (5–9 kg).\n\n12,5 a 18 kg (B): recomendação para baixo peso.\n\n18 a 24 kg (D): acima de todas as faixas para gestação única.\n\n10,5 a 16 kg (E): próxima da faixa da eutrófica (11,5–16 kg).",
    "reference": "Institute of Medicine – Weight Gain During Pregnancy: Reexamining the Guidelines, 2009; Ministério da Saúde – Caderno de Atenção Básica nº 32",
    "tags": [
      "ganho de peso na gestação",
      "pré-natal",
      "sobrepeso",
      "atenção primária"
    ],
    "tip": "Ganho de peso: baixo peso 12,5–18; normal 11,5–16; sobrepeso 7–11,5; obesidade 5–9 kg."
  },
  {
    "id": "mackenzie2026-100",
    "topography": "1.3",
    "topic": "Amigdalite/faringoamigdalite",
    "module": "Clínica Médica",
    "text": "Uma mulher de 25 anos tem diagnóstico confirmado de faringoamigdalite estreptocócica, sem histórico de alergias.\n\nO tratamento antimicrobiano de primeira escolha, segundo as diretrizes atuais, é",
    "options": [
      "amoxicilina-clavulanato, por 5 dias.",
      "azitromicina, por 3 dias.",
      "penicilina benzatina, dose única IM.",
      "ceftriaxona IM, por 3 dias.",
      "levofloxacino VO, por 5 dias."
    ],
    "correctAnswer": 2,
    "explanation": "Na faringoamigdalite estreptocócica, o tratamento de primeira escolha é a penicilina: penicilina G benzatina em dose única IM (1.200.000 UI no adulto) ou amoxicilina oral por 10 dias. A benzatina garante adesão e é a referência para prevenção da febre reumática, sendo a resposta esperada entre as opções.",
    "commentary": "Amoxicilina-clavulanato (A): o estreptococo do grupo A não produz betalactamase; o clavulanato é desnecessário, e 5 dias é tempo insuficiente.\n\nAzitromicina (B): alternativa para alérgicos à penicilina, com resistência crescente.\n\nCeftriaxona (D): sem indicação como primeira linha.\n\nLevofloxacino (E): espectro desnecessariamente amplo.",
    "reference": "IDSA – Clinical Practice Guideline for the Diagnosis and Management of Group A Streptococcal Pharyngitis, 2012; Ministério da Saúde/SBP – Febre reumática",
    "tags": [
      "faringoamigdalite estreptocócica",
      "penicilina benzatina",
      "estreptococo do grupo A",
      "febre reumática"
    ],
    "tip": "Faringite estreptocócica: penicilina benzatina dose única ou amoxicilina 10 dias."
  }
];
