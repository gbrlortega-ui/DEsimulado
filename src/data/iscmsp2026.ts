import { Question } from '../types';

// ISCMSP 2026 (Irmandade da Santa Casa de Misericórdia de São Paulo) — residência médica (acesso direto).
// 100 questões, 5 alternativas (algumas com 4). Gabarito conferido no gabarito comentado do AjudaMédico;
// explicações e comentários com texto próprio.

export const ISCMSP_2026_QUESTIONS: Question[] = [
  {
    "id": "iscmsp2026-1",
    "topography": "15",
    "topic": "Imunização",
    "module": "Clínica Médica",
    "text": "A vacinação contra doença meningocócica está indicada para pacientes",
    "options": [
      "portadores de HIV em dose única.",
      "com anemia falciforme em dose única.",
      "com anemia falciforme em 2 doses.",
      "recrutas em alojamentos em 2 doses.",
      "viajantes para áreas endêmicas em dose única incluindo sorotipo B."
    ],
    "correctAnswer": 2,
    "explanation": "Pelos CRIE, pessoas com asplenia anatômica ou funcional — incluindo doença falciforme e outras hemoglobinopatias — recebem vacina meningocócica conjugada ACWY em 2 doses com intervalo de 8 semanas, com reforço a cada 5 anos, além da meningocócica B. Esquema de 2 doses é necessário porque a resposta imune desses pacientes é menor.",
    "commentary": "HIV em dose única (A): pessoas vivendo com HIV também recebem esquema de 2 doses de ACWY.\n\nAnemia falciforme em dose única (B): a dose única é insuficiente na asplenia funcional.\n\nRecrutas em 2 doses (D): militares em alojamento recebem dose única de ACWY quando indicada.\n\nViajantes em dose única incluindo sorogrupo B (E): para viajantes indica-se ACWY; a vacina B não é rotina para viagens (e o termo correto é sorogrupo).",
    "reference": "Ministério da Saúde – Manual dos Centros de Referência para Imunobiológicos Especiais (CRIE), 6ª ed. (2023)",
    "tags": [
      "doença meningocócica",
      "vacina meningocócica",
      "anemia falciforme",
      "CRIE"
    ],
    "tip": "Asplenia (inclui falciforme): ACWY em 2 doses + reforço a cada 5 anos."
  },
  {
    "id": "iscmsp2026-2",
    "topography": "10",
    "topic": "Infecções sexualmente transmissíveis",
    "module": "Clínica Médica",
    "text": "São fatores de risco para paciente com gonococcemia disseminada:",
    "options": [
      "Artrite reumatoide e osteoartrite.",
      "Coinfecção com herpes vírus e clamídia.",
      "Atopia cutânea severa e psoríase.",
      "Gestação e período menstrual.",
      "Idade e sexo masculino."
    ],
    "correctAnswer": 3,
    "explanation": "A infecção gonocócica disseminada (artrite-dermatite: poliartralgia migratória, tenossinovite e lesões pustulosas) é mais comum em mulheres, especialmente durante a menstruação (descamação endometrial e mudança de pH facilitam a disseminação) e na gestação/pós-parto. Deficiência dos componentes terminais do complemento (C5–C9) é outro fator clássico.",
    "commentary": "Artrite reumatoide e osteoartrite (A), atopia e psoríase (C): não são fatores de risco específicos.\n\nCoinfecção por herpes e clamídia (B): a clamídia acompanha frequentemente a gonorreia, mas não favorece a disseminação.\n\nIdade e sexo masculino (E): a forma disseminada predomina em mulheres jovens.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST, 2022; CDC – Sexually Transmitted Infections Treatment Guidelines, 2021",
    "tags": [
      "gonococcemia disseminada",
      "infecção por Neisseria gonorrhoeae",
      "IST",
      "artrite séptica"
    ],
    "tip": "Gonococo disseminado: mulher menstruada/gestante, deficiência de complemento terminal."
  },
  {
    "id": "iscmsp2026-3",
    "topography": "2.2",
    "topic": "Miocardite",
    "module": "Clínica Médica",
    "text": "Paciente, 45 anos, sem antecedentes patológicos, foi atendido com dor torácica aguda acompanhada de dispneia. Os achados iniciais mostram supradesnivelamento de segmento ST em derivações precordiais e elevação moderada da troponina. O estudo angiográfico mostra coronárias normais. Nesse caso, é correto:",
    "options": [
      "A ressonância nuclear magnética de miocárdio pode diferenciar entre miocardite e cardiomiopatia de Takotsubo.",
      "Somente as sorologias podem auxiliar no diagnóstico.",
      "Uso de drogas como a cocaína está relacionado ao diagnóstico de miocardite.",
      "A hipocinesia segmentar da parede anterior no ecocardiograma confirma o diagnóstico de cardiomiopatia de Takotsubo.",
      "Arritmias cardíacas são comuns somente nas cardiomiopatias de Takotsubo induzidas por cocaína."
    ],
    "correctAnswer": 0,
    "explanation": "Dor torácica com supradesnível de ST e troponina elevada com coronárias normais: MINOCA, cujas principais causas são miocardite e cardiomiopatia de Takotsubo. A ressonância magnética cardíaca é o exame-chave: na miocardite mostra realce tardio meso/subepicárdico e edema não coronariano; no Takotsubo, edema sem realce tardio significativo, com alteração de contratilidade que ultrapassa um território coronariano (balonamento apical).",
    "commentary": "Só sorologias (B): sorologias virais têm baixo rendimento; o diagnóstico vem da RM ou da biópsia endomiocárdica.\n\nCocaína relacionada à miocardite (C): a cocaína se associa a vasoespasmo, infarto e até Takotsubo; não é causa clássica de miocardite.\n\nHipocinesia anterior segmentar confirma Takotsubo (D): o padrão é discinesia apical/médio-ventricular que excede um território, e o diagnóstico exige critérios (Mayo/InterTAK).\n\nArritmias só no Takotsubo por cocaína (E): arritmias são comuns na miocardite e no Takotsubo de qualquer causa.",
    "reference": "SBC – Diretriz Brasileira de Miocardites, 2022; Ghadri JR et al. – International Expert Consensus on Takotsubo Syndrome, 2018",
    "tags": [
      "MINOCA",
      "miocardite",
      "síndrome de Takotsubo",
      "ressonância cardíaca"
    ],
    "tip": "Troponina alta com coronárias normais: RM cardíaca diferencia miocardite de Takotsubo."
  },
  {
    "id": "iscmsp2026-4",
    "topography": "7.1",
    "module": "Clínica Médica",
    "text": "As medidas efetivas na melhora do prognóstico de um paciente com síndrome de Marfan é:",
    "options": [
      "ultrassom de abdome seriado em pacientes com dor lombar.",
      "profilaxia antibiótica para ecocardiograma transesofágico quando houver insuficiência aórtica.",
      "evitar o uso de inibidores da enzima de conversão de angiotensina.",
      "cirurgia profilática em paciente com prolapso mitral moderada.",
      "uso de betabloqueadores em paciente com diâmetro da aorta ascendente maior que 4 cm."
    ],
    "correctAnswer": 4,
    "explanation": "Na síndrome de Marfan, a principal causa de morte é a dissecção/rotura da aorta ascendente. Medidas que melhoram o prognóstico: betabloqueador (ou BRA, como losartana) para reduzir a velocidade de dilatação, seguimento anual por imagem e cirurgia profilática da raiz aórtica com diâmetro ≥ 5,0 cm (ou menor se crescimento rápido ou história familiar). A alternativa E (betabloqueador com aorta > 4 cm) é a correta; na prática, o betabloqueador é indicado mesmo antes, a partir do diagnóstico.",
    "commentary": "Ultrassom seriado em dor lombar (A): não é medida de impacto prognóstico.\n\nProfilaxia antibiótica para ETE (B): não se indica profilaxia de endocardite para ecocardiograma transesofágico.\n\nEvitar IECA (C): bloqueadores do sistema renina-angiotensina (BRA) são usados no Marfan; não há motivo para evitá-los.\n\nCirurgia por prolapso mitral moderado (D): a cirurgia valvar segue os critérios usuais de gravidade; prolapso moderado não indica cirurgia profilática.",
    "reference": "ESC 2024 Guidelines for the management of peripheral arterial and aortic diseases; ACC/AHA 2022 Guideline for the Diagnosis and Management of Aortic Disease",
    "tags": [
      "síndrome de Marfan",
      "aneurisma de aorta",
      "betabloqueador"
    ],
    "tip": "Marfan: betabloqueador/BRA + imagem seriada + cirurgia da raiz ≥ 5 cm."
  },
  {
    "id": "iscmsp2026-5",
    "topography": "10",
    "module": "Clínica Médica",
    "text": "Um paciente portador do vírus HIV apresenta febre e hepatoesplenomegalia de origem desconhecida. Como é oriundo de área endêmica para leishmaniose, aventou se a hipótese de reativação da mesma. Nesse caso, é correto:",
    "options": [
      "A sorologia não é o método mais apropriado para afastar o diagnóstico.",
      "Portadores de HIV não tem risco aumentado de reativação de leishmaniose.",
      "Métodos sorológicos têm baixa sensibilidade mas são muito específicos.",
      "A visualização de formas amastigotas nos exames anatomopatológicos são de fácil diferenciação pela coloração hematoxilina eosina.",
      "A pancitopenia diferencia de outros diagnósticos."
    ],
    "correctAnswer": 0,
    "explanation": "Na coinfecção HIV-leishmaniose visceral, a sensibilidade das sorologias (rK39, imunofluorescência) é bem menor, porque há menor produção de anticorpos. Sorologia negativa não afasta o diagnóstico; deve-se buscar o parasito (aspirado de medula óssea com pesquisa direta de amastigotas, cultura, PCR).",
    "commentary": "HIV não aumenta risco (B): a coinfecção aumenta muito o risco de doença e de reativação.\n\nSorologia pouco sensível porém muito específica (C): a especificidade também é limitada (reações cruzadas); o ponto central é a baixa sensibilidade.\n\nAmastigotas fáceis de diferenciar na HE (D): em HE podem ser confundidas com Histoplasma, Toxoplasma e outros; Giemsa e imuno-histoquímica ajudam.\n\nPancitopenia diferencia (E): é inespecífica; ocorre em infecções oportunistas, linfomas e no próprio HIV.",
    "reference": "Ministério da Saúde – Manual de recomendações para diagnóstico, tratamento e acompanhamento de pacientes com a coinfecção Leishmania-HIV, 2015",
    "tags": [
      "leishmaniose visceral",
      "HIV",
      "coinfecção",
      "sorologia"
    ],
    "tip": "Leishmaniose + HIV: sorologia negativa não afasta — procurar o parasito."
  },
  {
    "id": "iscmsp2026-6",
    "topography": "3.1",
    "topic": "Doença inflamatória intestinal",
    "module": "Clínica Médica",
    "text": "Em um paciente com diagnostico prévio de retocolite ulcerativa moderada e confinada ao colón descendente e reto, vinha sendo tratado com mesalazina oral. Na suspeita de atividade da doença, o melhor marcador laboratorial, não invasivo, é:",
    "options": [
      "Proteína C reativa.",
      "Calprotectina fecal.",
      "Sangue oculto nas fezes.",
      "Beta-2 microglobulina.",
      "Velocidade de hemossedimentação."
    ],
    "correctAnswer": 1,
    "explanation": "A calprotectina fecal é proteína de neutrófilos liberada na luz intestinal durante a inflamação da mucosa. É o melhor marcador não invasivo de atividade nas doenças inflamatórias intestinais, correlacionando-se bem com a endoscopia e ajudando a monitorar resposta e prever recaída.",
    "commentary": "PCR (A) e VHS (E): marcadores sistêmicos, pouco sensíveis na retocolite (sobretudo em doença distal).\n\nSangue oculto (C): inespecífico e quase sempre positivo na RCU.\n\nBeta-2-microglobulina (D): marcador de massa tumoral em mieloma/linfoma e de função tubular, sem papel na DII.",
    "reference": "Consenso brasileiro do GEDIIB sobre retocolite ulcerativa, 2023; ECCO-ESGAR Guideline for diagnostic assessment in IBD, 2019",
    "tags": [
      "retocolite ulcerativa",
      "calprotectina fecal",
      "doença inflamatória intestinal"
    ],
    "tip": "Atividade da DII sem endoscopia: calprotectina fecal."
  },
  {
    "id": "iscmsp2026-7",
    "topography": "3.1",
    "module": "Clínica Médica",
    "text": "Na síndrome de hiperproliferação bacteriana intestinal são fatores de risco, a utilização de:",
    "options": [
      "Sacarina e lactulose.",
      "Metoclorpropamida e domperidona.",
      "Clindamicina e amoxacilina.",
      "Captopril e betabloqueadoes.",
      "Inibidores da bomba de hidrogênio e semaglutida."
    ],
    "correctAnswer": 4,
    "explanation": "O supercrescimento bacteriano do intestino delgado (SIBO) é favorecido por redução da acidez gástrica (inibidores da bomba de prótons), dismotilidade (medicamentos que retardam o trânsito — opioides, análogos de GLP-1 como a semaglutida, diabetes, esclerodermia), alterações anatômicas (alças cegas, divertículos) e imunodeficiências.",
    "commentary": "Sacarina e lactulose (A): a lactulose é usada no teste respiratório, não é fator de risco.\n\nMetoclopramida e domperidona (B): procinéticos aceleram o trânsito e até ajudam a prevenir o SIBO.\n\nClindamicina e amoxicilina (C): antibióticos alteram a microbiota (risco de C. difficile), mas não são fatores clássicos de SIBO; antibióticos são o tratamento.\n\nCaptopril e betabloqueadores (D): sem relação.",
    "reference": "Pimentel M et al. – ACG Clinical Guideline: Small Intestinal Bacterial Overgrowth, 2020",
    "tags": [
      "supercrescimento bacteriano",
      "SIBO",
      "inibidores da bomba de prótons",
      "semaglutida"
    ],
    "tip": "SIBO: menos ácido (IBP) + trânsito lento (opioide, GLP-1)."
  },
  {
    "id": "iscmsp2026-8",
    "topography": "2.1",
    "topic": "Câncer de pulmão",
    "module": "Clínica Médica",
    "text": "Paciente, 59 anos, ex-fumante de 40 maços-ano, há 10 anos, tem nódulo pulmonar único detectado na tomografia. As características de maior preocupação são:",
    "options": [
      "Imagem com atenuação de gordura e 10 mm de diâmetro.",
      "Localização em lobo médio e calcificação central.",
      "Localização em lobo superior e calcificação excêntrica.",
      "Nódulo espiculado e com duplicação de tamanho em menos de 30 dias.",
      "Localização em lobos inferior e bordas bem definidas."
    ],
    "correctAnswer": 2,
    "explanation": "No nódulo pulmonar solitário, aumentam a probabilidade de malignidade: tamanho maior, bordas espiculadas, localização em lobo superior, idade e tabagismo, e padrões de calcificação excêntrica, pontilhada ou amorfa. A banca escolheu lobo superior + calcificação excêntrica.",
    "commentary": "Atenuação de gordura (A): sugere hamartoma, benigno.\n\nLobo médio com calcificação central (B): calcificação central/difusa/laminar/'em pipoca' é padrão benigno.\n\nEspiculado e dobrando em menos de 30 dias (D): espiculação é suspeita, mas duplicação em menos de 30 dias é rápida demais para câncer — sugere processo infeccioso/inflamatório (tempo de duplicação maligno: ~20 a 400 dias).\n\nLobo inferior e bordas bem definidas (E): características que favorecem benignidade.",
    "reference": "MacMahon H et al. – Guidelines for Management of Incidental Pulmonary Nodules: Fleischner Society 2017; SBPT – Recomendações sobre nódulo pulmonar",
    "tags": [
      "nódulo pulmonar solitário",
      "câncer de pulmão",
      "tomografia de tórax"
    ],
    "tip": "Nódulo suspeito: grande, espiculado, lobo superior, calcificação excêntrica, tabagista."
  },
  {
    "id": "iscmsp2026-9",
    "topography": "2.1",
    "topic": "Fibrose pulmonar",
    "module": "Clínica Médica",
    "text": "Paciente com hipótese diagnóstica de pneumonia de hipersensibilidade apresentará, mais provavelmente, as seguintes características:",
    "options": [
      "Febre, calafrios e mal-estar apenas nas formas agudas.",
      "Provas de inflamação, como PCR e VHS, normais.",
      "Tosse com expectoração profusa e clara na fase inicial.",
      "Nódulos centrolobulares, atenuação em vidro fosco e imagem em mosaico na tomografia de pulmão.",
      "O uso de corticoides, em doses baixas, apresenta resposta significativa."
    ],
    "correctAnswer": 3,
    "explanation": "Pneumonite de hipersensibilidade: doença intersticial por inalação repetida de antígenos (aves, mofo, feno). Na TC de alta resolução os achados típicos são nódulos centrolobulares mal definidos, vidro fosco e padrão em mosaico com aprisionamento aéreo na expiração (sinal do 'queijo de cabeça de porco' quando coexistem).",
    "commentary": "Sintomas sistêmicos só nas formas agudas (A): febre e mal-estar podem ocorrer nas formas subagudas e exacerbações.\n\nPCR e VHS normais (B): provas inflamatórias costumam estar elevadas nas formas agudas.\n\nTosse com expectoração profusa (C): a tosse é tipicamente seca.\n\nCorticoide em baixas doses com resposta significativa (E): a medida mais importante é afastar o antígeno; o corticoide (dose moderada/alta) ajuda em casos agudos, com resposta variável, e pouco nas formas fibróticas.",
    "reference": "Raghu G et al. – Diagnosis of Hypersensitivity Pneumonitis in Adults: ATS/JRS/ALAT Guideline, 2020; SBPT – Diretrizes de doenças pulmonares intersticiais",
    "tags": [
      "pneumonite de hipersensibilidade",
      "doença pulmonar intersticial",
      "tomografia de tórax"
    ],
    "tip": "Pneumonite de hipersensibilidade: nódulos centrolobulares + vidro fosco + mosaico."
  },
  {
    "id": "iscmsp2026-10",
    "topography": "2.2",
    "topic": "Cardiomiopatias",
    "module": "Clínica Médica",
    "text": "Paciente, 27 anos, apresentou 2 quadros sincopais nos últimos 6 meses. O exame clínico é normal exceto por sopro sistólico discreto em área mitral. Tem o seguinte eletrocardiograma:\n\nO achado mais provável neste paciente será:",
    "options": [
      "Insuficiência mitral reumática.",
      "Cardiomiopatia hipertrófica.",
      "Doença de Kawasaki.",
      "Comunicação interatrial com embolia paradoxal.",
      "Insuficiência coronariana com aortite luética."
    ],
    "correctAnswer": 1,
    "explanation": "Adulto jovem com síncopes recorrentes e sopro sistólico, ECG com sinais de sobrecarga ventricular esquerda (grande voltagem em precordiais) e ondas Q profundas e estreitas em derivações laterais e inferiores (hipertrofia septal): cardiomiopatia hipertrófica. A síncope decorre de obstrução da via de saída ou de arritmias ventriculares — marcador de risco de morte súbita. O sopro pode ser confundido com insuficiência mitral (movimento sistólico anterior da mitral).",
    "commentary": "Insuficiência mitral reumática (A): não justifica Q septais profundas; síncope não é típica.\n\nDoença de Kawasaki (C): doença da infância; aneurismas coronarianos tardios dariam isquemia, não esse padrão.\n\nCIA com embolia paradoxal (D): ECG com bloqueio de ramo direito/sobrecarga direita, não HVE.\n\nAortite luética (E): acomete idosos com insuficiência aórtica e lesão de óstios coronarianos.",
    "reference": "SBC – Diretriz de Cardiomiopatia Hipertrófica, 2024; Ommen SR et al. – AHA/ACC Guideline for HCM, 2024",
    "tags": [
      "cardiomiopatia hipertrófica",
      "síncope",
      "eletrocardiograma",
      "morte súbita"
    ],
    "tip": "Jovem com síncope + HVE + Q profundas 'em punhal' = cardiomiopatia hipertrófica.",
    "image": "/images/iscmsp2026-10.webp"
  },
  {
    "id": "iscmsp2026-11",
    "topography": "9",
    "topic": "Talassemias",
    "module": "Clínica Médica",
    "text": "Homem de 20 anos, assintomático, apresenta em exame de rotina Hb: 10 g/dL e volume corpuscular médio: 55 fL. O perfil de ferro é normal. O exame que com maior probabilidade confirmará a principal hipótese diagnóstica é:",
    "options": [
      "Dosagem de vitamina B12.",
      "Endoscopia digestiva alta.",
      "Teste de Coombs.",
      "Mielograma.",
      "Eletroforese de hemoglobina."
    ],
    "correctAnswer": 4,
    "explanation": "Microcitose acentuada (VCM 55 fL) com anemia leve, em jovem assintomático e com perfil de ferro normal: traço talassêmico. Na beta-talassemia menor, a eletroforese de hemoglobina mostra HbA2 aumentada (> 3,5%). (Na alfa-talassemia menor a eletroforese é normal em adultos e o diagnóstico é molecular.)",
    "commentary": "Vitamina B12 (A): sua deficiência causa macrocitose.\n\nEndoscopia (B): investigaria sangramento digestivo em anemia ferropriva, que foi afastada.\n\nCoombs (C): investiga hemólise imune, que não causaria microcitose tão intensa.\n\nMielograma (D): desnecessário diante de hipótese esclarecida por exame simples.",
    "reference": "Ministério da Saúde/ABHH – Diagnóstico e tratamento das talassemias; Cappellini MD et al. – TIF Guidelines",
    "tags": [
      "talassemia",
      "anemia microcítica",
      "eletroforese de hemoglobina"
    ],
    "tip": "Microcitose intensa com ferro normal: talassemia → eletroforese de Hb."
  },
  {
    "id": "iscmsp2026-12",
    "topography": "9",
    "topic": "Anemias",
    "module": "Clínica Médica",
    "text": "Mulher de 55 anos apresenta poliartrite deformante de mãos há 10 anos, com passado de rigidez matinal de 45 minutos. Atualmente com artralgias, nódulos subcutâneos e velocidade de hemossedimentação elevada. O hemograma mostra Hb: 9,4 g/dL e VCM: 80 fL. É provável que as dosagens de capacidade total de ligação de ferro e ferritina estejam, respectivamente:",
    "options": [
      "Diminuída e aumentada.",
      "Aumentada e aumentada.",
      "Diminuída e diminuída.",
      "Aumentada e diminuída.",
      "Diminuída e normal."
    ],
    "correctAnswer": 0,
    "explanation": "Artrite reumatoide ativa de longa data (nódulos, VHS alta) com anemia leve normo/microcítica: anemia de doença crônica. A hepcidina, elevada pela IL-6, bloqueia a ferroportina, retendo ferro nos macrófagos. Resultado: ferro sérico baixo, capacidade total de ligação do ferro (transferrina) diminuída e ferritina normal ou aumentada (também é proteína de fase aguda).",
    "commentary": "CTLF aumentada e ferritina aumentada (B): CTLF alta sinaliza falta de ferro, incompatível com ferritina alta.\n\nAmbas diminuídas (C): ferritina baixa indica ferropenia.\n\nCTLF aumentada e ferritina diminuída (D): padrão da anemia ferropriva.\n\nCTLF diminuída e ferritina normal (E): pode ocorrer, mas o mais característico na inflamação ativa é ferritina aumentada.",
    "reference": "Weiss G, Ganz T, Goodnough LT – Anemia of inflammation. Blood 2019",
    "tags": [
      "anemia de doença crônica",
      "artrite reumatoide",
      "ferritina",
      "metabolismo do ferro"
    ],
    "tip": "Doença crônica: ferritina ↑ (ou normal), CTLF ↓. Ferropriva: ferritina ↓, CTLF ↑."
  },
  {
    "id": "iscmsp2026-13",
    "topography": "6.1",
    "topic": "Artrite séptica",
    "module": "Clínica Médica",
    "text": "Homem de 18 anos, sem antecedente, apresenta dor em punho esquerdo e tornozelo direito há 2 dias, além de febre e erupção cutânea pustular em antebraço. Apresenta discreto calor e rubor em tornozelo e dor à flexão passiva de punho. A punção de líquido sinovial mostrou 8.000 polimorfonucleares/mm³ e bacterioscópico com ausência de flora bacteriana. A principal hipótese diagnóstica é:",
    "options": [
      "Artrite reumatoide.",
      "Artrite gonocócica.",
      "Artrite microcristalina.",
      "Osteoartrite.",
      "Lúpus eritematoso."
    ],
    "correctAnswer": 1,
    "explanation": "Jovem sexualmente ativo com febre, oligoartrite assimétrica/tenossinovite (dor à flexão passiva do punho) e lesões cutâneas pustulosas: síndrome artrite-dermatite da gonococcemia disseminada. O líquido sinovial inflamatório (8.000 PMN) com Gram frequentemente negativo é típico — o gonococo é difícil de ver e cultivar. Tratamento: ceftriaxona 1 g/dia EV/IM.",
    "commentary": "Artrite reumatoide (A): poliartrite simétrica crônica de pequenas articulações, sem febre e pústulas.\n\nArtrite microcristalina (C): gota/pseudogota com cristais no líquido; incomum aos 18 anos e sem lesões cutâneas.\n\nOsteoartrite (D): doença degenerativa, não inflamatória febril.\n\nLúpus (E): artrite não erosiva, mas sem pústulas e com líquido pouco inflamatório.",
    "reference": "CDC – STI Treatment Guidelines, 2021 (Disseminated Gonococcal Infection); SBR – Artrites infecciosas",
    "tags": [
      "artrite gonocócica",
      "gonococcemia disseminada",
      "artrite séptica",
      "tenossinovite"
    ],
    "tip": "Jovem com tenossinovite + pústulas + artrite = gonococo disseminado."
  },
  {
    "id": "iscmsp2026-14",
    "topography": "4.1",
    "topic": "Síndrome nefrótica",
    "module": "Clínica Médica",
    "text": "Mulher de 32 anos apresenta urina espumosa e anasarca. PA: 120 x 80 mmHg e os exames mostraram creatinina sérica 1,2 mg/dL e proteinúria de 24 horas de 5,4 gramas. Hemograma, glicemia e eletrólitos são normais. Ela apresenta risco aumentado de:",
    "options": [
      "Hipervolemia e hemorragia.",
      "Hipovolemia e trombose.",
      "Hipovolemia e hemorragia.",
      "Hipervolemia e trombose.",
      "Hipervolemia e hipocolesterolemia."
    ],
    "correctAnswer": 1,
    "explanation": "Síndrome nefrótica (proteinúria 5,4 g/24 h, anasarca, urina espumosa). A perda de albumina reduz a pressão oncótica: o líquido sai do intravascular para o interstício, e o volume circulante efetivo pode cair (hipovolemia relativa, sobretudo com diuréticos). Há também estado de hipercoagulabilidade (perda urinária de antitrombina III, proteínas C e S; aumento hepático de fibrinogênio e fatores), com risco de trombose venosa — inclusive trombose de veia renal, mais comum na nefropatia membranosa, causa típica em adultos.",
    "commentary": "Hemorragia (A, C): o risco é de trombose, não de sangramento.\n\nHipervolemia (A, D, E): o 'underfill' é a explicação clássica do edema nefrótico — há excesso de líquido no interstício, mas o intravascular tende à contração; a banca adotou hipovolemia.\n\nHipocolesterolemia (E): a síndrome nefrótica cursa com hipercolesterolemia (aumento da síntese hepática de lipoproteínas).",
    "reference": "KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases",
    "tags": [
      "síndrome nefrótica",
      "trombose",
      "hipercoagulabilidade",
      "nefropatia membranosa"
    ],
    "tip": "Nefrótica: hipovolemia relativa, trombose e hipercolesterolemia."
  },
  {
    "id": "iscmsp2026-15",
    "topography": "4.1",
    "topic": "Doença renal crônica",
    "module": "Clínica Médica",
    "text": "Analisando-se grande número de pacientes com doença renal crônica, é mais provável nestes casos, dentre os abaixo, o achado de",
    "options": [
      "hipofosfatemia.",
      "plaquetopenia.",
      "hipoparatireoidismo.",
      "aumento da resistência à insulina.",
      "redução do ânion gap."
    ],
    "correctAnswer": 3,
    "explanation": "A uremia induz resistência periférica à insulina (toxinas urêmicas, acidose, inflamação, deficiência de vitamina D), e ela aparece mesmo em estágios moderados da DRC. Paradoxalmente, nos estágios avançados há tendência a hipoglicemia em diabéticos porque a depuração renal da insulina cai.",
    "commentary": "Hipofosfatemia (A): na DRC o fósforo se acumula (hiperfosfatemia).\n\nPlaquetopenia (B): na uremia há disfunção plaquetária (sangramento), com contagem geralmente normal.\n\nHipoparatireoidismo (C): o típico é hiperparatireoidismo secundário.\n\nRedução do ânion-gap (E): a acidose da DRC avançada aumenta o ânion-gap.",
    "reference": "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD",
    "tags": [
      "doença renal crônica",
      "resistência à insulina",
      "uremia"
    ],
    "tip": "DRC: resistência à insulina, mas menor depuração de insulina (hipoglicemia em diabéticos)."
  },
  {
    "id": "iscmsp2026-16",
    "topography": "2.2",
    "topic": "Pericardite",
    "module": "Clínica Médica",
    "text": "Homem de 50 anos é acometido de nefropatia há 18 meses. Devido a trombose de fístula arteriovenosa em membro superior esquerdo e perda de vários cateteres de Shilley está sem hemodiálise eficiente. É admitido no pronto-socorro referindo astenia, vômitos e alguns episódios de tontura associada à hipotensão postural. Ao exame físico está descorado, PA: 85 × 70 mmHg, turgência jugular +++ e bulhas hipofonéticas. Os membros inferiores não se encontram edemaciados. O achado mais provável neste paciente será:",
    "options": [
      "Frequência cardíaca de 52 batimentos por minuto.",
      "Crepitação em metade inferior do tórax, bilateralmente.",
      "Queda da pressão sistólica de 12 mmHg durante inspiração.",
      "Onda U no eletrocardiograma.",
      "Alcalose metabólica na gasometria venosa."
    ],
    "correctAnswer": 2,
    "explanation": "Paciente em diálise inadequada com uremia, hipotensão, turgência jugular importante, bulhas abafadas e sem edema periférico: tamponamento cardíaco por derrame pericárdico urêmico (tríade de Beck). O achado esperado é pulso paradoxal — queda da PA sistólica > 10 mmHg na inspiração.",
    "commentary": "FC de 52 bpm (A): no tamponamento há taquicardia compensatória.\n\nCrepitações em bases (B): o tamponamento não causa congestão pulmonar (o enchimento de todas as câmaras está restrito).\n\nOnda U (D): sinal de hipocalemia; na uremia espera-se hipercalemia.\n\nAlcalose metabólica (E): a uremia causa acidose metabólica.",
    "reference": "ESC 2015 Guidelines for the diagnosis and management of pericardial diseases",
    "tags": [
      "tamponamento cardíaco",
      "pericardite urêmica",
      "pulso paradoxal",
      "hemodiálise"
    ],
    "tip": "Hipotensão + estase jugular + bulhas abafadas = tamponamento → pulso paradoxal."
  },
  {
    "id": "iscmsp2026-17",
    "topography": "2.2",
    "topic": "Endocardite infecciosa",
    "module": "Clínica Médica",
    "text": "Mulher de 37 anos, com doença renal crônica, realiza há 1 ano hemodiálise, 3 vezes por semana. Há 10 dias apresenta tosse e dispneia. Há também episódios de febre de 38 a 39 °C. A tomografia de tórax e mostrada abaixo. Para confirmar a principal hipótese diagnóstica é indicado:",
    "options": [
      "Teste genético de fibrose cística.",
      "Lavado broncoalveolar com cultura de escarro.",
      "Teste rápido molecular para tuberculose.",
      "Dosagem de anticorpo anticitoplasma de neutrófilo.",
      "Hemocultura e ecocardiograma."
    ],
    "correctAnswer": 4,
    "explanation": "Paciente em hemodiálise (acesso vascular, bacteremias frequentes) com febre, tosse e dispneia e TC mostrando múltiplos nódulos/cavitações periféricas: embolia pulmonar séptica, sugerindo endocardite infecciosa (frequentemente por S. aureus, em especial de válvula tricúspide). Confirma-se com hemoculturas seriadas e ecocardiograma (transtorácico/transesofágico).",
    "commentary": "Teste genético para fibrose cística (A): doença de início na infância, com bronquiectasias, não cavitações agudas em paciente dialítico.\n\nLavado com cultura de escarro (B): não confirma a fonte embólica; o diagnóstico é pelas hemoculturas e eco.\n\nTeste rápido molecular para tuberculose (C): TB é diagnóstico diferencial em dialíticos, mas febre alta aguda com nódulos cavitados múltiplos favorece embolia séptica.\n\nANCA (D): granulomatose com poliangiite causa nódulos cavitados, mas sem o contexto de bacteremia por acesso vascular.",
    "reference": "SBC – Diretriz Brasileira de Endocardite Infecciosa, 2020; ESC 2023 Guidelines for the management of endocarditis",
    "tags": [
      "embolia séptica",
      "endocardite infecciosa",
      "hemodiálise",
      "hemocultura"
    ],
    "tip": "Dialítico com febre e nódulos cavitados periféricos: embolia séptica → hemoculturas + eco.",
    "image": "/images/iscmsp2026-17.webp"
  },
  {
    "id": "iscmsp2026-18",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Homem de 65 anos, com diagnóstico de diabetes melitus há 20 anos, vem apresentando necessidade de redução das dosagens de insulina por episódios frequentes de hipoglicemia. Não mudou dieta, nem atividade física e está contente, pois acha que o diabetes pode estar em processo de cura. A explicação para este fato tem maior probabilidade de ser obtida solicitando-se o seguinte exame:",
    "options": [
      "Creatinina sérica.",
      "Hemoglobina glicada.",
      "Pesquisa de microalbuminúria.",
      "Tomografia computadorizada de pâncreas.",
      "Dosagem de cortisol."
    ],
    "correctAnswer": 0,
    "explanation": "Diabético de longa data com hipoglicemias e necessidade de reduzir a insulina, sem mudança de hábitos: a explicação mais provável é a perda de função renal (doença renal do diabetes) — o rim é responsável por parte importante da degradação da insulina (exógena) e pela gliconeogênese. A creatinina sérica (com TFG estimada) esclarece.",
    "commentary": "Hemoglobina glicada (B): mostra o controle, mas não explica a queda da necessidade de insulina.\n\nMicroalbuminúria (C): marca lesão renal precoce, mas a redução da depuração de insulina depende da queda da TFG.\n\nTC de pâncreas (D): insulinoma em diabético seria raríssimo.\n\nCortisol (E): insuficiência adrenal também causa hipoglicemia, mas é causa bem menos provável que a DRC.",
    "reference": "Sociedade Brasileira de Diabetes – Diretriz 2024: Doença renal do diabetes",
    "tags": [
      "diabetes mellitus",
      "hipoglicemia",
      "doença renal do diabetes",
      "insulina"
    ],
    "tip": "Diabético antigo com hipoglicemias e menos insulina: pense em queda da TFG."
  },
  {
    "id": "iscmsp2026-19",
    "topography": "8",
    "topic": "Síndrome de Cushing",
    "module": "Clínica Médica",
    "text": "Hipercortisolismo grave ocasiona com maior probabilidade:",
    "options": [
      "Hipercalemia e acidose metabólica.",
      "Hipocalemia e alcalose metabólica.",
      "Hipocalemia e acidose metabólica.",
      "Hipercalemia e alcalose metabólica.",
      "Hiponatremia e acidose metabólica."
    ],
    "correctAnswer": 1,
    "explanation": "No hipercortisolismo grave (sobretudo ACTH ectópico), o excesso de cortisol satura a 11β-hidroxiesteroide desidrogenase tipo 2 no rim e passa a agir no receptor mineralocorticoide: retenção de sódio, perda de potássio e de H⁺ — hipocalemia e alcalose metabólica, com hipertensão.",
    "commentary": "Hipercalemia e acidose (A): padrão da deficiência de aldosterona (Addison, hipoaldosteronismo).\n\nHipocalemia e acidose (C): sugere acidose tubular renal ou diarreia.\n\nHipercalemia e alcalose (D): combinação incomum.\n\nHiponatremia e acidose (E): padrão de insuficiência adrenal.",
    "reference": "Nieman LK et al. – Treatment of Cushing's syndrome: Endocrine Society Clinical Practice Guideline, 2015",
    "tags": [
      "síndrome de Cushing",
      "hipocalemia",
      "alcalose metabólica"
    ],
    "tip": "Cushing grave (ACTH ectópico): hipocalemia + alcalose metabólica."
  },
  {
    "id": "iscmsp2026-20",
    "topography": "6.1",
    "topic": "Artrite reumatoide",
    "module": "Clínica Médica",
    "text": "Nos quadros de artrite reumatoide em geral as articulações poupadas são:",
    "options": [
      "Articulação C1-C2.",
      "Interfalângicas proximais.",
      "Temporomandibulares.",
      "Interfalângicas distais.",
      "Esternoclavicular."
    ],
    "correctAnswer": 3,
    "explanation": "A artrite reumatoide acomete as articulações sinoviais periféricas de forma simétrica: metacarpofalângicas, interfalângicas proximais, punhos, metatarsofalângicas. Tipicamente poupa as interfalângicas distais (acometidas na osteoartrite e na artrite psoriásica) e a coluna toracolombar.",
    "commentary": "C1-C2 (A): a subluxação atlantoaxial é complicação clássica da AR.\n\nInterfalângicas proximais (B): são das mais acometidas.\n\nTemporomandibulares (C) e esternoclaviculares (E): podem ser acometidas na AR.",
    "reference": "Sociedade Brasileira de Reumatologia – Diretrizes para o tratamento da artrite reumatoide, 2017; ACR/EULAR 2010 Classification Criteria",
    "tags": [
      "artrite reumatoide",
      "interfalângicas distais",
      "reumatologia"
    ],
    "tip": "AR poupa IFD; IFD lembra osteoartrite e psoríase."
  },
  {
    "id": "iscmsp2026-21",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Homem de 62 anos, previamente saudável, sofreu um acidente de trabalho em uma laje e caiu sobre um vergalhão, que transfixou a região cervical. Hemodinamicamente estável, apresenta barra metálica atravessando a região cervical direita, com ponto de entrada na zona II e saída na zona III retroauricular, sem sangramento ativo ou hematoma. Angiotomografia cervical abaixo. A conduta mais adequada, dentre as abaixo é:",
    "options": [
      "Remover imediatamente o corpo estranho na sala de emergência.",
      "Embolização arterial imediata.",
      "Encaminhar o paciente ao centro cirúrgico, mantendo o corpo estranho fixo até sua retirada.",
      "Drenagem de tórax imediatamente.",
      "Realizar traqueostomia de emergência."
    ],
    "correctAnswer": 2,
    "explanation": "Trauma cervical penetrante por objeto empalado transfixando zonas II e III, paciente estável, sem sangramento ativo ou hematoma. Objetos empalados nunca devem ser retirados na sala de emergência: podem estar tamponando lesões vasculares. A angiotomografia mostra a relação do vergalhão com os vasos; a retirada deve ser feita no centro cirúrgico, com controle vascular proximal e distal, mantendo o corpo estranho fixo até lá.",
    "commentary": "Remover na sala de emergência (A): risco de hemorragia maciça incontrolável.\n\nEmbolização imediata (B): só se houver lesão vascular identificada em território de difícil acesso (zona III) e com indicação; não é a conduta inicial.\n\nDrenagem torácica (D): sem pneumotórax/hemotórax.\n\nTraqueostomia de emergência (E): via aérea não comprometida no momento.",
    "reference": "American College of Surgeons – ATLS, 10ª ed.; Western Trauma Association – Evaluation and management of penetrating neck injuries, 2013",
    "tags": [
      "trauma cervical penetrante",
      "objeto empalado",
      "zonas do pescoço"
    ],
    "tip": "Objeto empalado: não retirar; levar ao centro cirúrgico fixado.",
    "image": "/images/iscmsp2026-21.webp"
  },
  {
    "id": "iscmsp2026-22",
    "topography": "3.1",
    "topic": "Câncer colorretal",
    "module": "Cirurgia",
    "text": "Paciente masculino, 32 anos, portador de Polipose Adenomatosa Familiar (PAF), com história familiar positiva e colectomia prévia, apresenta quadro de icterícia colestática, hipocolia e colúria. A colangiografia endoscópica com biópsia revelou adenoma tubuloviloso da papila duodenal maior, com displasia de baixo grau. Foi submetido à drenagem biliar, evoluindo com pancreatite aguda grave. A conduta mais adequada a médio prazo para este paciente, dentre as abaixo, é:",
    "options": [
      "Imunoterapia.",
      "Pancreatoduodenectomia (cirurgia de Whipple).",
      "Seguimento endoscópico rigoroso.",
      "Radioterapia.",
      "Embolização arterial."
    ],
    "correctAnswer": 2,
    "explanation": "Pacientes com polipose adenomatosa familiar, após a colectomia, têm alto risco de adenomas e câncer duodenal/periampular — hoje a principal causa de morte nesses pacientes. A conduta padrão para adenoma ampular com displasia de baixo grau é ressecção endoscópica (papilectomia) quando possível e seguimento endoscópico rigoroso com duodenoscópio (estadiamento de Spigelman). Cirurgia (Whipple ou duodenectomia preservadora do pâncreas) fica para Spigelman IV, displasia de alto grau ou carcinoma.",
    "commentary": "Imunoterapia (A) e radioterapia (D): sem papel em lesão pré-maligna.\n\nPancreatoduodenectomia (B): reservada a doença avançada (Spigelman IV), displasia de alto grau ou câncer; após pancreatite grave, operar seria de alto risco.\n\nEmbolização (E): sem indicação.",
    "reference": "NCCN Guidelines – Genetic/Familial High-Risk Assessment: Colorectal, 2024; Spigelman AD et al. – Upper gastrointestinal cancer in FAP, 1989",
    "tags": [
      "polipose adenomatosa familiar",
      "adenoma ampular",
      "vigilância endoscópica"
    ],
    "tip": "PAF após colectomia: vigiar duodeno/papila (Spigelman)."
  },
  {
    "id": "iscmsp2026-23",
    "topography": "16",
    "topic": "Obstrução intestinal",
    "module": "Cirurgia",
    "text": "Paciente feminina, 73 anos, com antecedente de colelitíase, refere no pronto-socorro dor abdominal intensa em flanco inferior esquerdo, vômitos e inapetência há 4 dias. Seguem imagens da tomografia abdominal. O diagnóstico é:",
    "options": [
      "ĺleo biliar.",
      "Obstrução intestinal por neoplasia de cólon direito.",
      "Apendicite complicada com abscesso pericecal.",
      "Neoplasia de apêndice.",
      "Doença de Crohn com estenose ileocecal."
    ],
    "correctAnswer": 0,
    "explanation": "Idosa com colelitíase e quadro obstrutivo: a TC mostra aerobilia/fístula colecistoduodenal (gás na vesícula/vias biliares, círculos superiores) e cálculo de densidade cálcica impactado em alça de delgado distal (círculos inferiores), com distensão a montante — tríade de Rigler do íleo biliar (pneumobilia, obstrução de delgado e cálculo ectópico). Tratamento: enterolitotomia, com abordagem da fístula em casos selecionados.",
    "commentary": "Neoplasia de cólon direito (B), apendicite com abscesso (C), neoplasia de apêndice (D) e Crohn com estenose (E): nenhum explica pneumobilia associada a cálculo radiopaco intraluminal em idosa com colelitíase.",
    "reference": "Nuño-Guzmán CM et al. – Gallstone ileus: clinical presentation, diagnostic and treatment approach. World J Gastrointest Surg 2016",
    "tags": [
      "íleo biliar",
      "obstrução intestinal",
      "tríade de Rigler",
      "colelitíase"
    ],
    "tip": "Idosa + colelitíase + obstrução + pneumobilia = íleo biliar (Rigler).",
    "image": "/images/iscmsp2026-23.webp"
  },
  {
    "id": "iscmsp2026-24",
    "topography": "16",
    "topic": "Hérnias",
    "module": "Cirurgia",
    "text": "Paciente feminina, 51 anos, com obesidade mórbida (148 kg, IMC > 50 kg/m²), foi submetida previamente à cirurgia de Hartmann após quadro de diverticulite complicada. Evoluiu com hérnia paracolostômica volumosa. Com o objetivo de viabilizar futura reconstrução do trânsito intestinal, foi submetida a gastrectomia vertical (sleeve), apresentando perda ponderal significativa, com peso atual de 98 kg. Sua tomografia de controle mostrou colostomia em fossa ilíaca direita e hérnia paracolostômica contendo alças delgadas, cólon e parte do estômago, com dimensões de 9,5 × 9,7 cm e volume estimado de 4.250 cc. O volume da cavidade abdominal é de cerca de 8.200 cc. Com base nos dados apresentados, a melhor estratégia para correção da hérnia e reconstrução do trânsito intestinal neste cenário é:",
    "options": [
      "Reconstrução do trânsito e fechamento primário herniário.",
      "Correção simultânea da hérnia e reconstrução do trânsito intestinal, com uso de pneumoperitônio progressivo pré-operatório, visando redução da perda do domínio abdominal.",
      "Correção em dois tempos, com abordagem inicial da hérnia utilizando tela sintética intraperitoneal e reconstrução do trânsito em segundo tempo cirúrgico.",
      "reconstrução isolada do trânsito intestinal, com manutenção da hérnia.",
      "Correção em dois tempos, com abordagem inicial da hérnia sem utilização de tela sintética e reconstrução do trânsito em segundo tempo cirúrgico."
    ],
    "correctAnswer": 1,
    "explanation": "Hérnia paracolostômica volumosa com perda de domínio (volume da hérnia de 4.250 cc para cavidade de 8.200 cc — relação > 20–25%). Para reintroduzir o conteúdo sem síndrome compartimental, prepara-se a parede com pneumoperitônio progressivo pré-operatório (e/ou toxina botulínica), permitindo, no mesmo tempo, a reconstrução do trânsito (fechando a colostomia, que é a causa da hérnia) e a herniorrafia.",
    "commentary": "Reconstrução com fechamento primário (A): sem preparo, a perda de domínio impede o fechamento seguro (síndrome compartimental, recidiva).\n\nDois tempos com tela intraperitoneal (C) ou sem tela (E): corrigir a hérnia mantendo a colostomia é redundante, já que a reconstrução elimina o estoma; tela sem preparo não resolve a perda de domínio.\n\nSó reconstrução mantendo a hérnia (D): deixaria um grande defeito com alto risco.",
    "reference": "Sociedade Brasileira de Hérnia e Parede Abdominal; European Hernia Society – Guidelines on prevention and treatment of parastomal hernias, 2018",
    "tags": [
      "hérnia paracolostômica",
      "perda de domínio",
      "pneumoperitônio progressivo",
      "reconstrução do trânsito"
    ],
    "tip": "Perda de domínio: pneumoperitônio progressivo (e/ou toxina botulínica) antes de operar."
  },
  {
    "id": "iscmsp2026-25",
    "topography": "16",
    "module": "Cirurgia",
    "text": "Paciente assintomático com massa retroperitoneal de aspecto heterogêneo, contendo componente gorduroso, sem sinais de infiltração. A conduta mais adequada a ser adotada inicialmente é:",
    "options": [
      "Biópsia por agulha.",
      "Seguimento radiológico intenso.",
      "Quimioterapia empírica.",
      "Transplante renal.",
      "Antibioticoterapia."
    ],
    "correctAnswer": 0,
    "explanation": "Massa retroperitoneal heterogênea com componente gorduroso em adulto: a principal hipótese é lipossarcoma (sarcoma retroperitoneal mais comum). Diante de massa retroperitoneal sem diagnóstico, a biópsia percutânea por agulha grossa (core), guiada por TC, é recomendada antes do tratamento — define histologia e grau e orienta neoadjuvância e extensão da cirurgia, com baixo risco de disseminação no trajeto.",
    "commentary": "Seguimento radiológico (B): massa sólida heterogênea com gordura não deve ser apenas observada.\n\nQuimioterapia empírica (C): nunca sem diagnóstico histológico.\n\nTransplante renal (D) e antibioticoterapia (E): sem relação com o quadro.",
    "reference": "Trans-Atlantic Retroperitoneal Sarcoma Working Group (TARPSWG) – Management of primary retroperitoneal sarcoma, 2015",
    "tags": [
      "sarcoma retroperitoneal",
      "lipossarcoma",
      "biópsia por agulha"
    ],
    "tip": "Massa retroperitoneal com gordura: pense em lipossarcoma e faça biópsia com agulha grossa."
  },
  {
    "id": "iscmsp2026-26",
    "topography": "16",
    "topic": "Abdome agudo",
    "module": "Cirurgia",
    "text": "Mulher de 69 anos, transplantada renal há 7 anos, em uso de imunossupressores (ciclosporina, micofenolato de mofetila e prednisona), procura pronto-socorro com dor abdominal de forte intensidade iniciada há 1 dia, localizada inicialmente em flanco e fossa ilíaca esquerda, associada a náuseas, vômitos e diarreia. Ao exame, apresenta-se em regular estado geral, com abdome distendido, doloroso difusamente e ruídos hidroaéreos abolidos. Evolui com instabilidade hemodinâmica. A tomografia computadorizada evidenciou espessamento circunferencial subestenosante em íleo distal, densificação da gordura adjacente, distensão de alças a montante e liquido livre abdominal, sem coleções organizadas. A principal hipótese diagnóstica, dentre as abaixo, é:",
    "options": [
      "Doença de Crohn.",
      "Isquemia mesentérica não oclusiva.",
      "Linfoma intestinal.",
      "Enterocolite neutropênica.",
      "Gastroenterite viral."
    ],
    "correctAnswer": 3,
    "explanation": "O gabarito considerou enterocolite neutropênica: inflamação transmural do íleo distal/ceco em imunossuprimido, com dor abdominal, diarreia, distensão, espessamento parietal na TC e evolução rápida para instabilidade. A imunossupressão com micofenolato pode causar leucopenia, mas o enunciado não informa neutropenia — critério fundamental do diagnóstico.",
    "commentary": "Doença de Crohn (A): primeira manifestação tão fulminante aos 69 anos é improvável.\n\nIsquemia mesentérica não oclusiva (B): ocorre em estados de baixo débito/vasopressores; o espessamento segmentar inflamatório favorece outra causa.\n\nLinfoma intestinal/PTLD (C): curso mais subagudo, com massa.\n\nGastroenterite viral (E): não causa espessamento estenosante e choque.",
    "reference": "Rodrigues FG et al. – Neutropenic enterocolitis. World J Gastroenterol 2017",
    "tags": [
      "enterocolite neutropênica",
      "transplante renal",
      "imunossupressão",
      "abdome agudo"
    ],
    "tip": "Imunossuprimido + espessamento ileocecal + choque: lembrar enterocolite neutropênica (e infecções oportunistas como TB).",
    "alert": "Gabarito discutível: o enunciado não informa neutropenia, e a questão seguinte, com o mesmo caso, revela tuberculose intestinal no anatomopatológico. Mantida a resposta do gabarito (D).",
    "image": "/images/iscmsp2026-26.webp"
  },
  {
    "id": "iscmsp2026-27",
    "topography": "16",
    "topic": "Abdome agudo",
    "module": "Cirurgia",
    "text": "Mulher de 69 anos, transplantada renal há 7 anos, em uso de imunossupressores (ciclosporina, micofenolato de mofetila e prednisona), procura pronto-socorro com dor abdominal de forte intensidade iniciada há 1 dia, localizada inicialmente em flanco e fossa ilíaca esquerda, associada a náuseas, vômitos e diarreia. Ao exame, apresenta-se em regular estado geral, com abdome distendido, doloroso difusamente e ruídos hidroaéreos abolidos. Evolui com instabilidade hemodinâmica. A tomografia computadorizada evidenciou espessamento circunferencial subestenosante em íleo distal, densificação da gordura adjacente, distensão de alças a montante e liquido livre abdominal, sem coleções organizadas. A paciente evoluiu com instabilidade hemodinâmica, sendo submetida a laparotomia exploradora, que revelou segmento de íleo isquêmico e estenosado (30 cm), sem perfuração. Foi realizada enterectomia com ileostomia. O anatomopatológico da peça cirúrgica demonstrou granulomas epitelioides com necrose caseosa e células gigantes multinucleadas. O diagnóstico mais provável com base nesses achados clínico-histopatológicos, dentre os abaixo, é:",
    "options": [
      "Doença de Crohn.",
      "Actinomicose intestinal.",
      "Tuberculose intestinal.",
      "Linfoma intestinal.",
      "Infecção fúngica invasiva (histoplasmose)."
    ],
    "correctAnswer": 2,
    "explanation": "Granulomas epitelioides com necrose caseosa e células gigantes multinucleadas no íleo de paciente imunossuprimida (transplantada renal) = tuberculose intestinal. A região ileocecal é a mais acometida (estase, abundância de tecido linfoide). Deve-se confirmar com pesquisa de BAAR, cultura e TRM-TB na peça, iniciar RIPE e ajustar imunossupressores (a rifampicina reduz níveis de ciclosporina).",
    "commentary": "Doença de Crohn (A): granulomas não caseosos, pequenos e esparsos; não há necrose caseosa.\n\nActinomicose (B): grânulos de enxofre e abscessos com fístulas, sem granuloma caseoso.\n\nLinfoma (D): proliferação linfoide monoclonal, sem granulomas.\n\nHistoplasmose (E): pode formar granulomas, mas o enunciado clássico de 'necrose caseosa' aponta para TB; fungos seriam vistos com colorações (Grocott/PAS).",
    "reference": "Ministério da Saúde – Manual de Recomendações para o Controle da Tuberculose no Brasil, 2ª ed. (2019)",
    "tags": [
      "tuberculose intestinal",
      "granuloma caseoso",
      "transplante renal",
      "imunossupressão"
    ],
    "tip": "Granuloma com necrose caseosa = tuberculose.",
    "image": "/images/iscmsp2026-26.webp"
  },
  {
    "id": "iscmsp2026-28",
    "topography": "16",
    "topic": "Obstrução intestinal",
    "module": "Cirurgia",
    "text": "Paciente feminina, 79 anos, com comorbidades (diabetes, fibrilação atrial e hipertensão arterial) e constipação crônica, evoluiu com suboclusão intestinal refratária ao tratamento clínico. Tomografia evidenciou impactação fecal, dilatação do sigmoide e espessamento parietal, sem sinais de perfuração ou abscesso. Após 5 dias, persistência do quadro foi confirmada. Com relação à indicação de cirurgia, nesse caso, é correto afirmar:",
    "options": [
      "A cirurgia está contraindicada devido à ausência de sinais infecciosos.",
      "O tratamento cirúrgico deve ser reservado apenas para casos complicados por perfuração.",
      "Deve-se realizar videolaparoscopia diagnóstica.",
      "A persistência da impactação fecal e a falha do tratamento clínico indicam a necessidade de intervenção cirúrgica.",
      "Deve-se manter tratamento não operatório."
    ],
    "correctAnswer": 3,
    "explanation": "Idosa com fecaloma causando suboclusão refratária, com dilatação e espessamento do sigmoide (sofrimento parietal — risco de colite estercoral e perfuração) e falha do tratamento clínico por 5 dias. A persistência da impactação apesar do manejo conservador (enemas, desimpactação manual/endoscópica) indica intervenção cirúrgica antes que ocorra perfuração.",
    "commentary": "Contraindicação pela ausência de sinais infecciosos (A) e só em perfuração (B): esperar perfuração aumenta muito a mortalidade da colite estercoral.\n\nVideolaparoscopia diagnóstica (C): o diagnóstico já está estabelecido pela TC.\n\nManter tratamento não operatório (E): já falhou.",
    "reference": "Chakravartty S et al. – Stercoral perforation and colitis: review. Colorectal Dis 2013",
    "tags": [
      "fecaloma",
      "colite estercoral",
      "obstrução intestinal",
      "idoso"
    ],
    "tip": "Fecaloma refratário com espessamento do cólon: operar antes de perfurar."
  },
  {
    "id": "iscmsp2026-29",
    "topography": "2.1",
    "topic": "Câncer de pulmão",
    "module": "Cirurgia",
    "text": "Homem de 63 anos, tabagista, com queixa de dispneia e tosse seca há 15 dias, sem perda ponderal. Apresentava-se em bom estado geral e exame físico sem alterações significativas. A tomografia de tórax demonstrou massa pulmonar central no lobo superior direito (imagens abaixo). Biópsia revelou tumor neuroendocrino bem diferenciado (carcinoide típico). Com base no quadro e nas imagens, a conduta terapêutica mais adequada, dentre as abaixo, é:",
    "options": [
      "Radioterapia torácica.",
      "Quimioterapia adjuvante com cisplatina e etoposídeo.",
      "Imunoterapia anti-PD-L1 como tratamento de primeira linha.",
      "Terapia com análogos de somatostatina.",
      "Ressecção cirúrgica com preservação pulmonar sempre que possível e linfadenectomia hiliar/mediastinal."
    ],
    "correctAnswer": 4,
    "explanation": "Tumor carcinoide típico (neuroendócrino bem diferenciado de baixo grau) central em lobo superior direito, em paciente com boa condição clínica. O tratamento é cirúrgico, com ressecção anatômica e preservação de parênquima sempre que possível (lobectomia, broncoplastia/sleeve em tumores centrais) e linfadenectomia hilar e mediastinal. Quimio e radioterapia têm pouco papel na doença localizada.",
    "commentary": "Radioterapia torácica (A): reservada a pacientes sem condição cirúrgica.\n\nCisplatina + etoposídeo (B): esquema do carcinoma de pequenas células; carcinoides típicos respondem mal à quimioterapia.\n\nImunoterapia anti-PD-L1 (C): sem papel em carcinoide localizado.\n\nAnálogos de somatostatina (D): usados em doença metastática/irressecável ou síndrome carcinoide.",
    "reference": "NCCN Guidelines – Neuroendocrine and Adrenal Tumors, 2024; ENETS consensus for lung neuroendocrine tumors, 2015",
    "tags": [
      "tumor carcinoide",
      "neoplasia neuroendócrina",
      "cirurgia torácica",
      "câncer de pulmão"
    ],
    "tip": "Carcinoide típico localizado: ressecção com preservação de parênquima + linfadenectomia.",
    "image": "/images/iscmsp2026-29.webp"
  },
  {
    "id": "iscmsp2026-30",
    "topography": "5.2",
    "topic": "Gravidez ectópica",
    "module": "Ginecologia e Obstetrícia",
    "text": "Paciente feminina, 31 anos, previamente hígida, procurou o pronto-socorro com dor abdominal e pélvica há 6 horas. Negava atraso menstrual. Ao exame físico, encontrava-se em regular estado geral, hidratada, porém descorada (2+/4+), com dor abdominal difusa, predominando no hipogástrio. Exames laboratoriais revelaram anemia (Hb: 9,1 g/dL). O exame laboratorial que deve ser realizado antes da tomografia é:",
    "options": [
      "VHS (Velocidade de Hemossedimentação).",
      "Gasometria arterial.",
      "Teste de Coombs direto.",
      "Beta-HCG sérico.",
      "Procalcitonina."
    ],
    "correctAnswer": 3,
    "explanation": "Mulher em idade fértil com dor abdominopélvica aguda e anemia: antes de qualquer exame com radiação ionizante (tomografia), é obrigatório dosar β-hCG. Além de proteger um possível embrião, afasta ou confirma gravidez ectópica rota — causa importante de dor pélvica com anemia, mesmo sem atraso menstrual referido.",
    "commentary": "VHS (A), gasometria arterial (B), Coombs (C) e procalcitonina (E): podem ter utilidade em contextos específicos, mas não substituem nem precedem o β-hCG antes da TC numa mulher em idade reprodutiva.",
    "reference": "ACR Appropriateness Criteria – Acute Pelvic Pain in the Reproductive Age Group, 2018; FEBRASGO – Protocolo: Gravidez ectópica",
    "tags": [
      "dor pélvica aguda",
      "beta-hCG",
      "gravidez ectópica",
      "radiação na gestação"
    ],
    "tip": "Mulher em idade fértil com dor abdominal: β-hCG antes da tomografia."
  },
  {
    "id": "iscmsp2026-31",
    "topography": "14",
    "topic": "Choque",
    "module": "Clínica Médica",
    "text": "Paciente idoso é admitido na sala de trauma após queda da própria altura, segundo relato informado, trazido pelo serviço de resgate imobilizado com colar cervical e prancha longa. Está entubado, com Glasgow 3, pupilas isocóricas e fotorreagentes, hipotenso e com bradicardia. SatO2: 95%. Apresenta movimentação em todos os quatro membros e não há estigmas externos de trauma. O próximo passo mais adequado na investigação diagnóstica inicial é:",
    "options": [
      "Toracocentese bilateral.",
      "Aplicação do protocolo RUSH (ultrassonografia point of care) para avaliar causas de choque.",
      "Tomografia computadorizada de corpo inteiro.",
      "Radiografias simples de coluna cervical, tórax e pelve.",
      "Avaliação neurológica com ressonância magnética de coluna cervical."
    ],
    "correctAnswer": 1,
    "explanation": "Idoso intubado após queda, hipotenso, sem estigmas de trauma, movendo os quatro membros (afasta choque neurogênico por lesão medular): a causa do choque não está clara — pode ser clínica (síncope cardíaca, sepse, IAM, TEP, tamponamento) e não traumática. O próximo passo na sala é o protocolo RUSH (ultrassom à beira do leito: bomba, tanque, tubos), rápido, sem transporte, que identifica tamponamento, disfunção ventricular, hipovolemia, pneumotórax, líquido livre e aneurisma/dissecção.",
    "commentary": "Toracocentese bilateral (A): procedimento invasivo sem indicação definida.\n\nTC de corpo inteiro (C): transportar paciente hipotenso não esclarecido é arriscado; primeiro estabilizar e investigar à beira do leito.\n\nRadiografias de coluna, tórax e pelve (D): úteis no trauma, mas não esclarecem a causa do choque tão bem quanto o POCUS.\n\nRM de coluna (E): o paciente move os membros e está instável; inadequada.",
    "reference": "Perera P et al. – The RUSH exam: Rapid Ultrasound in SHock. Emerg Med Clin North Am 2010; ATLS 10ª ed.",
    "tags": [
      "choque",
      "POCUS",
      "protocolo RUSH",
      "trauma no idoso"
    ],
    "tip": "Choque sem causa clara: RUSH à beira do leito."
  },
  {
    "id": "iscmsp2026-32",
    "topography": "14",
    "topic": "Trauma",
    "module": "Cirurgia",
    "text": "Paciente masculino, 38 anos, com histórico de uso abusivo de álcool e cocaína, foi vítima de colisão de moto versus automóvel, sendo ejetado da motocicleta a cerca de 30 m a alta velocidade. Score de Glasgow 3, sangramento oral intenso, fratura exposta de fêmur direito distal com ferimento descolante e sangramento intenso no membro, múltiplas fraturas craniofaciais, além de sinais de choque hipovolêmico. Além das medidas de proteção da coluna para o transporte, das condutas iniciais abaixo, a mais apropriada no atendimento pré-hospitalar desse paciente é:",
    "options": [
      "Máscara laríngea + acesso intraósseo.",
      "Transfusão de plasma, hemácias e plaquetas.",
      "Infusão agressiva de cristaloide para estabilização volêmica.",
      "Imobilizar perna; máscara de oxigênio de alto fluxo.",
      "Torniquete + intubação orotraqueal + transporte rápido."
    ],
    "correctAnswer": 4,
    "explanation": "No pré-hospitalar do politraumatizado com hemorragia exsanguinante de membro, o primeiro passo é o controle da hemorragia externa (protocolo XABCDE): torniquete. Com Glasgow 3, sangramento oral intenso e fraturas faciais, a via aérea definitiva (intubação orotraqueal) é necessária. Em seguida, transporte rápido ao centro de trauma ('scoop and run').",
    "commentary": "Máscara laríngea e acesso intraósseo (A): dispositivo supraglótico não protege a via aérea em sangramento oral intenso e trauma facial.\n\nTransfusão de hemocomponentes (B): raramente disponível no pré-hospitalar no Brasil e não vem antes de controlar o sangramento.\n\nCristaloide agressivo (C): piora a coagulopatia e o sangramento; usa-se hipotensão permissiva.\n\nImobilizar perna e O₂ por máscara (D): não controla a hemorragia nem protege a via aérea.",
    "reference": "NAEMT – PHTLS, 9ª ed.; American College of Surgeons – ATLS, 10ª ed.",
    "tags": [
      "atendimento pré-hospitalar",
      "torniquete",
      "XABCDE",
      "via aérea definitiva"
    ],
    "tip": "Pré-hospitalar: X (hemorragia exsanguinante) vem antes do A — torniquete."
  },
  {
    "id": "iscmsp2026-33",
    "topography": "16",
    "module": "Cirurgia",
    "text": "Paciente feminina, 68 anos, com obesidade grau III, diabetes mellitus tipo 2, hipertensão arterial sistêmica, doença renal crônica em diálise e fibrilação atrial, apresenta quadro de febre persistente, dor abdominal difusa e leucocitose há 10 dias. A tomografia computadorizada está apresentada abaixo. Foi iniciado tratamento com antibióticos de largo espectro. Com base no quadro clínico, exames de imagem e antecedentes da paciente, a etiologia mais provável do abscesso esplênico e o tratamento mais indicado:",
    "options": [
      "Cisto esplênico infectado – drenagem percutânea.",
      "Embolia séptica – esplenectomia.",
      "divericulite – observação clinica.",
      "Isquemia esplênica – suporte clínico.",
      "Pancreatite aguda – drenagem cirúrgica do pâncreas."
    ],
    "correctAnswer": 1,
    "explanation": "A TC mostra coleção esplênica (asterisco) compatível com abscesso, em paciente com fibrilação atrial, diálise (bacteremias) e febre persistente. A causa mais comum de abscesso esplênico é a disseminação hematogênica — embolia séptica, sobretudo por endocardite. O tratamento clássico do abscesso grande/multiloculado em paciente grave é esplenectomia associada ao antibiótico (drenagem percutânea é alternativa em abscessos uniloculados ou alto risco cirúrgico).",
    "commentary": "Cisto infectado com drenagem (A): o contexto aponta para origem embólica.\n\nDiverticulite com observação (C): a lesão está no baço; abscesso com febre há 10 dias não pode só ser observado.\n\nIsquemia esplênica com suporte (D): o infarto esplênico ocorre na FA, mas a febre persistente e a leucocitose indicam infecção (abscesso).\n\nPancreatite com drenagem do pâncreas (E): não há sinais de pancreatite.",
    "reference": "Lee MC, Lee CM – Splenic abscess: an uncommon entity with potentially life-threatening evolution. Can J Infect Dis Med Microbiol 2018",
    "tags": [
      "abscesso esplênico",
      "embolia séptica",
      "endocardite infecciosa",
      "esplenectomia"
    ],
    "tip": "Abscesso esplênico: principal causa é embolia séptica (endocardite).",
    "image": "/images/iscmsp2026-33.webp"
  },
  {
    "id": "iscmsp2026-34",
    "topography": "16",
    "topic": "Perfuração de víscera oca",
    "module": "Cirurgia",
    "text": "Paciente feminina, 51 anos, previamente saudável, exceto por hipertensão controlada, procura o pronto-socorro com dor epigástrica de longa data, recentemente agravada. A paciente está hemodinamicamente estável, sem sinais claros de peritonite difusa. Tomografia de abdome abaixo. Das condutas abaixo, a que representa a medida inicial mais apropriada no tratamento inicial desta paciente é:",
    "options": [
      "Endoscopia de urgência.",
      "Colonoscopia urgente.",
      "Videolaparoscopia.",
      "Corticoterapia.",
      "Paracentese diagnóstica."
    ],
    "correctAnswer": 2,
    "explanation": "Dor epigástrica crônica recentemente agravada e TC com pneumoperitônio (setas: ar livre sob a parede anterior) e líquido: úlcera péptica perfurada. Mesmo sem peritonite difusa e com estabilidade, a perfuração com pneumoperitônio e líquido livre é tratada cirurgicamente; a videolaparoscopia permite confirmar, lavar a cavidade e fazer a rafia com omentoplastia (patch de Graham).",
    "commentary": "Endoscopia de urgência (A): contraindicada na suspeita de perfuração (insuflação).\n\nColonoscopia (B): sem indicação; o quadro é gastroduodenal.\n\nCorticoterapia (D): sem papel e potencialmente danosa.\n\nParacentese diagnóstica (E): não muda a conduta diante de pneumoperitônio na TC.",
    "reference": "Tarasconi A et al. – Perforated and bleeding peptic ulcer: WSES guidelines, 2020",
    "tags": [
      "úlcera péptica perfurada",
      "pneumoperitônio",
      "videolaparoscopia"
    ],
    "tip": "Úlcera perfurada estável: videolaparoscopia com rafia + omentoplastia.",
    "image": "/images/iscmsp2026-34.webp"
  },
  {
    "id": "iscmsp2026-35",
    "topography": "16",
    "module": "Cirurgia",
    "text": "Paciente feminina, 36 anos, previamente hígida, apresenta dor abdominal difusa há 48 horas, associada a náusea, sem võmitos ou febre. Ao exame físico, geral não há sinais de sepse e apresenta dor à palpação no quadrante superior direito, sem sinais de irritação peritoneal. A tomografia de abdome (imagem abaixo) revela imagem hiperdensa linear compatível com corpo estranho na extremidade distal da porção ascendente do duodeno. A paciente nega ingestão intencional de objetos. A conduta mais apropriada, dentre as abaixo, neste caso é:",
    "options": [
      "Observação clínica.",
      "Endoscopia urgente.",
      "Laparotomia.",
      "Laxante.",
      "Carvão ativado"
    ],
    "correctAnswer": 1,
    "explanation": "TC com imagem hiperdensa linear (corpo estranho, p. ex. espinha de peixe ou palito) no duodeno, em paciente estável, sem peritonite nem sepse. Objetos pontiagudos/alongados ao alcance do endoscópio devem ser retirados por endoscopia de urgência (até 24 h), pelo alto risco de perfuração (até 35%) se deixados progredir.",
    "commentary": "Observação (A): aceitável para objetos rombos e pequenos; pontiagudos devem ser retirados.\n\nLaparotomia (C): reservada a perfuração com peritonite, abscesso ou falha da endoscopia.\n\nLaxante (D): pode precipitar a perfuração ao acelerar o trânsito.\n\nCarvão ativado (E): usado em intoxicações, sem papel aqui.",
    "reference": "Birk M et al. – Removal of foreign bodies in the upper GI tract in adults: ESGE Clinical Guideline, 2016; ASGE guideline, 2011",
    "tags": [
      "corpo estranho",
      "endoscopia digestiva alta",
      "perfuração intestinal"
    ],
    "tip": "Corpo estranho pontiagudo alcançável: endoscopia em até 24 h.",
    "image": "/images/iscmsp2026-35.webp"
  },
  {
    "id": "iscmsp2026-36",
    "topography": "16",
    "topic": "Feridas",
    "module": "Cirurgia",
    "text": "Paciente masculino, 65 anos, com obesidade grau III, apresenta dor anal intensa há 12 dias com secreção purulenta e odor fétido. Ao exame, lesões perianais ulceradas com secreção, leucócitos: 22.000/mm³, creatinina: 3, sódio: 128, potássio: 5,8. A tomografia apresenta alteração ressaltada abaixo: Com base no quadro clínico e imagem, das abaixo, a melhor conduta inicial, além da antibioticoterapia, é:",
    "options": [
      "Desbridamento extenso.",
      "Corticoterapia.",
      "Hartmann.",
      "Exenteração.",
      "Câmara hiperbárica."
    ],
    "correctAnswer": 0,
    "explanation": "Obeso, com dor anal há 12 dias, secreção purulenta fétida, lesões perianais ulceradas, leucocitose de 22.000, lesão renal (creatinina 3), hiponatremia e hipercalemia, com TC mostrando densificação/gás em partes moles do períneo: gangrena de Fournier (fasceíte necrosante perineal). Além de antibiótico de amplo espectro e ressuscitação, o tratamento essencial é o desbridamento cirúrgico extenso e precoce de todo tecido necrótico, com reabordagens programadas.",
    "commentary": "Corticoterapia (B): sem papel; piora a infecção.\n\nHartmann (C): a colostomia de derivação pode ser necessária depois para controle da contaminação fecal, mas não substitui o desbridamento.\n\nExenteração (D): procedimento oncológico, desproporcional e sem indicação.\n\nCâmara hiperbárica (E): adjuvante de benefício incerto, nunca no lugar do desbridamento.",
    "reference": "Sociedade Brasileira de Urologia; Sartelli M et al. – WSES/SIS-E consensus on necrotizing soft-tissue infections, 2018",
    "tags": [
      "gangrena de Fournier",
      "fasceíte necrosante",
      "desbridamento",
      "infecção perineal"
    ],
    "tip": "Fournier: antibiótico + desbridamento agressivo imediato.",
    "image": "/images/iscmsp2026-36.webp"
  },
  {
    "id": "iscmsp2026-37",
    "topography": "16",
    "module": "Cirurgia",
    "text": "Paciente masculino, 45 anos, com IMC: 38 kg/m², previamente hígido, foi submetido a colecistectomia videolaparoscópica por colelitíase sintomática. O insuflador de gás carbônico aponta pressão de 14 mmHg e fluxo de 20 L/min. Sobre tais parâmetros é correto afirmar:",
    "options": [
      "Pressão está baixa.",
      "Fluxo alto; risco de barotrauma.",
      "Parâmetros adequados para o caso.",
      "Pressão de 14 mmHg é contraindicada.",
      "Vazão de 20 L/min é excessiva e causa acidose."
    ],
    "correctAnswer": 2,
    "explanation": "Na colecistectomia videolaparoscópica em adulto, o pneumoperitônio com CO₂ costuma ser mantido entre 12 e 15 mmHg. Um fluxo de insuflação alto (até 20–40 L/min nos insufladores modernos) é usado para manter o pneumoperitônio estável diante de vazamentos e aspiração; o que limita o risco é a pressão, controlada pelo aparelho. Portanto, 14 mmHg e 20 L/min são parâmetros adequados, inclusive em obeso.",
    "commentary": "Pressão baixa (A) e pressão contraindicada (D): 14 mmHg está dentro da faixa usual (12–15 mmHg).\n\nFluxo alto com barotrauma (B) e vazão excessiva causando acidose (E): o fluxo não determina a pressão intra-abdominal; a hipercapnia/acidose depende da absorção de CO₂ (tempo e pressão), compensada pela ventilação.",
    "reference": "European Association for Endoscopic Surgery (EAES) – Clinical practice guideline on the pneumoperitoneum for laparoscopic surgery, 2002 (atualização 2019)",
    "tags": [
      "videolaparoscopia",
      "pneumoperitônio",
      "colecistectomia"
    ],
    "tip": "Pneumoperitônio no adulto: 12–15 mmHg; o fluxo pode ser alto."
  },
  {
    "id": "iscmsp2026-38",
    "topography": "16",
    "module": "Cirurgia",
    "text": "Paciente masculino, 20 anos, previamente hígido, procurou atendimento seis dias após inserção voluntária de corpo estranho no reto, referindo dor abdominal progressiva e ausência de evacuações. Ao exame, apresentava dor em fossa ilíaca esquerda, sem sinais de peritonite. O toque retal não mostrou palpação do corpo estranho ou lesões no reto, mas verificou-se secreção sero-sanguinolenta a retirada da luva. Tomografia evidenciou corpo estranho no retossigmoide, sem sinais de pneumoperitônio, clinicamente estável. Das indicações de abordagem cirúrgica abaixo, nesse contexto, a mais indicada é:",
    "options": [
      "Laparotomia.",
      "Videolaparoscopia.",
      "Laxante.",
      "Extração transanal.",
      "Colonoscopia."
    ],
    "correctAnswer": 3,
    "explanation": "Corpo estranho retal alto (retossigmoide), não palpável ao toque, em paciente estável e sem peritonite ou pneumoperitônio. A primeira tentativa deve ser a extração transanal (sob sedação/anestesia, com relaxamento esfincteriano, eventualmente com auxílio endoscópico/retossigmoidoscópico e compressão abdominal para baixar o objeto). Cirurgia abdominal fica para falha da extração ou perfuração. Após a retirada, faz-se retossigmoidoscopia para avaliar lesões.",
    "commentary": "Laparotomia (A) e videolaparoscopia (B): reservadas a perfuração, peritonite ou falha da extração transanal.\n\nLaxante (C): pode causar lesão e impactação; não se usa.\n\nColonoscopia (E): é ferramenta de auxílio e revisão, mas a abordagem indicada pela banca é a extração transanal.",
    "reference": "ASCRS – The ASCRS Textbook of Colon and Rectal Surgery: Rectal foreign bodies; Cologne KG, Ault GT – Rectal foreign bodies. Clin Colon Rectal Surg 2012",
    "tags": [
      "corpo estranho retal",
      "extração transanal",
      "emergência cirúrgica"
    ],
    "tip": "Corpo estranho retal sem perfuração: tentar extração transanal primeiro.",
    "image": "/images/iscmsp2026-38.webp"
  },
  {
    "id": "iscmsp2026-39",
    "topography": "3.3",
    "module": "Cirurgia",
    "text": "Paciente feminina, 53 anos, diabética, apresenta dor em hipocondrio direito, febre, inapetência. Ao exame físico, dor à palpação superficial no hipocôndrio direito, sem sinal de descompressão brusca. Leucograma com 21.000 células/mm³. APACHE II igual a 6. A tomografia computadorizada evidenciou vesícula biliar com alterações ressaltadas abaixo: Com base nos achados clínicos e radiológicos, dentre as abaixo, a principal hipótese diagnóstica e a melhor conduta são:",
    "options": [
      "Colecistite xantomatosa - colecistectomia.",
      "Neoplasia de vesícula - biópsia.",
      "Colecistite aguda - colecistostomia.",
      "Abscesso hepático e ceftriaxona - metronidazol EV.",
      "Colangite esclerosante - plasmaférese."
    ],
    "correctAnswer": 0,
    "explanation": "Diabética com dor no hipocôndrio direito, febre e leucocitose, e TC mostrando vesícula com espessamento parietal acentuado e irregular, com áreas hipodensas intramurais e infiltração do parênquima hepático adjacente (simulando neoplasia): colecistite xantogranulomatosa, forma rara de colecistite crônica destrutiva. O tratamento é colecistectomia (frequentemente aberta pela inflamação intensa, com exame de congelação para afastar carcinoma).",
    "commentary": "Neoplasia de vesícula com biópsia (B): é o principal diferencial, mas biópsia percutânea de lesão vesicular suspeita é evitada (disseminação); o quadro inflamatório agudo favorece xantogranuloma.\n\nColecistite aguda com colecistostomia (C): a colecistostomia é para pacientes graves sem condição cirúrgica; APACHE 6 permite cirurgia.\n\nAbscesso hepático com antibiótico (D): a alteração principal está na parede vesicular.\n\nColangite esclerosante com plasmaférese (E): sem relação; plasmaférese não é tratamento.",
    "reference": "Hale MD et al. – Xanthogranulomatous cholecystitis: a European and global perspective. HPB 2014",
    "tags": [
      "colecistite xantogranulomatosa",
      "vesícula biliar",
      "câncer de vesícula",
      "colecistectomia"
    ],
    "tip": "Parede vesicular espessa com nódulos intramurais e invasão hepática em quadro inflamatório: xantogranulomatosa.",
    "image": "/images/iscmsp2026-39.webp"
  },
  {
    "id": "iscmsp2026-40",
    "topography": "3.3",
    "topic": "Colangiocarcinoma",
    "module": "Cirurgia",
    "text": "Paciente, 59 anos, com icterícia há 3 semanas acompanhada de colúria e acolia fecal. A tomografia computadorizada de abdome é mostrada abaixo. O diagnóstico que corresponde aos achados da tomografia deste paciente é:",
    "options": [
      "Presença de tumor hepático com metástases.",
      "Extensa trombose venosa envolvendo veia porta, mesentérica superior e veia esplênica.",
      "Obstrução arterial mesentérica com infarto de alça intestinal.",
      "Coleção abdominal volumosa, com conteúdo purulento associada a peritonite.",
      "Tumor de Klatskin (colangiocarcinoma)."
    ],
    "correctAnswer": 4,
    "explanation": "Icterícia obstrutiva progressiva (colúria, acolia) e TC com dilatação das vias biliares intra-hepáticas que convergem para o hilo hepático, com vesícula e colédoco distal não dilatados: obstrução na confluência dos ductos hepáticos — colangiocarcinoma hilar (tumor de Klatskin).",
    "commentary": "Tumor hepático com metástases (A): não há lesões focais múltiplas descritas.\n\nTrombose porto-mesentérico-esplênica (B): causaria hipertensão portal e isquemia intestinal, não icterícia obstrutiva com dilatação biliar.\n\nObstrução arterial com infarto intestinal (C): quadro de abdome agudo, não de icterícia arrastada.\n\nColeção purulenta com peritonite (D): incompatível com o quadro clínico.",
    "reference": "NCCN Guidelines – Biliary Tract Cancers, 2024",
    "tags": [
      "tumor de Klatskin",
      "colangiocarcinoma",
      "icterícia obstrutiva"
    ],
    "tip": "Vias intra-hepáticas dilatadas com colédoco normal = obstrução hilar (Klatskin).",
    "image": "/images/iscmsp2026-40.webp"
  },
  {
    "id": "iscmsp2026-41",
    "topography": "11",
    "topic": "Icterícia neonatal",
    "module": "Pediatria",
    "text": "Um recém-nascido com 18 horas de vida, do sexo masculino, adequado para a idade gestacional, filho de mãe com diabetes gestacional controlada com dieta, sem outras intercorrências, apresenta icterícia, classificada clinicamente como de Zona II de Kramer, de intensidade leve a moderada. A medida da bilirrubina transcutânea (BTC) foi de 9,8 mg/dL. Tipagem sanguínea AB Rh positivo, com Coombs direto negativo. Nesse caso,",
    "options": [
      "a icterícia deve ser considerada fisiológica, sendo indicada reavaliação em 4 horas.",
      "a manifestação deve ser consequência de doença hemolítica, devendo-se coletar exames e iniciar fototerapia.",
      "esta manifestação se deve ao diabetes materno, devendo-se acompanhar clinicamente e realizar nova BTC em 4 horas.",
      "a bilirrubina transcutânea não está de acordo com a manifestação clínica, o que é comum, pois não tem sensibilidade para os níveis leves de icterícia (até zona II).",
      "a manifestação clínica é explicada pelo diabetes materno, sendo indicado iniciar a fototerapia e nova BTC em 6 horas."
    ],
    "correctAnswer": 1,
    "explanation": "Icterícia antes de 24 horas de vida é sempre patológica, e a principal causa a investigar é a hemólise. O Coombs direto negativo não afasta hemólise: é pouco sensível na incompatibilidade ABO e não detecta causas não imunes (esferocitose, deficiência de G6PD). A BTC de 9,8 mg/dL com 18 h de vida está acima do limiar de fototerapia para essa idade no RN a termo: deve-se colher bilirrubinas e exames de hemólise e iniciar fototerapia.",
    "commentary": "Icterícia fisiológica (A): começa após 24–36 h.\n\nAtribuir ao diabetes materno (C, E): o DMG aumenta risco de policitemia e hiperbilirrubinemia, mas não explica icterícia antes de 24 h e não dispensa investigação de hemólise.\n\nBTC sem sensibilidade para níveis leves (D): a BTC é confiável justamente em níveis leves a moderados (até ~13–15 mg/dL).",
    "reference": "Sociedade Brasileira de Pediatria – Icterícia no recém-nascido com idade gestacional ≥ 35 semanas, 2021; AAP Clinical Practice Guideline: Hyperbilirubinemia, 2022",
    "tags": [
      "icterícia neonatal",
      "doença hemolítica",
      "fototerapia",
      "bilirrubina transcutânea"
    ],
    "tip": "Icterícia antes de 24 h = patológica até prova em contrário."
  },
  {
    "id": "iscmsp2026-42",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "O gráfico abaixo revela as taxas de mortalidade infantil de 2006 a 2023 no Brasil, segundo o IBGE. O cálculo da Mortalidade infantil (número de óbitos em) e a taxa em 2023 são, respectivamente:",
    "options": [
      "menores de 5 anos/1.000 nascidos vivos entre 6 e 7.",
      "menores de 1 ano/1.000 nascidos vivos entre 6 e 7.",
      "menores de 1 ano/1.000 nascidos vivos entre 8 e 9.",
      "menores de 1 ano/1.000 nascidos vivos entre 12 e 13.",
      "menores de 5 anos/1.000 nascidos vivos entre 8 e 9."
    ],
    "correctAnswer": 3,
    "explanation": "A taxa de mortalidade infantil é o número de óbitos em menores de 1 ano dividido pelo número de nascidos vivos, multiplicado por 1.000. No Brasil, segundo IBGE e Ministério da Saúde, ela foi de cerca de 12,5 por mil em 2023 — o gráfico mostra queda desde 2006, com ligeira elevação após 2020.",
    "commentary": "Menores de 5 anos (A, E): define a mortalidade na infância, outro indicador.\n\nEntre 6 e 7 (B) e entre 8 e 9 (C): valores abaixo da realidade brasileira, mais próximos de países desenvolvidos.",
    "reference": "Ministério da Saúde/RIPSA – Indicadores e Dados Básicos para a Saúde (IDB): taxa de mortalidade infantil; IBGE – Tábuas Completas de Mortalidade 2023",
    "tags": [
      "mortalidade infantil",
      "indicadores de saúde",
      "epidemiologia"
    ],
    "tip": "TMI = óbitos < 1 ano / nascidos vivos × 1.000; Brasil ≈ 12–13.",
    "image": "/images/iscmsp2026-42.webp"
  },
  {
    "id": "iscmsp2026-43",
    "topography": "11",
    "module": "Pediatria",
    "text": "Os pais de uma menina com 8 anos de idade e sinais avançados de puberdade procuram o pediatra, pois ouviram que a aceleração da puberdade pode estar associada a disruptores (desreguladores) endócrinos. Pode-se afirmar:",
    "options": [
      "No Brasil, os órgãos públicos de controle retiraram de circulação os desreguladores endócrinos artificiais.",
      "Não há evidência de que os aditivos chamados desreguladores hormonais atuem na função hormonal de forma expressiva.",
      "Esse conceito está sendo introduzido e divulgado nas mídias sociais, mas sem relação com pesquisa científica.",
      "Os bisfenóis (BPA) foram excluídos da composição dos plásticos, não conferindo problema à saúde pública.",
      "Os desreguladores endócrinos são substâncias que se acumulam no organismo e interferem no metabolismo hormonal, como os bisfenóis e os ftalatos."
    ],
    "correctAnswer": 4,
    "explanation": "Desreguladores (disruptores) endócrinos são substâncias exógenas que interferem na síntese, ação ou metabolismo hormonal — por exemplo bisfenóis (BPA), ftalatos, parabenos e pesticidas organoclorados. Muitos são lipofílicos e se acumulam no organismo, e há associação com puberdade precoce, obesidade e alterações reprodutivas.",
    "commentary": "Retirada total de circulação (A): no Brasil, a ANVISA proibiu o BPA apenas em mamadeiras (2011); outros seguem em uso.\n\nSem evidência de ação expressiva (B) e conceito sem base científica (C): há ampla literatura experimental e epidemiológica (Endocrine Society, SBEM).\n\nBPA excluído dos plásticos (D): continua presente em embalagens, latas e papel térmico.",
    "reference": "Sociedade Brasileira de Endocrinologia e Metabologia – Desreguladores endócrinos; Endocrine Society – EDC-2 Scientific Statement, 2015",
    "tags": [
      "desreguladores endócrinos",
      "puberdade precoce",
      "bisfenol",
      "saúde ambiental"
    ],
    "tip": "Bisfenóis e ftalatos: desreguladores endócrinos que se acumulam."
  },
  {
    "id": "iscmsp2026-44",
    "topography": "11",
    "module": "Pediatria",
    "text": "Uma menina com 7 anos apresenta pubarca, com características de estágio 3 pela classificação de Tanner, além de leve odor em axilas, sem qualquer outro sinal de puberdade. Os pais procuram endocrinologista e, após exames, conclui-se que se trata de adrenarca prematura. Sobre esta manifestação:",
    "options": [
      "É consequência de tumor hipofisário benigno, geralmente com indicação de cirurgia, com cura total.",
      "Está dentro do esperado para a idade, mas revela progressão rápida para a puberdade precoce.",
      "É considerada benigna, mas estudos longitudinais observam um maior risco de síndrome dos ovários policísticos.",
      "Acompanha-se de desaceleração do crescimento e baixa estatura final, com menarca prevista para antes dos 9 anos.",
      "Deve-se à presença de hiperplasia de suprarrenal (zona reticulosa), com indicação de terapia com corticosteroides."
    ],
    "correctAnswer": 2,
    "explanation": "Adrenarca prematura: aparecimento de pelos pubianos e/ou axilares e odor axilar antes dos 8 anos em meninas, por ativação precoce da zona reticular adrenal (DHEA-S elevado para a idade), sem telarca nem aceleração importante do crescimento/idade óssea. É benigna, mas associa-se, a longo prazo, a maior risco de síndrome dos ovários policísticos, resistência insulínica e síndrome metabólica — requer acompanhamento.",
    "commentary": "Tumor hipofisário (A): a adrenarca é de origem adrenal e não tumoral.\n\nProgressão rápida para puberdade precoce (B): a adrenarca isolada não costuma evoluir para puberdade precoce central.\n\nBaixa estatura final e menarca antes de 9 anos (D): a estatura final em geral é normal; menarca não é antecipada dessa forma.\n\nHiperplasia adrenal com corticoide (E): é diferencial (forma não clássica), mas na adrenarca prematura não há indicação de corticoide.",
    "reference": "Sociedade Brasileira de Pediatria – Departamento de Endocrinologia: Adrenarca prematura; Rosenfield RL – Normal and premature adrenarche. Endocr Rev 2021",
    "tags": [
      "adrenarca prematura",
      "pubarca precoce",
      "síndrome dos ovários policísticos"
    ],
    "tip": "Adrenarca prematura: benigna, mas acompanhar risco de SOP."
  },
  {
    "id": "iscmsp2026-45",
    "topography": "10",
    "topic": "Sífilis",
    "module": "Pediatria",
    "text": "Uma lactente com 6 meses de idade, com histórico de tratamento para sífilis logo ao nascimento, em acompanhamento ambulatorial, apresenta títulos mantidos de teste não treponêmico, realizados no mesmo laboratório. Criança sem sinais clínicos e evoluindo bem. Nesse caso, a conduta deve ser:",
    "options": [
      "Realizar teste treponêmico e raio-x de ossos longos e coletar líquor apenas no caso de um ou de ambos estarem alterados.",
      "Repetir o teste em 3 meses, pois espera-se que a queda nos valores dos testes treponêmicos aconteça após o sexto mês.",
      "Realizar teste treponêmico e, se positivo, tratar a criança com penicilina parenteral durante 10 dias, o que é efetivo para meningite, sem a necessidade de coleta de líquor.",
      "Realizar teste VDRL, além do quimiocitológico, no líquor e iniciar tratamento com penicilina parenteral durante 10 dias.",
      "Administrar uma dose de Penicilina benzatina, pois criança sem sinas e bom desenvolvimento. Repetir o exame em 1 mês, incluindo o teste treponemico."
    ],
    "correctAnswer": 3,
    "explanation": "Criança tratada para sífilis congênita deve ter VDRL com queda dos títulos (diminuição de 2 diluições até os 6 meses, negativação até 18 meses). Títulos mantidos aos 6 meses indicam falha de tratamento ou reinfecção: deve-se repetir a investigação completa, incluindo punção lombar (VDRL, celularidade e proteína no líquor), e retratar com penicilina parenteral (cristalina ou procaína) por 10 dias.",
    "commentary": "Coletar líquor só se treponêmico ou raio X alterados (A): o líquor é obrigatório na falha de seguimento.\n\nRepetir em 3 meses (B): títulos mantidos exigem ação imediata; o que cai é o teste não treponêmico, não o treponêmico.\n\nTratar sem coletar líquor (C): o líquor é necessário para diagnosticar neurossífilis e guiar seguimento; o treponêmico aos 6 meses ainda reflete anticorpos maternos.\n\nBenzatina dose única (E): não atinge níveis liquóricos adequados e não é o tratamento da falha.",
    "reference": "Ministério da Saúde – PCDT para Prevenção da Transmissão Vertical de HIV, Sífilis e Hepatites Virais, 2022",
    "tags": [
      "sífilis congênita",
      "seguimento",
      "VDRL",
      "neurossífilis"
    ],
    "tip": "Sífilis congênita sem queda do VDRL: líquor + penicilina por 10 dias."
  },
  {
    "id": "iscmsp2026-46",
    "topography": "11",
    "topic": "Pneumonia infantil",
    "module": "Pediatria",
    "text": "Um adolescente com 14 anos de idade apresenta quadro de tosse prolongada, diurna e noturna, há 10 dias, com piora nos últimos 2 dias. Febre baixa nos últimos 4 dias, associada a dor de cabeça, cansaço e perda de apetite, além de manchas na pele. A radiografia de tórax revela a presença de broncopneumonia em bases, mais à esquerda. O médico descreve a presença de eritema multiforme. O principal agente e a conduta a ser adotada são, respectivamente:",
    "options": [
      "Mycoplasma pneumoniae – fluoroquinolona.",
      "Mycoplasma pneumoniae – macrolídeo.",
      "Mycoplasma hominis – cefalosporina de segunda geração.",
      "Mycoplasma hominis – tetraciclina.",
      "Mycoplasma hominis – fluoroquinolona."
    ],
    "correctAnswer": 1,
    "explanation": "Adolescente com tosse persistente, febre baixa, cefaleia, mal-estar, pneumonia de padrão broncopneumônico/intersticial e manifestação cutânea (eritema multiforme, inclusive Stevens-Johnson/MIRM): pneumonia atípica por Mycoplasma pneumoniae, típica de escolares e adolescentes. Tratamento: macrolídeo (azitromicina ou claritromicina).",
    "commentary": "Fluoroquinolona (A, E): alternativa em adultos ou casos resistentes; evitada em crianças e adolescentes como primeira linha.\n\nMycoplasma hominis (C, D, E): agente do trato geniturinário (vaginose, infecções pós-parto), não de pneumonia comunitária.",
    "reference": "Sociedade Brasileira de Pediatria – Pneumonia adquirida na comunidade na infância, 2018; IDSA/PIDS – Management of CAP in infants and children, 2011",
    "tags": [
      "infecção por Mycoplasma pneumoniae",
      "pneumonia atípica",
      "eritema multiforme",
      "macrolídeo"
    ],
    "tip": "Escolar/adolescente com pneumonia arrastada e lesões de pele: Mycoplasma → macrolídeo."
  },
  {
    "id": "iscmsp2026-47",
    "topography": "8",
    "topic": "Distúrbios do cálcio",
    "module": "Pediatria",
    "text": "Um menino com 6 anos de idade é levado ao médico pois apresenta quadro de náusea e vômitos recorrentes, dor abdominal e aumento da diurese, além de \"estar sem energia para brincar\". Durante a anamnese o médico identifica o uso excessivo de uma vitamina. Das vitaminas abaixo, a que tem relação com esse quadro clínico é",
    "options": [
      "A.",
      "C.",
      "D.",
      "K.",
      "E."
    ],
    "correctAnswer": 2,
    "explanation": "Intoxicação por vitamina D causa hipercalcemia: náuseas, vômitos, dor abdominal, constipação, poliúria/polidipsia (diabetes insípido nefrogênico por hipercalcemia), fraqueza e letargia, podendo evoluir com nefrocalcinose e lesão renal.",
    "commentary": "Vitamina A (A): hipervitaminose A causa hipertensão intracraniana (cefaleia, abaulamento de fontanela), descamação, hepatotoxicidade e dor óssea.\n\nVitamina C (B): excesso pode causar diarreia e cálculos de oxalato, raramente quadro sistêmico.\n\nVitamina K (D): a toxicidade é rara (forma sintética pode causar hemólise em RN).\n\nVitamina E (E): doses altas podem interferir na coagulação, sem esse quadro.",
    "reference": "Sociedade Brasileira de Pediatria – Hipovitaminose D em pediatria: recomendações (2016); Marcinowska-Suchowierska E et al. – Vitamin D toxicity. Front Endocrinol 2018",
    "tags": [
      "intoxicação por vitamina D",
      "hipercalcemia",
      "poliúria",
      "vitaminas"
    ],
    "tip": "Vômito + poliúria + letargia com excesso de vitamina = vitamina D (hipercalcemia)."
  },
  {
    "id": "iscmsp2026-48",
    "topography": "4.1",
    "topic": "Lesão renal aguda",
    "module": "Pediatria",
    "text": "Uma menina com 4 anos de idade adquire infecção intestinal por Escherichia coli O157:H7. Após 1 semana do início do quadro evoluiu com anemia hemolítica, trombocitopenia e insuficiência renal. O diagnóstico desta complicação é:",
    "options": [
      "Trombose de veia renal.",
      "Púrpura trombocitopênica trombótica.",
      "Lesão renal por hemoglobinúria.",
      "Síndrome hemolítico-urêmica.",
      "Necrose tubular aguda."
    ],
    "correctAnswer": 3,
    "explanation": "Criança com diarreia por E. coli produtora de toxina Shiga (O157:H7) que, cerca de 1 semana depois, desenvolve a tríade anemia hemolítica microangiopática, trombocitopenia e lesão renal aguda: síndrome hemolítico-urêmica típica, principal causa de lesão renal aguda em crianças pequenas. Tratamento de suporte; antibióticos e antiperistálticos podem aumentar o risco.",
    "commentary": "Trombose de veia renal (A): ocorre em RN desidratados ou em síndrome nefrótica, com massa renal e hematúria.\n\nPúrpura trombocitopênica trombótica (B): por deficiência de ADAMTS13, típica de adultos, com predomínio neurológico e febre.\n\nLesão renal por hemoglobinúria (C) e necrose tubular aguda (E): não explicam plaquetopenia e microangiopatia.",
    "reference": "Sociedade Brasileira de Pediatria – Síndrome hemolítico-urêmica; Ministério da Saúde – Guia de Vigilância em Saúde (SHU)",
    "tags": [
      "síndrome hemolítico-urêmica",
      "infecção por Escherichia coli O157:H7",
      "lesão renal aguda",
      "pediatria"
    ],
    "tip": "Diarreia sanguinolenta → anemia hemolítica + plaquetopenia + IRA = SHU."
  },
  {
    "id": "iscmsp2026-49",
    "topography": "9",
    "topic": "Anemia hemolítica",
    "module": "Pediatria",
    "text": "Os pais de um menino morador da capital de São Paulo, que está com 6 anos e tem diagnóstico de deficiência de G-6PD (Glico-se-6 fosfato desidrogenase), querem saber se existe alguma doença cujo tratamento seja de alto risco para hemólise grave, bem como algum alimento, uma vez que desejam viajar e querem estar mais seguros. O médico deve esclarecer que convém evitar exposição a",
    "options": [
      "gergelim.",
      "malária.",
      "salmonela.",
      "alga.",
      "lentilha."
    ],
    "correctAnswer": 1,
    "explanation": "Na deficiência de G6PD, crises hemolíticas são desencadeadas por estresse oxidativo: infecções, fava (favismo), naftalina e medicamentos oxidantes — entre eles a primaquina (usada na cura radical da malária por P. vivax), dapsona, sulfas, nitrofurantoína e rasburicase. Antes de viajar para área de malária, é importante saber que o tratamento da doença (primaquina/tafenoquina) é de alto risco para hemólise grave.",
    "commentary": "Gergelim (A), alga (D) e lentilha (E): o alimento classicamente relacionado é a fava (Vicia faba); leguminosas em geral não desencadeiam hemólise.\n\nSalmonela (C): infecções podem desencadear hemólise, mas o tratamento da salmonelose não envolve drogas oxidantes clássicas; a malária é o exemplo em que o próprio tratamento é perigoso.",
    "reference": "Ministério da Saúde – Guia de tratamento da malária no Brasil, 2021 (teste de G6PD antes de primaquina/tafenoquina)",
    "tags": [
      "deficiência de G6PD",
      "anemia hemolítica",
      "primaquina",
      "malária"
    ],
    "tip": "G6PD: evitar fava, naftalina, sulfas, dapsona e primaquina (malária)."
  },
  {
    "id": "iscmsp2026-50",
    "topography": "11",
    "topic": "Icterícia neonatal",
    "module": "Pediatria",
    "text": "A icterícia fisiológica acomete cerca de 2/3 dos recém-nascidos de termo, devendo ser distinguida da icterícia secundária a doenças. Pode-se afirmar que, nesta população",
    "options": [
      "a icterícia ocorre, entre outras causas, devido à elevada massa eritrocitária e baixa vida média das hemácias, em comparação aos mesmos valores no adulto.",
      "a lesão oxidativa pela bilirrubina indireta é o que confere sua capacidade de causar a morte neuronal nos núcleos da base, mesmo em valores baixos, ainda que sem significado clínico.",
      "o aumento da circulação entero-hepática da bilirrubina se deve ao tipo de colonização intestinal, com bacteroides que convertem rapidamente a bilirrubina da forma direta para a indireta.",
      "a atividade da enzima de conjugação ao nascimento é cerca de metade da dos adultos, mas é a limitação na excreção que gera acúmulo de bilirrubina.",
      "a baixa atividade da ß-glicuronidase impede a adequada eliminação da bilirrubina indireta nas fezes, por não haver transformação para a forma de estercobilina."
    ],
    "correctAnswer": 0,
    "explanation": "A hiperbilirrubinemia fisiológica do RN resulta de: maior produção de bilirrubina (massa eritrocitária elevada — policitemia relativa — e meia-vida curta das hemácias fetais, ~70–90 dias), captação e conjugação hepáticas imaturas (UGT1A1 com cerca de 1% da atividade adulta ao nascer) e aumento da circulação êntero-hepática.",
    "commentary": "Lesão por bilirrubina mesmo em níveis baixos (B): a neurotoxicidade (kernicterus) ocorre com níveis elevados de bilirrubina indireta livre.\n\nBacteroides convertendo direta em indireta (C): a desconjugação no intestino é feita pela β-glicuronidase da mucosa intestinal; a pobreza de flora reduz a conversão em urobilinogênio.\n\nConjugação com metade da atividade adulta (D): a atividade inicial é muito menor (~1%), e o principal limitante é a conjugação, não a excreção.\n\nBaixa atividade da β-glicuronidase (E): no RN essa enzima é alta, desconjugando bilirrubina e aumentando a reabsorção.",
    "reference": "Sociedade Brasileira de Pediatria – Icterícia no recém-nascido com idade gestacional ≥ 35 semanas, 2021",
    "tags": [
      "icterícia fisiológica",
      "bilirrubina",
      "neonatologia",
      "metabolismo da bilirrubina"
    ],
    "tip": "Icterícia fisiológica: muita hemácia de vida curta + fígado imaturo + ciclo êntero-hepático."
  },
  {
    "id": "iscmsp2026-51",
    "topography": "10",
    "topic": "Infecções relacionadas à assistência",
    "module": "Pediatria",
    "text": "Em uma enfermaria de pediatria foi isolado um agente infeccioso de uma lactente, que adquiriu quadro de infecção durante a internação. O Serviço de Controle de Infecção Hospitalar (SCIH) recomendou as precauções, incluindo que a equipe fizesse a higiene das mãos com água e sabão, e não álcool. Trata-se de",
    "options": [
      "Metapneumovirus.",
      "Bordetella pertussis.",
      "Klebsiella pneumoniae ESBL.",
      "Herpes simplex virus (HSV).",
      "Clostridioides difficile."
    ],
    "correctAnswer": 4,
    "explanation": "Os esporos de Clostridioides difficile são resistentes ao álcool; por isso, nas precauções de contato para C. difficile, a higiene das mãos deve ser feita com água e sabão (remoção mecânica dos esporos), e a limpeza ambiental com hipoclorito/esporicida.",
    "commentary": "Metapneumovírus (A): precaução de gotículas/contato; álcool é eficaz.\n\nBordetella pertussis (B): precaução de gotículas; álcool é eficaz.\n\nKlebsiella ESBL (C): precaução de contato; álcool em gel é o método preferencial.\n\nHerpes simples (D): vírus envelopado, inativado pelo álcool.",
    "reference": "ANVISA – Medidas de Prevenção e Controle de Infecções Relacionadas à Assistência à Saúde, 2017; IDSA/SHEA C. difficile guideline, 2017",
    "tags": [
      "infecção por Clostridioides difficile",
      "higiene das mãos",
      "infecção hospitalar",
      "precauções de contato"
    ],
    "tip": "C. difficile: esporo resiste ao álcool — lavar com água e sabão."
  },
  {
    "id": "iscmsp2026-52",
    "topography": "11",
    "topic": "Pneumonia infantil",
    "module": "Pediatria",
    "text": "Criança de 4 anos, com antecedente de asma, chega ao pronto-socorro com febre alta, toxemia, dor torácica e consolidação em lobo superior direito à radiografia. Diante desse quadro, o agente etiológico mais provável é:",
    "options": [
      "Bordetella pertussis.",
      "Adenovirus.",
      "Mycoplasma pneumoniae.",
      "Staphylococcus aureus.",
      "Streptococcus pneumoniae."
    ],
    "correctAnswer": 4,
    "explanation": "Pré-escolar com febre alta, toxemia, dor torácica (pleurítica) e consolidação lobar: pneumonia bacteriana típica, cujo agente mais comum em todas as faixas pediátricas após o período neonatal é o Streptococcus pneumoniae. Tratamento ambulatorial com amoxicilina; internação com penicilina cristalina/ampicilina se grave.",
    "commentary": "Bordetella pertussis (A): coqueluche, com tosse paroxística, sem consolidação lobar febril típica.\n\nAdenovírus (B): pode causar quadros graves, mas tipicamente com padrão intersticial e conjuntivite/faringite.\n\nMycoplasma (C): mais comum em escolares e adolescentes, com quadro arrastado e menos toxemia.\n\nStaphylococcus aureus (D): pneumonia grave com pneumatoceles, derrame e abscessos, frequentemente após varicela/influenza ou lesão de pele; bem menos comum que o pneumococo.",
    "reference": "Sociedade Brasileira de Pediatria – Pneumonia adquirida na comunidade na infância, 2018",
    "tags": [
      "pneumonia adquirida na comunidade",
      "pneumococo",
      "pediatria"
    ],
    "tip": "Pneumonia lobar febril na criança: pneumococo."
  },
  {
    "id": "iscmsp2026-53",
    "topography": "1.3",
    "topic": "Amigdalite/faringoamigdalite",
    "module": "Pediatria",
    "text": "Adolescente de 14 anos apresenta febre, dor de garganta intensa, exsudato tonsilar e linfonodomegalia cervical posterior. Teste rápido de estreptococo é negativo. Esplenomegalia palpável ao exame. O diagnóstico mais provável é:",
    "options": [
      "Faringite estreptocócica.",
      "Adenovirose.",
      "Mononucleose infecciosa.",
      "Escarlatina.",
      "Citomegalovirose congênita."
    ],
    "correctAnswer": 2,
    "explanation": "Adolescente com febre, faringoamigdalite exsudativa intensa, linfonodomegalia cervical posterior e esplenomegalia, com teste rápido para estreptococo negativo: mononucleose infecciosa (vírus Epstein-Barr). Confirmação com linfocitose atípica e anticorpos heterófilos (Paul-Bunnell/monoteste) ou sorologia anti-VCA IgM. Orientar evitar esportes de contato (risco de rotura esplênica) e não usar amoxicilina (exantema).",
    "commentary": "Faringite estreptocócica (A): teste rápido negativo e esplenomegalia falam contra; os linfonodos acometidos são cervicais anteriores.\n\nAdenovirose (B): faringite com conjuntivite (febre faringoconjuntival), sem esplenomegalia.\n\nEscarlatina (D): estreptocócica, com exantema em lixa — o teste seria positivo.\n\nCitomegalovirose congênita (E): adquirida intraútero, manifesta-se no RN.",
    "reference": "Sociedade Brasileira de Pediatria – Tratado de Pediatria, 5ª ed. (mononucleose infecciosa)",
    "tags": [
      "mononucleose infecciosa",
      "Epstein-Barr",
      "faringoamigdalite",
      "esplenomegalia"
    ],
    "tip": "Faringite + linfonodos cervicais posteriores + esplenomegalia = mononucleose."
  },
  {
    "id": "iscmsp2026-54",
    "topography": "11",
    "module": "Pediatria",
    "text": "Criança de 6 anos apresenta febre, artralgia e exantema em \"asa de borboleta\" no rosto. Mãe refere contato com colega diagnosticado com \"quinta doença\". O agente etiológico mais provável é:",
    "options": [
      "Vírus da Rubéola.",
      "Parvovirus B19.",
      "Enterovírus.",
      "Epstein-Barr vírus.",
      "Vírus do Sarampo."
    ],
    "correctAnswer": 1,
    "explanation": "Exantema facial em 'face esbofeteada' (asa de borboleta) em escolar, artralgia e contato com caso de 'quinta doença' = eritema infeccioso, causado pelo parvovírus B19. O exantema evolui para rendilhado em tronco e membros, que reaparece com calor/sol.",
    "commentary": "Rubéola (A): exantema craniocaudal com linfonodos retroauriculares.\n\nEnterovírus (C): exantemas variados, doença mão-pé-boca; não é a 'quinta doença'.\n\nEpstein-Barr (D): mononucleose; exantema após amoxicilina.\n\nSarampo (E): pródromo catarral, Koplik e exantema morbiliforme, não face esbofeteada.",
    "reference": "Sociedade Brasileira de Pediatria – Tratado de Pediatria, 5ª ed. (doenças exantemáticas)",
    "tags": [
      "eritema infeccioso",
      "parvovírus B19",
      "doenças exantemáticas",
      "quinta doença"
    ],
    "tip": "Face esbofeteada = quinta doença = parvovírus B19."
  },
  {
    "id": "iscmsp2026-55",
    "topography": "10",
    "topic": "Leptospirose",
    "module": "Pediatria",
    "text": "Criança, resgatada de enchente, apresenta febre, mialgia em panturrilhas, conjuntivite não purulenta e icterícia progressiva. O diagnóstico mais provável é:",
    "options": [
      "Leptospirose.",
      "Malária.",
      "Hepatite A.",
      "Febre tifoide.",
      "Febre maculosa brasileira."
    ],
    "correctAnswer": 0,
    "explanation": "Exposição a água de enchente, febre, mialgia intensa em panturrilhas, sufusão conjuntival e icterícia (rubínica) progressiva: leptospirose, com evolução para forma grave (síndrome de Weil — icterícia, insuficiência renal e hemorragia, especialmente pulmonar). Tratamento: penicilina cristalina ou ceftriaxona nas formas graves; amoxicilina/doxiciclina nas leves.",
    "commentary": "Malária (B): exige exposição em área endêmica (Amazônia), febre em acessos; sem relação com enchentes.\n\nHepatite A (C): icterícia após pródromo inespecífico, sem mialgia de panturrilha e sufusão conjuntival.\n\nFebre tifoide (D): febre progressiva, bradicardia relativa, roséolas, dor abdominal; icterícia é rara.\n\nFebre maculosa (E): picada de carrapato, exantema maculopapular que atinge palmas e plantas.",
    "reference": "Ministério da Saúde – Leptospirose: diagnóstico e manejo clínico, 2014; Guia de Vigilância em Saúde, 6ª ed.",
    "tags": [
      "leptospirose",
      "enchente",
      "síndrome de Weil",
      "zoonoses"
    ],
    "tip": "Enchente + dor na panturrilha + icterícia = leptospirose."
  },
  {
    "id": "iscmsp2026-56",
    "topography": "11",
    "module": "Pediatria",
    "text": "Um menino de 3 anos apresenta quadro de edema palpebral, ascite, urina espumosa; albumina sérica de 1,9 g/dL, sem hematúria. E função renal normal. O diagnóstico mais provável é:",
    "options": [
      "Glomerulonefrite rapidamente progressiva.",
      "Glomerulonefrite pós-estreptocócica.",
      "Nefropatia por IgA.",
      "Nefrite lúpica classe IV.",
      "Síndrome nefrótica por lesão mínima."
    ],
    "correctAnswer": 4,
    "explanation": "Pré-escolar com edema, ascite, urina espumosa e hipoalbuminemia, sem hematúria, com PA e função renal normais: síndrome nefrótica idiopática, cuja principal causa entre 1 e 10 anos é a doença de lesões mínimas (~80–90%). Tratamento: prednisolona — a maioria é corticossensível.",
    "commentary": "Glomerulonefrite rapidamente progressiva (A) e pós-estreptocócica (B): síndromes nefríticas, com hematúria, hipertensão e queda da função renal.\n\nNefropatia por IgA (C): hematúria recorrente após infecções.\n\nNefrite lúpica classe IV (D): incomum aos 3 anos e cursa com hematúria e disfunção renal.",
    "reference": "Sociedade Brasileira de Pediatria/SBN – Síndrome nefrótica idiopática na infância; KDIGO 2021 Glomerular Diseases (pediatria)",
    "tags": [
      "síndrome nefrótica",
      "doença de lesões mínimas",
      "nefrologia pediátrica"
    ],
    "tip": "Nefrótica pura em criança de 1–10 anos = lesões mínimas."
  },
  {
    "id": "iscmsp2026-57",
    "topography": "11",
    "module": "Pediatria",
    "text": "Um bebê de 6 meses apresenta taquicardia com QRS estreito e FC: 280 bpm. Perfusão preservada. A melhor conduta, nesse momento, é:",
    "options": [
      "Manobras vagais e, se refratário, adenosina IV rápido.",
      "Lidocaína.",
      "Amiodarona IV.",
      "Cardioversão sincronizada.",
      "Verapamil IV."
    ],
    "correctAnswer": 0,
    "explanation": "Lactente com taquicardia de QRS estreito a 280 bpm (acima de 220 bpm no lactente, com início/término abruptos e sem variabilidade): taquicardia supraventricular por reentrada. Com perfusão preservada (estável), a conduta é manobras vagais (gelo/água gelada na face no lactente) e, se não houver reversão, adenosina EV em bolus rápido (0,1 mg/kg, depois 0,2 mg/kg) com flush de soro.",
    "commentary": "Lidocaína (B): antiarrítmico para taquicardias ventriculares, não para TSV.\n\nAmiodarona (C): opção para TSV refratária, não primeira linha.\n\nCardioversão sincronizada (D): indicada se houver instabilidade (choque, hipotensão, alteração de consciência).\n\nVerapamil (E): contraindicado em menores de 1 ano (colapso cardiovascular).",
    "reference": "American Heart Association – PALS 2020; SBP – Arritmias na infância",
    "tags": [
      "taquicardia supraventricular",
      "adenosina",
      "manobra vagal",
      "PALS"
    ],
    "tip": "TSV estável na criança: vagal → adenosina; instável → cardioversão sincronizada."
  },
  {
    "id": "iscmsp2026-58",
    "topography": "11",
    "topic": "Calendário vacinal",
    "module": "Pediatria",
    "text": "Uma criança de 4 anos é atendida em consulta de puericultura. Não apresenta comorbidades e tem esquema vacinal completo até 2 anos. Nesse momento, a recomendação vacinal é indicar reforço de:",
    "options": [
      "Tríplice bacteriana e polio.",
      "Hepatite A.",
      "Pneumocócica.",
      "Varicela.",
      "Meningocócica C."
    ],
    "correctAnswer": 0,
    "explanation": "Pelo Calendário Nacional de Vacinação, aos 4 anos a criança recebe o 2º reforço da DTP (tríplice bacteriana) e o reforço contra poliomielite (desde 2024, com VIP — a VOP foi substituída), além da varicela (2ª dose) — a banca ficou com DTP + pólio.",
    "commentary": "Hepatite A (B): dose única aos 15 meses.\n\nPneumocócica 10-valente (C): reforço aos 12 meses.\n\nVaricela (D): a 2ª dose também é aos 4 anos no PNI — pode ser considerada correta, mas não é 'reforço' e a banca escolheu a DTP + pólio.\n\nMeningocócica C (E): reforço aos 12 meses; depois, ACWY aos 11–14 anos.",
    "reference": "Ministério da Saúde – Calendário Nacional de Vacinação 2024",
    "tags": [
      "calendário vacinal",
      "DTP",
      "poliomielite",
      "puericultura"
    ],
    "tip": "4 anos: DTP + pólio (reforços) e varicela."
  },
  {
    "id": "iscmsp2026-59",
    "topography": "11",
    "topic": "Calendário vacinal",
    "module": "Pediatria",
    "text": "Um lactente de 2 meses, filho de mãe portadora de HIV positivo em tratamento, não amamentado ao seio materno, chega para vacinação. A melhor conduta vacinal para esse bebê é:",
    "options": [
      "Suspender todas as vacinas.",
      "Contraindicar BCG.",
      "Vacinar conforme calendário de rotina, incluindo BCG.",
      "Aguardar sorologia negativa para iniciar vacinas.",
      "Adiar vacinas com vírus vivos até os 12 meses."
    ],
    "correctAnswer": 2,
    "explanation": "Lactente exposto ao HIV, ainda sem diagnóstico de infecção e assintomático, deve ser vacinado conforme o calendário de rotina, incluindo BCG (dada idealmente ao nascer, podendo ser feita até os 5 anos em crianças expostas sem sinais de imunodeficiência). Vacinas de vírus vivos são contraindicadas apenas se houver infecção confirmada com imunossupressão grave.",
    "commentary": "Suspender todas as vacinas (A) e aguardar sorologia (D): a criança exposta tem risco maior de infecções e deve ser vacinada; a sorologia não define infecção antes dos 18 meses (anticorpos maternos).\n\nContraindicar BCG (B): em criança exposta assintomática a BCG é indicada.\n\nAdiar vírus vivos até 12 meses (E): sem fundamento; segue-se o calendário.",
    "reference": "Ministério da Saúde – Manual dos CRIE, 6ª ed. (2023); PCDT para Prevenção da Transmissão Vertical de HIV, 2022",
    "tags": [
      "criança exposta ao HIV",
      "vacinação",
      "BCG",
      "imunizações"
    ],
    "tip": "Exposto ao HIV assintomático: calendário normal, inclusive BCG."
  },
  {
    "id": "iscmsp2026-60",
    "topography": "11",
    "topic": "Puericultura",
    "module": "Pediatria",
    "text": "Uma criança de 9 meses apresenta perímetro cefálico no p97, mas desde o nascimento acompanha esse canal de crescimento sem desvio. Tem fontanela anterior aberta e desenvolvimento neurológico normal. Nesse momento, a melhor conduta é:",
    "options": [
      "Solicitar ressonância nuclear magnética.",
      "Encaminhar para avaliação neuropediátrica.",
      "Solicitar ultrassonografia de crânio.",
      "Solicitar tomografia computadorizada de crânio.",
      "Considerar variante normal e manter seguimento."
    ],
    "correctAnswer": 4,
    "explanation": "Perímetro cefálico no p97 que acompanha o mesmo canal desde o nascimento, com fontanela normal e desenvolvimento neurológico adequado: provável macrocefalia familiar benigna (vale medir o PC dos pais). O sinal de alerta seria cruzar percentis para cima, abaulamento de fontanela, disjunção de suturas ou atraso de desenvolvimento. Conduta: considerar variante normal e manter seguimento.",
    "commentary": "Ressonância (A), ultrassonografia transfontanelar (C) e tomografia (D): sem sinais de alarme, não há indicação de imagem.\n\nEncaminhar ao neuropediatra (B): desnecessário quando o crescimento é estável e o desenvolvimento normal.",
    "reference": "Sociedade Brasileira de Pediatria – Manual de Puericultura; Ministério da Saúde – Caderneta da Criança, 2024",
    "tags": [
      "macrocefalia",
      "perímetro cefálico",
      "puericultura",
      "desenvolvimento infantil"
    ],
    "tip": "PC alto mas estável no canal e criança bem: variante normal."
  },
  {
    "id": "iscmsp2026-61",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta, na 22ª semana de gestação, cardiopata crônica, tem como recomendação a vacina:",
    "options": [
      "Pneumocóccica.",
      "Tríplice viral.",
      "Dengue.",
      "HPV nonavalente.",
      "Varicela."
    ],
    "correctAnswer": 0,
    "explanation": "Gestante cardiopata crônica pertence a grupo de risco para doença pneumocócica invasiva: pelos CRIE, tem indicação de vacina pneumocócica (VPC13/VPC20 e/ou VPP23), que é inativada e pode ser feita na gestação. Também deve receber influenza, dTpa (a partir de 20 semanas), hepatite B e VSR conforme calendário.",
    "commentary": "Tríplice viral (B) e varicela (E): vacinas de vírus vivos atenuados, contraindicadas na gestação.\n\nDengue (C): as vacinas disponíveis (Qdenga, Butantan-DV) são de vírus vivo atenuado e contraindicadas em gestantes.\n\nHPV (D): não recomendada durante a gestação (adiar para o pós-parto).",
    "reference": "Ministério da Saúde – Manual dos CRIE, 6ª ed. (2023); FEBRASGO – Vacinação da gestante",
    "tags": [
      "vacinação na gestação",
      "vacina pneumocócica",
      "cardiopatia",
      "CRIE"
    ],
    "tip": "Gestante: vacinas inativadas podem; vírus vivo não."
  },
  {
    "id": "iscmsp2026-62",
    "topography": "5.2",
    "topic": "Descolamento prematuro de placenta",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta, 40 anos de idade, encontra-se na 36ª semana da gestação e apresentou sangramento vaginal moderado há 30 minutos. Refere cólica abdominal. Exame físico: descorada +/4, PA: 130 × 85 mmHg, FC: 94 bpm, altura uterina: 33 cm, dinâmica uterina 1/10 contrações/minuto, tônus uterino aumentado, 100 batimentos cardíacos fetais por minuto, exame especular: saída de coágulos pela vagina. O diagnóstico mais provável, dentre os abaixo, é:",
    "options": [
      "Rompimento de vasa prévia.",
      "Placenta prévia.",
      "Descolamento prematuro da placenta.",
      "HELLP síndrome.",
      "Hemangioma roto de cordão umbilical."
    ],
    "correctAnswer": 2,
    "explanation": "Gestante de 36 semanas, 40 anos, com sangramento vaginal com coágulos, dor (cólica), hipertonia uterina e bradicardia fetal (100 bpm): descolamento prematuro de placenta normalmente inserida. A idade materna e eventual hipertensão são fatores de risco. A conduta é parto imediato pela via mais rápida (cesárea com feto vivo e sofrimento).",
    "commentary": "Rotura de vasa prévia (A): sangramento indolor logo após a rotura das membranas, com sofrimento fetal; útero sem hipertonia.\n\nPlacenta prévia (B): sangramento indolor, vermelho vivo, de repetição, útero de tônus normal.\n\nHELLP (D): hemólise, enzimas hepáticas elevadas e plaquetopenia; não causa sangramento vaginal com hipertonia.\n\nHemangioma de cordão (E): raríssimo e não produz hipertonia.",
    "reference": "FEBRASGO – Protocolo: Descolamento prematuro de placenta, 2021; Ministério da Saúde – Manual de Gestação de Alto Risco, 2022",
    "tags": [
      "descolamento prematuro de placenta",
      "sangramento da segunda metade",
      "hipertonia uterina"
    ],
    "tip": "Sangramento + dor + hipertonia + sofrimento fetal = DPP."
  },
  {
    "id": "iscmsp2026-63",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta, encontra-se na 12ª semana de gestação, em consulta de pré-natal traz urocultura positiva para E. coli sensível a todos os antibióticos descritos no antibiograma. Paciente refere que há 3 anos apresentou 3 episódios de cistite e uma pielonefrite, durante relacionamento com parceiro anterior. Nega disúria e refere corrimento genital branco inodoro. O diagnóstico mais provável, dentre os abaixo, é:",
    "options": [
      "Infecção urinária de repetição.",
      "Cistite bacteriana aguda.",
      "Pielonefrite.",
      "Uretrite.",
      "Bacteriúria assintomática."
    ],
    "correctAnswer": 4,
    "explanation": "Urocultura positiva em gestante sem sintomas urinários (nega disúria) = bacteriúria assintomática, que deve ser tratada na gestação, com urocultura de controle. O passado de infecções urinárias há 3 anos não define ITU de repetição atual, e o corrimento branco sem odor é fisiológico.",
    "commentary": "ITU de repetição (A): exige ≥ 2 episódios em 6 meses ou ≥ 3 em 12 meses — os episódios foram há 3 anos.\n\nCistite aguda (B): teria disúria, polaciúria e urgência.\n\nPielonefrite (C): febre, dor lombar, Giordano positivo.\n\nUretrite (D): disúria com corrimento uretral, geralmente por IST.",
    "reference": "Ministério da Saúde – Manual de Gestação de Alto Risco, 2022; FEBRASGO – Infecção urinária na gestação",
    "tags": [
      "bacteriúria assintomática",
      "gestação",
      "infecção urinária"
    ],
    "tip": "Gestante com urocultura positiva e sem sintomas = bacteriúria assintomática → tratar."
  },
  {
    "id": "iscmsp2026-64",
    "topography": "5.2",
    "topic": "Pré-eclâmpsia",
    "module": "Ginecologia e Obstetrícia",
    "text": "Secundigesta, 36 anos de idade, encontra-se gestante na 32ª semana de gestação resultante de fertilização in vitro, comparece a consulta de pré-natal com cefaleia, edema de membros inferiores e pressão arterial sistêmica 130 × 85 mmHg. Refere parto anterior, cesárea há 11 anos, com peso do recém-nascido 2.430 gramas, com 40 semanas de gestação. Refere que sua mãe teve pré-eclâmpsia em sua gestação. Dos marcadores clínicos abaixo, o que caracteriza ISOLADAMENTE essa paciente de alto risco para indicação de prevenção de pré-eclâmpsia é:",
    "options": [
      "Intervalo interpartal maior do que 10 anos.",
      "Gestação decorrente reprodução assistida.",
      "Histórico familiar de pré-eclâmpsia.",
      "Idade materna maior do que 35 anos.",
      "Recém-nascido de baixo peso ao nascer de termo."
    ],
    "correctAnswer": 1,
    "explanation": "Para indicar AAS na prevenção de pré-eclâmpsia, a FEBRASGO/MS considera de alto risco (basta um fator isolado): pré-eclâmpsia em gestação anterior, gestação múltipla, hipertensão crônica, diabetes pré-gestacional, doença renal, doenças autoimunes (lúpus, SAF) e gestação por reprodução assistida (na lista de alguns protocolos brasileiros). Fatores moderados (precisam de 2 ou mais): nuliparidade, obesidade, idade ≥ 35 anos, história familiar, intervalo interpartal > 10 anos, baixo peso/desfecho adverso anterior.",
    "commentary": "Intervalo interpartal > 10 anos (A), história familiar (C), idade > 35 anos (D) e RN de baixo peso anterior (E): fatores de risco moderado, que isoladamente não bastam.\n\nObservação: na lista do ACOG/USPSTF, a fertilização in vitro aparece entre os fatores moderados; a banca seguiu a classificação brasileira que coloca a reprodução assistida como alto risco.",
    "reference": "FEBRASGO – Protocolo: Prevenção da pré-eclâmpsia, 2023; Ministério da Saúde – Manual de Gestação de Alto Risco, 2022",
    "tags": [
      "pré-eclâmpsia",
      "ácido acetilsalicílico",
      "fatores de risco",
      "reprodução assistida"
    ],
    "tip": "AAS para pré-eclâmpsia: 1 fator alto ou ≥ 2 moderados."
  },
  {
    "id": "iscmsp2026-65",
    "topography": "5.2",
    "topic": "Rotura prematura de membranas",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta, na 32ª semana de gestação, com diabetes gestacional controlada com dieta e exercício físico, refere perda de líquido amniótico confirmado no Pronto Atendimento. Dinâmica uterina ausente. Boa vitalidade fetal no momento, com peso fetal estimado de 2 kg. A conduta mais adequada, dentre as abaixo, é:",
    "options": [
      "Indicação imediata de parto cesárea.",
      "Observação materno-fetal, corticoterapia e antibioticoprofilaxia.",
      "Antibioticoprofilaxia seguida de parto cesárea.",
      "Indução de trabalho de parto com misoprostol.",
      "Corticoterapia por 48 horas seguida de parto cesárea."
    ],
    "correctAnswer": 1,
    "explanation": "RPMO com 32 semanas, sem trabalho de parto, sem infecção e com boa vitalidade: conduta expectante até 34 semanas, com internação, corticoide para maturação pulmonar e antibiótico de latência (prolonga a gestação e reduz corioamnionite e morbidade neonatal), além de vigilância materno-fetal. O DMG controlado com dieta não muda a conduta (atenção à glicemia com o corticoide).",
    "commentary": "Cesárea imediata (A), antibiótico seguido de cesárea (C) e corticoide 48 h seguido de cesárea (E): RPMO não é indicação de cesárea; antes de 34 semanas sem complicações, a conduta é expectante.\n\nIndução com misoprostol (D): não indicada antes de 34 semanas sem complicações.",
    "reference": "FEBRASGO – Protocolo: Rotura prematura das membranas ovulares, 2021",
    "tags": [
      "rotura prematura de membranas",
      "prematuridade",
      "corticoterapia antenatal",
      "antibiótico de latência"
    ],
    "tip": "RPMO < 34 semanas: expectante + corticoide + antibiótico."
  },
  {
    "id": "iscmsp2026-66",
    "topography": "5.1",
    "topic": "Contracepção",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 21 anos de idade, teve uma relação sexual desprotegida e foi orientada a usar um método contraceptivo de emergência na UBS. Essa conduta está corretamente indicada caso essa paciente tenha",
    "options": [
      "feito uso isolado de espermicida.",
      "esquecido 1 pílula combinada por 24 horas.",
      "tido atraso de 1 semana na aplicação do injetável trimestral.",
      "removido anel vaginal por mais de 2 horas na 3ª semana de uso.",
      "tido relação após 14 dias do parto, se não estiver amamentando."
    ],
    "correctAnswer": 0,
    "explanation": "A contracepção de emergência é indicada após relação desprotegida ou falha/uso inadequado do método. O espermicida usado isoladamente é método de baixa eficácia (falha de ~28% ao ano em uso típico), sendo considerado relação com proteção inadequada — indica-se contracepção de emergência.",
    "commentary": "Esquecer 1 pílula combinada por 24 h (B): uma pílula esquecida (atraso < 48 h) não exige contracepção de emergência; toma-se a esquecida e segue-se a cartela.\n\nAtraso de 1 semana no injetável trimestral (C): a injeção trimestral tem janela de até 2–4 semanas de atraso sem perda de eficácia.\n\nRemover o anel por mais de 2 horas na 3ª semana (D): pela orientação atual, a remoção por até 48 h não exige contracepção de emergência.\n\nRelação 14 dias após o parto sem amamentar (E): a ovulação não retorna antes de ~21 dias pós-parto; não há indicação.",
    "reference": "OMS – Selected practice recommendations for contraceptive use, 3ª ed. (2016); FEBRASGO – Manual de Anticoncepção",
    "tags": [
      "contracepção de emergência",
      "anticoncepção",
      "espermicida"
    ],
    "tip": "Contracepção de emergência: relação sem método ou com método ineficaz/falho."
  },
  {
    "id": "iscmsp2026-67",
    "topography": "4.2",
    "topic": "Incontinência urinária",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 58 anos de idade, tercípara (3 cesáreas), menopausa há 8 anos, refere perda urinária aos grandes esforços, incontinência de urgência e noctúria (2 vezes/noite) há 6 meses. Nega comorbidades. Exame físico: sem perda urinária ao esforço solicitado, ponto Ba -1 (POP-q), nota 4 na Avaliação Funcional do Assoalho Pélvico. A conduta mais adequada nesse caso, dentre as abaixo, é:",
    "options": [
      "Prescrever oxibutinina.",
      "Hormonioterapia sistêmica.",
      "Medidas comportamentais e fisioterapia.",
      "Indicar sling retropúbico.",
      "Indicar colpoplastia anterior."
    ],
    "correctAnswer": 2,
    "explanation": "Pós-menopausa com incontinência mista (esforço + urgência) e noctúria, sem perda ao esforço no exame, prolapso leve (Ba −1) e assoalho pélvico com boa força (AFA 4). A primeira linha para todas as formas de incontinência é conservadora: medidas comportamentais (controle hídrico, micção programada, redução de cafeína, perda de peso) e treinamento dos músculos do assoalho pélvico com fisioterapia.",
    "commentary": "Oxibutinina (A): antimuscarínico pode ser usado após falha das medidas comportamentais; em idosas há risco cognitivo.\n\nHormonioterapia sistêmica (B): não melhora (pode até piorar) a incontinência; o estrogênio vaginal é que ajuda nos sintomas urogenitais.\n\nSling retropúbico (D): para incontinência de esforço comprovada e refratária ao tratamento conservador.\n\nColpoplastia anterior (E): prolapso leve, assintomático, sem indicação cirúrgica.",
    "reference": "FEBRASGO – Protocolo: Incontinência urinária feminina, 2021; NICE NG123 – Urinary incontinence and pelvic organ prolapse in women, 2019",
    "tags": [
      "incontinência urinária",
      "fisioterapia pélvica",
      "uroginecologia",
      "climatério"
    ],
    "tip": "Incontinência urinária: começa sempre com comportamento + fisioterapia."
  },
  {
    "id": "iscmsp2026-68",
    "topography": "5.1",
    "topic": "Câncer de ovário",
    "module": "Ginecologia e Obstetrícia",
    "text": "Em relação à possibilidade de preservação da fertilidade em mulher com câncer de ovário sem prole definida é necessário que",
    "options": [
      "se realize a cirurgia de second look 6 meses após a ooforectomia.",
      "o carcinoma epitelial seja no estádio IA G1-3 com biópsia contralateral negativa.",
      "o tumor germinativo maligno tenha biópsia contralateral negativa.",
      "o tumor seja boderline nos estádios I a III.",
      "o tumor boderline tenha biópsia contralateral negativa."
    ],
    "correctAnswer": 3,
    "explanation": "Tumores ovarianos borderline acometem mulheres jovens e têm excelente prognóstico. A cirurgia com preservação da fertilidade (salpingo-ooforectomia unilateral ou cistectomia, preservando útero e ovário contralateral, com estadiamento e retirada dos implantes peritoneais) é aceita em todos os estádios (I a III) em quem deseja gestar, mesmo com implantes não invasivos.",
    "commentary": "Second look (A): não é rotina e não condiciona a preservação de fertilidade.\n\nCarcinoma epitelial IA G1-3 (B): a preservação é aceita no estádio IA (e IC1) de baixo grau (G1-G2); para G3, é controversa. Biópsia contralateral de ovário normal não é recomendada.\n\nTumor germinativo com biópsia contralateral negativa (C): nos germinativos a preservação é possível mesmo em estádios avançados, e a biópsia de ovário contralateral aparentemente normal é desaconselhada.\n\nBorderline com biópsia contralateral negativa (E): biópsia de ovário normal não é exigida (risco de aderências e infertilidade).",
    "reference": "FEBRASGO – Protocolo: Câncer de ovário; ESMO-ESGO Consensus on ovarian cancer, 2019",
    "tags": [
      "tumor borderline de ovário",
      "preservação da fertilidade",
      "câncer de ovário"
    ],
    "tip": "Borderline: cirurgia conservadora possível em qualquer estádio."
  },
  {
    "id": "iscmsp2026-69",
    "topography": "5.1",
    "topic": "Mioma uterino",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 45 anos de idade, nuligesta, realizou uma ultrassonografia transvaginal e observou que no laudo estava descrito um mioma uterino FIGO 7. A orientação mais adequada para essa paciente é indicar que se trata de um nódulo uterino",
    "options": [
      "intramural hipervascularizado.",
      "que pode causar dismenorreia secundária.",
      "que pode levar a hemorragias repentinas.",
      "que contraindica a terapia hormonal.",
      "subseroso pediculado assintomático."
    ],
    "correctAnswer": 4,
    "explanation": "Na classificação FIGO (PALM-COEIN) dos leiomiomas: 0 = submucoso pediculado; 1 e 2 = submucosos; 3, 4 e 5 = intramurais; 6 = subseroso com < 50% intramural; 7 = subseroso pediculado; 8 = outros (cervical, parasita). O FIGO 7 é subseroso pediculado, em geral assintomático, sem relação com sangramento menstrual.",
    "commentary": "Intramural hipervascularizado (A): intramural é FIGO 3–5; a vascularização não define a classificação.\n\nDismenorreia secundária (B) e hemorragia súbita (C): miomas com componente submucoso/intramural é que causam sangramento e dor; o pediculado subseroso pode torcer, mas raramente.\n\nContraindica terapia hormonal (D): a presença de mioma não contraindica hormônios.",
    "reference": "Munro MG et al. – FIGO classification system (PALM-COEIN) for causes of abnormal uterine bleeding, 2011/2018; FEBRASGO – Miomatose uterina",
    "tags": [
      "mioma uterino",
      "classificação FIGO",
      "PALM-COEIN"
    ],
    "tip": "FIGO 0 submucoso pediculado … FIGO 7 subseroso pediculado."
  },
  {
    "id": "iscmsp2026-70",
    "topography": "5.1",
    "topic": "Climatério e menopausa",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 52 anos de idade, refere fogachos e sudorese noturna há 6 meses. Refere secura vaginal e dispareunia de penetração. É sobrevivente de câncer de mama, faz uso de anastrozol. Nega outras comorbidades. A conduta mais adequada, dentre as abaixo, é",
    "options": [
      "Testosterona transdérmica e estriol vaginal.",
      "Óleo de primolis oral e hidratante vaginal.",
      "Progesterona transdérmica e lubrificante vaginal.",
      "Tibolona oral e estradiol vaginal.",
      "Desvenlafaxina oral e promestrieno vaginal."
    ],
    "correctAnswer": 4,
    "explanation": "Sobrevivente de câncer de mama em uso de inibidor de aromatase, com sintomas vasomotores e síndrome geniturinária: a terapia hormonal sistêmica (estrogênio, tibolona) é contraindicada. Para fogachos usam-se não hormonais — ISRS/IRSN (venlafaxina/desvenlafaxina; evitar paroxetina/fluoxetina com tamoxifeno), gabapentina, fezolinetanto. Para a atrofia vaginal, hidratantes e lubrificantes são primeira linha; o promestrieno vaginal, estrogênio de absorção sistêmica mínima, é aceito pela banca como opção para sintomas refratários.",
    "commentary": "Testosterona transdérmica e estriol (A): testosterona pode ser aromatizada e não trata fogachos; sem indicação.\n\nÓleo de prímula (B): sem eficácia comprovada para fogachos.\n\nProgesterona transdérmica (C): sem eficácia comprovada e com segurança incerta em câncer de mama.\n\nTibolona (D): aumenta recorrência de câncer de mama (estudo LIBERATE) — contraindicada.\n\nObservação: mesmo estrogênio vaginal em usuárias de inibidor de aromatase é tema discutido; deve ser decidido com o oncologista.",
    "reference": "FEBRASGO – Manejo dos sintomas climatéricos em sobreviventes de câncer de mama; The North American Menopause Society – Nonhormone therapy position statement, 2023",
    "tags": [
      "climatério",
      "câncer de mama",
      "fogachos",
      "síndrome geniturinária da menopausa"
    ],
    "tip": "Câncer de mama: fogacho com IRSN/gabapentina; tibolona e TH sistêmica proibidas."
  },
  {
    "id": "iscmsp2026-71",
    "topography": "5.2",
    "topic": "Diagnóstico de gravidez",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 26 anos de idade, refere ter menstruado normalmente há 50 dias, apresenta mamas doloridas, náuseas e cólica em baixo ventre há 10 dias. Exame: abdome sem alterações, útero de tamanho normal, anexos palpáveis e indolores, conteúdo vaginal aumentado, esbranquiçado e sem odor. Nesse momento, dentre as condutas abaixo, está indicado realizar:",
    "options": [
      "Teste imunológico de urina para ß-hCG.",
      "Dosagem sérica de FSH e LH.",
      "Ultrassonografia pélvica.",
      "Dosagem sérica de prolactina e progesterona.",
      "Pesquisa de hiperandrogenismo."
    ],
    "correctAnswer": 0,
    "explanation": "Mulher em idade reprodutiva com atraso menstrual (50 dias desde a última menstruação), mastalgia, náuseas e cólica: o primeiro passo é confirmar ou afastar gravidez com β-hCG — o teste urinário imunológico é rápido, barato e sensível a partir do atraso. O exame físico normal não exclui gestação inicial.",
    "commentary": "FSH e LH (B), prolactina e progesterona (D) e pesquisa de hiperandrogenismo (E): fazem parte da investigação de amenorreia secundária, mas apenas depois de excluir gravidez.\n\nUltrassonografia pélvica (C): útil depois do β-hCG positivo, para localizar a gestação.",
    "reference": "FEBRASGO – Protocolo: Amenorreia secundária, 2021",
    "tags": [
      "atraso menstrual",
      "beta-hCG",
      "diagnóstico de gravidez",
      "amenorreia secundária"
    ],
    "tip": "Amenorreia em mulher fértil: primeiro β-hCG."
  },
  {
    "id": "iscmsp2026-72",
    "topography": "5.2",
    "topic": "Infecções na gestação",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta na 24ª semana de gestação, previamente hígida, faz exame de VDRL com resultado 1:16 e tem o teste treponêmico reagente. Refere não ter usado nenhum antibiótico nos 6 meses antes de engravidar. Tem parceiro fixo há 1 ano. Nesse caso está indicada",
    "options": [
      "ceftriaxona 1 g intramuscular por 10 dias.",
      "penicilina benzatina 2.400.000 Ul intramuscular, 1x/semana por 3 semanas.",
      "penicilina benzatina 2.400.000 Ul intramuscular, dose única.",
      "penicilina cristalina 18 a 24 milhões Ul dose diária por 10 dias.",
      "coleta de líquido cefalorraquidiano para indicar o tratamento."
    ],
    "correctAnswer": 1,
    "explanation": "Gestante com VDRL 1:16 e treponêmico reagente, sem tratamento prévio e sem saber quando se infectou: sífilis latente de duração ignorada (sem lesões), tratada como sífilis tardia — penicilina G benzatina 2,4 milhões UI IM semanal por 3 semanas (total 7,2 milhões UI), com intervalo máximo de 9 dias entre doses na gestante. Tratar também o parceiro e seguir com VDRL mensal.",
    "commentary": "Ceftriaxona (A): não é considerada tratamento adequado na gestação para prevenir sífilis congênita.\n\nBenzatina dose única (C): só para sífilis recente (< 1 ano) documentada.\n\nPenicilina cristalina 10 dias (D): esquema da neurossífilis.\n\nPunção lombar (E): indicada se houver sinais neurológicos/oculares; não é rotina para iniciar tratamento.",
    "reference": "Ministério da Saúde – PCDT para Prevenção da Transmissão Vertical de HIV, Sífilis e Hepatites Virais, 2022",
    "tags": [
      "sífilis na gestação",
      "sífilis latente",
      "penicilina benzatina",
      "pré-natal"
    ],
    "tip": "Sífilis de duração ignorada: benzatina 2,4 milhões × 3 semanas."
  },
  {
    "id": "iscmsp2026-73",
    "topography": "11",
    "topic": "Aleitamento materno",
    "module": "Ginecologia e Obstetrícia",
    "text": "O aleitamento materno é liberado sem restrições para mães que",
    "options": [
      "apresentam infecção por HTLV I/II.",
      "apresentam tuberculose pulmonar ativa não tratada.",
      "estão em uso de varfarina.",
      "apresentam infecção por HIV.",
      "estão em tratamento com quimioterapia antineoplásica."
    ],
    "correctAnswer": 2,
    "explanation": "A varfarina é compatível com a amamentação: passa em quantidade desprezível para o leite e não altera a coagulação do lactente. Já HTLV I/II e HIV contraindicam o aleitamento no Brasil, a quimioterapia antineoplásica contraindica durante o tratamento e a tuberculose bacilífera não tratada exige separação temporária/precauções (o leite pode ser ordenhado).",
    "commentary": "HTLV (A) e HIV (D): contraindicação absoluta pela transmissão pelo leite (no Brasil, com acesso à fórmula).\n\nTuberculose ativa não tratada (B): a mãe bacilífera deve usar máscara e tratar-se; até a negativação o contato é restrito — não é 'sem restrições'.\n\nQuimioterapia (E): drogas citotóxicas contraindicam o aleitamento.",
    "reference": "Ministério da Saúde – Amamentação e uso de medicamentos e outras substâncias, 2ª ed. (2010); SBP – Aleitamento materno e medicamentos",
    "tags": [
      "aleitamento materno",
      "varfarina",
      "contraindicações à amamentação"
    ],
    "tip": "Varfarina e heparina: pode amamentar; HIV e HTLV: não."
  },
  {
    "id": "iscmsp2026-74",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Ginecologia e Obstetrícia",
    "text": "Primigesta, 30 anos de idade, com gestação gemelar dicoriônica e diamniótica, confirmada em ultrassonografia precoce, está com 33 semanas, com crescimento adequado para ambos os fetos, que se encontram em apresentação pélvica. A conduta mais adequada é",
    "options": [
      "iniciar corticoide para maturação pulmonar e indicar parto na 34ª semana.",
      "resolver a gestação com 36 semanas.",
      "cesárea eletiva com 39 semanas.",
      "seguir até 38 semanas, com avaliação seriada.",
      "aguardar o trabalho de parto espontâneo e realizar cesárea nesse momento."
    ],
    "correctAnswer": 3,
    "explanation": "Gestação gemelar dicoriônica-diamniótica sem complicações: recomenda-se resolução entre 37 e 38 semanas e 6 dias (ACOG: 38 0/7 a 38 6/7), com vigilância ultrassonográfica seriada do crescimento. A via com o primeiro gemelar pélvico é cesárea, mas isso se programa no termo.",
    "commentary": "Corticoide e parto com 34 semanas (A) e resolver com 36 semanas (B): antecipação sem indicação aumenta morbidade neonatal; 36 semanas é o momento para monocoriônicas-diamnióticas não complicadas.\n\nCesárea eletiva com 39 semanas (C): após 38 semanas aumenta o risco de óbito fetal em gêmeos.\n\nAguardar trabalho de parto espontâneo (E): não se recomenda passar de 38 semanas.",
    "reference": "FEBRASGO – Protocolo: Gestação gemelar, 2021; ACOG Practice Bulletin nº 231 – Multifetal Gestations, 2021",
    "tags": [
      "gestação gemelar",
      "dicoriônica",
      "momento do parto"
    ],
    "tip": "Gêmeos DC/DA: parto 37–38 semanas; MC/DA: 34–37; MC/MA: 32–34."
  },
  {
    "id": "iscmsp2026-75",
    "topography": "14",
    "topic": "Emergências obstétricas",
    "module": "Ginecologia e Obstetrícia",
    "text": "Durante a cesárea, gestante de 41 anos de idade, com 39 semanas, apresenta dispneia súbita, cianose, e hipotensão importante. O diagnóstico mais provável, dentre os abaixo, é",
    "options": [
      "atonia uterina.",
      "tromboembolismo pulmonar.",
      "infarto agudo do miocárdio.",
      "anafilaxia.",
      "embolia amniótica."
    ],
    "correctAnswer": 4,
    "explanation": "Colapso súbito durante a cesárea — dispneia, cianose/hipóxia e hipotensão grave — é a apresentação clássica da embolia por líquido amniótico, frequentemente seguida de coagulopatia (CIVD) e parada cardíaca. Idade materna avançada e cesárea são fatores de risco. Tratamento de suporte (via aérea, suporte hemodinâmico, reposição de hemocomponentes).",
    "commentary": "Atonia uterina (A): causa hemorragia pós-parto, não insuficiência respiratória súbita com cianose.\n\nTEP (B): é diferencial, porém mais típico no puerpério; a tríade súbita intraparto/cesárea aponta para embolia amniótica.\n\nIAM (C): dor torácica e alterações isquêmicas, raro e menos típico.\n\nAnafilaxia (D): pode causar choque, mas cursa com urticária, broncoespasmo e relação com droga.",
    "reference": "Society for Maternal-Fetal Medicine – Amniotic fluid embolism: diagnosis and management, 2016; FEBRASGO – Emergências obstétricas",
    "tags": [
      "embolia amniótica",
      "colapso materno",
      "cesárea",
      "emergência obstétrica"
    ],
    "tip": "Colapso súbito no parto/cesárea (hipóxia + choque + CIVD) = embolia amniótica."
  },
  {
    "id": "iscmsp2026-76",
    "topography": "5.1",
    "topic": "Infertilidade",
    "module": "Ginecologia e Obstetrícia",
    "text": "Em uma mulher de 23 anos de idade, com ciclos regulares de 28 dias, o pico de LH ocorre",
    "options": [
      "na metade da fase lútea.",
      "na metade da fase folicular.",
      "no início da fase folicular.",
      "no meio do ciclo, entre fase folicular e lútea.",
      "no final da fase lútea."
    ],
    "correctAnswer": 3,
    "explanation": "No ciclo de 28 dias, o pico de LH ocorre no meio do ciclo (~14º dia), na transição entre as fases folicular e lútea, desencadeado pelo pico de estradiol do folículo dominante (feedback positivo); a ovulação ocorre cerca de 34–36 h após o início do pico (10–12 h após o pico).",
    "commentary": "Metade da fase lútea (A): é quando a progesterona atinge seu pico.\n\nMetade (B) e início da fase folicular (C): o FSH sobe no início da fase folicular para recrutar folículos.\n\nFinal da fase lútea (E): queda de estrogênio e progesterona leva à menstruação.",
    "reference": "Speroff L, Fritz MA – Clinical Gynecologic Endocrinology and Infertility, 9ª ed.",
    "tags": [
      "ciclo menstrual",
      "pico de LH",
      "ovulação",
      "fisiologia"
    ],
    "tip": "Pico de LH = meio do ciclo → ovulação 10–12 h depois do pico."
  },
  {
    "id": "iscmsp2026-77",
    "topography": "10",
    "topic": "Infecções sexualmente transmissíveis",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 26 anos de idade, apresenta verrugas genitais acinzentadas, aveludadas, de aspecto em couve-flor na vulva, com extensão de 2 cm há 3 meses. A conduta inicial é",
    "options": [
      "cauterizar as lesões.",
      "ressecção cirúrgica das lesões.",
      "prescrever imiquimode oral.",
      "vacinar contra HPV.",
      "realizar vulvoscopia com biópsia."
    ],
    "correctAnswer": 0,
    "explanation": "Verrugas genitais (condilomas acuminados) típicas, em couve-flor, pequenas e localizadas: o diagnóstico é clínico, e o tratamento pode ser feito com métodos destrutivos — ácido tricloroacético (ATA 80–90%, cauterização química), crioterapia ou eletrocauterização — ou com imunomoduladores tópicos (imiquimode creme, podofilotoxina). Para lesões de 2 cm, a banca indicou cauterização.",
    "commentary": "Ressecção cirúrgica (B): reservada a lesões extensas ou refratárias.\n\nImiquimode oral (C): o imiquimode é de uso tópico (creme a 5%).\n\nVacinar contra HPV (D): a vacina não trata lesões existentes (pode ser indicada para prevenção de outros tipos, mas não é a conduta inicial).\n\nVulvoscopia com biópsia (E): indicada em lesões atípicas (pigmentadas, endurecidas, ulceradas), refratárias ou em imunossuprimidas.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST, 2022",
    "tags": [
      "condiloma acuminado",
      "HPV",
      "verrugas genitais",
      "IST"
    ],
    "tip": "Condiloma típico: ATA, crio, eletrocautério ou imiquimode tópico."
  },
  {
    "id": "iscmsp2026-78",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Adolescente, 18 anos de idade, refere que nunca menstruou. Ao exame, observa-se IMC: 22 kg/m²; mamas desenvolvidas, pelos pubianos ausentes, vulva de aspecto normal. A hipótese diagnóstica mais provável é:",
    "options": [
      "Síndrome de Kallmann.",
      "Síndrome de insensibilidade androgênica.",
      "Disgenesia gonadal.",
      "Anomalia mülleriana.",
      "Síndrome de Rokitansky."
    ],
    "correctAnswer": 1,
    "explanation": "Amenorreia primária com mamas desenvolvidas, pelos pubianos e axilares ausentes e genitália externa feminina normal: síndrome de insensibilidade androgênica completa (46,XY, testículos, sem útero, vagina curta em fundo cego). A testosterona é aromatizada em estradiol (mamas), mas não age por defeito do receptor androgênico (sem pelos).",
    "commentary": "Síndrome de Kallmann (A): hipogonadismo hipogonadotrófico com anosmia — sem desenvolvimento mamário.\n\nDisgenesia gonadal (C): sem estrogênio, as mamas não se desenvolvem.\n\nAnomalia mülleriana (D) e síndrome de Rokitansky (E): ausência de útero/vagina com ovários normais — mamas e pelos normais (os androgênios adrenais e ovarianos agem).",
    "reference": "FEBRASGO – Protocolo: Amenorreia primária, 2021",
    "tags": [
      "amenorreia primária",
      "insensibilidade androgênica",
      "distúrbios da diferenciação sexual"
    ],
    "tip": "Mamas presentes + pelos ausentes = insensibilidade androgênica; mamas e pelos presentes sem útero = Rokitansky."
  },
  {
    "id": "iscmsp2026-79",
    "topography": "10",
    "topic": "Infecções sexualmente transmissíveis",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 25 anos de idade, procura o pronto-socorro com queixa de lesão dolorosa na vulva, que apareceu há 2 dias. Ao exame, encontram-se úlceras confluentes de bordas irregulares no grande lábio direito, dolorosas ao toque, com fundo purulento, medindo cerca de 2 cm. Os linfonodos inguinais direitos encontram-se aumentados e dolorosos. O agente etiológico mais provável é:",
    "options": [
      "Clamídia trachomatis.",
      "Herpes vírus 1.",
      "Haemophilus ducreyi.",
      "Treponema pallidum."
    ],
    "correctAnswer": 2,
    "explanation": "Úlceras genitais múltiplas/confluentes, dolorosas, de bordas irregulares e fundo purulento, com linfonodos inguinais dolorosos de aparecimento rápido: cancro mole, causado pelo Haemophilus ducreyi. Tratamento: azitromicina 1 g VO dose única ou ceftriaxona 250 mg IM; drenar bubões flutuantes por punção.",
    "commentary": "Chlamydia trachomatis (A): linfogranuloma venéreo começa com lesão pequena e indolor que some; o bubão predomina, com fistulização em 'bico de regador'.\n\nHerpes vírus (B): vesículas agrupadas que evoluem para úlceras rasas, limpas e dolorosas.\n\nTreponema pallidum (D): cancro duro único, indolor, de base endurecida e fundo limpo, com linfonodo indolor.",
    "reference": "Ministério da Saúde – PCDT para Atenção Integral às Pessoas com IST, 2022",
    "tags": [
      "cancro mole",
      "infecção por Haemophilus ducreyi",
      "úlcera genital",
      "IST"
    ],
    "tip": "Úlcera dolorosa de fundo sujo + bubão doloroso = cancro mole."
  },
  {
    "id": "iscmsp2026-80",
    "topography": "5.1",
    "module": "Ginecologia e Obstetrícia",
    "text": "Mulher, 42 anos de idade, assintomática, faz mamografia que mostrou microcalcificações agrupadas e pleomórficas no quadrante superior externo, com cerca de 1 cm de extensão. A biópsia por mamotomia foi compatível com carcinoma ductal in situ. Nesse momento, indica-se",
    "options": [
      "mastectomia simples.",
      "hormonioterapia neoadjuvante.",
      "radioterapia exclusiva.",
      "cirurgia conservadora e radioterapia.",
      "setorectomia com biópsia de linfonodo sentinela."
    ],
    "correctAnswer": 3,
    "explanation": "Carcinoma ductal in situ pequeno (~1 cm), detectado por microcalcificações: o tratamento padrão é cirurgia conservadora (setorectomia/quadrantectomia com margens livres, guiada por marcação) seguida de radioterapia, que reduz a recidiva local. Hormonioterapia (tamoxifeno ou inibidor de aromatase) pode ser associada se receptor hormonal positivo.",
    "commentary": "Mastectomia simples (A): reservada a CDIS extenso/multicêntrico ou contraindicação à radioterapia.\n\nHormonioterapia neoadjuvante (B): não é conduta para CDIS.\n\nRadioterapia exclusiva (C): o CDIS deve ser retirado cirurgicamente.\n\nSetorectomia com linfonodo sentinela (E): o sentinela no CDIS só se indica em mastectomia ou suspeita de invasão.",
    "reference": "NCCN Guidelines – Breast Cancer (DCIS), 2024; Sociedade Brasileira de Mastologia",
    "tags": [
      "carcinoma ductal in situ",
      "cirurgia conservadora",
      "radioterapia",
      "câncer de mama"
    ],
    "tip": "CDIS: cirurgia conservadora + radioterapia; sem linfonodo sentinela."
  },
  {
    "id": "iscmsp2026-81",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Um dos princípios doutrinários do Sistema Único de Saúde (SUS), de acordo com a Lei nº 8.080/1990, que define a organização, o funcionamento e as ações dos serviços de saúde, é",
    "options": [
      "Longitudinalidade.",
      "Integralidade.",
      "Coordenação do Cuidado.",
      "Acesso de Primeiro Contato.",
      "Orientação Comunitária."
    ],
    "correctAnswer": 1,
    "explanation": "A Lei 8.080/1990 estabelece como princípios doutrinários do SUS a universalidade de acesso, a integralidade da assistência e a igualdade/equidade. Integralidade: conjunto articulado de ações preventivas e curativas, individuais e coletivas, em todos os níveis de complexidade.",
    "commentary": "Longitudinalidade (A), coordenação do cuidado (C), acesso de primeiro contato (D) e orientação comunitária (E): são atributos da Atenção Primária segundo Starfield, não princípios doutrinários do SUS.",
    "reference": "Lei nº 8.080, de 19 de setembro de 1990, art. 7º",
    "tags": [
      "princípios do SUS",
      "integralidade",
      "lei 8.080"
    ],
    "tip": "Princípios doutrinários do SUS: universalidade, integralidade, equidade."
  },
  {
    "id": "iscmsp2026-82",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Segundo a Política Nacional de Atenção Básica (PNAB) vigente (Portaria nº 2.436/2017), a faixa de população adscrita recomendada por Equipe de Saúde da Família (eSF) ou Equipe de Atenção Básica (eAB) é de:",
    "options": [
      "2.000 a 3.500 pessoas.",
      "3.500 a 5.000 pessoas.",
      "5.000 a 6.000 pessoas.",
      "1.000 a 2.000 pessoas.",
      "6.000 a 7.000 pessoas."
    ],
    "correctAnswer": 0,
    "explanation": "A PNAB 2017 (Portaria nº 2.436/2017) recomenda população adscrita por equipe de Saúde da Família ou de Atenção Básica de 2.000 a 3.500 pessoas, podendo variar conforme vulnerabilidade, riscos e dinâmica do território (em áreas mais vulneráveis, menos pessoas por equipe).",
    "commentary": "3.500 a 5.000 (B), 5.000 a 6.000 (C), 1.000 a 2.000 (D) e 6.000 a 7.000 (E): não correspondem ao texto da PNAB; o máximo de 4.000 pessoas por equipe vinha das normas anteriores.",
    "reference": "Ministério da Saúde – Portaria nº 2.436/2017 (Política Nacional de Atenção Básica)",
    "tags": [
      "PNAB",
      "estratégia saúde da família",
      "população adscrita",
      "atenção primária"
    ],
    "tip": "PNAB 2017: 2.000 a 3.500 pessoas por equipe."
  },
  {
    "id": "iscmsp2026-83",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "De acordo com a classificação de Barbara Starfield, amplamente utilizada pelo Ministério da Saúde para definir a qualidade da Atenção Primária à Saúde (APS), são denominados atributos derivados:",
    "options": [
      "Acesso de Primeiro Contato e Longitudinalidade.",
      "Integralidade e Coordenação do Cuidado.",
      "Acessibilidade e Equidade.",
      "Orientação Familiar e Competência Cultural.",
      "Escuta qualificada e Universalidade do Cuidado."
    ],
    "correctAnswer": 3,
    "explanation": "Starfield divide os atributos da APS em essenciais — acesso de primeiro contato, longitudinalidade, integralidade e coordenação do cuidado — e derivados — orientação familiar, orientação comunitária e competência cultural.",
    "commentary": "Acesso de primeiro contato e longitudinalidade (A) e integralidade e coordenação (B): são atributos essenciais.\n\nAcessibilidade e equidade (C) e escuta qualificada e universalidade (E): não compõem a lista de atributos de Starfield.",
    "reference": "Starfield B – Atenção Primária: equilíbrio entre necessidades de saúde, serviços e tecnologia, 2002",
    "tags": [
      "atributos da APS",
      "atributos de Starfield",
      "competência cultural",
      "orientação familiar"
    ],
    "tip": "Derivados: orientação familiar, orientação comunitária, competência cultural."
  },
  {
    "id": "iscmsp2026-84",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Na Atenção Primária à Saúde (APS), um dos principais atributos que o médico deve praticar para garantir o cuidado adequado de seus pacientes é a Longitudinalidade. Segundo a PNAB 2017, a melhor definição, entre as seguintes, para longitudinalidade é",
    "options": [
      "a capacidade da APS de resolver a grande maioria dos problemas de saúde da população, utilizando e articulando diferentes tecnologias de cuidado.",
      "a continuidade da relação de cuidado, com construção de responsabilização entre profissionais e usuários ao longo do tempo e de modo permanente e consistente.",
      "a definição da população que está presente no território da UBS, permitindo o planejamento e a programação descentralizada das ações de saúde para um grupo específico.",
      "o desenvolvimento de ações de cuidado de forma singularizada, que auxilie as pessoas a desenvolverem a confiança necessária para gerir e tomar decisões sobre sua própria saúde.",
      "o processo de elaboração, acompanhamento e organização do fluxo dos usuários entre os pontos de atenção das Redes de Atenção à Saúde (RAS)."
    ],
    "correctAnswer": 1,
    "explanation": "Pela PNAB 2017, longitudinalidade do cuidado é a continuidade da relação de cuidado, com construção de vínculo e responsabilização entre profissionais e usuários ao longo do tempo e de modo permanente e consistente, acompanhando os efeitos das intervenções e evitando a perda de referências.",
    "commentary": "Resolver a maioria dos problemas (A): descreve a resolutividade.\n\nDefinir a população do território (C): é a territorialização/adscrição.\n\nAções singularizadas para autonomia (D): refere-se ao cuidado centrado na pessoa/autocuidado apoiado.\n\nOrganizar o fluxo entre pontos da RAS (E): é a coordenação do cuidado/ordenação da rede.",
    "reference": "Ministério da Saúde – Portaria nº 2.436/2017 (PNAB), diretrizes",
    "tags": [
      "longitudinalidade",
      "PNAB",
      "atenção primária",
      "vínculo"
    ],
    "tip": "Longitudinalidade = vínculo e responsabilização ao longo do tempo."
  },
  {
    "id": "iscmsp2026-85",
    "topography": "15",
    "topic": "Epidemiologia",
    "module": "Saúde Coletiva",
    "text": "O Coeficiente de Mortalidade Infantil é um dos principais indicadores das condições de vida e saúde de uma população. De acordo com o Ministério da Saúde e o Comitê de Prevenção do Óbito Infantil, a fórmula correta para o seu cálculo em um determinado local e ano é:",
    "options": [
      "(Nº de óbitos em menores de 5 anos / Nº total de nascidos vivos) x 1.000.",
      "(Nº de óbitos em menores de 1 ano / População total) x 100.000.",
      "(Nº de óbitos em menores de 1 ano / Nº total de nascidos vivos) x 1.000.",
      "(Nº de óbitos maternos / Nº total de nascidos vivos) x 100.000.",
      "(Nº de óbitos em menores de 1 ano / Nº total de nascidos vivos) x 100.000."
    ],
    "correctAnswer": 2,
    "explanation": "Coeficiente (taxa) de mortalidade infantil = número de óbitos de menores de 1 ano de idade ÷ número de nascidos vivos, no mesmo local e ano, × 1.000.",
    "commentary": "Menores de 5 anos (A): mortalidade na infância.\n\nPopulação total × 100.000 (B): o denominador correto é nascidos vivos, e a base é 1.000.\n\nÓbitos maternos ÷ nascidos vivos × 100.000 (D): razão de mortalidade materna.\n\nBase 100.000 (E): a mortalidade infantil é expressa por 1.000 nascidos vivos.",
    "reference": "RIPSA – Indicadores básicos para a saúde no Brasil: conceitos e aplicações, 2ª ed. (2008)",
    "tags": [
      "mortalidade infantil",
      "indicadores de saúde",
      "epidemiologia"
    ],
    "tip": "TMI: óbitos < 1 ano / nascidos vivos × 1.000."
  },
  {
    "id": "iscmsp2026-86",
    "topography": "15",
    "topic": "Rastreamento",
    "module": "Saúde Coletiva",
    "text": "Uma paciente de 55 anos, assintomática, realiza sua mamografia de rastreamento conforme o protocolo do Ministério da Saúde para sua faixa etária. Ela retorna à UBS ansiosa, trazendo o resultado classificado como BI-RADS® 1, com descrição de mamas predominantemente adiposas. Entre as condutas do médico de família e comunidade abaixo, a melhor para esta paciente é:",
    "options": [
      "Solicitar uma ultrassonografia mamária complementar.",
      "Tranquilizar a paciente e manter a rotina de rastreamento.",
      "Repetir a mamografia em 6 meses.",
      "Encaminhar para mastologista para avaliação.",
      "Solicitar biópsia mamária."
    ],
    "correctAnswer": 1,
    "explanation": "BI-RADS 1 = exame negativo, sem achados. Em mulher de 55 anos, no rastreamento do Ministério da Saúde (50 a 69 anos, a cada 2 anos), a conduta é tranquilizar e manter a rotina, com nova mamografia em 2 anos. Mamas adiposas favorecem a sensibilidade da mamografia, sem necessidade de exames complementares.",
    "commentary": "Ultrassonografia complementar (A): pode ser considerada em mamas densas, não em adiposas com exame negativo.\n\nRepetir em 6 meses (C): conduta do BI-RADS 3 (provavelmente benigno).\n\nEncaminhar ao mastologista (D) e biópsia (E): indicados em BI-RADS 4 e 5.",
    "reference": "INCA – Diretrizes para a detecção precoce do câncer de mama no Brasil, 2015; ACR BI-RADS Atlas, 5ª ed.",
    "tags": [
      "rastreamento de câncer de mama",
      "mamografia",
      "BI-RADS"
    ],
    "tip": "BI-RADS 1 ou 2: rotina; 3: controle em 6 meses; 4 e 5: biópsia."
  },
  {
    "id": "iscmsp2026-87",
    "topography": "5.2",
    "topic": "Pré-natal",
    "module": "Saúde Coletiva",
    "text": "O médico de família de uma nova UBS precisa organizar os agendamentos das gestantes de baixo risco atendidas por sua equipe. Seguindo a rotina orientada pelo Ministério da Saúde e a última versão da Caderneta da Gestante, o cronograma de consultas recomendado é mensalmente até a",
    "options": [
      "36ª semana e semanalmente a partir da 36ª semana.",
      "32ª semana; quinzenalmente da 32ª até a 38ª semana; e semanalmente a partir da 38.",
      "28ª semana; quinzenalmente da 28ª até a 36ª semana; e semanalmente a partir da 36ª.",
      "28ª semana; quinzenalmente até a 36ª semana e semanalmente a partir da 36ª semana.",
      "32ª semana e quinzenalmente a partir da 32ª semana."
    ],
    "correctAnswer": 2,
    "explanation": "Pela recomendação do Ministério da Saúde e da Caderneta da Gestante, as consultas de pré-natal de risco habitual devem ser mensais até 28 semanas, quinzenais de 28 a 36 semanas e semanais a partir de 36 semanas até o parto, com no mínimo 6 consultas (a meta atual é de pelo menos 7).",
    "commentary": "Mensal até 36 (A), até 32 (B, E): não correspondem ao cronograma preconizado.\n\nMensal até 28, quinzenal até 36 e semanal após 36 (D): o texto é praticamente igual ao da C — a banca considerou a C a redação completa (\"da 28ª até a 36ª\").",
    "reference": "Ministério da Saúde – Caderneta da Gestante, 8ª ed. (2024); Cadernos de Atenção Básica nº 32: Atenção ao pré-natal de baixo risco",
    "tags": [
      "pré-natal",
      "consultas de pré-natal",
      "atenção primária"
    ],
    "tip": "Pré-natal: mensal até 28, quinzenal até 36, semanal depois."
  },
  {
    "id": "iscmsp2026-88",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Durante uma ação de vigilância em saúde, uma equipe da Estratégia Saúde da Família identificou que, em uma determinada comunidade, há alta prevalência de doenças respiratórias em crianças menores de 5 anos. Observou-se que estas famílias vivem em moradias com pouca ventilação, em área próxima a um lixão, e que a maioria dos responsáveis possui baixa escolaridade e renda instável. Com base no modelo de Dahlgren e Whitehead (1991) e no conceito de determinantes sociais da saúde, analise as afirmativas a seguir:\n\nI. As condições de moradia e exposição ambiental são determinantes intermediários da saúde, que influenciam diretamente o risco de adoecimento.\n\nII. A baixa escolaridade e a renda insuficiente são determinantes estruturais, pois condicionam oportunidades e acesso a recursos de saúde.\n\nIII. O fato de as crianças apresentarem doenças respiratórias está relacionado apenas a fatores individuais e biológicos.\n\nIV. As ações intersetoriais são fundamentais para modificar os determinantes identificados e promover equidade em saúde.\n\nEstá correto o que se afirma em",
    "options": [
      "I, III e IV, apenas.",
      "II e IV, apenas.",
      "I, II e IV, apenas.",
      "I, II, III e IV.",
      "I e III, apenas."
    ],
    "correctAnswer": 2,
    "explanation": "No modelo de Dahlgren e Whitehead (e na leitura da OMS sobre determinantes sociais), condições de moradia e exposição ambiental são determinantes intermediários (condições de vida e trabalho), que atuam diretamente no risco de adoecer (I correta). Escolaridade e renda são determinantes estruturais/sociais que definem posição social e acesso a recursos (II correta). A doença respiratória não depende só de fatores individuais e biológicos (III falsa). Ações intersetoriais (saneamento, habitação, educação, renda) são essenciais para atuar sobre esses determinantes e promover equidade (IV correta).",
    "commentary": "Alternativas com a afirmativa III (A, D, E): a III é falsa por reduzir o adoecimento a fatores individuais.\n\nII e IV apenas (B): deixa de fora a afirmativa I, que está correta.",
    "reference": "Comissão Nacional sobre Determinantes Sociais da Saúde – As causas sociais das iniquidades em saúde no Brasil, 2008; Dahlgren G, Whitehead M, 1991",
    "tags": [
      "determinantes sociais da saúde",
      "modelo de Dahlgren e Whitehead",
      "intersetorialidade",
      "equidade"
    ],
    "tip": "DSS: estrutura (renda, escolaridade) → condições de vida → comportamento → indivíduo."
  },
  {
    "id": "iscmsp2026-89",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Durante uma consulta de acompanhamento em uma UBS com Estratégia de Saúde da Família, o médico residente atende Dona Helena, 63 anos, hipertensa, que relata aumento da pressão arterial e insônia desde que passou a cuidar do marido, recentemente diagnosticado com Alzheimer. A paciente demonstra cansaço e chora ao falar sobre a rotina de cuidados. O profissional decide utilizar instrumentos de abordagem familiar para compreender melhor o contexto. No genograma, identifica que Helena mora com o marido e um filho adulto que pouco participa dos cuidados. No APGAR familiar, o escore é baixo, principalmente nos itens de participação e apoio. Com base nos princípios da Medicina de Família e Comunidade e no uso desses instrumentos, entre as opções abaixo, a melhor conduta para este caso é:",
    "options": [
      "Focar o atendimento na hipertensão arterial, ajustando a medicação conforme protocolos clínicos.",
      "Utilizar as informações coletadas para elaborar um plano de cuidado que envolva todos os membros da família.",
      "Encaminhar a paciente para avaliação psiquiátrica, devido a seu sofrimento emocional.",
      "Reforçar orientações de adesão ao tratamento medicamentoso e iniciar antidepressivo.",
      "Solicitar que o filho assuma o cuidado dos pais devido a vulnerabilidade destes, independente dos desejos pessoais."
    ],
    "correctAnswer": 1,
    "explanation": "Dona Helena tem sobrecarga de cuidadora (crise familiar não normativa: adoecimento do marido), com repercussão na pressão e no sono. O genograma e o APGAR familiar mostram baixa participação e apoio do filho. Pelos princípios da MFC, as informações devem ser usadas para construir um plano de cuidado que envolva a família (conferência familiar, divisão de tarefas, rede de apoio), cuidando também da cuidadora.",
    "commentary": "Focar apenas na hipertensão (A) e só reforçar adesão e iniciar antidepressivo (D): ignoram o contexto familiar que motiva o quadro.\n\nEncaminhar ao psiquiatra (C): o sofrimento é manejável na APS; encaminhar fragmenta o cuidado.\n\nImpor ao filho o cuidado (E): a decisão deve ser compartilhada, respeitando autonomia dos membros.",
    "reference": "Gusso G, Lopes JMC – Tratado de Medicina de Família e Comunidade, 2ª ed. (abordagem familiar); Ministério da Saúde – Guia prático do cuidador, 2008",
    "tags": [
      "abordagem familiar",
      "APGAR familiar",
      "genograma",
      "sobrecarga do cuidador"
    ],
    "tip": "Instrumentos de abordagem familiar servem para construir um plano com a família."
  },
  {
    "id": "iscmsp2026-90",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Em uma Unidade de Saúde da Família (USF), durante um turno de atendimento, uma usuária procura o serviço relatando dor abdominal leve há três dias, sem febre, vômitos ou alteração importante do estado geral. Enquanto aguarda, outro paciente chega apresentando dor torácica súbita e sudorese intensa. Diante dessa situação, o enfermeiro responsável pelo acolhimento com classificação de risco deve agir conforme os princípios da Atenção Primária à Saúde e da Política Nacional de Humanização (PNH). Entre as opções abaixo, a conduta mais adequada neste momento é:",
    "options": [
      "Atender os usuários por ordem de chegada, garantindo isonomia.",
      "Orientar procurarem a UPA, uma vez que a UBS não atende estes tipos de casos.",
      "Solicitar que ambos aguardem a triagem médica.",
      "Encaminhar imediatamente o paciente com dor torácica para avaliação médica.",
      "Realizar acolhimento de casos previamente agendados e reagendar os de procura espontânea."
    ],
    "correctAnswer": 3,
    "explanation": "O acolhimento com classificação de risco (PNH) organiza o atendimento pela gravidade, não pela ordem de chegada. Dor torácica súbita com sudorese sugere síndrome coronariana aguda: o paciente deve ser levado imediatamente para avaliação médica (ECG em até 10 minutos) e estabilização, acionando o SAMU se necessário. A UBS também atende urgências e faz o primeiro atendimento.",
    "commentary": "Ordem de chegada (A): contraria a classificação de risco.\n\nOrientar procurar a UPA (B): a UBS deve acolher e prestar o primeiro atendimento; encaminhar sem avaliar expõe o paciente a risco.\n\nAmbos aguardarem triagem médica (C): atrasa o atendimento do caso grave.\n\nAtender apenas agendados (E): a demanda espontânea faz parte do acesso na APS.",
    "reference": "Ministério da Saúde – Cadernos de Atenção Básica nº 28: Acolhimento à demanda espontânea, vol. I e II (2013); Política Nacional de Humanização",
    "tags": [
      "acolhimento",
      "classificação de risco",
      "política nacional de humanização",
      "dor torácica"
    ],
    "tip": "Acolhimento com classificação de risco: gravidade antes da ordem de chegada."
  },
  {
    "id": "iscmsp2026-91",
    "topography": "15",
    "topic": "Imunização",
    "module": "Saúde Coletiva",
    "text": "Durante uma ação de vacinação em uma Unidade de Saúde da Família, o enfermeiro observa três situações distintas:\n\nI. Uma adolescente de 13 anos comparece para atualização da caderneta, sem registro da vacina HPV.\n\nII. Um idoso de 70 anos, com doença pulmonar crônica, solicita a vacina contra influenza.\n\nIII. Uma criança de 1 ano e 3 meses apresentou febre e irritabilidade leve por 24 horas após receber a vacina tríplice viral (sarampo, caxumba e rubéola). Com base nas recomendações do Programa Nacional de Imunizações (PNI) e no manejo adequado de eventos adversos pós vacinação, qual é a conduta mais apropriada da equipe de saúde?",
    "options": [
      "Administrar apenas uma dose de HPV na adolescente, pois ela já ultrapassou a faixa etária ideal; adiar a vacina contra influenza por causa da doença pulmonar; e notificar a febre como evento adverso grave.",
      "Iniciar o esquema de HPV com duas doses na adolescente; aplicar a vacina contra influenza no idoso; e orientar a família que febre leve pós-vacinal é um evento esperado, sem necessidade de notificação.",
      "Iniciar o esquema de HPV com três doses na adolescente; encaminhar o idoso para avaliação médica antes da vacina; e suspender futuras doses de tríplice viral.",
      "Aplicar dose única de HPV; vacinar o idoso se não apresentar sintomas gripais; e considerar o evento adverso como contraindicação definitiva à tríplice viral.",
      "Aguardar o próximo calendário nacional de campanhas antes de realizar qualquer vacinação, garantindo que todos os usuários recebam vacinas simultaneamente."
    ],
    "correctAnswer": 1,
    "explanation": "Situação I: adolescente de 13 anos sem HPV deve ser vacinada (9–14 anos). Situação II: idoso com doença pulmonar crônica tem indicação prioritária de influenza. Situação III: febre e irritabilidade leves após a tríplice viral são eventos adversos esperados, não graves, que não contraindicam doses futuras e não exigem notificação (só eventos graves, raros ou inusitados). A alternativa B é a única coerente nos três pontos — mas ela fala em 'duas doses' de HPV, esquema anterior a 2024.",
    "commentary": "Dose única por ultrapassar a faixa ideal, adiar influenza e notificar febre como grave (A): 13 anos está na faixa; a doença pulmonar é indicação, não contraindicação; febre leve não é grave.\n\nTrês doses, avaliação médica antes da vacina e suspender tríplice viral (C): três doses só para imunossuprimidos; o evento não contraindica a vacina.\n\nEvento adverso como contraindicação definitiva (D): incorreto, embora a dose única de HPV seja o esquema atual.\n\nAguardar campanha (E): vacinação de rotina não depende de campanha.\n\nObservação: desde 2024 o Ministério da Saúde adota dose única de HPV para 9–14 anos; a alternativa B traz o esquema antigo, mas é a única sem erro nas outras duas situações.",
    "reference": "Ministério da Saúde – Calendário Nacional de Vacinação 2024; Manual de Vigilância Epidemiológica de Eventos Supostamente Atribuíveis à Vacinação ou Imunização (ESAVI), 4ª ed.",
    "tags": [
      "vacina HPV",
      "influenza",
      "eventos adversos pós-vacinação",
      "imunizações"
    ],
    "tip": "Febre leve pós-vacina é esperada e não contraindica as próximas doses."
  },
  {
    "id": "iscmsp2026-92",
    "topography": "8",
    "topic": "Diabetes mellitus tipo 1 e 2",
    "module": "Clínica Médica",
    "text": "Durante o seguimento na Atenção Primária, Dona Lúcia, 67 anos, é acompanhada pela equipe de Saúde da Família. Ela tem diabetes mellitus tipo 2 há 10 anos e hipertensão arterial sistêmica há 12 anos. Faz uso de losartana 50 mg 2x/dia, hidroclorotiazida 25 mg/dia, metformina 850 mg 2x/dia e sinvastatina 20 mg à noite. Refere adesão irregular à dieta e atividade física. Nega tabagismo. Últimos exames e dados clínicos: PA: 138 x 84 mmHg; IMC: 32 kg/m²; HbA1c: 7,8%; LDL: 118 mg/dL; Microalbuminúria: positiva; Creatinina: 1,0 mg/dL; CG: sem alterações isquêmicas. Considerando as Diretrizes Brasileiras de HAS e DM (SBC, SBD e Ministério da Saúde) e as recomendações da APS, é INCORRETO afirmar:",
    "options": [
      "Apesar do controle pressórico adequado, a presença de microalbuminúria e DM2 de longa data caracteriza Dona Lúcia como paciente de alto risco cardiovascular, devendo intensificar o controle glicêmico e lipídico.",
      "A meta de HbA1c em pacientes idosos e de longa duração de diabetes pode ser menos rígida (até 8%), principalmente se houver risco de hipoglicemia ou comorbidades, o que se aplica ao caso de Dona Lúcia.",
      "A associação de losartana e hidroclorotiazida é adequada para o controle pressórico e a manutenção da sinvastatina está correta, pois o LDL atual já atinge a meta preconizada para alto risco (< 130 mg/dL).",
      "A orientação sobre adesão terapêutica e mudanças de estilo de vida (alimentação saudável, perda de peso e atividade física regular) deve ser reforçada como parte essencial do plano de cuidado longitudinal.",
      "Caso a meta glicêmica não seja atingida após otimização da metformina e medidas não farmacológicas, pode-se considerar a associação de outro antidiabético oral ou início de insulina basal, conforme protocolo clínico."
    ],
    "correctAnswer": 2,
    "explanation": "A afirmativa incorreta é a C. Dona Lúcia tem DM2 há 10 anos, HAS e albuminúria (lesão de órgão-alvo): risco cardiovascular alto. Para alto risco, a meta de LDL da SBC/SBD é < 70 mg/dL (com redução ≥ 50%); LDL de 118 mg/dL está fora da meta, e a sinvastatina 20 mg (baixa intensidade) deve ser intensificada (estatina de alta intensidade).",
    "commentary": "A (correta): microalbuminúria e DM de longa data configuram alto risco e justificam intensificar controle glicêmico e lipídico.\n\nB (correta): em idosos com doença de longa duração e comorbidades, metas de HbA1c individualizadas (até 7,5–8%) são aceitas.\n\nD (correta): mudança de estilo de vida e adesão são parte do cuidado longitudinal.\n\nE (correta): se a meta não for atingida, associa-se outro antidiabético ou insulina basal — na presença de albuminúria, preferencialmente iSGLT2.",
    "reference": "SBC – Diretriz Brasileira de Dislipidemias, 2017 (atualização 2025); SBD – Diretriz 2024: Manejo da dislipidemia e da hiperglicemia no DM2",
    "tags": [
      "diabetes mellitus tipo 2",
      "risco cardiovascular",
      "meta de LDL",
      "estatinas"
    ],
    "tip": "Diabético de alto risco: LDL < 70 mg/dL."
  },
  {
    "id": "iscmsp2026-93",
    "topography": "15",
    "topic": "Saúde da criança",
    "module": "Saúde Coletiva",
    "text": "Durante o acompanhamento de crianças na Atenção Primária à Saúde (APS), o profissional deve integrar ações de promoção, prevenção e cuidado no contexto da puericultura e no manejo de agravos comuns, como diarreia e doenças respiratórias agudas (IRA). Sobre essas ações, analise as afirmativas abaixo:\n\nI. A puericultura é o momento ideal para monitorar o crescimento e o desenvolvimento infantil, revisar o calendário vacinal, avaliar o estado nutricional e orientar a família, fortalecendo o vínculo e a promoção da saúde.\n\nII. Em casos de diarreia aguda sem sinais de desidratação, a conduta prioritária é manter a alimentação habitual, garantir hidratação oral com Soro de Reidratação Oral (SRO) e orientar os sinais de alarme para retorno.\n\nIII. Em doenças respiratórias agudas leves, como resfriados comuns, recomenda-se realizar painel viral para se decidir na introdução ou não de oseltamivir.\n\nIV. A pneumonia é uma das principais causas de mortalidade infantil e deve ser suspeitada na presença de taquipneia e esforço respiratório, sendo o diagnóstico baseado em critérios clínicos na APS.\n\nV. O acompanhamento do desenvolvimento infantil deve incluir observação do comportamento, da linguagem e da interação social, permitindo identificar precocemente atrasos ou sinais de risco para transtornos do neurodesenvolvimento.\n\nEstá correto o que se afirma em",
    "options": [
      "I, II, IV e V, apenas.",
      "I, II e IV, apenas.",
      "II, III e IV, apenas.",
      "I, III e V, apenas.",
      "I, II, III, IV e V."
    ],
    "correctAnswer": 0,
    "explanation": "I correta: a puericultura monitora crescimento, desenvolvimento, vacinação e nutrição, e orienta a família. II correta: na diarreia sem desidratação (plano A), mantém-se a alimentação, oferece-se SRO/líquidos e orienta-se sinais de alarme. III incorreta: não se faz painel viral rotineiro em resfriado; o oseltamivir é indicado por critérios clínicos (síndrome gripal com fatores de risco ou SRAG), independentemente de teste. IV correta: pneumonia é causa importante de óbito infantil e, na APS, o diagnóstico é clínico (taquipneia, tiragem). V correta: a vigilância do desenvolvimento inclui linguagem, comportamento e interação social (sinais de risco para TEA).",
    "commentary": "Alternativas que incluem III (C, D, E): a afirmativa III é falsa.\n\nI, II e IV apenas (B): omite a afirmativa V, que é correta.",
    "reference": "Ministério da Saúde – Caderneta da Criança, 2024; AIDPI Criança; Protocolo de Tratamento de Influenza, 2023",
    "tags": [
      "puericultura",
      "diarreia aguda",
      "pneumonia na infância",
      "desenvolvimento infantil",
      "AIDPI"
    ],
    "tip": "Resfriado comum não precisa de painel viral; oseltamivir se indica pela clínica e pelo risco."
  },
  {
    "id": "iscmsp2026-94",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Durante uma consulta de rotina, Seu José, 83 anos, portador de hipertensão e insuficiência cardíaca controlada, relata que o filho marcou exames particulares \"para garantir que ele não tenha câncer\", incluindo PSA, colonoscopia e tomografia de tórax. O médico da equipe analisa o caso e explica que, considerando a idade e as comorbidades do paciente, os riscos desses exames superam os possíveis benefícios, optando por não os solicitar e priorizar acompanhamento clínico, controle de doenças crônicas e qualidade de vida. Essa conduta representa:",
    "options": [
      "Prevenção primária, pois busca evitar o aparecimento de novas doenças por meio de vigilância diagnóstica.",
      "Prevenção secundária, pois envolve o rastreamento para diagnóstico precoce de doenças assintomáticas.",
      "Prevenção terciária, pois tem como foco reduzir sequelas das doenças já existentes.",
      "Prevenção quaternária, pois visa evitar intervenções médicas desnecessárias e potenciais danos iatrogênicos.",
      "Promoção da saúde, pois incentiva a participação familiar e a corresponsabilidade no cuidado."
    ],
    "correctAnswer": 3,
    "explanation": "Deixar de solicitar exames de rastreamento (PSA, colonoscopia, TC de tórax) em idoso de 83 anos com comorbidades, porque os riscos (sobrediagnóstico, complicações, cascata de exames) superam os benefícios, é prevenção quaternária: evitar intervenções médicas desnecessárias e proteger o paciente de danos iatrogênicos.",
    "commentary": "Prevenção primária (A): evita o surgimento da doença (vacinas, promoção).\n\nPrevenção secundária (B): rastreamento/diagnóstico precoce — exatamente o que foi evitado.\n\nPrevenção terciária (C): reduzir sequelas e reabilitar.\n\nPromoção da saúde (E): ações sobre determinantes e estilo de vida; não descreve a decisão.",
    "reference": "Jamoulle M – Quaternary prevention; Ministério da Saúde – Cadernos de Atenção Primária nº 29: Rastreamento",
    "tags": [
      "prevenção quaternária",
      "rastreamento",
      "idoso",
      "sobrediagnóstico"
    ],
    "tip": "Não pedir exame que faz mais mal que bem = prevenção quaternária."
  },
  {
    "id": "iscmsp2026-95",
    "topography": "15",
    "topic": "SUS",
    "module": "Saúde Coletiva",
    "text": "Em 2024, o governo federal junto ao Ministério da Saúde, lançou a Portaria 3.493 de 10 de abril de 2024 que alterou e instituiu nova metodologia de cofinanciamento federal do Piso de Atenção Primária à Saúde (APS) no âmbito do SUS. Assinale a alternativa correta sobre os componentes:",
    "options": [
      "O componente fixo é o valor mensal por equipe que será transferido aos municípios referente ao número de equipes de estratégia de saúde da família (eSF) e equipes de atenção primária (eAP) que atendem aos critérios: demográficos, de vulnerabilidade, de completude do cadastro, acompanhamento/atendimento dos cadastrados e satisfação do usuário.",
      "O componente de vínculo e acompanhamento territorial é o valor mensal por equipe que será transferido aos municípios referente ao número de equipes de estratégia de saúde da família (eSF) e equipes de atenção primária (eAP) dependentes da classificação do município pelo índice de Equidade e Dimensionamento (IED).",
      "No componente de qualidade do novo modelo de confinanciamento federal, indicadores relacionados a desenvolvimento infantil, gestante e puérpera, cuidado com a pessoa com diabetes e cuidados paliativos serão avaliados e participarão do incentivo federal.",
      "O novo modelo de financiamento federal da APS através de seus novos critérios, fortalece a Estratégia Saúde da Família (ESF) como o modelo prioritário da APS, bem como valida e incentiva o papel das equipes multiprofissionais (e-multi) e equipes de Saúde Bucal (eSB).",
      "No novo modelo de cofinanciamento federal da APS, as visitas domiciliares realizadas pelos agentes comunitários de saúde não foram contemplados junto aos indicadores de boas práticas de equipes de estratégia de saúde da família (eSF)."
    ],
    "correctAnswer": 3,
    "explanation": "A Portaria GM/MS 3.493/2024 reorganizou o cofinanciamento da APS em componentes: fixo (por equipe, modulado pelo IED), vínculo e acompanhamento territorial (cadastro, acompanhamento, satisfação), qualidade (indicadores de boas práticas), além de componentes para eMulti e saúde bucal e incentivos específicos. O modelo reafirma a Estratégia Saúde da Família como prioritária e incentiva as equipes multiprofissionais (eMulti) e de saúde bucal.",
    "commentary": "Componente fixo com critérios de cadastro, acompanhamento e satisfação (A): esses critérios pertencem ao componente de vínculo e acompanhamento.\n\nVínculo dependente do IED (B): o IED define o valor do componente fixo.\n\nCuidados paliativos no componente qualidade (C): os indicadores iniciais incluem desenvolvimento infantil, gestante/puérpera, diabetes, hipertensão, pessoa idosa e prevenção do câncer — não cuidados paliativos.\n\nVisitas domiciliares fora dos indicadores (E): as visitas dos ACS são contempladas nas boas práticas.",
    "reference": "Ministério da Saúde – Portaria GM/MS nº 3.493, de 10 de abril de 2024",
    "tags": [
      "financiamento da APS",
      "estratégia saúde da família",
      "eMulti",
      "políticas de saúde"
    ],
    "tip": "Novo cofinanciamento: fixo (IED) + vínculo/acompanhamento + qualidade; ESF prioritária."
  },
  {
    "id": "iscmsp2026-96",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Mulher, 69 anos, hipertensa e diabética vai em consulta de retorno em uma UBS com estratégia de saúde da família. Exames laboratoriais revelaram insuficiência renal crônica no estágio 3b. Por este motivo, é encaminhada ao serviço de nefrologia de referência para avaliação. De acordo com a Organização da Atenção à Saúde no Brasil representada pela Rede de Atenção à Saúde (RAS), entre as opções abaixo, a que o melhor descreve o acompanhamento desta paciente é",
    "options": [
      "seguimento no serviço de referência sem necessidade de retorno à APS.",
      "ações de promoção e prevenção na UBS e seguimento clínico no especialista.",
      "coordenado pelo serviço secundário e se necessário este realizará novos encaminhamentos.",
      "seguimento no serviço de referência até receber alta deste ou ser encaminhado de volta a UBS.",
      "coordenado pela APS na UBS com apoio da especialidade."
    ],
    "correctAnswer": 4,
    "explanation": "Nas Redes de Atenção à Saúde, a APS é a coordenadora do cuidado e ordenadora da rede: mesmo com encaminhamento ao nefrologista (DRC 3b), a paciente continua acompanhada pela equipe de Saúde da Família, que coordena o cuidado com apoio matricial/compartilhado da especialidade (referência e contrarreferência).",
    "commentary": "Seguimento só no serviço de referência (A, D) e coordenado pelo serviço secundário (C): fragmentam o cuidado e retiram da APS o papel de coordenação.\n\nUBS só com promoção e prevenção (B): a APS também faz o acompanhamento clínico das condições crônicas.",
    "reference": "Ministério da Saúde – Portaria nº 4.279/2010 (Redes de Atenção à Saúde); Diretrizes Clínicas para o Cuidado ao Paciente com Doença Renal Crônica no SUS, 2014",
    "tags": [
      "redes de atenção à saúde",
      "coordenação do cuidado",
      "doença renal crônica",
      "atenção primária"
    ],
    "tip": "Na RAS, a APS coordena o cuidado mesmo quando há especialista."
  },
  {
    "id": "iscmsp2026-97",
    "topography": "15",
    "topic": "Testes diagnósticos",
    "module": "Saúde Coletiva",
    "text": "A alternativa que melhor descreve a aplicação da medicina baseada em evidência (MBE) na APS é:",
    "options": [
      "O uso da probabilidade pré-teste, estimativa da probabilidade de um paciente ter doença antes da solicitação de um exame diagnóstico, na definição do diagnóstico clínico.",
      "O processo para a tomada de decisão, deve levar em conta os estudos com validade científica, independente da experiência clínica individual e preferências da pessoa consultada.",
      "As evidências mais sólidas a respeito de tratamentos são obtidas a partir de estudos ecológicos, ensaios clínicos e revisões sistemáticas.",
      "O uso de diretrizes clínicas resulta em redução da morbimortalidade e deve receber adaptações locais, o que leve à certa inconsistência do cuidado mesmo que esteja padronizando.",
      "Na hierarquia de evidências, a força de evidência proporcionada pela observação não sistemática do médico é considerada como de alta qualidade."
    ],
    "correctAnswer": 0,
    "explanation": "Na prática da MBE na APS, o raciocínio diagnóstico parte da probabilidade pré-teste (prevalência no contexto, dados clínicos), à qual se aplica a razão de verossimilhança do exame para obter a probabilidade pós-teste. Na APS, a baixa prevalência de muitas doenças torna essa estimativa decisiva para pedir ou não exames.",
    "commentary": "Independente da experiência e preferências (B): a MBE integra melhor evidência, experiência clínica e valores do paciente.\n\nEstudos ecológicos entre as evidências mais sólidas (C): ecológicos são de baixa qualidade para tratamento.\n\nDiretrizes adaptadas geram inconsistência (D): a adaptação local busca adequação, não inconsistência; a afirmação é confusa.\n\nObservação não sistemática como alta qualidade (E): opinião e experiência não sistematizada são o nível mais baixo.",
    "reference": "Sackett DL et al. – Evidence-based medicine: how to practice and teach EBM; Gusso G, Lopes JMC – Tratado de MFC, 2ª ed.",
    "tags": [
      "medicina baseada em evidências",
      "probabilidade pré-teste",
      "raciocínio diagnóstico"
    ],
    "tip": "Probabilidade pré-teste + razão de verossimilhança = probabilidade pós-teste."
  },
  {
    "id": "iscmsp2026-98",
    "topography": "15",
    "topic": "Saúde do trabalhador",
    "module": "Saúde Coletiva",
    "text": "Mulher, 42 anos, vem para atendimento de demanda espontânea da equipe de Estratégia de Saúde da Família (eSF) queixando-se de dor no joelho esquerdo após escorregar no piso molhado do supermercado em que trabalha como auxiliar de limpeza. Durante exame físico, observa-se escoriações, leve edema e dor à manipulação. Entre as condutas abaixo, a melhor a ser adotada à essa trabalhadora é prescrever sintomáticos, encaminhar para realização de Rx do joelho esquerdo para afastar fratura e",
    "options": [
      "emitir a CAT e notificar no SINAN.",
      "emitir a CAT.",
      "encaminhar para o CEREST para avaliar necessidade de emissão da CAT.",
      "encaminhar paciente para UPA para emissão da CAT.",
      "se constatada ausência, liberar paciente para retorno ao trabalho."
    ],
    "correctAnswer": 1,
    "explanation": "Trabalhadora que sofreu queda no local de trabalho, durante o expediente: acidente de trabalho típico. A Comunicação de Acidente de Trabalho (CAT) deve ser emitida (pela empresa; na falta, pelo próprio trabalhador, sindicato ou médico assistente). A notificação no SINAN é obrigatória para acidente de trabalho grave (mutilação, fratura, óbito, menores de 18 anos), com exposição a material biológico, entre outros — uma contusão de joelho sem fratura não é agravo de notificação no SINAN.",
    "commentary": "CAT e SINAN (A): a notificação SINAN é para acidente grave; lesão leve não preenche critério (se houver fratura, passa a ser).\n\nEncaminhar ao CEREST para avaliar CAT (C) e encaminhar à UPA para CAT (D): qualquer médico, inclusive da APS, pode emitir a CAT.\n\nLiberar para o trabalho (E): deve-se registrar o acidente independentemente do resultado do exame.",
    "reference": "Lei nº 8.213/1991, art. 22; Ministério da Saúde – Portaria de Consolidação nº 4/2017 (notificação compulsória); Lista Nacional de Doenças e Agravos de Notificação",
    "tags": [
      "acidente de trabalho",
      "CAT",
      "saúde do trabalhador",
      "SINAN"
    ],
    "tip": "Acidente de trabalho: CAT sempre; SINAN se grave ou com material biológico."
  },
  {
    "id": "iscmsp2026-99",
    "topography": "15",
    "topic": "Atenção Primária",
    "module": "Saúde Coletiva",
    "text": "Durante a reunião de equipe, a enfermeira traz como pauta para discussão o alto número de internações por condições sensíveis à APS (ICSAP) relacionados ao pré-natal e ao parto. A equipe avalia o território e realiza diagnóstico situacional: O território é rural, de difícil acessibilidade, bastante vulnerável e com alta taxa de absenteísmo nas consultas. Baseando-se nessas informações, entre as estratégias abaixo, a melhor a ser adotada pela equipe levando em consideração planejamento local em saúde é",
    "options": [
      "orientar durante as consultas a importância do acompanhamento pré-natal, no comparecimento das consultas e a realização de exames.",
      "realizar visitas no território para compreender os entraves no acesso e vulnerabilidades envolvidas e após elaborar estratégias eficazes para resolução.",
      "informar a gestão que essa responsabilidade não é da equipe e que seria necessária a construção de uma nova UBS no território rural.",
      "priorizar a identificação de todas as gestantes de risco e encaminhá-las para serviço de pré-natal especializado.",
      "solicitar à gestão a necessidade de contratação de especialistas com o intuito de melhorar a assistência pré-natal."
    ],
    "correctAnswer": 1,
    "explanation": "No planejamento local em saúde, o primeiro passo é compreender a realidade: realizar visitas e escuta no território para identificar barreiras de acesso, vulnerabilidades e motivos do absenteísmo, e então elaborar estratégias adequadas ao contexto (busca ativa, flexibilização de agenda, transporte, consultas no território, articulação intersetorial).",
    "commentary": "Só orientar nas consultas (A): não alcança quem falta às consultas — justamente o problema.\n\nAtribuir a responsabilidade à gestão (C): a equipe é responsável sanitária pelo território.\n\nEncaminhar gestantes de risco ao especialista (D): não resolve as barreiras de acesso do pré-natal de risco habitual.\n\nContratar especialistas (E): o problema é de acesso e vínculo, não de falta de especialistas.",
    "reference": "Ministério da Saúde – PNAB 2017; Cadernos de Atenção Básica nº 32: Atenção ao pré-natal de baixo risco",
    "tags": [
      "planejamento local em saúde",
      "territorialização",
      "pré-natal",
      "ICSAP"
    ],
    "tip": "Planejar = conhecer o território primeiro, depois agir."
  },
  {
    "id": "iscmsp2026-100",
    "topography": "13",
    "topic": "Transtornos de ansiedade",
    "module": "Saúde Coletiva",
    "text": "Homem, 43 anos, vem para atendimento de demanda espontânea no acolhimento da equipe de eSF com queixa de angústia, palpitações frequentes, tremores, tontura e medo de perder o controle no último mês. Isto tem causado prejuízo no trabalho e na vida social. Durante a consulta está tranquilo, nega ideação suicida ou pensamentos de morte. Entre as condutas abaixo, a melhor para este paciente no âmbito da APS é:",
    "options": [
      "Encaminhamento para hospital via SAMU, para internação.",
      "Encaminhamento para o CAPS para avaliação inicial do quadro.",
      "Iniciar seguimento multiprofissional na UBS e considerar introdução de inibidor seletivo da recaptação da serotonina.",
      "Encaminhar paciente para psicóloga da equipe para definir se o seguimento será na APS ou no CAPS.",
      "Acolher paciente, realizar escuta qualificada e explicar que é comum se sentir assim, sem necessidade de acompanhamento específico."
    ],
    "correctAnswer": 2,
    "explanation": "Quadro de ansiedade com palpitações, tremores, tontura e medo de perder o controle, com prejuízo funcional há um mês, sem risco suicida: transtorno de ansiedade (ou pânico) de manejo na APS. A conduta é acompanhamento longitudinal na UBS, com abordagem multiprofissional (psicoterapia, eMulti) e, pelo prejuízo funcional, considerar ISRS (primeira linha farmacológica), com reavaliação.",
    "commentary": "Internação via SAMU (A): sem risco ou gravidade que justifique.\n\nCAPS (B): reservado a transtornos mentais graves e persistentes; ansiedade leve/moderada é cuidada na APS.\n\nPsicóloga decide o seguimento (D): o médico de família deve assumir e coordenar o cuidado.\n\nApenas tranquilizar sem acompanhamento (E): há prejuízo funcional, que exige tratamento.",
    "reference": "Ministério da Saúde – Cadernos de Atenção Básica nº 34: Saúde Mental, 2013; NICE CG113 – Generalised anxiety disorder and panic disorder in adults",
    "tags": [
      "transtorno de ansiedade",
      "saúde mental na APS",
      "ISRS",
      "transtorno de pânico"
    ],
    "tip": "Ansiedade com prejuízo funcional e sem risco: cuidar na APS, psicoterapia ± ISRS."
  }
];
